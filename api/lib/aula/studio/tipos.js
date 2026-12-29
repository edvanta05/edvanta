/** Tipos de contenido: su nombre, su formato y su dirección pública. */
export const TIPOS = {
  clase: { nombre: 'Clase', plural: 'Clases', formato: 'clase' },
  articulo: { nombre: 'Artículo', plural: 'Artículos científicos', formato: 'documento', ruta: (s) => `/articulos/${s}` },
  guia: { nombre: 'Guía', plural: 'Guías y libros', formato: 'documento', ruta: (s) => `/p/${s}`, admiteFicha: true },
  landing: { nombre: 'Landing', plural: 'Landing pages', formato: 'documento', ruta: (s) => `/p/${s}`, admiteFicha: true },
  recurso: { nombre: 'Recurso', plural: 'Recursos descargables', formato: 'documento', ruta: (s) => `/p/${s}`, admiteFicha: true },
  monografia: { nombre: 'Monografía', plural: 'Vademécum', formato: 'monografia', ruta: (s) => `/vademecum/${s}` },
  caso_clinico: { nombre: 'Caso clínico', plural: 'Casos clínicos', formato: 'documento', ruta: (s) => `/p/${s}`, admiteFicha: true },
  comunidad: { nombre: 'Comunidad', plural: 'Comunidades', formato: 'ficha' },
  ruta: { nombre: 'Ruta de aprendizaje', plural: 'Rutas de aprendizaje', formato: 'ficha' },
  herramienta: { nombre: 'Herramienta', plural: 'Herramientas profesionales', formato: 'ficha' },
  contigo: { nombre: 'Edvanta Contigo', plural: 'Edvanta Contigo', formato: 'ficha' },
  institucion: { nombre: 'Página para instituciones', plural: 'Instituciones', formato: 'ficha' },
  escuela: { nombre: 'Escuela', plural: 'Escuelas', formato: 'ficha' },
  marketing: { nombre: 'Página de marketing', plural: 'Marketing', formato: 'ficha' },
  programa: { nombre: 'Programa', plural: 'Programas', formato: 'ficha' },
};
export const SALUD = new Set(['clase', 'articulo', 'monografia', 'caso_clinico', 'contigo', 'comunidad']);
