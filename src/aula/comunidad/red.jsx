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
    case 'destacada': return `Destacada en ${area}`;
    case 'interes': return `Por tu interés en ${area}`;
    default: return null;
  }
}

const COMPACTO = new Intl.NumberFormat('es-CO', { notation: 'compact', maximumFractionDigits: 1 });
export const compacto = (n) => (Number(n) >= 10000 ? COMPACTO.format(n) : new Intl.NumberFormat('es-CO').format(Number(n) || 0));

/**
 * Anota lo que de verdad apareció en pantalla: al menos la mitad de la
 * publicación, durante un segundo. Se envía en lotes y al ocultar la
 * pestaña, para no hacer una petición por publicación.
 */
export function useVistas(origen) {
  const pendientes = useRef(new Set());
  const enviadas = useRef(new Set());
  const relojes = useRef(new Map());
  const observador = useRef(null);
  const origenRef = useRef(origen);
  origenRef.current = origen;

  const enviar = useCallback(() => {
    if (!pendientes.current.size) return;
    const ids = [...pendientes.current].slice(0, 40);
    ids.forEach((id) => { pendientes.current.delete(id); enviadas.current.add(id); });
    post('/muro/vistas', { ids, origen: origenRef.current }, { keepalive: true }).catch(() => {
      ids.forEach((id) => enviadas.current.delete(id));
    });
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    observador.current = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        const id = Number(e.target.dataset.pub);
        if (!id || enviadas.current.has(id)) continue;
        if (e.isIntersecting) {
          if (!relojes.current.has(id)) {
            relojes.current.set(id, setTimeout(() => { relojes.current.delete(id); pendientes.current.add(id); }, 1000));
          }
        } else if (relojes.current.has(id)) {
          clearTimeout(relojes.current.get(id));
          relojes.current.delete(id);
        }
      }
    }, { threshold: 0.5 });
    const cada = setInterval(enviar, 5000);
    const alOcultar = () => { if (document.hidden) enviar(); };
    document.addEventListener('visibilitychange', alOcultar);
    return () => {
      clearInterval(cada);
      document.removeEventListener('visibilitychange', alOcultar);
      observador.current?.disconnect();
      relojes.current.forEach(clearTimeout);
      relojes.current.clear();
      enviar();
    };
  }, [enviar]);

  /** ref para el <article> de cada publicación (lleva data-pub). */
  return useCallback((el) => { if (el && observador.current) observador.current.observe(el); }, []);
}

/** Abrir una foto, el PDF o «ver más»: señal para las estadísticas de quien publicó. */
export const anotarApertura = (pub) => {
  if (!pub.autor.yo) post(`/muro/${pub.id}/apertura`).catch(() => {});
};
