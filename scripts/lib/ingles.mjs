/** Carga las doce unidades de Inglés A1 y comprueba que cada clase esté completa. */
import * as M from '../../contenido/idiomas/metodologia.mjs';
import { MOMENTOS } from '../../contenido/idiomas/ingles-a1-farmaceuticos/comun.mjs';

export { M, MOMENTOS };
export const UNIDADES = await Promise.all(M.MAPA.map((_, i) => import(`../../contenido/idiomas/ingles-a1-farmaceuticos/unidad-${i + 1}.mjs`)));

export const PARTES = { escuchar: ['Escuchar y leer', '#0b7f87'], hablar: ['Hablar y escribir', '#1138a8'], lengua: ['Estudiar la lengua', '#6a3fd0'], fluidez: ['Ganar fluidez', '#a84a05'] };
export const QUE = {
  recuerda: 'Dice de memoria lo de la clase anterior e intenta lo de hoy antes de que se lo expliquen.',
  escucha: 'Oye una conversación del trabajo: una vez sin texto y otra con texto. Responde tres preguntas.',
  frases: 'Ve las cinco frases de la clase y una regla corta, comparada con el español.',
  sonido: 'Distingue dos sonidos parecidos, los repite y ve qué se le entendió.',
  guiada: 'Cinco ejercicios cortos. En cada error, la explicación.',
  conversa: 'La tutora virtual pregunta y la persona responde con sus datos. Corrige un error a la vez.',
  vueltas: 'La misma tarea tres veces: con apoyo, con pistas y sin ayuda.',
  otra: 'Una conversación nueva con las mismas frases, para comprobar que las entiende en otro lugar.',
};

export function revisar() {
  const fallas = [];
  const todo = JSON.stringify([M.PRINCIPIOS, M.HORAS, M.NIVEL, M.NECESIDAD]);
  const citadas = [...new Set([...todo.matchAll(/\[(\d+(?:,\d+)*)\]/g)].flatMap((m) => m[1].split(',').map(Number)))].sort((a, b) => a - b);
  if (citadas.join() !== M.FUENTES.map((_, i) => i + 1).join()) fallas.push(`Citas y fuentes no coinciden: ${citadas}`);
  if (MOMENTOS.reduce((s, m) => s + m.min, 0) !== 45) fallas.push('Los momentos no suman 45 minutos.');
  const pide = { dialogo: 6, preguntas: 3, frases: 5, cambia: 5, guiada: 5, conversa: 5, vueltas: 3, repaso: 5, puedo: 2 };
  // Las palabras que cuentan para saber si un repaso trae algo ya enseñado.
  const palabras = (t) => new Set(t.toLowerCase().replaceAll('’', "'").replace(/[^a-z' ]/g, ' ').split(' ').filter((w) => w.length > 2));
  const texto = (c) => JSON.stringify([c.dialogo, c.frases, c.cambia, c.fijate, c.guiada, c.conversa]);
  let previo = null;
  UNIDADES.forEach(({ UNIDAD, CLASES, CIERRE }, i) => {
    if (UNIDAD.numero !== i + 1 || UNIDAD.titulo !== M.MAPA[i][0]) fallas.push(`Unidad ${i + 1}: el número o el título no coincide con el mapa.`);
    if (CLASES.map((c) => c.n).join() !== '1,2,3,4,5') fallas.push(`Unidad ${i + 1}: faltan clases.`);
    for (const c of CLASES) {
      const q = `Unidad ${i + 1}, clase ${c.n}`;
      for (const [k, n] of Object.entries(pide)) if ((c[k]?.length || 0) < n) fallas.push(`${q}: ${k} tiene ${c[k]?.length || 0} de ${n}.`);
      for (const k of ['titulo', 'es', 'recuerda', 'escena', 'tarea']) if (!c[k]) fallas.push(`${q}: falta ${k}.`);
      for (const d of c.dialogo) if (d.length !== 3) fallas.push(`${q}: al diálogo le falta una traducción (${d[1]}).`);
      for (const f of c.frases) if (f.length !== 3) fallas.push(`${q}: frase incompleta (${f[0]}).`);
      if (c.fijate.mal === c.fijate.bien) fallas.push(`${q}: la regla repite el error.`);
      if (c.sonido.pares.length !== 3 || c.sonido.pares.some(([a, b]) => a === b)) fallas.push(`${q}: pares de sonido.`);
      if (previo && !/^De la (clase|unidad)/.test(c.repaso.at(-1)[0])) fallas.push(`${q}: el repaso no trae nada de lo anterior.`);
      const aca = palabras(texto(c)); const antes = previo ? palabras(texto(previo)) : new Set();
      c.repaso.forEach(([, en], k) => {
        const de = k === 4 && previo ? antes : aca;
        const faltan = [...palabras(en)].filter((w) => !de.has(w));
        if (faltan.length > 1) fallas.push(`${q}: el repaso «${en}» usa palabras que no están en su clase: ${faltan.join(', ')}.`);
      });
      previo = c;
    }
    if (CIERRE.partes.length !== 5 || CIERRE.criterios.length !== 4 || CIERRE.escucha.preguntas.length !== 5) fallas.push(`Unidad ${i + 1}: el cierre está incompleto.`);
  });
  return fallas;
}

/** «My team: cuenta qué hace tu equipo», o «How often? Di con qué frecuencia…» si ya cierra con signo. */
export const conTraduccion = (en, es) => (/[?!.]$/.test(en) ? `${en} ${es}` : `${en}: ${es.charAt(0).toLowerCase()}${es.slice(1)}`);
/** Los títulos de las clases en el aula, con la llave de videos.json («unidad.clase»). */
export const CLASES_DEL_AULA = UNIDADES.flatMap(({ UNIDAD: u, CLASES, CIERRE }) => [
  ...CLASES.map((c, i) => ({ llave: `${u.numero}.${i + 1}`, titulo: conTraduccion(c.titulo, c.es) })),
  { llave: `${u.numero}.6`, titulo: conTraduccion(CIERRE.titulo, `Repaso y prueba de la unidad ${u.numero}`) },
]);
