import { ArrowRight } from 'lucide-react';

/**
 * A dónde sigue quien terminó de leer una ficha, de medicamento o de salud.
 *
 * Son los destinos que corresponden a ese tema, no un escaparate: su guía
 * para pacientes, la guía profesional de su área cuando existe, el
 * vademécum y la escuela. Cada tarjeta dice para quién es, porque estas
 * fichas las leen pacientes y profesionales, y nadie debería comprar la
 * que no le sirve.
 */
export default function SiguientePaso({ pasos, nombre }) {
  if (!pasos?.length) return null;
  return (
    <section className="practi-sigue" aria-labelledby="sigue-titulo">
      <h2 id="sigue-titulo">Para seguir con {nombre}</h2>
      <div className="practi-sigue-g">
        {pasos.map((p) => (
          <a key={p.url} className="practi-sigue-c" href={p.url}>
            <span className="practi-sigue-para">{p.para}</span>
            <strong>{p.titulo}</strong>
            <span className="practi-sigue-que">{p.que}</span>
            <span className="practi-sigue-ir">Ver <ArrowRight size={15} aria-hidden="true" /></span>
          </a>
        ))}
      </div>
    </section>
  );
}
