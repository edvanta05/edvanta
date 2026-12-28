/**
 * ============================================================
 *  /tutoriales — Videos cortos de cómo se usa el aula
 *
 *  Capturas de pantalla de la plataforma real, con personas de ejemplo
 *  y subtítulos. /tutoriales/:video abre ese video primero (así llegan
 *  los correos «Completa tu perfil»); los demás quedan debajo.
 * ============================================================
 */
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { Pagina, Pg } from '../components/edvanta/carrera';
import { RUTA_TUTORIALES, TUTORIALES, archivosDelTutorial } from '../data/edvanta/tutoriales';
import { updatePageSeo } from '../utils/seo';
import { trackEvent } from '../utils/analytics';
import '../styles/edvanta-tutoriales.css';

const SITIO = 'https://edvanta.co';
const DESCRIPCION = 'Videos de un minuto para completar tu perfil, encontrar colegas y enviar mensajes en el aula de Edvanta.';

function Video({ t, principal = false }) {
  const a = archivosDelTutorial(t.slug);
  return (
    <article className={principal ? 'tu-v tu-v1' : 'tu-v'} id={t.slug} aria-labelledby={`tu-${t.slug}`}>
      <div className="tu-marco">
        <video
          controls playsInline preload={principal ? 'metadata' : 'none'} poster={a.portada} width="1280" height="720"
          onPlay={() => trackEvent('tutorial_play', { video: t.slug })}
        >
          <source src={a.video} type="video/mp4" />
          <track kind="captions" src={a.subtitulos} srcLang="es" label="Español" default />
          Tu navegador no reproduce el video. <a href={a.video}>Descárgalo aquí</a>.
        </video>
      </div>
      <div className="tu-txt">
        <span className="tu-dur"><PlayCircle className="i" aria-hidden="true" />Video · {t.duracion}</span>
        {principal ? <h1 id={`tu-${t.slug}`}>{t.titulo}</h1> : <h2 id={`tu-${t.slug}`}>{t.titulo}</h2>}
        <p>{t.resumen}</p>
        <Link className="tu-bt" to={t.accion.ruta} onClick={() => trackEvent('tutorial_accion', { video: t.slug })}>
          {t.accion.texto}<ArrowRight className="i" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function Tutoriales() {
  const { video } = useParams();
  const primero = TUTORIALES.find((t) => t.slug === video) || TUTORIALES[0];
  const otros = TUTORIALES.filter((t) => t !== primero);

  useEffect(() => {
    updatePageSeo({
      title: `${primero.titulo} · Tutoriales del aula | Edvanta`,
      description: video ? primero.resumen : DESCRIPCION,
      canonical: `${SITIO}${RUTA_TUTORIALES}${video ? `/${primero.slug}` : ''}`,
      image: `${SITIO}${archivosDelTutorial(primero.slug).portada}`,
    });
  }, [primero, video]);

  return (
    <Pagina>
      <Pg className="tu">
        <div className="tu-in">
          <p className="tu-eti">Tutoriales del aula</p>
          <Video t={primero} principal />
          <section className="tu-mas" aria-labelledby="tu-mas-t">
            <h2 id="tu-mas-t">Más videos</h2>
            <div className="tu-lista">{otros.map((t) => <Video key={t.slug} t={t} />)}</div>
          </section>
          <p className="tu-ayuda">
            ¿Te quedó alguna duda? Escríbenos por{' '}
            <a href="https://wa.me/573006332244?text=Hola%2C%20equipo%20Edvanta.%20Necesito%20ayuda%20con%20el%20aula." target="_blank" rel="noopener noreferrer">WhatsApp al 300 633 2244</a>, en horario hábil.
          </p>
        </div>
      </Pg>
    </Pagina>
  );
}
