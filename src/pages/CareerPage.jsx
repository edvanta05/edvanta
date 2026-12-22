/**
 * ============================================================
 *  /carreras/:slug — Ficha de una carrera (datos de /api/careers)
 * ============================================================
 */

import { useEffect, useMemo, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Compass, GraduationCap } from 'lucide-react';
import { Boton, HeroeMarco } from '../components/edvanta/instituciones';
import {
  Cargando, Cierre, Encabezado, Filas, Lista, Numerada, Pagina, Pg, Preguntas, Vacio,
} from '../components/edvanta/carrera';
import { apiUrl } from '../config/api';
import { updatePageSeo } from '../utils/seo';
import { metaDeCarrera } from '../../api/lib/meta-seo.js';
import { faqDeTextoDePerfil, textoDePerfil } from '../../api/lib/textos-de-perfiles.js';
import { trackEvent } from '../utils/analytics';
import { rutaDeCurso } from '../lib/slug';

const skillTypeLabels = {
  technical: 'Conocimiento técnico',
  digital: 'Competencias digitales',
  business: 'Negocio y gestión',
  human: 'Habilidades humanas',
};

const levelLabels = {
  foundation: 'Fundamentos',
  working: 'Aplicación práctica',
  advanced: 'Dominio avanzado',
};

const MIGAS = [{ label: 'Inicio', to: '/' }, { label: 'Carreras', to: '/carreras' }];

function descripcionDeCurso({ provider, matching_skills }) {
  const n = Number(matching_skills);
  const plataforma = provider ? provider.charAt(0).toUpperCase() + provider.slice(1) : '';
  const habilidades = n > 0 ? `${n} ${n === 1 ? 'habilidad relacionada' : 'habilidades relacionadas'}` : '';
  return [plataforma, habilidades].filter(Boolean).join(' · ');
}

/** El texto editorial de la carrera, el mismo que la API escribe en el HTML. */
function TextoEditorial({ texto }) {
  if (!texto) return null;
  return (
    <section className="s2 ca-corta">
      <div className="wrap ca-texto ca-angosta">
        {texto.secciones.map((s) => (
          <section key={s.titulo}>
            <h2>{s.titulo}</h2>
            {s.parrafo && <p>{s.parrafo}</p>}
            {s.lista?.length > 0 && <Lista items={s.lista} />}
            {s.pasos?.length > 0 && <Numerada items={s.pasos} />}
            {s.enlaces?.length > 0 && <Filas items={s.enlaces.map(([titulo, to]) => ({ to, titulo }))} />}
          </section>
        ))}
        {texto.preguntas?.length > 0 && (
          <section>
            <h2>Preguntas frecuentes</h2>
            <Preguntas items={texto.preguntas} />
          </section>
        )}
      </div>
    </section>
  );
}

export default function CareerPage() {
  const { slug } = useParams();
  const [career, setCareer] = useState(null);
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
        const response = await fetch(apiUrl(`/api/careers/${encodeURIComponent(slug)}`), { signal: controller.signal });
        if (response.status === 404) throw new Error('Esta carrera todavía no tiene una ficha pública.');
        if (!response.ok) throw new Error('No fue posible consultar la ficha profesional.');
        const payload = await response.json();
        setCareer(payload.data || null);
        setCourses(Array.isArray(payload.recommended_courses) ? payload.recommended_courses : []);
        setPaths(Array.isArray(payload.learning_paths) ? payload.learning_paths : []);
      } catch (requestError) {
        if (requestError.name !== 'AbortError') setError(requestError instanceof TypeError ? 'No pudimos cargar la ficha. Revisa tu conexión e intenta de nuevo.' : requestError.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    load();
    return () => controller.abort();
  }, [slug, reloadKey]);

  useEffect(() => {
    if (!career) return undefined;
    trackEvent('career_viewed', { career: career.slug });
    const { titulo, descripcion: description } = metaDeCarrera(career);
    return updatePageSeo({
      title: titulo,
      description,
      canonical: `https://edvanta.co/carreras/${career.slug}`,
      keywords: [career.name, career.family?.name, ...(career.skills || []).slice(0, 5).map(skill => skill.name)],
      jsonLdId: 'career-detail',
      jsonLd: [{
        '@context': 'https://schema.org',
        '@type': 'Occupation',
        name: career.name,
        description,
        occupationalCategory: career.family?.name,
        skills: (career.skills || []).map(skill => skill.name).join(', '),
        url: `https://edvanta.co/carreras/${career.slug}`,
      }, faqDeTextoDePerfil(textoDePerfil('carrera', career.slug))].filter(Boolean),
    });
  }, [career]);

  const skillGroups = useMemo(() => {
    const groups = {};
    for (const skill of career?.skills || []) {
      const type = skill.type || 'technical';
      if (!groups[type]) groups[type] = [];
      groups[type].push(skill);
    }
    return groups;
  }, [career]);

  if (loading) {
    return (
      <Pagina>
        <Pg><section className="s2"><div className="wrap"><Cargando filas={5} texto="Cargando la ficha de la carrera" /></div></section></Pg>
      </Pagina>
    );
  }

  if (error || !career) {
    return (
      <Pagina>
        <Pg>
          <section className="s2">
            <div className="wrap">
              <div className="s2h">
                <h1 className="ca-h1">No pudimos abrir esta carrera</h1>
                <p>{error || 'La ficha solicitada no está disponible.'}</p>
              </div>
              <div className="act">
                <Boton onClick={() => setReloadKey((v) => v + 1)}>Reintentar</Boton>
                <Boton tono="s" to="/carreras">Ir a Carreras</Boton>
              </div>
            </div>
          </section>
        </Pg>
      </Pagina>
    );
  }

  // Llegó por un nombre anterior de la carrera: a su dirección vigente.
  if (career.slug && career.slug !== slug) return <Navigate to={`/carreras/${career.slug}`} replace />;

  return (
    <Pagina>
      <Pg>
        <HeroeMarco
          migas={[...MIGAS, { label: career.name }]}
          carpeta="/img/recursos"
          foto="carreras"
          ancho={960}
          alto={768}
          alt="Profesional con bata blanca y brazos cruzados, sonriente, frente a un edificio de vidrio"
          icono={Compass}
          etiqueta={career.family?.name || 'Carrera farmacéutica'}
          talla="sm"
          titulo={career.name}
          lead={career.headline}
          acciones={(
            <>
              <Boton href="#habilidades">Ver habilidades</Boton>
              <Boton tono="s" href="#preparate">Cómo prepararme</Boton>
            </>
          )}
          ficha={paths.length ? { icono: GraduationCap, linea: 'Para prepararte', destacado: paths.length === 1 ? '1 ruta profesional' : `${paths.length} rutas profesionales` } : undefined}
        />

        <section className="s2 ca-corta">
          <div className="wrap ca-dos">
            <div>
              <h2>Qué es esta carrera</h2>
              {career.summary && <p>{career.summary}</p>}
              <p className="ca-parr">{career.what_it_is}</p>
            </div>
            <div className="ca-caja">
              <h2>Perfil recomendado</h2>
              <p>{career.recommended_profile}</p>
            </div>
          </div>
        </section>

        <section className="s2 ca-corta pl">
          <div className="wrap ca-dos">
            <div>
              <h2>Qué podrías hacer</h2>
              <Lista items={career.responsibilities || []} />
            </div>
            <div>
              <h2>Dónde se desarrolla</h2>
              <Lista items={career.workplaces || []} />
            </div>
          </div>
        </section>

        <section id="habilidades" className="s2 ca-corta">
          <div className="wrap">
            <Encabezado
              titulo="Habilidades que conviene desarrollar"
              desc="El nivel indica hasta dónde conviene avanzar para desempeñarte con autonomía creciente. No es un requisito de contratación ni una promesa de empleo."
            />
            <div className="ca-habs">
              {Object.entries(skillGroups).map(([type, skills]) => (
                <section key={type}>
                  <h3>{skillTypeLabels[type] || 'Otras habilidades'}</h3>
                  <dl>
                    {skills.map((skill) => (
                      <div key={skill.slug}>
                        <dt>{skill.name}<span>{levelLabels[skill.required_level] || skill.required_level}</span></dt>
                        {skill.description && <dd>{skill.description}</dd>}
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section id="preparate" className="s2 ca-corta te">
          <div className="wrap">
            <Encabezado titulo="Cómo empezar a prepararte" desc={career.entry_guidance} />
            {paths.length > 0 && (
              <Filas items={paths.map((path) => ({ id: path.id, to: `/rutas/${path.slug}`, titulo: path.name, desc: path.summary, meta: 'Ruta profesional' }))} />
            )}
            {courses.length > 0 ? (
              <div className="ca-sub">
                <h3>Cursos relacionados</h3>
                <Filas
                  nivel="h4"
                  items={courses.map((course) => ({
                    id: course.id,
                    to: rutaDeCurso(course),
                    titulo: course.title,
                    meta: descripcionDeCurso(course),
                  }))}
                />
              </div>
            ) : (
              <Vacio accion="Explorar el catálogo de cursos" to="/cursos">
                Todavía no tenemos cursos seleccionados para esta carrera. Los mostramos cuando se revisa su relación con estas habilidades.
              </Vacio>
            )}
          </div>
        </section>

        <TextoEditorial texto={textoDePerfil('carrera', career.slug)} />

        <Cierre titulo="Compara esta carrera con otras" desc="La orientación vocacional te toma tres preguntas y te sugiere áreas según lo que te gusta.">
          <Boton to="/orientacion-vocacional">Hacer la orientación</Boton>
          <Boton tono="s" to="/carreras">Ver Carreras</Boton>
        </Cierre>
        <section className="ca-aviso">
          <div className="wrap">
            <p>Contenido de orientación educativa. Las funciones y requisitos concretos pueden variar según país, empresa, producto y nivel de responsabilidad. Edvanta no garantiza contratación, salario ni resultados profesionales.</p>
          </div>
        </section>
      </Pg>
    </Pagina>
  );
}
