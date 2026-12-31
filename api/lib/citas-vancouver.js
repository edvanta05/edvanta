/**
 * Citas Vancouver de las clases.
 *
 * En el texto se escribe [1], [2,3] o [4-6]. Aquí se leen, se quitan (para
 * metadatos, conteos y voz), se enlazan en el HTML del servidor y se revisa
 * que cumplan las reglas:
 *
 *   · los números aparecen en orden, sin saltos;
 *   · toda cita tiene su referencia y toda referencia se cita;
 *   · no hay citas dentro de botones (objetivos, opciones, tarjetas de
 *     repaso) ni en títulos: un enlace ahí no se puede usar.
 *
 * El orden se mide en el texto que siempre está a la vista. Lo que se abre al
 * responder (retroalimentación, pistas, soluciones) puede repetir una fuente,
 * pero no estrenarla.
 */

const CITA = /\[(\d{1,2}(?:\s*[-–,]\s*\d{1,2})*)\]/g;

export const usaVancouver = (d) => d?.estiloCitas === 'vancouver';

/** «2,4-6» → [2, 4, 5, 6] */
export function numerosDeCita(dentro) {
  return dentro.split(',').flatMap((parte) => {
    const [a, b] = parte.split(/[-–]/).map((n) => Number(n.trim()));
    if (b === undefined) return [a];
    return Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
  });
}

/** Parte un texto en trozos: { texto } o { cita, numeros }. */
export function partirCitas(t) {
  const salida = [];
  let fin = 0;
  for (const m of String(t || '').matchAll(CITA)) {
    if (m.index > fin) salida.push({ texto: t.slice(fin, m.index) });
    salida.push({ cita: m[1].replace(/\s+/g, ''), numeros: numerosDeCita(m[1]) });
    fin = m.index + m[0].length;
  }
  if (fin < String(t || '').length) salida.push({ texto: t.slice(fin) });
  return salida;
}

/** El texto sin números de cita y sin el espacio que los separaba. */
export const sinCitas = (t) => String(t || '').replace(new RegExp(`\\s*${CITA.source}`, 'g'), '');

/** HTML ya escapado → cada [n] como superíndice enlazado; la primera de cada una lleva id para volver. */
export function conCitasEnlazadas(html) {
  const vistas = new Set();
  return html.replace(CITA, (_, dentro) => {
    const enlaces = dentro.split(',').map((parte) => {
      const nums = numerosDeCita(parte);
      const nuevas = nums.filter((n) => !vistas.has(n));
      nuevas.forEach((n) => vistas.add(n));
      const anclas = nuevas.filter((n) => n !== nuevas[0]).map((n) => `<span id="cita-${n}"></span>`).join('');
      return `${anclas}<a href="#ref-${nums[0]}"${nuevas.length ? ` id="cita-${nuevas[0]}"` : ''}>${parte.trim()}</a>`;
    });
    return `<sup>[${enlaces.join(',')}]</sup>`;
  });
}

const textosDeFigura = (f) => [
  ...(f.filas || []).flat(),
  ...(f.preguntas || []).flatMap((p) => [p.pregunta, ...p.respuestas.flatMap((r) => [r.cuando, r.hacer])]),
  ...(f.hitos || []).flatMap((h) => [h.cuando, h.texto]),
  ...(f.nodos || []).flatMap((n) => [n.texto]),
  f.resultado, f.texto, f.nota, f.fuente,
];

/** Textos siempre visibles que pueden citar, en el orden en que se leen. */
export function visibles(d) {
  const pies = (n) => (d.ilustraciones || []).filter((m) => m.despuesDe === n).map((m) => m.pie);
  return [
    ...(d.bienvenida ? [...pies(0), d.gancho.texto] : [d.gancho.texto, ...pies(0)]),
    ...d.conceptos.map((c) => c.definicion),
    ...d.secciones.flatMap((s, i) => [
      ...s.parrafos,
      ...pies(i + 1),
      ...(d.figuras || []).filter((f) => f.despuesDe === i + 1).flatMap(textosDeFigura),
    ]),
    d.ejemploResuelto?.enunciado,
    ...(d.ejemploResuelto?.pasos || []).flatMap((p) => [p.accion, p.porque]),
    d.ejemploResuelto?.conclusion,
    d.practica?.enunciado,
    d.proceso?.intro,
    ...(d.proceso?.pasos || []).map((p) => p.detalle),
    d.caso?.contexto,
    ...d.errores.flatMap((e) => [e.error, e.correccion]),
    ...d.resumen,
  ].filter(Boolean);
}

/** Textos que se abren al responder. */
function ocultos(d) {
  return [
    ...(d.activacion || []).map((a) => a.respuesta),
    ...(d.pausas || []).flatMap((p) => p.opciones.map((o) => o.retro)),
    ...(d.practica?.pistas || []), ...(d.practica?.solucion || []),
    ...(d.caso?.opciones || []).map((o) => o.retro),
  ].filter(Boolean);
}

/** Textos donde una cita no se puede usar: títulos y botones. */
function sinEnlace(d) {
  return [
    ['gancho.titulo', d.gancho.titulo],
    ...(d.bienvenida ? [['bienvenida.texto', d.bienvenida.texto]] : []),
    ...(d.objetivo ? [['objetivo', d.objetivo]] : []),
    ...d.objetivos.map((t, i) => [`objetivos.${i}`, t]),
    ...d.conceptos.map((c, i) => [`conceptos.${i}.termino`, c.termino]),
    ...(d.mapa ? [['mapa.centro', d.mapa.centro], ...d.mapa.ramas.flatMap((r, i) => [r.titulo, ...r.nodos].map((t) => [`mapa.ramas.${i}`, t]))] : []),
    ...d.secciones.map((s, i) => [`secciones.${i}.titulo`, s.titulo]),
    ...(d.figuras || []).map((f, i) => [`figuras.${i}.titulo`, f.titulo]),
    ...(d.activacion || []).map((a, i) => [`activacion.${i}.pregunta`, a.pregunta]),
    ...(d.pausas || []).flatMap((p, i) => [p.pregunta, ...p.opciones.map((o) => o.texto)].map((t) => [`pausas.${i}`, t])),
    ...(d.caso ? [d.caso.titulo, d.caso.pregunta, ...d.caso.opciones.map((o) => o.texto)].map((t) => ['caso', t]) : []),
    ...(d.acciones || []).flatMap((a, i) => [a.titulo, a.texto, a.boton].map((t) => [`acciones.${i}`, t])),
    // Las diapositivas citan con su campo `fuentes`, no en el texto.
    ...(d.presentaciones || []).flatMap((p, i) => [p.titulo, p.descripcion, ...p.diapositivas.flatMap((s) => [s.titulo, ...s.puntos, s.dato?.valor, s.dato?.texto, s.nota, s.frase, s.chat?.titulo, ...(s.chat?.mensajes || []).map((m) => m.texto), s.chat?.pie, ...(s.compara || []).flatMap((c) => [c.titulo, ...c.puntos]), ...(s.etiquetas || []).flatMap((e) => [e.titulo, e.texto])])]
      .filter(Boolean).map((t) => [`presentaciones.${i}`, t])),
    ...d.comprueba.flatMap((c, i) => [c.pregunta, c.respuesta].map((t) => [`comprueba.${i}`, t])),
  ];
}

const citasDe = (t) => partirCitas(t).flatMap((p) => p.numeros || []);

/** null si todo está bien; si no, { mensaje, campo }. */
export function revisarCitas(d) {
  const total = d.referencias.length;
  const mal = sinEnlace(d).find(([, t]) => citasDe(t).length);
  if (mal) return { mensaje: 'Aquí no puede ir una cita: es un título o un botón.', campo: mal[0] };
  let ultima = 0;
  for (const t of visibles(d)) {
    for (const n of citasDe(t)) {
      if (n < 1 || n > total) return { mensaje: `La cita [${n}] no tiene referencia.`, campo: 'referencias' };
      if (n > ultima + 1) return { mensaje: `La cita [${n}] aparece antes que la [${ultima + 1}]: numera en orden de aparición («${t.slice(0, 60)}…»).`, campo: 'referencias' };
      ultima = Math.max(ultima, n);
    }
  }
  if (ultima < total) return { mensaje: `La referencia ${ultima + 1} no se cita en el texto.`, campo: `referencias.${ultima}` };
  const suelta = ocultos(d).flatMap(citasDe).find((n) => n < 1 || n > total);
  if (suelta !== undefined) return { mensaje: `La cita [${suelta}] no tiene referencia.`, campo: 'referencias' };
  return null;
}
