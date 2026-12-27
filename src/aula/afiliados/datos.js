/**
 * Lo que un afiliado puede promocionar y los textos para hacerlo.
 * Funciones puras: las prueba src/__tests__/afiliados-catalogo.test.js.
 */
import { ESCUELAS, cursoEnEscuela } from '../../data/edvanta/escuelas';
import { portadaChica } from '../../data/portadas';
import { copiaDe, srcsetDe } from '../../data/imagenesResponsivas';

export const CANALES = [
  ['whatsapp', 'WhatsApp'], ['instagram', 'Instagram'], ['facebook', 'Facebook'], ['tiktok', 'TikTok'], ['linkedin', 'LinkedIn'],
  ['youtube', 'YouTube'], ['correo', 'Correo'], ['web', 'Mi sitio web'], ['otro', 'Otro'],
].map(([value, label]) => ({ value, label }));
export const nombreCanal = (c) => CANALES.find((x) => x.value === c)?.label || null;

const sitio = (destino, nombre, portada) => ({ id: `sitio-${destino}`, tipo: 'sitio', destino, nombre, portada });
export const SITIOS = [
  sitio('/', 'Página de inicio', '/img/inicio/estudia-online-movil.webp'),
  sitio('/cursos', 'Todos los cursos', '/img/inicio/aprende-a-tu-ritmo-movil.webp'),
  sitio('/ebooks', 'Todos los ebooks', '/img/inicio/guias-y-ebooks-movil.webp'),
  sitio('/escuelas', 'Todas las escuelas', '/img/inicio/rutas-de-aprendizaje-movil.webp'),
  sitio('/contigo', 'Edvanta Contigo, para pacientes', '/img/inicio/mundo-pacientes-480.webp'),
  sitio('/comunidades', 'Grupos de apoyo', '/img/inicio/comunidades-movil.webp'),
  sitio('/casos-clinicos', 'Casos clínicos para practicar', '/img/inicio/mundo-profesionales-480.webp'),
  sitio('/sobre-edvanta', 'Sobre Edvanta', '/img/instituciones/equipo-edvanta-salud-800.webp'),
];

export const deEscuela = (e) => ({ id: `escuela-${e.slug}`, tipo: 'escuela', destino: `/escuelas/${e.slug}`, nombre: e.nombre, portada: e.imagen, slug: e.slug });

const NOMBRE_AREA = { 'Visita Médica por Producto': 'Visita médica', 'Mi Tratamiento': 'Cursos para pacientes' };

/**
 * Los cursos por escuela, y al final los que no pertenecen a ninguna
 * (visita médica, pacientes) en su propio grupo: ninguno se pierde.
 */
export function grupos(productos) {
  const cursos = productos.filter((p) => p.tipo === 'curso');
  const puestos = new Set();
  const lista = ESCUELAS.map((e) => {
    const suyos = cursos.filter((c) => c.publico !== 'pacientes' && cursoEnEscuela({ area: c.area, category: c.categoria }, e));
    suyos.forEach((c) => puestos.add(c.id));
    return { id: e.slug, nombre: e.nombre, escuela: e, productos: suyos };
  });
  const otros = new Map();
  for (const c of cursos) {
    if (puestos.has(c.id)) continue;
    const nombre = c.publico === 'pacientes' ? 'Cursos para pacientes' : NOMBRE_AREA[c.area] || c.area || 'Otros cursos';
    if (!otros.has(nombre)) otros.set(nombre, { id: `area-${llano(nombre).replace(/[^a-z0-9]+/g, '-')}`, nombre, escuela: null, productos: [] });
    otros.get(nombre).productos.push(c);
  }
  return [...lista, ...otros.values()].filter((g) => g.productos.length);
}

const MARCAS_GUIAS = { edvanta: 'Edvanta', atenfarma: 'AtenFarmaClinic', fst: 'Feliz Sin Tiroides' };
export const gruposDeGuias = (productos) => Object.entries(MARCAS_GUIAS)
  .map(([marca, nombre]) => ({ id: `guias-${marca}`, nombre: `Guías de ${nombre}`, escuela: null, productos: productos.filter((p) => p.tipo === 'guia' && p.marca === marca) }))
  .filter((g) => g.productos.length);

export const categorias = (productos) => [...new Set(productos.map((p) => p.categoria).filter(Boolean))];
export const llano = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const buscar = (productos, texto) => {
  const palabras = llano(texto).split(/\s+/).filter(Boolean);
  return productos.filter((p) => palabras.every((w) => llano(`${p.nombre} ${p.categoria || ''}`).includes(w)));
};
export const recientes = (productos, n = 8) => productos.filter((p) => p.tipo === 'curso' && p.publicadoEl)
  .sort((a, b) => new Date(b.publicadoEl) - new Date(a.publicadoEl)).slice(0, n);

/** La foto de un producto; la de su escuela si todavía no tiene una propia. */
const escuelaDe = (p) => ESCUELAS.find((x) => x.slug === p.slug || cursoEnEscuela({ area: p.area, category: p.categoria }, x));
/** La misma foto en grande, para la imagen que se descarga. */
export const respaldoGrande = (p) => escuelaDe(p)?.imagen || '/img/inicio/mundo-profesionales.webp';
export function respaldoDe(p) {
  const e = escuelaDe(p);
  const archivo = e?.imagen.split('/').pop().replace('.webp', '');
  return archivo ? `/img/inicio/escuela-${archivo}.webp` : '/img/inicio/mundo-profesionales-480.webp';
}
/** src y srcset del tamaño de la tarjeta (unos 250 px): nunca el original de 1440. */
export function fotoDe(p) {
  if (p.tipo === 'escuela' || !p.portada) return { src: respaldoDe(p) };
  if (p.tipo === 'guia') return { src: portadaChica(p.portada) };
  const srcSet = srcsetDe(p.portada);
  return srcSet ? { src: copiaDe(p.portada, 480), srcSet } : { src: p.portada };
}

export const AVISO = 'Es un enlace de afiliado: recibo una comisión si compras.';

const tipoDeDestino = (d) => {
  const ruta = d.split(/[?#]/)[0];
  if (ruta.startsWith('/curso-de-') || ruta.startsWith('/curso/')) return 'curso';
  if (/^\/ebooks\/./.test(ruta)) return 'ebook';
  if (ruta.startsWith('/guia/')) return 'guia';
  return 'pagina';
};
const PRUEBA = {
  curso: 'La primera unidad es gratis: puedes ver cómo enseña antes de decidir.',
  ebook: 'En la página puedes leer el índice y unas páginas de muestra antes de comprar.',
  guia: 'En la página ves qué incluye y para quién es.',
  pagina: 'Encuentras cursos, ebooks y recursos de educación farmacéutica.',
};
const QUE = { curso: 'este curso', ebook: 'este ebook', guia: 'esta guía', pagina: 'esta página' };

/** El texto listo para cada red. Se puede editar antes de copiarlo. */
export function textoPara(enlace, canal = enlace.canal) {
  const tipo = ['curso', 'ebook', 'guia'].includes(enlace.tipo) ? enlace.tipo : tipoDeDestino(enlace.destino);
  // El nombre del enlace lo escribe la persona y puede ser privado: se usa el del producto.
  const nombre = enlace.producto && tipo !== 'pagina' ? enlace.producto : null;
  const que = nombre ? `«${nombre}»` : QUE[tipo];
  const { url } = enlace;
  switch (canal) {
    case 'instagram': case 'tiktok':
      return `${nombre || 'Edvanta, educación farmacéutica'}\n\n${PRUEBA[tipo]}\n\nEl enlace está en mi perfil.\n\n${AVISO}\n\n#QuímicaFarmacéutica #Farmacia #EducaciónFarmacéutica`;
    case 'linkedin':
      return `Comparto con mis colegas ${que}, de Edvanta.\n\n${PRUEBA[tipo]}\n\n${url}\n\n${AVISO}\n\n#QuímicaFarmacéutica #Farmacia`;
    case 'correo':
      return `Asunto: Te recomiendo ${nombre || QUE[tipo]}\n\nHola:\n\nTe comparto ${que}, de Edvanta. ${PRUEBA[tipo]}\n\nPuedes verlo aquí: ${url}\n\n${AVISO}`;
    case 'youtube':
      return `${nombre || 'Edvanta, educación farmacéutica'}: ${url}\n${PRUEBA[tipo]}\n${AVISO}`;
    case 'web':
      return `<a href="${url.replace(/&/g, '&amp;')}" rel="sponsored">${(nombre || 'Edvanta, educación farmacéutica').replace(/&/g, '&amp;').replace(/</g, '&lt;')}</a>\n<p>${AVISO}</p>`;
    default:
      return `Te recomiendo ${que}, de Edvanta. ${PRUEBA[tipo]}\n${url}\n${AVISO}`;
  }
}
