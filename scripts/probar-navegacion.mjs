/**
 * Prueba de navegación: hace clic en los enlaces reales del sitio y mide
 * dónde queda la persona.
 *
 *   npm run build && npx vite preview --port 4173
 *   node scripts/probar-navegacion.mjs [http://localhost:4173] [computador|tablet|celular]
 *
 * Con TODAS=1 parte de todas las páginas del sitemap (dist/) y no solo de
 * las principales: tarda varios minutos.
 *
 * Reglas: un enlace a otra página llega arriba; uno con ancla llega a su
 * sección; «Atrás» devuelve a la altura donde se estaba; el logo del
 * encabezado y el del pie llevan siempre al inicio. Termina con error si
 * algo falla. No llama a la API ni a otros sitios.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const [base = 'http://localhost:4173', solo] = process.argv.slice(2);
const TAMANOS = {
  computador: { viewport: { width: 1366, height: 768 } },
  tablet: { viewport: { width: 820, height: 1180 }, isMobile: true, hasTouch: true },
  celular: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
};
const TODAS = Boolean(process.env.TODAS);
const PRINCIPALES = [
  '/', '/contigo', '/escuelas', '/cursos', '/guias', '/instituciones', '/feliz-sin-tiroides', '/atenfarmaclinic',
  '/vida-360-pro', '/articulos', '/carreras', '/comunidad', '/vademecum', '/enfermedades/hipotiroidismo', '/empleo',
  '/recursos', '/emprendimiento-farmaceutico', '/contigo/alto-costo', '/escuelas/marketing-y-comunicacion-farmaceutica',
  '/escuelas/marketing-y-comunicacion-farmaceutica/lanzamientos-y-eventos', '/escuelas/marketing-y-comunicacion-farmaceutica/materiales-con-evidencia', '/escuelas/marketing-y-comunicacion-farmaceutica/visitadores-medicos', '/escuelas/marketing-y-comunicacion-farmaceutica/linkedin-para-empresas', '/escuelas/marketing-y-comunicacion-farmaceutica/automatizacion-de-contenido',
  '/retos', '/linkedin-farmaceutico', '/sobre-edvanta', '/casos-clinicos', '/competencias',
];
const PAGINAS = TODAS
  ? ['paginas', 'herramientas', 'brasil'].flatMap((n) => [...readFileSync(`dist/sitemap-${n}.xml`, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => new URL(m[1]).pathname)).filter((r) => !/\.\w+$/.test(r))
  : PRINCIPALES;
const ATRAS = ['/', '/contigo', '/cursos', '/articulos', '/feliz-sin-tiroides', '/atenfarmaclinic', '/instituciones', '/carreras', '/vademecum'];
const EN_PARALELO = 6;
const POR_FAMILIA = TODAS ? 8 : 3; // de /articulos/…, /vademecum/… basta una muestra

async function repartir(lista, tarea) {
  const cola = [...lista];
  await Promise.all(Array.from({ length: EN_PARALELO }, async () => { while (cola.length) await tarea(cola.shift()); }));
}

/** Espera a que la altura de la página y la posición dejen de moverse. */
const quieta = (p) => p.evaluate(() => new Promise((listo) => {
  const inicio = Date.now(); let previo = ''; let desde = Date.now();
  const t = setInterval(() => {
    const ahora = `${window.location.href}|${Math.round(window.scrollY)}|${document.documentElement.scrollHeight}`;
    if (ahora !== previo) { previo = ahora; desde = Date.now(); }
    if (Date.now() - desde > 300 || Date.now() - inicio > 6000) { clearInterval(t); listo(); }
  }, 50);
}));

async function abrir(p, ruta) {
  await p.goto(base + ruta, { waitUntil: 'load' });
  // El tema aparece cuando la aplicación reemplaza el texto que traía el HTML.
  await p.waitForFunction(() => document.querySelector('.edvanta-theme h1'), null, { timeout: 15000, polling: 100 });
  await quieta(p);
}

async function pulsar(p, href) {
  const hallado = await p.evaluate((h) => {
    const a = [...document.querySelectorAll('a[href]')].find((x) => x.getAttribute('href') === h && !x.target);
    if (!a) return false;
    // Si el enlace está en el encabezado, se prueba desde el pie: el peor caso.
    const y = a.getBoundingClientRect().top + window.scrollY - 300;
    window.scrollTo({ top: y < 700 ? document.documentElement.scrollHeight : y, behavior: 'instant' });
    return true;
  }, href);
  if (!hallado) return false;
  await marcar(p);
  await p.waitForTimeout(120);
  return p.evaluate((h) => {
    const a = [...document.querySelectorAll('a[href]')].find((x) => x.getAttribute('href') === h && !x.target);
    a?.click();
    return Boolean(a);
  }, href);
}

/** Guarda el título actual para reconocer después cuándo apareció la otra página. */
const marcar = (p) => p.evaluate(() => { window.titulo = document.querySelector('h1'); window.textoTitulo = window.titulo?.textContent; });

/**
 * La dirección cambia al instante, pero la página nueva se carga en
 * diferido y mientras tanto se sigue viendo la anterior: se mide cuando
 * ya cambió el título.
 */
async function llegar(p, desde, href) {
  if (!href.startsWith('#') && new URL(href, base).pathname !== desde) {
    await p.waitForFunction(() => {
      const h = document.querySelector('h1');
      return h && (h !== window.titulo || h.textContent !== window.textoTitulo);
    }, null, { timeout: 15000, polling: 50 });
  }
  await quieta(p);
}

async function probar(navegador, nombre) {
  const contexto = await navegador.newContext(TAMANOS[nombre]);
  await contexto.route('**/*', (r) => {
    const u = new URL(r.request().url());
    return u.origin !== new URL(base).origin || u.pathname.startsWith('/api/') ? r.abort() : r.continue();
  });
  const vistos = new Set(); const familias = {}; const enlaces = []; const fallos = []; let bien = 0; let ausentes = 0;

  await repartir(PAGINAS, async (de) => {
    const p = await contexto.newPage();
    await abrir(p, de);
    const hrefs = await p.evaluate(() => [...document.querySelectorAll('a[href]')]
      .filter((a) => a.origin === window.location.origin && !a.target && !a.hasAttribute('download')).map((a) => a.getAttribute('href')));
    for (const href of new Set(hrefs)) {
      const clave = href.startsWith('#') ? de + href : href;
      // El aula necesita la API y una sesión: sin ellas no hay página que medir.
      if (vistos.has(clave) || /\.(pdf|xml|txt|zip)$/.test(href) || /^\/aula(\/|$)/.test(href)) continue;
      vistos.add(clave);
      const partes = href.split('/'); const familia = partes.length > 2 ? `${partes[1]}/` : href;
      if (!href.includes('#')) { familias[familia] = (familias[familia] || 0) + 1; if (familias[familia] > POR_FAMILIA) continue; }
      enlaces.push({ de, href });
    }
    await p.close();
  });

  await repartir(enlaces, async ({ de, href }) => {
    const p = await contexto.newPage();
    try {
      await abrir(p, de);
      if (!await pulsar(p, href)) { ausentes += 1; return; }
      await llegar(p, de, href);
      const m = await p.evaluate(() => {
        const id = decodeURIComponent(window.location.hash.slice(1)); const el = id && document.getElementById(id);
        return {
          en: window.location.pathname + window.location.search + window.location.hash, y: Math.round(window.scrollY),
          max: document.documentElement.scrollHeight - window.innerHeight, id, tope: el ? Math.round(el.getBoundingClientRect().top) : null,
        };
      });
      const ok = m.id ? m.tope !== null && ((m.tope > -5 && m.tope < 200) || m.y >= m.max - 5) : m.y < 5;
      if (ok) bien += 1; else fallos.push(`${de} → ${href}: quedó en ${m.en}, y=${m.y} de ${m.max}${m.id ? `, ancla ${m.tope ?? 'inexistente'}` : ''}`);
    } catch (e) { fallos.push(`${de} → ${href}: ${String(e).split('\n')[0]}`); } finally { await p.close(); }
  });

  let logos = 0; let logosBien = 0;
  await repartir(PAGINAS, async (de) => {
    const p = await contexto.newPage();
    try {
      for (const lugar of ['encabezado', 'pie']) {
        await abrir(p, de);
        const logo = p.locator(`${lugar === 'pie' ? 'footer' : 'header'} a:has(img[src*="logo-edvanta"])`).first();
        logos += 1;
        await marcar(p);
        // Clic de verdad: también falla si algo tapa el logo.
        await logo.click({ timeout: 4000 });
        await llegar(p, de, '/');
        const m = await p.evaluate(() => ({ en: window.location.pathname, y: window.scrollY }));
        if (m.en === '/' && m.y < 5) logosBien += 1; else fallos.push(`Logo del ${lugar} en ${de}: llevó a ${m.en}, y=${Math.round(m.y)}`);
      }
    } catch (e) { fallos.push(`Logo en ${de}: ${String(e).split('\n')[0]}`); } finally { await p.close(); }
  });

  let atras = 0;
  await repartir(ATRAS, async (de) => {
    const p = await contexto.newPage();
    try {
      await abrir(p, de);
      await p.evaluate(() => window.scrollTo({ top: 1500, behavior: 'instant' }));
      await quieta(p);
      const antes = await p.evaluate(() => window.scrollY);
      const href = await p.evaluate(() => {
        const a = [...document.querySelectorAll('a[href]')].find((x) => x.origin === window.location.origin && !x.target && !x.hash && x.pathname !== window.location.pathname);
        window.titulo = document.querySelector('h1'); window.textoTitulo = window.titulo?.textContent;
        a.click(); return a.getAttribute('href');
      });
      await llegar(p, de, href);
      await marcar(p);
      await p.goBack();
      await llegar(p, href, de);
      const y = await p.evaluate(() => window.scrollY);
      if (Math.abs(y - antes) < 60) atras += 1; else fallos.push(`Atrás a ${de}: estaba en y=${Math.round(antes)} y volvió a y=${Math.round(y)}`);
    } catch (e) { fallos.push(`Atrás a ${de}: ${String(e).split('\n')[0]}`); } finally { await p.close(); }
  });
  await contexto.close();
  console.log(`${nombre}: ${bien} de ${enlaces.length - ausentes} enlaces bien · logo ${logosBien} de ${logos} · Atrás ${atras} de ${ATRAS.length}${ausentes ? ` · ${ausentes} sin medir (el enlace cambió al recargar)` : ''}`);
  fallos.forEach((f) => console.log(`  MAL ${f}`));
  return fallos.length;
}

const navegador = await chromium.launch();
const nombres = solo ? [solo] : Object.keys(TAMANOS);
const fallos = [];
for (const n of nombres) fallos.push(await probar(navegador, n));
await navegador.close();
process.exitCode = fallos.some(Boolean) ? 1 : 0;
