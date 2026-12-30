import PortadaStudio from '../components/PortadaStudio';
/**
 * ============================================================
 *  BibliotecaHome.jsx — Inicio de edvanta.co (profesionales)
 *
 *  Diseño de dic-2026:
 *   1. Carrusel de seis láminas (components/Hero.jsx), o el inicio del
 *      estudiante si ya entró.
 *   2. Cursos con filtro por área: los propios, intercalados por área y
 *      del más nuevo al más antiguo, y los de Edutin en su área.
 *   3. Elige tu escuela.
 *   4. Guías y ebooks, para profesionales y para pacientes.
 *   5. Comunidades de WhatsApp.
 *   6. El certificado, con una muestra del diploma.
 *   7. Las tres puertas: Pacientes, Instituciones y Profesionales.
 *  Y debajo, lo que ya tenía el inicio: kits, artículos, rutas y la
 *  encuesta corta.
 *
 *  Solo salen cursos con portada; los de Edutin se señalan como de
 *  Edutin. Nada de cifras de ventas ni «más populares»: no hay datos
 *  que lo respalden.
 * ============================================================
 */

import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Award, BadgeCheck, BookOpen, Clock, FileBadge, FlaskConical, HeartHandshake, HeartPulse, ListChecks,
  Megaphone, MessageCircle, MessagesSquare, MonitorPlay, Newspaper, Plus, Route, Stethoscope,
} from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import Hero from '../components/Hero';
import InicioEstudiante from '../components/InicioEstudiante';
import ProductModal from '../components/ProductModal';
import {
  AvisoNovedad, EncuestaRapida, useArticulosRecientes, useCursosConPortada, useRutasConPortada,
} from '../components/edvanta/catalogo';
import { useAuth } from '../context/AuthContext';
import { EDVANTA_COMMUNITY_URL } from '../config/links';
import {
  CURSOS_EDUTIN, MODALIDADES_DE_APRENDER, ROLES_PROFESIONALES, portadaDeArticulo,
} from '../data/edvanta/catalogoInicio';
import { ESCUELAS } from '../data/edvanta/escuelas';
import { KITS_PROFESIONALES, PRODUCTO_DESTACADO, formatoPrecio, productoPorSlug } from '../data/edvanta/productos';
import {
  CUANTOS_GRUPOS, FILTROS_DE_CURSOS, FOTO_DE_ESCUELA, GRUPOS_DEL_INICIO, GUIAS_DEL_INICIO, MUNDOS, nombreDeFiltro,
} from '../data/edvanta/seccionesInicio';
import { GUIAS_VENTA } from '../data/guiasVenta';
import { SIZES_DE_FILA, srcsetDe } from '../data/imagenesResponsivas';
import { portadaChica } from '../data/portadas';
import { trackEvent } from '../utils/analytics';
import { updatePageSeo } from '../utils/seo';
import '../styles/edvanta-inicio.css';

// El diploma trae la librería del QR y su propia fuente: se pide al acercarse.
const Diploma = lazy(() => import('../components/edvanta/Diploma'));

const TEMAS_DE_LA_ENCUESTA = [
  'Farmacia clínica', 'Farmacología', 'Oncología', 'Calidad y BPM', 'Asuntos regulatorios',
  'Datos e IA', 'SST y ambiente', 'Gestión y liderazgo', 'Marketing farmacéutico',
];

const RASGOS = [
  [BookOpen, 'Primera unidad gratis', 'En cada curso propio de Edvanta'],
  [ListChecks, 'Quiz en cada unidad', 'Con retroalimentación por respuesta'],
  [MessagesSquare, 'Casos y foros', 'Un proyecto que crece con el curso'],
  [BadgeCheck, 'Certificado verificable', 'Incluido en el curso completo'],
];

const ICONO_DE_ESCUELA = { HeartPulse: Stethoscope, ShieldCheck: FlaskConical, FileCheck2: FileBadge, MessagesSquare, Megaphone };

const Flecha = () => <ArrowRight className="i" aria-hidden="true" />;
const medir = (fila, datos) => () => trackEvent('catalogo_click', { fila, ...datos });

/* ── Cursos ────────────────────────────────────────────────── */

const POR_TANDA = 9;
const SIZES_DE_CURSO = '(min-width: 1445px) 419px, (min-width: 1021px) 29vw, (min-width: 641px) 44vw, 90vw';

/** El curso en vivo, como tarjeta: abre su ficha (próxima apertura). */
function cursoEnVivo() {
  const p = productoPorSlug(PRODUCTO_DESTACADO);
  if (!p) return null;
  return {
    id: `en-vivo-${p.slug}`,
    origen: 'en-vivo',
    area: 'auxiliares',
    titulo: p.nombre.split(':')[0].trim(),
    to: p.to,
    portada: p.imagen,
    detalle: p.fechaInicio ? `Inicia ${p.fechaInicio}` : 'Próxima apertura',
  };
}

/** Uno de cada área por turno, para que «Todos» no muestre una sola. */
export function intercalarPorArea(cursos) {
  const filas = new Map();
  for (const c of cursos) {
    if (!filas.has(c.area)) filas.set(c.area, []);
    filas.get(c.area).push(c);
  }
  const salida = [];
  for (let i = 0; salida.length < cursos.length; i += 1) {
    for (const fila of filas.values()) if (fila[i]) salida.push(fila[i]);
  }
  return salida;
}

function Curso({ curso }) {
  const srcSet = srcsetDe(curso.portada);
  return (
    <Link className="cd tl" to={curso.to} onClick={medir('cursos', { curso: curso.id })}>
      <img src={curso.portada} srcSet={srcSet} sizes={srcSet ? SIZES_DE_CURSO : undefined} width="640" height="360" loading="lazy" decoding="async" alt="" />
      <div>
        <h3>{curso.titulo}</h3>
        <ul className="mt">
          {nombreDeFiltro(curso.area) && <li className="area">{nombreDeFiltro(curso.area)}</li>}
          {curso.horas > 0 && <li><Clock className="i" aria-hidden="true" />{curso.horas} h</li>}
          {curso.clases > 0 && <li><MonitorPlay className="i" aria-hidden="true" />{curso.clases} clases</li>}
          {curso.certificado && <li><Award className="i" aria-hidden="true" />Certificado</li>}
          {curso.detalle && <li><Clock className="i" aria-hidden="true" />{curso.detalle}</li>}
          {curso.origen === 'edutin' && <li><MonitorPlay className="i" aria-hidden="true" />Curso en Edutin</li>}
        </ul>
        <span className="lk">
          {curso.origen === 'en-vivo' ? 'Registrar mi interés' : curso.origen === 'edutin' ? 'Estudiar gratis' : 'Ver el curso'}
          <Flecha />
        </span>
      </div>
    </Link>
  );
}

function SeccionCursos({ cargando, propios }) {
  const [filtro, setFiltro] = useState('todos');
  const [cuantos, setCuantos] = useState(POR_TANDA);

  const lista = useMemo(() => {
    const nuevos = [...propios].sort((a, b) => b.numero - a.numero);
    const enVivo = cursoEnVivo();
    const todos = [...intercalarPorArea(nuevos), ...(enVivo ? [enVivo] : []), ...CURSOS_EDUTIN];
    return filtro === 'todos' ? todos : todos.filter((c) => c.area === filtro);
  }, [propios, filtro]);

  const elegir = (id) => {
    setFiltro(id);
    setCuantos(POR_TANDA);
    trackEvent('catalogo_filtro', { fila: 'cursos', area: id });
  };

  return (
    <section className="sec t" id="cursos" data-sin-revelado="">
      <div className="wrap">
        <div className="hd">
          <div>
            <h2>Cursos</h2>
            <p>Farmacia clínica, farmacología, calidad y regulación, con la primera unidad gratis en los de Edvanta.</p>
          </div>
          <Link className="lk" to="/cursos">Ver todos los cursos<Flecha /></Link>
        </div>
        <div className="chs" role="group" aria-label="Filtrar por área">
          {[['todos', 'Todos'], ...FILTROS_DE_CURSOS].map(([id, nombre]) => (
            <button key={id} type="button" className={filtro === id ? 'ch on' : 'ch'} aria-pressed={filtro === id} onClick={() => elegir(id)}>{nombre}</button>
          ))}
        </div>
        {cargando ? (
          <div className="g3" aria-busy="true" aria-label="Cargando cursos">
            {Array.from({ length: POR_TANDA }, (_, i) => <div key={i} className="cd tl cargando" aria-hidden="true"><i /><div /></div>)}
          </div>
        ) : (
          <>
            <div className="g3">{lista.slice(0, cuantos).map((c) => <Curso key={c.id} curso={c} />)}</div>
            <p className="sr-only" role="status">{`${Math.min(cuantos, lista.length)} de ${lista.length} cursos a la vista`}</p>
            {lista.length > cuantos && (
              <div className="act centro">
                <button className="btn o" type="button" onClick={() => setCuantos((n) => n + POR_TANDA)}><Plus className="i" aria-hidden="true" />Mostrar más cursos</button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

/* ── Escuelas, guías, comunidades, certificado y puertas ───── */

function SeccionEscuelas() {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="hd">
          <h2>Elige tu escuela</h2>
          <Link className="lk" to="/escuelas">Ver las {ESCUELAS.length} escuelas<Flecha /></Link>
        </div>
        <div className="es">
          {ESCUELAS.map((e) => {
            const Icono = ICONO_DE_ESCUELA[e.icono] || BookOpen;
            return (
              <Link key={e.slug} to={`/escuelas/${e.slug}`} onClick={medir('escuelas', { escuela: e.slug })}>
                <img src={FOTO_DE_ESCUELA[e.slug]} width="600" height="560" loading="lazy" decoding="async" alt="" />
                <div><Icono className="i" aria-hidden="true" /><h3>{e.corto}</h3></div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const guiasDe = (slugs) => slugs.map((s) => GUIAS_VENTA.find((g) => g.slug === s)).filter(Boolean);

function FilaDeGuias({ fila, guias }) {
  return (
    <div className="bks">
      {guias.map((g) => (
        <Link key={g.slug} to={`/guia/${g.slug}`} onClick={medir(fila, { guia: g.slug })}>
          <PortadaStudio src={portadaChica(g.portada)} width="400" height="600" loading="lazy" decoding="async" alt={`Portada: ${g.titulo}`} />
          <b>{g.titulo}</b>
          <span className="lk">Ver la guía<Flecha /></span>
        </Link>
      ))}
    </div>
  );
}

function SeccionGuias() {
  return (
    <section className="sec bkz">
      <div className="wrap">
        <div className="hd">
          <div>
            <h2>Guías y ebooks</h2>
            <p>Guías prácticas escritas por una química farmacéutica clínica.</p>
          </div>
          <Link className="lk" to="/ofertas">Ver las {GUIAS_VENTA.length} guías<Flecha /></Link>
        </div>
        <h3 className="rw"><Stethoscope className="i" aria-hidden="true" />Para profesionales</h3>
        <FilaDeGuias fila="guias-profesionales" guias={guiasDe(GUIAS_DEL_INICIO.profesionales)} />
        <h3 className="rw"><HeartPulse className="i" aria-hidden="true" />Para pacientes</h3>
        <FilaDeGuias fila="guias-pacientes" guias={guiasDe(GUIAS_DEL_INICIO.pacientes)} />
      </div>
    </section>
  );
}

const alGrupo = (grupo) => () => trackEvent('whatsapp_click', { origen: 'inicio-comunidades', grupo });

function SeccionComunidades() {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="hd">
          <div>
            <h2>Comunidades a las que te puedes unir</h2>
            <p>Grupos gratuitos de WhatsApp para profesionales, pacientes y cuidadores. No reemplazan a tu equipo de salud.</p>
          </div>
          <Link className="lk" to="/comunidades">Ver los grupos de pacientes<Flecha /></Link>
        </div>
        <div className="cmm">
          <a className="cmq" href={EDVANTA_COMMUNITY_URL} target="_blank" rel="noopener noreferrer" onClick={alGrupo('profesionales')}>
            <img src="/img/inicio/comunidades-tarjeta.webp" width="900" height="450" loading="lazy" decoding="async" alt="Tres colegas de bata blanca revisan juntos un celular" />
            <div>
              <h3>Comunidad de químicos farmacéuticos</h3>
              <p>Farmacia clínica, calidad, regulatorio, industria y carrera, en un mismo espacio.</p>
              <span className="btn g"><MessageCircle className="i" aria-hidden="true" />Unirme por WhatsApp</span>
            </div>
          </a>
          <div className="gps">
            {GRUPOS_DEL_INICIO.map((g) => (
              <a key={g.slug} href={g.url} target="_blank" rel="noopener noreferrer" onClick={alGrupo(g.slug)}>
                <img src={g.imagen} width="72" height="72" loading="lazy" decoding="async" alt="" />
                <b>{g.nombre}</b>
                <span className="lk">Unirme<Flecha /></span>
              </a>
            ))}
            <Link to="/comunidades">
              <HeartHandshake className="i hh" aria-hidden="true" />
              <b>{CUANTOS_GRUPOS} grupos de pacientes</b>
              <span className="lk">Ver todos<Flecha /></span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Dice cuándo la caja está por entrar en pantalla. Reserva el alto desde antes. */
function useCerca(ref) {
  const [cerca, setCerca] = useState(false);
  useEffect(() => {
    if (cerca || !ref.current) return undefined;
    if (typeof IntersectionObserver === 'undefined') { setCerca(true); return undefined; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) setCerca(true); }, { rootMargin: '600px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [cerca, ref]);
  return cerca;
}

function SeccionCertificado() {
  const caja = useRef(null);
  const cerca = useCerca(caja);
  return (
    <section className="ed-certificado">
      <div>
        <div className="pg">
          <h2>Termina el curso y muestra lo que sabes</h2>
          <p>Tu certificado lleva tu nombre, las horas del curso y un código que cualquiera puede verificar en línea.</p>
          <div className="act">
            <Link className="btn w" to="/cursos"><BookOpen className="i" aria-hidden="true" />Elegir mi curso</Link>
            <Link className="btn ln" to="/certificados"><BadgeCheck className="i" aria-hidden="true" />Verificar un certificado</Link>
          </div>
        </div>
        <div className="muestra" ref={caja}>
          {cerca && (
            <Suspense fallback={null}>
              <Diploma curso="Curso de Farmacoterapia de la Hipertensión Arterial" horas={20} muestra />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
}

function SeccionMundos() {
  return (
    <section className="sec">
      <div className="wrap">
        <h2 className="sr-only">Pacientes, instituciones y profesionales</h2>
        <div className="dr d3">
          {MUNDOS.map((m) => (
            <Link key={m.id} to={m.to} onClick={medir('mundos', { destino: m.to })}>
              <img src={m.imagen} srcSet={`${m.imagen.replace('.webp', '-480.webp')} 480w, ${m.imagen} ${m.id === 'profesionales' ? 960 : 935}w`} sizes="(min-width: 901px) 30vw, 86vw" width="935" height={m.alto} loading="lazy" decoding="async" alt="" />
              <h3>{m.titulo}</h3>
              <p>{m.texto}</p>
              <span className="lk">{m.accion}<Flecha /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Lo que ya tenía el inicio ─────────────────────────────── */

function SeccionKits({ onAbrir }) {
  const kits = KITS_PROFESIONALES.filter((k) => k.imagen || k.portada);
  return (
    <section className="sec t" id="guias">
      <div className="wrap">
        <div className="hd">
          <div><h2>Guías y kits para tu trabajo</h2><p>Plantillas editables, listas para usar.</p></div>
          <Link className="lk" to="/guias">Ver todas las guías<Flecha /></Link>
        </div>
        <div className="bks">
          {kits.map((k) => (
            // Es un enlace a /guias que aquí abre el detalle del kit sin salir del inicio.
            <Link
              key={k.slug}
              to="/guias"
              aria-haspopup="dialog"
              onClick={(e) => { e.preventDefault(); medir('guias', { guia: k.slug })(); onAbrir(k.kit); }}
            >
              <PortadaStudio src={k.portada ? portadaChica(k.portada) : k.imagen} width="400" height="600" loading="lazy" decoding="async" alt={`Portada: ${k.nombre}`} />
              <b>{k.nombre}</b>
              <span className="precio">{formatoPrecio(k.precio)}</span>
              <span className="lk">Ver el kit<Flecha /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function SeccionArticulos() {
  const articulos = useArticulosRecientes('profesionales', 6);
  if (!articulos.length) return null;
  return (
    <section className="sec" id="articulos">
      <div className="wrap">
        <div className="hd">
          <div><h2>Artículos para profesionales</h2><p>Farmacoterapia, calidad y regulación, explicadas.</p></div>
          <Link className="lk" to="/articulos">Ver todos los artículos<Flecha /></Link>
        </div>
        <div className="g3 fila">
          {articulos.map((a) => (
            <Link key={a.slug} className="cd tl" to={`/articulos/${a.slug}`} onClick={medir('articulos', { articulo: a.slug })}>
              <img src={portadaDeArticulo(a)} srcSet={srcsetDe(portadaDeArticulo(a))} sizes={srcsetDe(portadaDeArticulo(a)) ? SIZES_DE_FILA.curso : undefined} width="640" height="360" loading="lazy" decoding="async" alt="" />
              <div>
                <h3>{a.title}</h3>
                <ul className="mt"><li><Newspaper className="i" aria-hidden="true" />Artículo{a.readingTime ? ` · ${a.readingTime} de lectura` : ''}</li></ul>
                <span className="lk">Leer el artículo<Flecha /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function SeccionRutas() {
  const rutas = useRutasConPortada();
  if (!rutas.length) return null;
  return (
    <section className="sec t" id="rutas">
      <div className="wrap">
        <div className="hd">
          <div><h2>Rutas profesionales</h2><p>Qué aprender y en qué orden para llegar a un cargo.</p></div>
          <Link className="lk" to="/rutas">Ver todas las rutas<Flecha /></Link>
        </div>
        <div className="g3 fila">
          {rutas.map((r) => (
            <Link key={r.id} className="cd tl" to={r.to} onClick={medir('rutas', { ruta: r.id })}>
              <img src={r.portada} srcSet={srcsetDe(r.portada)} sizes={srcsetDe(r.portada) ? SIZES_DE_CURSO : undefined} width="640" height="360" loading="lazy" decoding="async" alt="" />
              <div>
                <h3>{r.nombre}</h3>
                <ul className="mt">
                  <li><Route className="i" aria-hidden="true" />{r.accion}</li>
                  {r.duracion && <li><Clock className="i" aria-hidden="true" />{r.duracion}</li>}
                </ul>
                <span className="lk">Ver la ruta<Flecha /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function BibliotecaHome() {
  const { user, profile: cuenta } = useAuth();
  // El nombre de pila basta para saludar; el completo ocupa dos renglones.
  const nombreCorto = String(cuenta?.full_name || user?.user_metadata?.full_name || '')
    .trim().split(/\s+/)[0] || null;

  const { cargando, cursos: propios } = useCursosConPortada('profesionales');
  const [kit, setKit] = useState(null);

  useEffect(() => updatePageSeo({
    title: 'Edvanta | Cursos de farmacia online con certificado',
    description: 'Cursos online de farmacia clínica, farmacología, calidad y regulación con certificado. Primera unidad gratis, guías, vademécum y grupos de apoyo.',
    canonical: 'https://edvanta.co/',
  }), []);

  // Lo último publicado en el aula: el número de curso sube con cada publicación.
  const masNuevo = useMemo(() => [...propios].sort((a, b) => b.numero - a.numero)[0], [propios]);

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        {/* Quien ya entró abre el inicio con sus cursos. */}
        {user && <h1 className="sr-only">Edvanta: tus cursos y todo el catálogo</h1>}
        {user && <InicioEstudiante nombre={nombreCorto} />}
        <div className="pg">
          {!user && <Hero />}
          <SeccionCursos cargando={cargando} propios={propios} />
          <SeccionEscuelas />
          <SeccionGuias />
          <SeccionComunidades />
        </div>
        <SeccionCertificado />
        <div className="pg">
          <SeccionMundos />
          <div className="bn">
            <div className="wrap">
              <ul>
                {RASGOS.map(([Icono, titulo, texto]) => (
                  <li key={titulo}><Icono className="i" aria-hidden="true" /><div><b>{titulo}</b><span>{texto}</span></div></li>
                ))}
              </ul>
            </div>
          </div>
          <SeccionKits onAbrir={setKit} />
          <SeccionArticulos />
          <SeccionRutas />
        </div>

        <EncuestaRapida
          referencia="encuesta-inicio-profesionales"
          titulo="¿Qué quieres aprender ahora?"
          desc="Responde tres preguntas y sigue por WhatsApp: te recomendamos el curso o la guía para empezar."
          temas={TEMAS_DE_LA_ENCUESTA}
          roles={ROLES_PROFESIONALES}
          modalidades={MODALIDADES_DE_APRENDER}
        />
      </main>
      <SiteFooter />

      {kit && <ProductModal product={kit} onClose={() => setKit(null)} />}
      {masNuevo && (
        <AvisoNovedad
          clave="edvanta-aviso-novedad-inicio"
          texto={`Curso nuevo: ${masNuevo.titulo}`}
          to={masNuevo.to}
          imagen={masNuevo.portada}
        />
      )}
    </div>
  );
}
