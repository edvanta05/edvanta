/**
 * El borrador abierto: lo que hay en pantalla, qué falta por guardar y el
 * autoguardado. Nada escrito se pierde: si la red falla queda una copia en
 * este equipo, y si otra persona guardó antes se pregunta qué hacer.
 *
 * modo: limpio | pendiente | guardando | sin_red | sin_sesion | error | conflicto
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { get, put } from '../api';

export const ESPERA_MS = 2500;
const REINTENTO_MS = 15000;
const CAMPOS = ['titulo', 'datos', 'seo', 'categoria', 'etiquetas', 'audiencia', 'proximaRevision'];
const clave = (id) => `edvanta.studio.borrador.${id}`;
const leerCopia = (id) => { try { return JSON.parse(localStorage.getItem(clave(id))); } catch { return null; } };
const quitarCopia = (id) => { try { localStorage.removeItem(clave(id)); } catch { /* sin almacenamiento */ } };
const deServidor = (c) => Object.fromEntries(CAMPOS.map((k) => [k, c[k] ?? (k === 'etiquetas' ? [] : k === 'seo' ? {} : null)]));

export function useBorrador(id) {
  const [contenido, setContenido] = useState(null);
  const [local, setLocal] = useState(null);
  const [archivos, setArchivos] = useState({});
  const [error, setError] = useState(null);
  const [modo, setModo] = useState('limpio');
  const [guardadoEn, setGuardadoEn] = useState(null);
  const [falla, setFalla] = useState(null);
  const [copia, setCopia] = useState(null);
  const [conflicto, setConflicto] = useState(null);
  const s = useRef({ local: null, revision: 0, sucio: new Set(), envio: null, reloj: null, modo: 'limpio', vivo: true });

  const pasar = useCallback((m) => { s.current.modo = m; if (s.current.vivo) setModo(m); }, []);
  const guardarCopia = useCallback(() => {
    const x = s.current;
    if (!x.sucio.size) return;
    try { localStorage.setItem(clave(id), JSON.stringify({ hora: Date.now(), revision: x.revision, campos: Object.fromEntries([...x.sucio].map((k) => [k, x.local[k]])) })); } catch { /* sin espacio: queda en pantalla */ }
  }, [id]);
  const adoptar = useCallback((c, { conservar = false } = {}) => {
    const x = s.current;
    x.revision = c.revision;
    const nuevo = deServidor(c);
    x.local = conservar ? { ...nuevo, ...Object.fromEntries([...x.sucio].map((k) => [k, x.local[k]])) } : nuevo;
    if (!conservar) x.sucio.clear();
    setLocal(x.local); setContenido(c); setArchivos((a) => ({ ...a, ...(c.archivos || {}) }));
  }, []);

  useEffect(() => {
    const x = s.current;
    Object.assign(x, { local: null, revision: 0, sucio: new Set(), envio: null, vivo: true });
    setContenido(null); setLocal(null); setError(null); setCopia(null); setConflicto(null); setFalla(null); setGuardadoEn(null); pasar('limpio');
    const c = new AbortController();
    get(`/contenidos/${id}`, { signal: c.signal }).then((r) => {
      adoptar(r);
      const k = leerCopia(id);
      if (k?.campos && Object.keys(k.campos).some((n) => JSON.stringify(k.campos[n]) !== JSON.stringify(deServidor(r)[n]))) setCopia(k); else quitarCopia(id);
    }).catch((e) => { if (e?.name !== 'AbortError') setError(e); });
    return () => c.abort();
  }, [id, adoptar, pasar]);

  /** Problemas, avisos y pasos siguientes después de guardar; no toca lo que se está escribiendo. */
  const refrescar = useCallback(async () => {
    const c = await get(`/contenidos/${id}`);
    const x = s.current;
    if (!x.vivo || c.revision < x.revision) return c;
    if (c.revision > x.revision && x.sucio.size) return c;
    if (c.revision > x.revision) adoptar(c);
    else { setContenido(c); setArchivos((a) => ({ ...a, ...(c.archivos || {}) })); }
    return c;
  }, [id, adoptar]);

  const enviar = useCallback(async ({ auto, motivo }) => {
    const x = s.current;
    const claves = [...x.sucio];
    const enviado = Object.fromEntries(claves.map((k) => [k, x.local[k]]));
    pasar('guardando');
    try {
      const { datos: _d, ...r } = await put(`/contenidos/${id}`, { revision: x.revision, ...enviado, ...(auto ? { auto: true } : {}), ...(motivo ? { motivo } : {}) });
      x.revision = r.revision;
      claves.forEach((k) => { if (x.local[k] === enviado[k]) x.sucio.delete(k); });
      if (!x.sucio.size) quitarCopia(id);
      if (!x.vivo) return;
      setFalla(null); setGuardadoEn(new Date()); pasar(x.sucio.size ? 'pendiente' : 'limpio');
      setContenido((c) => ({ ...c, ...r }));
    } catch (e) {
      guardarCopia();
      if (e.code === 'revision_vieja') {
        pasar('conflicto');
        const servidor = await get(`/contenidos/${id}`).catch(() => null);
        if (x.vivo) setConflicto({ servidor, mensaje: e.message });
      } else pasar(e.status === 0 || e.status >= 500 ? 'sin_red' : e.status === 401 ? 'sin_sesion' : 'error');
      if (x.vivo) setFalla(e);
      throw e;
    }
  }, [id, pasar, guardarCopia]);

  /** Guarda ahora lo pendiente. Rechaza si no se pudo. */
  const guardar = useCallback(async ({ auto = false, motivo } = {}) => {
    const x = s.current;
    clearTimeout(x.reloj);
    if (x.envio) await x.envio.catch(() => {});
    if (x.modo === 'conflicto') throw new Error('Primero resuelve el cambio que guardó otra persona.');
    if (!x.sucio.size && (auto || !x.local)) return;
    x.envio = enviar({ auto, motivo });
    try { await x.envio; } finally { x.envio = null; }
    if (x.sucio.size) { if (auto) { clearTimeout(x.reloj); x.reloj = setTimeout(() => guardar({ auto: true }).catch(() => {}), ESPERA_MS); } else await guardar({ auto: true }); } else if (x.vivo) refrescar().catch(() => {});
  }, [enviar, refrescar]);

  const programar = useCallback((ms = ESPERA_MS) => {
    const x = s.current;
    clearTimeout(x.reloj);
    x.reloj = setTimeout(() => guardar({ auto: true }).catch(() => {}), ms);
  }, [guardar]);

  const cambiar = useCallback((k, v) => {
    const x = s.current;
    if (!x.local) return;
    const nuevo = typeof v === 'function' ? v(x.local[k]) : v;
    if (nuevo === x.local[k]) return;
    x.local = { ...x.local, [k]: nuevo };
    x.sucio.add(k);
    setLocal(x.local);
    if (x.modo === 'conflicto') return;
    if (x.modo !== 'guardando') pasar('pendiente');
    if (!x.envio) programar();
  }, [pasar, programar]);

  // Sin red: se reintenta al volver y cada tanto.
  useEffect(() => {
    if (modo !== 'sin_red') return undefined;
    const ya = () => programar(0);
    const t = setInterval(ya, REINTENTO_MS);
    window.addEventListener('online', ya);
    return () => { clearInterval(t); window.removeEventListener('online', ya); };
  }, [modo, programar]);

  useEffect(() => {
    const x = s.current;
    x.vivo = true;
    const salir = (e) => { if (!x.sucio.size) return; guardarCopia(); e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', salir);
    window.addEventListener('pagehide', guardarCopia);
    return () => {
      window.removeEventListener('beforeunload', salir); window.removeEventListener('pagehide', guardarCopia);
      // Al pasar a otra página de Studio se guarda lo último; si falla, queda la copia.
      clearTimeout(x.reloj);
      if (x.sucio.size) { guardarCopia(); if (x.modo !== 'conflicto') guardar({ auto: true }).catch(() => {}); }
      x.vivo = false;
    };
  }, [id, guardar, guardarCopia]);

  /** Vuelve a leer (después de aplicar propuestas o restaurar una versión). */
  const recargar = useCallback(async () => {
    const c = await get(`/contenidos/${id}`);
    const x = s.current;
    if (x.sucio.size && c.revision !== x.revision) { pasar('conflicto'); setConflicto({ servidor: c, mensaje: 'Este contenido cambió mientras lo editabas.' }); return; }
    if (x.sucio.size) { setContenido(c); return; }
    adoptar(c); setFalla(null); pasar('limpio');
  }, [id, adoptar, pasar]);

  /** Conserva lo que está en pantalla. Lo que guardó la otra persona queda antes como versión. */
  const conservarLoMio = useCallback(async () => {
    const x = s.current;
    const ajeno = await get(`/contenidos/${id}`);
    let { revision } = ajeno;
    if (x.sucio.has('datos') || x.sucio.has('titulo')) ({ revision } = await put(`/contenidos/${id}`, { revision, datos: ajeno.datos, motivo: 'Copia de lo que guardó otra persona, antes de un cambio simultáneo' }));
    adoptar({ ...ajeno, revision }, { conservar: true });
    setConflicto(null); setFalla(null); pasar('pendiente');
    await guardar();
  }, [id, adoptar, guardar, pasar]);
  const usarLoDelServidor = useCallback(async () => {
    const c = await get(`/contenidos/${id}`);
    adoptar(c); quitarCopia(id); setConflicto(null); setFalla(null); pasar('limpio');
  }, [id, adoptar, pasar]);

  const recuperarCopia = useCallback(() => { const k = copia; setCopia(null); if (k) Object.entries(k.campos).forEach(([n, v]) => { if (CAMPOS.includes(n)) cambiar(n, v); }); }, [copia, cambiar]);
  const descartarCopia = useCallback(() => { quitarCopia(id); setCopia(null); }, [id]);
  const onArchivo = useCallback((fileId, meta) => setArchivos((a) => ({ ...a, [fileId]: meta })), []);

  return useMemo(() => ({
    contenido, local, archivos, error, modo, guardadoEn, falla, copia, conflicto, cambiar, guardar, recargar, conservarLoMio, usarLoDelServidor, recuperarCopia, descartarCopia, onArchivo,
    pendiente: () => s.current.sucio.size > 0,
  }), [contenido, local, archivos, error, modo, guardadoEn, falla, copia, conflicto, cambiar, guardar, recargar, conservarLoMio, usarLoDelServidor, recuperarCopia, descartarCopia, onArchivo]);
}
