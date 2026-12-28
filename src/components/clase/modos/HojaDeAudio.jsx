/** «Escuchar»: el reproductor completo, con el texto de lo que suena. */
import { useEffect, useMemo, useRef } from 'react';
import { ChevronDown, FileText, Pause, Play, RotateCcw, RotateCw, GalleryHorizontalEnd } from 'lucide-react';
import { useDialogoModal } from '../../../hooks/useDialogoModal';
import FinDeClase from './FinDeClase';
import { VELOCIDADES, alternar, estadoDeVoz, irALaParte, irAlSegundo, mover, parteActual, ponerVelocidad, reloj, tocar, useVoz } from './voz';

function Avance() {
  const t = useVoz((e) => Math.floor(e.t));
  const dur = useVoz((e) => Math.floor(e.dur));
  const velocidad = useVoz((e) => e.velocidad);
  return (
    <div className="m-av">
      <input
        type="range" min="0" max={dur || 1} step="1" value={Math.min(t, dur)} aria-label="Avance del audio"
        aria-valuetext={`${reloj(t)} de ${reloj(dur)}`} style={{ '--p': `${dur ? (t / dur) * 100 : 0}%` }}
        onChange={(e) => irAlSegundo(Number(e.target.value))}
      />
      <span>{reloj(t)}</span>
      <span>Faltan {reloj((dur - t) / velocidad)}</span>
    </div>
  );
}

export default function HojaDeAudio({ d, partes, capitulos, titulo, imagen, marca, siguiente, onCerrar, onLeer, onVer }) {
  const panel = useDialogoModal(true);
  const cuerpo = useRef(null);
  const fase = useVoz((e) => e.fase);
  const parte = useVoz(parteActual);
  const velocidad = useVoz((e) => e.velocidad);
  const i = Math.max(0, partes.findIndex((p) => p.id === parte));
  const p = partes[i];
  const capitulo = useMemo(() => capitulos.findIndex((c) => c.titulo === p.capitulo), [capitulos, p]);
  const suena = fase === 'sonando' || fase === 'cargando';
  // En un podcast se lee lo que se oye, no la lectura de la clase.
  const dicho = d.audio?.textos?.[p.id];

  useEffect(() => {
    const alTeclear = (e) => { if (e.key === 'Escape') onCerrar(); };
    document.addEventListener('keydown', alTeclear);
    return () => document.removeEventListener('keydown', alTeclear);
  }, [onCerrar]);
  // Al cambiar de parte, el texto empieza desde arriba.
  useEffect(() => { cuerpo.current?.scrollTo?.({ top: 0 }); }, [parte]);

  return (
    <div className="m-velo">
      <button type="button" className="m-fuera" tabIndex={-1} aria-hidden="true" onClick={onCerrar} />
      <div className="m-hoja" ref={panel} role="dialog" aria-modal="true" aria-label={`Escuchar la clase: ${titulo}`} tabIndex={-1}>
        <header>
          <button type="button" className="m-ic" onClick={onCerrar} aria-label="Minimizar y seguir escuchando"><ChevronDown className="i" aria-hidden="true" /></button>
          <p><small>Tema {capitulo + 1} de {capitulos.length}</small><b>{p.capitulo}</b></p>
        </header>
        <div className="m-tx" ref={cuerpo}>
          {fase === 'fin' ? <FinDeClase d={d} modo="escuchar" marca={marca} siguiente={siguiente} onSalir={onCerrar} /> : (
            <>
              {imagen && p.id === partes[0].id && <img src={imagen.src} alt="" width={imagen.ancho} height={imagen.alto} />}
              {p.imagen !== undefined && <img className="m-lam" src={d.ilustraciones[p.imagen].src} alt={d.ilustraciones[p.imagen].alt} width={d.ilustraciones[p.imagen].ancho} height={d.ilustraciones[p.imagen].alto} />}
              {dicho ? dicho.map((x, n) => <p className="m-voz" key={n}>{x}</p>) : p.items ? <ul>{p.items.map((x) => <li key={x}>{x}</li>)}</ul> : <p className="m-voz">{p.texto}</p>}
            </>
          )}
        </div>
        <div className="m-mandos">
          {fase === 'error' && <p className="m-err" role="alert">No pudimos cargar el audio. Revisa tu conexión y vuelve a intentarlo, o sigue leyendo.</p>}
          <Avance />
          <div className="m-bot">
            <button type="button" className="m-vel" onClick={() => ponerVelocidad(VELOCIDADES[(VELOCIDADES.indexOf(velocidad) + 1) % VELOCIDADES.length])} aria-label={`Velocidad ${String(velocidad).replace('.', ',')}. Cambiar`}>
              {String(velocidad).replace('.', ',')}×
            </button>
            <button type="button" className="m-ic" onClick={() => mover(-15)} aria-label="Retroceder 15 segundos"><RotateCcw className="i" aria-hidden="true" /><small>15</small></button>
            <button type="button" className="m-play" onClick={alternar} aria-label={suena ? 'Pausar' : 'Reproducir'} data-carga={fase === 'cargando' || undefined}>
              {suena ? <Pause className="i" aria-hidden="true" /> : <Play className="i" aria-hidden="true" />}
            </button>
            <button type="button" className="m-ic" onClick={() => mover(15)} aria-label="Adelantar 15 segundos"><RotateCw className="i" aria-hidden="true" /><small>15</small></button>
            <label className="m-cap">
              <span>Temas</span>
              <select aria-label="Ir a un tema" value={capitulos[capitulo]?.id} onChange={(e) => (estadoDeVoz().empezada ? tocarParte(e.target.value) : irALaParte(e.target.value, false))}>
                {capitulos.map((c, n) => <option key={c.id} value={c.id}>{n + 1}. {c.titulo}</option>)}
              </select>
            </label>
          </div>
          <div className="m-otros">
            <button type="button" onClick={() => onLeer(p.id)}><FileText className="i" aria-hidden="true" />Leer desde aquí</button>
            <button type="button" onClick={() => onVer(p.id)}><GalleryHorizontalEnd className="i" aria-hidden="true" />Ver en pantallas</button>
          </div>
          <p className="m-ia">Voz generada con inteligencia artificial.</p>
        </div>
      </div>
    </div>
  );
}
const tocarParte = (id) => { const { pista } = estadoDeVoz(); const m = pista.marcas.find((x) => x[1] === id); if (m) tocar(m[0]); };
