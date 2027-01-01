/**
 * La cara de la tutora, en movimiento: abre la boca con su propia grabación,
 * parpadea y se mece un poco. Deforma su misma foto en un lienzo, sin videos ni
 * servicios de pago. Con «reducir movimiento», o sin lienzo, queda la foto fija.
 *
 * Una cara nueva necesita su RASGOS: se miden sobre la foto de 480 × 480.
 */
import { useEffect, useRef } from 'react';

/** Curvas como puntos [x, y]: dónde acaban los dientes de arriba y los bordes de cada ojo. */
const RASGOS = {
  'megan-collins': {
    dientes: [[187, 296], [200, 304], [210, 309], [220, 312], [230, 313], [240, 313], [250, 311], [260, 307], [270, 302], [280, 297], [288, 293]],
    mandibula: [148, 326], menton: 372, cuello: 432, abre: 11,
    ojos: [
      { arriba: [[161, 212], [170, 205], [180, 201], [190, 200], [200, 203], [212, 215]], abajo: [[161, 213], [172, 217], [185, 219], [197, 218], [212, 216]] },
      { arriba: [[258, 213], [266, 204], [275, 198], [285, 196], [297, 200], [308, 209]], abajo: [[258, 214], [270, 216], [284, 217], [297, 214], [308, 210]] },
    ],
  },
};
export const tieneCaraViva = (id) => Boolean(RASGOS[id]);

const curva = (ps, x) => {
  const i = ps.findIndex(([px]) => px >= x);
  if (i <= 0) return ps[i === 0 ? 0 : ps.length - 1][1];
  const [[x0, y0], [x1, y1]] = [ps[i - 1], ps[i]];
  return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
};
const campana = (x, a, b) => (x <= a || x >= b ? 0 : Math.sin((Math.PI * (x - a)) / (b - a)));

function dibujar(c, foto, r, habla, parpado) {
  c.drawImage(foto, 0, 0, 480, 480);
  const tira = (x, sy, sh, dy, dh) => { if (sh > 0 && dh > 0) c.drawImage(foto, x, sy, 1, sh, x, dy, 1, dh); };
  if (habla > 0.02) {
    const [a, b] = [r.dientes[0][0], r.dientes.at(-1)[0]];
    for (let x = r.mandibula[0]; x < r.mandibula[1]; x += 1) {
      const baja = habla * r.abre * 0.62 * campana(x, ...r.mandibula) ** 1.3;
      const hueco = habla * r.abre * Math.sqrt(campana(x, a, b));
      const y = curva(r.dientes, x);
      if (hueco > 0) { c.fillStyle = '#3d1418'; c.fillRect(x, y - 1, 1, hueco + 2); }
      tira(x, y, r.menton - y, y + hueco, r.menton + baja - y - hueco);
      tira(x, r.menton, r.cuello - r.menton, r.menton + baja, r.cuello - r.menton - baja);
    }
  }
  if (parpado > 0.02) {
    for (const o of r.ojos) {
      for (let x = o.arriba[0][0]; x <= o.arriba.at(-1)[0]; x += 1) {
        const y = curva(o.arriba, x);
        // El párpado baja con sus pestañas: se estira la piel que está encima.
        tira(x, y - 7, 9, y - 7, 9 + parpado * Math.max(0, curva(o.abajo, x) - y - 1));
      }
    }
  }
}

/** `nivel()` dice cuánto abre la boca ahora mismo, de 0 a 1. */
export default function CaraViva({ avatar, nivel, hablando }) {
  const lienzo = useRef(null);
  const leer = useRef(nivel);
  leer.current = nivel;
  const rasgos = RASGOS[avatar.id];

  useEffect(() => {
    const el = lienzo.current;
    if (!el || !rasgos || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    let c = null;
    try { c = el.getContext('2d'); } catch { /* sin lienzo queda la foto */ }
    if (!c) return undefined;
    const foto = new Image();
    let cuadro = 0; let habla = 0; let parpadea = 1800; let previo = '';
    const pintar = (t) => {
      cuadro = requestAnimationFrame(pintar);
      habla += (leer.current() - habla) * 0.45;
      if (t > parpadea + 220) parpadea = t + 2200 + Math.random() * 3200;
      const parpado = t > parpadea ? Math.sin((Math.PI * (t - parpadea)) / 220) : 0;
      const estado = `${habla.toFixed(2)}|${parpado.toFixed(2)}`;
      if (estado !== previo) { previo = estado; dibujar(c, foto, rasgos, habla, Math.max(0, parpado)); }
    };
    foto.onload = () => { cuadro = requestAnimationFrame(pintar); };
    foto.src = avatar.foto;
    return () => { foto.onload = null; cancelAnimationFrame(cuadro); };
  }, [avatar.foto, rasgos]);

  return (
    <span className={`tv-viva${hablando ? ' habla' : ''}`}>
      <span><img src={avatar.foto} width={480} height={480} alt="" /><canvas ref={lienzo} width={480} height={480} aria-hidden="true" /></span>
    </span>
  );
}
