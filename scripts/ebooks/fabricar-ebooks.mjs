#!/usr/bin/env node
/**
 * ============================================================
 *  Fábrica de ebooks de Edvanta
 *
 *  Arma, diseña y exporta en PDF ebooks y colecciones para cuatro
 *  públicos (pacientes, químicos farmacéuticos, estudiantes técnicos y
 *  estudiantes universitarios) a partir de contenido ya escrito y citado:
 *  las clases del Aula en el formato de diciembre de 2026, las guías de
 *  condición de Edvanta Contigo, las páginas de Feliz Sin Tiroides, el
 *  Vademécum de Edvanta y los casos clínicos. Las imágenes son figuras de revistas
 *  científicas de acceso abierto, curadas como las de las clases.
 *
 *  Qué se publica y para quién: contenido/ebooks/plan.mjs.
 *  Cómo funciona y cómo se activa un producto: docs/EBOOKS.md.
 *
 *  Uso:
 *    node scripts/ebooks/fabricar-ebooks.mjs                 todo
 *    node scripts/ebooks/fabricar-ebooks.mjs --plan          solo lista lo que saldría
 *    node scripts/ebooks/fabricar-ebooks.mjs --publico pacientes
 *    node scripts/ebooks/fabricar-ebooks.mjs --coleccion farmacoterapia-de-la-diabetes-guia-profesional
 *    node scripts/ebooks/fabricar-ebooks.mjs --ebook vih-guia-para-pacientes
 *    node scripts/ebooks/fabricar-ebooks.mjs --sin-pdf       catálogo y HTML, sin imprimir
 *    node scripts/ebooks/fabricar-ebooks.mjs --solo-catalogo rehace solo el catálogo (y suma
 *                                    los PDF propios), sin armar ni imprimir
 *    node scripts/ebooks/fabricar-ebooks.mjs --paralelo 3
 *    node scripts/ebooks/fabricar-ebooks.mjs --sin-imprenta  solo el PDF digital
 *
 *  Salida:
 *    salida/ebooks/pdf/<colección>/<ebook>.pdf   (digital, con cubierta; no se versiona)
 *    salida/ebooks/imprenta/<colección>/<ebook>-interior.pdf   (interior para imprenta)
 *    salida/ebooks/imprenta/<colección>/<ebook>-cubierta.pdf   (cubierta con lomo y sangrado)
 *    salida/ebooks/html/<ebook>.html             (el mismo libro, para revisar)
 *    salida/ebooks/index.html                    (vitrina local de todo lo generado)
 *    public/img/ebooks/<ebook>.webp              (portada para la tienda)
 *    src/data/ebooks/catalogo.js                 (colecciones y productos para el sitio)
 * ============================================================
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import QRCode from 'qrcode';
import sharp from 'sharp';
import { PUBLICOS, MARCAS, EDICIONES_DE_AULA, AGRUPAR_POR_CURSO, COLECCIONES_DE_AULA, COLECCIONES_DE_PACIENTES, PRECIOS, PRECIO_EBOOK, APROBACION_EBOOKS, EBOOKS_PROPIOS, IMPRENTA, VADEMECUM, TIROIDES, CASOS, EXAMENES, BIBLIOTECA_FST, BIBLIOTECA_ATENFARMA, BIBLIOTECA_CONTIGO, PLANTILLAS, PLANTILLA_DEL_AREA, SIN_ILUSTRAR } from '../../contenido/ebooks/plan.mjs';
import { IMAGENES_DE_PACIENTES, PIES_REVISADOS } from '../../contenido/ebooks/imagenes-pacientes.mjs';
import { IMAGENES_DEL_VADEMECUM, PIES_REVISADOS_VADEMECUM, IMAGENES_DE_TIROIDES, PIES_REVISADOS_TIROIDES, IMAGENES_DE_CASOS, PIES_REVISADOS_CASOS, NO_PORTADA, IMAGENES_DE_EXAMENES, PIES_REVISADOS_EXAMENES, IMAGENES_DE_BIBLIOTECA_FST, PIES_REVISADOS_BIBLIOTECA_FST, IMAGENES_DE_BIBLIOTECA_ATENFARMA, PIES_REVISADOS_BIBLIOTECA_ATENFARMA, IMAGENES_DE_BIBLIOTECA_CONTIGO, PIES_REVISADOS_BIBLIOTECA_CONTIGO } from '../../contenido/ebooks/imagenes-vademecum.mjs';
import { LICENCIAS } from '../../api/lib/experiencia-piezas.js';
import { cargarCursosDelAula } from './lib/fuente-aula.mjs';
import { cargarCondiciones } from './lib/fuente-condiciones.mjs';
import { libroDeAula, libroDePaciente } from './lib/ediciones.mjs';
import { cargarVademecum, libroDeVademecum, revisionDePagina } from './lib/vademecum.mjs';
import { cargarTiroides, libroDeTiroides, revisionDePaginas } from './lib/tiroides.mjs';
import { cargarCasos, libroDeCasos, libroDeExamenes } from './lib/casos.mjs';
import { leerArticulo, libroDeArticulos } from './lib/articulos.mjs';
import { htmlDelLibro, estilosBase, estilosCubierta, variablesDeMarca, estilosPlantilla } from './lib/maqueta.mjs';
import { htmlCubierta, anchoDeLomo } from './lib/cubierta.mjs';
import { cargarSvg } from './lib/svg.mjs';
import { abrirNavegador, imprimir, imprimirPagina, preparadorDeImagenes } from './lib/pdf.mjs';
import { esc, sinCitas, NUMEROS, minuscula, inicialMinuscula } from './lib/texto.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SALIDA = path.join(RAIZ, 'salida', 'ebooks');
const PORTADAS = path.join(RAIZ, 'public', 'img', 'ebooks');
const CATALOGO = path.join(RAIZ, 'src', 'data', 'ebooks', 'catalogo.js');
const SITIO = 'https://edvanta.co';
const HOY = new Date().toISOString().slice(0, 10);

const args = process.argv.slice(2);
const opcion = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : null; };
const bandera = (n) => args.includes(`--${n}`);

const SUFIJO = { profesionales: 'guia-profesional', universitarios: 'guia-de-estudio', estudiantes: 'cuaderno-de-repaso', pacientes: 'guia-para-pacientes' };
const MARCA_DE_PUBLICO = { universitarios: 'estudio', estudiantes: 'repaso' };

/* ── 1. Plan: qué volúmenes y colecciones salen ─────────────────── */

async function planear() {
  const { cursos, avisos } = await cargarCursosDelAula(RAIZ);
  const specs = [];
  for (const curso of cursos) {
    const cfg = COLECCIONES_DE_AULA[curso.slug];
    if (!cfg) { avisos.push(`${curso.slug}: no está en COLECCIONES_DE_AULA (contenido/ebooks/plan.mjs); se omite.`); continue; }
    const base = curso.slug.replace(/^curso-de-/, '');
    const completas = curso.unidades.filter((u) => u.completa);
    const incompletas = curso.unidades.filter((u) => !u.completa);
    if (incompletas.length) avisos.push(`${curso.slug}: unidades sin todas sus clases en el formato nuevo, todavía sin volumen: ${incompletas.map((u) => u.numero).join(', ')}`);
    if (!completas.length) continue;
    for (const [publico, ed] of Object.entries(EDICIONES_DE_AULA)) {
      const agrupar = AGRUPAR_POR_CURSO.has(curso.slug) ? 'curso' : ed.agrupar;
      const coleccion = { slug: `${base}-${SUFIJO[publico]}`, nombre: cfg.nombre, area: cfg.area, publico };
      const marca = MARCA_DE_PUBLICO[publico] || cfg.marca;
      const grupos = agrupar === 'curso' ? [completas] : completas.map((u) => [u]);
      grupos.forEach((unidades, i) => {
        const vol = grupos.length > 1 ? { n: i + 1, de: grupos.length } : null;
        const caps = unidades.flatMap((u) => u.clases);
        const titulo = agrupar === 'curso' ? cfg.nombre : unidades[0].titulo;
        const rango = `capítulos ${caps[0].n} a ${caps.at(-1).n}`;
        specs.push({
          tipo: 'aula', publico, curso, unidades, marca, coleccion, volumen: vol,
          slug: vol ? `${coleccion.slug}-vol-${vol.n}` : coleccion.slug,
          titulo,
          subtitulo: agrupar === 'curso'
            ? `${unidades.length === curso.unidades.length ? 'El curso completo' : `${unidades.length} unidades`} en ${caps.length} capítulos, del ${curso.titulo}`
            : `Unidad ${unidades[0].numero} del ${curso.titulo}: ${rango}`,
        });
      });
    }
  }
  for (const g of cargarCondiciones()) {
    const col = COLECCIONES_DE_PACIENTES[g.tipo];
    if (!col) { avisos.push(`${g.slug}: tipo ${g.tipo} sin colección de pacientes; se omite.`); continue; }
    specs.push({
      tipo: 'paciente', publico: 'pacientes', g, marca: 'contigo',
      coleccion: { slug: col.slug, nombre: col.nombre, area: col.area, publico: 'pacientes' },
      volumen: null,
      slug: `${g.slug}-${SUFIJO.pacientes}`,
      titulo: g.nombre,
      subtitulo: 'Qué es, cómo se trata, señales de alarma y cómo seguir el tratamiento en Colombia',
    });
  }
  const tiroides = await cargarTiroides(RAIZ);
  avisos.push(...tiroides.avisos);
  const volumenesFst = BIBLIOTECA_FST.volumenes.length + 1;
  if (tiroides.paginas.length) {
    specs.push({
      tipo: 'tiroides', publico: 'pacientes', marca: 'fst', paginas: tiroides.paginas,
      coleccion: { ...TIROIDES.coleccion, publico: 'pacientes' }, volumen: { n: 1, de: volumenesFst },
      slug: TIROIDES.slug, titulo: TIROIDES.titulo, subtitulo: TIROIDES.subtitulo,
    });
  }
  specs.push(...await planearBiblioteca(avisos, 'fst', 2, volumenesFst));
  specs.push(...await planearBiblioteca(avisos, 'atenfarma', 1, BIBLIOTECA_ATENFARMA.volumenes.length));
  specs.push(...await planearBiblioteca(avisos, 'contigo', 1, BIBLIOTECA_CONTIGO.volumenes.length));
  specs.push(...await planearVademecum(avisos));
  const casos = await cargarCasos(RAIZ);
  const areasConCasos = casos.areas.filter((a) => casos.casosDelArea(a.slug).length);
  const { EXAMENES: listaDeExamenes, REVISION_EXAMENES } = await import(pathToFileURL(path.join(RAIZ, 'src/data/examenes/index.js')).href);
  EXAMENES.volumenes.forEach((v, i) => {
    const delNivel = listaDeExamenes.filter((e) => e.nivel === v.nivel).map((e) => ({ ...e, ...(REVISION_EXAMENES[e.slug] || {}) }));
    const lista = delNivel.filter((e) => e.revisor?.startsWith('Karla Hernández'));
    const fuera = delNivel.filter((e) => !lista.includes(e));
    if (fuera.length) avisos.push(`Exámenes ${v.nivel.toLowerCase()}: sin la revisión de Karla, no entran: ${fuera.map((e) => e.slug).join(', ')}`);
    const preguntas = lista.reduce((s, e) => s + e.preguntas.length, 0);
    specs.push({
      tipo: 'examenes', publico: 'universitarios', marca: 'examenes', examenes: lista,
      coleccion: { ...EXAMENES.coleccion, publico: 'universitarios' },
      volumen: { n: i + 1, de: EXAMENES.volumenes.length }, nivel: v.nivel,
      slug: v.slug, titulo: v.titulo,
      subtitulo: `${lista.length} exámenes con ${preguntas} preguntas de selección múltiple y solucionario razonado, con la fuente de cada respuesta`,
    });
  });
  areasConCasos.forEach((a, i) => {
    const todos = casos.casosDelArea(a.slug);
    const sinRevision = todos.filter((c) => !c.revisor || !c.reviewedAt);
    if (sinRevision.length) avisos.push(`Casos ${a.slug}: sin revisión anotada, se omiten: ${sinRevision.map((c) => c.slug).join(', ')}`);
    const lista = todos.filter((c) => c.revisor && c.reviewedAt);
    if (!lista.length) return;
    const preguntas = lista.reduce((s, c) => s + c.preguntas.length, 0);
    specs.push({
      tipo: 'casos', publico: 'universitarios', marca: 'casos', area: a, casos: lista,
      coleccion: { ...CASOS.coleccion, publico: 'universitarios' },
      volumen: { n: i + 1, de: areasConCasos.length },
      slug: `${CASOS.prefijo}${a.slug}`, titulo: a.nombre,
      subtitulo: `${lista.length} casos resueltos con ${preguntas} preguntas de selección múltiple, completar y relacionar, claves y solucionario razonado`,
    });
  });
  // Imágenes de las clases, para reutilizarlas (con su crédito) en el vademécum.
  for (const c of cursos) for (const u of c.unidades) for (const cl of u.clases) for (const m of (cl.datos?.ilustraciones || [])) {
    if (m.tipo === 'revista' && m.credito) IMAGENES_DE_CLASE[path.basename(m.src, '.webp')] ??= m;
  }
  return { specs, avisos };
}

const IMAGENES_DE_CLASE = {};
const REGISTRO_EBOOKS = JSON.parse(readFileSync(path.join(RAIZ, 'contenido', 'ebooks', 'imagenes.json'), 'utf8'));

/** Volúmenes del Vademécum Edvanta: solo con páginas que tienen la revisión anotada. */
async function planearVademecum(avisos) {
  const vad = await cargarVademecum(RAIZ);
  const col = { ...VADEMECUM.coleccion, publico: 'profesionales' };
  const asignadas = new Set();
  const specs = VADEMECUM.volumenes.map((v, i) => {
    const grupos = v.grupos.map((slug) => {
      const grupo = vad.grupos.find((g) => g.slug === slug);
      if (!grupo) { avisos.push(`${v.slug}: el grupo ${slug} no está en el vademécum.`); return null; }
      let monografias = vad.monografiasDelGrupo(slug);
      if (v.familias) monografias = monografias.filter((m) => v.familias.some((f) => vad.familias[f].has(m.slug)) || v.incluir?.includes(m.slug));
      const sinRevision = [grupo, ...monografias].filter((p) => !revisionDePagina(p));
      if (sinRevision.length) avisos.push(`${v.slug}: sin revisión anotada, se omiten: ${sinRevision.map((p) => p.slug).join(', ')}`);
      monografias = monografias.filter((p) => revisionDePagina(p));
      for (const m of monografias) asignadas.add(m.slug);
      return revisionDePagina(grupo) ? { grupo, monografias } : null;
    }).filter(Boolean);
    const n = grupos.reduce((s, g) => s + g.monografias.length, 0);
    return {
      tipo: 'vademecum', publico: 'profesionales', marca: 'vademecum', coleccion: col,
      volumen: { n: i + 1, de: VADEMECUM.volumenes.length },
      slug: v.slug, titulo: v.titulo, grupos,
      subtitulo: `${grupos.length > 1 ? 'Panorama de dos grupos' : 'Panorama del grupo'} y ${n} monografías: farmacología, posología, seguridad, interacciones y atención farmacéutica`,
    };
  });
  const todas = new Set(VADEMECUM.volumenes.flatMap((v) => v.grupos).flatMap((g) => vad.monografiasDelGrupo(g).map((m) => m.slug)));
  const fuera = [...todas].filter((s) => !asignadas.has(s));
  if (fuera.length) avisos.push(`Vademécum: monografías que no entran en ningún volumen (revisa familias/incluir en VADEMECUM): ${fuera.join(', ')}`);
  const huerfanos = vad.grupos.filter((g) => !VADEMECUM.volumenes.some((v) => v.grupos.includes(g.slug)));
  if (huerfanos.length) avisos.push(`Vademécum: grupos sin volumen: ${huerfanos.map((g) => g.slug).join(', ')}`);
  return specs;
}

/**
 * Bibliotecas de artículos revisados (REVISION_CLINICA), leídos de su
 * Markdown: Feliz Sin Tiroides (volúmenes 2 en adelante de la colección de
 * la guía) y AtenFarmaClinic.
 */
const BIBLIOTECAS = {
  fst: { conf: BIBLIOTECA_FST, publico: 'pacientes', marca: 'fst', coleccion: TIROIDES.coleccion, nombre: 'Biblioteca FST', imagenes: IMAGENES_DE_BIBLIOTECA_FST, pies: PIES_REVISADOS_BIBLIOTECA_FST,
    esDeLaBiblioteca: (a) => a.marca === 'fst' || a.category === 'Feliz Sin Tiroides' },
  atenfarma: { conf: BIBLIOTECA_ATENFARMA, publico: 'profesionales', marca: 'atenfarma', coleccion: BIBLIOTECA_ATENFARMA.coleccion, nombre: 'Biblioteca AtenFarmaClinic', imagenes: IMAGENES_DE_BIBLIOTECA_ATENFARMA, pies: PIES_REVISADOS_BIBLIOTECA_ATENFARMA,
    esDeLaBiblioteca: (a) => a.category === BIBLIOTECA_ATENFARMA.categoria },
  contigo: { conf: BIBLIOTECA_CONTIGO, publico: 'pacientes', marca: 'contigo', coleccion: BIBLIOTECA_CONTIGO.coleccion, nombre: 'Biblioteca Edvanta Contigo', imagenes: IMAGENES_DE_BIBLIOTECA_CONTIGO, pies: PIES_REVISADOS_BIBLIOTECA_CONTIGO,
    esDeLaBiblioteca: (a) => a.marca === 'contigo' && BIBLIOTECA_CONTIGO.categorias.includes(a.category) },
};

async function planearBiblioteca(avisos, clave, primero, de) {
  const b = BIBLIOTECAS[clave];
  const { articulos } = await import(pathToFileURL(path.join(RAIZ, 'src/data/articulos.js')).href);
  const { REVISION_CLINICA } = await import(pathToFileURL(path.join(RAIZ, 'src/data/revisionClinica.js')).href);
  const porSlug = new Map(articulos.map((a) => [a.slug, a]));
  const usados = new Set(b.conf.fuera);
  const specs = [];
  b.conf.volumenes.forEach((v, i) => {
    const partes = v.partes.map((p) => ({
      titulo: p.titulo,
      articulos: p.articulos.flatMap((slug) => {
        usados.add(slug);
        const a = porSlug.get(slug);
        const rev = REVISION_CLINICA[slug];
        if (!a || !a.mdPath) { avisos.push(`${b.nombre}: el artículo ${slug} no existe o no tiene Markdown.`); return []; }
        if (!rev) { avisos.push(`${b.nombre}: ${slug} no tiene revisión clínica anotada, se omite.`); return []; }
        return [{ slug, title: a.title, description: a.description, readingTime: a.readingTime, revisor: rev.revisor, reviewedAt: rev.reviewedAt, arbol: leerArticulo(RAIZ, a) }];
      }),
    })).filter((p) => p.articulos.length);
    const lista = partes.flatMap((p) => p.articulos);
    if (!lista.length) return;
    specs.push({
      tipo: 'articulos', biblioteca: clave, publico: b.publico, marca: b.marca, articulos: lista, volumenArmado: { partes },
      coleccion: { ...b.coleccion, publico: b.publico }, volumen: { n: primero + i, de },
      slug: v.slug, titulo: v.titulo, subtitulo: v.subtitulo,
    });
  });
  const sueltos = articulos.filter((a) => b.esDeLaBiblioteca(a) && REVISION_CLINICA[a.slug] && !usados.has(a.slug));
  if (sueltos.length) avisos.push(`${b.nombre}: artículos revisados que no están en ningún volumen (plan.mjs): ${sueltos.map((a) => a.slug).join(', ')}`);
  return specs;
}

/** Imágenes de un volumen (vademécum o guía de la tiroides), con archivo y crédito de su registro. */
function imagenesDe(paginas, tabla) {
  const r = {};
  for (const p of paginas) {
    for (const e of tabla[p.slug] || []) {
      let m;
      if (e.clase) {
        m = IMAGENES_DE_CLASE[e.clase];
        if (!m) throw new Error(`${p.slug}: la imagen de clase «${e.clase}» no está en ninguna clase del Aula.`);
      } else {
        const reg = REGISTRO_EBOOKS[e.src];
        if (!reg) throw new Error(`${e.src} no está en contenido/ebooks/imagenes.json: cúrala con scripts/imagenes-revista.py`);
        m = { src: e.src, ancho: reg.ancho, alto: reg.alto, alt: e.alt, credito: { ...reg.credito, ...(reg.recorte ? { cambios: 'Recorte.' } : {}) } };
      }
      (r[p.slug] ||= []).push({ tipo: 'revista', src: m.src, ancho: m.ancho, alto: m.alto, alt: m.alt, credito: m.credito, seccion: e.seccion, pie: e.pie });
    }
  }
  return r;
}

/* ── 2. Controles antes de imprimir ─────────────────────────────── */

const DOSIS = /\b\d+(?:[.,]\d+)?\s?(?:mg(?!\s?\/\s?d[lL])|mcg|µg|ug|g\/d[ií]a|mL|ml|UI|U\/kg|mg\/kg)\b/;

/**
 * Bibliotecas de artículos para pacientes (Feliz Sin Tiroides, Edvanta
 * Contigo): hablan de comida (magnesio de las almendras, cafeína del té,
 * mililitros de una receta), así que el control busca la cifra con unidad
 * solo en las frases que hablan de un medicamento o un suplemento. Tampoco
 * cuenta la concentración impresa en la caja cuando se enseña a leerla
 * («500 mg no es lo mismo que 1 g»): no dice cuánto tomar. Las demás guías
 * para pacientes usan el control estricto.
 */
const MEDICAMENTO = /levotiroxina|tiroxina|liotironina|eutirox|tableta|comprimido|c[aá]psula|suplemento|f[aá]rmaco|medicamento|dosis|prescri/i;
function dosisDeMedicamento(html) {
  const limpio = html.replace(/<section class="referencias">[\s\S]*?<\/section>/g, ' ')
    .replace(/<table class="[^"]*tabla-nutricional[^"]*">[\s\S]*?<\/table>/g, ' ');
  for (const trozo of limpio.split(/<\/(?:p|li|tr|h\d|figcaption|div)>/)) {
    for (const frase of trozo.replace(/<[^>]+>/g, ' ').split(/(?<=[.!?])\s+/)) {
      const m = frase.match(DOSIS);
      if (m && MEDICAMENTO.test(frase) && !/concentraci[oó]n/i.test(trozo)) return m;
    }
  }
  return null;
}

function controlar(spec, libro, html) {
  const fallos = [];
  for (const m of libro.creditos) {
    const c = m.credito;
    if (!c?.fuente || !c?.url || !LICENCIAS[c.licencia]) fallos.push(`imagen ${m.src} sin crédito completo o con licencia no permitida (${c?.licencia})`);
  }
  if (spec.publico === 'pacientes') {
    // Fuera del control: las referencias (títulos de fichas técnicas) y las
    // tablas de composición de alimentos de las recetas, que no son dosis.
    const texto = html.replace(/<section class="referencias">[\s\S]*?<\/section>/g, ' ')
      .replace(/<table class="[^"]*tabla-nutricional[^"]*">[\s\S]*?<\/table>/g, ' ')
      .replace(/<[^>]+>/g, ' ');
    const m = spec.tipo === 'articulos' ? dosisDeMedicamento(html) : texto.match(DOSIS);
    if (m) fallos.push(`la guía para pacientes menciona una dosis («${m[0]}»)`);
    // Una guía nueva puede estar todavía sin ilustrar: se imprime para
    // poder leerla y revisarla, pero no se vende (SIN_ILUSTRAR y
    // APROBACION_EBOOKS.excepto van juntos en plan.mjs).
    if (!libro.creditos.length && !SIN_ILUSTRAR.includes(spec.slug)) {
      fallos.push('la guía para pacientes no tiene imágenes de revista curadas');
    }
  }
  if (spec.tipo !== 'paciente' && !libro.creditos.length) fallos.push('el volumen no tiene imágenes de revista');
  return fallos;
}

/* ── 3. Armar un libro ──────────────────────────────────────────── */

function cuentas(libro) {
  const caps = libro.capitulos;
  return {
    capitulos: caps.length,
    figuras: caps.reduce((s, c) => s + (c.figuras || 0), 0),
    imagenes: new Set(libro.creditos.map((m) => m.src)).size,
    referencias: libro.referencias ?? caps.reduce((s, c) => s + (c.refs || 0), 0),
    ...(libro.monografias !== undefined ? { monografias: libro.monografias, tablas: libro.tablas } : {}),
    ...(libro.preguntas !== undefined ? { preguntas: libro.preguntas } : {}),
  };
}

function descripcion(spec, n) {
  if (spec.tipo === 'examenes') {
    const temas = spec.examenes.map((e) => e.titulo.replace(/^Examen (avanzado )?de /, ''));
    return `Volumen ${spec.volumen.n} de Exámenes de práctica: ${spec.examenes.length} exámenes de nivel ${spec.nivel.toLowerCase()} para estudiantes de Química Farmacéutica y químicos farmacéuticos (${temas.slice(0, -1).join(', ')} y ${temas.at(-1)}). ${n.preguntas} preguntas de selección múltiple con su solucionario razonado y la fuente de cada respuesta, ${n.referencias} fuentes y ${n.imagenes} imágenes de revistas científicas.`;
  }
  if (spec.tipo === 'casos') {
    const nombres = spec.casos.map((c) => c.enfermedad.charAt(0).toLowerCase() + c.enfermedad.slice(1));
    return `Volumen ${spec.volumen.n} de Casos clínicos de farmacoterapia (${minuscula(spec.area.nombre)}): ${spec.casos.length} casos para estudiantes de Química Farmacéutica y químicos farmacéuticos (${nombres.slice(0, -1).join(', ')} y ${nombres.at(-1)}). Cada caso trae objetivos, presentación, datos del paciente, preguntas de selección múltiple, completar y relacionar, claves y referencias (${n.referencias} en total); al final, el solucionario con las ${n.preguntas} respuestas razonadas y citadas, y ${n.imagenes} imágenes de revistas científicas.`;
  }
  if (spec.tipo === 'articulos' && spec.biblioteca === 'contigo') {
    return `Volumen ${spec.volumen.n} de la Biblioteca Edvanta Contigo, para pacientes y cuidadores: ${n.capitulos} artículos de Karla Hernández, química farmacéutica, sobre ${inicialMinuscula(spec.subtitulo)}. En lenguaje claro, con señales de alarma, preguntas frecuentes, ${n.referencias} referencias y ${n.imagenes} ${n.imagenes === 1 ? 'imagen' : 'imágenes'} de revistas científicas.`;
  }
  if (spec.tipo === 'articulos' && spec.biblioteca === 'atenfarma') {
    return `Volumen ${spec.volumen.n} de la Biblioteca AtenFarmaClinic, para químicos farmacéuticos: ${n.capitulos} artículos de Karla Hernández, química farmacéutica, sobre ${inicialMinuscula(spec.subtitulo)}. Con tablas, casos clínicos, listas de chequeo, preguntas frecuentes, ${n.referencias} referencias y ${n.imagenes} ${n.imagenes === 1 ? 'imagen' : 'imágenes'} de revistas científicas.`;
  }
  if (spec.tipo === 'articulos') {
    return `Volumen ${spec.volumen.n} de Feliz Sin Tiroides, para pacientes y cuidadores: ${n.capitulos} artículos en lenguaje claro sobre ${inicialMinuscula(spec.subtitulo)}. Escritos por Karla Hernández, química farmacéutica, con sus referencias (${n.referencias} en total), preguntas frecuentes, señales para consultar y ${n.imagenes} ${n.imagenes === 1 ? 'imagen' : 'imágenes'} de revistas científicas explicadas. Sin dosis: eso lo decide tu equipo de salud.`;
  }
  if (spec.tipo === 'tiroides') {
    return `Guía de Feliz Sin Tiroides para pacientes y cuidadores: ${n.capitulos - 1} capítulos en lenguaje claro sobre hipotiroidismo, tiroiditis de Hashimoto, levotiroxina, hipertiroidismo, nódulos, cáncer de tiroides, vivir sin tiroides, salud metabólica y nutrición. Cada uno explica qué es, causas, síntomas, diagnóstico, tratamiento sin dosis, seguimiento, errores frecuentes y preguntas frecuentes, con ${n.imagenes} imágenes de revistas científicas explicadas y una lista para la próxima cita.`;
  }
  if (spec.publico === 'pacientes') {
    return `Guía para pacientes y cuidadores sobre ${spec.g.el}: qué es, síntomas y señales de alarma, diagnóstico, opciones de tratamiento y medicamentos sin dosis, cómo seguir el tratamiento con la EPS, vivir con la enfermedad, cuidar a otra persona y una lista para la próxima cita. Con ${n.imagenes === 1 ? 'una imagen de revista científica explicada' : `${n.imagenes} imágenes de revistas científicas explicadas`} en lenguaje claro.`;
  }
  if (spec.tipo === 'vademecum') {
    const nombres = spec.grupos.flatMap((g) => g.monografias.map((m) => m.nombre.charAt(0).toLowerCase() + m.nombre.slice(1)));
    const lista = nombres.length > 8 ? `${nombres.slice(0, 8).join(', ')} y ${nombres.length - 8} más` : `${nombres.slice(0, -1).join(', ')} y ${nombres.at(-1)}`;
    return `Volumen ${spec.volumen.n} del Vademécum Edvanta: ${spec.grupos.length > 1 ? 'el panorama de dos grupos terapéuticos' : 'el panorama del grupo terapéutico'} y ${nombres.length} monografías (${lista}). Cada una con ficha de identidad y datos clave, farmacología, indicaciones, posología, contraindicaciones, interacciones, reacciones adversas, embarazo y lactancia, evidencia, regulación en Colombia y atención farmacéutica, con ${n.referencias} referencias en total, ${n.imagenes} imágenes de revistas científicas e índice de medicamentos y marcas.`;
  }
  const tema = spec.unidades.length === 1 ? inicialMinuscula(spec.unidades[0].titulo) : minuscula(spec.coleccion.nombre);
  const que = {
    profesionales: `Guía profesional para químicos farmacéuticos sobre ${tema}: ${n.capitulos} capítulos con lectura citada en normas Vancouver (${n.referencias} referencias), ${n.figuras} figuras para decidir, ${n.imagenes} imágenes de revistas científicas, ejemplos resueltos, casos con respuesta razonada y errores frecuentes.`,
    universitarios: `Guía de estudio para estudiantes de Química Farmacéutica sobre ${tema}: ${n.capitulos} capítulos con objetivos, conceptos clave, lectura citada (${n.referencias} referencias), ${n.figuras} figuras, ${n.imagenes} imágenes de revistas, pausas de comprobación, práctica con pistas, glosario, plan de estudio y solucionario.`,
    estudiantes: `Cuaderno de repaso de ${tema} para estudiantes técnicos y tecnólogos en regencia de farmacia y servicios farmacéuticos: ${n.capitulos} capítulos con conceptos clave, mapas para repasar, figuras clave, ${n.imagenes} imágenes de revistas científicas, errores frecuentes y tarjetas de repaso.`,
  };
  return que[spec.publico];
}

function datosPortada(spec, n) {
  if (spec.publico === 'pacientes') return [[String(n.capitulos), 'secciones en lenguaje claro'], [String(n.imagenes), n.imagenes === 1 ? 'imagen de revista explicada' : 'imágenes de revistas explicadas'], ['0', 'dosis: eso lo decide tu equipo']];
  if (spec.tipo === 'examenes') return [[String(n.capitulos), 'exámenes'], [String(n.preguntas), 'preguntas con solución'], [String(n.imagenes), 'imágenes de revistas'], [String(n.referencias), 'fuentes']];
  if (spec.tipo === 'casos') return [[String(n.capitulos), 'casos'], [String(n.preguntas), 'preguntas con solución'], [String(n.imagenes), 'imágenes de revistas'], [String(n.referencias), 'referencias citadas']];
  if (spec.tipo === 'vademecum') return [[String(n.monografias), 'monografías'], [String(n.tablas), 'tablas'], [String(n.imagenes), 'imágenes de revistas'], [String(n.referencias), 'referencias citadas']];
  return [[String(n.capitulos), 'capítulos'], [String(n.figuras), 'figuras y tablas'], [String(n.imagenes), 'imágenes de revistas'], [String(n.referencias), 'referencias citadas']];
}

function portadaDe(spec, libro) {
  if (spec.tipo === 'paciente') return libro.creditos[0] || null;
  if (['vademecum', 'casos', 'examenes', 'tiroides', 'articulos'].includes(spec.tipo)) {
    const aptas = libro.creditos.filter((m) => !NO_PORTADA.has(path.basename(m.src, '.webp')));
    return [...(aptas.length ? aptas : libro.creditos)].sort((a, b) => b.ancho - a.ancho)[0] || null;
  }
  for (const u of spec.unidades) for (const c of u.clases) {
    const m = (c.datos.ilustraciones || []).find((x) => x.tipo === 'revista' && x.despuesDe === 0 && x.credito);
    if (m && m.ancho >= 900) return m;
  }
  return libro.creditos.find((m) => m.ancho >= 900) || libro.creditos[0] || null;
}

async function armar(spec, ctx, hermanos) {
  const vademecum = spec.tipo === 'vademecum';
  const tiroides = spec.tipo === 'tiroides';
  const casosClinicos = spec.tipo === 'casos';
  const examenes = spec.tipo === 'examenes';
  const articulosFst = spec.tipo === 'articulos' && spec.biblioteca === 'fst';
  const atenfarma = spec.tipo === 'articulos' && spec.biblioteca === 'atenfarma';
  const contigoLib = spec.tipo === 'articulos' && spec.biblioteca === 'contigo';
  const paginasVad = vademecum ? spec.grupos.flatMap((g) => [g.grupo, ...g.monografias]) : [];
  const libro = spec.tipo === 'aula'
    ? libroDeAula({ publico: spec.publico, curso: spec.curso, unidades: spec.unidades, volumen: spec.volumen, coleccion: spec.coleccion, ctx })
    : vademecum ? libroDeVademecum({ grupos: spec.grupos, imagenes: imagenesDe(paginasVad, IMAGENES_DEL_VADEMECUM), ctx })
    : tiroides ? libroDeTiroides({ paginas: spec.paginas, imagenes: imagenesDe(spec.paginas, IMAGENES_DE_TIROIDES), ctx })
    : casosClinicos ? libroDeCasos({ casos: spec.casos, imagenes: imagenesDe(spec.casos, IMAGENES_DE_CASOS), ctx })
    : articulosFst || atenfarma || contigoLib ? libroDeArticulos({ volumen: spec.volumenArmado, imagenes: imagenesDe(spec.articulos, BIBLIOTECAS[spec.biblioteca].imagenes), ctx, sinDosis: spec.publico === 'pacientes' })
    : examenes ? libroDeExamenes({ examenes: spec.examenes, imagenes: imagenesDe(spec.examenes, IMAGENES_DE_EXAMENES), ctx })
    : libroDePaciente({ g: spec.g, imagenes: IMAGENES_DE_PACIENTES[spec.g.slug] || [], ctx });
  const n = cuentas(libro);
  const revision = spec.tipo === 'aula' ? spec.curso.revision
    : vademecum ? revisionDelVademecum(paginasVad)
    : tiroides ? revisionDePaginas(spec.paginas)
    : casosClinicos ? revisionDePaginas(spec.casos)
    : examenes ? revisionDePaginas(spec.examenes)
    : articulosFst || atenfarma || contigoLib ? revisionDePaginas(spec.articulos)
    : (spec.g.revision ? { nombre: spec.g.revision.nombre, fecha: spec.g.revision.fecha } : null);
  // Lo que todavía no revisó Karla aunque el texto de origen sí lo esté.
  const piesSinRevisar = vademecum
    ? paginasVad.some((p) => IMAGENES_DEL_VADEMECUM[p.slug]?.length && !PIES_REVISADOS_VADEMECUM[p.slug])
    : tiroides ? spec.paginas.some((p) => IMAGENES_DE_TIROIDES[p.slug]?.length && !PIES_REVISADOS_TIROIDES[p.slug])
    : casosClinicos ? spec.casos.some((c) => IMAGENES_DE_CASOS[c.slug]?.length && !PIES_REVISADOS_CASOS[c.slug])
    : examenes ? spec.examenes.some((e) => IMAGENES_DE_EXAMENES[e.slug]?.length && !PIES_REVISADOS_EXAMENES[e.slug])
    : articulosFst || atenfarma || contigoLib ? spec.articulos.some((a) => BIBLIOTECAS[spec.biblioteca].imagenes[a.slug]?.length && !BIBLIOTECAS[spec.biblioteca].pies[a.slug])
    : spec.tipo === 'paciente' && (IMAGENES_DE_PACIENTES[spec.g.slug] || []).length && !PIES_REVISADOS[spec.g.slug];
  const pendiente = revision && piesSinRevisar ? 'los pies de las imágenes de revista, escritos para esta edición' : null;
  const curso = spec.curso;
  const meta = {
    ...libro,
    slug: spec.slug,
    publico: spec.publico,
    publicoNombre: vademecum ? 'Para químicos farmacéuticos y estudiantes de Química Farmacéutica'
      : casosClinicos || examenes ? 'Para estudiantes de Química Farmacéutica y químicos farmacéuticos' : `Para ${PUBLICOS[spec.publico].nombre.charAt(0).toLowerCase()}${PUBLICOS[spec.publico].nombre.slice(1)}`,
    edicion: vademecum ? 'Vademécum profesional' : atenfarma ? 'Biblioteca profesional' : casosClinicos ? 'Casos clínicos' : examenes ? 'Exámenes de práctica' : PUBLICOS[spec.publico].edicion,
    obra: vademecum ? 'vademecum' : casosClinicos ? 'casos' : examenes ? 'examenes' : atenfarma ? 'biblioteca' : null,
    fuenteNombre: vademecum ? 'el Vademécum de Edvanta' : tiroides || articulosFst ? 'Feliz Sin Tiroides' : atenfarma ? 'AtenFarmaClinic' : contigoLib ? 'Edvanta Contigo' : casosClinicos ? 'los casos clínicos de Edvanta' : examenes ? 'los exámenes de práctica de Edvanta' : null,
    marca: MARCAS[spec.marca],
    cubierta: { acento: MARCAS[spec.marca].luz },
    // Plantilla juvenil por área (la de siempre desde el 26-dic-2026); la
    // clásica sale con EBOOK_PLANTILLA=clasica.
    plantilla: process.env.EBOOK_PLANTILLA !== 'clasica' && PLANTILLA_DEL_AREA[spec.coleccion.area]
      ? { clave: PLANTILLA_DEL_AREA[spec.coleccion.area], ...PLANTILLAS[PLANTILLA_DEL_AREA[spec.coleccion.area]] } : null,
    coleccion: spec.coleccion,
    volumen: spec.volumen,
    titulo: spec.titulo,
    tituloCorto: spec.volumen ? `${spec.coleccion.nombre} · Vol. ${spec.volumen.n}` : spec.titulo,
    subtitulo: spec.subtitulo,
    descripcion: descripcion(spec, n),
    datosPortada: datosPortada(spec, n),
    portada: portadaDe(spec, libro),
    revision,
    pendiente,
    aprobacion: aprobacionDe(spec.slug),
    fechaTexto: curso?.fechaTexto || null,
    fecha: HOY,
    continuo: spec.publico === 'pacientes',
    hermanos,
    origen: examenes
      ? `Exámenes de práctica de Edvanta (${SITIO}/examenes), con sus preguntas, explicaciones y fuentes tal como se revisaron; se quitaron de las introducciones las frases que solo valen en línea (el puntaje y los enlaces).`
      : casosClinicos
      ? `Casos clínicos de Edvanta (${SITIO}/casos-clinicos), con sus preguntas, explicaciones y referencias tal como se aprobaron. Los nombres y las historias de los pacientes son ficticios.`
      : contigoLib
      ? `Artículos para pacientes de Edvanta Contigo (${SITIO}/articulos), escritos por Karla Hernández y reproducidos tal como se revisaron. Quedaron fuera la cabecera de cada página, la tabla de contenido, las invitaciones a la comunidad y a los casos clínicos, los artículos relacionados y los enlaces de compra; se quitaron las cifras de dosis entre paréntesis, porque una guía para pacientes no las da, y las imágenes del sitio se reemplazaron por imágenes de revistas científicas.`
      : atenfarma
      ? `Artículos de atención farmacéutica de AtenFarmaClinic en Edvanta (${SITIO}/articulos), escritos por Karla Hernández y reproducidos tal como se revisaron. Quedaron fuera la cabecera de cada página, la tabla de contenido, los artículos relacionados, los videos, el aviso médico final (sus advertencias están en esta página) y los enlaces de compra; las imágenes del sitio se reemplazaron por imágenes de revistas científicas.`
      : articulosFst
      ? `Artículos de Feliz Sin Tiroides en Edvanta (${SITIO}/articulos), escritos por Karla Hernández y reproducidos tal como se revisaron. Quedaron fuera la cabecera de cada página, la tabla de contenido, los artículos relacionados, los avisos y enlaces de guías de pago y las cifras de dosis entre paréntesis; las imágenes del sitio se reemplazaron por imágenes de revistas científicas.`
      : tiroides
      ? `Páginas de condición de Feliz Sin Tiroides en Edvanta (${SITIO}/enfermedades), en el orden y con los títulos del sitio. El texto se reproduce tal como se revisó; solo se quitaron las cifras de dosis entre paréntesis, porque una guía para pacientes no lleva dosis.`
      : vademecum
      ? `Panorama de grupo y monografías del Vademécum de Edvanta (${SITIO}/vademecum). Cada monografía cita sus fuentes (fichas técnicas, guías y estudios) con su enlace; el texto se reproduce tal como se revisó, sin cambios de contenido.`
      : spec.tipo === 'aula'
      ? `Contenido de las clases ${libro.capitulos[0].numero} a ${libro.capitulos.at(-1).numero} del ${curso.titulo}, en el Aula de Edvanta (${SITIO}/${curso.slug}). Cada capítulo cita sus fuentes en normas Vancouver; los artículos se verificaron en PubMed o por su DOI y las normas en el normograma oficial.`
      : `Contenido de la guía «${spec.g.nombre}: síntomas, tratamiento y medicamentos» de Edvanta Contigo (${SITIO}${spec.g.articulo}), verificada en MedlinePlus en español y en las fichas técnicas de cada medicamento.`,
    cta: examenes
      ? { titulo: 'Practica en línea', texto: 'Cada examen con puntaje inmediato y la explicación de cada respuesta.', url: `${SITIO}/examenes` }
      : casosClinicos
      ? { titulo: 'Resuelve los casos en línea', texto: 'Cada caso como examen interactivo, con nota de 0 a 5 y explicaciones citadas.', url: `${SITIO}/casos-clinicos` }
      : contigoLib
      ? { titulo: 'Sigue en Edvanta Contigo', texto: 'Guías por condición, artículos y comunidades para pacientes y cuidadores.', url: `${SITIO}/contigo` }
      : atenfarma
      ? { titulo: 'Sigue en AtenFarmaClinic', texto: 'Artículos, cursos y herramientas de atención farmacéutica para el químico farmacéutico clínico.', url: `${SITIO}/atenfarmaclinic` }
      : tiroides || articulosFst
      ? { titulo: 'Sigue aprendiendo con Feliz Sin Tiroides', texto: 'Las páginas de cada condición, artículos, guías y la comunidad.', url: `${SITIO}/feliz-sin-tiroides` }
      : vademecum
      ? { titulo: 'Consulta el Vademécum Edvanta en línea', texto: 'Las monografías actualizadas y las fichas para pacientes de cada medicamento.', url: `${SITIO}/vademecum` }
      : spec.tipo === 'aula'
      ? { titulo: `Estudia el ${curso.titulo.replace(/^Curso de /, 'curso de ')}`, texto: 'Clases, evaluaciones, casos y certificado en el Aula de Edvanta.', url: `${SITIO}/${curso.slug}` }
      : { titulo: 'Sigue acompañado en Edvanta Contigo', texto: 'La guía en línea, las fichas de cada medicamento y las comunidades de pacientes y cuidadores.', url: `${SITIO}${spec.g.articulo}` },
  };
  const qr = await QRCode.toString(meta.cta.url, { type: 'svg', margin: 0, color: { dark: '#0d1a33', light: '#ffffff' } });
  // La plantilla juvenil pega la imagen a color, como un sticker; la clásica la usa en duotono.
  const portada = meta.portada && meta.plantilla ? ctx.img(meta.portada.src) : meta.portada ? ctx.duotono(meta.portada.src, mezcla(meta.marca.hondo, '#000000', 0.25), meta.marca.duo || mezcla(meta.marca.color, meta.marca.luz, 0.55)) : null;
  const { html } = htmlDelLibro(meta, { img: ctx.img, portada, qr, modo: 'digital' });
  return { meta, html, n, qr, portada };
}

/** Revisión de un volumen del vademécum: la de Karla, con la fecha más reciente de sus páginas. */
function revisionDelVademecum(paginas) {
  const revs = paginas.map(revisionDePagina);
  if (revs.some((r) => !r)) return null;
  const nombres = new Set(revs.map((r) => r.nombre));
  if (nombres.size !== 1) return null;
  const ultima = revs.reduce((a, b) => (a.fecha >= b.fecha ? a : b));
  return { nombre: ultima.nombre, profesion: ultima.profesion, fecha: ultima.fecha };
}

/** Mezcla dos colores hex: t = 0 da el primero, t = 1 el segundo. */
function mezcla(a, b, t) {
  const x = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [p, q] = [x(a), x(b)];
  return `#${p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
}

/* ── 4. Catálogo para el sitio y vitrina local ─────────────────── */

/**
 * La aprobación de Karla para publicar este ebook, si la tiene (plan.mjs).
 *
 * `alcance: 'todos'` es la aprobación de lo que existía cuando la dio, no
 * un cheque en blanco para lo que venga después: un ebook listado en
 * `SIN_APROBAR` queda como pendiente de revisión y sin precio, aunque el
 * alcance diga «todos». Así una guía nueva no sale a la venta sin que
 * alguien la haya leído.
 */
function aprobacionDe(slug) {
  const a = APROBACION_EBOOKS;
  if (a?.excepto?.includes(slug)) return null;
  return a && (a.alcance === 'todos' || (Array.isArray(a.alcance) && a.alcance.includes(slug))) ? a : null;
}

/** Títulos de unidades y capítulos, en texto plano, para la página de venta. */
const textoPlano = (t) => String(t || '').replace(/<[^>]+>/g, '').replace(/\*\*|__|`/g, '').replace(/\s+/g, ' ').trim();
const indiceDe = (meta) => meta.partes.map((p) => ({
  unidad: p.unidad && meta.partes.length > 1 ? textoPlano(`${p.unidad.etiqueta || 'Unidad'} ${p.unidad.numero}: ${p.unidad.titulo}`) : null,
  capitulos: p.capitulos.map((c) => textoPlano(c.titulo)),
}));

function entradaDeCatalogo(spec, meta, n, impreso) {
  return {
    id: spec.slug,
    slug: spec.slug,
    titulo: meta.titulo,
    subtitulo: meta.subtitulo,
    publico: spec.publico,
    edicion: meta.edicion,
    marca: spec.marca,
    coleccion: spec.coleccion.slug,
    area: spec.coleccion.area,
    volumen: spec.volumen,
    descripcion: meta.descripcion,
    indice: indiceDe(meta),
    portada: `/img/ebooks/${spec.slug}.webp`,
    ...n,
    paginas: impreso?.paginas ?? null,
    imprenta: impreso?.imprenta ?? null,
    cursoRelacionado: spec.curso ? `/${spec.curso.slug}` : null,
    consultaEnLinea: spec.tipo === 'vademecum' ? '/vademecum' : spec.tipo === 'casos' ? '/casos-clinicos' : spec.tipo === 'examenes' ? '/examenes' : null,
    guiaEnLinea: spec.g ? spec.g.articulo : null,
    revision: meta.revision ? { nombre: meta.revision.nombre, fecha: meta.revision.fecha } : null,
    aprobacion: meta.aprobacion ? { nombre: meta.aprobacion.nombre, fecha: meta.aprobacion.fecha } : null,
    estado: meta.aprobacion ? 'aprobado' : meta.revision && !meta.pendiente ? 'revisado' : 'pendiente-de-revision',
    pendienteDeRevision: meta.aprobacion ? null : meta.pendiente || (meta.revision ? null : 'todo el texto'),
    precio: PRECIOS[spec.slug] ?? (meta.aprobacion ? PRECIO_EBOOK : null),
    moneda: 'COP',
    generadoEl: HOY,
  };
}

/**
 * PDF propios (EBOOKS_PROPIOS): no se arman; se suman al catálogo con sus
 * páginas contadas y la portada de la tienda sacada de su primera página,
 * llevada al lienzo de las demás (640 × 904).
 * Sin el PDF a mano (otra máquina), conserva lo del catálogo anterior.
 */
async function franjaEnEspejo({ data, info }, lado, alto) {
  // Solo el margen exterior de la página (3 % arriba, 5 % abajo) es fondo
  // liso o patrón simétrico: se repite en espejo hasta cubrir la franja.
  const borde = Math.max(4, Math.round(info.height * (lado === 'arriba' ? 0.03 : 0.05)));
  const tira = await sharp(data).extract({ left: 0, top: lado === 'arriba' ? 0 : info.height - borde, width: info.width, height: borde }).png().toBuffer();
  const espejo = await sharp(tira).flip().png().toBuffer();
  const n = Math.ceil(alto / borde);
  const total = n * borde;
  const piezas = Array.from({ length: n }, (_, k) => ({
    input: k % 2 === 0 ? espejo : tira,
    top: lado === 'arriba' ? total - (k + 1) * borde : k * borde,
    left: 0,
  }));
  const banda = await sharp({ create: { width: info.width, height: total, channels: 3, background: '#ffffff' } }).composite(piezas).png().toBuffer();
  return sharp(banda).extract({ left: 0, top: lado === 'arriba' ? total - alto : 0, width: info.width, height: alto }).png().toBuffer();
}

async function entradasPropias(previo) {
  const entradas = [];
  const tmp = path.join(SALIDA, '.propios');
  mkdirSync(tmp, { recursive: true });
  for (const p of EBOOKS_PROPIOS) {
    const pdf = path.join(SALIDA, 'pdf', p.coleccion.slug, `${p.slug}.pdf`);
    const anterior = previo.find((x) => x.slug === p.slug);
    let paginas = anterior?.paginas ?? null;
    if (existsSync(pdf)) {
      paginas = Number(execFileSync('pdfinfo', [pdf], { encoding: 'utf8' }).match(/^Pages:\s+(\d+)/m)?.[1]) || paginas;
      const base = path.join(tmp, p.slug);
      execFileSync('pdftoppm', ['-r', '200', '-f', '1', '-l', '1', '-png', '-singlefile', pdf, base]);
      const pagina = await sharp(`${base}.png`).resize({ width: 640 }).toBuffer({ resolveWithObject: true });
      const sobra = Math.max(0, 904 - pagina.info.height);
      const [arriba, abajo] = [Math.floor(sobra / 2), Math.ceil(sobra / 2)];
      const capas = [{ input: pagina.data, top: arriba, left: 0 }];
      if (arriba) capas.push({ input: await franjaEnEspejo(pagina, 'arriba', arriba), top: 0, left: 0 });
      if (abajo) capas.push({ input: await franjaEnEspejo(pagina, 'abajo', abajo), top: arriba + pagina.info.height, left: 0 });
      await sharp({ create: { width: 640, height: 904, channels: 3, background: '#ffffff' } })
        .composite(capas).webp({ quality: 82 }).toFile(path.join(PORTADAS, `${p.slug}.webp`));
    } else {
      console.warn(`Aviso: falta ${path.relative(RAIZ, pdf)}; ${p.slug} conserva su ficha anterior.`);
    }
    entradas.push({
      id: p.slug,
      slug: p.slug,
      titulo: p.titulo,
      subtitulo: p.subtitulo,
      publico: p.publico,
      edicion: p.edicion,
      marca: p.marca,
      coleccion: p.coleccion.slug,
      area: p.coleccion.area,
      volumen: null,
      descripcion: p.descripcion,
      indice: p.indice,
      portada: `/img/ebooks/${p.slug}.webp`,
      propio: true,
      cifras: p.cifras,
      paraQuien: p.paraQuien,
      nota: p.nota ?? null,
      creditos: p.creditos,
      formato: p.formato,
      paginas,
      imprenta: null,
      cursoRelacionado: null,
      consultaEnLinea: null,
      guiaEnLinea: null,
      revision: null,
      aprobacion: { nombre: APROBACION_EBOOKS.nombre, fecha: APROBACION_EBOOKS.fecha },
      estado: 'aprobado',
      pendienteDeRevision: null,
      precio: PRECIOS[p.slug] ?? PRECIO_EBOOK,
      moneda: 'COP',
      generadoEl: existsSync(pdf) ? HOY : anterior?.generadoEl ?? HOY,
      _spec: { coleccion: p.coleccion },
    });
  }
  rmSync(tmp, { recursive: true, force: true });
  return entradas;
}

function escribirCatalogo(entradas) {
  const colecciones = [];
  for (const e of entradas) {
    let c = colecciones.find((x) => x.slug === e.coleccion);
    if (!c) {
      const spec = e._spec;
      c = { slug: e.coleccion, nombre: spec.coleccion.nombre, area: spec.coleccion.area, publico: e.publico, edicion: e.edicion, marca: e.marca, ebooks: [] };
      colecciones.push(c);
    }
    c.ebooks.push(e.slug);
  }
  const ebooks = entradas.map(({ _spec, ...e }) => e);
  escribirVentaDelServidor(entradas);
  escribirVitrinaDelAula(ebooks);
  mkdirSync(path.dirname(CATALOGO), { recursive: true });
  writeFileSync(CATALOGO, `/**
 * Catálogo de ebooks de Edvanta: colecciones y productos por público.
 * ARCHIVO GENERADO por scripts/ebooks/fabricar-ebooks.mjs: no se edita a
 * mano. Qué se publica se decide en contenido/ebooks/plan.mjs.
 *
 * Un ebook se vende cuando tiene la aprobación de Karla (estado 'aprobado')
 * o su revisión completa ('revisado'), y precio. El servidor cobra con
 * api/lib/ebooks-a-la-venta.js (también generado) y entrega el PDF desde su
 * almacenamiento privado (api/lib/ebooks.js). Los PDF no viven en el
 * repositorio (es público): salen en salida/ebooks/ y se suben con
 * scripts/ebooks/subir-ebooks.mjs.
 */
export const PUBLICOS_EBOOKS = ${JSON.stringify(Object.fromEntries(Object.entries(PUBLICOS).map(([k, v]) => [k, { nombre: v.nombre, edicion: v.edicion, corto: v.corto, descripcion: v.descripcion }])), null, 2)};

export const COLECCIONES_EBOOKS = ${JSON.stringify(colecciones, null, 2)};

export const EBOOKS = ${JSON.stringify(ebooks, null, 2)};

/** Ebooks que ya se pueden vender: aprobados (o revisados) y con precio. */
export const seVende = (e) => Boolean(e && ['aprobado', 'revisado'].includes(e.estado) && e.precio);
export const ebooksALaVenta = () => EBOOKS.filter(seVende);
export const ebookPorSlug = (slug) => EBOOKS.find((e) => e.slug === slug) || null;
export const coleccionDe = (e) => COLECCIONES_EBOOKS.find((c) => c.slug === e?.coleccion) || null;

export const ebooksDeColeccion = (slug) => EBOOKS.filter((e) => e.coleccion === slug);
`);
  return colecciones;
}

/**
 * Lo que el servidor necesita para cobrar y entregar cada ebook a la venta:
 * nombre para Mercado Pago, precio y colección. La API no lee src/ (su
 * imagen solo copia api/), por eso va en un archivo propio.
 */
function escribirVentaDelServidor(entradas) {
  const venta = {};
  for (const { _spec: spec, ...e } of entradas) {
    if (!['aprobado', 'revisado'].includes(e.estado) || !e.precio) continue;
    const col = spec.coleccion.nombre;
    const nombre = e.volumen && !e.titulo.startsWith(col) ? `${col} · Vol. ${e.volumen.n}: ${e.titulo}` : e.titulo;
    venta[e.id] = { name: `Ebook: ${nombre}`, price: e.precio, currency_id: e.moneda || 'COP', coleccion: e.coleccion, description: e.descripcion.length > 240 ? `${e.descripcion.slice(0, 240).replace(/\s+\S*$/, '')}…` : e.descripcion };
  }
  writeFileSync(path.join(RAIZ, 'api', 'lib', 'ebooks-a-la-venta.js'), `/**
 * Ebooks a la venta: el precio que cobra el servidor (COP) y el nombre que
 * ve el comprador en Mercado Pago. ARCHIVO GENERADO por
 * scripts/ebooks/fabricar-ebooks.mjs desde contenido/ebooks/plan.mjs
 * (PRECIO_EBOOK, PRECIOS, APROBACION_EBOOKS): no se edita a mano.
 * El PDF de cada uno se entrega desde el almacenamiento privado de la API
 * (lib/ebooks.js); sin PDF subido, el ebook no se cobra.
 */
export const EBOOKS_A_LA_VENTA = ${JSON.stringify(venta, null, 2)};
`);
}

/**
 * Lo poco que el aula necesita para ofrecer guías al estudiante: portada,
 * precio y con qué curso va. El catálogo completo pesa casi medio mega por
 * sus índices y capítulos, y el aula es lo primero que abre en el celular,
 * así que lleva su propio archivo, corto.
 */
function escribirVitrinaDelAula(ebooks) {
  const corta = (t, n) => (t && t.length > n ? `${t.slice(0, n).replace(/\s+\S*$/, '')}…` : t || '');
  const vitrina = ebooks
    .filter((e) => ['aprobado', 'revisado'].includes(e.estado) && e.precio)
    .map((e) => ({
      slug: e.slug,
      titulo: e.titulo,
      publico: e.publico,
      edicion: e.edicion,
      area: e.area,
      coleccion: e.coleccion,
      portada: e.portada,
      paginas: e.paginas ?? null,
      precio: e.precio,
      resumen: corta(e.descripcion, 150),
      ...(e.volumen ? { volumen: e.volumen } : {}),
      ...(e.cursoRelacionado ? { cursoRelacionado: e.cursoRelacionado } : {}),
    }));
  writeFileSync(path.join(RAIZ, 'src', 'data', 'ebooks', 'vitrina.js'), `/**
 * Las guías que el aula le ofrece a quien estudia: lo justo para la
 * tarjeta (portada, precio, páginas) y para elegir cuál mostrar (área,
 * público, curso relacionado). ARCHIVO GENERADO por
 * scripts/ebooks/fabricar-ebooks.mjs: no se edita a mano.
 *
 * Existe aparte de catalogo.js porque ese pesa casi medio mega con sus
 * índices y capítulos, y Mi aula es lo primero que abre el estudiante.
 * La ficha y la compra siguen en /ebooks/<slug>.
 */
export const GUIAS_DEL_AULA = ${JSON.stringify(vitrina, null, 1)};
`);
}

function escribirVitrina(entradas, colecciones) {
  const porPublico = Object.keys(PUBLICOS).map((p) => {
    const cols = colecciones.filter((c) => c.publico === p);
    if (!cols.length) return '';
    return `<h2>${esc(PUBLICOS[p].edicion)} <small>${esc(PUBLICOS[p].nombre)}</small></h2>${cols.map((c) => `<h3>${esc(c.nombre)}</h3><div class="fila">${c.ebooks.map((s) => {
      const e = entradas.find((x) => x.slug === s);
      return `<a class="libro" href="pdf/${esc(e.coleccion)}/${esc(e.slug)}.pdf"><img src="../../public${esc(e.portada)}" alt=""><span>${e.volumen ? `Vol. ${e.volumen.n} · ` : ''}${esc(e.titulo)}</span><small>${e.paginas ?? '?'} páginas · ${e.propio ? 'PDF propio' : `${e.imagenes} imágenes`} · ${e.estado}</small></a>`;
    }).join('')}</div>`).join('')}`;
  }).join('');
  writeFileSync(path.join(SALIDA, 'index.html'), `<!DOCTYPE html><html lang="es"><meta charset="utf-8"><title>Vitrina de ebooks de Edvanta</title><style>body{font:15px/1.5 Inter,system-ui,sans-serif;margin:32px;color:#14233f}h1{color:#031d5c}h2{margin-top:40px;color:#082e86}h2 small{font-weight:500;color:#4a5a73;font-size:14px;margin-left:8px}h3{margin:22px 0 8px}.fila{display:flex;flex-wrap:wrap;gap:16px}.libro{width:170px;text-decoration:none;color:inherit}.libro img{width:170px;border-radius:6px;box-shadow:0 6px 18px rgba(0,0,0,.18)}.libro span{display:block;font-weight:650;font-size:13px;margin-top:6px}.libro small{color:#4a5a73;font-size:11px}</style><h1>Vitrina de ebooks de Edvanta</h1><p>${entradas.length} ebooks en ${colecciones.length} colecciones, generados el ${HOY}.</p>${porPublico}</html>`);
}

/* ── 5. Correr ──────────────────────────────────────────────────── */

async function main() {
  const { specs: todos, avisos } = await planear();
  for (const a of avisos) console.warn(`Aviso: ${a}`);
  const filtro = (s) => (!opcion('publico') || s.publico === opcion('publico'))
    && (!opcion('coleccion') || s.coleccion.slug === opcion('coleccion'))
    && (!opcion('ebook') || s.slug === opcion('ebook'));
  const specs = todos.filter(filtro);
  const hermanosDe = (s) => todos.filter((x) => x.coleccion.slug === s.coleccion.slug).map((x) => ({ slug: x.slug, titulo: x.titulo, volumen: x.volumen }));

  if (bandera('plan')) {
    const porCol = new Map();
    for (const s of specs) porCol.set(s.coleccion.slug, [...(porCol.get(s.coleccion.slug) || []), s]);
    for (const [col, ss] of porCol) console.log(`${col} (${({ vademecum: 'Vademécum profesional', casos: 'Casos clínicos', examenes: 'Exámenes de práctica' }[ss[0].tipo] || (ss[0].biblioteca === 'atenfarma' ? 'Biblioteca profesional' : null)) || PUBLICOS[ss[0].publico].edicion}, ${ss.length})\n${ss.map((s) => `  ${s.slug} · ${s.titulo}`).join('\n')}`);
    console.log(`\n${specs.length} ebooks en ${porCol.size} colecciones.`);
    return;
  }
  if (bandera('solo-catalogo')) {
    const previo = existsSync(CATALOGO) ? JSON.parse(readFileSync(CATALOGO, 'utf8').match(/export const EBOOKS = (\[[\s\S]*?\n\]);/)?.[1] || '[]') : [];
    mkdirSync(PORTADAS, { recursive: true });
    const entradas = [];
    for (const spec of todos) {
      const anterior = previo.find((p) => p.slug === spec.slug);
      if (anterior) entradas.push({ ...anterior, _spec: spec });
      else console.warn(`Aviso: ${spec.slug} aún no se ha fabricado; queda fuera del catálogo.`);
    }
    entradas.push(...await entradasPropias(previo));
    const colecciones = escribirCatalogo(entradas);
    console.log(`Catálogo: ${entradas.length} ebooks en ${colecciones.length} colecciones → ${path.relative(RAIZ, CATALOGO)}`);
    return;
  }
  if (!specs.length) throw new Error('Ningún ebook coincide con el filtro.');

  for (const d of ['pdf', 'html', 'imprenta']) mkdirSync(path.join(SALIDA, d), { recursive: true });
  mkdirSync(PORTADAS, { recursive: true });
  const svg = await cargarSvg(RAIZ);
  const imagenes = preparadorDeImagenes(RAIZ, path.join(SALIDA, '.imagenes'));
  const ctx = { svg, img: (src) => imagenes.ruta(src), duotono: (src, a, b) => imagenes.duotono(src, a, b) };

  // Armar todos primero (rápido) y controlar; luego imprimir en paralelo.
  const libros = [];
  let fallidos = 0;
  for (const spec of specs) {
    const { meta, html, n, qr, portada } = await armar(spec, ctx, hermanosDe(spec));
    const fallos = controlar(spec, meta, html);
    if (fallos.length) { fallidos++; console.error(`✗ ${spec.slug}\n  ${fallos.join('\n  ')}`); continue; }
    libros.push({ spec, meta, html, n, qr, portada });
  }
  await imagenes.listo();

  const impresos = new Map();
  if (!bandera('sin-pdf')) {
    const navegador = await abrirNavegador();
    const paralelo = Math.max(1, Number(opcion('paralelo') || 3));
    let i = 0;
    const t0 = Date.now();
    const trabajador = async () => {
      while (i < libros.length) {
        const { spec, meta, html, qr, portada } = libros[i++];
        const dir = path.join(SALIDA, 'pdf', spec.coleccion.slug);
        mkdirSync(dir, { recursive: true });
        const r = await imprimir(navegador, {
          html,
          archivoHtml: path.join(SALIDA, 'html', `${spec.slug}.html`),
          archivoPdf: path.join(dir, `${spec.slug}.pdf`),
          archivoPortada: path.join(PORTADAS, `${spec.slug}.webp`),
        });
        const problemas = [...r.problemas];
        let linea = `✓ ${spec.slug} · ${r.paginas} páginas · ${(r.bytes / 1048576).toFixed(1)} MB`;
        if (!bandera('sin-imprenta')) {
          const dirI = path.join(SALIDA, 'imprenta', spec.coleccion.slug);
          mkdirSync(dirI, { recursive: true });
          const interior = htmlDelLibro(meta, { img: ctx.img, portada, qr, modo: 'imprenta' });
          const ri = await imprimir(navegador, {
            html: interior.html, rectos: interior.rectos, multiploDe: 4,
            archivoHtml: path.join(SALIDA, 'html', `${spec.slug}-imprenta.html`),
            archivoPdf: path.join(dirI, `${spec.slug}-interior.pdf`),
          });
          problemas.push(...ri.problemas);
          const lomo = anchoDeLomo(ri.paginas, IMPRENTA);
          await imprimirPagina(navegador, {
            html: htmlCubierta(meta, { estilos: `${variablesDeMarca(meta)}\n${estilosBase()}\n${estilosCubierta()}\n${estilosPlantilla(meta)}`, portada, qr, paginas: ri.paginas, imprenta: IMPRENTA }),
            archivoHtml: path.join(SALIDA, 'html', `${spec.slug}-cubierta.html`),
            archivoPdf: path.join(dirI, `${spec.slug}-cubierta.pdf`),
          });
          r.imprenta = { paginas: ri.paginas, blancas: ri.blancas, lomoMm: lomo, encuadernacion: ri.paginas >= IMPRENTA.paginasParaRustica ? 'rústica' : 'grapado' };
          linea += ` · imprenta ${ri.paginas} p. (${ri.blancas} en blanco), lomo ${lomo} mm`;
        }
        impresos.set(spec.slug, r);
        console.log(`${linea}${r.sinNumero.length ? ` · índice sin número: ${r.sinNumero.join(', ')}` : ''}${problemas.length ? `\n  ⚠ ${problemas.join('\n  ⚠ ')}` : ''}`);
      }
    };
    await Promise.all(Array.from({ length: Math.min(paralelo, libros.length) }, trabajador));
    await navegador.close();
    console.log(`${impresos.size} PDF en ${Math.round((Date.now() - t0) / 1000)} s.`);
  } else {
    for (const { spec, html } of libros) writeFileSync(path.join(SALIDA, 'html', `${spec.slug}.html`), html);
  }

  // El catálogo siempre se escribe con TODO el plan (no solo lo filtrado):
  // lo ya impreso conserva sus páginas del catálogo anterior.
  const previo = existsSync(CATALOGO) ? JSON.parse(readFileSync(CATALOGO, 'utf8').match(/export const EBOOKS = (\[[\s\S]*?\n\]);/)?.[1] || '[]') : [];
  const entradas = [];
  for (const spec of todos) {
    const hecho = libros.find((l) => l.spec.slug === spec.slug);
    if (hecho) {
      const anterior = previo.find((p) => p.slug === spec.slug);
      const imp = impresos.get(spec.slug) || (anterior ? { paginas: anterior.paginas, imprenta: anterior.imprenta } : null);
      entradas.push({ ...entradaDeCatalogo(spec, hecho.meta, hecho.n, imp), _spec: spec });
    } else {
      const anterior = previo.find((p) => p.slug === spec.slug);
      if (anterior) entradas.push({ ...anterior, _spec: spec });
    }
  }
  entradas.push(...await entradasPropias(previo));
  const colecciones = escribirCatalogo(entradas);
  escribirVitrina(entradas, colecciones);
  console.log(`Catálogo: ${entradas.length} ebooks en ${colecciones.length} colecciones → ${path.relative(RAIZ, CATALOGO)}`);
  if (fallidos) { console.error(`${fallidos} ebooks no pasaron los controles.`); process.exitCode = 1; }
}

main().catch((e) => { console.error(e); process.exit(1); });
