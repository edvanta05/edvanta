/** Deshacer y rehacer de una lista de bloques. Lo que se escribe seguido en un mismo campo es un solo paso. */
import { useCallback, useRef, useState } from 'react';

const MAXIMO = 120; const JUNTAR_MS = 1200;
export function useHistorial(valor, onChange) {
  const h = useRef({ antes: [], despues: [], actual: valor, visto: valor, grupo: null, hora: 0 });
  const [, pintar] = useState(0);
  // Un cambio de fuera (IA, otra versión) también se puede deshacer.
  const nuevoValor = valor !== h.current.visto;
  h.current.visto = valor;
  if (nuevoValor && valor !== h.current.actual) {
    if (h.current.actual?.length) h.current.antes = [...h.current.antes, h.current.actual].slice(-MAXIMO);
    h.current.despues = []; h.current.actual = valor; h.current.grupo = null;
  }
  const salir = useRef(onChange);
  salir.current = onChange;
  const cambiar = useCallback((fn, grupo = null) => {
    const s = h.current; const n = typeof fn === 'function' ? fn(s.actual) : fn;
    if (n === s.actual) return;
    const ahora = Date.now();
    if (!(grupo && grupo === s.grupo && ahora - s.hora < JUNTAR_MS)) s.antes = [...s.antes, s.actual].slice(-MAXIMO);
    s.despues = []; s.actual = n; s.grupo = grupo; s.hora = ahora;
    salir.current(n); pintar((x) => x + 1);
  }, []);
  const ir = useCallback((desde, hacia) => {
    const s = h.current; const l = s[desde];
    if (!l.length) return;
    s[hacia] = [...s[hacia], s.actual]; s.actual = l[l.length - 1]; s[desde] = l.slice(0, -1); s.grupo = null;
    salir.current(s.actual); pintar((x) => x + 1);
  }, []);
  return { cambiar, deshacer: useCallback(() => ir('antes', 'despues'), [ir]), rehacer: useCallback(() => ir('despues', 'antes'), [ir]), hayAntes: h.current.antes.length > 0, hayDespues: h.current.despues.length > 0 };
}
