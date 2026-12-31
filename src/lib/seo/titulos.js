/**
 * ============================================================
 *  titulos.js — Títulos y descripciones de la aplicación y del prerender
 *
 *  Las reglas generales viven en api/lib/meta-seo.js (las usa también la
 *  API): título de 60 caracteres como máximo, «| Edvanta» solo si cabe,
 *  descripción de 155 sin «…». Aquí van las de las páginas que arma la
 *  aplicación y los scripts de prerender, para que el HTML sin
 *  JavaScript y la página montada digan exactamente lo mismo.
 * ============================================================
 */
import {
  descripcionConCierre, limpiarDescripcion, tituloConMarca, tituloQueCabe,
} from '../../../api/lib/meta-seo.js';

export {
  descripcionConCierre, limpiarDescripcion, recortarDescripcion, tituloConMarca, tituloQueCabe,
} from '../../../api/lib/meta-seo.js';

/**
 * Un nombre dentro de una frase: «Gestión de calidad» → «gestión de
 * calidad», pero «Power BI» o «Lean Six Sigma» se dejan como están.
 */
export function enFrase(nombre) {
  const n = String(nombre ?? '').trim();
  const resto = n.split(/\s+/).slice(1);
  if (/[A-Z]{2,}/.test(n) || resto.some((p) => /^[A-ZÁÉÍÓÚÑ]/.test(p))) return n;
  return n.charAt(0).toLowerCase() + n.slice(1);
}

/* ── Artículos ───────────────────────────────────────────── */

// Un seoTitle cortado con «...» (193 de las tandas generadas, 27-nov-2026)
// perdía el ángulo y repetía el mismo título en 2-4 artículos del curso:
// se parte del título completo y, si pasa de 60 caracteres, `tituloQueCabe`
// lo recorta en un límite de cláusula (23-dic-2026). Comprobado sobre las
// 2.071 direcciones del mapa del sitio: ninguno queda repetido.
const recortado = (t) => /(\.\.\.|…)\s*$/.test(String(t || ''));
export const tituloDeArticulo = (art = {}) => tituloConMarca(recortado(art.seoTitle) ? art.title : (art.seoTitle || art.title));
export const descripcionDeArticulo = (art = {}) => limpiarDescripcion(art.seoDescription || art.description);

/** Página de una categoría de artículos. */
export function metaDeCategoria(nombre, total) {
  const n = Number(total) || 0;
  return {
    titulo: tituloQueCabe([`Artículos de ${nombre} | Edvanta`, `Artículos de ${nombre}`]),
    descripcion: descripcionConCierre(
      `${n} ${n === 1 ? 'artículo' : 'artículos'} de ${enFrase(nombre)} en lenguaje claro, con fuentes verificables y fecha de actualización.`,
      ['Contenido educativo de Edvanta.'],
    ),
  };
}

/* ── Instituciones ───────────────────────────────────────── */

/**
 * Áreas cuyo encabezado no dice «capacitación», que es como se busca
 * («capacitación BPM»: 140 al mes en Colombia, Semrush, 31-dic-2026).
 */
const CAPACITACION_POR_AREA = {
  'farmacia-hospitalaria': 'Capacitación en farmacia hospitalaria',
  'farmacia-clinica': 'Capacitación en farmacia clínica',
  'farmacia-magistral': 'Capacitación en preparaciones magistrales',
  'investigacion-y-desarrollo': 'Capacitación en desarrollo farmacéutico',
  'aseguramiento-de-la-calidad': 'Capacitación en aseguramiento de la calidad',
  'control-de-calidad': 'Capacitación en control de calidad farmacéutico',
  'produccion-y-bpm': 'Capacitación en BPM para empresas farmacéuticas',
  'asuntos-regulatorios': 'Capacitación en asuntos regulatorios',
  farmacovigilancia: 'Capacitación en farmacovigilancia',
  'validaciones-y-calificaciones': 'Capacitación en validaciones farmacéuticas',
  'almacenamiento-y-distribucion': 'Capacitación en almacenamiento y cadena de frío',
  'investigacion-clinica': 'Capacitación en buenas prácticas clínicas',
  'ingenieria-y-metrologia': 'Capacitación en metrología farmacéutica',
  'marketing-farmaceutico': 'Capacitación en marketing y visita médica',
  'datos-e-inteligencia-artificial': 'Capacitación en datos e IA para farmacéuticos',
  'liderazgo-y-gestion': 'Capacitación en liderazgo para equipos de farmacia',
};

/** /empresas/<área>: «Capacitación para regentes de farmacia | Edvanta». */
export function metaDeArea(area = {}) {
  const base = CAPACITACION_POR_AREA[area.slug] || area.heroTitle || `Capacitación en ${enFrase(area.nombre)}`;
  const empresas = CAPACITACION_POR_AREA[area.slug] && !/empresas|equipos/.test(base) ? `${base} para empresas` : '';
  return {
    titulo: tituloQueCabe([empresas && `${empresas} | Edvanta`, `${base} | Edvanta`, base, `${area.nombre}: capacitación para equipos | Edvanta`, area.nombre]),
    descripcion: descripcionConCierre(area.resumen, [
      'Capacitación a la medida para equipos de la industria farmacéutica y de servicios de salud en Colombia.',
      'Capacitación a la medida para equipos en Colombia.',
    ]),
  };
}

/** /instituciones/paquetes/<paquete>: «Equipo que Cuida: formación del talento humano». */
export function metaDePaquete(p = {}) {
  const lema = String(p.lema || '').trim();
  return {
    titulo: tituloQueCabe([
      lema && `${p.nombre}: ${enFrase(lema)} | Edvanta`,
      lema && `${p.nombre}: ${enFrase(lema)}`,
      `${p.nombre} | Edvanta`,
      p.nombre,
    ]),
    descripcion: descripcionConCierre(`${lema ? `${lema}. ` : ''}${p.necesidad || ''}`, ['Propuesta para instituciones de salud y empresas farmacéuticas.']),
  };
}

/** Páginas de enfermedades: sin «| Feliz Sin Tiroides» si el título no cabe con la marca. */
export const tituloDeEnfermedad = (enf = {}) => {
  const t = String(enf.seo?.title || enf.name || '').trim();
  return tituloQueCabe([t, t.replace(/\s*\|\s*Feliz Sin Tiroides$/, '')]);
};

/* ── Páginas principales ─────────────────────────────────── */

export const META_VISITA_MEDICA = {
  titulo: 'Capacitación para visitadores médicos | Edvanta',
  descripcion: 'Aula privada para la fuerza de visita de laboratorios: un curso por producto, material de campo clasificado por canal y seguimiento del equipo.',
};

export const META_INSTITUCIONES = {
  titulo: 'Capacitación farmacéutica para empresas | Edvanta',
  descripcion: 'Capacitación para laboratorios, droguerías, hospitales, clínicas e IPS: calidad, asuntos regulatorios, farmacia y gestión, a la medida de tu equipo.',
};

// El catálogo de cursos: la API escribe /cursos con los mismos títulos.
export { META_CURSOS, metaDeCursosDe } from '../../../api/lib/meta-seo.js';

export const META_NOTICIAS = {
  titulo: 'Noticias farmacéuticas y alertas del INVIMA | Edvanta',
  descripcion: 'Alertas sanitarias del INVIMA y noticias de Anvisa, FDA, EMA y MHRA para químicos farmacéuticos en Colombia, con enlace a cada fuente oficial.',
};
