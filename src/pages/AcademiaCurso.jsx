/**
 * ============================================================
 *  AcademiaCurso.jsx — /academia/curso/:slug
 *
 *  La página de un curso de la Academia Feliz Sin Tiroides: qué es,
 *  la inscripción, el temario con el avance, para quién es y quién lo
 *  prepara.
 *
 *  Los cursos de la Academia son gratuitos y no expiden certificado:
 *  la página no promete uno.
 * ============================================================
 */

import { useEffect, useState } from 'react';
import { Link, useParams, Navigate, useNavigate } from 'react-router-dom';
import { Check, Clock, Gift, GraduationCap, ListVideo, Play, UserRound } from 'lucide-react';
import FstHeader from '../components/fst/FstHeader';
import FstFooter from '../components/fst/FstFooter';
import { AvisoSalud, Boton, Cabeza, Heroe, Icono, Pg } from '../components/programas/Piezas';
import { useAuth } from '../context/AuthContext';
import { updatePageSeo } from '../utils/seo';

const FOTO = '/img/fotos/contigo-madre-e-hija-con-tableta-800.webp';

const PARA_QUIEN = [
  'Pacientes con una condición tiroidea que quieren entenderla mejor.',
  'Familias y cuidadores que acompañan el tratamiento.',
  'Quien acaba de recibir un diagnóstico y no sabe por dónde empezar.',
  'Quien quiere preparar mejor sus preguntas para la consulta.',
];

/** «Karla Hernández | Química farmacéutica» → nombre y cargo. */
const partesDe = (instructor) => {
  const [nombre, ...resto] = String(instructor || '').split('|').map((t) => t.trim());
  return { nombre, cargo: resto.join(' · ') };
};

export default function AcademiaCurso() {
  const { slug } = useParams();
  const { user, academiaApi: api } = useAuth();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [enrolled, setEnrolled] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  useEffect(() => {
    fetch(`/api/academia/courses/${slug}`)
      .then(r => r.json())
      .then(d => {
        if (d.error) return setLoading(false);
        setCourse(d.course);
        setModules(d.modules || []);
        setLessons(d.lessons || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    if (!user || !course) return;
    api(`/api/academia/progress/${course.id}`)
      .then(d => setProgress(d.progress || []))
      .catch(() => {});
    api('/api/academia/my-courses')
      .then(d => {
        const found = (d.courses || []).find(c => c.id === course.id);
        setEnrolled(!!found);
      })
      .catch(() => {});
  }, [user, course, api]);

  useEffect(() => {
    if (!course) return;
    return updatePageSeo({
      title: `${course.title} | Academia Feliz Sin Tiroides`,
      description: course.description?.substring(0, 155) || `Curso gratuito de ${course.category}`,
      canonical: `https://edvanta.co/academia/curso/${course.slug}`,
      image: course.cover_image,
      type: 'website',
      keywords: ['curso de tiroides', 'autocuidado de la tiroides', 'hipotiroidismo', 'educación tiroidea'],
      jsonLdId: 'academy-course',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: course.title,
        description: course.description,
        url: `https://edvanta.co/academia/curso/${course.slug}`,
        image: course.cover_image,
        isAccessibleForFree: true,
        provider: {
          '@type': 'Organization',
          name: 'Edvanta',
          url: 'https://edvanta.co',
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'online',
          courseWorkload: course.duration,
          instructor: course.instructor ? {
            '@type': 'Person',
            name: course.instructor,
          } : undefined,
        },
      },
    });
  }, [course]);

  const handleEnroll = async () => {
    if (!user) { navigate('/academia?login=1'); return; }
    setEnrolling(true);
    setError('');
    try {
      await api('/api/academia/enroll', {
        method: 'POST',
        body: JSON.stringify({ course_id: course.id }),
      });
      setEnrolled(true);
    } catch (e) {
      setError(e.message || 'No pudimos inscribirte. Inténtalo otra vez.');
    }
    setEnrolling(false);
  };

  if (loading) return <div className="min-h-screen bg-white"><FstHeader /><main><Pg><p className="pr-carga wrap" role="status">Cargando el curso…</p></Pg></main><FstFooter /></div>;
  if (!course) return <Navigate to="/academia" replace />;

  const completedIds = new Set(progress.filter(p => p.completed_at).map(p => p.lesson_id));
  const totalLessons = lessons.length;
  const completedLessons = lessons.filter(l => completedIds.has(l.id)).length;
  const progressPct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const siguiente = lessons.find(l => !completedIds.has(l.id)) || lessons[0];
  const continueLink = siguiente ? `/academia/curso/${course.slug}/clase/${siguiente.id}` : null;

  const instructor = partesDe(course.instructor);
  const esKarla = /karla/i.test(instructor.nombre);
  const clases = `${totalLessons} ${totalLessons === 1 ? 'clase' : 'clases'}`;
  const conClases = modules.filter((m) => lessons.some((l) => l.module_id === m.id));

  // La acción del curso: inscribirse o, ya inscrita la persona, seguir.
  const acciones = enrolled ? (
    <>
      {continueLink && <Boton to={continueLink}>{completedLessons > 0 ? 'Continuar' : 'Empezar el curso'}</Boton>}
      <Boton to="/academia/mis-cursos" tono="s">Mis cursos</Boton>
    </>
  ) : (
    <>
      <Boton onClick={handleEnroll} disabled={enrolling}>{enrolling ? 'Inscribiendo…' : 'Inscribirme gratis'}</Boton>
      {continueLink && <Boton to={continueLink} tono="s">Ver la primera clase</Boton>}
    </>
  );
  const aviso = error && <p className="pr-error" role="alert">{error}</p>;

  return (
    <div className="min-h-screen bg-white">
      <FstHeader />
      <main>
        <Pg>
          <Heroe
            imagen={{
              src: course.cover_image || FOTO,
              respaldo: FOTO,
              ancho: 800, alto: 450, alt: '',
            }}
            ficha={{ icono: Gift, linea: 'Con tu cuenta', destacado: 'Curso gratuito' }}
            migas={[{ to: '/feliz-sin-tiroides', label: 'Feliz Sin Tiroides' }, { to: '/academia', label: 'Academia' }, { label: course.title }]}
            icono={GraduationCap}
            etiqueta={course.category || 'Academia'}
            titulo={course.title}
            talla="sm"
            lead={course.description}
            acciones={acciones}
            puntos={[
              { icono: Clock, texto: course.duration || 'A tu ritmo' },
              !/clases/.test(course.duration || '') && { icono: ListVideo, texto: `${clases} en video` },
              instructor.nombre && { icono: UserRound, texto: instructor.nombre },
            ].filter(Boolean)}
          >
            {aviso}
          </Heroe>

          {lessons.length > 0 && (
            <section id="temario" className="s2 dr1">
              <div className="wrap">
                <aside>
                  <Cabeza titulo="Contenido del curso">
                    {`${conClases.length} ${conClases.length === 1 ? 'módulo' : 'módulos'} y ${clases} en video, para ver desde el celular o el computador.`}
                  </Cabeza>
                  <div>
                    {user && enrolled ? (
                      <>
                        <div className="pr-av" role="progressbar" aria-label="Tu progreso" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progressPct}>
                          <i style={{ width: `${progressPct}%` }} />
                        </div>
                        <p className="pr-pie">{completedLessons} de {totalLessons} clases completadas</p>
                      </>
                    ) : (
                      <p>Inscríbete para guardar tu avance y retomar donde quedaste.</p>
                    )}
                    {course.channel_url && (
                      <a className="lk" href={course.channel_url} target="_blank" rel="noopener noreferrer">Ver el canal en YouTube</a>
                    )}
                  </div>
                </aside>
                <div className="pr-mods">
                  {conClases.map((mod, i) => (
                    <div key={mod.id}>
                      <h3><i>{i + 1}</i>{mod.title}</h3>
                      <ul>
                        {lessons.filter((l) => l.module_id === mod.id).map((lesson) => {
                          const hecha = completedIds.has(lesson.id);
                          return (
                            <li key={lesson.id}>
                              <Link to={`/academia/curso/${course.slug}/clase/${lesson.id}`} className={hecha ? 'ya' : undefined}>
                                <Icono de={hecha ? Check : Play} />
                                <span>{lesson.title}{hecha && <span className="pr-fuera"> (completada)</span>}</span>
                                {lesson.duration_min > 0 && <small>{lesson.duration_min} min</small>}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          <section className="s2 pl">
            <div className="wrap pr-dos pr-dos--par">
              <div>
                <Cabeza titulo="¿A quién está dirigido?" />
                <ul className="pr-si">
                  {PARA_QUIEN.map((t) => <li key={t}><Icono de={Check} />{t}</li>)}
                </ul>
              </div>
              {instructor.nombre && (
                <div>
                  <Cabeza titulo="Quién lo prepara" />
                  <div className="pr-autora">
                    {esKarla && <img src="/img/karla-real.jpg" alt={`Retrato de ${instructor.nombre}`} width="112" height="112" loading="lazy" />}
                    <div>
                      <h3>{instructor.nombre}</h3>
                      {instructor.cargo && <small>{instructor.cargo}</small>}
                      {esKarla && (
                        <p>Química farmacéutica y paciente tiroidectomizada. Creó Feliz Sin Tiroides para explicar en lenguaje claro lo que de verdad importa en el cuidado de la tiroides.</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          <AvisoSalud titulo="Descargo educativo">
            este curso tiene fines educativos e informativos. No sustituye la consulta, diagnóstico ni tratamiento médico.
          </AvisoSalud>
        </Pg>
      </main>
      <FstFooter />
    </div>
  );
}
