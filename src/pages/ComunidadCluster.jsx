/**
 * ============================================================
 *  /comunidad/temas/:area — Guías y webinars de un área
 * ============================================================
 */

import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { BookOpenText, MessagesSquare, Video } from 'lucide-react';
import { Boton, HeroeMarco } from '../components/edvanta/instituciones';
import { Encabezado, Filas, Numerada, Pagina, Pg, Preguntas } from '../components/edvanta/carrera';
import { CierreDePublico, filaDeTema, filaDeWebinar, fotoDeCluster, publicoCorto } from '../components/edvanta/comunidadWebinars';
import { clusterPorSlug, temasDeCluster, webinarsDeCluster, rutaTema } from '../data/edvanta/comunidadWebinars';
import { updatePageSeo } from '../utils/seo';
import NotFound from './NotFound';

const PASOS = [
  { titulo: 'Elige una tarea', desc: 'Empieza por el problema que tienes esta semana.' },
  { titulo: 'Aplica un paso', desc: 'Prueba una acción concreta con un paciente, un formato o un proceso.' },
  { titulo: 'Documenta', desc: 'Anota qué hiciste y qué cambió.' },
  { titulo: 'Comparte', desc: 'Lleva la duda o el resultado a la comunidad o a una sesión en vivo.' },
];

const PREGUNTAS = [
  { q: '¿Estas guías reemplazan un protocolo o un curso?', a: 'No. Son guías educativas de Edvanta. Un protocolo se adapta a tu institución y un curso ordena la práctica con casos y evaluación. No sustituyen el criterio del equipo tratante.' },
  { q: '¿Puedo aplicar esto en mi institución?', a: 'Puedes usar las ideas como punto de partida. Para llevarlas a un servicio con pacientes, revisa la normativa local y valida el cambio con tu equipo y tus jefaturas.' },
  { q: '¿Los contenidos son consejo clínico individual?', a: 'No. Son contenido educativo y profesional. No indican dosis, no diagnostican y no reemplazan la valoración de un paciente concreto.' },
];

const SITIO = 'https://edvanta.co';

export default function ComunidadCluster() {
  const { cluster: slug } = useParams();
  const cluster = clusterPorSlug(slug);
  const temas = cluster ? temasDeCluster(cluster.slug) : [];
  const webinars = cluster ? webinarsDeCluster(cluster.slug) : [];

  useEffect(() => {
    if (!cluster) return;
    updatePageSeo({
      title: `${cluster.nombre} | Comunidad Edvanta`,
      description: cluster.descripcion.slice(0, 158),
      canonical: `${SITIO}/comunidad/temas/${cluster.slug}`,
      image: `${SITIO}/img/og-edvanta.png`,
      jsonLdId: `cluster-${cluster.slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: cluster.nombre,
        description: cluster.descripcion,
        url: `${SITIO}/comunidad/temas/${cluster.slug}`,
        inLanguage: 'es-CO',
        hasPart: temas.map((t) => ({ '@type': 'Article', name: t.titulo, url: `${SITIO}${rutaTema(t)}` })),
      },
    });
  }, [cluster, temas]);

  if (!cluster) return <NotFound />;

  return (
    <Pagina>
      <Pg>
        <HeroeMarco
          {...fotoDeCluster(cluster)}
          migas={[
            { label: 'Inicio', to: '/' },
            { label: 'Comunidad', to: '/comunidad' },
            { label: 'Temas', to: '/comunidad/temas' },
            { label: cluster.corto },
          ]}
          icono={MessagesSquare}
          etiqueta={publicoCorto(cluster.publico)}
          talla="sm"
          titulo={cluster.nombre}
          lead={cluster.promesa}
          acciones={(
            <>
              <Boton to="/comunidad#unirme">Unirme a la comunidad</Boton>
              <Boton tono="s" to={cluster.curso}>Ver formación del área</Boton>
            </>
          )}
          puntos={[
            { icono: BookOpenText, texto: temas.length === 1 ? '1 guía' : `${temas.length} guías` },
            ...(webinars.length ? [{ icono: Video, texto: webinars.length === 1 ? '1 webinar' : `${webinars.length} webinars` }] : []),
          ]}
        />

        <section className="s2 ca-corta">
          <div className="wrap">
            <Encabezado titulo="Guías del área" desc={cluster.descripcion} />
            <Filas items={temas.map(filaDeTema)} />
          </div>
        </section>

        {webinars.length > 0 && (
          <section className="s2 ca-corta pl">
            <div className="wrap">
              <Encabezado titulo="Webinars del área" desc="Inscríbete y te avisamos cuando se confirme la fecha.">
                <Boton tono="s" to="/webinars">Ver todos los webinars</Boton>
              </Encabezado>
              <Filas items={webinars.map(filaDeWebinar)} />
            </div>
          </section>
        )}

        <section className="s2 ca-corta">
          <div className="wrap ca-dos">
            <div>
              <h2>Cómo usar estas guías</h2>
              <Numerada items={PASOS} />
            </div>
            <div>
              <h2>Preguntas frecuentes</h2>
              <Preguntas items={PREGUNTAS} />
            </div>
          </div>
        </section>

        <CierreDePublico publico={cluster.publico} origen={`cluster-${cluster.slug}`} />
      </Pg>
    </Pagina>
  );
}
