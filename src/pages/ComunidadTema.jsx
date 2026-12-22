/**
 * ============================================================
 *  /comunidad/temas/:area/:tema — Una guía
 * ============================================================
 */

import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BarChart3, BookOpenText, Clock, X } from 'lucide-react';
import { Boton, HeroeMarco } from '../components/edvanta/instituciones';
import { Encabezado, Filas, Lista, Numerada, Pagina, Pg, Preguntas } from '../components/edvanta/carrera';
import { CierreDePublico, filaDeTema, filaDeWebinar, fotoDeCluster, publicoCorto } from '../components/edvanta/comunidadWebinars';
import {
  PUBLICOS, clusterPorSlug, temaPorSlug, temasRelacionados, webinarsDelTema, rutaTema, rutaWebinar,
} from '../data/edvanta/comunidadWebinars';
import { updatePageSeo } from '../utils/seo';
import { trackEvent } from '../utils/analytics';
import NotFound from './NotFound';

const SECCIONES = [
  ['problema', 'El problema que resuelve'],
  ['aprender', 'Lo que vas a aprender'],
  ['aplicar', 'Cómo aplicarlo en tu trabajo'],
  ['errores', 'Errores que conviene evitar'],
  ['preguntas', 'Preguntas frecuentes'],
];

const SITIO = 'https://edvanta.co';

export default function ComunidadTema() {
  const { cluster: clusterSlug, tema: temaSlug } = useParams();
  const tema = temaPorSlug(clusterSlug, temaSlug);
  const cluster = tema ? clusterPorSlug(tema.cluster) : null;

  useEffect(() => {
    if (!tema) return;
    updatePageSeo({
      title: tema.seoTitle,
      description: tema.descripcion,
      canonical: `${SITIO}${rutaTema(tema)}`,
      image: `${SITIO}/img/og-edvanta.png`,
      type: 'article',
      jsonLdId: `tema-${tema.slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Article',
            headline: tema.titulo,
            description: tema.descripcion,
            url: `${SITIO}${rutaTema(tema)}`,
            inLanguage: 'es-CO',
            articleSection: cluster?.nombre,
            author: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
            publisher: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
            about: [cluster?.nombre, 'Química farmacéutica', 'Educación continua'].filter(Boolean),
            audience: { '@type': 'Audience', audienceType: PUBLICOS[tema.publico]?.nombre },
          },
          {
            '@type': 'FAQPage',
            mainEntity: tema.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITIO },
              { '@type': 'ListItem', position: 2, name: 'Comunidad', item: `${SITIO}/comunidad` },
              { '@type': 'ListItem', position: 3, name: cluster?.corto || 'Temas', item: cluster ? `${SITIO}/comunidad/temas/${cluster.slug}` : `${SITIO}/comunidad/temas` },
              { '@type': 'ListItem', position: 4, name: tema.titulo, item: `${SITIO}${rutaTema(tema)}` },
            ],
          },
        ],
      },
    });
  }, [tema, cluster]);

  if (!tema || !cluster) return <NotFound />;

  const webinars = webinarsDelTema(tema);
  const relacionados = temasRelacionados(tema, 3);
  const esPaciente = tema.publico === 'paciente';

  const clicCta = (origen) => trackEvent('tema_cta_click', { tema: tema.slug, origen, publico: tema.publico });

  return (
    <Pagina>
      <Pg>
        <HeroeMarco
          {...fotoDeCluster(cluster)}
          migas={[
            { label: 'Inicio', to: '/' },
            { label: 'Comunidad', to: '/comunidad' },
            { label: 'Temas', to: '/comunidad/temas' },
            { label: cluster.corto, to: `/comunidad/temas/${cluster.slug}` },
            { label: 'Guía' },
          ]}
          icono={BookOpenText}
          etiqueta={publicoCorto(tema.publico)}
          talla="sm"
          titulo={tema.titulo}
          lead={tema.promesa}
          acciones={(
            <>
              {webinars[0]
                ? <Boton to={rutaWebinar(webinars[0])} onClick={() => clicCta('hero_webinar')}>Ver el webinar relacionado</Boton>
                : <Boton to="/webinars" onClick={() => clicCta('hero_webinars')}>Ver los webinars</Boton>}
              <Boton tono="s" to="/comunidad" onClick={() => clicCta('hero_comunidad')}>Unirme a la comunidad</Boton>
            </>
          )}
          puntos={[{ icono: BarChart3, texto: tema.nivel }, { icono: Clock, texto: `${tema.minutos} min` }]}
        />

        <section className="s2 ca-corta">
          <div className="wrap ca-dos ca-dos--texto">
            <article className="ca-texto">
              <div className="ca-nota ca-nota--alto" role="note">
                <p>
                  <strong>Contenido educativo.</strong> No es consejo clínico individual, no indica dosis ni reemplaza la
                  valoración de un paciente. Aplica las ideas según la normativa y el protocolo de tu institución.
                </p>
              </div>
              <section id="problema">
                <h2>{SECCIONES[0][1]}</h2>
                <p>{tema.problema}</p>
              </section>
              <section id="aprender">
                <h2>{SECCIONES[1][1]}</h2>
                <Lista items={tema.aprender} />
              </section>
              <section id="aplicar">
                <h2>{SECCIONES[2][1]}</h2>
                <Numerada items={tema.aplicar} />
              </section>
              <section id="errores">
                <h2>{SECCIONES[3][1]}</h2>
                <Lista items={tema.errores} icono={X} className="ca-chk--no" />
              </section>
              <section id="preguntas">
                <h2>{SECCIONES[4][1]}</h2>
                <Preguntas items={tema.faq} />
              </section>
            </article>

            <aside className="ca-lado" aria-label="Sobre esta guía">
              <nav className="ca-caja ca-indice" aria-label="En esta guía">
                <h2>En esta guía</h2>
                <ul>{SECCIONES.map(([id, t]) => <li key={id}><a href={`#${id}`}>{t}</a></li>)}</ul>
              </nav>
              <div className="ca-caja ca-caja--teal">
                <h2>Siguiente paso</h2>
                <p>
                  {esPaciente
                    ? 'Recursos gratuitos y educación clara para pacientes y cuidadores.'
                    : tema.publico === 'institucion'
                      ? 'Una propuesta armada con las brechas y los perfiles de tu equipo.'
                      : 'Formación con casos, evaluación y certificado verificable cuando completas el curso.'}
                </p>
                <div className="act"><Boton to={tema.curso.to} onClick={() => clicCta('sidebar_curso')}>{tema.curso.label}</Boton></div>
                {tema.articulo && <Link className="ca-ul ca-ul--solo" to={`/articulos/${tema.articulo}`}>Leer el artículo relacionado</Link>}
              </div>
              <p className="ca-firma">Guía editorial de Edvanta. Autor: equipo editorial. Última revisión: 2026.</p>
            </aside>
          </div>
        </section>

        {relacionados.length > 0 && (
          <section className="s2 ca-corta pl">
            <div className="wrap">
              <Encabezado titulo="Temas relacionados">
                <Boton tono="s" to="/comunidad/temas">Ver todas las guías</Boton>
              </Encabezado>
              <Filas items={relacionados.map(filaDeTema)} />
            </div>
          </section>
        )}

        {webinars.length > 0 && (
          <section className="s2 ca-corta">
            <div className="wrap">
              <Encabezado titulo="Webinars sobre este tema" desc="Inscríbete y te avisamos cuando se confirme la fecha." />
              <Filas items={webinars.map(filaDeWebinar)} />
            </div>
          </section>
        )}

        {/* Las guías para profesionales ya cierran con el bloque de cursos del pie. */}
        {tema.publico !== 'profesional' && <CierreDePublico publico={tema.publico} origen={`tema-${tema.slug}`} />}
      </Pg>
    </Pagina>
  );
}
