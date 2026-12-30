/**
 * Lanzamientos.jsx — Escuela de Marketing: lanzamientos y eventos.
 * Stand de congreso, decisiones previas, agenda, encuentros y concursos.
 * Textos en src/data/edvanta/escuelaMarketing.js.
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import MarcoEscuela, {
  BotonPedir, CampoProducto, Escena, Imagen, Opciones, Titular, tamanoDeMarca, useProyecto,
} from '../../../components/edvanta/escuelaMarketing';
import { AGENDA, CONCURSOS, DECISIONES, ENCUENTROS, STAND, paginaMarketing } from '../../../data/edvanta/escuelaMarketing';

const PAGINA = paginaMarketing('lanzamientos');

function Portada() {
  const { marca } = useProyecto();
  const [punto, setPunto] = useState(0);
  return (
    <section className="k-h2">
      <div className="k-w">
        <Titular partes={PAGINA.titulo} />
        <div><p>{PAGINA.lead}</p><BotonPedir>Planear mi lanzamiento</BotonPedir></div>
      </div>
      <div className="k-h2f">
        <Escena tipo="cong">
          <Imagen foto={PAGINA.foto} alt="Stand de un laboratorio en un congreso médico" prioridad sizes="(max-width: 640px) 130vw, 96vw" />
          <div className="k-ov o-cong k-wal" aria-hidden="true"><b style={tamanoDeMarca(marca, 1000, 60, 170)}>{marca}</b><em>Hablemos de evidencia</em></div>
          <div className="k-hs">
            {STAND.map((p, i) => (
              <button key={p.t} type="button" className={i === punto ? 'on' : undefined} style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-label={p.t} aria-pressed={i === punto} onClick={() => setPunto(i)}>
                <span className="k-hn">{i + 1}</span>
              </button>
            ))}
          </div>
        </Escena>
        <div className="k-hq">
          <div className="k-hqi" aria-live="polite"><b>{STAND[punto].t}</b><p>{STAND[punto].d}</p></div>
          <Opciones className="k-hqm" etiqueta="Partes del stand" items={STAND.map((p) => p.t)} activa={punto} alElegir={setPunto} />
          <CampoProducto etiqueta="Pon tu producto en la pared" />
        </div>
      </div>
    </section>
  );
}

function Agenda() {
  const [hora, setHora] = useState(1);
  const a = AGENDA.items[hora];
  return (
    <section className="k-ge" id="agenda">
      <div className="k-w">
        <div className="k-gh"><h2>{AGENDA.titulo}</h2><p>{AGENDA.texto}</p></div>
        <div className="k-gg">
          <ol>
            {AGENDA.items.map((x, i) => (
              <li key={x.hora}>
                <button type="button" className={i === hora ? 'on' : undefined} aria-pressed={i === hora} onClick={() => setHora(i)}><time>{x.hora}</time><b>{x.t}</b></button>
              </li>
            ))}
          </ol>
          <figure>
            <Imagen key={a.foto} foto={a.foto} alt={a.alt} sizes="(max-width: 1020px) 100vw, 820px" />
            <figcaption aria-live="polite">{a.d}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default function Lanzamientos() {
  return (
    <MarcoEscuela id="lanzamientos">
      <Portada />

      <section className="k-pl">
        <div className="k-w">
          <div className="k-pf"><Imagen foto="equipo-planea-un-lanzamiento" alt="Equipo de marketing decide el calendario de un lanzamiento" /></div>
          <div className="k-pd">
            <h2>{DECISIONES.titulo}</h2>
            <ol>{DECISIONES.items.map((x) => <li key={x.t}><b>{x.t}</b><p>{x.d}</p></li>)}</ol>
          </div>
        </div>
      </section>

      <Agenda />

      <section className="k-ne">
        <div className="k-w">
          {ENCUENTROS.map((x, i) => (
            <div key={x.t} className={`k-n${i + 1}`}><Imagen foto={x.foto} alt={x.alt} sizes="(max-width: 1020px) 90vw, 700px" /><h2>{x.t}</h2><p>{x.d}</p></div>
          ))}
        </div>
      </section>

      <section className="k-cc">
        <div className="k-w">
          <div className="k-ct">
            <h2>{CONCURSOS.titulo}</h2>
            <p>{CONCURSOS.texto}</p>
            <ul>{CONCURSOS.reglas.map((r) => <li key={r}>{r}</li>)}</ul>
            <Link className="k-l3" to={CONCURSOS.ruta}>{CONCURSOS.ver}</Link>
          </div>
          <div className="k-cf"><Imagen foto="premio-de-un-concurso" alt="Una química farmacéutica recibe el premio de un concurso" /></div>
          <figure className="k-pu">
            <figcaption>{CONCURSOS.puntajeTitulo}</figcaption>
            <ol>{CONCURSOS.puntaje.map(([n, t]) => <li key={t}><b>{n}</b><span className="r-u">{t}</span></li>)}</ol>
          </figure>
        </div>
      </section>
    </MarcoEscuela>
  );
}
