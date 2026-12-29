import {
  Alerta, Barras, Ciclo, Claves, Cta, MapaRadial, Quiz, Triangulo,
} from './Visuales';
import { ConCitas } from './ConCitas';
import { RE_CITA } from '../../lib/vademecum/html.js';

export { ConCitas };

/** Los bloques de una sección del vademécum: párrafos, listas, pasos, tablas, notas y visuales. */
export default function Bloques({ bloques = [] }) {
  return (
    <div className="vd-bloques space-y-5">
      {bloques.map((b, i) => {
        if (typeof b === 'string') return <p key={i}><ConCitas texto={b} /></p>;
        if (b.subtitulo) return <h3 key={i}><ConCitas texto={b.subtitulo} /></h3>;
        if (b.nota) return <p key={i} className="vd-nota"><ConCitas texto={b.nota} /></p>;
        if (b.lista) return <ul key={i} className="list-disc space-y-2 pl-6">{b.lista.map((t) => <li key={t}><ConCitas texto={t} /></li>)}</ul>;
        if (b.pasos) return <ol key={i} className="list-decimal space-y-2 pl-6">{b.pasos.map((t) => <li key={t}><ConCitas texto={t} /></li>)}</ol>;
        if (b.imagen) return <figure key={i}><img src={b.imagen.src} alt={b.imagen.alt} loading="lazy" decoding="async" className="mx-auto h-auto max-h-96 max-w-full" /></figure>;
        if (b.mapa) return <MapaRadial key={i} mapa={b.mapa} />;
        if (b.triangulo) return <Triangulo key={i} triangulo={b.triangulo} />;
        if (b.ciclo) return <Ciclo key={i} ciclo={b.ciclo} />;
        if (b.barras) return <Barras key={i} barras={b.barras} />;
        if (b.claves) return <Claves key={i} claves={b.claves} />;
        if (b.alerta) return <Alerta key={i} alerta={b.alerta} />;
        if (b.quiz) return <Quiz key={i} quiz={b.quiz} />;
        if (b.cta) return <Cta key={i} cta={b.cta} />;
        if (b.tabla) {
          return (
            <div key={i} className="vd-tabla overflow-x-auto">
              <table>
                <thead>
                  <tr>{b.tabla.columnas.map((c) => <th key={c}><ConCitas texto={c} /></th>)}</tr>
                </thead>
                <tbody>
                  {b.tabla.filas.map((f, j) => (
                    <tr key={j}>
                      {f.map((c, k) => <td key={k} data-col={String(b.tabla.columnas[k] ?? '').replace(RE_CITA, '')}><ConCitas texto={c} /></td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}
