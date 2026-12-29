/** Diferencias de texto por palabras, y entre dos borradores completos. */
import { textosDeDocumento } from '../../../api/lib/estudio/documento.js';
import { recorrerTextos } from '../../../api/lib/estudio/rutas.js';
import { sinEtiquetas } from './limpiar';

export const legible = (t, numeros) => sinEtiquetas(String(t || '')).replace(/\[@(\d+)\]/g, (_, id) => `[${numeros?.get(Number(id)) ?? 'fuente'}]`);

/** [{ t: 'igual' | 'mas' | 'menos', texto }]. Los textos enormes se comparan enteros. */
export function porPalabras(a, b) {
  const A = String(a).split(/(\s+)/); const B = String(b).split(/(\s+)/);
  let ini = 0; while (ini < A.length && ini < B.length && A[ini] === B[ini]) ini += 1;
  let fin = 0; while (fin < A.length - ini && fin < B.length - ini && A[A.length - 1 - fin] === B[B.length - 1 - fin]) fin += 1;
  const x = A.slice(ini, A.length - fin); const y = B.slice(ini, B.length - fin);
  const salida = [];
  const poner = (t, texto) => { if (!texto) return; const u = salida[salida.length - 1]; if (u?.t === t) u.texto += texto; else salida.push({ t, texto }); };
  poner('igual', A.slice(0, ini).join(''));
  if (x.length * y.length > 1.5e6) { poner('menos', x.join('')); poner('mas', y.join('')); } else {
    const L = Array.from({ length: x.length + 1 }, () => new Uint32Array(y.length + 1));
    for (let i = x.length - 1; i >= 0; i -= 1) for (let j = y.length - 1; j >= 0; j -= 1) L[i][j] = x[i] === y[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    let i = 0; let j = 0;
    while (i < x.length || j < y.length) {
      if (i < x.length && j < y.length && x[i] === y[j]) { poner('igual', x[i]); i += 1; j += 1; } else if (i < x.length && (j >= y.length || L[i + 1][j] >= L[i][j + 1])) { poner('menos', x[i]); i += 1; } else { poner('mas', y[j]); j += 1; }
    }
  }
  poner('igual', A.slice(A.length - fin).join(''));
  return salida;
}

const textos = (formato, d) => {
  if (formato === 'documento') return [{ ruta: 'resumen', texto: d.resumen || '' }, ...textosDeDocumento(d)];
  const l = []; recorrerTextos(d, (texto, i) => l.push({ ruta: i.ruta, texto })); return l;
};
/** Igual que la comparación del servidor, para lo que aún no se ha guardado. */
export function diferenciasLocales(formato, a, b) {
  const clave = (d, t) => { const m = /^(bloques|secciones)\.(\d+)\.(.*)$/.exec(t.ruta); if (!m) return t.ruta; const x = d[m[1]][Number(m[2])]; return `${m[1]}:${x.id ?? x.clave ?? m[2]}:${m[3]}`; };
  const A = new Map(textos(formato, a).map((t) => [clave(a, t), t])); const salida = [];
  textos(formato, b).forEach((t) => { const k = clave(b, t); const v = A.get(k); if (!v) { if (t.texto) salida.push({ clase: 'agregado', ruta: t.ruta, despues: t.texto }); } else if (v.texto !== t.texto) salida.push({ clase: 'cambiado', ruta: t.ruta, antes: v.texto, despues: t.texto }); A.delete(k); });
  A.forEach((t) => { if (t.texto) salida.push({ clase: 'quitado', ruta: t.ruta, antes: t.texto }); });
  return salida;
}
