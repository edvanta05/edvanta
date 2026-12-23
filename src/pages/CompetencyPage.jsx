import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Target } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Boton, Flecha, HeroeMarco } from '../components/edvanta/instituciones';
import { CargandoPagina, EnDosTonos, FilaCurso, NoAbre } from '../components/edvanta/piezasCatalogo';
import { apiUrl } from '../config/api';
import { updatePageSeo } from '../utils/seo';
import { metaDeCompetencia } from '../../api/lib/meta-seo.js';
import { faqDeTextoDePerfil, textoDePerfil } from '../../api/lib/textos-de-perfiles.js';
import TextoDePerfil from '../components/edvanta/TextoDePerfil';
import { trackEvent } from '../utils/analytics';

const TYPE_LABELS = {
  technical: 'Competencia técnica',
  digital: 'Competencia digital',
  business: 'Competencia de negocio y gestión',
  human: 'Competencia humana',
};

const LEVEL_LABELS = {
  foundation: 'Fundamentos',
  working: 'Aplicación práctica',
  advanced: 'Dominio avanzado',
};

// Una foto por tipo de competencia, de las que ya usa el sitio.
const FOTOS = {
  technical: { foto: 'area-calidad', alt: 'Un profesional de laboratorio con gafas y guantes revisa un frasco a contraluz' },
  digital: { foto: 'hoja-de-vida', alt: 'Un profesional trabaja en su portátil frente a un ventanal' },
  business: { foto: 'regulacion', alt: 'Una profesional revisa documentos en su escritorio' },
  human: { foto: 'area-habilidades', alt: 'Un profesional con bata conversa con dos colegas en una sala de trabajo' },
};

export default function CompetencyPage() {
  const { slug } = useParams();
  const [skill, setSkill] = useState(null);
  const [careers, setCareers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [paths, setPaths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(apiUrl(`/api/skills/${encodeURIComponent(slug)}`), { signal: controller.signal });
        if (!response.ok) throw new Error(response.status === 404 ? 'Esta competencia aún no tiene una ficha pública.' : 'No fue posible consultar la competencia.');
        const payload = await response.json();
        setSkill(payload.data || null);
        setCareers(Array.isArray(payload.careers) ? payload.careers : []);
        setCourses(Array.isArray(payload.courses) ? payload.courses : []);
        setPaths(Array.isArray(payload.learning_paths) ? payload.learning_paths : []);
      } catch (requestError) {
        if (requestError.name !== 'AbortError') setError(requestError.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    load();
    return () => controller.abort();
  }, [slug, reloadKey]);

  useEffect(() => {
    if (!skill) return undefined;
    trackEvent('skill_viewed', { skill: skill.slug });
    return updatePageSeo({
      title: metaDeCompetencia(skill).titulo,
      description: metaDeCompetencia(skill).descripcion,
      canonical: `https://edvanta.co/competencias/${skill.slug}`,
      jsonLdId: 'skill-detail',
      jsonLd: [{
        '@context': 'https://schema.org',
        '@type': 'DefinedTerm',
        name: skill.name,
        description: skill.description,
        inDefinedTermSet: 'Competencias profesionales Edvanta',
        url: `https://edvanta.co/competencias/${skill.slug}`,
      }, faqDeTextoDePerfil(textoDePerfil('competencia', skill.slug))].filter(Boolean),
    });
  }, [skill]);

  if (loading || error || !skill) {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader />
        <main className="min-h-[70vh]">
          {loading ? <CargandoPagina texto="Cargando la competencia" /> : (
            <NoAbre
              titulo="No pudimos abrir esta competencia"
              detalle={error || 'La ficha no está disponible.'}
              onReintentar={() => setReloadKey((v) => v + 1)}
              volver="/competencias"
              volverTexto="Ver todas"
            />
          )}
        </main>
        <SiteFooter />
      </div>
    );
  }

  // Llegó por un nombre anterior de la competencia: a su dirección vigente.
  if (skill.slug && skill.slug !== slug) return <Navigate to={`/competencias/${skill.slug}`} replace />;

  const foto = FOTOS[skill.skill_type] || FOTOS.technical;

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          <HeroeMarco
            {...foto}
            carpeta="/img/recursos"
            ancho={960}
            alto={768}
            icono={Target}
            etiqueta={TYPE_LABELS[skill.skill_type] || 'Competencia profesional'}
            titulo={<EnDosTonos>{skill.name}</EnDosTonos>}
            talla="md"
            lead={skill.description}
            acciones={<Boton href="#carreras">Ver dónde se usa</Boton>}
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Competencias', to: '/competencias' }, { label: skill.name }]}
          />

          <section className="s2 ct2 cat-filas" id="carreras">
            <div className="wrap">
              <div className="s2h">
                <h2>Carreras que la piden</h2>
                <p>El nivel esperado cambia según el rol. Revisa cada carrera antes de elegir una formación.</p>
              </div>
              {careers.length ? (
                <ul>
                  {careers.map((career) => (
                    <li key={career.slug}>
                      <Link to={`/carreras/${career.slug}`}>
                        <div>
                          <small>{career.family}</small>
                          <b>{career.name}</b>
                          <em>{career.headline}</em>
                          <small className="cat-nivel">Nivel: {LEVEL_LABELS[career.required_level] || career.required_level}</small>
                        </div>
                        <Flecha />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : <div className="no0"><p>Todavía no hay carreras publicadas asociadas con esta competencia.</p></div>}
            </div>
          </section>

          <section className="s2 te ct2 cat-filas" id="rutas">
            <div className="wrap">
              <div className="s2h">
                <h2>Rutas donde la practicarás</h2>
                <Boton to="/rutas" tono="s">Ver todas las rutas</Boton>
              </div>
              {paths.length ? (
                <ul>
                  {paths.map((path) => (
                    <li key={`${path.slug}-${path.step_order}`}>
                      <Link to={`/rutas/${path.slug}`}>
                        <div>
                          <small>Paso {path.step_order}</small>
                          <b>{path.name}</b>
                          <em>{path.summary}</em>
                        </div>
                        <Flecha />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : <div className="no0" style={{ background: '#fff' }}><p>Esta competencia aún no forma parte de una ruta publicada.</p></div>}
            </div>
          </section>

          <section className="s2" id="cursos">
            <div className="wrap">
              <div className="s2h">
                <h2>Cursos verificados que la desarrollan</h2>
                <p>La relación se basa en cobertura de competencia, no solo en coincidencias de título.</p>
                {courses.length > 0 && <Boton to={`/cursos?skill=${skill.slug}`} tono="s">Ver en el catálogo</Boton>}
              </div>
              {courses.length ? (
                <div className="cat-pares">{courses.map((course) => <FilaCurso key={course.id} curso={course} />)}</div>
              ) : (
                <div className="no0"><p>Aún no hay cursos con relación editorial verificada. <Link to="/cursos" className="ul">Buscar en todo el catálogo</Link></p></div>
              )}
            </div>
          </section>
        </div>
        <TextoDePerfil tipo="competencia" slug={skill.slug} />
      </main>
      <SiteFooter />
    </div>
  );
}
