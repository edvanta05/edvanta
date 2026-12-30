/**
 * En qué segundo aparece cada elemento de una lámina: cuando la voz lo nombra.
 *
 * El guion no repite la lámina palabra por palabra, así que se busca, en
 * orden, la frase que más palabras comparte con cada elemento. Lo que nadie
 * nombra se reparte entre sus vecinos, y todo queda a la vista antes de que
 * la lámina termine.
 */
const VACIAS = new Set('como para pero este esta esto estos estas ese esa eso cada cuando donde desde hasta entre sobre tambien porque quien algo todo toda todos todas otro otra solo mismo misma tiene tienes puede puedes hacer hace dice decir unos unas ellos ellas antes despues ahora'.split(' '));

/** Palabras con peso, sin tildes y por su raíz: [{ raiz, en }], `en` de 0 a 1 dentro del texto. */
export function raices(texto) {
  const t = texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return [...t.matchAll(/[a-z0-9]+/g)]
    .filter(([p]) => (p.length > 3 || /\d/.test(p)) && !VACIAS.has(p))
    .map((m) => ({ raiz: m[0].slice(0, 5), en: m.index / t.length }));
}

/**
 * Una línea grabada, partida en frases con su tiempo. El reparto por letras
 * dice más o menos dónde acaba cada frase; se corre a la pausa real más
 * cercana. `pausas`: [{ t, dura }] en segundos desde el inicio de la línea.
 */
export function frasesDeLinea({ t, fin, texto }, pausas = []) {
  const frases = texto.split(/(?<=[.?!:;…]["»)]?)\s+/).filter(Boolean);
  const largo = frases.reduce((n, f) => n + f.length, 0);
  let letras = 0; let desde = 0; let corte = 0;
  return frases.map((f, i) => {
    letras += f.length;
    const espera = ((fin - t) * letras) / largo;
    const inicio = desde;
    if (i === frases.length - 1) corte = fin - t;
    else {
      const cerca = pausas.filter((p) => p.t > inicio + 0.3 && Math.abs(p.t - espera) < 2.5)
        .sort((a, b) => Math.abs(a.t - espera) - 2 * a.dura - (Math.abs(b.t - espera) - 2 * b.dura))[0];
      corte = cerca ? cerca.t : Math.max(inicio + 0.2, espera);
      desde = cerca ? cerca.t + cerca.dura : corte;
    }
    return { t: t + inicio, fin: t + corte, texto: f };
  });
}

/**
 * `elementos`: textos de un mismo grupo (los pasos, las filas…) en su orden.
 * `frases`: [{ t, fin, texto }] de la lámina. Devuelve los segundos, en orden
 * y entre `desde` y `hasta`, y cuántos elementos nombra la voz. Con `libre`
 * (las etiquetas de un dibujo) el orden puede ser otro si la voz lo pide.
 */
export function momentos(elementos, frases, { desde, hasta, espacio = 0.6, libre = false }) {
  const n = frases.length;
  if (!elementos.length || !n) return { tiempos: elementos.map(() => desde), nombrados: 0 };
  const dichas = frases.map((l) => raices(l.texto));
  const suyas = elementos.map((e) => new Set(raices(e).map((r) => r.raiz)));
  // Una palabra que sale en todos los elementos no dice de cuál se habla.
  const veces = (r) => suyas.filter((s) => s.has(r)).length;
  const puntos = suyas.map((s) => dichas.map((d) => {
    const comunes = [...new Set(d.map((x) => x.raiz))].filter((r) => s.has(r));
    // A igual número de palabras, gana la frase que casi no dice nada más.
    const lleno = d.length ? 0.05 * (comunes.length / d.length) : 0;
    return comunes.length ? comunes.reduce((k, r) => k + 1 / veces(r), 0) / Math.sqrt(s.size || 1) + lleno : 0;
  }));
  // La mejor asignación sin devolverse: cada elemento, en la misma frase del anterior o después.
  const mejor = [];
  const vino = [];
  puntos.forEach((fila, i) => {
    let m = -1; let de = 0;
    mejor.push([]); vino.push([]);
    for (let j = 0; j < n; j += 1) {
      const previo = i ? mejor[i - 1][j] : 0;
      if (previo > m) { m = previo; de = j; }
      mejor[i][j] = m + fila[j];
      vino[i][j] = de;
    }
  });
  const suya = Array(elementos.length);
  let j = mejor.at(-1).indexOf(Math.max(...mejor.at(-1)));
  for (let i = elementos.length - 1; i >= 0; i -= 1) { suya[i] = j; j = vino[i][j]; }
  const sueltas = puntos.map((fila) => fila.indexOf(Math.max(...fila)));
  const suma = (de) => puntos.reduce((k, fila, i) => k + fila[de[i]], 0);
  const desordenadas = libre && suma(sueltas) > suma(suya) * 1.2;
  if (desordenadas) suya.splice(0, suya.length, ...sueltas);
  const t = elementos.map((_, i) => {
    if (puntos[i][suya[i]] < 0.28) return null;
    const f = frases[suya[i]];
    // Al empezar la frase, salvo que ahí mismo se nombren varios.
    const solo = suya.filter((x) => x === suya[i]).length === 1;
    const primera = dichas[suya[i]].find((x) => suyas[i].has(x.raiz) && veces(x.raiz) === 1) || { en: 0 };
    return f.t + (solo ? 0 : primera.en * (f.fin - f.t)) - 0.2;
  });
  const nombrados = t.filter((x) => x !== null).length;
  if (desordenadas) return { tiempos: t.map((x) => Math.min(hasta, Math.max(desde, x ?? desde + (hasta - desde) * 0.75))), nombrados };
  // Los que nadie nombra, a distancias iguales entre los que sí.
  for (let i = 0; i < t.length; i += 1) {
    if (t[i] !== null) continue;
    let k = i; while (k < t.length && t[k] === null) k += 1;
    const a = i ? t[i - 1] : desde;
    const b = k < t.length ? t[k] : Math.max(a, desde + (hasta - desde) * (i ? 0.9 : 0.75));
    for (let x = i; x < k; x += 1) t[x] = a + ((b - a) * (x - i + 1)) / (k - i + 1);
    i = k;
  }
  // Dentro de la lámina y con aire entre uno y otro.
  const paso = Math.min(espacio, (hasta - desde) / t.length);
  t.forEach((x, i) => { t[i] = Math.max(x, i ? t[i - 1] + paso : desde); });
  for (let i = t.length - 1; i >= 0; i -= 1) t[i] = Math.min(t[i], hasta - (t.length - 1 - i) * paso);
  return { tiempos: t, nombrados };
}
