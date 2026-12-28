import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  BookOpenCheck, BriefcaseBusiness, CheckCircle2, Compass, FolderKanban,
} from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Boton } from '../components/edvanta/instituciones';
import {
  CargandoPagina, EnDosTonos, FilaCurso, NoAbre, Puntos, cuantos,
} from '../components/edvanta/piezasCatalogo';
import { CierreDeVitrina, HeroeDeVitrina, Vitrina, useVitrina } from '../components/edvanta/vitrina';
import { rutaDeCurso } from '../lib/slug';
import { srcsetDe } from '../data/imagenesResponsivas';
import { apiUrl } from '../config/api';
import { getFeaturedCourse, getLearningRoute } from '../data/featuredCourses';
import { portadaDeRuta } from '../data/edvanta/imagenes';
import { updatePageSeo } from '../utils/seo';
import { metaDeRuta } from '../../api/lib/meta-seo.js';
import { faqDeTextoDePerfil, textoDePerfil } from '../../api/lib/textos-de-perfiles.js';
import TextoDePerfil from '../components/edvanta/TextoDePerfil';

const STEP_LABELS = {
  orientation: 'Orientación',
  learning: 'Aprendizaje',
  practice: 'Práctica',
  portfolio: 'Portafolio',
  career: 'Empleabilidad',
  opportunity: 'Oportunidades',
};

const STEP_ICONS = {
  orientation: Compass,
  learning: BookOpenCheck,
  practice: CheckCircle2,
  portfolio: FolderKanban,
  career: BriefcaseBusiness,
  opportunity: BriefcaseBusiness,
};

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
  const [path, setPath] = useState(null);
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

  const portada = portadaDeRuta(path.slug);
  // La portada de la ruta trae el título pintado: el héroe muestra solo a la persona.
  const foto = portada
    ? { src: portada, srcSet: srcsetDe(portada), ancho: 1200, alto: 800, alt: `Profesional de la ruta ${path.name}`, deRuta: true }
    : { src: '/img/recursos/carreras.webp', srcSet: '/img/recursos/carreras-640.webp 640w, /img/recursos/carreras.webp 960w', ancho: 960, alto: 768, alt: 'Profesional con bata blanca y brazos cruzados frente a un edificio de vidrio' };
  const datos = [path.estimated_duration, cuantos(path.steps?.length || 0, 'paso', 'pasos')].filter(Boolean).join(', ');

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main className="pg">
        <HeroeDeVitrina
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Rutas', to: '/rutas' }, { label: path.name }]}
          etiqueta={`Ruta profesional: ${datos}`}
          titulo={<EnDosTonos>{path.name}</EnDosTonos>}
          lead={path.summary}
          foto={foto}
          vitrina={vitrina}
          enlaces={[['#pasos', 'Pasos de la ruta']]}
        />
        <Vitrina vitrina={vitrina} nombre={`la ruta de ${path.name}`} />

        <section className="s2" id="pasos">
          <div className="wrap cat-ruta">
            <div className="s2h">
              <h2>Los pasos, en orden</h2>
              <p>Puedes adaptar el ritmo, pero conviene conservar la lógica de fundamentos, aplicación y evidencia profesional.</p>
            </div>
            <ol className="cat-pasos">
              {(path.steps || []).map((step) => {
                const Icono = STEP_ICONS[step.step_type] || BookOpenCheck;
                return (
                  <li key={step.id}>
                    <i aria-hidden="true">{step.step_order}</i>
                    <div>
                      <small><Icono className="i" aria-hidden="true" />{STEP_LABELS[step.step_type] || 'Desarrollo'}{step.is_optional && ', opcional'}</small>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                      {step.skill && (
                        <p className="cat-comp">
                          Competencia: {step.skill.slug ? <Link to={`/competencias/${step.skill.slug}`}>{step.skill.name}</Link> : step.skill.name}
                        </p>
                      )}
                      {(step.courses || []).map((course) => <FilaCurso key={course.id || course.slug} curso={course} />)}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="s2 te">
          <div className="wrap cat-dosrec">
            <div>
              <div className="s2h"><h2>Lo que deberías demostrar</h2></div>
              <Puntos items={path.outcomes || []} />
            </div>
            <div>
              <h2 className="cat-h3">Pensada para</h2>
              <p style={{ fontSize: 18, marginTop: 12 }}>{path.audience}</p>
              <div className="act">
                {path.career?.slug && <Boton to={`/carreras/${path.career.slug}`}>Ver la carrera</Boton>}
                <Boton to="/rutas" tono="s">Comparar otras rutas</Boton>
              </div>
            </div>
          </div>
        </section>
        <CierreDeVitrina vitrina={vitrina} />
        <TextoDePerfil tipo="ruta" slug={path.slug} />
      </main>
      <SiteFooter />
    </div>
  );
}
