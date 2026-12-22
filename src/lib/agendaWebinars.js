/**
 * La fecha de una sesión de /webinars, tal como se muestra.
 * Sin fecha (o con una que no se entiende): «Fecha por confirmar».
 * Cuando la fecha ya pasó, `pasada` es true y la sesión no se
 * presenta como próxima.
 */
const FORMATO = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Bogota' });

export function fechaDeSesion(fecha, ahora = new Date()) {
  if (!fecha) return { texto: 'Fecha por confirmar', pasada: false };
  // Solo el día («2027-02-10»): vale hasta que termina ese día en Colombia.
  const dia = /^\d{4}-\d{2}-\d{2}$/.test(fecha);
  const inicio = new Date(dia ? `${fecha}T00:00:00-05:00` : fecha);
  if (Number.isNaN(inicio.getTime())) return { texto: 'Fecha por confirmar', pasada: false };
  const fin = dia ? new Date(`${fecha}T23:59:59-05:00`) : inicio;
  return { texto: FORMATO.format(inicio), pasada: fin < ahora };
}

/** «Título: detalle» → ['Título', 'Detalle.'] */
export function partirTitulo(titulo) {
  const [antes, ...resto] = titulo.split(': ');
  const detalle = resto.join(': ');
  return [antes, detalle ? `${detalle[0].toUpperCase()}${detalle.slice(1).replace(/\.$/, '')}.` : ''];
}

/** Preguntas de cada sesión: las usan la página y el HTML para buscadores. */
export const PREGUNTAS_DE_SESION = [
  ['¿Cuándo se realiza?', 'La fecha está por confirmar. Inscríbete y te avisaremos cuando la fecha y el acceso estén definidos.'],
  ['¿Tiene costo?', 'Las condiciones se informan cuando la sesión se confirma. Si tiene costo, se dice antes de la inscripción.'],
  ['¿Entregan certificado?', 'Es una sesión educativa y no promete certificado. Para formación con evaluación y certificado verificable, revisa los cursos del aula.'],
  ['¿Puedo pedir esta sesión para mi institución?', 'Sí. El tema se puede adaptar a una sesión cerrada para tu equipo. Escríbenos y armamos una propuesta según tus brechas y perfiles.'],
  ['¿Queda grabada?', 'Depende de la sesión. Cuando exista grabación se comunicará en esta misma página.'],
];
