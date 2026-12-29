/**
 * Una diapositiva con estilo de apuntes (`estilo: 'apuntes'` en la pieza
 * `presentaciones`): hoja de cuaderno, título con resaltador, notas
 * adhesivas, globos con la frase que se dice y las figuras de la clase.
 *
 * Todo es texto y HTML: se lee con lector de pantalla, se copia y se
 * traduce. La letra manuscrita va solo en títulos, datos y notas.
 */
import { ArrowRight, Check, X } from 'lucide-react';
import { LICENCIAS } from '../../../api/lib/experiencia-piezas.js';
import Figura from './Figura';
import { iconoDe } from './iconos';
import { Citas, Rico } from './texto';
import './formato.css';
import './apunte.css';

const SIN_CITAS = { idBase: 'apunte', vancouver: false };
/** [3] o [3,4] en una figura: en la diapositiva las fuentes van al pie. */
const sinCita = (v) => {
  if (typeof v === 'string') return v.replace(/\s*\[\d+(?:[,–-]\d+)*\]/g, '');
  if (Array.isArray(v)) return v.map(sinCita);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, sinCita(x)]));
  return v;
};

export function CreditoDeImagen({ credito: c }) {
  if (!c) return null;
  return (
    <>Imagen: <a href={c.url} target="_blank" rel="noopener noreferrer">{c.fuente}</a>. {LICENCIAS[c.licencia] ? <a href={LICENCIAS[c.licencia]} target="_blank" rel="license noopener noreferrer">{c.licencia}</a> : c.licencia}.{c.cambios ? ` ${c.cambios}.` : ''}</>
  );
}

/** `s`: diapositiva validada. `imagen` y `figura`: las de la clase que nombra. */
export default function Apunte({ s, imagen = null, figura = null, nivel: Titulo = 'h3' }) {
  const Icono = s.icono ? iconoDe(s.icono) : null;
  const lado = Boolean(imagen || figura);
  return (
    <Citas.Provider value={SIN_CITAS}>
      <div className={`ap ap-${s.tono}`}>
        <div className="ap-cab">
          <Titulo><mark><Rico>{s.titulo}</Rico></mark></Titulo>
          {Icono && <span className="ap-ic" aria-hidden="true"><Icono strokeWidth={1.7} /></span>}
        </div>
        <div className={`ap-cu${lado ? ' ap-dos' : ''}${figura && figura.tipo !== 'grafico' ? ' ap-ancha' : ''}`}>
          <div className="ap-tx">
            {s.dato && <p className="ap-dato"><b>{s.dato.valor}</b><span><Rico>{s.dato.texto}</Rico></span></p>}
            {s.puntos.length > 0 && (s.pasos
              ? <ol className="ap-pasos">{s.puntos.map((t) => <li key={t}><span><Rico>{t}</Rico></span></li>)}</ol>
              : <ul className="ap-puntos">{s.puntos.map((t) => <li key={t}><ArrowRight aria-hidden="true" strokeWidth={2.4} /><span><Rico>{t}</Rico></span></li>)}</ul>)}
            {s.compara && (
              <div className="ap-comp">
                {s.compara.map((c, i) => (
                  <section key={c.titulo} data-lado={i ? 'si' : 'no'}>
                    <h4>{i ? <Check aria-hidden="true" strokeWidth={3} /> : <X aria-hidden="true" strokeWidth={3} />}<Rico>{c.titulo}</Rico></h4>
                    <ul>{c.puntos.map((t) => <li key={t}><Rico>{t}</Rico></li>)}</ul>
                  </section>
                ))}
              </div>
            )}
            {s.frase && <blockquote className="ap-globo"><Rico>{s.frase}</Rico></blockquote>}
          </div>
          {imagen && (
            <figure className="ap-foto">
              <img src={imagen.src} alt={imagen.alt} width={imagen.ancho} height={imagen.alto} loading="lazy" decoding="async" draggable={false} />
              {imagen.credito && <figcaption><CreditoDeImagen credito={imagen.credito} /></figcaption>}
            </figure>
          )}
          {figura && <div className="ap-fig c-ex"><Figura figura={sinCita(figura)} numero={0} /></div>}
        </div>
        {s.nota && <p className="ap-nota"><Rico>{s.nota}</Rico></p>}
      </div>
    </Citas.Provider>
  );
}
