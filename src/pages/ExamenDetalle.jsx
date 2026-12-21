/**
 * /examenes/:slug — Examen interactivo con respuestas explicadas.
 *
 * La página es indexable: incluye el temario, todas las preguntas y una
 * clave de respuestas para estudiar. El examen se corrige en el navegador y
 * el avance se guarda solo en el dispositivo, sin datos personales.
 */

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { cortoDeComunidad } from '../lib/comunidades/seo';
import { BookOpen, ChevronRight, Timer, Users } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { ElegirModo, Encabezado } from '../components/estudio';
import { leerAvance } from '../lib/estudio/intento.js';
import ExamenInteractivo from '../components/examenes/ExamenInteractivo';
import QuizGrupal from '../components/examenes/QuizGrupal';
import { EXAMENES, examenPorSlug, examenRevisado, robotsDeExamen } from '../data/examenes';
import { getArticulo } from '../data/articulos';
import { updatePageSeo } from '../utils/seo';
import BotonesDeCompra from '../components/curso/BotonesDeCompra';

const SITIO = 'https://edvanta.co';

export default function ExamenDetalle() {
  const { slug } = useParams();
  const examen = examenPorSlug(slug);
  const [modo, setModo] = useState('estudio');
  const [fase, setFase] = useState('inicio');
  const [avance, setAvance] = useState(null);

  useEffect(() => {
    setModo('estudio');
    setFase('inicio');
  }, [slug]);

  // Al volver al inicio se ofrece continuar lo que quedó a medias.
  useEffect(() => {
    if (examen && fase === 'inicio') setAvance(leerAvance(examen));
  }, [examen, fase]);

  useEffect(() => {
    if (!examen) return undefined;
    const canonical = `${SITIO}${examen.ruta}`;
    return updatePageSeo({
      title: examen.seo.titulo,
      description: examen.seo.descripcion,
      canonical,
      type: 'website',
      robots: robotsDeExamen(examen.slug),
      keywords: [examen.titulo, `${examen.categoria} preguntas`, `${examen.categoria} examen`],
      jsonLdId: 'examen',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Quiz',
            name: examen.titulo,
            description: examen.seo.descripcion,
            url: canonical,
            inLanguage: 'es-CO',
            educationalLevel: examen.nivel,
            about: examen.temas,
            isPartOf: { '@type': 'WebSite', name: 'Edvanta', url: SITIO },
            publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
            hasPart: examen.preguntas.map((p) => ({
              '@type': 'Question',
              name: p.enunciado,
              acceptedAnswer: { '@type': 'Answer', text: p.opciones[p.correcta] },
            })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITIO}/` },
              { '@type': 'ListItem', position: 2, name: 'Exámenes', item: `${SITIO}/examenes` },
              { '@type': 'ListItem', position: 3, name: examen.titulo, item: canonical },
            ],
          },
        ],
      },
    });
  }, [examen]);

  if (!examen) {
    return (
      <div className="min-h-screen bg-white">
        <SiteHeader />
        <div className="flex min-h-[60vh] items-center justify-center px-4">
          <div className="max-w-md text-center">
            <h1 className="font-display text-2xl font-extrabold text-edvanta-blue">No encontramos este examen</h1>
            <p className="mt-3 text-sm leading-6 text-edvanta-muted">Puede que la dirección haya cambiado. Estos son los exámenes disponibles.</p>
            <Link to="/examenes" className="ed-btn ed-btn--primary mt-6 inline-flex">Ver exámenes</Link>
          </div>
        </div>
        <SiteFooter />
      </div>
    );
  }

  const revisado = examenRevisado(examen.slug);
  const relacionados = examen.articulos
    .map((s) => getArticulo(s))
    .filter(Boolean);
  const avanzados = EXAMENES.filter((e) => e.nivel === 'Avanzado' && e.slug !== examen.slug).slice(0, 4);
  const repaso = [
    ...relacionados.map((a) => [a.title, `/articulos/${a.slug}`, 'Artículo']),
    ...(examen.vademecum || []).map((v) => [v.nombre, v.ruta, 'Vademécum']),
    [examen.guia.nombre, examen.guia.ruta, 'Guía para profesionales'],
    ...(examen.comunidad ? [[`Grupo de apoyo de ${cortoDeComunidad(examen.comunidad)}`, `/comunidades/${examen.comunidad.slug}`, 'Comunidad gratuita para pacientes y cuidadores']] : []),
  ];

  const empezar = (continuar) => {
    if (!continuar) setAvance(null);
    setFase(!continuar && modo === 'grupo' ? 'grupo' : 'examen');
    window.scrollTo(0, 0);
  };
  const salir = () => { setFase('inicio'); window.scrollTo(0, 0); };
  const respondidas = avance ? Object.keys(avance.respuestas).length : 0;

  return (
    <div className="es min-h-screen">
      <SiteHeader />
      <main>
        {fase === 'inicio' ? (
          <Encabezado
            migas={[['Inicio', '/'], ['Exámenes', '/examenes'], [examen.titulo]]}
            etiqueta={examen.categoria}
            titulo={examen.titulo}
            texto={examen.descripcion}
            datos={[`${examen.preguntas.length} preguntas`, examen.duracion, `Nivel ${examen.nivel.toLowerCase()}`]}
            nota={revisado ? 'Práctica educativa: no genera certificado ni reemplaza la evaluación de un curso.' : 'Revisión clínica pendiente.'}
          >
            <div className="es-tarjeta es-inicio">
              <ElegirModo
                valor={modo}
                onCambio={setModo}
                modos={[
                  { id: 'estudio', titulo: 'Estudio', texto: 'Ves la explicación después de cada respuesta.', Icono: BookOpen },
                  { id: 'simulacro', titulo: 'Simulacro', texto: `${examen.duracion} y corrección al final.`, Icono: Timer },
                  { id: 'grupo', titulo: 'En grupos', texto: 'Por turnos, con puntaje para cada equipo.', Icono: Users },
                ]}
              />
              {avance && <button type="button" className="es-boton es-boton--ancho" onClick={() => empezar(true)}>Continuar ({respondidas} de {avance.ids.length} respondidas)</button>}
              <button type="button" className={`es-boton es-boton--ancho ${avance ? 'es-boton--suave' : ''}`} onClick={() => empezar(false)}>{avance ? 'Empezar de nuevo' : 'Empezar examen'}</button>
            </div>
          </Encabezado>
        ) : (
          <section className="es-lectura es-cuerpo">
            <h1 className="font-display text-xl font-bold text-edvanta-deep">{examen.titulo}</h1>
            {fase === 'examen'
              ? <ExamenInteractivo key={examen.slug} examen={examen} modo={modo} avance={avance} onSalir={salir} />
              : (
                <>
                  <button type="button" className="es-boton es-boton--texto my-2 -ml-2.5" onClick={salir}>Volver al inicio</button>
                  <QuizGrupal examen={examen} />
                </>
              )}
          </section>
        )}

        {fase === 'inicio' && (
          <div className="es-lectura es-cuerpo">
            <section className="es-seccion">
              <h2>Qué evalúa</h2>
              <div className="es-prosa">{examen.introduccion.map((p) => <p key={p}>{p}</p>)}</div>
              <ul className="es-temas">{examen.temas.map((t) => <li key={t}>{t}</li>)}</ul>
            </section>

            <section className="es-seccion">
              <h2>Para repasar</h2>
              <ul className="es-enlaces">
                {repaso.map(([t, u, tipo]) => (
                  <li key={u}><Link to={u}><span>{t}<small>{tipo}</small></span><ChevronRight size={18} aria-hidden="true" /></Link></li>
                ))}
              </ul>
            </section>

            <section className="es-seccion es-curso">
              <h2><Link to={examen.curso.ruta} className="hover:underline">{examen.curso.nombre}</Link></h2>
              <p>Estudia el tema completo y obtén tu certificado verificable.</p>
              <BotonesDeCompra cursoUrl={examen.curso.ruta} origen="examen_resultado" extra={{ examen: examen.slug }} compacto className="mt-4" />
            </section>

            <section className="es-seccion">
              <h2>Respuestas y dudas</h2>
              <details className="es-plegable">
                <summary>Ver la clave de respuestas y explicaciones</summary>
                <ol className="grid gap-5">
                  {examen.preguntas.map((p, i) => (
                    <li key={p.id}>
                      <p className="font-semibold text-edvanta-deep">{i + 1}. {p.enunciado}</p>
                      <p className="mt-1"><strong>Respuesta:</strong> {p.opciones[p.correcta]}</p>
                      <p className="mt-1">{p.explicacion}</p>
                      <p className="es-fuente mt-1">Fuente: {p.fuente}</p>
                    </li>
                  ))}
                </ol>
              </details>
              {(examen.faq || []).map(([q, a]) => (
                <details key={q} className="es-plegable"><summary>{q}</summary><p>{a}</p></details>
              ))}
            </section>

            {avanzados.length > 0 && (
              <section className="es-seccion">
                <h2>Más exámenes avanzados</h2>
                <ul className="es-enlaces">
                  {avanzados.map((e) => (
                    <li key={e.slug}><Link to={e.ruta}><span>{e.titulo}<small>{e.categoria}</small></span><ChevronRight size={18} aria-hidden="true" /></Link></li>
                  ))}
                </ul>
              </section>
            )}

            {examen.fuentes?.length > 0 && (
              <section className="es-seccion">
                <h2>Referencias</h2>
                <ol className="es-refs">
                  {examen.fuentes.map((f) => <li key={f.url}><a href={f.url} target="_blank" rel="noopener noreferrer">{f.texto}</a></li>)}
                </ol>
              </section>
            )}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
