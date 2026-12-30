/**
 * Materiales.jsx — Escuela de Marketing: materiales con evidencia.
 * Las piezas con la marca de la persona, para quién es cada una, el peso
 * de la fuente, las tres versiones y el catálogo.
 * Textos en src/data/edvanta/escuelaMarketing.js.
 */
import { useState } from 'react';
import MarcoEscuela, {
  CampoProducto, ConCitas, Escena, Imagen, Opciones, Titular, tamanoDeMarca, useProyecto,
} from '../../../components/edvanta/escuelaMarketing';
import { CATALOGO_DE_PIEZAS, LECTORES, PESO_DE_LA_FUENTE, VERSIONES, paginaMarketing } from '../../../data/edvanta/escuelaMarketing';

const PAGINA = paginaMarketing('materiales');

/** Renglones de relleno de una muestra: «c» es el renglón corto. */
const Renglones = ({ de }) => [...de].map((r, i) => <i key={i} className={r === 'c' ? 'c' : undefined} />);

function Portada() {
  const { marca } = useProyecto();
  const chica = tamanoDeMarca(marca, 120, 11, 26);
  return (
    <section className="k-h3">
      <div className="k-w">
        <Titular partes={PAGINA.titulo} />
        <p>{PAGINA.lead}</p>
        <CampoProducto className="k-in1 k-in2" etiqueta="Escribe el nombre de tu producto y míralo en cada pieza" />
      </div>
      <div className="k-h3f">
        <Escena tipo="hero">
          <Imagen foto={PAGINA.foto} alt="Ficha, revista, tríptico y celular con la marca del cliente sobre una mesa" prioridad sizes="(max-width: 640px) 140vw, 104vw" />
          <div aria-hidden="true">
            <div className="k-ov o-h_a4 k-a4">
              <header><small>Ficha comercial</small><b style={tamanoDeMarca(marca, 430, 30, 78)}>{marca}</b></header>
              <div className="k-a4b">
                <div className="k-tit">A quién le sirve</div>
                <Renglones de="llc" />
                <div className="k-tit">Qué muestra la evidencia<sup>1</sup></div>
                <div className="k-ba"><u style={{ height: '92%' }} /><u style={{ height: '69%' }} /></div>
                <Renglones de="lc" />
              </div>
              <footer>1. Autor AA, Autor BB. Título del estudio. Revista. Año;Vol(Núm):págs.</footer>
            </div>
            <div className="k-ov o-h_r1 k-rv"><small>Revista de marca</small><div className="k-tit">Lo que cambió en el tratamiento</div><Renglones de="lllcllc" /></div>
            <div className="k-ov o-h_r2 k-rw">
              <div className="k-ph"><b style={tamanoDeMarca(marca, 300, 26, 60)}>{marca}</b></div>
              <Renglones de="llc" />
              <footer>Referencias en normas Vancouver</footer>
            </div>
            <div className="k-ov o-h_t1 k-tp a"><b style={chica}>{marca}</b></div>
            <div className="k-ov o-h_t2 k-tp"><small>Cómo se usa</small><Renglones de="lllc" /></div>
            <div className="k-ov o-h_t3 k-tp"><small>Seguridad</small><Renglones de="llc" /></div>
            <div className="k-ov o-h_ce k-ce">
              <small>Guía para el paciente</small><b style={chica}>{marca}</b><Renglones de="ll" /><span className="k-ob" /><Renglones de="lc" />
            </div>
          </div>
        </Escena>
      </div>
    </section>
  );
}

function Lectores() {
  const { marca } = useProyecto();
  const [lector, setLector] = useState(0);
  const l = LECTORES.items[lector];
  return (
    <section className="k-au" id="lectores">
      <div className="k-w">
        <h2>{LECTORES.titulo}</h2>
        <div className="k-ug">
          <Opciones className="k-ul" etiqueta="Lectores" items={LECTORES.items.map((x) => x.t)} activa={lector} alElegir={setLector} />
          <div className="k-uf">
            <Escena tipo="ficha">
              <Imagen foto="pieza-impresa-en-las-manos" alt="Dos manos sostienen una pieza impresa en una clínica" />
              <div className="k-ov o-ficha k-pz">
                <header style={{ background: l.color }}><small>{l.pieza}</small><b style={tamanoDeMarca(marca, 430, 30, 74)}>{marca}</b></header>
                <div className="k-tit">{LECTORES.encabezado}</div>
                <ul>{l.busca.map((x) => <li key={x}>{x}</li>)}</ul>
                <footer>Muestra de diseño. El contenido sale de tu ficha técnica.</footer>
              </div>
            </Escena>
          </div>
          <div className="k-ud" aria-live="polite"><h3>{l.pieza}</h3><p className="k-ux">{l.extension}</p><p>{l.d}</p></div>
        </div>
      </div>
    </section>
  );
}

export default function Materiales() {
  return (
    <MarcoEscuela id="materiales">
      <Portada />
      <Lectores />

      <section className="k-es">
        <div className="k-w">
          <h2>{PESO_DE_LA_FUENTE.titulo}</h2>
          <p className="k-eq0"><ConCitas>{PESO_DE_LA_FUENTE.texto}</ConCitas></p>
          <ol>{PESO_DE_LA_FUENTE.niveles.map((n, i) => <li key={n.t} className={`e${i + 1}`}><p>{n.t}</p><b>{n.d}</b></li>)}</ol>
        </div>
      </section>

      <section className="k-v3">
        <div className="k-w">
          <div className="k-vf"><Imagen foto="revision-regulatoria-de-un-anuncio" alt="Una química farmacéutica corrige una prueba de publicidad con esfero rojo" /></div>
          <div className="k-vd">
            <h2>{VERSIONES.titulo}</h2>
            <dl>{VERSIONES.items.map((x) => <div key={x.v}><dt>{x.v}</dt><dd><b>{x.t}</b><p>{x.d}</p></dd></div>)}</dl>
          </div>
        </div>
      </section>

      <section className="k-ca" id="piezas">
        <div className="k-w">
          <h2>{CATALOGO_DE_PIEZAS.titulo}</h2>
          <div className="k-ct1">
            {CATALOGO_DE_PIEZAS.grupos.map((g) => (
              <div key={g.t}><h3>{g.t}</h3><ul>{g.piezas.map(([t, d]) => <li key={t}><b>{t}</b><span className="r-u">{d}</span></li>)}</ul></div>
            ))}
          </div>
          <p className="k-no">{CATALOGO_DE_PIEZAS.nota}</p>
        </div>
      </section>
    </MarcoEscuela>
  );
}
