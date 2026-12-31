/** Subtítulos WebVTT de una narración: frases cortas, con el tiempo de cada línea. */
import { execFileSync } from 'node:child_process';

/** Las pausas de una grabación, para saber dónde termina de verdad cada frase. */
export function pausasDe(archivo) {
  const t = execFileSync('sh', ['-c', 'ffmpeg -hide_banner -nostats -i "$1" -af silencedetect=noise=-34dB:d=0.16 -f null - 2>&1', 'sh', archivo], { encoding: 'utf8' });
  return [...t.matchAll(/silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g)].map(([, fin, dura]) => ({ t: fin - dura, dura: Number(dura) }));
}

const hora = (t) => new Date(Math.max(0, t) * 1000).toISOString().slice(11, 23);
const enDos = (p) => { if (p.length < 42) return p; const m = p.lastIndexOf(' ', Math.ceil(p.length / 2) + 4); return `${p.slice(0, m)}\n${p.slice(m + 1)}`; };

/** `lineas`: [{ quien, frases: [{ t, fin, texto }] }], en orden. */
export function subtitulos(lineas) {
  const trozos = lineas.flatMap(({ quien = '', frases }) => frases.flatMap((f, x) => {
    const partes = [''];
    for (const p of `${x ? '' : quien}${f.texto}`.split(' ')) {
      const u = partes.at(-1);
      if (u && u.length + p.length > 76) partes.push(p); else partes[partes.length - 1] = u ? `${u} ${p}` : p;
    }
    const largo = partes.reduce((n, p) => n + p.length, 0);
    let a = f.t;
    return partes.map((p) => { const b = a + ((f.fin - f.t) * p.length) / largo; const r = { a, b, p }; a = b; return r; });
  // Las frases muy cortas se leen junto con la siguiente.
  })).reduce((r, x) => {
    const u = r.at(-1);
    if (u && (u.b - u.a < 1.1 || x.b - x.a < 0.9) && x.a - u.b < 0.8 && u.p.length + x.p.length < 76) { u.b = x.b; u.p += ` ${x.p}`; } else r.push({ ...x });
    return r;
  }, []);
  return `WEBVTT\n\n${trozos.map((x, i) => `${i + 1}\n${hora(x.a)} --> ${hora(x.b)}\n${enDos(x.p).replaceAll('&', '&amp;').replaceAll('<', '&lt;')}`).join('\n\n')}\n`;
}
