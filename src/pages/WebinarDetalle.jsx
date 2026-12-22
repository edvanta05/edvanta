/**
 * ============================================================
 *  /webinars/:slug — Una sesión
 * ============================================================
 */

import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CalendarClock, Clock, MonitorPlay, Video } from 'lucide-react';
import { Boton, HeroeMarco } from '../components/edvanta/instituciones';
import { Encabezado, Filas, Lista, Numerada, Pagina, Pg, Preguntas } from '../components/edvanta/carrera';
import { CierreDePublico, filaDeTema, filaDeWebinar, fotoDeCluster, publicoCorto } from '../components/edvanta/comunidadWebinars';
import { BotonWhatsApp } from '../components/edvanta/embudo';
import {
  PUBLICOS, TEMAS, clusterPorSlug, webinarPorSlug, webinarsRelacionados, rutaWebinar,
} from '../data/edvanta/comunidadWebinars';
import { PREGUNTAS_DE_SESION, fechaDeSesion } from '../lib/agendaWebinars';
import { updatePageSeo } from '../utils/seo';
import { trackEvent } from '../utils/analytics';
import NotFound from './NotFound';

const SITIO = 'https://edvanta.co';

const minutosDe = (duracion) => {
  const n = Number(String(duracion).match(/\d+/)?.[0] || 60);
  return `PT${n}M`;
};

export default function WebinarDetalle() {
  const { slug } = useParams();
  const webinar = webinarPorSlug(slug);
  const cluster = webinar ? clusterPorSlug(webinar.cluster) : null;
  const relacionados = webinar ? webinarsRelacionados(webinar, 3) : [];
  const temas = webinar ? (webinar.temas || []).map((s) => TEMAS.find((t) => t.slug === s)).filter(Boolean) : [];

  useEffect(() => {
    if (!webinar) return;
    updatePageSeo({
      title: webinar.seoTitle,
      description: webinar.descripcion,
      canonical: `${SITIO}${rutaWebinar(webinar)}`,
      image: `${SITIO}/img/og-edvanta.png`,
      type: 'article',
      jsonLdId: `webinar-${webinar.slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Course',
            name: webinar.titulo,
            description: webinar.descripcion,
            url: `${SITIO}${rutaWebinar(webinar)}`,
            inLanguage: 'es-CO',
            educationalLevel: webinar.nivel,
            timeRequired: minutosDe(webinar.duracion),
            provider: { '@type': 'Organization', name: 'Edvanta', url: SITIO },
            audience: { '@type': 'Audience', audienceType: PUBLICOS[webinar.publico]?.nombre },
            about: cluster?.nombre,
          },
          {
            '@type': 'FAQPage',
            mainEntity: PREGUNTAS_DE_SESION.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITIO },
              { '@type': 'ListItem', position: 2, name: 'Webinars', item: `${SITIO}/webinars` },
              { '@type': 'ListItem', position: 3, name: webinar.titulo, item: `${SITIO}${rutaWebinar(webinar)}` },
            ],
          },
        ],
      },
    });
  }, [webinar, cluster]);

  if (!webinar) return <NotFound />;

  const institucional = webinar.publico === 'institucion';
  const paciente = webinar.publico === 'paciente';
  const registro = institucional ? '/unete/instituciones' : paciente ? '/unete/pacientes' : '/unete/profesionales?area=webinars';
  const etiquetaRegistro = institucional ? 'Solicitar esta sesión para mi institución' : 'Recibir el aviso de la próxima fecha';
  const fecha = fechaDeSesion(webinar.fecha);
  const mensajeWhatsApp = `Hola, equipo Edvanta. Me interesa el webinar "${webinar.titulo}" y quiero saber cuándo será la próxima sesión.`;

  const registrar = () => trackEvent('webinar_registro_click', { webinar: webinar.slug, publico: webinar.publico });

  return (
    <Pagina>
      <Pg>
        <HeroeMarco
          {...fotoDeCluster(cluster)}
          migas={[
            { label: 'Inicio', to: '/' },
            { label: 'Comunidad', to: '/comunidad' },
            { label: 'Webinars', to: '/webinars' },
            { label: 'Sesión' },
          ]}
          icono={Video}
          etiqueta={`Webinar · ${publicoCorto(webinar.publico)}`}
          talla="sm"
          titulo={webinar.titulo}
          lead={webinar.promesa}
          acciones={(
            <>
              <Boton to={registro} onClick={registrar}>{institucional ? 'Pedir esta sesión' : 'Avísame de la fecha'}</Boton>
              <Boton tono="s" href="#agenda">Ver la agenda</Boton>
            </>
          )}
          puntos={[
            { icono: CalendarClock, texto: fecha.texto },
            { icono: Clock, texto: webinar.duracion },
            { icono: MonitorPlay, texto: webinar.modalidad },
          ]}
        />

        <section className="s2 ca-corta">
          <div className="wrap ca-dos ca-dos--texto">
            <article className="ca-texto">
              <section>
                <h2>Qué vas a aprender</h2>
                <Lista items={webinar.aprendizajes} />
              </section>
              <section>
                <h2>A quién está dirigido</h2>
                <Lista items={webinar.dirigidoA} dos />
              </section>
              <section id="agenda">
                <h2>Agenda prevista</h2>
                <Numerada items={webinar.agenda} />
              </section>
              <section>
                <h2>Quién dirige la sesión</h2>
                <p>
                  <strong>Karla Hernández.</strong> Química farmacéutica clínica de la Universidad del Atlántico, autora y
                  revisora de contenido de Edvanta. Dirige la formación de Edvanta y la comunidad de químicos farmacéuticos.{' '}
                  <Link className="ca-ul" to="/autores/karla-hernandez">Ver perfil</Link>.
                </p>
              </section>
              <section>
                <h2>Preguntas frecuentes</h2>
                <Preguntas items={PREGUNTAS_DE_SESION} />
              </section>
            </article>

            <aside className="ca-lado" aria-label="Resumen de la sesión">
              <div className="ca-caja">
                <h2>Resumen de la sesión</h2>
                <dl className="ca-dat">
                  <div><dt>Fecha</dt><dd>{fecha.pasada ? `Se realizó el ${fecha.texto}` : fecha.texto}</dd></div>
                  <div><dt>Duración</dt><dd>{webinar.duracion}</dd></div>
                  <div><dt>Modalidad</dt><dd>{webinar.modalidad}</dd></div>
                  <div><dt>Nivel</dt><dd>{webinar.nivel}</dd></div>
                  <div><dt>Área</dt><dd>{cluster?.corto}</dd></div>
                  <div><dt>Público</dt><dd>{PUBLICOS[webinar.publico]?.corto}</dd></div>
                </dl>
                <div className="act">
                  <Boton to={registro} onClick={registrar}>{etiquetaRegistro}</Boton>
                  <BotonWhatsApp mensaje={mensajeWhatsApp} origen={`webinar-${webinar.slug}`} className="ca-wa">Escribir por WhatsApp</BotonWhatsApp>
                </div>
                <p>Al inscribirte recibes el aviso y los recursos previos. No se cobra nada hasta que la sesión tenga condiciones confirmadas.</p>
              </div>
              <Link className="ca-ul ca-ul--solo" to={webinar.curso.to}>{webinar.curso.label}</Link>
            </aside>
          </div>
        </section>

        {temas.length > 0 && (
          <section className="s2 ca-corta pl">
            <div className="wrap">
              <Encabezado titulo="Antes de la sesión" desc="Lee la guía del tema y llega con una pregunta concreta, sin datos de pacientes.">
                <Boton tono="s" to="/comunidad/temas">Ver todas las guías</Boton>
              </Encabezado>
              <Filas items={temas.map(filaDeTema)} />
            </div>
          </section>
        )}

        {relacionados.length > 0 && (
          <section className="s2 ca-corta">
            <div className="wrap">
              <Encabezado titulo="Otras sesiones">
                <Boton tono="s" to="/webinars">Ver todos los webinars</Boton>
              </Encabezado>
              <Filas items={relacionados.map(filaDeWebinar)} />
            </div>
          </section>
        )}

        <CierreDePublico publico={webinar.publico} origen={`webinar-${webinar.slug}`} />
      </Pg>
    </Pagina>
  );
}
