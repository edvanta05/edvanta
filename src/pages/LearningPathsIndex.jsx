import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Route } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Boton, Flecha } from '../components/edvanta/instituciones';
import {
  CargandoTarjetas, HeroeInicio, Pestanas, SinResultados, contiene, cuantos,
} from '../components/edvanta/piezasCatalogo';
import { apiUrl } from '../config/api';
import { learningRoutes } from '../data/featuredCourses';
import { direccionNueva } from '../data/edvanta/direcciones';
import { portadaDeRuta } from '../data/edvanta/imagenes';
import { srcsetDe } from '../data/imagenesResponsivas';
import { updatePageSeo } from '../utils/seo';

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

// La regla del cronograma: cuatro tramos de cinco semanas.
const SEMANAS = 20;
const MARCAS = [0, 5, 10, 15];

/** «12 a 16 semanas» → [12, 16]. Sin números no hay barra. */
const semanas = (texto) => {
  const n = String(texto || '').match(/\d+/g)?.map(Number);
  return n && /semana/i.test(texto) ? [n[0], n[1] || n[0]] : null;
};

export default function LearningPathsIndex() {
  const [paths, setPaths] = useState([]);
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState('all');
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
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
          icono={Route}
          etiqueta="Rutas profesionales"
          titulo={<>Rutas para <em>construir una carrera</em>, no solo acumular cursos</>}
          talla="md"
          lead="Cada ruta te dice qué aprender, en qué orden y qué puedes mostrar al terminar."
          buscador={{ etiqueta: 'Buscar una ruta', ejemplo: 'Busca por carrera o tema', valor: query, onCambio: setQuery, destino: 'rutas' }}
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Rutas' }]}
        />

        <section className="s2 gn" id="rutas">
          <div className="wrap">
            <div className="s2h">
              <h2>Elige tu ruta</h2>
              <p>La barra muestra cuántas semanas toma cada una.</p>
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
                {total > 0 && (
                  <div className="gs cat-gs" aria-hidden="true">
                    <span>Ruta</span>
                    <div>{MARCAS.map((m) => <i key={m} style={{ left: `${(m / SEMANAS) * 100}%` }}>{m === 0 ? 'Inicio' : `${m} sem.`}</i>)}</div>
                    <span />
                  </div>
                )}
                <ul className="cat-rutas">
                  {paths.map((path) => {
                    const portada = portadaDeRuta(path.slug);
                    const s = semanas(path.estimated_duration);
                    return (
                      <li key={path.slug} hidden={!esVisible(path)}>
                        <Link to={path.to || `/rutas/${path.slug}`}>
                          {portada
                            ? <img src={portada} srcSet={srcsetDe(portada)} sizes="132px" alt="" width="1200" height="800" loading="lazy" decoding="async" />
                            : <span className="ci"><Route className="i" aria-hidden="true" /></span>}
                          <div>
                            <h3>{path.name || path.title}</h3>
                            <small>{path.summary}</small>
                          </div>
                          <div className={s ? 'gb' : 'gb cat-sinbarra'}>
                            {s && <i style={{ '--w': `${(s[1] / SEMANAS) * 100}%`, '--r': 1 - s[0] / s[1] }} />}
                            <em>{path.estimated_duration}, {cuantos(path.step_count, 'paso', 'pasos')}</em>
                          </div>
                          <Flecha />
                        </Link>
                      </li>
                    );
                  })}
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
