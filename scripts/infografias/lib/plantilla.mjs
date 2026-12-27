/**
 * HTML y CSS de una infografía.
 *
 * Dos identidades en una sola plantilla:
 *
 *  - **Edvanta** (temas `crema`, `lavanda`, `menta`, `salmon`, `navy`): el
 *    rediseño vigente del sitio y de las piezas de redes. Azul 152D60,
 *    acento verde azulado, resaltado amarillo, papel con trama, tarjetas
 *    blancas y notas a mano.
 *  - **Marca del titular** (tema con `familia: 'titular'`, que llega con el contenido privado): imita el
 *    material aprobado del laboratorio. Héroe con degradado y empaque,
 *    etiqueta de sección en versalitas, títulos en dos pesos, pastillas de
 *    dosis, línea de momentos del día, información para prescribir y barra
 *    de contacto del titular.
 *
 * El formato define tamaño, columnas y escala de partida; la fábrica mueve
 * `--s` hasta que la pieza llena la lámina sin recortarse.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { AVISOS, FORMATOS, TEMAS, TOKENS } from '../../../contenido/infografias/marca.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const letra = (raiz, arch, carpeta = 'public/fuentes') => pathToFileURL(path.join(raiz, carpeta, arch)).href;
const recurso = (raiz, rel) => pathToFileURL(path.isAbsolute(rel) ? rel : path.join(raiz, rel)).href;

/** Logo completo de Edvanta: arco y nombre. En fondo oscuro va en blanco. */
const logo = (raiz, oscuro) => {
  const svg = readFileSync(path.join(raiz, 'public/img/logo-edvanta.svg'), 'utf8').replace(/\s+/g, ' ').trim();
  return oscuro ? svg.replace(/#152d60/gi, '#FFFFFF').replace(/#9691bc/gi, '#C9C3E8').replace(/#459ea4/gi, '#A9DBDE') : svg;
};

/** Resalta un trozo exacto del título. */
const titulo = (texto, resalta) => {
  const t = esc(texto);
  if (!resalta) return t;
  const r = esc(resalta);
  return t.includes(r) ? t.replace(r, `<mark>${r}</mark>`) : t;
};

const trama = (tema) => (tema.textura === 'puntos'
  ? `background-image: radial-gradient(${tema.trama} 1.5px, transparent 1.6px); background-size: 26px 26px;`
  : `background-image: linear-gradient(${tema.trama} 1px, transparent 1px), linear-gradient(90deg, ${tema.trama} 1px, transparent 1px); background-size: 46px 46px;`);

const fuentesDeMarca = (raiz) => `
@font-face { font-family: 'Poppins'; font-weight: 500; src: url('${letra(raiz, 'Poppins-500.woff2', 'salida/fuentes-marca')}') format('woff2'); }
@font-face { font-family: 'Poppins'; font-weight: 600; src: url('${letra(raiz, 'Poppins-600.woff2', 'salida/fuentes-marca')}') format('woff2'); }
@font-face { font-family: 'Poppins'; font-weight: 700 900; src: url('${letra(raiz, 'Poppins-700.woff2', 'salida/fuentes-marca')}') format('woff2'); }
@font-face { font-family: 'Jakarta'; font-weight: 300 400; src: url('${letra(raiz, 'PlusJakartaSans-400.woff2', 'salida/fuentes-marca')}') format('woff2'); }
@font-face { font-family: 'Jakarta'; font-weight: 500 700; src: url('${letra(raiz, 'PlusJakartaSans-600.woff2', 'salida/fuentes-marca')}') format('woff2'); }
`;

const css = (raiz, f, acento, tema, social) => {
  const marca = tema.familia === 'titular';
  return `
@font-face { font-family: 'Inter'; font-style: normal; font-weight: 100 900; src: url('${letra(raiz, 'inter-es.woff2')}') format('woff2'); }
@font-face { font-family: 'Manrope'; font-style: normal; font-weight: 200 800; src: url('${letra(raiz, 'manrope-es.woff2')}') format('woff2'); }
@font-face { font-family: 'Mano'; font-style: normal; font-weight: 400; src: url('${letra(raiz, 'CaveatBrush-Regular.woff2', 'scripts/ebooks/fuentes')}') format('woff2'); }
${marca ? fuentesDeMarca(raiz) : ''}

* { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --navy: ${tema.titulo || TOKENS.navy}; --navy-deep: ${TOKENS.navyDeep};
  --tinta: ${tema.oscuro ? '#E7EAF4' : (tema.tinta || TOKENS.tinta)}; --tinta-2: ${tema.oscuro ? '#B9C2DA' : (tema.tinta2 || TOKENS.tinta2)};
  --titulo: ${tema.oscuro ? '#FFFFFF' : (tema.titulo || TOKENS.navy)};
  --crema: ${TOKENS.crema}; --lavanda: ${TOKENS.lavanda}; --lavanda-suave: ${marca ? '#F5F3FA' : TOKENS.lavandaSuave};
  --menta: ${TOKENS.menta}; --menta-suave: ${TOKENS.mentaSuave};
  --salmon: ${TOKENS.salmon}; --salmon-suave: ${TOKENS.salmonSuave};
  --amarillo: ${TOKENS.amarillo}; --amarillo-fuerte: ${TOKENS.amarilloFuerte};
  --linea: ${tema.linea || TOKENS.linea}; --linea-fuerte: ${TOKENS.lineaFuerte};
  --ac: ${acento.fuerte}; --ac-medio: ${acento.medio}; --ac-suave: ${acento.suave};
  --grad: ${tema.cabeza || `linear-gradient(120deg, ${acento.fuerte}, ${acento.medio})`};
  --s: ${f.escala};
  --xs: calc(14px * var(--s)); --sm: calc(16px * var(--s)); --base: calc(19px * var(--s));
  --lg: calc(23px * var(--s)); --h2: calc(28px * var(--s)); --num: calc(52px * var(--s));
  --display: calc(${social ? 62 : 56}px * var(--s));
  --papel: 0 ${social ? 14 : 10}px calc(34px * var(--s)) -18px rgba(21, 45, 96, 0.45);
  --font-display: ${marca ? "'Poppins', 'Jakarta', system-ui, sans-serif" : "'Manrope', system-ui, sans-serif"};
  --font-body: ${marca ? "'Jakarta', system-ui, sans-serif" : "'Inter', system-ui, sans-serif"};
  --font-mano: 'Mano', 'Manrope', cursive;
}
html, body { width: ${f.ancho}px; height: ${f.alto}px; }
body { font-family: var(--font-body); font-weight: 400; color: var(--tinta); -webkit-font-smoothing: antialiased; }
.pieza {
  width: ${f.ancho}px; height: ${f.alto}px; display: flex; flex-direction: column; overflow: hidden;
  background: ${tema.fondo}; ${trama(tema)}
}
.marco { flex: 1; min-height: 0; display: flex; flex-direction: column; padding: ${marca ? '40px 46px 30px' : '48px 52px 42px'}; }

/* Encabezado */
.top { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 24px; margin-bottom: 22px; }
.top svg { width: calc(168px * var(--s)); height: auto; display: block; }
.chip {
  font-family: var(--font-display); font-size: var(--sm); font-weight: 700;
  background: ${tema.chip}; color: ${tema.chipTexto};
  padding: calc(11px * var(--s)) calc(24px * var(--s)); border-radius: 999px; white-space: nowrap;
}
.marca-top { display: flex; align-items: center; gap: calc(14px * var(--s)); }
.marca-top .filete, .wordmark .filete { width: calc(34px * var(--s)); height: 3px; background: #22C3B8; border-radius: 2px; }
.marca-top .nombre { font-family: var(--font-display); font-weight: 600; font-size: calc(26px * var(--s)); letter-spacing: 0.26em; color: #332877; }
.marca-top .nombre sup, .wordmark span sup { font-size: 0.45em; vertical-align: super; }
.linea-met { font-family: var(--font-display); font-size: var(--xs); font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: #72277A; }

/* Héroe de marca */
.heroe {
  flex: none; position: relative; overflow: hidden; color: #fff; background: var(--grad);
  border-radius: calc(26px * var(--s)); padding: calc(38px * var(--s)) calc(40px * var(--s));
  display: grid; grid-template-columns: 1fr; gap: calc(26px * var(--s)); align-items: center; margin-bottom: calc(24px * var(--s));
}
.heroe.con-imagen { grid-template-columns: 1.2fr 1fr; }
.heroe::before {
  content: ''; position: absolute; right: calc(-130px * var(--s)); top: calc(-170px * var(--s));
  width: calc(540px * var(--s)); height: calc(540px * var(--s)); border-radius: 999px;
  background: radial-gradient(circle at 35% 35%, rgba(255,255,255,0.16), rgba(255,255,255,0.03) 60%, transparent 72%);
}
.heroe::after {
  content: ''; position: absolute; left: calc(-90px * var(--s)); bottom: calc(-190px * var(--s));
  width: calc(390px * var(--s)); height: calc(390px * var(--s)); border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.16);
}
.heroe > * { position: relative; }
.wordmark { display: flex; align-items: center; gap: calc(14px * var(--s)); margin-bottom: calc(16px * var(--s)); }
.wordmark span { font-family: var(--font-display); font-weight: 600; font-size: var(--lg); letter-spacing: 0.3em; color: #fff; }
.heroe h1 { font-family: var(--font-display); font-size: var(--display); font-weight: 700; line-height: 1.1; letter-spacing: -0.02em; color: #fff; }
.heroe h1 .ligero { font-weight: 300; color: #DFD9F2; display: block; }
.heroe h1 mark { background: rgba(34,195,184,0.3); color: #fff; padding: 0.02em 0.12em; border-radius: calc(8px * var(--s)); box-decoration-break: clone; -webkit-box-decoration-break: clone; }
.heroe .bajada { margin-top: calc(16px * var(--s)); font-size: var(--lg); line-height: 1.45; color: #DFD9F2; font-weight: 300; }
.heroe .chips { display: flex; flex-wrap: wrap; gap: calc(12px * var(--s)); margin-top: calc(22px * var(--s)); }
.heroe .chips span { font-size: var(--sm); font-weight: 500; color: #fff; border: 1px solid rgba(255,255,255,0.45); border-radius: 999px; padding: calc(9px * var(--s)) calc(20px * var(--s)); }
.heroe .empaque { width: 100%; border-radius: calc(18px * var(--s)); display: block; }

/* Titular de Edvanta */
.titular { flex: none; margin-bottom: 24px; }
h1 { font-family: var(--font-display); font-size: var(--display); font-weight: 800; color: var(--titulo); line-height: 1.16; letter-spacing: -0.025em; max-width: ${f.columnas > 1 ? '74%' : '96%'}; }
h1 mark { background: var(--amarillo); color: var(--navy); padding: 0.04em 0.12em; border-radius: calc(8px * var(--s)); box-decoration-break: clone; -webkit-box-decoration-break: clone; }
.bajada { margin-top: calc(16px * var(--s)); font-size: var(--lg); line-height: 1.45; color: var(--tinta); max-width: ${f.columnas > 1 ? '70%' : '94%'}; }
.molecula { margin-top: calc(16px * var(--s)); display: inline-block; font-family: var(--font-display); font-size: var(--xs); font-weight: 700; color: var(--ac); letter-spacing: 0.06em; text-transform: uppercase; }

/* Cuerpo */
.cuerpo { flex: 1; min-height: 0; display: flex; }
.rejilla { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(${f.columnas}, 1fr); gap: calc(24px * var(--s)); align-content: start; grid-auto-flow: dense; }
.bloque { grid-column: span 1; }
.bloque.completo { grid-column: 1 / -1; }
.etiqueta { display: block; font-family: var(--font-display); font-size: var(--xs); font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: ${marca ? '#72277A' : 'var(--ac)'}; margin-bottom: calc(8px * var(--s)); }
h2 { font-family: var(--font-display); font-size: var(--h2); font-weight: 700; color: var(--navy); letter-spacing: -0.015em; margin-bottom: calc(16px * var(--s)); }
h2 .ligero { font-weight: 300; color: var(--tinta-2); }
h3 { font-family: var(--font-display); font-size: var(--lg); font-weight: 700; color: var(--navy); letter-spacing: -0.012em; }
p, li, td, th { font-size: var(--base); line-height: 1.45; }
.tarjeta, .dato, .paso, .tablero, .escalera, .regla, .momentos { ${marca ? 'border: 1px solid var(--linea);' : ''} }

/* Cifras */
.datos { display: grid; grid-template-columns: repeat(auto-fit, minmax(calc(205px * var(--s)), 1fr)); gap: calc(20px * var(--s)); }
.dato { background: #fff; border-radius: calc(22px * var(--s)); box-shadow: var(--papel); padding: calc(24px * var(--s)) calc(26px * var(--s)); }
.dato .n { font-family: var(--font-display); font-size: var(--num); font-weight: 700; color: var(--navy); line-height: 1; letter-spacing: -0.035em; }
.dato.uno .n { color: ${marca ? '#72277A' : 'var(--navy)'}; }
.dato.dos .n { color: ${marca ? '#0371B0' : 'var(--navy)'}; }
.dato.tres .n { color: ${marca ? '#1F8F86' : 'var(--navy)'}; }
.dato .u { font-family: var(--font-display); font-size: var(--base); font-weight: 600; color: var(--ac); margin-left: calc(8px * var(--s)); }
.dato p { margin-top: calc(12px * var(--s)); color: var(--tinta); }

/* Pasos */
.pasos { display: grid; gap: calc(14px * var(--s)); }
.paso { position: relative; display: grid; grid-template-columns: calc(46px * var(--s)) 1fr; gap: calc(18px * var(--s)); align-items: start; background: #fff; border-radius: calc(20px * var(--s)); box-shadow: var(--papel); padding: calc(20px * var(--s)) calc(26px * var(--s)); }
.paso .n {
  width: calc(46px * var(--s)); height: calc(46px * var(--s)); border-radius: 999px;
  background: ${marca ? 'linear-gradient(135deg, #5A1F6E, #0371B0)' : 'var(--menta)'};
  color: ${marca ? '#fff' : 'var(--navy)'};
  font-family: var(--font-display); font-size: var(--lg); font-weight: 700; display: grid; place-items: center;
}
.paso .orden { position: absolute; right: calc(24px * var(--s)); top: calc(12px * var(--s)); font-family: var(--font-display); font-size: calc(32px * var(--s)); font-weight: 300; color: #DEDAEC; line-height: 1; }
.paso p { color: var(--tinta); margin-top: calc(4px * var(--s)); }

/* Tarjetas */
.tarjetas { display: grid; grid-template-columns: repeat(auto-fit, minmax(calc(250px * var(--s)), 1fr)); gap: calc(20px * var(--s)); }
.tarjeta { position: relative; background: #fff; border-radius: calc(22px * var(--s)); box-shadow: var(--papel); padding: calc(24px * var(--s)) calc(26px * var(--s)); }
.tarjeta::before { content: ''; position: absolute; left: calc(26px * var(--s)); top: calc(-5px * var(--s)); width: calc(52px * var(--s)); height: calc(10px * var(--s)); border-radius: 999px; background: ${marca ? 'linear-gradient(90deg, #72277A, #0371B0)' : 'var(--menta)'}; }
.tarjeta.bien::before { background: ${marca ? 'linear-gradient(90deg, #0371B0, #22C3B8)' : 'var(--ac-medio)'}; }
.tarjeta.alerta::before { background: ${marca ? 'linear-gradient(90deg, #72277A, #D9534F)' : 'var(--amarillo-fuerte)'}; }
.tarjeta h3 { margin-bottom: calc(9px * var(--s)); }
.tarjeta p { color: var(--tinta); }

/* Alerta */
.alerta { border-radius: calc(22px * var(--s)); padding: calc(26px * var(--s)) calc(30px * var(--s)); background: var(--lavanda-suave); box-shadow: ${marca ? 'none' : 'var(--papel)'}; ${marca ? 'border: 1px solid var(--linea);' : ''} }
.alerta.peligro { background: ${marca ? '#FBE7EA' : 'var(--salmon)'}; }
.alerta.peligro h2 { color: ${marca ? '#9B2340' : 'var(--navy)'}; }
.alerta ul { list-style: none; display: grid; gap: calc(12px * var(--s)); }
.alerta li { position: relative; padding-left: calc(30px * var(--s)); color: var(--tinta); }
.alerta li::before { content: ''; position: absolute; left: 0; top: calc(9px * var(--s)); width: calc(14px * var(--s)); height: calc(14px * var(--s)); border-radius: 999px; background: ${marca ? '#72277A' : 'var(--ac-medio)'}; }
.alerta.peligro li::before { background: ${marca ? '#9B2340' : '#fff'}; }

/* Regla */
.regla { background: #fff; border-radius: calc(22px * var(--s)); box-shadow: var(--papel); padding: calc(24px * var(--s)) calc(28px * var(--s)); }
.regla h3 { display: inline-block; background: ${marca ? 'rgba(34,195,184,0.28)' : 'var(--amarillo)'}; border-radius: calc(6px * var(--s)); padding: 0 calc(10px * var(--s)) calc(2px * var(--s)); margin-bottom: calc(10px * var(--s)); }
.regla p { color: var(--tinta); }

/* Tabla */
.tablero { background: #fff; border-radius: calc(22px * var(--s)); box-shadow: var(--papel); padding: calc(10px * var(--s)) calc(26px * var(--s)) calc(16px * var(--s)); }
table { width: 100%; border-collapse: collapse; }
th, td { text-align: left; padding: calc(13px * var(--s)) calc(16px * var(--s)) calc(13px * var(--s)) 0; border-bottom: 1px solid var(--linea); }
thead th { font-family: var(--font-display); font-size: var(--base); font-weight: 700; color: var(--navy); border-bottom: 2px solid ${marca ? '#332877' : 'var(--navy)'}; }
tbody td:first-child { font-family: var(--font-display); font-weight: 600; color: var(--navy); }
tbody tr:last-child td { border-bottom: none; }

/* Esquema de dosis en pastillas */
.esquema { display: grid; gap: calc(16px * var(--s)); }
.esquema .fila { background: var(--lavanda-suave); border-radius: calc(20px * var(--s)); padding: calc(22px * var(--s)) calc(26px * var(--s)); display: grid; grid-template-columns: 1fr auto; gap: calc(26px * var(--s)); align-items: center; }
.esquema .texto p { color: var(--tinta-2); font-size: var(--sm); margin-top: calc(6px * var(--s)); }
.pastillas { display: flex; gap: calc(12px * var(--s)); }
.pastillas span { font-family: var(--font-display); font-weight: 600; font-size: var(--base); color: #fff; padding: calc(13px * var(--s)) calc(24px * var(--s)); border-radius: calc(12px * var(--s)); white-space: nowrap; }

/* Momentos del día */
.momentos { background: #fff; border-radius: calc(22px * var(--s)); box-shadow: var(--papel); padding: calc(26px * var(--s)) calc(30px * var(--s)); }
.momentos .via { position: relative; display: flex; justify-content: space-between; align-items: flex-start; }
.momentos .via::before { content: ''; position: absolute; left: 9%; right: 9%; top: calc(11px * var(--s)); height: 3px; border-radius: 2px; background: linear-gradient(90deg, #72277A, #332877 45%, #0371B0 75%, #22C3B8); }
.momentos .hito { position: relative; display: grid; justify-items: center; gap: calc(12px * var(--s)); width: 19%; }
.momentos .punto { width: calc(24px * var(--s)); height: calc(24px * var(--s)); border-radius: 999px; background: #fff; border: 3px solid #332877; }
.momentos .hito:last-child .punto { border-color: #22C3B8; }
.momentos .hito span { font-family: var(--font-display); font-size: var(--sm); font-weight: 600; color: var(--navy); text-align: center; line-height: 1.3; }
.momentos .nota { margin-top: calc(18px * var(--s)); text-align: center; font-size: var(--sm); color: var(--tinta-2); }

/* Información para prescribir */
.prescribir { background: var(--lavanda-suave); border-radius: calc(20px * var(--s)); padding: calc(22px * var(--s)) calc(26px * var(--s)); }
.prescribir .cols { column-count: 2; column-gap: calc(28px * var(--s)); }
.prescribir p { font-size: calc(13.5px * var(--s)); line-height: 1.5; color: var(--tinta-2); break-inside: avoid; margin-bottom: calc(7px * var(--s)); }
.prescribir b { color: var(--navy); font-weight: 700; }

/* Escalera */
.escalera { background: #fff; border-radius: calc(22px * var(--s)); box-shadow: var(--papel); padding: calc(24px * var(--s)) calc(28px * var(--s)); display: grid; gap: calc(12px * var(--s)); }
.escalon { display: grid; grid-template-columns: calc(118px * var(--s)) 1fr; align-items: center; gap: calc(18px * var(--s)); }
.escalon .et { font-size: var(--sm); font-weight: 500; color: var(--tinta-2); }
.escalon .barra {
  height: calc(42px * var(--s)); border-radius: 999px;
  background: ${marca ? 'linear-gradient(90deg, #5A1F6E, #332877)' : 'var(--menta)'};
  color: ${marca ? '#FFFFFF' : 'var(--navy)'};
  display: flex; align-items: center; padding-left: calc(20px * var(--s));
  font-family: var(--font-display); font-weight: 700; font-size: var(--base);
}
.escalon:last-child .barra { background: ${marca ? 'linear-gradient(90deg, #0371B0, #22C3B8)' : 'var(--ac)'}; color: #fff; }
.escalon .nota { font-family: ${marca ? 'var(--font-display)' : 'var(--font-mano)'}; color: var(--ac); font-size: ${marca ? 'var(--sm)' : 'var(--lg)'}; font-weight: 600; margin-left: calc(16px * var(--s)); white-space: nowrap; }

/* Cierre de Edvanta */
.pie { flex: none; margin-top: 24px; display: grid; grid-template-columns: 1fr auto; gap: 26px; align-items: end; }
.aviso { font-size: var(--xs); line-height: 1.45; color: ${tema.oscuro ? '#B9C2DA' : 'var(--tinta-2)'}; max-width: ${f.columnas > 1 ? '78%' : '90%'}; }
.fuentes { font-size: calc(13px * var(--s)); line-height: 1.4; color: ${tema.oscuro ? '#9AA5C4' : '#6B7085'}; margin-top: calc(7px * var(--s)); }
.fuentes b { color: ${tema.oscuro ? '#FFFFFF' : 'var(--navy)'}; font-weight: 700; }
.sitio svg { width: calc(92px * var(--s)); height: auto; }
.sitio { display: inline-flex; align-items: center; gap: calc(12px * var(--s)); background: #fff; color: var(--navy); font-family: var(--font-display); font-weight: 700; font-size: var(--base); padding: calc(13px * var(--s)) calc(26px * var(--s)); border-radius: 999px; box-shadow: var(--papel); }
.mano { font-family: var(--font-mano); font-size: var(--lg); color: var(--ac); }

/* Cierre de marca */
.contacto {
  flex: none; margin-top: calc(20px * var(--s)); border-radius: calc(18px * var(--s)); background: var(--grad); color: #fff;
  padding: calc(18px * var(--s)) calc(28px * var(--s)); display: grid; grid-template-columns: 1fr auto; gap: calc(24px * var(--s)); align-items: center;
}
.contacto .rotulo { font-size: var(--sm); color: #DCD7F0; }
.contacto .nombre-titular { font-family: var(--font-display); font-weight: 700; font-size: var(--lg); }
.contacto .datos-contacto { text-align: right; font-size: var(--sm); line-height: 1.5; color: #EDEAF8; }
.legal { flex: none; margin-top: calc(14px * var(--s)); text-align: center; font-size: calc(12.5px * var(--s)); line-height: 1.5; color: var(--tinta-2); }
.legal b { color: var(--navy); font-weight: 700; }
.legal .refs { display: block; margin-top: calc(4px * var(--s)); color: #7A7F93; }
`;
};

const bloqueHtml = (b, f, marca) => {
  const completo = f.columnas === 1 || b.ancho === 'completo' || ['tabla', 'escalera', 'datos', 'esquema', 'momentos', 'prescribir'].includes(b.tipo) ? ' completo' : '';
  const cabecera = `${b.etiqueta ? `<span class="etiqueta">${esc(b.etiqueta)}</span>` : ''}${b.titulo ? `<h2>${esc(b.titulo)}${b.titulo2 ? ` <span class="ligero">${esc(b.titulo2)}</span>` : ''}</h2>` : ''}`;
  if (b.tipo === 'datos') {
    const orden = ['uno', 'dos', 'tres'];
    return `<div class="bloque${completo}">${cabecera}<div class="datos">${b.items.map((d, i) => `
      <div class="dato ${orden[i % 3]}"><div><span class="n">${esc(d.valor)}</span>${d.unidad ? `<span class="u">${esc(d.unidad)}</span>` : ''}</div><p>${esc(d.texto)}</p></div>`).join('')}</div></div>`;
  }
  if (b.tipo === 'pasos') {
    return `<div class="bloque${completo}">${cabecera}<div class="pasos">${b.items.map((p, i) => `
      <div class="paso"><div class="n">${i + 1}</div><div><h3>${esc(p.titulo)}</h3><p>${esc(p.texto)}</p></div>${marca ? `<span class="orden">${i + 1}</span>` : ''}</div>`).join('')}</div></div>`;
  }
  if (b.tipo === 'tarjetas') {
    return `<div class="bloque${completo}">${cabecera}<div class="tarjetas">${b.items.map((t) => `
      <div class="tarjeta ${t.tono || 'normal'}"><h3>${esc(t.titulo)}</h3><p>${esc(t.texto)}</p></div>`).join('')}</div></div>`;
  }
  if (b.tipo === 'alerta') {
    return `<div class="bloque${completo}"><div class="alerta ${b.tono === 'peligro' ? 'peligro' : ''}">
      ${b.etiqueta ? `<span class="etiqueta">${esc(b.etiqueta)}</span>` : ''}<h2>${esc(b.titulo)}${b.titulo2 ? ` <span class="ligero">${esc(b.titulo2)}</span>` : ''}</h2>
      <ul>${b.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div></div>`;
  }
  if (b.tipo === 'regla') {
    return `<div class="bloque${completo}"><div class="regla"><h3>${esc(b.titulo)}</h3><p>${esc(b.texto)}</p></div></div>`;
  }
  if (b.tipo === 'tabla') {
    return `<div class="bloque completo">${cabecera}<div class="tablero"><table>
      <thead><tr>${b.columnas.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>${b.filas.map((fi) => `<tr>${fi.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
  }
  if (b.tipo === 'esquema') {
    const morados = ['#5A1F6E', '#4A2178', '#332877'];
    const arcoiris = ['#5A1F6E', '#3B2A86', '#1B4C97', '#0371B0', '#1F8F86'];
    return `<div class="bloque completo">${cabecera}<div class="esquema">${b.filas.map((fila) => `
      <div class="fila">
        <div class="texto"><span class="etiqueta">${esc(fila.etiqueta)}</span><h3>${esc(fila.titulo)}</h3><p>${esc(fila.texto)}</p></div>
        <div class="pastillas">${fila.dosis.map((d, i) => {
      const paleta = fila.degradado === 'arcoiris' ? arcoiris : morados;
      const c = paleta[Math.min(paleta.length - 1, Math.round((i / Math.max(1, fila.dosis.length - 1)) * (paleta.length - 1)))];
      const c2 = paleta[Math.min(paleta.length - 1, Math.round((i / Math.max(1, fila.dosis.length - 1)) * (paleta.length - 1)) + 1)] || c;
      return `<span style="background:linear-gradient(135deg, ${c}, ${c2})">${esc(d)}</span>`;
    }).join('')}</div>
      </div>`).join('')}</div></div>`;
  }
  if (b.tipo === 'momentos') {
    return `<div class="bloque completo">${cabecera}<div class="momentos"><div class="via">${b.items.map((m) => `
      <div class="hito"><div class="punto"></div><span>${esc(m)}</span></div>`).join('')}</div>${b.nota ? `<p class="nota">${esc(b.nota)}</p>` : ''}</div></div>`;
  }
  if (b.tipo === 'prescribir') {
    return `<div class="bloque completo"><div class="prescribir">${b.etiqueta ? `<span class="etiqueta">${esc(b.etiqueta)}</span>` : ''}
      <div class="cols">${b.campos.map((c) => `<p><b>${esc(c.campo)}:</b> ${esc(c.texto)}</p>`).join('')}</div></div></div>`;
  }
  if (b.tipo === 'escalera') {
    const max = b.pasos.length;
    return `<div class="bloque completo">${cabecera}<div class="escalera">${b.pasos.map((p, i) => `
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
  const marca = tema.familia === 'titular';
  const aviso = pieza.aviso || AVISOS[pieza.publico];

  const cabezaMarca = `<div class="top">
    <div class="marca-top"><span class="filete"></span><span class="nombre">${esc(producto.titulo)}<sup>®</sup></span></div>
    <span class="linea-met">${esc(producto.linea || 'Línea metabólica')}</span>
  </div>`;
  const heroe = `<div class="heroe${pieza.imagen ? ' con-imagen' : ''}">
    <div>
      <div class="wordmark"><span class="filete"></span><span>${esc(producto.titulo)}<sup>®</sup></span></div>
      <h1>${titulo(pieza.titulo, pieza.resalta)}${pieza.tituloLigero ? `<span class="ligero">${esc(pieza.tituloLigero)}</span>` : ''}</h1>
      <p class="bajada">${esc(pieza.bajada)}</p>
      ${pieza.chips?.length ? `<div class="chips">${pieza.chips.map((c) => `<span>${esc(c)}</span>`).join('')}</div>` : ''}
    </div>
    ${pieza.imagen ? `<img class="empaque" src="${recurso(raiz, pieza.imagen)}" alt="">` : ''}
  </div>`;
  const titularEdvanta = `<div class="titular">
    <h1>${titulo(pieza.titulo, pieza.resalta)}</h1>
    <p class="bajada">${esc(pieza.bajada)}</p>
    <span class="molecula">${esc(producto.molecula)} · ${esc(pieza.publico === 'pacientes' ? 'Para pacientes' : 'Para profesionales de la salud')}</span>
  </div>`;

  const cierreMarca = `
  ${producto.contacto ? `<div class="contacto">
    <div><p class="rotulo">${esc(producto.contacto.rotulo)}</p><p class="nombre-titular">${esc(producto.titular)}</p></div>
    <div class="datos-contacto">${esc(producto.contacto.telefono)} · ${esc(producto.contacto.sitio)}<br>${esc(producto.contacto.ciudad)}</div>
  </div>` : ''}
  <p class="legal">${esc(aviso)}${pieza.codigo ? ` · <b>Código: ${esc(pieza.codigo)}</b>` : ''}
    <span class="refs">Referencias: ${esc(pieza.fuentes.join(' · '))} · Material producido por Edvanta.</span></p>`;

  const cierreEdvanta = `<div class="pie">
    <div>
      <p class="aviso">${esc(aviso)}</p>
      <p class="fuentes"><b>Fuentes:</b> ${esc(pieza.fuentes.join(' · '))}</p>
    </div>
    <span class="sitio">edvanta.co <span class="mano">→</span></span>
  </div>`;

  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${css(raiz, f, acento, tema, social)}</style></head><body>
<div class="pieza"><div class="marco">
  ${marca ? cabezaMarca + heroe : `<div class="top">${logo(raiz, tema.oscuro)}<span class="chip">${esc(pieza.kicker)}</span></div>${titularEdvanta}`}
  <div class="cuerpo"><div class="rejilla">${pieza.bloques.map((b) => bloqueHtml(b, f, marca)).join('')}</div></div>
  ${marca ? cierreMarca : cierreEdvanta}
</div></div></body></html>`;
}
