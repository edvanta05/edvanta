import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Boton } from '../components/edvanta/instituciones';
import {
  CargandoPagina, EnDosTonos, NoAbre, Puntos,
} from '../components/edvanta/piezasCatalogo';
import { CierreDeVitrina, HeroeDeVitrina, PlanDeCursos, Vitrina, useVitrina } from '../components/edvanta/vitrina';
import { rutaDeCurso } from '../lib/slug';
import { apiUrl } from '../config/api';
import { getFeaturedCourse, getLearningRoute } from '../data/featuredCourses';
import { updatePageSeo } from '../utils/seo';
import { useFicha } from '../lib/contenidoStudio';
import { metaDeRuta } from '../../api/lib/meta-seo.js';
import { faqDeTextoDePerfil, textoDePerfil } from '../../api/lib/textos-de-perfiles.js';
import TextoDePerfil from '../components/edvanta/TextoDePerfil';

function buildFallbackPath(slug) {
  const legacy = getLearningRoute(slug);
  if (!legacy) return null;
  const courses = legacy.courseSlugs.map(getFeaturedCourse).filter(Boolean);
  return {
    slug: legacy.slug,
    name: legacy.title,
    summary: legacy.summary,
    audience: 'Profesionales que buscan una secuencia clara para desarrollar competencias aplicables.',
    outcomes: legacy.outcomes,
    estimated_duration: 'Ruta flexible',
    level: 'foundation',
    career: { name: 'Desarrollo profesional', slug: '' },
    steps: courses.map((course, index) => ({
      id: `${legacy.slug}-${course.slug}`,
      step_order: index + 1,
      title: course.title,
      description: course.shortDescription,
      step_type: 'learning',
      is_optional: false,
      skill: null,
      courses: [{
        slug: course.slug,
        title: course.title,
        short_description: course.shortDescription,
        provider: 'edutin',
        image_url: course.image?.webp,
        duration: course.duration,
        affiliate_url: course.affiliateUrl,
      }],
    })),
  };
}

export default function RutaProfesionalPage() {
  const { slug } = useParams();
  const [original, setPath] = useState(null);
  const path = useFicha('ruta', `rutas/${slug}`, original);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(apiUrl(`/api/learning-paths/${encodeURIComponent(slug)}`), { signal: controller.signal });
        if (!response.ok) throw new Error(response.status === 404 ? 'Esta ruta aún no tiene una ficha pública.' : 'No fue posible consultar la ruta.');
        const payload = await response.json();
        setPath(payload.data || null);
      } catch (requestError) {
        if (requestError.name === 'AbortError') return;
        const fallback = buildFallbackPath(slug);
        if (fallback) setPath(fallback);
        else setError(requestError.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    load();
    return () => controller.abort();
  }, [slug, reloadKey]);

  useEffect(() => {
    if (!path) return undefined;
    const canonical = `https://edvanta.co/rutas/${path.slug}`;
    return updatePageSeo({
      title: metaDeRuta(path).titulo,
      description: metaDeRuta(path).descripcion,
      canonical,
      jsonLdId: `learning-path-${path.slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Course',
            name: path.name,
            description: path.summary,
            provider: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co' },
            hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online' },
            url: canonical,
          },
          {
            '@type': 'ItemList',
            name: `Pasos de ${path.name}`,
            itemListElement: (path.steps || []).map((step, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: step.title,
            })),
          },
          faqDeTextoDePerfil(textoDePerfil('ruta', path.slug)),
        ].filter(Boolean),
      },
    });
  }, [path]);

  const vitrina = useVitrina('ruta', path?.slug || slug, (path?.steps || []).flatMap((p) => (p.courses || []).map(rutaDeCurso)));

  if (loading || error || !path) {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader />
        <main className="min-h-[70vh]">
          {loading ? <CargandoPagina texto="Cargando la ruta" /> : (
            <NoAbre
              titulo="No pudimos abrir esta ruta"
              detalle={error || 'La ruta solicitada no está disponible.'}
              onReintentar={() => setReloadKey((v) => v + 1)}
              volver="/rutas"
              volverTexto="Ver todas las rutas"
            />
          )}
        </main>
        <SiteFooter />
      </div>
    );
  }

  // Llegó por un nombre anterior de la ruta: a su dirección vigente.
  if (path.slug && path.slug !== slug) return <Navigate to={`/rutas/${path.slug}`} replace />;

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main className="pg">
        <HeroeDeVitrina
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Rutas', to: '/rutas' }, { label: path.name }]}
          titulo={<EnDosTonos>{path.name}</EnDosTonos>}
          lead={path.summary}
          vitrina={vitrina}
        />
        <PlanDeCursos vitrina={vitrina} nombre={`Ruta de ${path.name}`} />
        <section className="vt-sec vt-sec--log">
          <div className="wrap cat-dosrec">
            <div>
              <div className="s2h"><h2>Lo que deberías demostrar</h2></div>
              <Puntos items={path.outcomes || []} />
            </div>
            <div>
              <h2 className="cat-h3">Pensada para</h2>
              <p style={{ fontSize: 18, marginTop: 12 }}>{path.audience}</p>
              {path.steps?.length > 0 && (
                <details className="vt-det">
                  <summary>Ver los {path.steps.length} pasos de la ruta{path.estimated_duration ? ` (${path.estimated_duration})` : ''}</summary>
                  <ol>{path.steps.map((step) => <li key={step.id}><b>{step.title}</b>{step.description && <span>{step.description}</span>}</li>)}</ol>
                </details>
              )}
              <div className="act">
                {path.career?.slug && <Boton to={`/carreras/${path.career.slug}`} tono="s">Ver la carrera</Boton>}
                <Boton to="/rutas" tono="s">Comparar otras rutas</Boton>
              </div>
            </div>
          </div>
        </section>
        <Vitrina vitrina={vitrina} nombre={`la ruta de ${path.name}`} />
        <CierreDeVitrina vitrina={vitrina} />
        <TextoDePerfil tipo="ruta" slug={path.slug} />
      </main>
      <SiteFooter />
    </div>
  );
}
