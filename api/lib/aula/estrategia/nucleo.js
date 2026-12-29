/**
 * ============================================================
 *  nucleo.js — Estadística de la Estrategia comercial
 *
 *  Funciones puras, sin base de datos ni fecha del sistema: lo mismo que
 *  entra da siempre lo mismo que sale (las simulaciones usan una semilla).
 *  Los métodos y sus límites se explican en docs/ESTRATEGIA-COMERCIAL.md.
 * ============================================================
 */

export const suma = (xs) => xs.reduce((t, x) => t + Number(x || 0), 0);
export const media = (xs) => (xs.length ? suma(xs) / xs.length : null);

export function percentil(xs, p) {
  if (!xs.length) return null;
  const o = [...xs].sort((a, b) => a - b);
  const i = (o.length - 1) * p;
  const b = Math.floor(i);
  return o[b] + (o[Math.min(b + 1, o.length - 1)] - o[b]) * (i - b);
}
export const mediana = (xs) => percentil(xs, 0.5);

/** Azar repetible (mulberry32): la misma semilla da la misma serie. */
export function azar(semilla = 20261229) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ── Normal ──────────────────────────────────────────────────── */

/** P(Z ≤ z), aproximación de Zelen y Severo (error < 7,5e-8). */
export function normalAcumulada(z) {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const cola = 0.3989422804014327 * Math.exp((-z * z) / 2)
    * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? 1 - cola : cola;
}

/** El z con P(Z ≤ z) = p, por bisección. */
export function normalInversa(p) {
  let [a, b] = [-10, 10];
  for (let i = 0; i < 80; i += 1) { const m = (a + b) / 2; if (normalAcumulada(m) < p) a = m; else b = m; }
  return (a + b) / 2;
}

/* ── Proporciones ────────────────────────────────────────────── */

/** Intervalo de Wilson para x de n: sirve también con pocos casos. */
export function wilson(x, n, confianza = 0.95) {
  if (!n) return null;
  const z = normalInversa(1 - (1 - confianza) / 2);
  const p = x / n;
  const d = 1 + (z * z) / n;
  const centro = (p + (z * z) / (2 * n)) / d;
  const medio = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / d;
  return { tasa: p, min: Math.max(0, centro - medio), max: Math.min(1, centro + medio) };
}

/** Dos proporciones: z con varianza conjunta, p de dos colas, e intervalo de la diferencia. */
export function compararProporciones(xa, na, xb, nb, confianza = 0.95) {
  if (!na || !nb) return null;
  const [pa, pb] = [xa / na, xb / nb];
  const conjunta = (xa + xb) / (na + nb);
  const ee = Math.sqrt(conjunta * (1 - conjunta) * (1 / na + 1 / nb));
  const z = ee > 0 ? (pb - pa) / ee : 0;
  const eeDif = Math.sqrt((pa * (1 - pa)) / na + (pb * (1 - pb)) / nb);
  const zc = normalInversa(1 - (1 - confianza) / 2);
  return {
    tasaA: pa, tasaB: pb, diferencia: pb - pa, mejora: pa > 0 ? (pb - pa) / pa : null,
    z, p: Math.min(1, 2 * (1 - normalAcumulada(Math.abs(z)))),
    min: pb - pa - zc * eeDif, max: pb - pa + zc * eeDif,
  };
}

/** Personas por versión para detectar pasar de `base` a `base·(1+mejora)`. */
export function muestraPorVersion({ base, mejora, confianza = 0.95, potencia = 0.8 }) {
  const p2 = base * (1 + mejora);
  if (!(base > 0 && base < 1 && p2 > 0 && p2 < 1) || p2 === base) return null;
  const za = normalInversa(1 - (1 - confianza) / 2);
  const zb = normalInversa(potencia);
  const pm = (base + p2) / 2;
  const n = ((za * Math.sqrt(2 * pm * (1 - pm)) + zb * Math.sqrt(base * (1 - base) + p2 * (1 - p2))) ** 2) / ((p2 - base) ** 2);
  return Math.ceil(n);
}

/** Gamma(k) con k ≥ 1 (Marsaglia y Tsang). */
function gamma(k, r) {
  const d = k - 1 / 3;
  const c = 1 / Math.sqrt(9 * d);
  for (;;) {
    let x; let v;
    do { x = Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()); v = (1 + c * x) ** 3; } while (v <= 0);
    if (Math.log(1 - r()) < 0.5 * x * x + d - d * v + d * Math.log(v)) return d * v;
  }
}
const beta = (a, b, r) => { const x = gamma(a, r); return x / (x + gamma(b, r)); };

/** Probabilidad de que cada versión sea la mejor (beta-binomial, previa uniforme). */
export function probabilidadDeSerMejor(versiones, { vueltas = 20000, semilla } = {}) {
  const r = azar(semilla);
  const gana = versiones.map(() => 0);
  for (let i = 0; i < vueltas; i += 1) {
    let mejor = -1; let quien = 0;
    versiones.forEach((v, k) => { const t = beta(1 + v.x, 1 + Math.max(0, v.n - v.x), r); if (t > mejor) { mejor = t; quien = k; } });
    gana[quien] += 1;
  }
  return gana.map((g) => g / vueltas);
}

/* ── Series diarias ──────────────────────────────────────────── */

/**
 * Días que se salen de lo normal frente a los 28 anteriores. Son conteos, así
 * que se comparan en raíz cuadrada (Anscombe), donde el azar de un conteo
 * tiene siempre desviación 1: sirve igual con 2 ventas que con 500 visitas.
 * Mediana y MAD, para que un pico viejo no esconda uno nuevo.
 */
export function anomalias(serie, { ventana = 28, minimo = 14, umbral = 3.5 } = {}) {
  const raiz = (x) => 2 * Math.sqrt(x + 0.375);
  const salida = [];
  for (let i = minimo; i < serie.length; i += 1) {
    const previos = serie.slice(Math.max(0, i - ventana), i);
    const m = mediana(previos);
    const centro = raiz(m);
    const escala = Math.max(1, 1.4826 * mediana(previos.map((x) => Math.abs(raiz(x) - centro))));
    const puntaje = (raiz(serie[i]) - centro) / escala;
    if (Math.abs(puntaje) >= umbral) salida.push({ i, valor: serie[i], esperado: m, puntaje });
  }
  return salida;
}

/**
 * Pronóstico diario por remuestreo: cada día futuro toma al azar un día
 * pasado del mismo día de la semana, con más peso para los recientes
 * (vida media `vidaMedia` días). No supone una forma para las ventas:
 * conserva los días en cero y los picos. Los intervalos salen de repetirlo
 * `vueltas` veces, y cada vuelta además resamplea el nivel general, para
 * que incluyan la incertidumbre de la media y no solo el azar del día.
 *   serie: valores diarios, el último es ayer.  primerDia: 0–6 de serie[0].
 *   cortes: [[desde, hasta)…] en días del horizonte, para totales parciales (un mes).
 */
export function pronosticar(serie, primerDia, horizonte, { vueltas = 2000, vidaMedia = 30, semilla, conteo = null, cortes = [] } = {}) {
  const n = serie.length;
  if (n < 28 || !horizonte) return null;
  const r = azar(semilla);
  const grupos = Array.from({ length: 7 }, () => ({ v: [], c: [], w: [], total: 0 }));
  for (let i = 0; i < n; i += 1) {
    const g = grupos[(primerDia + i) % 7];
    const w = 0.5 ** ((n - 1 - i) / vidaMedia);
    g.v.push(serie[i]); g.c.push(conteo ? conteo[i] : 0); g.w.push(w); g.total += w;
  }
  const toma = (g) => { let t = r() * g.total; for (let k = 0; k < g.v.length; k += 1) { t -= g.w[k]; if (t <= 0) return k; } return g.v.length - 1; };
  const nivelBase = grupos.map((g) => suma(g.v.map((x, k) => x * g.w[k])) / g.total);
  const semanal = suma(nivelBase);
  const nEfectivo = grupos.map((g) => (g.total ** 2) / suma(g.w.map((w) => w * w)));
  const dias = Array.from({ length: horizonte }, () => new Float64Array(vueltas));
  const acumulado = Array.from({ length: horizonte }, () => new Float64Array(vueltas));
  const partes = cortes.map(() => new Float64Array(vueltas));
  const total = new Float64Array(vueltas);
  const totalConteo = new Float64Array(vueltas);
  for (let j = 0; j < vueltas; j += 1) {
    // Nivel: la media semanal vista en una muestra del mismo tamaño efectivo.
    let nivel = 0;
    grupos.forEach((g, d) => { const m = Math.max(1, Math.round(nEfectivo[d])); let t = 0; for (let k = 0; k < m; k += 1) t += g.v[toma(g)]; nivel += t / m; });
    const factor = semanal > 0 ? nivel / semanal : 1;
    for (let h = 0; h < horizonte; h += 1) {
      const g = grupos[(primerDia + n + h) % 7];
      const k = toma(g);
      const v = g.v[k] * factor;
      dias[h][j] = v; total[j] += v; totalConteo[j] += g.c[k] * factor;
      acumulado[h][j] = total[j];
      cortes.forEach(([a, b], q) => { if (h >= a && h < b) partes[q][j] += v; });
    }
  }
  const resumen = (xs) => { const o = Array.from(xs).sort((a, b) => a - b); const q = (p) => o[Math.round((o.length - 1) * p)]; return { medio: suma(o) / o.length, min: q(0.1), max: q(0.9) }; };
  return { dias: dias.map(resumen), acumulado: acumulado.map(resumen), cortes: partes.map(resumen), total: { ...resumen(total), muestras: total }, conteo: resumen(totalConteo) };
}

/** Pendiente robusta (Theil–Sen): cambio por paso, sin que un pico la arrastre. */
export function pendiente(xs) {
  const p = [];
  for (let i = 0; i < xs.length; i += 1) for (let j = i + 1; j < xs.length; j += 1) p.push((xs[j] - xs[i]) / (j - i));
  return mediana(p) ?? 0;
}

/* ── Tiempo hasta comprar ────────────────────────────────────── */

/**
 * Kaplan–Meier: qué fracción ya compró a cada plazo, contando bien a
 * quienes llegaron hace poco y todavía no han tenido tiempo.
 *   casos: [{ t: días, paso: true|false }]
 */
export function curvaDeConversion(casos, plazos) {
  const o = [...casos].sort((a, b) => a.t - b.t);
  const puntos = [];
  let enRiesgo = o.length; let s = 1; let i = 0; let varianza = 0;
  while (i < o.length) {
    const { t } = o[i];
    let eventos = 0; let salen = 0;
    while (i < o.length && o[i].t === t) { if (o[i].paso) eventos += 1; salen += 1; i += 1; }
    if (eventos) {
      s *= 1 - eventos / enRiesgo;
      if (enRiesgo > eventos) varianza += eventos / (enRiesgo * (enRiesgo - eventos));
      puntos.push({ t, s, ee: s * Math.sqrt(varianza) });
    }
    enRiesgo -= salen;
  }
  const largo = o.length ? o[o.length - 1].t : 0;
  return plazos.map((plazo) => {
    // Sin nadie observado hasta ese plazo no hay cómo saberlo.
    if (!o.length || (largo < plazo && s > 0)) return { plazo, fraccion: null, min: null, max: null };
    const p = puntos.filter((x) => x.t <= plazo).at(-1) || { s: 1, ee: 0 };
    return { plazo, fraccion: 1 - p.s, min: Math.max(0, 1 - p.s - 1.96 * p.ee), max: Math.min(1, 1 - p.s + 1.96 * p.ee) };
  });
}

/* ── Qué se compra junto ─────────────────────────────────────── */

/** Reglas A → B sobre canastas (conjuntos): apoyo, confianza y elevación. */
export function reglasDeCompra(canastas, { minimo = 3 } = {}) {
  const n = canastas.length;
  const solo = new Map(); const pares = new Map();
  for (const c of canastas) {
    const xs = [...new Set(c)].sort();
    xs.forEach((a) => solo.set(a, (solo.get(a) || 0) + 1));
    for (const a of xs) for (const b of xs) if (a !== b) { const k = JSON.stringify([a, b]); pares.set(k, (pares.get(k) || 0) + 1); }
  }
  return [...pares].filter(([, x]) => x >= minimo).map(([k, juntos]) => {
    const [a, b] = JSON.parse(k);
    const confianza = juntos / solo.get(a);
    return { a, b, juntos, compraronA: solo.get(a), confianza, elevacion: confianza / (solo.get(b) / n) };
  }).filter((x) => x.elevacion > 1).sort((x, y) => y.juntos * Math.log(y.elevacion) - x.juntos * Math.log(x.elevacion));
}

/* ── Atribución ──────────────────────────────────────────────── */

export const MODELOS = Object.freeze({
  ultimo: 'Último toque', primero: 'Primer toque', lineal: 'Partes iguales', posicion: 'Primero y último (40/20/40)', decaimiento: 'Más peso a lo reciente',
});

/** Reparte 1 venta entre sus toques (del más antiguo al más nuevo). diasAntes: días de cada toque a la compra. */
export function repartir(modelo, diasAntes) {
  const n = diasAntes.length;
  if (!n) return [];
  if (modelo === 'primero') return diasAntes.map((_, i) => (i === 0 ? 1 : 0));
  if (modelo === 'lineal') return diasAntes.map(() => 1 / n);
  if (modelo === 'posicion') {
    if (n === 1) return [1];
    if (n === 2) return [0.5, 0.5];
    return diasAntes.map((_, i) => (i === 0 || i === n - 1 ? 0.4 : 0.2 / (n - 2)));
  }
  if (modelo === 'decaimiento') { const w = diasAntes.map((d) => 0.5 ** (d / 7)); const t = suma(w); return t > 0 ? w.map((x) => x / t) : diasAntes.map(() => 1 / n); }
  return diasAntes.map((_, i) => (i === n - 1 ? 1 : 0));
}

/* ── Regresión logística ─────────────────────────────────────── */

const sigmoide = (x) => 1 / (1 + Math.exp(-Math.max(-35, Math.min(35, x))));

/** Resuelve A·x = b (A simétrica definida positiva) por eliminación con pivote. */
function resolver(A, b) {
  const n = b.length;
  const M = A.map((f, i) => [...f, b[i]]);
  for (let c = 0; c < n; c += 1) {
    let p = c;
    for (let i = c + 1; i < n; i += 1) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i;
    [M[c], M[p]] = [M[p], M[c]];
    if (Math.abs(M[c][c]) < 1e-12) return null;
    for (let i = c + 1; i < n; i += 1) { const f = M[i][c] / M[c][c]; for (let j = c; j <= n; j += 1) M[i][j] -= f * M[c][j]; }
  }
  const x = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i -= 1) { let s = M[i][n]; for (let j = i + 1; j < n; j += 1) s -= M[i][j] * x[j]; x[i] = s / M[i][i]; }
  return x;
}

/** Logística con penalización L2 (Newton). X se estandariza por dentro. */
export function entrenar(X, y, { l2 = 1, pasos = 25 } = {}) {
  const k = X[0].length;
  const mu = Array.from({ length: k }, (_, j) => media(X.map((f) => f[j])));
  const de = mu.map((m, j) => Math.sqrt(media(X.map((f) => (f[j] - m) ** 2))) || 1);
  const Z = X.map((f) => [1, ...f.map((v, j) => (v - mu[j]) / de[j])]);
  let w = Array(k + 1).fill(0);
  for (let it = 0; it < pasos; it += 1) {
    const g = Array(k + 1).fill(0);
    const H = Array.from({ length: k + 1 }, () => Array(k + 1).fill(0));
    Z.forEach((z, i) => {
      const p = sigmoide(suma(z.map((v, j) => v * w[j])));
      const v = Math.max(1e-6, p * (1 - p));
      for (let a = 0; a <= k; a += 1) { g[a] += (y[i] - p) * z[a]; for (let b = 0; b <= a; b += 1) H[a][b] += v * z[a] * z[b]; }
    });
    for (let a = 0; a <= k; a += 1) { for (let b = a + 1; b <= k; b += 1) H[a][b] = H[b][a]; if (a) { g[a] -= l2 * w[a]; H[a][a] += l2; } H[a][a] += 1e-9; }
    const d = resolver(H, g);
    if (!d) break;
    w = w.map((x, j) => x + d[j]);
    if (Math.max(...d.map(Math.abs)) < 1e-6) break;
  }
  return { mu, de, w };
}

/** Probabilidad y lo que aporta cada variable (en unidades del logaritmo de la razón). */
export function predecir(modelo, x) {
  const aportes = x.map((v, j) => ((v - modelo.mu[j]) / modelo.de[j]) * modelo.w[j + 1]);
  return { p: sigmoide(modelo.w[0] + suma(aportes)), aportes };
}

/** Área bajo la curva ROC: 0,5 es azar y 1 es ordenar perfecto. */
export function auc(puntajes, y) {
  const o = puntajes.map((p, i) => ({ p, y: y[i] })).sort((a, b) => a.p - b.p);
  let rangos = 0; let i = 0;
  while (i < o.length) {
    let j = i;
    while (j < o.length && o[j].p === o[i].p) j += 1;
    for (let q = i; q < j; q += 1) if (o[q].y) rangos += (i + j + 1) / 2;
    i = j;
  }
  const pos = suma(y.map((v) => (v ? 1 : 0)));
  const neg = y.length - pos;
  return pos && neg ? (rangos - (pos * (pos + 1)) / 2) / (pos * neg) : null;
}
