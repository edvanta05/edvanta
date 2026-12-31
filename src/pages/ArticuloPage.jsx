/**
 * ============================================================
 *  ArticuloPage.jsx — /articulos/:slug
 *
 *  Una sola página de lectura para todos los artículos, con el sistema
 *  de diseño de Edvanta. Lo que hace que alguien lea hasta el final y
 *  siga con otro:
 *
 *   · Barra de progreso de lectura.
 *   · Índice lateral que marca la sección en la que vas.
 *   · Cajas de «En resumen», tablas y avisos con estilo propio.
 *   · Al terminar: relacionados del mismo tema, la siguiente acción según
 *     el público (pacientes o profesionales) y compartir por WhatsApp.
 *
 *  El texto sale de los .md y se limpia con lib/articulos/markdown.js,
 *  el mismo código que usa el script de páginas estáticas para Google.
 * ============================================================
 */

import { Children, Suspense, isValidElement, lazy, useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import BotonesDeCompra from '../components/curso/BotonesDeCompra';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { CalendarDays, Check, ChevronDown, Clock, Link2, ListOrdered, MessageCircle, ShieldCheck } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import { TEXTO_CASOS, TITULO_CASOS, casosDeArticulo } from '../lib/casosClinicos/enlacesInversos.js';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Boton, Migas } from '../components/edvanta/instituciones';
import { ListaArticulos } from '../components/edvanta/biblioteca';
import StudyTools from '../components/articulos/HerramientasDeEstudio';
import ArticleComments from '../components/articulos/ComentariosDeArticulo';
import HerramientaArticulo from '../components/articulos/HerramientaArticulo';
import BloqueComunidad from '../components/comunidad/BloqueComunidad';
import GuiaRecomendada from '../components/curso/GuiaRecomendada';
import { guiaParaArticulo } from '../data/guiaParaArticulo';
import AffiliateCourseButton from '../components/AffiliateCourseButton';
import { articulos, getArticulo } from '../data/articulos';
import { crearSeries, crearVecinos } from '../lib/articulosRelacionados';
import { comunidadDeArticulo, herramientaDeArticulo } from '../data/comunidadesSalud';
import { examenDeArticulo } from '../data/examenes';
import { trackEvent } from '../utils/analytics';
import { getFeaturedCourse } from '../data/featuredCourses';
import {
  TEXTO_CLASES_DEL_ARTICULO, TITULO_CLASES_DEL_ARTICULO, clasesDelArticulo, urlsAbsolutas,
} from '../../api/lib/enlaces-de-salud.js';
import {
  limpiarMarkdown, minutosDeLectura, preguntasFrecuentes, relDeEnlaceExterno, secciones, slugify,
} from '../lib/articulos/markdown';
import { contarReferencias, rehypeCitasVancouver } from '../lib/articulos/citasVancouver';
import { registrarLectura } from '../lib/articulos/lecturas';
import { entidadAutor, entidadRevisor, esAutoraKarla } from '../lib/seo/autoria';
import { citasDeArticulo, hoyEnColombia } from '../lib/seo/citas';
import { URGENCIA_CORTA } from '../lib/salud/normasPacientes';
import { esContenidoDeSalud, robotsDeArticulo, tieneRevisionClinica } from '../lib/seo/indexabilidad';
import { updatePageSeo } from '../utils/seo';
import { descripcionDeArticulo, tituloDeArticulo } from '../lib/seo/titulos';
import { rutaDeCategoria, rutaDeCurso } from '../lib/slug';
import { urlDeMedio, useDireccionMovida, usePublicado } from '../lib/contenidoStudio';
import { SIZES_DE_ARTICULO, srcsetDe } from '../data/imagenesResponsivas';
import { articuloPublicado, faqDeDocumento, indiceDeDocumento, robotsDePublicado } from '../lib/studio/mezcla.js';
import Relacionado from '../components/studio/Relacionado';

// Solo se descarga cuando el artículo se publicó desde Edvanta Studio.
const DocumentoStudio = lazy(() => import('../components/studio/DocumentoStudio'));

const MARCA = {
  fst: { to: '/feliz-sin-tiroides', name: 'Feliz Sin Tiroides' },
  atenfarma: { to: '/atenfarmaclinic', name: 'AtenFarmaClinic' },
  contigo: { to: '/contigo', name: 'Edvanta Contigo' },
  biblioteca: { to: '/articulos', name: 'Edvanta' },
  edvanta: { to: '/articulos', name: 'Edvanta' },
};

const SALUD = ['fst', 'contigo', 'atenfarma'];
// Marcas escritas para pacientes y cuidadores (AtenFarma es para profesionales).
// El vademécum declara «Profesionales de la salud»: así se distinguen el
// artículo «para qué sirve» y la monografía del mismo medicamento.
const PARA_PACIENTES = ['fst', 'contigo'];
const AUDIENCIA_PACIENTES = { '@type': 'MedicalAudience', audienceType: 'Pacientes y cuidadores' };

// «Sigue leyendo»: vecinos en anillo dentro de la categoría (mismo cálculo
// que el HTML estático de scripts/prerenderizar-articulos.mjs).
const vecinosDeArticulo = crearVecinos(articulos);
// La serie del artículo y su página pilar (mismo cálculo que el HTML estático).
const serieDeArticulo = crearSeries(articulos);

const SIN_IDS = [];
const absoluta = (u) => (/^https?:/.test(u) ? u : `https://edvanta.co${u}`);

const fechaLarga = (iso) => {
  try {
    return new Date(`${iso}T12:00:00`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch { return iso; }
};

/** Texto plano de los hijos de un nodo de React (para dar id a los títulos). */
function textoDe(children) {
  return Children.toArray(children).map((c) => {
    if (typeof c === 'string' || typeof c === 'number') return String(c);
    if (isValidElement(c)) return textoDe(c.props.children);
    return '';
  }).join('');
}

/**
 * Parte el cuerpo en dos antes de una sección (H2), para insertar la
 * herramienta interactiva en medio de la lectura. Si el título no está
 * en ese artículo, devuelve todo el cuerpo en la primera parte.
 */
function partirAntesDe(md, titulo) {
  if (!md || !titulo) return [md, ''];
  const lineas = md.split('\n');
  const objetivo = slugify(titulo);
  const i = lineas.findIndex((l) => /^##\s/.test(l) && slugify(l.replace(/^##\s+/, '')) === objetivo);
  if (i < 0) return [md, ''];
  return [lineas.slice(0, i).join('\n'), lineas.slice(i).join('\n')];
}

/** Lo mismo con un documento de Studio: sus bloques antes y después de la sección. */
function partirDocumento(doc, titulo) {
  if (!doc || !titulo) return [doc, null];
  const i = doc.bloques.findIndex((b) => b.tipo === 'encabezado' && b.datos.nivel === '2' && slugify(b.datos.texto.replace(/<[^>]+>/g, '')) === slugify(titulo));
  return i < 0 ? [doc, null] : [{ bloques: doc.bloques.slice(0, i) }, { bloques: doc.bloques.slice(i) }];
}

function Renglones() {
  return (
    <div className="space-y-3" role="status" aria-label="Cargando artículo">
      {[90, 100, 84, 96, 70].map((w) => <div key={w} className="h-4 animate-pulse rounded bg-edvanta-bg" style={{ width: `${w}%` }} />)}
    </div>
  );
}

// El id sale solo del texto del título: sin contadores, para que no
// cambie entre un dibujado y otro y coincida con el del índice.
// Los espacios de imagen del artículo (art.imagenes) se muestran después
// del título indicado, solo cuando ya tienen foto (src).
function crearComponentes(imagenes = []) {
  const despuesDe = new Map(
    imagenes.filter((i) => i.src && i.despuesDe).map((i) => [slugify(i.despuesDe), i]),
  );
  return {
    h2: ({ children }) => {
      const id = slugify(textoDe(children));
      const img = despuesDe.get(id);
      return (
        <>
          <h2 id={id}>{children}</h2>
          {img && (
            <figure className="my-6">
              <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="w-full rounded-[20px] object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            </figure>
          )}
        </>
      );
    },
    h3: ({ children }) => <h3 id={slugify(textoDe(children))}>{children}</h3>,
    table: ({ children }) => <div className="ed-table"><table>{children}</table></div>,
    // Las imágenes del cuerpo esperan a que se acerque la lectura: no le
    // quitan ancho de banda a la imagen principal (LCP, Search Console 11-dic).
    img: ({ src, alt }) => <img src={src} alt={alt || ''} loading="lazy" decoding="async" />,
    a: ({ href = '', children, ...props }) => (href.startsWith('/')
      ? <Link to={href}>{children}</Link>
      // «#ref-3» (una cita) y las demás anclas se quedan en la misma página.
      : <a href={href} {...(href.startsWith('#') ? {} : { target: '_blank', rel: relDeEnlaceExterno(href) })} aria-label={props['aria-label']}>{children}</a>),
  };
}

function useProgresoDeLectura() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const medir = () => {
      raf = 0;
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setP(max > 0 ? Math.min(1, el.scrollTop / max) : 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(medir); };
    window.addEventListener('scroll', onScroll, { passive: true });
    medir();
    return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return p;
}

/**
 * La sección en la que vas: la última cuyo título ya pasó bajo el
 * encabezado fijo. Se calcula con la posición, así funciona también al
 * saltar desde el índice.
 */
function useSeccionActiva(ids) {
  const [activa, setActiva] = useState(null);
  useEffect(() => {
    if (!ids.length) return undefined;
    let raf = 0;
    const medir = () => {
      raf = 0;
      let actual = null;
      for (const i of ids) {
        const el = document.getElementById(i);
        if (el && el.getBoundingClientRect().top < 170) actual = i;
      }
      setActiva(actual);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(medir); };
    window.addEventListener('scroll', onScroll, { passive: true });
    const t = setTimeout(medir, 80);
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [ids]);
  return activa;
}

function Indice({ items, activa }) {
  return (
    <ol className="bp-indice">
      {items.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`} aria-current={activa === s.id ? 'location' : undefined}>{s.texto}</a>
        </li>
      ))}
    </ol>
  );
}

function Compartir({ titulo, url }) {
  const [copiado, setCopiado] = useState(false);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch { /* el navegador no dejó copiar */ }
  };
  return (
    <div className="flex flex-wrap gap-2.5">
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${titulo} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bp-bot"
      >
        <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
        Compartir
      </a>
      <button
        type="button"
        onClick={copiar}
        className="bp-bot"
      >
        {copiado ? <Check className="h-4 w-4 text-edvanta-teal" aria-hidden="true" /> : <Link2 className="h-4 w-4 text-edvanta-violet" aria-hidden="true" />}
        {copiado ? 'Enlace copiado' : 'Copiar enlace'}
      </button>
    </div>
  );
}

/** «Cómo citar este artículo»: Vancouver y APA 7 listas para copiar, con la fecha de consulta de hoy. */
function CitarArticulo({ art }) {
  const citas = useMemo(() => citasDeArticulo(art, { citado: hoyEnColombia() }), [art]);
  const [copiada, setCopiada] = useState('');
  const copiar = async (estilo) => {
    try {
      await navigator.clipboard.writeText(citas[estilo]);
      setCopiada(estilo);
      setTimeout(() => setCopiada(''), 2500);
    } catch { /* el navegador no dejó copiar; la cita sigue visible para seleccionarla */ }
  };
  const estilos = [
    ['vancouver', 'Vancouver', 'Ciencias de la salud'],
    ['apa', 'APA 7', 'Otras disciplinas'],
  ];
  return (
    <details className="bp-abre">
      <summary>Cómo citar este artículo<ChevronDown aria-hidden="true" /></summary>
      <div className="space-y-6">
        {estilos.map(([clave, nombre, uso]) => (
          <div key={clave}>
            <p className="font-bold text-edvanta-deep">{nombre} <span className="font-normal text-edvanta-muted">· {uso}</span></p>
            <p className="mt-1 select-all break-words text-[15px] leading-7 text-edvanta-muted">{citas[clave]}</p>
            <button type="button" onClick={() => copiar(clave)} className="bp-bot mt-3">
              {copiada === clave ? <Check className="h-4 w-4 text-edvanta-teal" aria-hidden="true" /> : <Link2 className="h-4 w-4 text-edvanta-blue" aria-hidden="true" />}
              {copiada === clave ? 'Cita copiada' : `Copiar cita ${nombre}`}
            </button>
          </div>
        ))}
        <p className="text-[15px] leading-6 text-edvanta-muted">
          Si citas este artículo en un trabajo, una tesis o una página web, enlázalo con su dirección: así tus lectores llegan a la versión actualizada.
        </p>
      </div>
    </details>
  );
}

const RECETA_FST = /(receta|batido|caldo|semillas|aloe|magnesio|adapt[oó]genos|aceites|vinagre|desayuno|almuerzo|cena|snack|men[uú]|sopa|ensalada|prote[ií]na|postre|batch)/i;

function pasoPaciente(art) {
  if (art.marca === 'fst') {
    const receta = RECETA_FST.test(art.title);
    return receta
      ? {
        title: 'Come bien sin perder de vista tu tratamiento',
        desc: 'Recetas y guías para organizar comidas compatibles con tu medicación tiroidea.',
        primary: { to: '/recetas', label: 'Buscar recetas' },
        secondary: { to: '/fst-app', label: 'Abrir la app FST' },
      }
      : {
        title: 'Entiende tu tiroides y tu tratamiento',
        desc: 'Información clara sobre levotiroxina, controles y vida con una condición tiroidea.',
        primary: { to: '/contigo/tiroides', label: 'Explorar salud tiroidea' },
        secondary: { to: '/recurso/levotiroxina', label: 'Guía gratuita de levotiroxina' },
      };
  }
  if (art.category === 'Nutrición y recetas' || art.category === 'Bajar de peso') {
    return {
      title: 'Lleva lo que aprendiste a tu mesa',
      desc: 'Recetas, menús y herramientas para organizar una alimentación más clara y sostenible.',
      primary: { to: '/recetas', label: 'Explorar recetas' },
      secondary: { to: '/fst-app', label: 'Conocer la app FST' },
    };
  }
  if (['Medicamentos', 'Enfermedades y síntomas', 'Plantas medicinales', 'Homeopatía'].includes(art.category)) {
    return {
      title: 'Comprende tu salud. Participa en tu cuidado.',
      desc: 'Guías en lenguaje claro para leer en casa y llevar a tu próxima consulta.',
      primary: { to: '/contigo', label: 'Ir a Edvanta Contigo' },
      secondary: { to: '/fst-app', label: 'Conocer la app FST' },
    };
  }
  return {
    title: 'Comprende tu salud. Participa en tu cuidado.',
    desc: 'Guías en lenguaje claro para leer en casa y llevar a tu próxima consulta.',
    primary: { to: '/contigo', label: 'Ir a Edvanta Contigo' },
    secondary: { to: '/fst-app', label: 'Conocer la app FST' },
  };
}

const PASO_PRO = {
  'Atención Farmacéutica': {
    title: 'Formación para la práctica clínica',
    desc: 'Cursos y rutas para fortalecer la entrevista, la valoración y el seguimiento farmacoterapéutico.',
    primary: { to: '/escuelas/salud-y-farmacia-clinica', label: 'Explorar la escuela' },
    secondary: { to: '/curso-de-operacion-segura-del-servicio-farmaceutico', label: 'Ver curso en vivo' },
  },
  Farmacoterapia: {
    title: 'Formación para la práctica clínica',
    desc: 'Cursos y rutas para fortalecer la entrevista, la valoración y el seguimiento farmacoterapéutico.',
    primary: { to: '/escuelas/salud-y-farmacia-clinica', label: 'Explorar la escuela' },
    secondary: { to: '/curso-de-operacion-segura-del-servicio-farmaceutico', label: 'Ver curso en vivo' },
  },
  'Calidad farmacéutica': {
    title: 'Formación para calidad, producción y BPM',
    desc: 'Cursos y rutas para sostener sistemas de calidad, validaciones y operaciones farmacéuticas.',
    primary: { to: '/escuelas/calidad-y-produccion-farmaceutica', label: 'Explorar la escuela' },
    secondary: { to: '/instituciones', label: 'Formación para instituciones' },
  },
  'Gestión de Calidad': {
    title: 'Formación para calidad y mejora continua',
    desc: 'Cursos y rutas para sostener sistemas de calidad, auditorías y mejora de procesos.',
    primary: { to: '/escuelas/calidad-y-produccion-farmaceutica', label: 'Explorar la escuela' },
    secondary: { to: '/instituciones', label: 'Formación para instituciones' },
  },
  'Gestión de calidad': {
    title: 'Formación para calidad y mejora continua',
    desc: 'Cursos y rutas para sostener sistemas de calidad, auditorías y mejora de procesos.',
    primary: { to: '/escuelas/calidad-y-produccion-farmaceutica', label: 'Explorar la escuela' },
    secondary: { to: '/instituciones', label: 'Formación para instituciones' },
  },
  Auditoría: {
    title: 'Formación para auditar y mejorar procesos',
    desc: 'Cursos y rutas para preparar auditorías, leer hallazgos y sostener acciones de mejora.',
    primary: { to: '/escuelas/calidad-y-produccion-farmaceutica', label: 'Explorar la escuela' },
    secondary: { to: '/instituciones', label: 'Formación para instituciones' },
  },
  Lean: {
    title: 'Formación para mejorar procesos',
    desc: 'Cursos y rutas sobre Lean, Six Sigma y mejora continua aplicada a operaciones farmacéuticas.',
    primary: { to: '/escuelas/calidad-y-produccion-farmaceutica', label: 'Explorar la escuela' },
    secondary: { to: '/cursos', label: 'Ver cursos' },
  },
  'Lean Six Sigma': {
    title: 'Formación para mejorar procesos',
    desc: 'Cursos y rutas sobre Lean, Six Sigma y mejora continua aplicada a operaciones farmacéuticas.',
    primary: { to: '/escuelas/calidad-y-produccion-farmaceutica', label: 'Explorar la escuela' },
    secondary: { to: '/cursos', label: 'Ver cursos' },
  },
  'Asuntos regulatorios': {
    title: 'Formación regulatoria aplicada',
    desc: 'Cursos y rutas para gestionar registros, expedientes y cambios regulatorios con criterio.',
    primary: { to: '/escuelas/asuntos-regulatorios', label: 'Explorar la escuela' },
    secondary: { to: '/instituciones', label: 'Formación para instituciones' },
  },
  'Noticias farmacéuticas': {
    title: 'Formación regulatoria aplicada',
    desc: 'Cursos y rutas para entender el entorno normativo y su impacto en la operación.',
    primary: { to: '/escuelas/asuntos-regulatorios', label: 'Explorar la escuela' },
    secondary: { to: '/instituciones', label: 'Formación para instituciones' },
  },
  'Farmacia y profesión': {
    title: 'Formación para el servicio farmacéutico',
    desc: 'Cursos y rutas para ordenar la operación, la dispensación y la atención en farmacia.',
    primary: { to: '/curso-de-operacion-segura-del-servicio-farmaceutico', label: 'Ver curso en vivo' },
    secondary: { to: '/escuelas/salud-y-farmacia-clinica', label: 'Explorar la escuela' },
  },
  Profesiones: {
    title: 'Herramientas para avanzar en tu perfil',
    desc: 'Ofertas, hoja de vida, rutas y recursos para conectar tu formación con oportunidades reales.',
    primary: { to: '/empleo', label: 'Ir al centro de empleo' },
    secondary: { to: '/herramientas', label: 'Ver herramientas' },
  },
  'Técnicas de estudio': {
    title: 'Herramientas para aprender con método',
    desc: 'Recursos y técnicas para organizar el estudio y sostener el aprendizaje en el tiempo.',
    primary: { to: '/herramientas', label: 'Ver herramientas' },
    secondary: { to: '/cursos', label: 'Explorar cursos' },
  },
  'Power BI': {
    title: 'Aprende a convertir datos en decisiones',
    desc: 'Ruta y cursos para modelar datos, construir tableros y comunicar resultados con claridad.',
    primary: { to: '/rutas/datos-indicadores', label: 'Ver la ruta' },
    secondary: { to: '/cursos', label: 'Explorar cursos' },
  },
  Emprendimiento: {
    title: 'Convierte tu formación en un proyecto',
    desc: 'Ideas, casos y recursos para explorar modelos de negocio en el sector farmacéutico.',
    primary: { to: '/emprendimiento-farmaceutico', label: 'Ver emprendimientos' },
    secondary: { to: '/herramientas', label: 'Explorar herramientas' },
  },
};

const PASO_PRO_DEFAULT = {
  title: 'Sigue formándote en el tema que te importa',
  desc: 'Cursos, rutas y recursos para profundizar con criterio profesional.',
  primary: { to: '/escuelas', label: 'Explorar las escuelas' },
  secondary: { to: '/cursos', label: 'Ver cursos' },
};

/** La siguiente acción depende de a quién le habla el artículo. */
function SiguientePaso({ art }) {
  const pacientes = art.publico === 'pacientes' || art.marca === 'fst' || art.marca === 'contigo';
  const paso = pacientes ? pasoPaciente(art) : (PASO_PRO[art.category] || PASO_PRO_DEFAULT);
  return (
    <section className="pg bp bp-cuadro bp-cuadro--teal">
      <h2>{paso.title}</h2>
      <p>{paso.desc}</p>
      <div className="act">
        <Boton to={paso.primary.to}>{paso.primary.label}</Boton>
        <Boton to={paso.secondary.to} tono="s">{paso.secondary.label}</Boton>
      </div>
    </section>
  );
}

export default function ArticuloPage() {
  const { slug } = useParams();
  const original = getArticulo(slug);
  // Lo publicado en Edvanta Studio manda sobre el .md; si no hay nada, la página es la de siempre.
  const { contenido, listo } = usePublicado('articulo', slug);
  const art = useMemo(() => (contenido?.doc ? articuloPublicado(original, contenido, urlDeMedio) : original), [original, contenido]);
  const doc = art?.studio?.doc || null;
  const movida = useDireccionMovida(!art && listo ? `/articulos/${slug}` : null);
  const [texto, setTexto] = useState('');
  const [estado, setEstado] = useState('cargando');
  const progreso = useProgresoDeLectura();

  useEffect(() => {
    if (!original || doc) return undefined;
    let vivo = true;
    setEstado('cargando');
    fetch(original.mdPath)
      .then((r) => (r.ok ? r.text() : Promise.reject()))
      .then((t) => { if (vivo) { setTexto(t); setEstado('ok'); } })
      .catch(() => { if (vivo) setEstado('error'); });
    return () => { vivo = false; };
  }, [original, doc]);
  useEffect(() => { if (original) registrarLectura(original.slug); }, [original]);

  const comunidad = useMemo(() => (art ? comunidadDeArticulo(art.slug) : null), [art]);
  const examen = useMemo(() => (art ? examenDeArticulo(art.slug) : null), [art]);
  const herramienta = useMemo(() => (art ? herramientaDeArticulo(art.slug) : null), [art]);
  const cuerpo = useMemo(() => limpiarMarkdown(texto), [texto]);
  const [cuerpoAntes, cuerpoDespues] = useMemo(
    () => partirAntesDe(cuerpo, herramienta?.antesDe),
    [cuerpo, herramienta],
  );
  const [docAntes, docDespues] = useMemo(() => partirDocumento(doc, herramienta?.antesDe), [doc, herramienta]);
  const indice = useMemo(() => {
    const propios = doc ? indiceDeDocumento(doc) : texto ? secciones(texto) : [];
    return herramienta ? [...propios, { texto: herramienta.titulo, id: 'herramienta' }] : propios;
  }, [texto, doc, herramienta]);
  const ids = useMemo(() => indice.map((s) => s.id), [indice]);
  const activa = useSeccionActiva(doc || estado === 'ok' ? ids : SIN_IDS);
  const componentes = useMemo(() => crearComponentes(art?.imagenes), [cuerpo, art]);
  // Se cuentan sobre el cuerpo completo: las referencias quedan en la segunda parte.
  const complementos = useMemo(() => [[rehypeCitasVancouver, { total: contarReferencias(cuerpo) }]], [cuerpo]);
  const minutos = texto && !doc ? `${minutosDeLectura(texto)} min` : art?.readingTime;

  const relacionados = useMemo(() => {
    if (!art) return [];
    // Vecinos en anillo dentro de la categoría (src/lib/articulosRelacionados.js).
    const mismos = vecinosDeArticulo(art, 3);
    const otros = mismos.length >= 3 ? [] : articulos.filter((a) => a.slug !== art.slug && a.category !== art.category && a.marca === art.marca);
    return [...mismos, ...otros].slice(0, 3);
  }, [art]);
  const serie = useMemo(() => (art ? serieDeArticulo(art) : null), [art]);

  useEffect(() => {
    if (!art) return;
    const canonical = `https://edvanta.co/articulos/${art.slug}`;
    const imagen = absoluta(art.imagenSocial || art.image || '/img/og-edvanta.png');
    const imagenJsonLd = { '@type': 'ImageObject', url: imagen, caption: art.imageAlt || art.title };
    const autor = art.autor || (art.marca === 'fst' ? 'Karla Hernández' : 'Equipo editorial de Edvanta');
    const faq = doc ? faqDeDocumento(doc) : texto ? preguntasFrecuentes(texto) : [];
    const clasesPro = clasesDelArticulo(art.slug);
    const relatedLink = urlsAbsolutas([...clasesPro.clases, ...clasesPro.cursos]);
    const grafo = [
      {
        '@type': SALUD.includes(art.marca) ? 'MedicalWebPage' : 'Article',
        headline: art.title,
        name: art.title,
        description: art.description,
        image: imagenJsonLd,
        articleSection: art.category,
        inLanguage: 'es-CO',
        author: entidadAutor(art),
        ...(entidadRevisor(art) ? { reviewedBy: entidadRevisor(art) } : {}),
        ...(PARA_PACIENTES.includes(art.marca) ? { audience: AUDIENCIA_PACIENTES } : {}),
        ...(tieneRevisionClinica(art) && SALUD.includes(art.marca) ? { lastReviewed: art.reviewedAt || art.reviewed_at || art.fechaRevision } : {}),
        datePublished: art.date,
        dateModified: art.updated || art.date,
        publisher: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co', logo: { '@type': 'ImageObject', url: 'https://edvanta.co/img/logo-edvanta.png' } },
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
        ...(relatedLink.length ? { relatedLink } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://edvanta.co/' },
          { '@type': 'ListItem', position: 2, name: 'Artículos', item: 'https://edvanta.co/articulos' },
          { '@type': 'ListItem', position: 3, name: art.title, item: canonical },
        ],
      },
    ];
    if (faq.length) {
      grafo.push({
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      });
    }
    updatePageSeo({
      title: tituloDeArticulo(art),
      description: descripcionDeArticulo(art),
      canonical: art.canonica ? absoluta(art.canonica) : canonical,
      image: imagen,
      imageAlt: art.imageAlt || art.title,
      keywords: art.keywords,
      type: 'article',
      robots: doc ? robotsDePublicado(art) : robotsDeArticulo(art),
      jsonLdId: 'articulo',
      jsonLd: { '@context': 'https://schema.org', '@graph': grafo },
    });
  }, [art, texto, doc]);

  if (movida) return <Navigate to={movida} replace />;
  // Puede ser un artículo recién publicado: se espera la respuesta (tres segundos como máximo).
  if (!art && movida === undefined) {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader />
        <main className="mx-auto w-full max-w-[46rem] px-5 py-16"><Renglones /></main>
        <SiteFooter />
      </div>
    );
  }

  // Un enlace viejo no debe dejar a la persona en la portada sin
  // explicación: se dice que no está y se ofrece dónde seguir.
  if (!art) {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader />
        <main className="pg bp">
          <section className="s2 pl">
            <div className="wrap bp-vacio">
              <h1>No encontramos este artículo</h1>
              <p>Puede que haya cambiado de dirección o que ya no esté publicado.</p>
              <div className="act">
                <Boton to="/articulos">Ver todos los artículos</Boton>
                <Boton to="/buscar" tono="s">Buscar en Edvanta</Boton>
              </div>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    );
  }

  const marca = MARCA[art.marca] || MARCA.edvanta;
  const autor = art.autor || (art.marca === 'fst' ? 'Karla Hernández · Química Farmacéutica' : 'Equipo editorial de Edvanta');
  const relatedCourse = art.courseSlug ? getFeaturedCourse(art.courseSlug) : null;
  const url = `https://edvanta.co/articulos/${art.slug}`;
  const esSalud = SALUD.includes(art.marca);
  // Las clases gratuitas que enseñan lo mismo (api/lib/enlaces-de-salud.js).
  const clasesPro = clasesDelArticulo(art.slug);
  const casosPractica = casosDeArticulo(art.slug);

  return (
    <div className="min-h-screen bg-white">
      <div className="ed-progress w-full" style={{ transform: `scaleX(${progreso})` }} aria-hidden="true" />
      <SiteHeader />

      <header className="pg bp">
        <div className="hb in-h bp-hart">
          <Migas items={[{ label: 'Inicio', to: '/' }, { label: 'Artículos', to: '/articulos' }, ...(art.category === 'Artículos' ? [] : [{ label: art.category, to: rutaDeCategoria(art.category) }])]} />
          <div className="wrap">
            <div className="tx">
              <h1 className={art.title.length > 72 ? 'largo' : undefined}>{art.title}</h1>
              <p className="ld">{art.description}</p>
              <div className="bp-firma bp-txt">
                <span>
                  {'Por '}
                  <Link to={esAutoraKarla(art) ? '/autores/karla-hernandez' : '/equipo-editorial'}>{autor}</Link>
                </span>
                {art.marca !== 'edvanta' && art.marca !== 'biblioteca' && marca.name !== art.category && (
                  <span><Link to={marca.to}>{marca.name}</Link></span>
                )}
                {art.revisor && (
                  <span><ShieldCheck className="i" aria-hidden="true" />
                    {/* Un solo bloque de texto: en el celular se lee de corrido, sin columnas. */}
                    <span>
                      Revisado por{' '}
                      {art.revisorUrl
                        ? <a href={art.revisorUrl} target="_blank" rel="noopener noreferrer">{art.revisor}</a>
                        : art.revisor}
                      {art.segundoRevisor ? `, y por ${art.segundoRevisor},` : ''}
                      {tieneRevisionClinica(art) ? ` el ${fechaLarga(art.reviewedAt || art.reviewed_at || art.fechaRevision)}` : ' · fecha de revisión pendiente'}
                    </span>
                  </span>
                )}
                <span><CalendarDays className="i" aria-hidden="true" />Actualizado el {fechaLarga(art.updated || art.date)}</span>
                {minutos && <span><Clock className="i" aria-hidden="true" />{minutos} de lectura</span>}
              </div>
            </div>
            {art.image && (
              <div className="bx">
                {/* Mismo srcset y sizes que el HTML estático: el navegador reutiliza el archivo que ya bajó. */}
                <img src={art.image} srcSet={srcsetDe(art.image)} sizes={srcsetDe(art.image) ? SIZES_DE_ARTICULO : undefined} alt={art.imageAlt || art.title} width="1200" height="600" loading="eager" fetchpriority="high" decoding="async" onError={(e) => { e.currentTarget.parentElement.style.display = 'none'; }} />
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="bp-lee">
        <div className="bp-lee__col">
          <article className="mx-auto w-full max-w-[46rem]">
            {indice.length > 2 && (
              <details className="bp-abre bp-abre--indice">
                <summary>
                  <ListOrdered aria-hidden="true" />
                  En este artículo
                  <ChevronDown aria-hidden="true" />
                </summary>
                <div><Indice items={indice} activa={activa} /></div>
              </details>
            )}

            {!doc && estado === 'cargando' && <Renglones />}
            {!doc && estado === 'error' && (
              <p role="alert" className="rounded-[20px] bg-red-50 p-5 font-semibold text-red-700">No pudimos cargar el artículo. Recarga la página en un momento.</p>
            )}
            {doc && (
              <Suspense fallback={<Renglones />}>
                <DocumentoStudio doc={docAntes} referencias={art.studio.referencias} medio={urlDeMedio} conReferencias={!docDespues} />
                {herramienta && <HerramientaArticulo herramienta={herramienta} comunidad={comunidad} articuloSlug={art.slug} />}
                {docDespues && <DocumentoStudio doc={docDespues} referencias={art.studio.referencias} medio={urlDeMedio} />}
              </Suspense>
            )}
            {!doc && estado === 'ok' && (
              <>
                <div className="ed-prose">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={complementos} components={componentes}>{cuerpoAntes}</ReactMarkdown>
                </div>
                {herramienta && (
                  <HerramientaArticulo
                    herramienta={herramienta}
                    comunidad={comunidad}
                    articuloSlug={art.slug}
                  />
                )}
                {cuerpoDespues && (
                  <div className="ed-prose">
                    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={complementos} components={componentes}>{cuerpoDespues}</ReactMarkdown>
                  </div>
                )}
              </>
            )}

            {art.studio && <Relacionado grupos={art.studio.relaciones} lista={art.studio.relacionados} className="bp-cuadro" listaClase="bp-enl2" />}

            {esContenidoDeSalud(art) && (
              <div className="mt-12 flex gap-3 rounded-[20px] bg-[#FFF6E0] p-6 text-[15px] leading-7 text-[#5B4212]">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <p>
                  Este contenido es educativo y no reemplaza la consulta, el diagnóstico ni el tratamiento de un profesional de la salud.
                  No inicies, cambies ni suspendas un medicamento sin indicación. {URGENCIA_CORTA} <Link to="/descargo-medico" className="font-semibold underline">Descargo médico</Link>.
                </p>
              </div>
            )}

            {/* La guía de Hotmart que resuelve lo mismo que este artículo (guiaParaArticulo.js). */}
            <GuiaRecomendada guia={guiaParaArticulo(art)} origen="articulo" className="mt-10" />

            {comunidad && (
              <BloqueComunidad comunidad={comunidad} articuloSlug={art.slug} origen="articulo" />
            )}

            {examen && (
              <section className="pg bp bp-cuadro">
                <h2>{examen.titulo}</h2>
                <p>Practica lo que acabas de leer: {examen.preguntas.length} preguntas con corrección y explicación. Sin registro.</p>
                <div className="act">
                  <Boton to={examen.ruta} onClick={() => trackEvent('exam_clicked', { origen: 'articulo', articulo: art.slug, examen: examen.slug })}>Hacer el examen</Boton>
                </div>
              </section>
            )}

            <div className="mt-12 text-[15px] leading-7 text-edvanta-muted">
              <p>
                <strong className="text-edvanta-deep">Transparencia editorial.</strong>{' '}
                {esSalud && !tieneRevisionClinica(art)
                  ? 'Este artículo está pendiente de revisión clínica. Mientras se completa, no se indexa en buscadores.'
                  : 'Este contenido sigue nuestra política editorial y de revisión clínica.'}{' '}
                <Link to="/politica-de-revision-clinica" className="bp-lk">Cómo se revisa</Link>
                {' · '}
                <Link to="/fuentes" className="bp-lk">Fuentes</Link>
                {' · '}
                <Link to="/politica-editorial" className="bp-lk">Política editorial</Link>
              </p>
            </div>

            <CitarArticulo art={art} />

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="font-semibold text-edvanta-deep">¿Le sirve a alguien que conoces?</p>
              <Compartir titulo={art.title} url={url} />
            </div>

            {casosPractica.length > 0 && (
              <section id="casos-clinicos" className="bp-cuadro">
                <h2>{TITULO_CASOS}</h2>
                <p>{TEXTO_CASOS}</p>
                <ul className="bp-enl2">
                  {casosPractica.map((c) => (
                    <li key={c.ruta}><Link to={c.ruta}>{c.titulo}</Link></li>
                  ))}
                </ul>
                <p><Link to="/casos-clinicos" className="bp-lk">Ver todos los casos clínicos</Link></p>
              </section>
            )}

            {clasesPro.clases.length > 0 && (
              <section id="clases-para-profesionales" className="bp-cuadro">
                <h2>{TITULO_CLASES_DEL_ARTICULO}</h2>
                <p>{TEXTO_CLASES_DEL_ARTICULO}</p>
                <ul className="bp-enl2">
                  {clasesPro.clases.map((c) => (
                    <li key={c.ruta}>
                      <Link to={c.ruta}>{c.titulo}{c.curso && <small>{c.curso.nombre}</small>}</Link>
                    </li>
                  ))}
                </ul>
                {clasesPro.cursos.map((c, i) => (
                  <div key={c.ruta} className="mt-6">
                    <p>
                      Curso completo: <Link to={c.ruta} className="bp-lk">{c.nombre}</Link>
                    </p>
                    <BotonesDeCompra cursoUrl={c.ruta} origen="articulo" extra={{ articulo: art.slug }} compacto conPrecio={i === clasesPro.cursos.length - 1} className="mt-3" />
                  </div>
                ))}
              </section>
            )}

            {relatedCourse && (
              <section className="bp-cuadro">
                <h2>{relatedCourse.title}</h2>
                <p>Curso recomendado de otra plataforma. {relatedCourse.shortDescription}</p>
                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                  <Link to={rutaDeCurso(relatedCourse)} className="bp-bot">Ver la ficha del curso</Link>
                  <AffiliateCourseButton course={relatedCourse} sourceSection="article_page" articleSlug={art.slug} className="text-sm">Ir al curso</AffiliateCourseButton>
                </div>
              </section>
            )}

            <SiguientePaso art={art} />

            <details className="bp-abre">
              <summary>Subrayar y tomar notas de este artículo<ChevronDown aria-hidden="true" /></summary>
              <StudyTools slug={art.slug} />
            </details>

            <ArticleComments slug={art.slug} />
          </article>

          <aside className="bp-lee__lado">
            <div>
              {indice.length > 2 && (
                <nav aria-label="En este artículo">
                  <p className="bp-lado-t">En este artículo</p>
                  <Indice items={indice} activa={activa} />
                </nav>
              )}
              <div className="mt-9">
                <Compartir titulo={art.title} url={url} />
              </div>
            </div>
          </aside>
        </div>
      </div>

      {(serie || relacionados.length > 0) && (
        <div className="pg bp">
          {serie && (
            <section id="serie" className="s2 bp-serie">
              <div className="wrap">
                <div className="s2h">
                  <h2>{serie.titulo}</h2>
                  <p className="bp-txt">Este artículo es parte de una serie. <Link to={serie.pilar.ruta}>{serie.pilar.nombre}</Link></p>
                </div>
                <ol>
                  {serie.articulos.map((a, i) => (
                    <li key={a.slug}>
                      <span aria-hidden="true">{i + 1}</span>
                      {a.slug === serie.actual
                        ? <strong aria-current="page">{a.titulo}</strong>
                        : <Link to={`/articulos/${a.slug}`}>{a.titulo}</Link>}
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          )}
          {relacionados.length > 0 && (
            <section className="s2 dr3 pl bp-tres">
              <div className="wrap">
                <div className="s2h">
                  <h2>Más sobre {art.category.toLowerCase()}</h2>
                </div>
                <ListaArticulos items={relacionados} visibles={3} conCategoria={false} />
                <div className="act"><Boton to="/articulos" tono="s">Todos los artículos</Boton></div>
              </div>
            </section>
          )}
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
