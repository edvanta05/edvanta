/**
 * La práctica de conversación del curso de inglés: qué conversación le toca a
 * cada clase y qué se puede decir de una respuesta sin IA. Solo se reconoce si
 * usa la forma que enseña la clase: no se juzga la gramática ni la pronunciación.
 */
import { useEffect, useState } from 'react';

const CORTAS = [
  [/\bcan't\b/g, 'can not'], [/\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/n't\b/g, ' not'], [/\blet's\b/g, 'let us'],
  [/'m\b/g, ' am'], [/'re\b/g, ' are'], [/'ll\b/g, ' will'], [/'s\b/g, ' is'],
];
const llano = (t) => CORTAS.reduce((s, [a, b]) => s.replace(a, b), String(t).toLowerCase().replace(/[’‘`]/g, "'"))
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/** Las formas de la clase: «Yes, it is. / No, it's …» son dos. Una indicación en español o un «…» solo no son una forma. */
export function formasDe(ayuda) {
  if (/^(Repites|Deletreas|Lo repites)\b/.test(ayuda)) return [];
  return ayuda.split(' / ').filter((f) => llano(f));
}

/** 'forma' si usó una de las formas; 'otra' si no; 'libre' si la clase no pide ninguna. */
export function revisar(respuesta, ayuda) {
  const formas = formasDe(ayuda);
  if (!formas.length) return 'libre';
  const dicho = ` ${llano(respuesta)} `;
  return formas.some((f) => {
    let desde = 0;
    return f.split('…').map(llano).filter(Boolean).every((parte) => {
      const i = dicho.indexOf(` ${parte} `, desde);
      desde = i + parte.length + 1;
      return i >= 0;
    });
  }) ? 'forma' : 'otra';
}

let cargando = null;
const cargar = () => { cargando ||= import('./practica-ingles.json').then((m) => m.default, () => { cargando = null; return {}; }); return cargando; };

/**
 * Las conversaciones de una clase, por su título: la suya, o las cinco de la
 * unidad si es la clase de repaso. Null si el curso no es de inglés o no hay.
 */
export function conversacionesDe(todas, titulo) {
  const c = todas?.[titulo];
  if (!c) return null;
  if (c.turnos) return [c];
  const unidad = `${c.llave.split('.')[0]}.`;
  return Object.values(todas).filter((x) => x.turnos && x.llave.startsWith(unidad));
}

export function usePractica(curso, clase) {
  const [todas, setTodas] = useState(null);
  const sirve = /\bingl[eé]s\b/i.test(curso || '') && Boolean(clase) && !clase.requierePago;
  useEffect(() => {
    if (!sirve) return undefined;
    let sigue = true;
    cargar().then((t) => { if (sigue) setTodas(t); });
    return () => { sigue = false; };
  }, [sirve]);
  return sirve ? conversacionesDe(todas, clase.title) : null;
}
