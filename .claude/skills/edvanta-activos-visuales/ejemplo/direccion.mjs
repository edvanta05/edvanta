// Ejemplo ficticio. Idea: la gota mide. Una dosis de 2 mL son 40 gotas, y la página las muestra todas.
const T = '#B4371F'
export function portada(d, k) {
  const gotas = Array.from({ length: 40 }, (_, i) => { const x = 76 + (i % 8) * 92, y = 300 + Math.floor(i / 8) * 92; return `<path d="M${x} ${y - 34}C${x + 26} ${y - 2} ${x + 24} ${y + 26} ${x} ${y + 26}S${x - 26} ${y - 2} ${x} ${y - 34}Z" fill="${T}"/>` }).join('')
  return `<div style="position: absolute; left: 40px; top: 28px">${k.logo(false)}</div>
  <h1 style="position: absolute; left: 40px; top: 96px; margin: 0; font-size: 72px; line-height: 1; font-weight: 700; letter-spacing: -.03em; color: ${T}">${k.t(d.titulo)}</h1>
  <svg width="794" height="800" role="img" aria-label="Cuarenta gotas: una dosis de 2 mL" style="position: absolute; left: 0; top: 0">${gotas}</svg>
  <div data-principal="1" style="position: absolute; left: 40px; top: 760px; width: 560px"><p style="margin: 0; font-size: 20px; line-height: 1.45">${k.t(d.texto)}</p></div>
  <div style="position: absolute; left: 40px; right: 40px; bottom: 30px">${k.pie()}</div>`
}
