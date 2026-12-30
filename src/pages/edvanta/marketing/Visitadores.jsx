/**
 * Visitadores.jsx — Escuela de Marketing: visitadores médicos.
 * Dos públicos: el visitador que quiere un curso (los nueve abiertos) y el
 * laboratorio que tiene un equipo (propuesta y aula privada).
 * Textos en src/data/edvanta/escuelaMarketing.js.
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import MarcoEscuela, {
  BotonK, BotonPedir, CampoProducto, ConCitas, Escena, Imagen, Opciones, Titular, useProyecto,
} from '../../../components/edvanta/escuelaMarketing';
import {
  AULA_PRIVADA, CURSOS_POR_MOLECULA, CURSO_DE_PRODUCTO, FORMATOS, NUEVE_CURSOS, PASOS_DE_LA_VISITA, SEGURIDAD_MINIMA, SIMULADOR, paginaMarketing,
} from '../../../data/edvanta/escuelaMarketing';

const PAGINA = paginaMarketing('visitadores');
const CURSOS = '#cursos-por-molecula';

function Simulador() {
  const preguntas = SIMULADOR.preguntas;
  const [actual, setActual] = useState(0);
  const [respuestas, setRespuestas] = useState(() => preguntas.map(() => null));
  const { q, r } = preguntas[actual];
  const elegida = respuestas[actual];
  const dada = elegida === null ? null : r[elegida];
  const clase = (x, i) => (dada ? (i === elegida ? x.v : 'ap') : undefined);
  const responder = (i) => setRespuestas((v) => v.map((x, j) => (j === actual ? i : x)));
  return (
    <section className="k-sm" id="practica">
      <div className="k-w">
        <div className="k-sf"><Imagen foto="ensayo-de-visita-medica" alt="Dos visitadores ensayan una visita ante sus compañeros" /></div>
        <div className="k-sd">
          <h2>{SIMULADOR.titulo}</h2>
          <p className="k-sq"><span className="r-u">El médico te dice</span>{q}</p>
          <div className="k-so" role="group" aria-label="Tu respuesta">
            {r.map((x, i) => <button key={x.t} type="button" className={clase(x, i)} aria-pressed={i === elegida} onClick={() => responder(i)}>{x.t}</button>)}
          </div>
          <div className={`k-sr ${dada ? dada.v : 'va'}`} role="status">
            <b>{dada ? dada.titulo : 'Elige una respuesta'}</b>
            <p>{dada ? dada.d : 'Te decimos qué pasaría en la consulta.'}</p>
          </div>
          <div className="k-sn2">
            <div className="k-sp">
              {preguntas.map((p, i) => <button key={p.q} type="button" className={i === actual ? 'on' : undefined} aria-label={`Pregunta ${i + 1}`} aria-pressed={i === actual} onClick={() => setActual(i)} />)}
            </div>
            {actual < preguntas.length - 1
              ? <BotonK flecha={false} onClick={() => setActual(actual + 1)}>Otra pregunta</BotonK>
              : <BotonK flecha={false} href={CURSOS}>Ver los cursos</BotonK>}
          </div>
        </div>
      </div>
    </section>
  );
}

function CursoDeProducto() {
  const { enFrase } = useProyecto();
  return (
    <section className="k-cn">
      <div className="k-w">
        <div className="k-cnh">
          <h2>El curso de <em>{enFrase}</em></h2>
          <CampoProducto className="k-in1 k-in2" etiqueta="Escribe tu producto y mira cómo queda" />
        </div>
        <ol className="k-un">
          {CURSO_DE_PRODUCTO.unidades.map((u) => (
            <li key={u.t}><h3>{u.t}</h3><ul>{u.clases.map((c) => <li key={c}>{c.replace('{producto}', enFrase)}</li>)}</ul></li>
          ))}
        </ol>
        <p className="k-no">{CURSO_DE_PRODUCTO.nota}</p>
      </div>
    </section>
  );
}

/** Las cuatro muestras de la pantalla, en el orden de FORMATOS.items. */
const MUESTRAS = [
  <div key="clase" className="k-f0">
    <small>Unidad 3, clase 7</small><div className="k-tit">Riesgo relativo y riesgo absoluto</div>
    <p>Un médico te pregunta cuánto baja el riesgo. Si respondes «25&nbsp;%», diste solo la mitad del dato.</p>
    <p>En el ensayo SPRINT, los eventos pasaron de 2,19&nbsp;% a 1,65&nbsp;% por año.<sup>2</sup></p>
    <div className="k-qz"><b>¿Cuánto es la diferencia absoluta?</b><span className="r-u">25&nbsp;%</span><span className="ok">0,54 puntos por año</span></div>
  </div>,
  <div key="diapositiva" className="k-f1">
    <div className="k-tit">25&nbsp;% y 0,54 puntos cuentan la misma historia</div>
    <div className="k-fb">
      <div><u style={{ height: '88%' }} /><b>2,19&nbsp;%</b><span className="r-u">Meta menor de 140</span></div>
      <div><u className="t" style={{ height: '66%' }} /><b>1,65&nbsp;%</b><span className="r-u">Meta menor de 120</span></div>
    </div>
    <footer>Eventos cardiovasculares por año. SPRINT, N Engl J Med. 2015;373(22):2103-16.</footer>
  </div>,
  <div key="infografia" className="k-f2">
    <div className="k-tit">Cómo dar una cifra sin exagerar</div>
    <ol>{['Di a quién se estudió', 'Di frente a qué se comparó', 'Da el dato absoluto', 'Agrega el relativo', 'Cierra con el riesgo'].map((t, i) => <li key={t}><b>{i + 1}</b>{t}</li>)}</ol>
  </div>,
  <div key="cartilla" className="k-f3">
    <div><small>Cartilla de bolsillo</small><div className="k-tit">Antes de decir un porcentaje</div></div>
    <ul>{['¿Es relativo o absoluto?', '¿En cuánto tiempo?', '¿En qué pacientes?', '¿Quién lo publicó y cuándo?'].map((t) => <li key={t}>{t}</li>)}</ul>
  </div>,
];

function Formatos() {
  const [formato, setFormato] = useState(0);
  return (
    <section className="k-fm">
      <div className="k-w">
        <div className="k-fmh">
          <h2>{FORMATOS.titulo}</h2>
          <p>{FORMATOS.texto}</p>
          <Opciones className="k-tb" etiqueta="Formatos" items={FORMATOS.items} activa={formato} alElegir={setFormato} />
        </div>
        <div className="k-fmv">
          <Escena tipo="laptop">
            <Imagen foto="portatil-con-muestra" alt="Computador portátil con una muestra en pantalla" sizes="(max-width: 640px) 172vw, 800px" />
            <div className="k-ov o-laptop k-lp">{MUESTRAS[formato]}</div>
          </Escena>
        </div>
      </div>
    </section>
  );
}

export default function Visitadores() {
  return (
    <MarcoEscuela id="visitadores">
      <section className="k-h4">
        <Imagen className="k-bg" foto={PAGINA.foto} alt="Una visitadora médica conversa con un médico en su consultorio" prioridad sizes="100vw" />
        <div className="k-w">
          <div className="k-tx">
            <Titular partes={PAGINA.titulo} />
            <p>{PAGINA.lead}</p>
            <div className="k-ac k-par">
              <BotonK href={CURSOS}>Soy visitador, ver cursos</BotonK>
              <BotonPedir tono={3}>Tengo un equipo de visita</BotonPedir>
            </div>
          </div>
        </div>
      </section>

      <Simulador />

      <section className="k-st1">
        <div className="k-w">
          <p className="k-big">{SEGURIDAD_MINIMA.cifra.replace(' ', '\u00a0')}</p>
          <div><h2>{SEGURIDAD_MINIMA.titulo}</h2><p><ConCitas>{SEGURIDAD_MINIMA.texto}</ConCitas></p><p className="k-g">{SEGURIDAD_MINIMA.clave}</p></div>
        </div>
      </section>

      <CursoDeProducto />
      <Formatos />

      <section className="k-nu" id="cursos-por-molecula">
        <div className="k-w">
          <div className="k-nh"><h2>{NUEVE_CURSOS.titulo}</h2><p>{NUEVE_CURSOS.texto}</p></div>
          <ul>
            {CURSOS_POR_MOLECULA.map((c) => (
              <li key={c.slug}><Link to={c.ruta}><Imagen foto={c.foto} alt="" /><div><b>{c.nombre}</b><span className="r-u">{c.para}</span></div></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="k-6p">
        <div className="k-w">
          <h2>{PASOS_DE_LA_VISITA.titulo}</h2>
          <ol>{PASOS_DE_LA_VISITA.items.map((x) => <li key={x.t}><b>{x.t}</b><p>{x.d}</p></li>)}</ol>
        </div>
      </section>

      <section className="k-eq" id="laboratorios">
        <div className="k-w">
          <div className="k-eh">
            <h2>{AULA_PRIVADA.titulo}</h2>
            <p>{AULA_PRIVADA.texto}</p>
            <div className="k-ac">
              <BotonPedir tono={2}>Montar el aula de mi equipo</BotonPedir>
              <Link className="k-l1" to={AULA_PRIVADA.ruta}>{AULA_PRIVADA.ver}</Link>
            </div>
          </div>
          <dl>{AULA_PRIVADA.items.map((x) => <div key={x.t}><dt>{x.t}</dt><dd>{x.d}</dd></div>)}</dl>
        </div>
      </section>
    </MarcoEscuela>
  );
}
