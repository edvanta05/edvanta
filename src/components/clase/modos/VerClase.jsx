/**
 * «Ver»: la clase en pantallas, una idea a la vez. Se pasa con el dedo, los
 * botones o las flechas. Con la voz encendida avanza sola y se detiene en
 * cada pregunta, para responder sin afán.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, FileText, Play, Volume2, VolumeX, X } from 'lucide-react';
import { useDialogoModal } from '../../../hooks/useDialogoModal';
import Figura from '../../experiencia/Figura';
import Lamina from '../../experiencia/Lamina';
import { Credito, Pausa } from '../../experiencia/piezas';
import { Citas } from '../../experiencia/texto';
import '../../../styles/edvanta-clase.css';
import '../../experiencia/formato.css';
import FinDeClase from './FinDeClase';
import { pantallasDeClase } from './pantallas';
import { inicioDe, parteActual, pausar, tocar, useVoz, estadoDeVoz } from './voz';

const SIN_CITAS = { idBase: 'ver', vancouver: false };

function Pantalla({ p, d, marca, siguiente, onSalir, onVideo }) {
  if (p.tipo === 'portada') {
    return (
      <div className="m-portada">
        {p.imagen && <img src={p.imagen.src} alt={p.imagen.alt} width={p.imagen.ancho} height={p.imagen.alto} />}
        <h2>{p.titulo}</h2>
        <p>{p.texto}</p>
        {onVideo && <button type="button" className="m-b2" onClick={onVideo}><Play className="i" aria-hidden="true" />Prefiero el video de la clase</button>}
      </div>
    );
  }
  if (p.tipo === 'lamina') {
    const { lamina: s } = p;
    return (
      <>
        <Lamina
          s={s} nivel="h2" rotulo={`Lámina ${p.n} de ${p.total}`}
          imagen={s.imagen ? d.ilustraciones.find((m) => m.src === s.imagen) : null}
          figura={s.figura === undefined ? null : d.figuras[s.figura]} mapa={s.mapa ? d.mapa : null}
        />
        {onVideo && p.n === 1 && <button type="button" className="m-b2" onClick={onVideo}><Play className="i" aria-hidden="true" />Prefiero el video de la clase</button>}
      </>
    );
  }
  if (p.tipo === 'lista') return <><h2>{p.titulo}</h2><ul className="m-li">{p.items.map((x) => <li key={x}><Check className="i" aria-hidden="true" /><span>{x}</span></li>)}</ul></>;
  if (p.tipo === 'imagen') return <figure className="m-img"><img src={p.imagen.src} alt={p.imagen.alt} width={p.imagen.ancho} height={p.imagen.alto} /><figcaption>{p.imagen.pie}<Credito credito={p.imagen.credito} /></figcaption></figure>;
  if (p.tipo === 'figura') return <div className="pg c-ex m-fig"><Citas.Provider value={SIN_CITAS}><Figura figura={p.figura} numero={0} /></Citas.Provider></div>;
  if (p.tipo === 'pausa') return <div className="pg c-ex m-fig"><Citas.Provider value={SIN_CITAS}><Pausa pausa={p.pausa} /></Citas.Provider></div>;
  if (p.tipo === 'fin') return <><h2>{p.titulo}</h2><FinDeClase d={d} modo="ver" marca={marca} siguiente={siguiente} onSalir={onSalir} /></>;
  return <><h2 className={p.primera ? undefined : 'm-sigue'}>{p.titulo}</h2><p className="m-idea">{p.texto}</p></>;
}

export default function VerClase({ d, titulo, desde = null, conAudio, marca, siguiente, onCerrar, onLeer, onVideo }) {
  const pantallas = useMemo(() => pantallasDeClase(d), [d]);
  const temas = useMemo(() => pantallas.reduce((a, p, n) => {
    const u = a[a.length - 1];
    if (u?.capitulo === p.capitulo) u.hasta = n; else a.push({ capitulo: p.capitulo, desde: n, hasta: n });
    return a;
  }, []), [pantallas]);
  const [i, setI] = useState(() => Math.max(0, desde ? pantallas.findIndex((p) => p.voces.includes(desde)) : 0));
  const [conVoz, setConVoz] = useState(() => conAudio && ['sonando', 'cargando'].includes(estadoDeVoz().fase));
  const panel = useDialogoModal(true);
  const cuerpo = useRef(null);
  const toque = useRef(null);
  const parte = useVoz(parteActual);
  const fase = useVoz((e) => e.fase);
  const p = pantallas[i];

  const ir = useCallback((n) => {
    const m = Math.min(Math.max(0, n), pantallas.length - 1);
    setI(m);
    if (!conVoz) return;
    const s = pantallas[m].voz && inicioDe(estadoDeVoz().pista, pantallas[m].voz);
    if (typeof s === 'number') tocar(s); else pausar();
  }, [pantallas, conVoz]);

  const cerrar = useCallback(() => onCerrar(pantallas[i].voz || pantallas[i - 1]?.voz), [onCerrar, pantallas, i]);

  useEffect(() => { cuerpo.current?.scrollTo?.({ top: 0 }); }, [i]);
  useEffect(() => {
    const alTeclear = (e) => {
      if (e.key === 'Escape') cerrar();
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName)) return;
      if (e.key === 'ArrowRight') ir(i + 1);
      if (e.key === 'ArrowLeft') ir(i - 1);
    };
    document.addEventListener('keydown', alTeclear);
    return () => document.removeEventListener('keydown', alTeclear);
  }, [i, ir, cerrar]);

  // La voz manda: al pasar a otra parte, cambia la pantalla. En una pregunta
  // se detiene y sigue cuando la persona pulsa «Siguiente».
  useEffect(() => {
    if (!conVoz || !['sonando', 'fin'].includes(fase)) return;
    if (fase === 'fin') { setI(pantallas.length - 1); return; }
    const actual = pantallas[i];
    if (actual.voces.includes(parte) || !actual.voz) return;
    if (pantallas[i + 1]?.tipo === 'pausa' && pantallas.findIndex((x) => x.voces.includes(parte)) > i) { pausar(); setI(i + 1); return; }
    const n = pantallas.findIndex((x) => x.voces.includes(parte));
    if (n >= 0) setI(n);
    // `i` no entra: cambia aquí mismo y la voz ya va con ella.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parte, fase, conVoz, pantallas]);

  const alternarVoz = () => {
    if (conVoz) { setConVoz(false); pausar(); return; }
    setConVoz(true);
    const s = p.voz && inicioDe(estadoDeVoz().pista, p.voz);
    if (typeof s === 'number') tocar(s);
  };

  return (
    <div
      className="m-ver" ref={panel} role="dialog" aria-modal="true" aria-label={`Ver la clase: ${titulo}`} tabIndex={-1}
      onTouchStart={(e) => {
        // Dentro de una tabla que se desliza, el gesto es de la tabla.
        const t = e.target.closest?.('.fig-tabla');
        toque.current = t && t.scrollWidth > t.clientWidth ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        if (!toque.current) return;
        const dx = e.changedTouches[0].clientX - toque.current.x;
        const dy = e.changedTouches[0].clientY - toque.current.y;
        toque.current = null;
        if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.6) ir(i + (dx < 0 ? 1 : -1));
      }}
    >
      <header>
        <div className="m-pasos" aria-hidden="true">
          {temas.map((t) => <span key={t.desde} style={{ '--p': `${i > t.hasta ? 100 : i < t.desde ? 0 : ((i - t.desde + 1) / (t.hasta - t.desde + 1)) * 100}%` }} />)}
        </div>
        <div className="m-cab">
          <p>{p.capitulo}<small>{i + 1} de {pantallas.length}</small></p>
          {conAudio && (
            <button type="button" className="m-ic" aria-pressed={conVoz} aria-label={conVoz ? 'Apagar la voz' : 'Encender la voz'} onClick={alternarVoz}>
              {conVoz ? <Volume2 className="i" aria-hidden="true" /> : <VolumeX className="i" aria-hidden="true" />}
            </button>
          )}
          <button type="button" className="m-ic" aria-label="Cerrar las pantallas" onClick={cerrar}><X className="i" aria-hidden="true" /></button>
        </div>
      </header>
      <div className="m-lona" ref={cuerpo} aria-live="polite">
        <div className={`m-caja${p.tipo === 'lamina' ? ' m-lamina' : ''}`} key={p.clave}>
          <Pantalla p={p} d={d} marca={marca} siguiente={siguiente} onSalir={cerrar} onVideo={onVideo} />
        </div>
      </div>
      <footer>
        <button type="button" className="m-ic" onClick={() => ir(i - 1)} disabled={i === 0} aria-label="Pantalla anterior"><ArrowLeft className="i" aria-hidden="true" /></button>
        {p.tipo === 'fin'
          ? <button type="button" className="m-b1" onClick={() => onLeer(pantallas[0].voz)}><FileText className="i" aria-hidden="true" />Leer la clase con sus fuentes</button>
          : <button type="button" className="m-b1" onClick={() => ir(i + 1)}>Siguiente<ArrowRight className="i" aria-hidden="true" /></button>}
      </footer>
    </div>
  );
}
