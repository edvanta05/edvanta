import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Boton } from '../components/edvanta/instituciones';
import {
  CargandoTarjetas, HeroeInicio, Pestanas, SinResultados, contiene, cuantos, duracion, useCursos,
} from '../components/edvanta/piezasCatalogo';
import { apiUrl } from '../config/api';
import { learningRoutes } from '../data/featuredCourses';
import { direccionNueva } from '../data/edvanta/direcciones';
import {
  RUTAS_CON_VITRINA, catalogoDeCursos, cursosDe, minutosTotales, vitrinaDe,
} from '../data/edvanta/vitrinaDeRutas';
import { srcsetDe } from '../data/imagenesResponsivas';
import { updatePageSeo } from '../utils/seo';
import '../styles/edvanta-vitrina.css';

// Respaldo cuando la API no responde. Sus slugs no están en la base: cada
// tarjeta enlaza a su página vigente (src/data/edvanta/direcciones.js), no a
// /rutas/<slug>, que da 404 (Search Console, 17-nov-2026).
const fallbackPaths = learningRoutes.map((path) => ({
  ...path,
  to: direccionNueva(`/rutas/${path.slug}`) || '/rutas',
  name: path.title,
  estimated_duration: 'Ruta flexible',
  step_count: path.courseSlugs.length,
  career: { name: 'Desarrollo profesional', family: 'Formacion transversal' },
}));

/** Una ruta con los cursos de Edvanta que la forman. */
function TarjetaDeRuta({ path, catalogo, ...rest }) {
  const propia = RUTAS_CON_VITRINA.includes(path.slug);
  const { plan, foto } = vitrinaDe('ruta', path.slug);
  const cursos = propia ? cursosDe(catalogo, plan) : [];
  const horas = duracion(minutosTotales(cursos));
  const imagen = `/img/${foto[0]}.webp`;
  const srcSet = srcsetDe(imagen);
  return (
    <li className="vt-rut" {...rest}>
      <span className="vt-foto"><img src={imagen} srcSet={srcSet} sizes={srcSet ? '(max-width: 640px) 90vw, (max-width: 1080px) 45vw, 400px' : undefined} alt="" width="960" height="600" loading="lazy" decoding="async" /></span>
      <div>
        <h3><Link to={path.to || `/rutas/${path.slug}`}>{path.name || path.title}</Link></h3>
        <p>{path.summary}</p>
        {cursos.length > 0 && (
          <>
            <b>{cuantos(cursos.length, 'curso', 'cursos')}{horas && `, ${horas}`}</b>
            <ol>{cursos.map((c) => <li key={c.id}>{c.titulo}</li>)}</ol>
          </>
        )}
        <span className="vt-b vt-b--p" aria-hidden="true">Ver la ruta<ArrowRight className="i" /></span>
      </div>
    </li>
  );
}

export default function LearningPathsIndex() {
  const [paths, setPaths] = useState([]);
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState('all');
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const { cursos: deLaApi } = useCursos();
  const catalogo = useMemo(() => catalogoDeCursos(deLaApi), [deLaApi]);

  useEffect(() => {
    return updatePageSeo({
      title: 'Rutas profesionales para quimicos farmaceuticos | Edvanta',
      description: 'Explora rutas de aprendizaje conectadas con carreras, competencias, cursos y proyectos para construir tu perfil profesional farmacéutico.',
      canonical: 'https://edvanta.co/rutas',
      jsonLdId: 'learning-paths-index',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Rutas profesionales Edvanta',
        url: 'https://edvanta.co/rutas',
      },
    });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      setLoading(true);
      try {
        const response = await fetch(apiUrl('/api/learning-paths'), { signal: controller.signal });
        if (!response.ok) throw new Error('Rutas no disponibles');
        const payload = await response.json();
        const items = Array.isArray(payload.data) ? payload.data : [];
        if (!items.length) throw new Error('Catalogo pendiente');
        setPaths(items);
        setUsingFallback(false);
      } catch (error) {
        if (error.name !== 'AbortError') {
          setPaths(fallbackPaths);
          setUsingFallback(true);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    load();
    return () => controller.abort();
  }, [reloadKey]);

  const buscadas = useMemo(
    () => paths.filter((p) => contiene([p.name || p.title, p.summary, p.career?.name].join(' '), query)),
    [paths, query],
  );
  const familias = useMemo(() => [
    { id: 'all', nombre: 'Todas', n: buscadas.length },
    ...[...new Set(paths.map((p) => p.career?.family).filter(Boolean))]
      .map((f) => ({ id: f, nombre: f, n: buscadas.filter((p) => p.career?.family === f).length })),
  ], [paths, buscadas]);
  const esVisible = (p) => buscadas.includes(p) && (family === 'all' || p.career?.family === family);
  const total = paths.filter(esVisible).length;
  const verTodo = () => { setQuery(''); setFamily('all'); };

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main className="pg">
        <HeroeInicio
          fondo="m"
          foto="rutas-de-aprendizaje"
          alt="Un químico farmacéutico y una colega con bata revisan juntos un documento"
          titulo={<>Rutas para tu <em>carrera farmacéutica</em></>}
          talla="md"
          lead="Cada ruta te dice qué aprender, en qué orden y qué puedes mostrar al terminar."
          buscador={{ etiqueta: 'Buscar una ruta', ejemplo: 'Busca por carrera o tema', valor: query, onCambio: setQuery, destino: 'rutas' }}
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Rutas' }]}
        />

        <section className="vt-sec vt-sec--sua" id="rutas">
          <div className="wrap">
            <div className="vt-cab">
              <div>
                <h2>Elige tu ruta</h2>
                <p>Cada ruta reúne de 3 a 5 cursos de Edvanta, en orden. Puedes comprarla completa o empezar gratis.</p>
              </div>
              <Boton to="/carreras" tono="s">Explorar carreras</Boton>
            </div>
            {usingFallback && (
              <div className="no0 cat-vacio" role="status">
                <p>No pudimos traer la lista completa. Mientras tanto, te mostramos estas rutas.</p>
                <button type="button" onClick={() => setReloadKey((v) => v + 1)}>Volver a intentar</button>
              </div>
            )}
            {loading ? <div style={{ marginTop: 44 }}><CargandoTarjetas n={3} texto="Cargando las rutas" /></div> : (
              <>
                <Pestanas etiqueta="Filtrar por familia" opciones={familias} activa={family} onCambio={setFamily} />
                <p className={query.trim() ? 'cat-cta' : 'cat-cta cat-oculto'} role="status">{cuantos(total, 'ruta', 'rutas')}{query.trim() && ` con «${query.trim()}»`}</p>
                {total === 0 && <SinResultados que="rutas" busqueda={query.trim()} todo="Ver todas las rutas" onTodo={verTodo} />}
                <ul className="vt-rutas">
                  {paths.map((path) => <TarjetaDeRuta key={path.slug} path={path} catalogo={catalogo} hidden={!esVisible(path)} />)}
                </ul>
              </>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
