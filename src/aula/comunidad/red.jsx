/**
 * Lo común de la red social del aula: reacciones, fondos, el «por qué
 * ves esto» y el registro de lo que aparece en pantalla (vistas).
 * Los estilos están en ../aula-red.css.
 */
import { useCallback, useEffect, useRef } from 'react';
import { GraduationCap, HeartHandshake, Lightbulb, PartyPopper, ThumbsUp } from 'lucide-react';
import { post } from '../api';

/**
 * Las cinco reacciones, en el orden del selector. Las mismas que acepta el servidor.
 * `color` es el de la marca (ícono, barra de la gráfica): validado para daltonismo
 * en este orden. `tinta` es para el texto, con contraste AA sobre blanco.
 */
export const REACCIONES = [
  { clave: 'sirve', texto: 'Me sirve', Icono: ThumbsUp, color: '#0F9AA0', tinta: '#1d6066' },
  { clave: 'celebro', texto: 'Celebro', Icono: PartyPopper, color: '#c77700', tinta: '#8a4f00' },
  { clave: 'apoyo', texto: 'Te apoyo', Icono: HeartHandshake, color: '#b3416b', tinta: '#962f57' },
  { clave: 'interesante', texto: 'Interesante', Icono: Lightbulb, color: '#8a6d00', tinta: '#6b5400' },
  { clave: 'aprendi', texto: 'Aprendí algo', Icono: GraduationCap, color: '#5e52b5', tinta: '#4a3f98' },
];
export const reaccionDe = (clave) => REACCIONES.find((r) => r.clave === clave) || REACCIONES[0];

/** Fondos para texto corto: contraste AA con el texto que llevan encima. */
export const FONDOS = [
  { clave: 'menta', nombre: 'Menta' },
  { clave: 'lavanda', nombre: 'Lavanda' },
  { clave: 'noche', nombre: 'Noche' },
  { clave: 'arena', nombre: 'Arena' },
  { clave: 'coral', nombre: 'Coral' },
];
export const MAX_FONDO = 200;

export const AREAS_MURO = [
  ['general', 'General'],
  ['farmacia-clinica', 'Farmacia clínica'],
  ['calidad', 'Calidad'],
  ['regulatorio', 'Regulatorio'],
  ['empleabilidad', 'Empleabilidad'],
  ['habilidades-blandas', 'Habilidades blandas'],
];

/** Por qué aparece una publicación en «Para ti». El servidor manda la clave. */
export function textoDelMotivo(pub) {
  const area = pub.areaNombre;
  switch (pub.motivo) {
    case 'propia': return 'Tu publicación, recién salida';
    case 'sigues': return `Sigues a ${pub.autor.nombre}`;
    case 'pregunta': return `Pregunta sin respuesta${area && pub.area !== 'general' ? ` en ${area}` : ''}`;
    case 'nuevo': return `Una de las primeras publicaciones de ${pub.autor.nombre}`;
    case 'sala': return 'Comparten una sala de estudio';
    case 'activa': return 'Conversación activa ahora';
    case 'red': return `Sueles leer y conversar con ${pub.autor.nombre}`;
    case 'destacada': return `Destacada en ${area}`;
    case 'interes': return `Por tu interés en ${area}`;
    default: return null;
  }
}

const COMPACTO = new Intl.NumberFormat('es-CO', { notation: 'compact', maximumFractionDigits: 1 });
export const compacto = (n) => (Number(n) >= 10000 ? COMPACTO.format(n) : new Intl.NumberFormat('es-CO').format(Number(n) || 0));

// Lo máximo de tiempo en pantalla que se manda por publicación en un lote.
const LECTURA_LOTE_MS = 120_000;
const LECTURA_ESPERA_MS = 30_000;

/**
 * ¿Está de verdad a la vista? La mitad de la publicación, o media pantalla
 * ocupada por ella: una publicación larga, más alta que la pantalla, nunca
 * llega a mostrarse a la mitad y también cuenta.
 */
export function aLaVista(e, altoPantalla = typeof window === 'undefined' ? 800 : window.innerHeight) {
  if (!e.isIntersecting) return false;
  const visible = e.intersectionRect?.height ?? 0;
  const alto = e.boundingClientRect?.height ?? 0;
  if (e.intersectionRatio >= 0.5) return true;
  return alto > 0 && visible >= Math.min(alto, altoPantalla) * 0.5;
}

/**
 * Anota lo que de verdad apareció en pantalla (a la vista durante un
 * segundo) y cuánto tiempo estuvo ahí: el muro ordena mejor lo que la
 * gente se detiene a leer. Se envía en lotes y al ocultar la pestaña, para
 * no hacer una petición por publicación; con la pestaña oculta el reloj se
 * detiene.
 */
export function useVistas(origen) {
  const pendientes = useRef(new Set());
  const enviadas = useRef(new Set());
  const relojes = useRef(new Map());
  // id → desde cuándo está a la vista (performance.now), o null con la pestaña oculta.
  const visibles = useRef(new Map());
  // id → milisegundos a la vista que faltan por enviar.
  const tiempos = useRef(new Map());
  const observador = useRef(null);
  const origenRef = useRef(origen);
  origenRef.current = origen;

  const acumular = useCallback((id, ahora) => {
    const desde = visibles.current.get(id);
    if (desde == null) return;
    const ms = ahora - desde;
    if (ms > 0) tiempos.current.set(id, Math.min(LECTURA_LOTE_MS, (tiempos.current.get(id) || 0) + ms));
    visibles.current.set(id, ahora);
  }, []);

  /**
   * `todo`: al ocultar o cerrar la pestaña se manda todo el tiempo medido.
   * Si no, el de lo que sigue en pantalla espera a que salga de la vista,
   * a juntar 30 segundos o a viajar con vistas nuevas: así leer con calma
   * no dispara una petición cada cinco segundos.
   */
  const enviar = useCallback((todo = false) => {
    const ahora = performance.now();
    for (const id of visibles.current.keys()) acumular(id, ahora);
    const ids = [...pendientes.current].slice(0, 40);
    const listo = (id, ms) => todo === true || ids.length > 0 || !visibles.current.has(id) || ms >= LECTURA_ESPERA_MS;
    // El tiempo solo cuenta para lo que ya fue una vista, o lo es en este lote.
    const lecturas = [...tiempos.current]
      .filter(([id, ms]) => ms >= 250 && (enviadas.current.has(id) || ids.includes(id)) && listo(id, ms))
      .slice(0, 40)
      .map(([id, ms]) => ({ id, ms: Math.round(ms) }));
    if (!ids.length && !lecturas.length) return;
    ids.forEach((id) => { pendientes.current.delete(id); enviadas.current.add(id); });
    lecturas.forEach(({ id }) => tiempos.current.delete(id));
    post('/muro/vistas', { ids, origen: origenRef.current, lecturas }, { keepalive: true }).catch(() => {
      ids.forEach((id) => enviadas.current.delete(id));
    });
  }, [acumular]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    observador.current = new IntersectionObserver((entradas) => {
      const ahora = performance.now();
      for (const e of entradas) {
        const id = Number(e.target.dataset.pub);
        if (!id) continue;
        if (aLaVista(e)) {
          if (!visibles.current.has(id)) visibles.current.set(id, document.hidden ? null : ahora);
          if (!enviadas.current.has(id) && !pendientes.current.has(id) && !relojes.current.has(id)) {
            relojes.current.set(id, setTimeout(() => { relojes.current.delete(id); pendientes.current.add(id); }, 1000));
          }
        } else {
          acumular(id, ahora);
          visibles.current.delete(id);
          if (relojes.current.has(id)) {
            clearTimeout(relojes.current.get(id));
            relojes.current.delete(id);
          }
        }
      }
    }, { threshold: [0, 0.25, 0.5, 0.75, 1] });
    const cada = setInterval(() => enviar(), 5000);
    const alCambiar = () => {
      const ahora = performance.now();
      if (document.hidden) {
        for (const id of visibles.current.keys()) { acumular(id, ahora); visibles.current.set(id, null); }
        enviar(true);
      } else {
        for (const id of visibles.current.keys()) visibles.current.set(id, ahora);
      }
    };
    // Cerrar la pestaña o salir del sitio no siempre la oculta antes: se manda igual.
    const alSalir = () => enviar(true);
    document.addEventListener('visibilitychange', alCambiar);
    window.addEventListener('pagehide', alSalir);
    return () => {
      clearInterval(cada);
      document.removeEventListener('visibilitychange', alCambiar);
      window.removeEventListener('pagehide', alSalir);
      observador.current?.disconnect();
      relojes.current.forEach(clearTimeout);
      relojes.current.clear();
      enviar(true);
      visibles.current.clear();
    };
  }, [enviar, acumular]);

  /** ref para el <article> de cada publicación (lleva data-pub). */
  return useCallback((el) => { if (el && observador.current) observador.current.observe(el); }, []);
}

/** Abrir una foto, el PDF o «ver más»: señal para las estadísticas de quien publicó. */
export const anotarApertura = (pub) => {
  if (!pub.autor.yo) post(`/muro/${pub.id}/apertura`).catch(() => {});
};
