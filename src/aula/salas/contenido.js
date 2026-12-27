/** El contenido de cada sala se descarga solo al entrar en ella. */
const SALAS = import.meta.glob('./contenido/*.js');

export async function contenidoDe(clave) {
  const cargar = clave && SALAS[`./contenido/${clave}.js`];
  if (!cargar) return null;
  const [{ default: c }, { default: fichas }] = await Promise.all([cargar(), import('./papers.js')]);
  return {
    ...c,
    clave,
    papers: c.papers.map(([pmid, diseno, responde, leer]) => ({ pmid, diseno, responde, leer, ...fichas[pmid] })),
    ideas: c.ideas.map(([titulo, pregunta, diseno, paso]) => ({ titulo, pregunta, diseno, paso })),
    busquedas: c.busquedas.map(([titulo, pubmed, scielo]) => ({ titulo, pubmed, scielo })),
  };
}
