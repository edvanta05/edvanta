/**
 * Páginas con diseño propio cuyos textos se cambian desde Studio.
 *
 * Un solo registro para las secciones de Studio, la medición del catálogo
 * (scripts/medir-catalogo-studio.mjs) y el prerender. Solo están las páginas
 * que de verdad aplican los cambios con useFicha (src/lib/contenidoStudio.js).
 *
 *   objeto  el original del código (el mismo que usa la página, sin copiar)
 *   omitir  claves que no se ofrecen: el código las compara o las usa otro sistema
 *
 * Las importaciones son dinámicas y con extensión para que sirvan en Node.
 */
import { recortarDescripcion, tituloCorto } from '../../../api/lib/meta-seo.js';

const uno = (fn) => { let p; return () => (p ??= fn()); };

const GRUPOS = [
  {
    tipo: 'comunidad', categoria: 'Comunidades de pacientes',
    omitir: ['resumen', 'ruta', 'mensaje', 'keywords', 'articulos', 'grupoWhatsapp', 'whatsapp', 'entrar', 'entraAlGrupo', 'curso', 'guia', 'guiaPro', 'herramienta', 'grupo'],
    cargar: async () => {
      const [{ COMUNIDADES }, seo] = await Promise.all([import('../../data/comunidadesSalud.js'), import('../../lib/comunidades/seo.js')]);
      return COMUNIDADES.map((o) => ({ objeto: o, ruta: o.ruta, titulo: o.titulo || o.nombre, nombre: o.nombre, seoTitulo: seo.tituloSeoDeComunidad(o), descripcion: seo.descripcionDeComunidad(o) }));
    },
  },
  {
    tipo: 'herramienta', categoria: 'Herramientas', omitir: ['relatedMeta'],
    cargar: async () => (await import('../../data/edvanta/herramientas.js')).HERRAMIENTAS.map((o) => ({
      objeto: o, ruta: `/herramientas/${o.slug}`, titulo: o.nav, seoTitulo: o.seo?.title || `${o.nav} | Edvanta`, descripcion: o.seo?.description || o.tagline,
    })),
  },
  {
    // El precio de estas guías lo pone Hotmart y no está en el objeto.
    tipo: 'guia', categoria: 'Guías de venta', omitir: ['keywords', 'pago', 'venta', 'relacionadas'],
    cargar: async () => {
      const m = await import('../../data/guiasVenta.js');
      return m.GUIAS_VENTA.map((o) => {
        const meta = m.metaDeGuia(o);
        return { objeto: o, ruta: `/guia/${o.slug}`, titulo: o.titulo, seoTitulo: meta.titulo, descripcion: meta.descripcion };
      });
    },
  },
  {
    // El precio y el PDF del ebook los fija el servidor: aquí solo su presentación.
    tipo: 'guia', categoria: 'Ebooks', soloClaves: ['subtitulo', 'descripcion'],
    cargar: async () => {
      const [{ EBOOKS, COLECCIONES_EBOOKS }, { nombreDeEbook }] = await Promise.all([import('../../data/ebooks/catalogo.js'), import('../../lib/nombreDeEbook.js')]);
      return EBOOKS.filter((e) => ['aprobado', 'revisado'].includes(e.estado) && e.precio).map((o) => {
        const nombre = nombreDeEbook(o, COLECCIONES_EBOOKS.find((c) => c.slug === o.coleccion));
        return { objeto: o, ruta: `/ebooks/${o.slug}`, titulo: nombre, seoTitulo: `${nombre} | Ebook Edvanta`, descripcion: o.descripcion };
      });
    },
  },
  {
    tipo: 'caso_clinico', categoria: 'Casos clínicos', omitir: ['nivel', 'area', 'enlaces', 'palabrasClave', 'referencias', 'revisor', 'revisorUrl', 'reviewedAt', 'actualizado'],
    cargar: async () => {
      const [{ CASOS }, motor] = await Promise.all([import('../../data/casosClinicos/index.js'), import('../../lib/casosClinicos/motor.js')]);
      return CASOS.map((o) => ({ objeto: o, ruta: `/casos-clinicos/${o.slug}`, titulo: o.titulo, nombre: o.enfermedad, seoTitulo: motor.tituloDeCaso(o), descripcion: o.seo.descripcion, indexar: motor.robotsDeCaso(o).startsWith('index') }));
    },
  },
  {
    tipo: 'contigo', categoria: 'Enfermedades', omitir: ['shortDesc', 'guias', 'articulos', 'recursosGratis', 'autor', 'revisor', 'revisorUrl', 'reviewedAt', 'learningPath'],
    cargar: async () => {
      const [{ enfermedades }, { tituloDeEnfermedad }, { tieneRevisionClinica }] = await Promise.all([import('../../data/enfermedades.js'), import('../../lib/seo/titulos.js'), import('../../lib/seo/indexabilidad.js')]);
      return enfermedades.map((o) => ({ objeto: o, ruta: `/enfermedades/${o.slug}`, titulo: o.name, seoTitulo: tituloDeEnfermedad(o), descripcion: o.seo.description, indexar: tieneRevisionClinica(o) }));
    },
  },
  {
    tipo: 'contigo', categoria: 'Fichas de medicamentos', omitir: ['prospecto'],
    cargar: async () => {
      const [m, { conAmpliada }] = await Promise.all([import('../../data/medicamentos/fichas.js'), import('../../lib/medicamentos/fichaAmpliada.js')]);
      // Con texto ampliado, la página muestra ese y no los dos resúmenes cortos.
      return m.FICHAS.map((o) => ({ objeto: conAmpliada(o), corta: o, omitir: conAmpliada(o) === o ? [] : ['cuidados', 'efectos'], ruta: `/medicamentos/${o.slug}`, titulo: o.nombre, seoTitulo: `${o.nombre}: para qué sirve, cuidados y efectos | Edvanta`, descripcion: `${o.nombre}: ${o.para} Cuidados importantes, efectos secundarios y cuándo consultar. Información educativa.`, indexar: m.robotsDeFicha(o.slug).startsWith('index') }));
    },
  },
  {
    tipo: 'contigo', categoria: 'Biblioteca de salud',
    cargar: async () => {
      const m = await import('../../data/salud/biblioteca.js');
      return m.BIBLIOTECA_SALUD.map((o) => ({ objeto: o, ruta: `/salud/${o.slug}`, titulo: o.nombre, seoTitulo: `${o.nombre}: para qué sirve y precauciones | Edvanta`, descripcion: `${o.nombre}: ${o.para} Precauciones y evidencia disponible. Información educativa.`, indexar: m.robotsDeArticuloSalud(o.slug).startsWith('index') }));
    },
  },
  {
    tipo: 'contigo', categoria: 'Rutas de cuidado', omitir: ['herramientas'],
    cargar: async () => (await import('../../data/contigo/rutas.js')).AULAS_DE_CUIDADO.map((o) => ({
      objeto: o, ruta: `/mi-cuidado/ruta/${o.slug}`, titulo: o.nombre, seoTitulo: `${o.nombre} · Mi cuidado | Edvanta Contigo`, descripcion: o.promesa, indexar: false,
    })),
  },
  {
    tipo: 'contigo', categoria: 'Programas',
    cargar: async () => {
      const { ALTO_COSTO } = await import('../../data/edvanta/contigoAltoCosto.js');
      return [{ objeto: ALTO_COSTO, ruta: '/contigo/alto-costo', titulo: ALTO_COSTO.titulo, nombre: 'Contigo Alto Costo', seoTitulo: 'Contigo Alto Costo: acompañamiento para pacientes | Edvanta', descripcion: 'Programa gratuito de Edvanta para pacientes y cuidadores con artritis reumatoide, cáncer, enfermedad renal, hemofilia, hepatitis C, VIH o enfermedades huérfanas.', indexar: false }];
    },
  },
  {
    tipo: 'institucion', categoria: 'Paquetes', omitir: ['areasRelacionadas', 'escuelas'],
    cargar: async () => {
      const [{ PAQUETES, paqueteTo }, { metaDePaquete }] = await Promise.all([import('../../data/edvanta/servicios.js'), import('../../lib/seo/titulos.js')]);
      return PAQUETES.map((o) => ({ objeto: o, ruta: paqueteTo(o.slug), titulo: o.nombre, seoTitulo: metaDePaquete(o).titulo, descripcion: metaDePaquete(o).descripcion }));
    },
  },
  {
    tipo: 'institucion', categoria: 'Áreas de capacitación', omitir: ['relacionados'],
    cargar: async () => {
      const [{ AREAS_CAPACITACION }, { metaDeArea }] = await Promise.all([import('../../data/edvanta/capacitacion.js'), import('../../lib/seo/titulos.js')]);
      return AREAS_CAPACITACION.map((o) => ({ objeto: o, ruta: `/empresas/${o.slug}`, titulo: o.nombre, seoTitulo: metaDeArea(o).titulo, descripcion: metaDeArea(o).descripcion }));
    },
  },
  {
    tipo: 'institucion', categoria: 'Visita médica', omitir: ['ancla', 'h1'],
    cargar: async () => {
      const [{ VISITA_MEDICA }, { META_VISITA_MEDICA }] = await Promise.all([import('../../data/edvanta/visitaMedica.js'), import('../../lib/seo/titulos.js')]);
      return [{ objeto: VISITA_MEDICA, ruta: '/instituciones/visitadores-medicos', titulo: 'Aula empresarial para visita médica', seoTitulo: META_VISITA_MEDICA.titulo, descripcion: META_VISITA_MEDICA.descripcion }];
    },
  },
  {
    tipo: 'escuela', categoria: 'Escuelas', omitir: ['menu', 'catalogo', 'programas'],
    // Marketing tiene su propia página y va en su sección.
    cargar: async () => (await import('../../data/edvanta/escuelas.js')).ESCUELAS.filter((o) => o.slug !== 'marketing-y-comunicacion-farmaceutica').map((o) => ({
      // Con un solo recorrido, la página no muestra su título.
      objeto: o, omitir: o.recorridos.length > 1 ? [] : ['recorridos.titulo'], ruta: `/escuelas/${o.slug}`, titulo: o.nombre, seoTitulo: `${o.nombre} | Edvanta`, descripcion: o.resumen,
    })),
  },
  {
    tipo: 'marketing', categoria: 'Servicios', omitir: ['resumen', 'paqueteRelacionado'],
    cargar: async () => (await import('../../data/edvanta/marketing.js')).SERVICIOS_MARKETING.map((o) => ({
      objeto: o, ruta: `/empresas/marketing/${o.slug}`, titulo: o.nombre, seoTitulo: `${o.nombre} para empresas | Edvanta`, descripcion: o.necesidad,
    })),
  },
  {
    // Los programas abiertos son cursos: su página es la del curso.
    tipo: 'marketing', categoria: 'Programas propuestos', omitir: ['area', 'linea'],
    cargar: async () => {
      const m = await import('../../data/edvanta/marketing.js');
      return m.PROGRAMAS_MARKETING.filter((p) => !p.abierto).map((o) => ({ objeto: o, ruta: `/escuelas/${m.ESCUELA_MARKETING.slug}/programas/${o.slug}`, titulo: o.nombre, seoTitulo: `${o.nombre} | Programa en desarrollo | Edvanta`, descripcion: `${o.resultado} Programa propuesto de la Escuela de Marketing y Comunicación Farmacéutica.`, indexar: false }));
    },
  },
  {
    tipo: 'marketing', categoria: 'Escuela', soloClaves: ['nombre', 'corto', 'lead', 'imagenAlt'],
    cargar: async () => {
      const { ESCUELA_MARKETING: o } = await import('../../data/edvanta/marketing.js');
      return [{ objeto: o, ruta: `/escuelas/${o.slug}`, titulo: o.nombre, seoTitulo: `${o.nombre} | Edvanta`, descripcion: o.lead }];
    },
  },
  {
    tipo: 'landing', categoria: 'Políticas editoriales', omitir: ['title', 'description', 'enlaces'],
    cargar: async () => (await import('../../data/edvanta/eeat.js')).PAGINAS_EEAT.map((o) => ({ objeto: o, ruta: `/${o.slug}`, titulo: o.h1, seoTitulo: o.title, descripcion: o.description })),
  },
];

const esClave = (v) => typeof v === 'string' && (/^[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(v) || /^\/img\//.test(v));
/**
 * Lo que se lleva a Studio: sin las claves omitidas ni las que solo guardan
 * un identificador o una imagen. Se quitan claves de objetos, nunca elementos de listas,
 * para que cada ruta siga apuntando al mismo lugar del original.
 */
export function textosDe(objeto, { omitir = [], soloClaves = null } = {}) {
  const fuera = new Set(omitir);
  const ver = (v, camino = '') => {
    if (Array.isArray(v)) return v.map((x) => ver(x, camino));
    if (!v || typeof v !== 'object') return v;
    return Object.fromEntries(Object.entries(v).filter(([k, x]) => !fuera.has(k) && !fuera.has(camino + k) && k !== 'slug' && k !== 'seo' && !esClave(x) && typeof x !== 'function').map(([k, x]) => [k, ver(x, `${camino}${k}.`)]));
  };
  const base = JSON.parse(JSON.stringify(objeto));
  return ver(soloClaves ? Object.fromEntries(soloClaves.filter((k) => k in base).map((k) => [k, base[k]])) : base);
}

/** Las rutas de aprendizaje viven en la base de datos del sitio, no en el código. */
async function rutasDeAprendizaje(pedir) {
  const [{ metaDeRuta }, r] = await Promise.all([import('../../../api/lib/meta-seo.js'), pedir('/api/learning-paths')]);
  return (r?.data || []).map((p) => ({
    slug: p.slug, ruta: `/rutas/${p.slug}`, titulo: p.name, seoTitulo: metaDeRuta(p).titulo, descripcion: metaDeRuta(p).descripcion, categoria: p.career?.name || 'Rutas de aprendizaje',
    cargarObjeto: async () => (await pedir(`/api/learning-paths/${encodeURIComponent(p.slug)}`))?.data,
  }));
}
/** Los textos de una ruta que su página aplica con useFicha. */
export const textosDeRuta = (p) => ({
  name: p.name, summary: p.summary, audience: p.audience, outcomes: p.outcomes || [],
  steps: (p.steps || []).map((s) => ({ title: s.title, description: s.description })),
});

/** El título y la descripción, ajustados como los deja updatePageSeo. */
const ajustada = (x) => ({ ...x, seoTitulo: tituloCorto(x.seoTitulo), descripcion: recortarDescripcion(x.descripcion) });
const entrada = (g, x) => ({
  slug: x.ruta.slice(1), ruta: x.ruta, titulo: x.titulo, nombre: x.nombre || x.titulo, categoria: g.categoria, seoTitulo: x.seoTitulo, descripcion: x.descripcion, indexar: x.indexar !== false, tipo: g.tipo, formato: 'ficha',
  objeto: x.objeto, corta: x.corta,
  cargar: async () => ({ tipo: g.tipo, formato: 'ficha', slug: x.ruta.slice(1), ruta: x.ruta, titulo: x.titulo, categoria: g.categoria, audiencia: ['comunidad', 'contigo'].includes(g.tipo) ? 'paciente' : 'general', seo: { titulo: x.seoTitulo, descripcion: x.descripcion, indexar: true }, datos: textosDe(x.objeto, { ...g, omitir: [...(g.omitir || []), ...(x.omitir || [])] }) }),
});

const deCodigo = new Map();
/** Las fichas de un tipo. `pedir(ruta)` lee la API pública (solo para las rutas de aprendizaje). */
export async function fichasDe(tipo, { pedir = null } = {}) {
  if (tipo === 'ruta') {
    if (!pedir) return [];
    const g = { tipo: 'ruta' };
    return (await rutasDeAprendizaje(pedir)).map((x) => ({
      ...entrada({ ...g, categoria: x.categoria }, x), objeto: undefined,
      cargar: async () => {
        const p = await x.cargarObjeto();
        if (!p) throw new Error('El sitio no entregó esta ruta. Inténtalo de nuevo en un momento.');
        return { tipo, formato: 'ficha', slug: x.ruta.slice(1), ruta: x.ruta, titulo: x.titulo, categoria: x.categoria, audiencia: 'general', seo: { titulo: x.seoTitulo, descripcion: x.descripcion, indexar: true }, datos: textosDeRuta(p) };
      },
    }));
  }
  if (!deCodigo.has(tipo)) deCodigo.set(tipo, uno(async () => (await Promise.all(GRUPOS.filter((g) => g.tipo === tipo).map(async (g) => (await g.cargar()).map((x) => entrada(g, ajustada(x)))))).flat()));
  return deCodigo.get(tipo)();
}
export const TIPOS_CON_FICHAS = [...new Set([...GRUPOS.map((g) => g.tipo), 'ruta'])];
