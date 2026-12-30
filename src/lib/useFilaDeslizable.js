import { useCallback, useEffect, useRef, useState } from 'react';

/** Una fila que se desliza: su referencia, si hay más a cada lado y cómo moverla. */
export function useFilaDeslizable(cuantos) {
  const pista = useRef(null);
  const [puede, setPuede] = useState({ atras: false, adelante: false });

  const medir = useCallback(() => {
    const el = pista.current;
    if (!el) return;
    const atras = el.scrollLeft > 4;
    const adelante = el.scrollLeft < el.scrollWidth - el.clientWidth - 4;
    setPuede((p) => (p.atras === atras && p.adelante === adelante ? p : { atras, adelante }));
  }, []);

  // Se mide cuando el navegador ya calculó el diseño (ResizeObserver), no
  // justo después de pintar las tarjetas: leer scrollWidth ahí forzaba un
  // recálculo de diseño de unos 50 ms en el celular (PageSpeed, 21-dic-2026).
  useEffect(() => {
    const el = pista.current;
    if (!el) return undefined;
    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(() => medir());
      ro.observe(el);
      if (el.firstElementChild) ro.observe(el.firstElementChild);
      return () => ro.disconnect();
    }
    const id = requestAnimationFrame(medir);
    window.addEventListener('resize', medir);
    return () => { cancelAnimationFrame(id); window.removeEventListener('resize', medir); };
  }, [medir, cuantos]);

  const mover = (dir) => pista.current?.scrollBy({ left: dir * pista.current.clientWidth * 0.9, behavior: 'smooth' });

  return { pista, puede, medir, mover };
}
