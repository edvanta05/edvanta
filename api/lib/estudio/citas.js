/**
 * Citas del editor universal y numeración Vancouver.
 *
 * En el texto se escribe [@12]: 12 es el id de la referencia en la
 * biblioteca. Al publicar se numeran por orden de aparición; si una fuente
 * vuelve a citarse, conserva su número. Así nadie cuenta a mano ni quedan
 * números corridos al mover un párrafo.
 *
 * Las clases («experiencia») y las monografías ya escriben [1], [2,3]
 * con su lista de referencias. Para esas, `renumerar` pone los números en
 * el orden en que se leen.
 */
export const MARCA = /\[@(\d{1,9})\]/g;
const GRUPO = /\[@\d{1,9}\](?:\s*,?\s*\[@\d{1,9}\])*/g;
const NUMERICA = /\[(\d{1,3}(?:\s*[-–,]\s*\d{1,3})*)\]/g;

/** Ids citados, en orden de aparición y sin repetir. */
export function idsCitados(textos) {
  const vistos = new Set();
  for (const t of textos) for (const m of String(t || '').matchAll(MARCA)) vistos.add(Number(m[1]));
  return [...vistos];
}

/** [1,2,3,5] → «1-3,5» */
export function comprimir(numeros) {
  const n = [...new Set(numeros)].sort((a, b) => a - b);
  const partes = [];
  for (let i = 0; i < n.length; i += 1) {
    let j = i;
    while (n[j + 1] === n[j] + 1) j += 1;
    partes.push(j - i >= 2 ? `${n[i]}-${n[j]}` : n.slice(i, j + 1).join(','));
    i = j;
  }
  return partes.join(',');
}

/** Cambia [@12][@7] por [1,2]. `numeroDe`: Map id → número. */
export function numerar(texto, numeroDe) {
  return String(texto ?? '').replace(GRUPO, (grupo) => {
    const nums = [...grupo.matchAll(MARCA)].map((m) => numeroDe.get(Number(m[1]))).filter(Boolean);
    return nums.length ? `[${comprimir(nums)}]` : '';
  });
}

export function expandir(dentro) {
  return dentro.split(',').flatMap((p) => {
    const [a, b] = p.split(/[-–]/).map((x) => Number(x.trim()));
    return b === undefined || Number.isNaN(b) ? [a] : Array.from({ length: Math.max(0, Math.min(b - a + 1, 200)) }, (_, i) => a + i);
  });
}

/** Números [n] de un texto, en orden y con repetidos. */
export const numerosEn = (t) => [...String(t || '').matchAll(NUMERICA)].flatMap((m) => expandir(m[1]));

/**
 * Orden nuevo de una lista de referencias según se lee el texto.
 * Devuelve { orden: [viejo…], mapa: Map viejo → nuevo }. Lo que no se
 * cita queda al final, sin perderse.
 */
export function ordenDeAparicion(textos, total) {
  const orden = [];
  for (const t of textos) for (const n of numerosEn(t)) if (n >= 1 && n <= total && !orden.includes(n)) orden.push(n);
  for (let n = 1; n <= total; n += 1) if (!orden.includes(n)) orden.push(n);
  return { orden, mapa: new Map(orden.map((viejo, i) => [viejo, i + 1])) };
}

/** Aplica el mapa viejo → nuevo a un texto con [n]. */
export function traducirNumeros(texto, mapa) {
  return String(texto).replace(NUMERICA, (todo, dentro) => {
    const nums = expandir(dentro);
    if (nums.some((n) => !mapa.has(n))) return todo;
    return `[${comprimir(nums.map((n) => mapa.get(n)))}]`;
  });
}
