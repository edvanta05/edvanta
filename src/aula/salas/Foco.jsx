/** Reloj de estudio de la sala: bloques de 25 o 50 minutos y sonido de fondo. */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { cx } from '../comunidad/piezas';

const BLOQUES = [[25, 5], [50, 10]];
const reloj = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
const guardado = (llave) => { try { return JSON.parse(localStorage.getItem(llave)) || null; } catch { return null; } };
const guardar = (llave, v) => { try { if (v) localStorage.setItem(llave, JSON.stringify(v)); else localStorage.removeItem(llave); } catch { /* sin almacenamiento, el reloj sigue */ } };

/** Ruido marrón suave, como lluvia lejana. Se genera aquí: no descarga nada. */
function useRuido() {
  const audio = useRef(null);
  const [suena, setSuena] = useState(false);
  const apagar = useCallback(() => { audio.current?.close(); audio.current = null; setSuena(false); }, []);
  useEffect(() => () => { audio.current?.close(); }, []);
  const encender = () => {
    const Contexto = window.AudioContext || window.webkitAudioContext;
    if (!Contexto) return;
    const ctx = new Contexto();
    const datos = ctx.createBuffer(1, ctx.sampleRate * 8, ctx.sampleRate);
    const c = datos.getChannelData(0);
    let v = 0;
    for (let i = 0; i < c.length; i += 1) { v = (v + 0.02 * (Math.random() * 2 - 1)) / 1.02; c[i] = v * 3.2; }
    // El final se mezcla con el comienzo para que la repetición no suene cortada.
    const n = ctx.sampleRate;
    for (let i = 0; i < n; i += 1) { const k = i / n; c[c.length - n + i] = c[c.length - n + i] * (1 - k) + c[i] * k; }
    const fuente = ctx.createBufferSource(); fuente.buffer = datos; fuente.loop = true; fuente.loopStart = 1;
    const volumen = ctx.createGain(); volumen.gain.value = 0.35;
    fuente.connect(volumen).connect(ctx.destination); fuente.start();
    audio.current = ctx; setSuena(true);
  };
  return [suena, () => (suena ? apagar() : encender())];
}

export default function Foco({ salaId, minutos, alTerminar }) {
  const llave = `edv-foco-${salaId}`;
  const [f, setF] = useState(() => guardado(llave) || { bloque: 0, descanso: false, fin: null, queda: null });
  const [ahora, setAhora] = useState(Date.now());
  const [aviso, setAviso] = useState('');
  const [suena, alternarRuido] = useRuido();
  const dura = BLOQUES[f.bloque][f.descanso ? 1 : 0] * 60_000;
  const queda = f.fin ? f.fin - ahora : f.queda ?? dura;
  const poner = useCallback((v) => { setF(v); guardar(llave, v); }, [llave]);

  useEffect(() => {
    if (!f.fin) return undefined;
    const id = setInterval(() => setAhora(Date.now()), 500);
    return () => clearInterval(id);
  }, [f.fin]);
  useEffect(() => {
    if (!f.fin || queda > 0) return;
    // Si la pestaña se cerró hace rato, el bloque vencido no se cuenta.
    const reciente = queda > -10 * 60_000;
    poner({ bloque: f.bloque, descanso: reciente && !f.descanso, fin: null, queda: null });
    if (!reciente) return;
    if (f.descanso) setAviso('Terminó el descanso. ¿Otro bloque?');
    else { setAviso(`Terminaste ${BLOQUES[f.bloque][0]} minutos. Descansa ${BLOQUES[f.bloque][1]}.`); alTerminar(BLOQUES[f.bloque][0]); }
  }, [f, queda, poner, alTerminar]);

  const iniciar = () => { const t = Date.now(); setAhora(t); setAviso(''); poner({ ...f, fin: t + (f.queda ?? dura), queda: null }); };
  const pausar = () => poner({ ...f, fin: null, queda: Math.max(1000, f.fin - Date.now()) });
  const reiniciar = () => { setAviso(''); poner({ bloque: f.bloque, descanso: false, fin: null, queda: null }); };
  const enCurso = Boolean(f.fin);
  return (
    <section className={cx('foco', enCurso && 'foco-on')} aria-label="Reloj de estudio">
      <div className="foco-r"><b className="num" role="timer">{reloj(queda)}</b><small>{f.descanso ? 'Descanso' : 'Tiempo de estudio'}</small></div>
      <div className="foco-c">
        <button type="button" className="foco-p" onClick={enCurso ? pausar : iniciar}>{enCurso ? <Pause className="i" aria-hidden="true" /> : <Play className="i" aria-hidden="true" />}{enCurso ? 'Pausar' : f.queda ? 'Seguir' : f.descanso ? 'Descansar' : 'Empezar'}</button>
        <button type="button" aria-label="Reiniciar el reloj" title="Reiniciar" onClick={reiniciar}><RotateCcw className="i" aria-hidden="true" /></button>
        <button type="button" aria-pressed={suena} onClick={alternarRuido}>{suena ? <Volume2 className="i" aria-hidden="true" /> : <VolumeX className="i" aria-hidden="true" />}Sonido de fondo</button>
        {!enCurso && !f.queda && !f.descanso && BLOQUES.map(([m], i) => <button key={m} type="button" className={cx('foco-m', f.bloque === i && 'on')} aria-pressed={f.bloque === i} onClick={() => poner({ ...f, bloque: i })}>{m} min</button>)}
      </div>
      <p className="foco-s">{minutos.sala ? <><b>{minutos.sala.toLocaleString('es-CO')} min</b> estudiados en la sala esta semana. Tú llevas {minutos.mios}.</> : 'Sé la primera persona en sumar minutos esta semana.'}</p>
      <p className="sr-only" role="status">{aviso}</p>
      {aviso && <p className="foco-a" aria-hidden="true">{aviso}</p>}
    </section>
  );
}
