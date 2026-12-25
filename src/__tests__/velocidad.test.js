/**
 * La velocidad de la primera pantalla (Core Web Vitals, 23-dic-2026).
 *
 * Search Console medía un LCP de 2,88 s en el celular. Lo que frenaba
 * la página era la hoja de estilos: 292 KB bloqueando el primer pintado
 * para usar menos del 10 %. Estas pruebas vigilan que las tres piezas
 * del arreglo sigan en su sitio y que nadie las deshaga sin darse
 * cuenta: el estilo crítico dentro del HTML, las fuentes en el propio
 * dominio y la imagen de portada anunciada en el encabezado.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { conCriticoEnLinea } from '../../scripts/css-critico.mjs';
import { cargarDespuesDePintar } from '../../scripts/lib/js-despues-de-pintar.mjs';
import { puntosDelMargen } from '../../scripts/fuentes-subconjunto.mjs';
import { FOTOS_QUE_LLEGAN_TARDE, precargaDeFotoTardia } from '../../scripts/lib/enlaces-del-inicio.mjs';

const RAIZ = join(import.meta.dirname, '..', '..');
const leer = (...p) => readFileSync(join(RAIZ, ...p), 'utf8');

describe('estilo crítico', () => {
  // «curso» lo incrusta scripts/prerenderizar-desde-api.mjs en las fichas (24-dic-2026).
  const plantillas = ['inicio', 'plantilla', 'curso', 'vademecum', 'articulos', 'general'];

  it('hay un archivo por plantilla y ninguno pesa más que la hoja completa', () => {
    for (const id of plantillas) {
      const ruta = join(RAIZ, 'src', 'styles', 'critico', `${id}.css`);
      expect(existsSync(ruta), `falta ${id}.css: corre «npm run css:critico»`).toBe(true);
      const css = readFileSync(ruta, 'utf8');
      // Suficiente para pintar, y muy por debajo de los 292 KB de la hoja.
      expect(css.length, `${id} parece vacío`).toBeGreaterThan(15000);
      expect(css.length, `${id} ya no es un extracto`).toBeLessThan(120000);
      expect(css).toContain('Generado por scripts/css-critico.mjs');
    }
  });

  it('el crítico trae lo que necesita la primera pantalla', () => {
    const inicio = leer('src', 'styles', 'critico', 'inicio.css');
    for (const pieza of ['.encabezado', '.h1', '.bt', ':root']) {
      expect(inicio, `el inicio sin ${pieza}`).toContain(pieza);
    }
    const vademecum = leer('src', 'styles', 'critico', 'vademecum.css');
    expect(vademecum).toContain(':root');
  });

  it('cambia la hoja por el estilo en línea y deja la completa para después', () => {
    const html = '<html><head><link rel="stylesheet" crossorigin href="/assets/index-abc.css"></head><body>x</body></html>';
    const salida = conCriticoEnLinea(html, '.a{color:red}');
    expect(salida).toContain('<style id="critico">.a{color:red}</style>');
    expect(salida).toContain('window.hojaEdvanta="/assets/index-abc.css"');
    // Sin JavaScript la hoja completa sigue llegando: la página no se queda a medias.
    expect(salida).toContain('<noscript><link rel="stylesheet" href="/assets/index-abc.css"></noscript>');
    // Y ya no hay ninguna hoja que frene el pintado.
    expect(salida).not.toMatch(/<link rel="stylesheet"[^>]*>(?![\s\S]*<\/noscript>)/);
  });

  it('sin estilo crítico el HTML no se toca', () => {
    const html = '<html><head><link rel="stylesheet" crossorigin href="/assets/index-abc.css"></head></html>';
    expect(conCriticoEnLinea(html, '')).toBe(html);
    expect(conCriticoEnLinea('<html></html>', '.a{}')).toBe('<html></html>');
  });

  it('la aplicación pide la hoja completa cuando ya se pintó', () => {
    const html = '<html><head></head><body><script type="module" src="/assets/index-x.js"></script></body></html>';
    const salida = cargarDespuesDePintar(html);
    expect(salida).toContain('window.hojaEdvanta');
    expect(salida).toContain('l.rel="stylesheet"');
    expect(salida).not.toContain('<script type="module" src=');
  });
});

describe('fuentes', () => {
  const html = leer('index.html');

  it('Inter y Manrope salen del propio dominio', () => {
    expect(html).not.toMatch(/<link[^>]+fonts\.googleapis\.com/);
    expect(html).not.toMatch(/<link[^>]+fonts\.gstatic\.com/);
    expect(html).toContain('src:url(/fuentes/inter-es.woff2)');
    expect(html).toContain('src:url(/fuentes/manrope-es.woff2)');
  });

  it('el texto se ve antes de que llegue la fuente', () => {
    const caras = html.match(/@font-face\{[^}]*\}/g) || [];
    expect(caras.length).toBe(2);
    for (const cara of caras) expect(cara).toContain('font-display:swap');
  });

  it('la fuente no le quita la red a la imagen de portada', () => {
    expect(html, 'precargar la fuente retrasa el LCP del inicio').not.toMatch(/rel="preload"[^>]*as="font"/);
  });

  it('los archivos están y pesan lo que deben', () => {
    for (const [archivo, maximo] of [['inter-es.woff2', 40000], ['manrope-es.woff2', 28000]]) {
      const ruta = join(RAIZ, 'public', 'fuentes', archivo);
      expect(existsSync(ruta), `falta ${archivo}`).toBe(true);
      expect(statSync(ruta).size, `${archivo} creció: vuelve a correr «npm run fuentes:subconjunto»`).toBeLessThan(maximo);
    }
    expect(existsSync(join(RAIZ, 'public', 'fuentes', 'LICENCIAS.txt'))).toBe(true);
  });

  it('el recorte cubre los signos que el sitio escribe', () => {
    const margen = puntosDelMargen();
    // Subíndices de las fórmulas, flechas de los diagramas, comillas y guiones.
    for (const c of '₁₃áéíóúñüÁÉÍÓÚÑ«»—–…·→←≥≤±µ°€') {
      expect(margen.has(c.codePointAt(0)), `el recorte deja fuera «${c}»`).toBe(true);
    }
  });
});

describe('imagen de portada del inicio', () => {
  it('se anuncia en el encabezado, sin bajar las dos versiones', async () => {
    const { precargasDelInicio } = await import('../../scripts/lib/enlaces-del-inicio.mjs');
    const html = precargasDelInicio();
    expect(html).toContain('rel="preload" as="image"');
    expect(html).toContain('fetchpriority="high"');
    expect(html).toContain('estudia-online-movil.webp');
    expect(html).toContain('imagesrcset=');
    // Un aviso para el celular y otro para lo demás: nunca los dos a la vez.
    expect(html).toContain('media="(max-width: 560px)"');
    expect(html).toContain('media="not all and (max-width: 560px)"');
  });
});

describe('la foto del curso se anuncia en el encabezado', () => {
  it('el srcset de la precarga es el mismo que pinta la ficha', async () => {
    const { precargaDeFotoDeCurso, fotoDeCurso } = await import('../data/edvanta/presentacionDeCurso.js');
    // Un curso de la escuela de calidad: el que PageSpeed marcó con
    // «descubrimiento tardío» de /img/recursos/area-calidad.webp.
    const bpm = { categoria: 'Calidad y producción farmacéutica' };
    const foto = fotoDeCurso(bpm);
    const html = precargaDeFotoDeCurso(bpm);
    expect(foto.src).toBe('/img/recursos/area-calidad.webp');
    expect(html).toContain('rel="preload"');
    expect(html).toContain('as="image"');
    expect(html).toContain('fetchpriority="high"');
    // El mismo srcset y el mismo sizes que FotoDeCurso, para que el
    // navegador no se baje dos archivos distintos.
    const marca = leer('src', 'components', 'curso', 'ficha', 'SeccionesDeCurso.jsx');
    expect(marca).toContain('sizes="(max-width: 900px) 100vw, 60vw"');
    expect(html).toContain('imagesizes="(max-width: 900px) 100vw, 60vw"');
    expect(html).toContain(`imagesrcset="${foto.chica} 640w, ${foto.src} ${foto.ancho}w"`);
  });

  it('solo se anuncia para escritorio, que es donde la foto decide el LCP', async () => {
    const { precargaDeFotoDeCurso } = await import('../data/edvanta/presentacionDeCurso.js');
    // En celular el LCP de la ficha es el título, que ya llega escrito.
    // Anunciar ahí la foto le quita ancho de banda al resto: medido el
    // 23-dic-2026 en /guias, el LCP subió de 0,4 s a 4,9 s.
    for (const ficha of [{ categoria: 'Calidad' }, { url: '/curso-de-farmacoterapia-de-la-hipertension-arterial' }]) {
      const html = precargaDeFotoDeCurso(ficha);
      expect(html.match(/rel="preload"/g)).toHaveLength(1);
      expect(html).toContain('media="not all and (max-width: 900px)"');
    }
  });
});

describe('las fotos que React pinta tarde', () => {
  it('cada una lleva una sola precarga y su foto existe', () => {
    // Precargar donde el LCP es texto hace daño: la foto le quita red al
    // texto y encima se vuelve ella misma el elemento más grande. El
    // 23-dic-2026, /guias pasó de 0,4 s a 4,9 s al precargar su portada.
    // /contigo, su primer caso, pasó a traer su héroe entero en el HTML,
    // que resultó mejor (2.728 ms a 672 ms). Hoy están las tres escuelas
    // cuyo LCP es la foto (25-dic-2026).
    for (const [ruta, foto] of Object.entries(FOTOS_QUE_LLEGAN_TARDE)) {
      const html = precargaDeFotoTardia(ruta);
      expect(html.match(/rel="preload"/g), ruta).toHaveLength(1);
      expect(html, ruta).toContain('fetchpriority="high"');
      expect(html, ruta).toContain(foto.src);
      expect(existsSync(join(RAIZ, 'public', foto.src.replace(/^\//, ''))), foto.src).toBe(true);
    }
  });

  it('una página que no está en la lista no precarga nada', () => {
    // Calidad y marketing: su LCP es un párrafo del HTML (25-dic-2026).
    for (const ruta of ['/guias', '/sobre-edvanta', '/cursos', '/', '/escuelas/calidad-y-produccion-farmaceutica', '/escuelas/marketing-y-comunicacion-farmaceutica']) {
      expect(precargaDeFotoTardia(ruta), ruta).toBe('');
    }
  });

  it('la foto existe de verdad en public/', () => {
    for (const { src } of Object.values(FOTOS_QUE_LLEGAN_TARDE)) {
      expect(existsSync(join(RAIZ, 'public', src.replace(/^\//, ''))), src).toBe(true);
    }
  });
});

describe('las cabeceras de caché del sitio', () => {
  const cabeceras = leer('customHttp.yml');

  /** Las reglas del archivo: [{ patron, valor }]. */
  const reglas = [...cabeceras.matchAll(/pattern: '([^']+)'\s+headers:\s+- key: Cache-Control\s+value: '([^']+)'/g)]
    .map(([, patron, valor]) => ({ patron, valor }));

  it('solo los archivos con hash se guardan un año', () => {
    // PageSpeed medía «duración de la caché 3 segundos» en el CSS y el JS
    // de /assets: era la cabecera por defecto de Amplify.
    const largas = reglas.filter((r) => /max-age=\d{6,}/.test(r.valor)).map((r) => r.patron);
    expect(largas.sort()).toEqual(['/assets/*.css', '/assets/*.js', '/assets/*.mjs']);
    for (const r of reglas.filter((x) => largas.includes(x.patron))) {
      expect(r.valor).toBe('public, max-age=31536000, immutable');
    }
  });

  it('no alcanza al respaldo de la SPA, al HTML ni a lo que no lleva hash', () => {
    // /assets/abc responde 200 con el HTML de la aplicación: «/assets/**»
    // lo guardaría un año en el navegador (24-dic-2026).
    const patrones = reglas.map((r) => r.patron);
    for (const amplio of ['/assets/**', '/assets/*', '/**', '**/*.html', '/', '/fuentes/**', '/img/**']) {
      expect(patrones, amplio).not.toContain(amplio);
    }
  });

  it('nada de lo que es de la persona conectada se guarda', () => {
    for (const ruta of ['/api/**', '/carrito/**', '/cuenta/**', '/aula/**']) {
      const i = cabeceras.indexOf(`pattern: '${ruta}'`);
      expect(i, ruta).toBeGreaterThan(0);
      expect(cabeceras.slice(i, i + 160), ruta).toContain('no-store');
    }
  });
});

describe('el favicon (auditoría del 25-dic-2026: daba 404 en todas las páginas)', () => {
  it('los archivos existen y la plantilla los enlaza', () => {
    for (const f of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png']) {
      expect(existsSync(join(RAIZ, 'public', f)), f).toBe(true);
    }
    const plantilla = leer('index.html');
    expect(plantilla).toContain('href="/favicon.ico"');
    expect(plantilla).toContain('href="/favicon.svg"');
    expect(plantilla).toContain('href="/apple-touch-icon.png"');
    // Google pide un favicon cuadrado de 48 px o múltiplo.
    expect(leer('public', 'favicon.svg')).toMatch(/viewBox="[\d.-]+ [\d.-]+ (\d+) \1"/);
  });
});

describe('las letras de respaldo también en Android (sin Arial)', () => {
  // Con dos caras de la misma familia, el navegador prueba la última; si
  // no está en el equipo, pasa a la anterior. Roboto va primero para que
  // donde hay Arial nada cambie.
  const FAMILIAS = ['Inter Fallback', 'Manrope Fallback'];
  const caras = (css, comillas) => [...css.matchAll(/@font-face\s*\{[^}]*\}/g)].map((m) => m[0])
    .filter((c) => FAMILIAS.some((f) => c.includes(`${comillas}${f}${comillas}`)));

  it('index.css: cada cara de Arial tiene antes su par de Roboto', () => {
    const lista = caras(leer('src', 'index.css'), "'");
    expect(lista).toHaveLength(6);
    const roboto = lista.filter((c) => c.includes("local('Roboto"));
    const arial = lista.filter((c) => c.includes("local('Arial"));
    expect(roboto).toHaveLength(3);
    expect(arial).toHaveLength(3);
    expect(lista.indexOf(arial[0])).toBeGreaterThan(lista.indexOf(roboto[2]));
  });

  it('el CSS crítico de cada plantilla lleva las mismas caras', () => {
    for (const f of readdirSync(join(RAIZ, 'src', 'styles', 'critico')).filter((n) => n.endsWith('.css'))) {
      const lista = caras(leer('src', 'styles', 'critico', f), '"');
      expect(lista.filter((c) => c.includes('local("Roboto')), f).toHaveLength(3);
      expect(lista.filter((c) => c.includes('local("Arial')), f).toHaveLength(3);
    }
  });
});

describe('el índice de artículos', () => {
  it('cada tema del mapa estático se dibuja solo cuando está a la vista', () => {
    const script = leer('scripts', 'prerenderizar-articulos.mjs');
    expect(script).toContain('content-visibility:auto');
    expect(script).toMatch(/map\(\(\[tema, lista\]\) => `\$\{SECCION_DEL_INDICE\}<h2>/);
  });
});

describe('Fraunces, la letra del diploma, sale de edvanta.co', () => {
  it('sin pedidos a Google Fonts y con sus archivos en public/fuentes', async () => {
    const { CARAS_DE_FRAUNCES } = await import('../components/edvanta/Diploma.jsx');
    expect(leer('src', 'components', 'edvanta', 'Diploma.jsx')).not.toMatch(/https:\/\/fonts\.(googleapis|gstatic)\.com/);
    for (const archivo of CARAS_DE_FRAUNCES.match(/\/fuentes\/[\w-]+\.woff2/g)) {
      expect(existsSync(join(RAIZ, 'public', archivo)), archivo).toBe(true);
    }
    expect(CARAS_DE_FRAUNCES).toContain('font-display:swap');
  });
});
