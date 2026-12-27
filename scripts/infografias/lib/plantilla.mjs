/**
 * HTML y CSS de una infografía de Edvanta.
 *
 * Sigue el rediseño vigente de Edvanta, el mismo de las landings de
 * medicamentos y de las piezas de redes:
 *  - azul 152D60 para los títulos, verde azulado 1F666C para el acento,
 *    menta, lavanda, salmón y amarillo como fondos y resaltados;
 *  - fondo de papel con trama fina, nunca una banda con degradado;
 *  - logo completo arriba a la izquierda y etiqueta de sección a la derecha;
 *  - titular en Manrope ExtraBold con una idea resaltada en amarillo;
 *  - tarjetas blancas con esquina redonda y sombra corta;
 *  - notas a mano con Caveat Brush para lo que se dice al oído;
 *  - píldora de edvanta.co al cierre.
 *
 * Una sola plantilla para los cuatro formatos: el formato define el tamaño,
 * las columnas y la escala de partida, que la fábrica ajusta hasta llenar la
 * lámina.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { AVISOS, FORMATOS, TEMAS, TOKENS } from '../../../contenido/infografias/marca.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const letra = (raiz, archivo, carpeta = 'public/fuentes') => pathToFileURL(path.join(raiz, carpeta, archivo)).href;

/** Logo completo de Edvanta: arco y nombre. En fondo oscuro va en blanco. */
const logo = (raiz, oscuro) => {
  const svg = readFileSync(path.join(raiz, 'public/img/logo-edvanta.svg'), 'utf8').replace(/\s+/g, ' ').trim();
  return oscuro ? svg.replace(/#152d60/gi, '#FFFFFF').replace(/#9691bc/gi, '#C9C3E8').replace(/#459ea4/gi, '#A9DBDE') : svg;
};

/** Resalta en amarillo el trozo del título que la pieza marque. */
const titulo = (texto, resalta) => {
  const t = esc(texto);
  if (!resalta) return t;
  const r = esc(resalta);
  return t.includes(r) ? t.replace(r, `<mark>${r}</mark>`) : t;
};

const trama = (tema) => (tema.textura === 'puntos'
  ? `background-image: radial-gradient(${tema.trama} 1.5px, transparent 1.6px); background-size: 26px 26px;`
  : `background-image: linear-gradient(${tema.trama} 1px, transparent 1px), linear-gradient(90deg, ${tema.trama} 1px, transparent 1px); background-size: 46px 46px;`);

const css = (raiz, f, acento, tema, social) => `
@font-face { font-family: 'Inter'; font-style: normal; font-weight: 100 900; src: url('${letra(raiz, 'inter-es.woff2')}') format('woff2'); }
@font-face { font-family: 'Manrope'; font-style: normal; font-weight: 200 800; src: url('${letra(raiz, 'manrope-es.woff2')}') format('woff2'); }
@font-face { font-family: 'Mano'; font-style: normal; font-weight: 400; src: url('${letra(raiz, 'CaveatBrush-Regular.woff2', 'scripts/ebooks/fuentes')}') format('woff2'); }

* { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --navy: ${TOKENS.navy}; --navy-deep: ${TOKENS.navyDeep};
  --tinta: ${tema.oscuro ? '#E7EAF4' : TOKENS.tinta}; --tinta-2: ${tema.oscuro ? '#B9C2DA' : TOKENS.tinta2};
  --titulo: ${tema.oscuro ? '#FFFFFF' : TOKENS.navy};
  --crema: ${TOKENS.crema}; --lavanda: ${TOKENS.lavanda}; --lavanda-suave: ${TOKENS.lavandaSuave};
  --menta: ${TOKENS.menta}; --menta-suave: ${TOKENS.mentaSuave};
  --salmon: ${TOKENS.salmon}; --salmon-suave: ${TOKENS.salmonSuave};
  --amarillo: ${TOKENS.amarillo}; --amarillo-fuerte: ${TOKENS.amarilloFuerte};
  --linea: ${TOKENS.linea}; --linea-fuerte: ${TOKENS.lineaFuerte};
  --ac: ${acento.fuerte}; --ac-medio: ${acento.medio}; --ac-suave: ${acento.suave};
  --s: ${f.escala};
  --xs: calc(14px * var(--s)); --sm: calc(16px * var(--s)); --base: calc(19px * var(--s));
  --lg: calc(23px * var(--s)); --h2: calc(28px * var(--s)); --num: calc(52px * var(--s));
  --display: calc(${social ? 62 : 56}px * var(--s));
  --papel: 0 ${social ? 14 : 10}px calc(34px * var(--s)) -18px rgba(21, 45, 96, 0.45);
  --font-display: 'Manrope', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mano: 'Mano', 'Manrope', cursive;
}
html, body { width: ${f.ancho}px; height: ${f.alto}px; }
body { font-family: var(--font-body); font-weight: 400; color: var(--tinta); -webkit-font-smoothing: antialiased; }
.pieza {
  width: ${f.ancho}px; height: ${f.alto}px; display: flex; flex-direction: column; overflow: hidden;
  background-color: ${tema.fondo}; ${trama(tema)}
  padding: 48px 52px 42px;
}

/* Encabezado: logo y etiqueta */
.top { flex: none; display: flex; align-items: flex-start; justify-content: space-between; gap: 24px; margin-bottom: 26px; }
.top svg { width: calc(168px * var(--s)); height: auto; display: block; }
.chip {
  font-family: var(--font-display); font-size: var(--sm); font-weight: 700; letter-spacing: 0.01em;
  background: ${tema.chip}; color: ${tema.chipTexto};
  padding: calc(11px * var(--s)) calc(24px * var(--s)); border-radius: 999px; white-space: nowrap;
}

/* Titular */
.titular { flex: none; margin-bottom: 24px; }
h1 {
  font-family: var(--font-display); font-size: var(--display); font-weight: 800; color: var(--titulo);
  line-height: 1.16; letter-spacing: -0.025em; max-width: ${f.columnas > 1 ? '74%' : '96%'};
}
h1 mark { background: var(--amarillo); color: var(--navy); padding: 0.04em 0.12em; border-radius: calc(8px * var(--s)); box-decoration-break: clone; -webkit-box-decoration-break: clone; }
.bajada { margin-top: calc(16px * var(--s)); font-size: var(--lg); line-height: 1.45; color: var(--tinta); max-width: ${f.columnas > 1 ? '70%' : '94%'}; }
.molecula { margin-top: calc(16px * var(--s)); display: inline-block; font-family: var(--font-display); font-size: var(--xs); font-weight: 700; color: var(--ac); letter-spacing: 0.06em; text-transform: uppercase; }

/* Cuerpo */
.cuerpo { flex: 1; min-height: 0; display: flex; }
.rejilla { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(${f.columnas}, 1fr); gap: calc(22px * var(--s)); align-content: start; grid-auto-flow: dense; }
.bloque { grid-column: span 1; }
.bloque.completo { grid-column: 1 / -1; }
.papel { background: #fff; border-radius: calc(24px * var(--s)); box-shadow: var(--papel); padding: calc(26px * var(--s)) calc(28px * var(--s)); }
h2 { font-family: var(--font-display); font-size: var(--h2); font-weight: 700; color: var(--navy); letter-spacing: -0.015em; margin-bottom: calc(16px * var(--s)); }
h3 { font-family: var(--font-display); font-size: var(--lg); font-weight: 700; color: var(--navy); letter-spacing: -0.012em; }
p, li, td, th { font-size: var(--base); line-height: 1.45; }

/* Cifras */
.datos { display: grid; grid-template-columns: repeat(auto-fit, minmax(calc(215px * var(--s)), 1fr)); gap: calc(20px * var(--s)); }
.dato { background: #fff; border-radius: calc(24px * var(--s)); box-shadow: var(--papel); padding: calc(24px * var(--s)) calc(26px * var(--s)); }
.dato .n { font-family: var(--font-display); font-size: var(--num); font-weight: 800; color: var(--navy); line-height: 1; letter-spacing: -0.035em; }
.dato .u { font-family: var(--font-display); font-size: var(--base); font-weight: 700; color: var(--ac); margin-left: calc(8px * var(--s)); }
.dato p { margin-top: calc(12px * var(--s)); color: var(--tinta); }

/* Pasos */
.pasos { display: grid; gap: calc(14px * var(--s)); }
.paso { display: grid; grid-template-columns: calc(46px * var(--s)) 1fr; gap: calc(18px * var(--s)); align-items: start; background: #fff; border-radius: calc(20px * var(--s)); box-shadow: var(--papel); padding: calc(18px * var(--s)) calc(24px * var(--s)); }
.paso .n {
  width: calc(46px * var(--s)); height: calc(46px * var(--s)); border-radius: 999px; background: var(--menta);
  font-family: var(--font-display); font-size: var(--lg); font-weight: 800; color: var(--navy);
  display: grid; place-items: center;
}
.paso p { color: var(--tinta); margin-top: calc(4px * var(--s)); }

/* Tarjetas */
.tarjetas { display: grid; grid-template-columns: repeat(auto-fit, minmax(calc(255px * var(--s)), 1fr)); gap: calc(20px * var(--s)); }
.tarjeta { position: relative; background: #fff; border-radius: calc(24px * var(--s)); box-shadow: var(--papel); padding: calc(24px * var(--s)) calc(26px * var(--s)); }
.tarjeta::before { content: ''; position: absolute; left: calc(26px * var(--s)); top: calc(-5px * var(--s)); width: calc(52px * var(--s)); height: calc(10px * var(--s)); border-radius: 999px; background: var(--menta); }
.tarjeta.bien::before { background: var(--ac-medio); }
.tarjeta.alerta::before { background: var(--amarillo-fuerte); }
.tarjeta h3 { margin-bottom: calc(9px * var(--s)); }
.tarjeta p { color: var(--tinta); }

/* Alerta */
.alerta { border-radius: calc(24px * var(--s)); padding: calc(28px * var(--s)) calc(30px * var(--s)); background: var(--lavanda-suave); box-shadow: var(--papel); }
.alerta.peligro { background: var(--salmon); }
.alerta.peligro h2, .alerta.peligro li { color: var(--navy); }
.alerta ul { list-style: none; display: grid; gap: calc(12px * var(--s)); }
.alerta li { position: relative; padding-left: calc(30px * var(--s)); color: var(--tinta); }
.alerta li::before {
  content: ''; position: absolute; left: 0; top: calc(9px * var(--s));
  width: calc(14px * var(--s)); height: calc(14px * var(--s)); border-radius: 999px;
  background: var(--ac-medio);
}
.alerta.peligro li::before { background: #fff; }

/* Regla: la frase que no se olvida */
.regla { background: #fff; border-radius: calc(24px * var(--s)); box-shadow: var(--papel); padding: calc(24px * var(--s)) calc(28px * var(--s)); }
.regla h3 { display: inline-block; background: var(--amarillo); border-radius: calc(6px * var(--s)); padding: 0 calc(10px * var(--s)) calc(2px * var(--s)); margin-bottom: calc(10px * var(--s)); }
.regla p { color: var(--tinta); }

/* Tabla */
.tablero { background: #fff; border-radius: calc(24px * var(--s)); box-shadow: var(--papel); padding: calc(10px * var(--s)) calc(26px * var(--s)) calc(16px * var(--s)); }
table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; padding: calc(13px * var(--s)) calc(16px * var(--s)) calc(13px * var(--s)) 0; border-bottom: 1px solid var(--linea); }
thead th { font-family: var(--font-display); font-size: var(--base); font-weight: 700; color: var(--navy); border-bottom: 2px solid var(--navy); }
tbody td:first-child { font-family: var(--font-display); font-weight: 700; color: var(--navy); }
tbody tr:last-child td { border-bottom: none; }

/* Escalera */
.escalera { background: #fff; border-radius: calc(24px * var(--s)); box-shadow: var(--papel); padding: calc(24px * var(--s)) calc(28px * var(--s)); display: grid; gap: calc(12px * var(--s)); }
.escalon { display: grid; grid-template-columns: calc(118px * var(--s)) 1fr; align-items: center; gap: calc(18px * var(--s)); }
.escalon .et { font-size: var(--sm); font-weight: 500; color: var(--tinta-2); }
.escalon .barra {
  height: calc(42px * var(--s)); border-radius: 999px; background: var(--menta);
  display: flex; align-items: center; padding-left: calc(20px * var(--s));
  font-family: var(--font-display); color: var(--navy); font-weight: 700; font-size: var(--base);
}
.escalon:last-child .barra { background: var(--ac); color: #fff; }
.escalon .nota { font-family: var(--font-mano); color: var(--ac); font-size: var(--lg); margin-left: calc(16px * var(--s)); white-space: nowrap; }

/* Cierre */
.pie { flex: none; margin-top: 26px; display: grid; grid-template-columns: 1fr auto; gap: calc(26px * var(--s)); align-items: end; }
.aviso { font-size: var(--xs); line-height: 1.45; color: ${tema.oscuro ? '#B9C2DA' : TOKENS.tinta2}; max-width: ${f.columnas > 1 ? '78%' : '90%'}; }
.fuentes { font-size: calc(13px * var(--s)); line-height: 1.4; color: ${tema.oscuro ? '#9AA5C4' : '#6B7085'}; margin-top: calc(7px * var(--s)); }
.fuentes b { color: ${tema.oscuro ? '#FFFFFF' : TOKENS.navy}; font-weight: 700; }
.sitio {
  display: inline-flex; align-items: center; gap: calc(12px * var(--s)); background: #fff; color: var(--navy);
  font-family: var(--font-display); font-weight: 700; font-size: var(--base);
  padding: calc(13px * var(--s)) calc(26px * var(--s)); border-radius: 999px; box-shadow: var(--papel);
}
.mano { font-family: var(--font-mano); font-size: var(--lg); color: var(--ac); }
`;

const bloqueHtml = (b, f) => {
  const completo = f.columnas === 1 || b.ancho === 'completo' || ['tabla', 'escalera', 'datos'].includes(b.tipo) ? ' completo' : '';
  if (b.tipo === 'datos') {
    return `<div class="bloque${completo}"><div class="datos">${b.items.map((d) => `
      <div class="dato"><div><span class="n">${esc(d.valor)}</span>${d.unidad ? `<span class="u">${esc(d.unidad)}</span>` : ''}</div><p>${esc(d.texto)}</p></div>`).join('')}</div></div>`;
  }
  if (b.tipo === 'pasos') {
    return `<div class="bloque${completo}">${b.titulo ? `<h2>${esc(b.titulo)}</h2>` : ''}<div class="pasos">${b.items.map((p, i) => `
      <div class="paso"><div class="n">${i + 1}</div><div><h3>${esc(p.titulo)}</h3><p>${esc(p.texto)}</p></div></div>`).join('')}</div></div>`;
  }
  if (b.tipo === 'tarjetas') {
    return `<div class="bloque${completo}">${b.titulo ? `<h2>${esc(b.titulo)}</h2>` : ''}<div class="tarjetas">${b.items.map((t) => `
      <div class="tarjeta ${t.tono || 'normal'}"><h3>${esc(t.titulo)}</h3><p>${esc(t.texto)}</p></div>`).join('')}</div></div>`;
  }
  if (b.tipo === 'alerta') {
    return `<div class="bloque${completo}"><div class="alerta ${b.tono === 'peligro' ? 'peligro' : ''}">
      <h2>${esc(b.titulo)}</h2><ul>${b.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div></div>`;
  }
  if (b.tipo === 'regla') {
    return `<div class="bloque${completo}"><div class="regla"><h3>${esc(b.titulo)}</h3><p>${esc(b.texto)}</p></div></div>`;
  }
  if (b.tipo === 'tabla') {
    return `<div class="bloque completo">${b.titulo ? `<h2>${esc(b.titulo)}</h2>` : ''}<div class="tablero"><table>
      <thead><tr>${b.columnas.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>${b.filas.map((fi) => `<tr>${fi.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
  }
  if (b.tipo === 'escalera') {
    const max = b.pasos.length;
    return `<div class="bloque completo">${b.titulo ? `<h2>${esc(b.titulo)}</h2>` : ''}<div class="escalera">${b.pasos.map((p, i) => `
      <div class="escalon"><span class="et">${esc(p.etiqueta)}</span>
        <div style="display:flex;align-items:center"><div class="barra" style="width:${Math.round(34 + ((i + 1) / max) * 46)}%">${esc(p.valor)}</div>${p.nota ? `<span class="nota">${esc(p.nota)}</span>` : ''}</div>
      </div>`).join('')}</div></div>`;
  }
  throw new Error(`Bloque desconocido: ${b.tipo}`);
};

export function html({ raiz, pieza, producto, acento, formato }) {
  const f = FORMATOS[formato];
  const social = formato === 'cuadrado' || formato === 'vertical';
  const tema = TEMAS[pieza.tema] || TEMAS.crema;
  const aviso = pieza.aviso || AVISOS[pieza.publico];
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${css(raiz, f, acento, tema, social)}</style></head><body>
<div class="pieza">
  <div class="top">${logo(raiz, tema.oscuro)}<span class="chip">${esc(pieza.kicker)}</span></div>
  <div class="titular">
    <h1>${titulo(pieza.titulo, pieza.resalta)}</h1>
    <p class="bajada">${esc(pieza.bajada)}</p>
    <span class="molecula">${esc(producto.molecula)} · ${esc(pieza.publico === 'pacientes' ? 'Para pacientes' : 'Para profesionales de la salud')}</span>
  </div>
  <div class="cuerpo"><div class="rejilla">${pieza.bloques.map((b) => bloqueHtml(b, f)).join('')}</div></div>
  <div class="pie">
    <div>
      <p class="aviso">${esc(aviso)}</p>
      <p class="fuentes"><b>Fuentes:</b> ${esc(pieza.fuentes.join(' · '))}</p>
    </div>
    <span class="sitio">edvanta.co <span class="mano">→</span></span>
  </div>
</div></body></html>`;
}
