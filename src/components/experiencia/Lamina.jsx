/**
 * Una lámina de la clase (`estilo: 'lamina'` en la pieza `presentaciones`):
 * dibujo médico a color con sus etiquetas, el mapa de ideas, una imagen real
 * con crédito, una figura de la clase, una comparación o los pasos.
 *
 * La misma lámina se pasa como diapositiva, sigue el audio y se imprime en
 * carta (`impresa`, scripts/generar-laminas-pdf.mjs). Todo el texto es HTML:
 * nada va escrito dentro de los dibujos.
 */
import { useEffect, useRef, useState } from 'react';
import { Check, Sparkles, X } from 'lucide-react';
import { LICENCIAS } from '../../../api/lib/experiencia-piezas.js';
import Figura from './Figura';
import { iconoDe } from './iconos';
import { Citas, Rico } from './texto';
import './formato.css';
import './lamina.css';

export const LOGO = '/img/logo-edvanta.svg';
const SIN_CITAS = { idBase: 'lamina', vancouver: false };
/** [3] o [3,4] en una figura: en la lámina las fuentes van al pie. */
const sinCita = (v) => {
  if (typeof v === 'string') return v.replace(/\s*\[\d+(?:[,–-]\d+)*\]/g, '');
  if (Array.isArray(v)) return v.map(sinCita);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, sinCita(x)]));
  return v;
};
// El número no se separa de su unidad al partir la línea.
const UNIDAD = /(\d) (?=(?:%|°C|mg|mL|kg)(?![\p{L}\d]))/gu;
const T = ({ children }) => <Rico>{String(children || '').replace(UNIDAD, '$1\u00a0')}</Rico>;

/** «Una **cucharadita** no mide»: lo marcado se resalta en amarillo. */
const Resaltado = ({ children }) => String(children).split(/\*\*([^*]+)\*\*/g).map((t, i) => (i % 2 ? <mark key={i}>{t}</mark> : t));

export function CreditoDeImagen({ credito: c }) {
  if (!c) return null;
  return (
    <>Imagen: <a href={c.url} target="_blank" rel="noopener noreferrer">{c.fuente}</a>. {LICENCIAS[c.licencia] ? <a href={LICENCIAS[c.licencia]} target="_blank" rel="license noopener noreferrer">{c.licencia}</a> : c.licencia}.{c.cambios ? ` ${c.cambios}.` : ''}</>
  );
}

/**
 * El dibujo con sus etiquetas a los lados y una línea hasta lo que nombran.
 * Un dibujo apaisado lleva las etiquetas debajo, una por objeto. En pantallas
 * angostas no hay línea: el número del dibujo es el de la tarjeta.
 */
const APAISADO = 1.75;
/** El color sigue el orden, o el del objeto que señala (`color`, 0–4). */
const color = (e, i) => `var(--lm-${(e?.color ?? i) % 5})`;
function Escena({ ilustracion: m, etiquetas }) {
  const caja = useRef(null);
  const [lineas, setLineas] = useState([]);
  const abajo = m.ancho / m.alto > APAISADO;
  useEffect(() => {
    const el = caja.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const medir = () => {
      const base = el.getBoundingClientRect();
      const foto = el.querySelector('.lm-foto').getBoundingClientRect();
      if (!base.width) return;
      // La pantalla completa puede escalar: se mide en la unidad del dibujo.
      const k = el.offsetWidth / base.width;
      setLineas([...el.querySelectorAll('.lm-et')].map((n) => {
        const e = etiquetas[Number(n.dataset.n)];
        const r = n.getBoundingClientRect();
        const [x, y] = abajo ? [r.left + r.width / 2, r.top] : [e.lado === 'izq' ? r.right : r.left, r.top + r.height / 2];
        const [x1, y1] = [(x - base.left) * k, (y - base.top) * k];
        const [x2, y2] = [(foto.left - base.left + (foto.width * e.x) / 100) * k, (foto.top - base.top + (foto.height * e.y) / 100) * k];
        return { n: Number(n.dataset.n), x1, y1, x2, y2 };
      }));
    };
    const obs = new ResizeObserver(medir);
    obs.observe(el);
    el.querySelectorAll('.lm-et,.lm-foto').forEach((n) => obs.observe(n));
    medir();
    return () => obs.disconnect();
  }, [etiquetas, abajo]);
  const lado = (cual) => (
    <ul className={`lm-lado lm-${cual}`}>
      {etiquetas.map((e, i) => (abajo || e.lado === cual) && (
        <li key={e.titulo} className="lm-et" data-n={i} style={{ '--c': color(e, i), '--o': Math.round(e.y) }}>
          <i aria-hidden="true">{i + 1}</i>
          <div><b><T>{e.titulo}</T></b>{e.texto && <span><T>{e.texto}</T></span>}</div>
        </li>
      ))}
    </ul>
  );
  const lados = abajo ? ['abajo'] : ['izq', 'der'].filter((c) => etiquetas.some((e) => e.lado === c));
  return (
    <div className={`lm-escena lm-con-${lados.join('-')}`} ref={caja} style={{ '--n': etiquetas.length, '--r': m.ancho / m.alto }}>
      {lados.includes('izq') && lado('izq')}
      <div className="lm-foto" style={{ aspectRatio: `${m.ancho} / ${m.alto}` }}>
        <img src={m.src} alt={m.alt} width={m.ancho} height={m.alto} loading="lazy" decoding="async" draggable={false} />
        {etiquetas.map((e, i) => <i key={e.titulo} className="lm-punto" aria-hidden="true" style={{ '--c': color(e, i), left: `${e.x}%`, top: `${e.y}%` }}>{i + 1}</i>)}
      </div>
      {lados.includes('der') && lado('der')}
      {abajo && lado('abajo')}
      <svg className="lm-lineas" aria-hidden="true">
        {lineas.map((l) => <g key={l.n} style={{ '--c': color(etiquetas[l.n], l.n) }}><path d={`M${l.x1} ${l.y1}L${l.x2} ${l.y2}`} /><circle cx={l.x2} cy={l.y2} r="5" /></g>)}
      </svg>
    </div>
  );
}

function Mapa({ mapa }) {
  return (
    <div className="lm-mapa" data-muchas={mapa.ramas.length > 4 || undefined} style={{ '--n': mapa.ramas.length }}>
      <p className="lm-centro"><T>{mapa.centro}</T></p>
      <ul>
        {mapa.ramas.map((r, i) => {
          const Icono = iconoDe(r.icono);
          return (
            <li key={r.titulo} style={{ '--c': `var(--lm-${i % 5})` }}>
              <b><Icono aria-hidden="true" strokeWidth={2} /><span><T>{r.titulo}</T></span></b>
              <ul>{r.nodos.map((t) => <li key={t}><T>{sinCita(t)}</T></li>)}</ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Lo que se le pide a la IA y lo que contesta, en una ventana sin marca. */
function Chat({ chat }) {
  return (
    <figure className="lm-chat">
      <figcaption><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><b><T>{chat.titulo}</T></b></figcaption>
      <ol>
        {chat.mensajes.map((m) => (
          <li key={m.texto} data-de={m.de}>
            <span className="lm-chat__de">{m.de === 'tu' ? 'Tú' : <><Sparkles aria-hidden="true" strokeWidth={2.4} />La IA</>}</span>
            <p><T>{m.texto}</T></p>
          </li>
        ))}
      </ol>
      {chat.pie && <p className="lm-chat__pie"><T>{chat.pie}</T></p>}
    </figure>
  );
}

/** Referencias escritas completas, para la hoja impresa y la pestaña aparte. */
function Pie({ s, imagen, fuentes, impresa }) {
  if (!s.ilustracion && !imagen && !impresa) return null;
  return (
    <footer className="lm-pie">
      <div>
        {impresa && fuentes?.map((r) => <p key={r.n}>{r.n}. {r.cita} {r.url && <a href={r.url}>{r.url.replace(/^https?:\/\/(www\.)?/, '')}</a>}</p>)}
        {imagen?.credito && <p><CreditoDeImagen credito={imagen.credito} /></p>}
      </div>
      <p>{s.ilustracion && <>Ilustración creada con IA para Edvanta</>}{impresa && <><br />edvanta.co</>}</p>
    </footer>
  );
}

/**
 * `s`: diapositiva validada. `imagen`, `figura` y `mapa`: los de la clase que
 * la lámina nombra. `fuentes`: [{ n, cita, url }], solo se escriben al imprimir.
 */
export default function Lamina({ s, rotulo, imagen = null, figura = null, mapa = null, fuentes = null, impresa = false, nivel: Titulo = 'h3' }) {
  const etiquetas = s.etiquetas || [];
  const textos = !s.pasos && s.puntos.length > 0;
  const alLado = !etiquetas.length && (s.ilustracion || imagen || figura);
  const junto = alLado && (textos || s.dato || s.frase || s.pasos);
  // Más de cuatro pasos, o pasos largos, van en dos filas.
  const enDos = s.puntos.length > 4 || (s.puntos.length === 4 && s.puntos.some((t) => t.length > 45));
  const pasos = s.pasos && <ol className="lm-pasos" style={{ '--n': enDos ? Math.ceil(s.puntos.length / 2) : s.puntos.length }}>{s.puntos.map((t, i) => <li key={t} style={{ '--c': `var(--lm-p${i % 4})` }}><i aria-hidden="true">{i + 1}</i><span><T>{t}</T></span></li>)}</ol>;
  // Si la figura se llama igual que la lámina, su título no se escribe dos veces.
  const repite = figura && figura.titulo === s.titulo.replaceAll('**', '');
  const visual = (
    <>
      {s.ilustracion && !etiquetas.length && (
        <div className="lm-foto" style={{ '--r': s.ilustracion.ancho / s.ilustracion.alto }}><img src={s.ilustracion.src} alt={s.ilustracion.alt} width={s.ilustracion.ancho} height={s.ilustracion.alto} loading="lazy" decoding="async" draggable={false} /></div>
      )}
      {imagen && <figure className="lm-real"><img src={imagen.src} alt={imagen.alt} width={imagen.ancho} height={imagen.alto} loading="lazy" decoding="async" draggable={false} /></figure>}
      {figura && <div className={`lm-fig${repite ? ' lm-sin-titulo' : ''}`}><Figura figura={sinCita(figura)} numero={0} /></div>}
    </>
  );
  const frase = s.frase && <blockquote className="lm-frase"><T>{s.frase}</T></blockquote>;
  const dicho = (
    <>
      {s.dato && <p className="lm-dato"><b className={s.dato.valor.length > 7 ? 'lm-largo' : undefined}><T>{s.dato.valor}</T></b><span><T>{s.dato.texto}</T></span></p>}
      {textos && <ul className="lm-puntos">{s.puntos.map((t, i) => <li key={t} style={{ '--c': s.marca === 'no' ? 'var(--lm-2)' : `var(--lm-${i % 5})` }}>{s.marca === 'no' ? <X aria-hidden="true" strokeWidth={3.2} /> : <Check aria-hidden="true" strokeWidth={3.2} />}<span><T>{t}</T></span></li>)}</ul>}
      {s.pasos && alLado && pasos}
    </>
  );
  return (
    <Citas.Provider value={SIN_CITAS}>
      <div className={`lm lm-t-${s.tono}${impresa ? ' lm-hoja' : ''}`}>
        <header className="lm-cab">
          <div>
            <p className="lm-pildora">{rotulo}</p>
            <Titulo><Resaltado>{s.titulo}</Resaltado></Titulo>
          </div>
          <img className="lm-logo" src={LOGO} alt="Edvanta" width="170" height="92" />
        </header>
        <div className="lm-cu">
          {etiquetas.length > 0 && <Escena ilustracion={s.ilustracion} etiquetas={etiquetas} />}
          {s.mapa && mapa && <Mapa mapa={mapa} />}
          {junto ? <div className={`lm-dos${figura ? ' lm-dos-fig' : ''}${s.ancha ? ' lm-ancha' : ''}${s.pasos && s.puntos.length > 4 ? ' lm-dos-pasos' : ''}`}><div className="lm-visual">{visual}</div><div className="lm-dicho">{dicho}{frase}</div></div> : <>{alLado && <div className="lm-visual">{visual}</div>}{pasos}{dicho}</>}
          {s.chat && <Chat chat={s.chat} />}
          {s.compara && (
            <div className="lm-comp" data-neutra={s.neutra || undefined}>
              {s.compara.map((c, i) => (
                <section key={c.titulo} data-lado={i ? 'si' : 'no'}>
                  <h4>{s.neutra ? null : i ? <Check aria-hidden="true" strokeWidth={3} /> : <X aria-hidden="true" strokeWidth={3} />}<T>{c.titulo}</T></h4>
                  <ul>{c.puntos.map((t) => <li key={t}><T>{t}</T></li>)}</ul>
                </section>
              ))}
            </div>
          )}
          {!junto && frase}
          {s.nota && <p className="lm-nota"><T>{s.nota}</T></p>}
        </div>
        <Pie s={s} imagen={imagen} fuentes={fuentes} impresa={impresa} />
      </div>
    </Citas.Provider>
  );
}
