/**
 * ============================================================
 *  correo-portadas.js — Las portadas de curso que caben en un correo
 *
 *  Outlook no muestra WebP y las portadas del catálogo son WebP. Aquí se
 *  dice qué portada JPG de public/img/correos/cursos/ corresponde a cada
 *  una. Las crea scripts/generar-correos-imagenes.mjs a partir de este
 *  mismo mapa; al poner una portada nueva en el catálogo, se agrega aquí y
 *  se corre el script. Un curso sin portada en este mapa manda su correo
 *  sin imagen: nunca una imagen rota ni la de otro curso.
 * ============================================================
 */

const EDITORIALES_2026 = [
  'aseguramiento-calidad-farmaceutica', 'asuntos-regulatorios-invima', 'autocuidado-tiroides', 'bioequivalencia',
  'biosimilares', 'bpe-preparaciones-magistrales', 'buenas-practicas-laboratorio', 'buenas-practicas-manufactura',
  'cannabis-medicinal', 'central-mezclas-esteriles', 'comunicacion-asertiva', 'control-calidad-medicamentos',
  'dossiers-farmaceuticos', 'estudios-estabilidad', 'etiquetado-insertos', 'farmacologia-anticoagulantes',
  'farmacologia-cardiovascular', 'farmacologia-endocrina', 'farmacologia-gastrointestinal', 'farmacologia-oncologica',
  'farmacologia-renal', 'farmacologia-respiratoria', 'farmacologia-sistema-nervioso-central', 'farmacoterapia-asma-epoc',
  'farmacoterapia-diabetes', 'farmacoterapia-hipertension', 'fitoterapeuticos', 'gases-medicinales',
  'gestion-calidad-farmaceutica', 'gestion-documental-invima', 'homeopaticos', 'inmunoterapia-oncologica',
  'inteligencia-emocional', 'lenguaje-corporal', 'liderazgo-trabajo-equipo', 'medicamentos-biologicos',
  'miedo-hablar-publico', 'modificaciones-registro-sanitario', 'negociacion-persuasion', 'oratoria',
  'oratoria-digital-camara', 'presentaciones-efectivas', 'psicofarmacologia', 'quimioterapia-antineoplasica',
  'radiofarmacos', 'renovacion-registros-sanitarios', 'respuesta-requerimientos-invima', 'servicio-cliente-paciente',
  'suplementos-dietarios', 'terapias-dirigidas-oncologia', 'vacunas', 'validaciones-calificaciones', 'vitales-no-disponibles',
  // Migración 329 (30-dic-2026).
  'asuntos-regulatorios-colombia', 'auditoria-calidad-farmaceutica', 'bpm-industria-farmaceutica', 'buenas-practicas-documentacion',
  'fundamentos-marketing-farmaceutico', 'gestion-desviaciones-capa', 'gestion-riesgos-calidad', 'manipulacion-alimentos',
  'marketing-digital-farmaceutico', 'marketing-droguerias-farmacias', 'publicidad-promocion-etica',
  'registro-sanitario-medicamentos-invima', 'validacion-metodos-analiticos', 'visita-medica-evidencia',
  'visita-bexaroteno', 'visita-cosmeticos', 'visita-dapoxetina', 'visita-interferon-colirio', 'visita-lidocaina-parche',
  'visita-liraglutida', 'visita-metoprolol', 'visita-pidotimod', 'visita-vitamina-d',
];

/** Portada del catálogo → JPG del correo. */
export const PORTADAS_DE_CORREO = Object.freeze({
  ...Object.fromEntries(EDITORIALES_2026.map((n) => [`/img/cursos/portadas-2026/${n}.webp`, `/img/correos/cursos/${n}.jpg`])),
  '/img/cursos/farmacoterapia-insuficiencia-cardiaca.webp': '/img/correos/cursos/farmacoterapia-insuficiencia-cardiaca.jpg',
  '/img/carrera/equipo-emprendimiento-farmaceutico.webp': '/img/correos/cursos/equipo-emprendimiento-farmaceutico.jpg',
  '/img/carrera/perfil-linkedin-farmaceutico.webp': '/img/correos/cursos/perfil-linkedin-farmaceutico.jpg',
  '/img/comunidades/diabetes-tipo-2.webp': '/img/correos/cursos/comunidad-diabetes-tipo-2.jpg',
  '/img/comunidades/hipertension-arterial.webp': '/img/correos/cursos/comunidad-hipertension-arterial.jpg',
  '/img/escuelas/habilidades-blandas.webp': '/img/correos/cursos/escuela-habilidades-blandas.jpg',
  '/img/fotos/empleo-farmaceutico-800.webp': '/img/correos/cursos/empleo-farmaceutico.jpg',
  '/img/fotos/farmacia-clinica-quimica-farmaceutica-800.webp': '/img/correos/cursos/farmacia-clinica.jpg',
  '/img/fotos/profesionales-estudiando-con-laptop-800.webp': '/img/correos/cursos/profesionales-estudiando.jpg',
  '/img/rutas/asuntos-regulatorios-640.webp': '/img/correos/cursos/ruta-asuntos-regulatorios.jpg',
  '/img/rutas/farmacovigilancia-640.webp': '/img/correos/cursos/ruta-farmacovigilancia.jpg',
  '/img/rutas/investigacion-y-desarrollo-960.webp': '/img/correos/cursos/ruta-investigacion-y-desarrollo.jpg',
  '/img/rutas/produccion-farmaceutica-640.webp': '/img/correos/cursos/ruta-produccion-farmaceutica.jpg',
  '/img/rutas/regulatory-affairs-640.webp': '/img/correos/cursos/ruta-regulatory-affairs.jpg',
});

/** La portada de un curso como dirección absoluta para un correo, o null. */
export function portadaDeCorreo(siteUrl, coverUrl) {
  const ruta = String(coverUrl || '').replace(/[?#].*$/, '');
  const sitio = String(siteUrl || 'https://edvanta.co').replace(/\/+$/, '');
  if (Object.hasOwn(PORTADAS_DE_CORREO, ruta)) return `${sitio}${PORTADAS_DE_CORREO[ruta]}`;
  // Las portadas que ya son JPG o PNG del sitio sirven tal cual.
  return /^\/img\/[\w./-]+\.(jpe?g|png)$/i.test(ruta) ? `${sitio}${ruta}` : null;
}
