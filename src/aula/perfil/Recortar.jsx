/**
 * Recorte de la foto de perfil (cuadrada, se ve en círculo) y de la
 * portada (4 a 1). La imagen sale del navegador ya recortada y en JPEG:
 * pesa poco, llega rápido y el servidor no tiene que procesarla.
 */
import { useEffect, useRef, useState } from 'react';
import { Minus, Move, Plus } from 'lucide-react';
import { Modal } from '../ui/Dialog';
import { useAccion } from '../comunidad/piezas';

export const FORMAS = {
  foto: { ancho: 400, alto: 400, titulo: 'Ajusta tu foto de perfil', nombre: 'foto-de-perfil.jpg' },
  portada: { ancho: 1584, alto: 396, titulo: 'Ajusta tu foto de portada', nombre: 'portada.jpg' },
};

/** Límite del desplazamiento para que la imagen siempre cubra el marco. */
export function limitar(valor, imagen, marco) {
  const holgura = Math.max(0, (imagen - marco) / 2);
  return Math.min(holgura, Math.max(-holgura, valor));
}

/** Escala mínima para que la imagen cubra el marco entero. */
export const escalaBase = (img, marco) => Math.max(marco.ancho / img.ancho, marco.alto / img.alto);

function tamDelMarco(forma) {
  const disponible = Math.min(560, (typeof window !== 'undefined' ? window.innerWidth : 600) - 72);
  if (forma === 'foto') {
    const lado = Math.min(320, disponible);
    return { ancho: lado, alto: lado };
  }
  return { ancho: disponible, alto: Math.round(disponible / 4) };
}

export function Recortar({ archivo, forma, alCancelar, alListo }) {
  const conf = FORMAS[forma];
  const [img, setImg] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [marco] = useState(() => tamDelMarco(forma));
  const [problema, setProblema] = useState('');
  const arrastre = useRef(null);
  const { ocupado, error, correr } = useAccion();

  useEffect(() => {
    if (!archivo) return undefined;
    // Una carga vieja (otra foto, o el efecto que se limpia y vuelve a correr)
    // no debe pintar su resultado ni su error sobre la carga actual.
    let vigente = true;
    const url = URL.createObjectURL(archivo);
    const el = new Image();
    el.onload = () => { if (vigente) setImg({ el, url, ancho: el.naturalWidth, alto: el.naturalHeight }); };
    el.onerror = () => { if (vigente) setProblema('No pudimos abrir esa imagen. Prueba con una foto en JPG, PNG o WebP.'); };
    el.src = url;
    setImg(null);
    setProblema('');
    setZoom(1);
    setPos({ x: 0, y: 0 });
    return () => { vigente = false; URL.revokeObjectURL(url); };
  }, [archivo]);

  const escala = img ? escalaBase(img, marco) * zoom : 1;
  const w = img ? img.ancho * escala : 0;
  const h = img ? img.alto * escala : 0;
  const x = limitar(pos.x, w, marco.ancho);
  const y = limitar(pos.y, h, marco.alto);
  const izquierda = (marco.ancho - w) / 2 + x;
  const arriba = (marco.alto - h) / 2 + y;
  const pequena = img && (img.ancho < conf.ancho / 2 || img.alto < conf.alto / 2);

  const mover = (dx, dy) => setPos((p) => ({ x: limitar(p.x + dx, w, marco.ancho), y: limitar(p.y + dy, h, marco.alto) }));
  const alPresionar = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    arrastre.current = { x: e.clientX, y: e.clientY };
  };
  const alMover = (e) => {
    if (!arrastre.current) return;
    mover(e.clientX - arrastre.current.x, e.clientY - arrastre.current.y);
    arrastre.current = { x: e.clientX, y: e.clientY };
  };
  const alSoltar = () => { arrastre.current = null; };
  const teclas = (e) => {
    const paso = e.shiftKey ? 40 : 10;
    const d = { ArrowLeft: [paso, 0], ArrowRight: [-paso, 0], ArrowUp: [0, paso], ArrowDown: [0, -paso] }[e.key];
    if (d) { e.preventDefault(); mover(...d); }
    if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(3, z + 0.1));
    if (e.key === '-') setZoom((z) => Math.max(1, z - 0.1));
  };

  const guardar = () => correr(async () => {
    const lienzo = document.createElement('canvas');
    lienzo.width = conf.ancho;
    lienzo.height = conf.alto;
    const r = conf.ancho / marco.ancho;
    const ctx = lienzo.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, conf.ancho, conf.alto);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img.el, izquierda * r, arriba * r, w * r, h * r);
    const blob = await new Promise((ok) => { lienzo.toBlob(ok, 'image/jpeg', 0.9); });
    if (!blob) throw new Error('No pudimos preparar la imagen. Intenta con otra foto.');
    await alListo(new File([blob], conf.nombre, { type: 'image/jpeg' }));
  });

  return (
    <Modal
      open={Boolean(archivo)} onClose={ocupado ? undefined : alCancelar} dismissable={!ocupado} title={conf.titulo} size="lg"
      description={forma === 'foto' ? 'Que se vea tu cara: así te reconocen tus colegas en el muro y en las salas.' : 'Se ve de lado a lado arriba de tu perfil. Funciona mejor una foto horizontal.'}
      footer={(
        <>
          <button type="button" className="rs-btn o" onClick={alCancelar} disabled={ocupado}>Cancelar</button>
          <button type="button" className="rs-btn g" onClick={guardar} disabled={!img || ocupado}>{ocupado ? 'Guardando…' : 'Guardar'}</button>
        </>
      )}
    >
      <div className="pf-rec">
        {problema ? <p className="rs-errm" role="alert">{problema}</p> : (
          <>
            <div
              className={`pf-marco pf-marco-${forma}`} style={{ width: marco.ancho, height: marco.alto }}
              role="application" tabIndex={0} aria-label="Imagen a recortar. Usa las flechas para moverla y las teclas más y menos para acercarla."
              onPointerDown={alPresionar} onPointerMove={alMover} onPointerUp={alSoltar} onPointerCancel={alSoltar} onKeyDown={teclas}
            >
              {img && <img src={img.url} alt="" draggable="false" style={{ width: w, height: h, transform: `translate(${izquierda}px, ${arriba}px)` }} />}
              <span className="pf-mascara" aria-hidden="true" />
            </div>
            <p className="pf-ayuda"><Move className="i" aria-hidden="true" />Arrastra la imagen para acomodarla.</p>
            <div className="pf-zoom">
              <button type="button" onClick={() => setZoom((z) => Math.max(1, +(z - 0.1).toFixed(2)))} aria-label="Alejar"><Minus className="i" aria-hidden="true" /></button>
              <label className="sr-only" htmlFor="pf-zoom">Zoom</label>
              <input id="pf-zoom" type="range" min="1" max="3" step="0.01" value={zoom} onChange={(e) => setZoom(Number(e.target.value))} />
              <button type="button" onClick={() => setZoom((z) => Math.min(3, +(z + 0.1).toFixed(2)))} aria-label="Acercar"><Plus className="i" aria-hidden="true" /></button>
            </div>
            {pequena && <p className="pf-aviso">Esta imagen es pequeña y puede verse borrosa. Si tienes una más grande, úsala.</p>}
          </>
        )}
        {error && <p className="rs-errm" role="alert">{error}</p>}
      </div>
    </Modal>
  );
}
