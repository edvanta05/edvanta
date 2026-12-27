/**
 * /concurso-de-articulos-cientificos — La convocatoria.
 * La página se construye con el objeto del concurso: un borrador corregido a
 * mano, con el espacio del autor vacío. Premio y fechas llegan de la API solo
 * cuando la convocatoria está abierta.
 */
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Hojita from '../../components/edvanta/Hojita';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { basesDelConcurso } from '../../aula/salas/bases';
import { apiUrl } from '../../config/api';
import {
  CONCURSO as C, EQUIPO_MAXIMO, FUENTES_DEL_CONCURSO, MESES, PALABRAS_MINIMAS, PLAN, RUBRICA, RUTA_CONCURSO,
} from '../../data/edvanta/concurso';
import { updatePageSeo } from '../../utils/seo';
import '../../styles/concurso.css';

const pesos = (n) => `$${n.toLocaleString('es-CO')}`;
const fecha = (d) => new Date(d).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Bogota' });

function Lapiz() {
  return (
    <svg className="cq-lapiz" viewBox="0 0 620 46" aria-hidden="true">
      <path d="M14 34 72 45h540v-6H72z" fill="#152d60" opacity=".16" />
      <path d="M4 20 66 2v36z" fill="#f3cf9b" /><path d="M4 20 66 26v12z" fill="#d9ab6c" /><path d="M4 20 23 14.500v11z" fill="#c22f3f" />
      <path d="M66 2h470v12H62z" fill="#ef6a75" /><path d="M62 14h474v13H64z" fill="#d94453" /><path d="M64 27h472v11H66z" fill="#ad2c3b" />
      <path d="M66 2q-9 6-4 12-6 7 2 13-5 6 2 11" fill="none" stroke="#f3cf9b" strokeWidth="3" />
      <path d="M536 2h38v36h-38z" fill="#c9ced9" /><path d="M536 27h38v11h-38z" fill="#949cad" /><path d="M545 2v36M555 2v36M565 2v36" stroke="#7d8598" strokeWidth="2" />
      <path d="M574 3h26q14 0 14 17t-14 17h-26z" fill="#f2b8bd" /><path d="M574 26h39q-3 11-13 11h-26z" fill="#d98f97" />
    </svg>
  );
}

/** El diagrama PRISMA de cualquier revisión, todavía sin números. */
function Prisma() {
  const caja = (x, y, w, t) => <g key={`${x}-${y}`}><rect x={x} y={y} width={w} height="30" fill="#fff" stroke="#3a4766" /><text x={x + 9} y={y + 19}>{t}</text></g>;
  return (
    <svg className="cq-prisma" viewBox="0 0 300 172" role="img" aria-label="Diagrama de selección de estudios, con los números por llenar">
      <path d="M75 30v24m0 30v24m0 30v24M136 69h38M136 123h38" fill="none" stroke="#3a4766" />
      {caja(0, 0, 150, 'Registros encontrados')}{caja(0, 54, 136, 'Leídos por título')}{caja(0, 108, 136, 'Leídos completos')}{caja(174, 54, 126, 'Descartados')}{caja(174, 108, 126, 'Descartados')}
      <g className="cq-mano"><text x="158" y="22">¿cuántos?</text><text x="196" y="103">¿por qué?</text></g>
    </svg>
  );
}

function Borrador() {
  return (
    <div className="cq-mesa">
      <article className="cq-hoja" aria-label="Borrador de ejemplo con correcciones a mano">
        <header><span>Artículo de revisión</span><span>Borrador 3</span></header>
        <p className="cq-tachado"><del>Consideraciones generales sobre los antibióticos en Colombia</del><i className="cq-n cq-roja">¿y qué quieres saber?</i></p>
        <p className="cq-titulo"><mark>¿Cómo ha cambiado la venta de antibióticos sin fórmula en Colombia desde que se restringió?</mark></p>
        <p className="cq-autor"><i className="cq-n">aquí va tu nombre</i><sup>1</sup></p>
        <div className="cq-cols">
          <div>
            <h3>Cómo buscamos</h3>
            <p>Buscamos en PubMed, SciELO y LILACS, <del>en los últimos años</del> <ins className="cq-n cq-roja">¿desde cuándo?</ins> sin límite de idioma. Dos personas eligieron los estudios por separado y resolvieron las diferencias con una tercera.</p>
            <p>Incluimos encuestas y estudios de paciente simulado hechos en droguerías del país<sup className="cq-cita">1</sup>.</p>
          </div>
          <figure><Prisma /><figcaption><b>Figura 1.</b> Selección de los estudios.</figcaption></figure>
        </div>
        <h3>Referencias</h3>
        <p className="cq-ref">1. Caamaño-López JC, Torres-Chaverra RJ, Fonseca-Meneses AN, Pérez-Cujia EJ, Domínguez-Quintero V, Ortiz-Centeno HY, et al. High prevalence of antibiotic purchase without prescription in community pharmacies in Bucaramanga, Colombia. IJID Reg. 2026;20:100956. <i className="cq-n cq-ok">ya la abrí, sí dice eso</i></p>
      </article>
      <Lapiz />
    </div>
  );
}

function Fichero({ abierto }) {
  const [area, setArea] = useState(0);
  const tabs = useRef([]);
  const g = C.preguntas[area];
  const mover = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const n = (area + d + C.preguntas.length) % C.preguntas.length;
    setArea(n); tabs.current[n]?.focus();
  };
  return (
    <div className={`cq-fichero cq-${g.color}`}>
      <div className="cq-tabs" role="tablist" aria-label="Área de la pregunta" onKeyDown={mover}>
        {C.preguntas.map((p, i) => <button key={p.area} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`cq-t${i}`} aria-selected={i === area} aria-controls="cq-cajon" tabIndex={i === area ? 0 : -1} className={`cq-${p.color}`} onClick={() => setArea(i)}>{p.area}</button>)}
      </div>
      <div className="cq-cajon" id="cq-cajon" role="tabpanel" aria-labelledby={`cq-t${area}`}>
        {g.fichas.map(([t, q, tipo, paso]) => (
          <article key={t} className="cq-ficha">
            <small>{tipo}</small><h3>{t}</h3><p>{q}</p>
            <p className="cq-n cq-paso">{paso}</p>
            <Link to={abierto ? `/aula/concurso?${new URLSearchParams({ titulo: t, pregunta: q })}` : '/aula/salas'}>{abierto ? 'Participar con esta pregunta' : 'Buscarla en las salas'}</Link>
          </article>
        ))}
      </div>
    </div>
  );
}

const TRAMOS = [['Leer y preguntar', 0], ['Elegir y escribir', 4], ['Discutir y revisar', 8]];

function Semanas() {
  return (
    <div className="cq-meses">
      {TRAMOS.map(([t, desde], m) => (
        <section key={t}><h3><span className="cq-n">mes {m + 1}</span>{t}</h3>
          <ol start={desde + 1}>{PLAN.slice(desde, desde + 4).map((p, i) => <li key={p}><Hojita n={desde + i + 1} /><p><b>Semana {desde + i + 1}</b>{p.replace(/^Semana \d+\. /, '')}</p></li>)}</ol>
        </section>
      ))}
    </div>
  );
}

function Puntaje() {
  return (
    <ol className="cq-regla">
      {RUBRICA.map((r) => <li key={r.clave} style={{ '--p': r.max }}><b>{r.max}</b><span>{r.titulo}</span></li>)}
    </ol>
  );
}

const ESTADO = {
  preparacion: { nota: 'La convocatoria abre pronto. Ese día anunciamos el premio.', boton: 'Elegir mi tema', a: '/aula/salas' },
  abierto: { boton: 'Inscribirme', a: '/aula/concurso' },
  evaluacion: { nota: 'La convocatoria cerró y el jurado está leyendo.', boton: 'Ver el concurso', a: '/aula/concurso' },
  premiado: { nota: 'El concurso terminó.', boton: 'Ver el artículo ganador', a: '/aula/concurso' },
};

export default function ConcursoArticulos() {
  const [c, setC] = useState({ estado: 'preparacion', premio: null, cierraEl: null });
  useEffect(() => updatePageSeo({ title: C.seoTitle, description: C.seoDescription, canonical: `https://edvanta.co${RUTA_CONCURSO}` }), []);
  useEffect(() => {
    const ctl = new AbortController();
    fetch(apiUrl('/api/concurso'), { signal: ctl.signal }).then((r) => (r.ok ? r.json() : null)).then((x) => { if (x && ESTADO[x.estado]) setC(x); }).catch(() => {});
    return () => ctl.abort();
  }, []);
  const e = ESTADO[c.estado];
  const abierto = c.estado === 'abierto';
  const nota = abierto ? `Recibimos artículos hasta el ${fecha(c.cierraEl)}.` : e.nota;
  const bases = basesDelConcurso({ equipoMaximo: EQUIPO_MAXIMO, fuentes: FUENTES_DEL_CONCURSO, palabras: PALABRAS_MINIMAS, meses: MESES }, c.premio);
  return (
    <div className="cq">
      <SiteHeader />
      <main>
        <section className="cq-hero">
          <div className="cq-w">
            <div className="cq-intro">
              <h1>{C.titulo}</h1>
              <p>{C.lead}</p>
              {c.premio && <p className="cq-premio"><b>{pesos(c.premio)}</b> para el equipo ganador</p>}
              <div className="cq-acc"><Link className="cq-btn" to={e.a}>{e.boton}</Link><a href="#bases">Leer las bases</a></div>
              <p className="cq-nota">{nota}</p>
            </div>
            <Borrador />
          </div>
        </section>

        <section className="cq-preg">
          <div className="cq-w">
            <h2>Empieza con una pregunta de tu trabajo</h2>
            <p className="cq-sub">Todas se responden con literatura o documentos públicos. Toma una, cámbiala o trae la tuya.</p>
            <Fichero abierto={abierto} />
          </div>
        </section>

        <section className="cq-plan">
          <div className="cq-w">
            <h2>Así se llena la página, semana a semana</h2>
            <p className="cq-sub">Al inscribirte, el plan queda en tu espacio del Aula con fechas. Ahí escribes, guardas las referencias e invitas a tu equipo.</p>
            <Semanas />
          </div>
        </section>

        <section className="cq-jur">
          <div className="cq-w">
            <div className="cq-ciego">
              <div><h2>El jurado ve el artículo, no tu nombre</h2><p>Cada equipo entra con un código. Los nombres aparecen cuando ya hay un ganador.</p></div>
              <div className="cq-sobre" role="img" aria-label="Ejemplo de artículo con los autores tapados y el código ART-7KQ2MX"><i /><i /><b>ART-7KQ2MX</b></div>
            </div>
            <h3>Cien puntos, repartidos así</h3>
            <Puntaje />
          </div>
        </section>

        <section className="cq-bases" id="bases">
          <div className="cq-w">
            <div><h2>Bases del concurso</h2><p>Un artículo inédito de {PALABRAS_MINIMAS.toLocaleString('es-CO')} palabras o más, con al menos {FUENTES_DEL_CONCURSO} referencias.</p></div>
            <div>{bases.map(([t, x]) => <details key={t}><summary>{t}</summary><p>{x}</p></details>)}</div>
          </div>
        </section>

        <section className="cq-fin">
          <div className="cq-w">
            <p className="cq-linea"><span className="cq-n">tu nombre</span></p>
            <h2>Este espacio está libre</h2>
            <Link className="cq-btn" to={e.a}>{e.boton}</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
