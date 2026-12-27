/**
 * ============================================================
 *  Portafolio Edvanta en territorio — documentos, avance y citas
 *
 *  Una sola fuente para tres lugares: la página del aula
 *  (Comunidad › En territorio › Proyectos), los documentos de
 *  docs/proyectos/edvanta-en-territorio (los escribe
 *  scripts/generar-proyectos-territorio.mjs) y las pruebas.
 *
 *  Sin dependencias de Node: también lo usa el navegador.
 *
 *  CITAS (Vancouver)
 *    El texto lleva [[clave]] o [[a]] [[b]]; documento() recorre el
 *    documento en orden de lectura, numera cada fuente la primera vez que
 *    aparece y escribe [1], [2,3] o [4-6]. La lista de referencias sale
 *    en ese orden. Una clave que no exista en fuentes.js rompe la prueba.
 * ============================================================
 */
import { FUENTES } from './fuentes.js';
import { PORTAFOLIO } from './portafolio.js';
import { NIVELES, PROYECTOS } from './proyectos.js';

export { FUENTES, PORTAFOLIO, PROYECTOS };

const MARCA = /\[\[([a-z0-9_]+(?:,[a-z0-9_]+)*)\]\]/gi;
/** «[[a]] [[b]]» → «[[a,b]]»: una sola cita con dos números. */
const juntar = (t) => String(t ?? '').replace(/\]\]\s*\[\[/g, ',');
export const clavesCitadas = (t) => [...juntar(t).matchAll(MARCA)].flatMap((m) => m[1].split(','));

/** [1, 2, 3, 5] → «1-3,5»; dos seguidos van con coma: «1,2». */
export function rangos(numeros) {
  const n = [...new Set(numeros)].sort((a, b) => a - b);
  const partes = [];
  for (let i = 0; i < n.length;) {
    let j = i;
    while (j + 1 < n.length && n[j + 1] === n[j] + 1) j++;
    partes.push(j - i >= 2 ? `${n[i]}-${n[j]}` : n.slice(i, j + 1).join(','));
    i = j + 1;
  }
  return partes.join(',');
}

function numerador() {
  const orden = [];
  const numero = new Map();
  const citar = (t) => juntar(t).replace(MARCA, (_, dentro) => {
    const nums = dentro.split(',').map((clave) => {
      if (!FUENTES[clave]) throw new Error(`Cita sin fuente: ${clave}`);
      if (!numero.has(clave)) { orden.push(clave); numero.set(clave, orden.length); }
      return numero.get(clave);
    });
    return `[${rangos(nums)}]`;
  });
  return { citar, referencias: () => orden.map((clave, i) => ({ n: i + 1, clave, ...FUENTES[clave] })) };
}

/* ── Bloques ──────────────────────────────────────────────── */

const parrafo = (texto) => ({ tipo: 'parrafo', texto });
const subtitulo = (texto) => ({ tipo: 'subtitulo', texto });
const lista = (items, ordenada = false) => ({ tipo: 'lista', items, ordenada });
const tabla = (columnas, filas) => ({ tipo: 'tabla', columnas, filas });
const ficha = (filas) => ({ tipo: 'ficha', filas });

/** Pasa cada texto del documento por la numeración, en orden de lectura. */
function numerarBloques(secciones, citar) {
  return secciones.map((s) => ({
    ...s,
    bloques: s.bloques.map((b) => {
      if (b.tipo === 'lista') return { ...b, items: b.items.map(citar) };
      if (b.tipo === 'tabla') return { ...b, filas: b.filas.map((f) => f.map(citar)) };
      if (b.tipo === 'ficha') return { ...b, filas: b.filas.map(([k, v]) => [k, citar(v)]) };
      return { ...b, texto: citar(b.texto) };
    }),
  }));
}

export const nombreDeNivel = (n) => NIVELES[n] || n;
const FASE = Object.fromEntries(PORTAFOLIO.fases.map((f) => [f.clave, f.nombre]));

/** El documento completo de un proyecto: acta, plan, jornada piloto, marketing y referencias. */
export function documento(p) {
  const { citar, referencias } = numerador();
  const m = p.marketing;
  const secciones = [
    {
      id: 'acta',
      titulo: '1. Acta del proyecto',
      bloques: [
        ficha([
          ['Código', p.codigo],
          ['Programa', PORTAFOLIO.nombre],
          ['Estado', PORTAFOLIO.estado],
          ['Patrocinadora', 'Karla Hernández, dirección de Edvanta'],
          ['Líder del proyecto', 'Químico farmacéutico con tarjeta profesional, por designar'],
          ['Versión', `${PORTAFOLIO.version} · ${PORTAFOLIO.fecha}`],
        ]),
        parrafo(p.resumen),
        subtitulo('1.1 Justificación'),
        ...p.justificacion.map(parrafo),
        subtitulo('1.2 Objetivo general'),
        parrafo(p.objetivoGeneral),
        subtitulo('1.3 Objetivos específicos'),
        lista(p.objetivos, true),
        subtitulo('1.4 Alcance: lo que incluye'),
        lista(p.incluye),
        subtitulo('1.5 Alcance: lo que no incluye'),
        lista(p.excluye),
        subtitulo('1.6 Población'),
        lista(p.poblacion),
      ],
    },
    {
      id: 'plan',
      titulo: '2. Plan de gestión',
      bloques: [
        subtitulo('2.1 Entregables (EDT)'),
        tabla(['Código', 'Entregable', 'Criterio de aceptación'], p.entregables.map((e) => [e.codigo, e.nombre, e.criterio])),
        subtitulo('2.2 Cronograma (semanas desde la aprobación del acta)'),
        tabla(['Semanas', 'Fase', 'Actividades', 'Hito'], p.cronograma.map((c) => [c.semanas, c.fase, c.actividades, c.hito])),
        subtitulo('2.3 Equipo y responsabilidades'),
        tabla(['Rol', 'Responsabilidad'], p.equipo.map((e) => [e.rol, e.hace])),
        subtitulo('2.4 Interesados'),
        tabla(['Interesado', 'Qué espera', 'Cómo se le gestiona'], p.interesados.map((i) => [i.quien, i.espera, i.como])),
        subtitulo('2.5 Riesgos'),
        tabla(['Riesgo', 'Probabilidad', 'Impacto', 'Respuesta', 'Dueño'], p.riesgos.map((r) => [r.riesgo, nombreDeNivel(r.prob), nombreDeNivel(r.impacto), r.respuesta, r.dueno])),
        subtitulo('2.6 Recursos (se cotizan en la planeación)'),
        tabla(['Rubro', 'Quién lo aporta'], p.recursos.map((r) => [r.rubro, r.quien])),
        subtitulo('2.7 Indicadores'),
        tabla(['Indicador', 'Fórmula', 'Meta', 'Fuente'], p.indicadores.map((i) => [i.nombre, i.formula, i.meta, i.fuente])),
        parrafo('Las metas son propuestas: se aprueban con el acta y se ajustan con lo que enseñe el piloto.'),
        subtitulo('2.8 Criterios de cierre'),
        lista(p.cierre),
      ],
    },
    {
      id: 'jornada',
      titulo: '3. Jornada piloto en el aula',
      bloques: [
        parrafo('Se crea desde Comunidad › En territorio con el botón «Crear la jornada piloto». Nace en preparación: nadie recibe nada hasta que tenga fecha, cupos, responsable y lugar, y se convoque con aprobación.'),
        ficha([
          ['Título', p.jornada.titulo],
          ['Descripción', p.jornada.descripcion],
          ['Modalidad', p.jornada.modalidad === 'virtual' ? 'Virtual' : 'Presencial'],
          ['Horas', String(p.jornada.horas).replace('.', ',')],
          ['Cupos para voluntarios', String(p.jornada.cupos)],
          ['Requisitos', p.jornada.requisitos],
        ]),
      ],
    },
    {
      id: 'marketing',
      titulo: '4. Estrategia de marketing',
      bloques: [
        subtitulo('4.1 Objetivos'),
        ficha([['Social', m.objetivos.social], ['Empresarial', m.objetivos.empresarial]]),
        subtitulo('4.2 Propuesta de valor'),
        parrafo(m.propuesta),
        subtitulo('4.3 Públicos y mensajes'),
        tabla(['Público', 'Qué necesita', 'Mensaje'], m.publicos.map((x) => [x.quien, x.necesita, x.mensaje])),
        subtitulo('4.4 Contenidos clave'),
        lista(m.mensajes),
        subtitulo('4.5 Canales'),
        tabla(['Canal', 'Uso'], m.canales.map((c) => [c.canal, c.uso])),
        subtitulo('4.6 Calendario (semanas desde la aprobación del acta)'),
        tabla(['Semanas', 'Acción'], m.calendario.map((c) => [c.semanas, c.accion])),
        subtitulo('4.7 Embudo: de lo social a lo empresarial'),
        tabla(['Etapa', 'Acción', 'Producto'], m.embudo.map((e) => [e.etapa, e.accion, e.producto])),
        subtitulo('4.8 Indicadores de marketing'),
        tabla(['Indicador', 'Meta'], m.indicadores.map((i) => [i.nombre, i.meta])),
        subtitulo('4.9 Lo que no se hace'),
        lista(m.noSeHace),
      ],
    },
  ];
  const numeradas = numerarBloques(secciones, citar);
  return { codigo: p.codigo, linea: p.linea, titulo: `${p.codigo} · ${p.nombre}`, lema: p.lema, secciones: numeradas, referencias: referencias() };
}

/** El documento del portafolio: gobierno, fases, reglas, prioridad, marketing común. */
export function documentoDelPortafolio() {
  const { citar, referencias } = numerador();
  const P = PORTAFOLIO;
  const secciones = [
    {
      id: 'proposito',
      titulo: '1. Propósito y contexto',
      bloques: [
        ficha([['Estado', P.estado], ['Versión', `${P.version} · ${P.fecha}`], ['Patrocinadora', 'Karla Hernández, dirección de Edvanta']]),
        parrafo(P.proposito),
        ...P.contexto.map(parrafo),
      ],
    },
    {
      id: 'proyectos',
      titulo: '2. Los proyectos',
      bloques: [tabla(['Código', 'Proyecto', 'Línea del aula', 'En una frase'], PROYECTOS.map((p) => [p.codigo, p.nombre, p.linea, p.lema]))],
    },
    {
      id: 'gobierno',
      titulo: '3. Gobierno',
      bloques: [tabla(['Rol', 'Quién', 'Qué hace'], P.gobierno.map((g) => [g.rol, g.quien, g.hace]))],
    },
    {
      id: 'ciclo',
      titulo: '4. Ciclo de vida y compuertas',
      bloques: [
        tabla(['Fase', 'Qué pasa', 'Compuerta para pasar'], P.fases.map((f) => [f.nombre, f.que, f.compuerta])),
        parrafo('En el aula la fase se calcula sola con las jornadas de cada línea: sin jornadas, Inicio; solo en preparación, Planeación; con convocatoria abierta o cupos cerrados, Ejecución; con jornadas realizadas y ninguna activa, Evaluación.'),
      ],
    },
    {
      id: 'cadencia',
      titulo: '5. Seguimiento',
      bloques: [tabla(['Cuándo', 'Qué'], P.cadencia.map((c) => [c.cuando, c.que]))],
    },
    {
      id: 'reglas',
      titulo: '6. Reglas que no se negocian',
      bloques: P.reglas.flatMap((r) => [subtitulo(r.titulo), parrafo(r.texto)]),
    },
    {
      id: 'prioridad',
      titulo: '7. Prioridad propuesta para 2027',
      bloques: [
        tabla(['Cuándo', 'Proyectos', 'Por qué'], P.prioridad.map((x) => [x.cuando, x.proyectos.join(', '), x.porque])),
        parrafo('Es una propuesta: la decide la patrocinadora en la primera revisión del portafolio.'),
      ],
    },
    {
      id: 'indicadores',
      titulo: '8. Indicadores del portafolio',
      bloques: [tabla(['Indicador', 'Fórmula', 'Fuente', 'Frecuencia'], P.indicadores.map((i) => [i.nombre, i.formula, i.fuente, i.frecuencia]))],
    },
    {
      id: 'marketing',
      titulo: '9. Marco común de marketing',
      bloques: [
        parrafo(P.marketing.enfoque),
        subtitulo('9.1 Principios'),
        lista(P.marketing.principios),
        subtitulo('9.2 Embudo común'),
        tabla(['Etapa', 'Qué', 'Dónde'], P.marketing.embudo.map((e) => [e.etapa, e.que, e.donde])),
      ],
    },
    {
      id: 'plantillas',
      titulo: '10. Plantillas',
      bloques: [tabla(['Plantilla', 'Para qué'], P.plantillas.map((x) => [x.nombre, x.para]))],
    },
    {
      id: 'citas',
      titulo: '11. Cómo se cita',
      bloques: [
        parrafo('Todo el portafolio usa la norma Vancouver: números en el orden en que aparece cada fuente, entre corchetes, y una lista al final de cada documento. Se siguen las Recomendaciones del ICMJE [[icmje2026]] y Citing Medicine de la NLM [[patrias2007]].'),
        lista([
          'Artículos: autores (hasta seis y «et al»), título, revista abreviada, año;volumen(número):páginas, y DOI, copiados de PubMed.',
          'Normas colombianas: autor institucional, norma (fecha de expedición), título o asunto, y Diario Oficial con su número y fecha de publicación.',
          'Documentos de organismos: autor institucional, título, ciudad, editor y año; si se consultan en línea, [Internet], fecha de consulta y dirección.',
        ]),
      ],
    },
  ];
  return { codigo: P.codigo, titulo: P.nombre, secciones: numerarBloques(secciones, citar), referencias: referencias() };
}

/* ── Avance en el aula ────────────────────────────────────── */

/**
 * Fase y cifras de un proyecto según sus jornadas (las iniciativas del
 * aula de su línea). Solo cuenta lo registrado: nada se estima.
 */
export function avanceDelProyecto(p, iniciativas = []) {
  const suyas = iniciativas.filter((i) => i.linea === p.linea);
  const cuantas = (e) => suyas.filter((i) => i.estado === e).length;
  const jornadas = { preparacion: cuantas('preparacion'), convocatoria: cuantas('convocatoria'), cerrada: cuantas('cerrada'), realizada: cuantas('realizada'), cancelada: cuantas('cancelada') };
  let fase = 'inicio';
  if (jornadas.convocatoria + jornadas.cerrada > 0) fase = 'ejecucion';
  else if (jornadas.preparacion > 0) fase = 'planeacion';
  else if (jornadas.realizada > 0) fase = 'evaluacion';
  const realizadas = suyas.filter((i) => i.estado === 'realizada');
  const suma = (f) => realizadas.reduce((t, i) => t + (Number(f(i)) || 0), 0);
  return {
    fase,
    nombreDeFase: FASE[fase],
    jornadas,
    participantes: suma((i) => i.participantes),
    beneficiados: suma((i) => i.beneficiados),
    horasVoluntarias: Math.round(suma((i) => Number(i.horas || 0) * Number(i.participantes || 0))),
  };
}

/** Los valores del formulario de iniciativa, listos para crear la jornada piloto. */
export function jornadaPiloto(p) {
  const j = p.jornada;
  return {
    linea: p.linea, titulo: j.titulo, descripcion: j.descripcion, modalidad: j.modalidad,
    horas: String(j.horas).replace('.', ','), cupos: String(j.cupos), requisitos: j.requisitos,
    lugar: '', municipio: '', departamento: '', fecha: '', aliado: '', responsable: '',
  };
}

export const proyectoDeLinea = (linea) => PROYECTOS.find((p) => p.linea === linea) || null;

/* ── Markdown (docs/proyectos/edvanta-en-territorio) ──────── */

const celda = (t) => String(t).replace(/\|/g, '\\|').replace(/\n/g, ' ');

export function aMarkdown(doc, { subtitulo: sub } = {}) {
  const l = [
    '<!-- Generado por scripts/generar-proyectos-territorio.mjs desde api/lib/aula/territorio. No se edita a mano: cambia el código y vuelve a generar. -->',
    '',
    `# ${doc.titulo}`,
    '',
  ];
  if (sub || doc.lema) l.push(`*${sub || doc.lema}*`, '');
  for (const s of doc.secciones) {
    l.push(`## ${s.titulo}`, '');
    for (const b of s.bloques) {
      if (b.tipo === 'parrafo') l.push(b.texto, '');
      else if (b.tipo === 'subtitulo') l.push(`### ${b.texto}`, '');
      else if (b.tipo === 'lista') l.push(...b.items.map((x, i) => (b.ordenada ? `${i + 1}. ${x}` : `- ${x}`)), '');
      else if (b.tipo === 'ficha') l.push('| | |', '|---|---|', ...b.filas.map(([k, v]) => `| **${celda(k)}** | ${celda(v)} |`), '');
      else if (b.tipo === 'tabla') l.push(`| ${b.columnas.map(celda).join(' | ')} |`, `|${b.columnas.map(() => '---').join('|')}|`, ...b.filas.map((f) => `| ${f.map(celda).join(' | ')} |`), '');
    }
  }
  l.push('## Referencias', '', ...doc.referencias.map((r) => `${r.n}. ${r.texto}`), '');
  return l.join('\n');
}

export const archivoDe = (p) => `${p.codigo.toLowerCase()}-${p.linea}.md`;

/** { 'ruta relativa': contenido } de toda la carpeta de documentos. */
export function documentosMarkdown() {
  const indice = [
    '<!-- Generado por scripts/generar-proyectos-territorio.mjs. No se edita a mano. -->',
    '',
    `# ${PORTAFOLIO.nombre}`,
    '',
    `${PORTAFOLIO.proposito}`,
    '',
    `Estado: **${PORTAFOLIO.estado}** · Versión ${PORTAFOLIO.version} · ${PORTAFOLIO.fecha}. Referencias en norma Vancouver.`,
    '',
    'En el aula: **Comunidad › En territorio › Proyectos** muestra lo mismo, con la fase y las cifras de cada proyecto calculadas a partir de sus jornadas.',
    '',
    '| Documento | Qué tiene |',
    '|---|---|',
    '| [Portafolio](00-portafolio.md) | Gobierno, ciclo de vida, reglas, prioridad 2027, indicadores y marco común de marketing |',
    ...PROYECTOS.map((p) => `| [${p.codigo} · ${p.nombre}](${archivoDe(p)}) | Acta, plan de gestión, jornada piloto, estrategia de marketing y referencias |`),
    '',
    'Para cambiar un texto: edita `api/lib/aula/territorio/` y corre `node scripts/generar-proyectos-territorio.mjs`. Las pruebas revisan que las citas estén completas, en orden y que estos archivos estén al día.',
    '',
  ].join('\n');
  return {
    'README.md': indice,
    '00-portafolio.md': aMarkdown(documentoDelPortafolio(), { subtitulo: 'Gobierno y reglas comunes de los seis proyectos' }),
    ...Object.fromEntries(PROYECTOS.map((p) => [archivoDe(p), aMarkdown(documento(p))])),
  };
}
