/**
 * Figuras de la clase: tabla, flujo de decisión, línea de tiempo, gráfico,
 * esquema y recuadro clave. HTML y SVG con texto real: se leen con lector de
 * pantalla, se copian, se traducen y se imprimen.
 */
import { AlertTriangle, ArrowDown, ArrowRight, CheckCircle2, Hash, Lightbulb, OctagonAlert } from 'lucide-react';
import { sinCitas } from '../../../api/lib/citas-vancouver.js';
import { iconoDe } from './iconos';
import Dibujo from './dibujos';
import { Rico } from './texto';

const SENAL = { bien: CheckCircle2, alerta: AlertTriangle, alto: OctagonAlert };
function Senal({ tono }) {
  const Icono = SENAL[tono];
  return Icono ? <Icono size={17} aria-hidden="true" /> : null;
}

function Tabla({ f }) {
  return (
    <div className="fig-tabla" tabIndex={0} role="region" aria-label={f.titulo}>
      <table>
        <thead><tr>{f.columnas.map((c) => <th key={c} scope="col"><Rico>{c}</Rico></th>)}</tr></thead>
        <tbody>
          {f.filas.map((fila) => (
            <tr key={fila.join('|')}>
              {fila.map((t, i) => (i
                ? <td key={i} data-col={sinCitas(f.columnas[i])}><div><Rico>{t}</Rico></div></td>
                : <th key={i} scope="row" data-col={sinCitas(f.columnas[0])}><Rico>{t}</Rico></th>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Flujo({ f }) {
  return (
    <ol className="fig-flujo">
      {f.preguntas.map((p, i) => (
        <li key={p.pregunta}>
          <p className="fig-flujo__pregunta"><span aria-hidden="true">{i + 1}</span><Rico>{p.pregunta}</Rico></p>
          <ul style={{ '--n': p.respuestas.length }}>
            {p.respuestas.map((r) => (
              <li key={r.cuando} data-tono={r.tono}>
                <strong><Senal tono={r.tono} />{r.cuando}</strong>
                <span><Rico>{r.hacer}</Rico></span>
                {r.sigue && i < f.preguntas.length - 1 && <em>Sigue a la pregunta {i + 2} <ArrowDown size={14} aria-hidden="true" /></em>}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function LineaDeTiempo({ f }) {
  return (
    <ol className="fig-tiempo" style={{ '--n': f.hitos.length > 6 ? Math.ceil(f.hitos.length / 2) : f.hitos.length }}>
      {f.hitos.map((h) => (
        <li key={h.cuando + h.titulo} data-tono={h.tono}>
          <span className="fig-tiempo__cuando"><Rico>{h.cuando}</Rico></span>
          <strong><Rico>{h.titulo}</Rico></strong>
          {h.texto && <span><Rico>{h.texto}</Rico></span>}
        </li>
      ))}
    </ol>
  );
}

function Grafico({ f }) {
  const conRango = f.barras.some((b) => b.min !== undefined);
  const tope = Math.max(...f.barras.map((b) => b.max ?? b.valor), f.referencia?.valor ?? 0) * 1.04;
  const x = (v) => `${(Math.max(0, v) / tope) * 100}%`;
  return (
    <div className="fig-grafico">
      <p className="fig-grafico__eje"><Rico>{f.eje}</Rico></p>
      <ul>
        {f.barras.map((b) => (
          <li key={b.etiqueta} data-tono={b.tono}>
            <span className="fig-grafico__etiqueta"><Rico>{b.etiqueta}</Rico></span>
            <span className="fig-grafico__pista" aria-hidden="true">
              {f.referencia && <i className="fig-grafico__linea" style={{ left: x(f.referencia.valor) }} />}
              {conRango
                ? <><i className="fig-grafico__rango" style={{ left: x(b.min), width: `calc(${x(b.max)} - ${x(b.min)})` }} /><i className="fig-grafico__punto" style={{ left: x(b.valor) }} /></>
                : <i className="fig-grafico__barra" style={{ width: x(b.valor) }} />}
            </span>
            <span className="fig-grafico__valor">{b.rotulo}</span>
          </li>
        ))}
      </ul>
      {f.referencia && <p className="fig-grafico__clave"><i aria-hidden="true" /> {f.referencia.texto}</p>}
    </div>
  );
}

function Esquema({ f }) {
  return (
    <div className="fig-esquema">
      {f.origen && <p className="fig-esquema__origen"><Dibujo nombre="comprimido" size={40} /><Rico>{f.origen}</Rico></p>}
      <ul style={{ '--n': f.nodos.length }}>
        {f.nodos.map((n) => {
          const Icono = iconoDe(n.icono);
          return (
            <li key={n.titulo} data-tono={n.tono}>
              <span className="fig-esquema__dibujo">{n.dibujo ? <Dibujo nombre={n.dibujo} size={72} /> : <Icono size={34} aria-hidden="true" />}</span>
              <strong><Rico>{n.titulo}</Rico></strong>
              {n.efecto && <span className="fig-esquema__efecto"><Rico>{n.efecto}</Rico></span>}
              <span><Rico>{n.texto}</Rico></span>
            </li>
          );
        })}
      </ul>
      {f.resultado && <p className="fig-esquema__resultado"><ArrowRight size={18} aria-hidden="true" /><span><Rico>{f.resultado}</Rico></span></p>}
    </div>
  );
}

const CLAVE = { idea: Lightbulb, alerta: AlertTriangle, dato: Hash };

const CUERPO = { tabla: Tabla, flujo: Flujo, linea_de_tiempo: LineaDeTiempo, grafico: Grafico, esquema: Esquema };

export default function Figura({ figura: f, numero }) {
  if (f.tipo === 'clave') {
    const Icono = CLAVE[f.variante] || Lightbulb;
    return (
      <aside className="fig-clave" data-variante={f.variante}>
        <Icono size={22} aria-hidden="true" />
        <div>
          <p className="fig-clave__titulo"><Rico>{f.titulo}</Rico></p>
          {f.dato && <p className="fig-clave__dato">{f.dato}</p>}
          <p><Rico>{f.texto}</Rico></p>
          {f.fuente && <p className="fig__fuente">Fuente: <Rico>{f.fuente}</Rico></p>}
        </div>
      </aside>
    );
  }
  const Cuerpo = CUERPO[f.tipo];
  if (!Cuerpo) return null;
  return (
    <figure className="fig">
      <figcaption>{numero ? <span>Figura {numero}</span> : null}<strong><Rico>{f.titulo}</Rico></strong></figcaption>
      {f.alt && <p className="sr-only">{f.alt}</p>}
      <Cuerpo f={f} />
      {f.nota && <p className="fig__nota"><Rico>{f.nota}</Rico></p>}
      {f.fuente && <p className="fig__fuente">Fuente: <Rico>{f.fuente}</Rico></p>}
    </figure>
  );
}
