/**
 * ============================================================
 *  MarketingEscuela.jsx — Escuela de Marketing y Comunicación
 *  (diseño de diciembre de 2026)
 *
 *  La portada de la escuela: qué hace por una empresa que lanza un
 *  producto y los cursos para que su equipo sepa hacerlo. Cada paso
 *  lleva a su página (src/pages/edvanta/marketing/). Los textos y las
 *  direcciones están en src/data/edvanta/escuelaMarketing.js.
 *
 *  El ancla #formacion la enlazan otras páginas: no se quita.
 * ============================================================
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import MarcoEscuela, {
  BotonPedir, CampoProducto, ConCitas, Escena, Imagen, Titular, tamanoDeMarca, useProyecto,
} from '../../components/edvanta/escuelaMarketing';
import { ESCUELA_MARKETING } from '../../data/edvanta/marketing';
import {
  CURSOS_ESCUELA, CURSOS_POR_MOLECULA, FRASE_ANOTADA, INSERTO, RECORRIDO, SIN_RESPALDO, paginaMarketing, rutaMarketing,
} from '../../data/edvanta/escuelaMarketing';
import { useFicha } from '../../lib/contenidoStudio';

const PAGINA = paginaMarketing('escuela');

function Portada({ ficha }) {
  const { marca } = useProyecto();
  return (
    <section className="k-h1">
      <div className="k-hx">
        <Escena tipo="lanz">
          <Imagen foto={PAGINA.foto} alt="Evento de lanzamiento: una expositora habla junto a una pantalla gigante ante médicos y directivos" prioridad sizes="(max-width: 640px) 140vw, 122vw" />
          <div className="k-ov o-lanz k-led" aria-hidden="true">
            <p>Lanzamiento para profesionales de la salud</p>
            <b style={tamanoDeMarca(marca, 700, 40, 118)}>{marca}</b>
            <span className="k-bar" />
            <em>Cada afirmación, con su fuente.<sup>1</sup></em>
          </div>
        </Escena>
      </div>
      <div className="k-w">
        <div className="k-tx">
          <Titular partes={PAGINA.titulo} />
          <p>{ficha.lead}</p>
          <CampoProducto className="k-in1" etiqueta="Escribe el nombre de tu producto y míralo en pantalla" />
          <div className="k-ac">
            <BotonPedir tono={2}>Pedir una propuesta</BotonPedir>
            <a className="k-l1" href="#cursos">Ver los cursos de la escuela</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SinRespaldo() {
  const s = SIN_RESPALDO;
  return (
    <section className="k-pt">
      <div className="k-w">
        <div>
          <h2>{s.titulo[0]} <em>{s.titulo[1]}</em></h2>
          <p><ConCitas>{s.texto}</ConCitas></p>
          <p className="k-g">{s.clave}</p>
        </div>
        <figure role="img" aria-label={`${s.total} puntos; ${s.sin} marcados como afirmaciones sin respaldo`}>
          <svg viewBox="0 0 506 176" aria-hidden="true">
            {Array.from({ length: s.total }, (_, i) => (
              <circle key={i} cx={13 + (i % 17) * 30} cy={13 + Math.floor(i / 17) * 30} r="10.5" fill={i < s.sin ? '#d2483c' : '#bfc7dc'} />
            ))}
          </svg>
          <figcaption><span className="a">{s.sin} sin respaldo en la cita</span><span className="b">{s.total - s.sin} las demás</span></figcaption>
        </figure>
      </div>
    </section>
  );
}

function FraseAnotada() {
  const [activa, setActiva] = useState(0);
  const f = FRASE_ANOTADA;
  const parte = f.partes[activa];
  return (
    <section className="k-an">
      <div className="k-w">
        <div className="k-ah"><h2>{f.titulo}</h2><p>{f.texto}</p></div>
        <div className="k-ag">
          {/* Las partes son texto corrido: un <button> no podría partirse en varias líneas. */}
          <p className="k-fr">
            {f.partes.map((p, i) => (
              <span key={p.nota}>
                <span
                  role="button"
                  tabIndex={0}
                  className={i === activa ? 'on' : undefined}
                  aria-pressed={i === activa}
                  onClick={() => setActiva(i)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiva(i); } }}
                >
                  {p.t}
                </span>
                {' '}
              </span>
            ))}
            <sup>2</sup>
          </p>
          <div className="k-ad" aria-live="polite">
            <p className="k-at">{parte.nota}</p>
            <p className="k-av">{parte.dato}</p>
            <p className="k-ar">{parte.regla}</p>
          </div>
        </div>
        <div className="k-aw">
          <p className="k-az"><s>{f.mala}</s></p>
          <p>{f.porque}</p>
        </div>
      </div>
    </section>
  );
}

function Recorrido() {
  return (
    <section className="k-ru">
      <div className="k-w"><h2>{RECORRIDO.titulo}</h2></div>
      <div className="k-rr">
        {RECORRIDO.pasos.map((p, i) => (
          <Link key={p.titulo} className={`r${i + 1}`} to={`${rutaMarketing(p.pagina)}${p.ancla ? `#${p.ancla}` : ''}`}>
            <Imagen foto={p.foto} alt={p.alt} sizes="(max-width: 640px) 100vw, (max-width: 1240px) 45vw, 480px" />
            <small>{p.cuando}</small>
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
            <span className="r-u">{p.ver}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Inserto() {
  return (
    <section className="k-is">
      <div className="k-w">
        <div className="k-ic1">
          <h2>{INSERTO.titulo}</h2>
          <p>{INSERTO.texto}</p>
          <BotonPedir>Pedir una propuesta</BotonPedir>
        </div>
        <div className="k-if">
          <header><b>{INSERTO.marca}</b><span className="r-u">{INSERTO.bajada}</span></header>
          <div className="k-co" tabIndex={0} role="group" aria-label="Inserto del servicio">
            {INSERTO.partes.map((p) => (
              <div key={p.t} className={p.aviso ? 'k-ad2' : undefined}><h3>{p.t}</h3><p>{p.d}</p></div>
            ))}
          </div>
          <footer>{INSERTO.pie}</footer>
        </div>
      </div>
    </section>
  );
}

function Cursos() {
  const { moleculas } = CURSOS_ESCUELA;
  return (
    <section className="k-cu" id="cursos">
      <div className="k-w">
        <div className="k-ch1" id="formacion"><h2>{CURSOS_ESCUELA.titulo}</h2><p>{CURSOS_ESCUELA.texto}</p></div>
        <div className="k-cg">
          {CURSOS_ESCUELA.items.map((c) => (
            <Link key={c.ruta} to={c.ruta}>
              <Imagen foto={c.foto} alt={c.alt} sizes="(max-width: 640px) 80vw, 640px" />
              <h3>{c.titulo}</h3>
              <p>{c.texto}</p>
            </Link>
          ))}
        </div>
        <div className="k-cv">
          <div>
            <h3>{moleculas.titulo}</h3>
            <p>{moleculas.texto}</p>
            <Link className="k-l2" to={`${rutaMarketing('visitadores')}#cursos-por-molecula`}>{moleculas.ver}</Link>
          </div>
          <ul>
            {CURSOS_POR_MOLECULA.map((c) => (
              <li key={c.slug}><Link to={c.ruta} title={c.nombre}><Imagen foto={c.foto} alt={`Curso de ${c.nombre} para visitadores médicos`} /></Link></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function MarketingEscuela() {
  const ficha = useFicha('marketing', `escuelas/${ESCUELA_MARKETING.slug}`, ESCUELA_MARKETING);
  return (
    <MarcoEscuela id="escuela" escuela={ficha}>
      <Portada ficha={ficha} />
      <SinRespaldo />
      <FraseAnotada />
      <Recorrido />
      <Inserto />
      <Cursos />
    </MarcoEscuela>
  );
}
