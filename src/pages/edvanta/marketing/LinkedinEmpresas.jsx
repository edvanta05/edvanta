/**
 * LinkedinEmpresas.jsx — Escuela de Marketing: LinkedIn para empresas.
 * Las cifras son de un perfil real y llevan su fuente y su fecha; los logos
 * van con el aviso de que no son clientes. No se quitan por separado.
 * Textos en src/data/edvanta/escuelaMarketing.js.
 */
import { useState } from 'react';
import MarcoEscuela, {
  BotonK, BotonPedir, CampoEmpresa, Imagen, Titular, useProyecto,
} from '../../../components/edvanta/escuelaMarketing';
import {
  ALCANCE_POR_FORMATO, CIFRAS_LINKEDIN, CONSTANCIA, CUAL_VIAJO_MAS, PERFIL_LINKEDIN, PIEZAS_LINKEDIN, paginaMarketing,
} from '../../../data/edvanta/escuelaMarketing';

const PAGINA = paginaMarketing('linkedin');

function CualViajoMas() {
  const { titulo, texto, preguntas } = CUAL_VIAJO_MAS;
  const [actual, setActual] = useState(0);
  const [elegidas, setElegidas] = useState(() => preguntas.map(() => null));
  const { q, o, gana, r } = preguntas[actual];
  const elegida = elegidas[actual];
  const vista = elegida !== null;
  return (
    <section className="k-gm" id="cual-viajo-mas">
      <div className="k-w">
        <div className="k-gmh"><h2>{titulo}</h2><p>{texto}</p></div>
        <p className="k-gq">{q}</p>
        <div className="k-gc" role="group" aria-label={q}>
          {o.map((x, i) => (
            <button key={x.t} type="button" className={vista ? `v ${i === gana ? 'g' : 'p'}${i === elegida ? ' e' : ''}` : undefined} aria-pressed={i === elegida} onClick={() => setElegidas((v) => v.map((y, j) => (j === actual ? i : y)))}>
              <b>{x.t}</b><span className="r-u">{x.d}</span><strong aria-hidden={!vista}>{x.n}</strong>
            </button>
          ))}
        </div>
        <div className={vista ? 'k-gz' : 'k-gz va'} role="status">
          <p>{vista && `${elegida === gana ? 'Acertaste. ' : 'Muchos eligen esa. '}${r}`}</p>
          {actual < preguntas.length - 1
            ? <BotonK flecha={false} onClick={() => setActual(actual + 1)}>Otra comparación</BotonK>
            : <BotonPedir flecha={false}>Quiero esto en mi página</BotonPedir>}
        </div>
      </div>
    </section>
  );
}

function Perfil() {
  const { empresa } = useProyecto();
  const nombre = empresa.trim() || 'Tu empresa';
  const iniciales = nombre.split(/\s+/).slice(0, 2).map((x) => x[0]).join('').toUpperCase();
  return (
    <section className="k-pe">
      <div className="k-w">
        <div className="k-pm" role="img" aria-label={`Muestra de un perfil de empresa: ${nombre}. ${PERFIL_LINKEDIN.ejemplo}.`}>
          <div aria-hidden="true">
            <div className="k-pc" />
            <div className="k-pa">{iniciales}</div>
            <div className="k-nom">{nombre}</div>
            <p className="n1">{PERFIL_LINKEDIN.ejemplo}<i>1</i></p>
            <small>Industria farmacéutica, Colombia</small>
            <div className="k-pb"><span className="r-u">Seguir</span><span className="r-u">Visitar sitio web<i>2</i></span></div>
            <div className="k-tit">Acerca de<i>3</i></div>
            <u /><u /><u className="c" />
            <div className="k-tit">Destacado<i>4</i></div>
            <div className="k-pd1"><span className="r-u" /><span className="r-u" /><span className="r-u" /></div>
          </div>
        </div>
        <div className="k-px">
          <h2>{PERFIL_LINKEDIN.titulo}</h2>
          <ol>{PERFIL_LINKEDIN.items.map((x) => <li key={x.t}><b>{x.t}</b><p>{x.d}</p></li>)}</ol>
          <CampoEmpresa className="k-in1 k-in2" etiqueta="Pruébalo con tu empresa" largo={28} />
        </div>
      </div>
    </section>
  );
}

export default function LinkedinEmpresas() {
  return (
    <MarcoEscuela id="linkedin">
      <section className="k-h5">
        <Imagen className="k-bg" foto={PAGINA.foto} alt="Una directiva farmacéutica mira la ciudad desde su oficina" prioridad sizes="100vw" />
        <div className="k-w">
          <div className="k-tx">
            <Titular partes={PAGINA.titulo} />
            <p>{PAGINA.lead}</p>
            <div className="k-ac"><BotonPedir>Hacer crecer mi página</BotonPedir></div>
          </div>
        </div>
        <div className="k-tr">
          <div className="k-w">
            {CIFRAS_LINKEDIN.items.map(([n, t]) => <div key={t}><b>{n}</b><span className="r-u">{t}</span></div>)}
            <p>{CIFRAS_LINKEDIN.fuente}</p>
          </div>
        </div>
      </section>

      <CualViajoMas />

      <section className="k-gr1">
        <div className="k-w">
          <div className="k-grh"><h2>{ALCANCE_POR_FORMATO.titulo}</h2><p>{ALCANCE_POR_FORMATO.texto}</p></div>
          <ol className="k-gb" aria-label="Mediana de impresiones por formato">
            {ALCANCE_POR_FORMATO.barras.map(([t, n, ancho], i) => (
              <li key={t}><span className="r-u">{t}</span><i className={i === 0 ? 'x' : undefined} style={{ width: `${ancho}%` }} /><b>{n}</b></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="k-pz1">
        <div className="k-w">
          <h2>{PIEZAS_LINKEDIN.titulo}</h2>
          <div className="k-ga">
            {PIEZAS_LINKEDIN.items.map((x) => (
              <figure key={x.foto}><Imagen foto={x.foto} alt={x.alt} /><figcaption><b>{x.t}</b>{x.d}</figcaption></figure>
            ))}
          </div>
          <div className="k-lo">
            <p>{PIEZAS_LINKEDIN.logosTitulo}</p>
            <ul>
              {PIEZAS_LINKEDIN.logos.map(([slug, nombre, w, h]) => (
                <li key={slug}><img src={`/img/escuelas/marketing/logo-${slug}.webp`} width={w} height={h} alt={nombre} loading="lazy" decoding="async" /></li>
              ))}
            </ul>
            <small>{PIEZAS_LINKEDIN.aviso}</small>
          </div>
        </div>
      </section>

      <Perfil />

      <section className="k-me">
        <div className="k-w">
          <h2>{CONSTANCIA.titulo}</h2>
          <ol>{CONSTANCIA.items.map((x) => <li key={x.t}><b>{x.t}</b><p>{x.d}</p></li>)}</ol>
        </div>
      </section>
    </MarcoEscuela>
  );
}
