/**
 * La apertura del inicio: título, una línea y un solo botón, «Estudiar
 * gratis». Es baja a propósito, para que las filas de cursos se vean en la
 * primera pantalla.
 *
 * El build escribe este mismo HTML (aperturaDelInicio, en
 * scripts/lib/enlaces-del-inicio.mjs) y una prueba compara los dos: si
 * cambias la estructura aquí, cámbiala allá.
 */
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { APERTURA, MEDIA_SIN_FOTO, SIN_FOTO, TRAZO } from '../data/edvanta/heroInicio';
import { trackEvent } from '../utils/analytics';

export default function AperturaInicio() {
  const { imagen: im, titulo: [antes, lavanda, subrayada], texto, boton: [accion, destino] } = APERTURA;
  return (
    <section id="inicio" className="apt" data-sin-revelado="">
      <picture>
        <source media={MEDIA_SIN_FOTO} srcSet={SIN_FOTO} />
        <img className="ph" src={im.src} srcSet={im.srcSet} sizes={im.sizes} width={im.ancho} height={im.alto} alt={im.alt} fetchpriority="high" />
      </picture>
      <div className="wrap">
        <div className="tx">
          <h1 className="h1">
            {antes}
            <em>
              {lavanda}
              <span className="sw">
                {subrayada}
                <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d={TRAZO} /></svg>
              </span>
            </em>
          </h1>
          <p className="ld">{texto}</p>
          <div className="act">
            <Link className="bt p" to={destino} onClick={() => trackEvent('hero_cta_clicked', { cta: 'estudiar-gratis', origen: 'apertura' })}>
              {accion}<i><ArrowRight className="i" aria-hidden="true" /></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
