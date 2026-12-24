import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const CADA_MS = 50;
const HASTA_MS = 5000;
// Un enlace «#seccion» nativo baja animado: en ese rato la página se mueve sola.
const ANIMACION_MS = 1000;
const GESTOS = ['pointerdown', 'touchstart', 'wheel', 'keydown'];

/** «instant»: index.css anima el desplazamiento y una animación se corta a mitad de camino. */
const subir = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

/** Los hash con «=» son de acceso (Google, enlaces del aula), no secciones. */
function seccionDe(hash) {
  if (!hash || hash === '#' || hash.includes('=')) return '';
  try { return decodeURIComponent(hash.slice(1)); } catch { return ''; }
}

/**
 * Lleva a la sección aunque la página se cargue en diferido, y la mantiene
 * en su sitio mientras termina de cargar lo de arriba. En cuanto la persona
 * toca, rueda o teclea, se suelta: nunca se le mueve la página de las manos.
 */
function irASeccion(id) {
  const inicio = Date.now();
  let ultimo = null;
  let alto = 0;
  let reloj = 0;
  const soltar = () => {
    clearInterval(reloj);
    GESTOS.forEach((g) => window.removeEventListener(g, soltar));
  };
  const ajustar = () => {
    if (Date.now() - inicio > HASTA_MS) { soltar(); return; }
    const el = document.getElementById(id);
    if (!el || el.getBoundingClientRect().top === ultimo) return;
    // Se movió sin que cambiara el alto de la página: la movió la persona
    // (barra de desplazamiento, lector de pantalla), no una carga.
    const altoAhora = document.documentElement.scrollHeight;
    if (Date.now() - inicio > ANIMACION_MS && altoAhora === alto) { soltar(); return; }
    alto = altoAhora;
    el.scrollIntoView?.({ block: 'start', behavior: 'instant' });
    ultimo = el.getBoundingClientRect().top;
  };
  GESTOS.forEach((g) => window.addEventListener(g, soltar, { passive: true }));
  reloj = setInterval(ajustar, CADA_MS);
  ajustar();
  return soltar;
}

/**
 * Dónde queda la pantalla al navegar, para todo el sitio:
 *
 * - Enlace a otra página: arranca arriba. Sin esto se conservaba la altura
 *   de la página anterior y se caía a mitad o al final de la nueva.
 * - Enlace con ancla (/instituciones#paquetes): llega a esa sección.
 * - Enlace a la página donde ya se está: vuelve arriba, como al recargar.
 * - Atrás y adelante: los resuelve el navegador, que recuerda la altura.
 * - Filtros y pestañas que solo cambian la consulta (?q=…): no se mueve.
 *
 * Va dentro del Suspense de las rutas: actúa cuando la página nueva ya
 * está pintada, no mientras aún se ve la anterior.
 */
export default function PosicionAlNavegar() {
  const { pathname, hash, key } = useLocation();
  const tipo = useNavigationType();
  const anterior = useRef(pathname);

  useLayoutEffect(() => {
    const cambio = anterior.current !== pathname;
    anterior.current = pathname;
    const id = seccionDe(hash);
    if (id) return irASeccion(id);
    if (cambio && tipo !== 'POP') subir();
    return undefined;
  }, [pathname, hash, key]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const alPulsar = (e) => {
      // Solo los enlaces que atendió el enrutador; los demás recargan solos.
      if (!e.defaultPrevented) return;
      const a = e.target.closest?.('a[href]');
      if (!a || a.target === '_blank' || a.origin !== window.location.origin || a.hash) return;
      if (a.pathname === anterior.current) subir();
    };
    document.addEventListener('click', alPulsar);
    return () => document.removeEventListener('click', alPulsar);
  }, []);

  return null;
}
