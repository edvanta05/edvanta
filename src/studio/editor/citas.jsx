/**
 * Las citas del contenido abierto. En el texto se guarda [@id] y aquí se
 * sabe qué número le toca (por orden de aparición) y qué fuente es.
 *
 *   <CitasProvider ids={idsDe(formato, datos)}>…</CitasProvider>
 *   const { numeros, referencias, pedirCita, agregarReferencia } = useCitas();
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { idsCitados } from '../../../api/lib/estudio/citas.js';
import { BLOQUES } from '../../../api/lib/estudio/bloques.js';
import { textosDeDocumento } from '../../../api/lib/estudio/documento.js';
import { Modal } from '../../aula/ui/Dialog';
import { get } from '../api';
import ElegirReferencia from './ElegirReferencia';

const VACIO = { numeros: new Map(), referencias: new Map(), pedirCita: null, agregarReferencia: () => {} };
const Contexto = createContext(VACIO);
export const useCitas = () => useContext(Contexto);

const textos = (doc) => { try { return textosDeDocumento({ bloques: (doc?.bloques || []).filter((b) => BLOQUES[b.tipo]) }).map((t) => t.texto); } catch { return []; } };
/** Ids citados en el orden en que se leen, según el formato. */
export function idsDe(formato, datos) {
  if (!datos) return [];
  if (formato === 'documento') return [...new Set([...idsCitados(textos(datos)), ...(datos.bibliografia || [])])];
  if (formato === 'clase') return idsCitados((datos.bloques || []).filter((b) => b.type === 'documento').flatMap((b) => textos(b.data)));
  if (formato === 'monografia') return [...new Set((datos.referencias || []).map((r) => r.refId).filter(Boolean))];
  return [];
}

export function CitasProvider({ ids, children }) {
  const [referencias, setReferencias] = useState(() => new Map());
  const [abierto, setAbierto] = useState(false);
  const espera = useRef(null);
  const pedidas = useRef(new Set());
  const clave = ids.join(',');

  const agregarReferencia = useCallback((ref) => { if (ref?.id) { pedidas.current.add(ref.id); setReferencias((m) => new Map(m).set(ref.id, ref)); } }, []);
  useEffect(() => {
    const faltan = clave.split(',').filter(Boolean).map(Number).filter((id) => !pedidas.current.has(id));
    if (!faltan.length) return;
    faltan.forEach((id) => pedidas.current.add(id));
    for (let i = 0; i < faltan.length; i += 100) {
      const lote = faltan.slice(i, i + 100);
      get(`/referencias/varias?ids=${lote.join(',')}`)
        .then((r) => setReferencias((m) => { const n = new Map(m); (r?.referencias || []).forEach((x) => n.set(x.id, x)); return n; }))
        .catch(() => lote.forEach((id) => pedidas.current.delete(id)));
    }
  }, [clave]);

  const cerrar = useCallback((id) => { setAbierto(false); espera.current?.(id); espera.current = null; }, []);
  const pedirCita = useCallback(() => new Promise((resolver) => { espera.current?.(null); espera.current = resolver; setAbierto(true); }), []);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const numeros = useMemo(() => new Map(ids.map((id, i) => [id, i + 1])), [clave]);
  const valor = useMemo(() => ({ numeros, referencias, pedirCita, agregarReferencia }), [numeros, referencias, pedirCita, agregarReferencia]);

  return (
    <Contexto.Provider value={valor}>
      {children}
      <Modal open={abierto} onClose={() => cerrar(null)} size="lg" title="Citar una fuente" description="El número se pone solo, según el orden en que se lee el texto.">
        {abierto && <ElegirReferencia onElegir={(ref) => { agregarReferencia(ref); cerrar(ref?.id ?? null); }} />}
      </Modal>
    </Contexto.Provider>
  );
}
