/**
 * Automatizacion.jsx — Escuela de Marketing: automatización de contenido.
 * La demostración mueve lo que se ve en el monitor de arriba. No publica
 * ni consulta nada: es un recorrido de ejemplo.
 * Textos en src/data/edvanta/escuelaMarketing.js.
 */
import { useState } from 'react';
import { CircleCheck } from 'lucide-react';
import MarcoEscuela, {
  BotonK, BotonPedir, CampoProducto, Escena, Imagen, Opciones, Titular, tamanoDeMarca, useProyecto,
} from '../../../components/edvanta/escuelaMarketing';
import { DEMOSTRACION, IA_RESPONSABLE, QUE_TRABAJA_POR_TI, SITIO_DE_PRODUCTO, paginaMarketing } from '../../../data/edvanta/escuelaMarketing';

const PAGINA = paginaMarketing('automatizacion');

function PortadaYDemostracion() {
  const [cual, setCual] = useState(0);
  const [aprobada, setAprobada] = useState(false);
  const f = DEMOSTRACION.fuentes[cual];
  const elegir = (i) => { setCual(i); setAprobada(false); };
  return (
    <>
      <section className="k-h6">
        <div className="k-w">
          <div className="k-tx">
            <Titular partes={PAGINA.titulo} />
            <p>{PAGINA.lead}</p>
            <div className="k-ac"><BotonPedir tono={2}>Automatizar mi contenido</BotonPedir></div>
          </div>
          <div className="k-h6f">
            <Escena tipo="apro">
              <Imagen foto={PAGINA.foto} alt="Una responsable de contenido revisa una pieza en su monitor" prioridad sizes="(max-width: 640px) 170vw, (max-width: 1020px) 94vw, 900px" />
              <div className="k-ov o-apro k-ap" aria-hidden="true">
                <header><span className="r-u">Por aprobar</span><b>{f.fuente}</b></header>
                <div className="k-apb">
                  <div className="k-api"><div className="k-tit">{f.t}</div><i /><i className="c" /></div>
                  <div className="k-apt"><p>{f.d}</p><small>Fuente: {f.cita}</small><div className={aprobada ? 'k-ape ok' : 'k-ape'}>{aprobada ? 'Aprobada' : 'Aprobar'}</div></div>
                </div>
              </div>
            </Escena>
          </div>
        </div>
      </section>

      <section className="k-fw" id="demostracion">
        <div className="k-w">
          <div className="k-fh"><h2>{DEMOSTRACION.titulo}</h2><p>{DEMOSTRACION.texto}</p></div>
          <ol>
            <li className="ya"><h3>Fuente</h3><Opciones className="k-fs" etiqueta="Fuentes" items={DEMOSTRACION.fuentes.map((x) => x.fuente)} activa={cual} alElegir={elegir} /></li>
            <li className="ya"><h3>Pieza</h3><p className="k-ft">{f.t}</p><p>{f.d}</p></li>
            <li className="ya"><h3>Revisión</h3><ul>{DEMOSTRACION.revision.map((t) => <li key={t}>{t}</li>)}</ul></li>
            <li className={aprobada ? 'ya' : 'aq'}>
              <h3>Tu decisión</h3>
              {aprobada
                ? <p className="k-fk"><CircleCheck className="i" aria-hidden="true" />Aprobada</p>
                : <BotonK flecha={false} onClick={() => setAprobada(true)}>Aprobar</BotonK>}
            </li>
            <li className={aprobada ? 'ya' : undefined}><h3>Publicación</h3><p role="status">{aprobada ? DEMOSTRACION.publicada : DEMOSTRACION.enEspera}</p></li>
          </ol>
        </div>
      </section>
    </>
  );
}

function SitioDeProducto() {
  const { marca, enFrase } = useProyecto();
  return (
    <section className="k-lw" id="sitio-web-de-producto">
      <div className="k-w">
        <div className="k-lwt">
          <h2>El sitio web de {enFrase}</h2>
          <p>{SITIO_DE_PRODUCTO.texto}</p>
          <ul>{SITIO_DE_PRODUCTO.items.map((t) => <li key={t}>{t}</li>)}</ul>
          <CampoProducto className="k-in1 k-in2" etiqueta="Escribe tu producto" />
        </div>
        <div className="k-lwf">
          <Escena tipo="laptop">
            <Imagen foto="portatil-con-muestra" alt="Computador portátil con una muestra en pantalla" sizes="(max-width: 640px) 172vw, 800px" />
            <div className="k-ov o-laptop k-sw" aria-hidden="true">
              <div className="k-nav"><b>{marca}</b><span className="r-u">Evidencia</span><span className="r-u">Uso</span><span className="r-u">Seguridad</span><span className="r-u">Materiales</span></div>
              <div className="k-swh">
                <div><div className="k-tit" style={tamanoDeMarca(marca, 300, 22, 54)}>{marca}</div><p>Información para profesionales de la salud</p><em>Soy profesional de la salud</em></div>
                <span className="k-swc" />
              </div>
              <footer>Consulte la información para prescribir. Muestra de diseño.</footer>
            </div>
          </Escena>
        </div>
      </div>
    </section>
  );
}

export default function Automatizacion() {
  return (
    <MarcoEscuela id="automatizacion">
      <PortadaYDemostracion />

      <section className="k-qa">
        <div className="k-w">
          <div className="k-qf"><Imagen foto="entrevista-en-video-a-un-medico" alt="Equipo graba una entrevista educativa a un médico en su consultorio" /></div>
          <div className="k-qd">
            <h2>{QUE_TRABAJA_POR_TI.titulo}</h2>
            <dl>{QUE_TRABAJA_POR_TI.items.map((x) => <div key={x.t}><dt>{x.t}</dt><dd>{x.d}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <SitioDeProducto />

      <section className="k-ia">
        <div className="k-w">
          <div><h2>{IA_RESPONSABLE.titulo}</h2><p>{IA_RESPONSABLE.texto}</p></div>
          <table>
            <caption>{IA_RESPONSABLE.tablaTitulo}</caption>
            <tbody>{IA_RESPONSABLE.tabla.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </MarcoEscuela>
  );
}
