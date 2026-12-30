/**
 * La portada del inicio: una sola, con un solo botón, «Estudiar gratis».
 *
 * Texto, enlace e imagen: PORTADA, en src/data/edvanta/heroInicio.js. El
 * build escribe este mismo HTML (portadaDelInicio, en
 * scripts/lib/enlaces-del-inicio.mjs) y una prueba compara los dos: si
 * cambias la estructura aquí, cámbiala allá.
 */
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MEDIA_MOVIL, PORTADA, TRAZO } from '../data/edvanta/heroInicio';
import { trackEvent } from '../utils/analytics';

export default function Hero() {
  const { imagen: im, titulo: [antes, subrayada, despues], texto, boton: [accion, destino] } = PORTADA;
  return (
    <section id="inicio" className="hs una" data-sin-revelado="">
      <div className="ha l">
        <picture>
          <source media={MEDIA_MOVIL} srcSet={im.movil} width="1000" height="815" />
          <img className="ph" src={im.src} srcSet={im.srcSet} sizes={im.sizes} width={im.ancho} height={im.alto} alt={im.alt} fetchpriority="high" />
        </picture>
        <div className="wrap">
          <div className="tx">
            <h1 className="h1">
              {antes}
              <em>
                <span className="sw">
                  {subrayada}
                  <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d={TRAZO} /></svg>
                </span>
              </em>
              {despues}
            </h1>
            <p className="ld">{texto}</p>
            <div className="act">
              <Link className="bt p" to={destino} onClick={() => trackEvent('hero_cta_clicked', { cta: 'estudiar-gratis', origen: 'portada' })}>
                {accion}<i><ArrowRight className="i" aria-hidden="true" /></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
