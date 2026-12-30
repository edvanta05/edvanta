/**
 * Portadas finales de guías, ebooks y kits (15-dic-2026).
 *
 * Vienen de la carpeta de Drive «Edvanta - Imágenes del sitio / 05 Portadas
 * fotográficas - versión final» y las convierte a WebP
 * scripts/importar-imagenes-drive.mjs. Todas miden 800×1200 (2:3) y tienen
 * una copia de 400×600 para tarjetas: <clave>-400.webp.
 *
 * Clave: el slug de la guía en /guia/<slug>, o «kit-<id>» para los kits de
 * products.js. Para sumar una portada: se agrega al script, se genera el
 * archivo y se anota aquí la clave.
 */
const CON_PORTADA = new Set([
  // Feliz Sin Tiroides
  'alimentacion-antiinflamatoria', 'aprende-a-comer-con-hipertiroidismo-y-graves', 'aprende-a-comer-con-hipotiroidismo',
  'caida-del-cabello-y-tiroides', 'coleccion-bienestar-tiroideo', 'curso-autocuidado-de-la-tiroides', 'insomnio-y-tiroides',
  'como-tomar-la-levotiroxina-correctamente', 'desinflama-tu-estomago-21-dias', 'diario-de-emociones-hipertiroidismo',
  'diario-de-emociones-hipotiroidismo', 'guia-completa-de-ayunos', 'guia-de-probioticos', 'guia-definitiva-hipertiroidismo',
  'guia-definitiva-hipotiroidismo', 'jugos-digestivos-para-tu-tiroides', 'levotiroxina-sin-sorpresas',
  'maneja-los-sintomas-de-la-tiroides', 'nutrir-tu-tiroides-hashimoto', 'guia-recien-diagnosticados-hipotiroidismo',
  'sana-tu-metabolismo', 'guia-yodoterapia-i-131',
  // AtenFarmaClinic
  'atencion-farmaceutica-fibrosis-quistica', 'atencion-farmaceutica-hipertension-arterial', 'entrevista-farmaceutica-avanzada',
  'farmacocinetica-clinica-aplicada', 'fundamentos-gestion-integral-farmacoterapia', 'pharmacotherapy-workup-cipolle-strand-morley',
  'plan-de-cuidados-farmacoterapeutico', 'problemas-farmacoterapeuticos-iesa', 'problemas-farmacoterapeuticos',
  'seguridad-del-medicamento', 'stewardship-farmaceutico-proa', 'terapia-de-reemplazo-enzimatico',
  // Químicos farmacéuticos: IA y carrera
  'claude-aseguramiento-de-calidad-farmaceutica', 'claude-automatizacion-de-tareas-farmaceuticas',
  'claude-control-de-calidad-farmaceutica', 'claude-farmacia-asistencial', 'metodo-linkedin-edutin',
  // Kits editables
  'kit-atencion-farmaceutica', 'kit-calidad-clinica', 'kit-calidad-auditoria', 'kit-empleabilidad-farmasalud',
  'kit-indicadores-dashboards', 'kit-calidad-farmaceutica',
]);

export const CLAVES_CON_PORTADA = [...CON_PORTADA];

/** La portada final de una guía (por slug) o kit («kit-<id>»), o null si no tiene. */
export const portadaDe = (clave) => (CON_PORTADA.has(clave) ? `/img/portadas/${clave}.webp` : null);

/** ¿Es una portada final (2:3, con título)? Las anteriores tenían otras proporciones. */
export const esPortadaFinal = (ruta) => typeof ruta === 'string' && (ruta.startsWith('/img/portadas/') || ruta.includes('/api/contenido/medio/'));

/** La copia de 400×600 de una portada final, para tarjetas y miniaturas. */
// Renovación editorial de diciembre. Mantiene las rutas de disco para el prerender.
export const portadaVisible = (ruta) => typeof ruta === 'string' && ruta.startsWith('/img/portadas/') && ruta.endsWith('.webp')
  ? ruta + '?v=afc-2912' : ruta;

export const portadaChica = (ruta) => (esPortadaFinal(ruta) && !ruta.endsWith('-400.webp') ? ruta.replace(/\.webp$/, '-400.webp') : ruta);

/** Ebook de fst.js → slug de su guía. Solo los que tienen portada final. */
export const GUIA_DE_EBOOK_FST = {
  'fst-coleccion-sana': 'coleccion-bienestar-tiroideo',
  'fst-recien-diagnosticados-hipotiroidismo': 'guia-recien-diagnosticados-hipotiroidismo',
  'fst-levotiroxina-sin-sorpresas': 'levotiroxina-sin-sorpresas',
  'fst-guia-definitiva-hipotiroidismo': 'guia-definitiva-hipotiroidismo',
  'fst-insomnio-tiroides': 'insomnio-y-tiroides',
  'fst-protocolo-digestivo-21-dias': 'desinflama-tu-estomago-21-dias',
  'fst-nutrir-hashimoto': 'nutrir-tu-tiroides-hashimoto',
  'fst-sana-tu-metabolismo': 'sana-tu-metabolismo',
  'fst-caida-cabello-tiroides': 'caida-del-cabello-y-tiroides',
  'fst-probioticos': 'guia-de-probioticos',
  'fst-guia-definitiva-hipertiroidismo': 'guia-definitiva-hipertiroidismo',
  'fst-comer-hipotiroidismo': 'aprende-a-comer-con-hipotiroidismo',
  'fst-dieta-antiinflamatoria': 'alimentacion-antiinflamatoria',
  'fst-comer-hipertiroidismo': 'aprende-a-comer-con-hipertiroidismo-y-graves',
  'fst-guia-ayunos': 'guia-completa-de-ayunos',
  'fst-yodoterapia': 'guia-yodoterapia-i-131',
  'fst-diario-hipotiroidismo': 'diario-de-emociones-hipotiroidismo',
  'fst-diario-hipertiroidismo': 'diario-de-emociones-hipertiroidismo',
  'fst-manejo-sintomas': 'maneja-los-sintomas-de-la-tiroides',
  'fst-jugos-funcionales': 'jugos-digestivos-para-tu-tiroides',
  'fst-autocuidado': 'curso-autocuidado-de-la-tiroides',
};
