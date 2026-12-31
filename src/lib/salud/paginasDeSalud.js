/**
 * ============================================================
 *  Qué páginas del sitio son de salud y qué debe traer cada una.
 *
 *  Toda ruta pública de src/App.jsx tiene que estar en SALUD o en
 *  NO_SALUD: la prueba normas-pacientes falla si aparece una ruta nueva
 *  sin clasificar. Así nadie publica una landing de pacientes por fuera
 *  de las normas (src/lib/salud/normasPacientes.js).
 *
 *  aviso:
 *   · 'pie'    lo pone solo el pie de página (SiteFooter);
 *   · 'datos'  depende del producto: lo pone la página si es para pacientes;
 *   · 'propio' la página ya trae su descargo dentro del texto.
 * ============================================================
 */

export const SALUD = [
  { patron: /^\/contigo(\/|$)/, tipo: 'landing', aviso: 'pie' },
  { patron: /^\/feliz-sin-tiroides(\/|$)/, tipo: 'landing', aviso: 'pie' },
  { patron: /^\/nutrifst$/, tipo: 'landing', aviso: 'pie' },
  { patron: /^\/vida-360-pro$/, tipo: 'landing', aviso: 'pie' },
  { patron: /^\/recurso\/levotiroxina$/, tipo: 'landing', aviso: 'pie' },
  { patron: /^\/recetas$/, tipo: 'landing', aviso: 'pie' },
  { patron: /^\/comunidades$/, tipo: 'landing', aviso: 'pie' },
  { patron: /^\/comunidades\/[^/]+$/, tipo: 'comunidad', aviso: 'pie' },
  { patron: /^\/salud$/, tipo: 'landing', aviso: 'pie' },
  { patron: /^\/salud\/[^/]+$/, tipo: 'ficha', aviso: 'pie' },
  { patron: /^\/medicamentos(\/[^/]+)?$/, tipo: 'ficha', aviso: 'pie' },
  { patron: /^\/academia\/retos(\/|$)/, tipo: 'reto', aviso: 'pie' },
  { patron: /^\/academia(\/|$)/, tipo: 'landing', aviso: 'pie' },
  { patron: /^\/mi-cuidado(\/|$)/, tipo: 'herramienta', aviso: 'pie' },
  { patron: /^\/enfermedades\/[^/]+$/, tipo: 'enfermedad', aviso: 'propio' },
  { patron: /^\/articulos\/[^/]+$/, tipo: 'articulo', aviso: 'datos' },
  // Desde el 31-dic-2026 abre con las guías para pacientes de tiroides.
  { patron: /^\/guias$/, tipo: 'landing', aviso: 'propio' },
  { patron: /^\/coleccion$/, tipo: 'landing', aviso: 'propio' },
  { patron: /^\/guia\/[^/]+$/, tipo: 'guia', aviso: 'datos' },
  { patron: /^\/ebooks\/[^/]+$/, tipo: 'ebook', aviso: 'datos' },
  { patron: /^\/br\/guias\/[^/]+$/, tipo: 'guia', aviso: 'propio' },
  // Aplicaciones con cuenta: no llevan el pie público. Sus reglas están en
  // docs/CLINICAL_SAFETY.md y docs/PRIVACY_MODEL.md.
  { patron: /^\/(fst-app|vida-360|mi-espacio|app)(\/|$)/, tipo: 'aplicacion', aviso: 'propio' },
  { patron: /^\/vida-360-pro\/workspace$/, tipo: 'aplicacion', aviso: 'propio' },
];

/** Primer tramo de las rutas que no son para pacientes. */
export const NO_SALUD = [
  '', 'admin', 'admin-paneles', 'afiliados', 'alianzas', 'aprende', 'articulos', 'atenfarmaclinic', 'aula',
  'autores', 'br', 'buscar', 'campus', 'carreras', 'carrito', 'casos-clinicos', 'certificaciones', 'certificados',
  'competencias', 'comunidad', 'concurso-de-articulos-cientificos', 'conecta', 'contacto', 'cuenta', 'curso',
  'cursos', 'cursos-gratis', 'descargo-medico', 'diagnostico', 'ebooks', 'empleo', 'emprendimiento-farmaceutico',
  'empresas', 'encuesta', 'equipo-editorial', 'escuelas', 'examenes', 'fuentes', 'herramientas',
  'hoja-de-vida', 'instituciones', 'linkedin-farmaceutico', 'metodologia', 'noticias', 'ofertas', 'operacion',
  'oportunidades', 'orientacion-vocacional', 'p', 'politica-de-revision-clinica', 'politica-editorial',
  'practicas-profesionales-farmaceuticas', 'prensa', 'presentacion', 'privacidad', 'profesional',
  'programa-de-afiliados', 'proyectos', 'publicaciones', 'recursos',
  'recursos-para-estudiantes-de-quimica-farmaceutica', 'red', 'reembolsos', 'rutas', 'sobre-edvanta', 'studio',
  'terminos', 'tratamiento-de-datos', 'tutoriales', 'unete', 'vademecum', 'vitrina-de-talento-farmaceutico',
  'webinars', ':slugPublico', '*',
];

const limpia = (ruta) => (String(ruta || '/').split(/[?#]/)[0].replace(/\.html$/, '').replace(/\/+$/, '') || '/');

/** La página de salud que corresponde a una ruta, o null. */
export const paginaDeSalud = (ruta) => SALUD.find((p) => p.patron.test(limpia(ruta))) || null;

/** ¿El pie de página debe poner el aviso en esta ruta? */
export const llevaAvisoEnElPie = (ruta) => paginaDeSalud(ruta)?.aviso === 'pie';

export const estaClasificada = (ruta) => Boolean(paginaDeSalud(ruta)) || NO_SALUD.includes(limpia(ruta).split('/')[1] ?? '');

/** Un ebook, una guía o un artículo es para pacientes según sus datos. */
export const guiaEsDePacientes = (g) => g?.marca === 'fst';
export const ebookEsDePacientes = (e) => e?.publico === 'pacientes';
