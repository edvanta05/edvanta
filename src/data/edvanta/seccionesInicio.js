/**
 * Lo que muestra el inicio debajo del carrusel (diseño de dic-2026) y no sale
 * de la API: escuelas, guías elegidas, grupos y las tres puertas de Edvanta.
 *
 * Los grupos repiten aquí su nombre y su enlace para no cargar en el inicio
 * todo src/data/comunidadesSalud.js. Una prueba (inicio-nuevo.test.jsx)
 * exige que coincidan con ese archivo y que las guías existan.
 */

/** Filtros de la sección «Cursos», en el orden del diseño. */
export const FILTROS_DE_CURSOS = [
  ['farmacia-clinica', 'Farmacia clínica'],
  ['farmacologia', 'Farmacología'],
  ['calidad', 'Calidad y producción'],
  ['regulatorios', 'Asuntos regulatorios'],
  ['habilidades-blandas', 'Habilidades blandas'],
  ['auxiliares', 'Auxiliares y regentes'],
  // Áreas que hoy solo tienen cursos de Edutin.
  ['datos-ia', 'Datos e IA'],
  ['hseq', 'SST y ambiente'],
  ['gestion', 'Gestión'],
];

export const nombreDeFiltro = (id) => FILTROS_DE_CURSOS.find(([k]) => k === id)?.[1] || null;

/** Foto de cada escuela en el inicio (600 px). */
export const FOTO_DE_ESCUELA = {
  'salud-y-farmacia-clinica': '/img/inicio/escuela-salud.webp',
  'calidad-y-produccion-farmaceutica': '/img/inicio/escuela-calidad.webp',
  'asuntos-regulatorios': '/img/inicio/escuela-regulatorios.webp',
  'habilidades-blandas': '/img/inicio/escuela-habilidades-blandas.webp',
  'marketing-y-comunicacion-farmaceutica': '/img/inicio/escuela-marketing.webp',
};

/** Guías de cada fila: su slug en src/data/guiasVenta.js. */
export const GUIAS_DEL_INICIO = {
  profesionales: [
    'claude-control-de-calidad-farmaceutica', 'claude-farmacia-asistencial', 'atencion-farmaceutica-hipertension-arterial',
    'entrevista-farmaceutica-avanzada', 'farmacocinetica-clinica-aplicada',
  ],
  pacientes: [
    'coleccion-bienestar-tiroideo', 'levotiroxina-sin-sorpresas', 'nutrir-tu-tiroides-hashimoto', 'insomnio-y-tiroides',
    'aprende-a-comer-con-hipotiroidismo',
  ],
};

export const CUANTOS_GRUPOS = 23;
export const GRUPOS_DEL_INICIO = [
  { slug: 'tiroides', nombre: 'Tiroides', imagen: '/img/inicio/grupo-tiroides.webp', url: 'https://chat.whatsapp.com/EBk67w0Xy88FFWpZVmmdJf' },
  { slug: 'hipertension-arterial', nombre: 'Hipertensión arterial', imagen: '/img/inicio/grupo-hipertension.webp', url: 'https://chat.whatsapp.com/BfQovlkgfmIDwAO6h2U1pj' },
  { slug: 'diabetes-tipo-2', nombre: 'Diabetes tipo 2', imagen: '/img/inicio/grupo-diabetes.webp', url: 'https://chat.whatsapp.com/FSdupEkOaqf1IpViuxbTf0' },
  { slug: 'epoc', nombre: 'EPOC', imagen: '/img/inicio/grupo-epoc.webp', url: 'https://chat.whatsapp.com/EwGdlzw75R6Lrtu02uemqT' },
  { slug: 'calculos-renales', nombre: 'Cálculos renales', imagen: '/img/inicio/grupo-calculos-renales.webp', url: 'https://chat.whatsapp.com/EIpiS9tHfaeAance3rHA3X' },
];

/** Las tres puertas de Edvanta. */
export const MUNDOS = [
  { id: 'pacientes', titulo: 'Edvanta Pacientes', texto: 'Guías, cursos y herramientas para pacientes y cuidadores.', accion: 'Entrar a Pacientes', to: '/contigo', imagen: '/img/inicio/mundo-pacientes.webp', alto: 534 },
  { id: 'instituciones', titulo: 'Edvanta Instituciones', texto: 'Capacitación farmacéutica para tus equipos.', accion: 'Entrar a Instituciones', to: '/instituciones', imagen: '/img/inicio/mundo-instituciones.webp', alto: 534 },
  { id: 'profesionales', titulo: 'Edvanta Profesionales', texto: 'Escuelas, rutas y cursos con certificado verificable.', accion: 'Entrar a Profesionales', to: '/escuelas', imagen: '/img/inicio/mundo-profesionales.webp', alto: 549 },
];
