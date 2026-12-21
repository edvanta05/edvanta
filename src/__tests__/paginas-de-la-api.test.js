import { describe, expect, it } from 'vitest';
import {
  conArchivosDelBuild, deAPocos, paginaDeRedireccion, problemaDeLaPagina,
  rutaEnLaApi, rutaSegura, rutasDelSitemap,
} from '../../scripts/lib/paginas-de-la-api.mjs';

const SITIO = 'https://edvanta.co';

const plantillaVieja = `<!doctype html><html><head><title>Edvanta</title>
<link rel="canonical" href="https://edvanta.co/" />
<script>(function(){var s=document.createElement("script");s.src="/assets/index-Z9adx2l8.js";})()</script>
<link rel="stylesheet" crossorigin href="/assets/index-D9sKa1xj.css">
</head><body><div id="root"></div></body></html>`;

const plantillaNueva = plantillaVieja.replace('index-Z9adx2l8.js', 'index-BjsL9GI5.js');

const fichaDeLaApi = plantillaVieja
  .replace('<title>Edvanta</title>', '<title>Curso de BPM | Edvanta</title>')
  .replace('href="https://edvanta.co/"', 'href="https://edvanta.co/curso-de-bpm"')
  .replace('<div id="root"></div>', '<div id="root"><h1>Curso de BPM</h1></div>');

describe('páginas de la API guardadas en el build', () => {
  it('lee las rutas de un sitemap y descarta otros dominios', () => {
    const xml = `<urlset><url><loc>https://edvanta.co/curso-de-bpm</loc></url>
      <url><loc> https://edvanta.co/carreras/asuntos-regulatorios </loc></url>
      <url><loc>https://otro.com/curso-x</loc></url></urlset>`;
    expect(rutasDelSitemap(xml, SITIO)).toEqual(['/curso-de-bpm', '/carreras/asuntos-regulatorios']);
  });

  it('sabe qué dirección de la API arma cada página', () => {
    expect(rutaEnLaApi('/curso-de-bpm')).toBe('/api/paginas/slug/curso-de-bpm');
    expect(rutaEnLaApi('/curso-de-bpm/clase/introduccion')).toBe('/api/paginas/slug/curso-de-bpm/clase/introduccion');
    expect(rutaEnLaApi('/carreras/asuntos-regulatorios')).toBe('/api/paginas/carreras/asuntos-regulatorios');
    expect(rutaEnLaApi('/rutas/aseguramiento-de-calidad-desde-cero')).toBe('/api/paginas/rutas/aseguramiento-de-calidad-desde-cero');
    expect(rutaEnLaApi('/competencias/control-de-cambios')).toBe('/api/paginas/competencias/control-de-cambios');
    expect(rutaEnLaApi('/articulos/algo')).toBeNull();
    expect(rutaEnLaApi('/curso-de-bpm/inscripcion')).toBeNull();
  });

  it('no acepta rutas que salgan de dist', () => {
    expect(rutaSegura('/curso/53')).toBe(true);
    expect(rutaSegura('/../etc/passwd')).toBe(false);
    expect(rutaSegura('/curso-x/%2e%2e')).toBe(false);
    expect(rutaSegura('/cursos?x=1')).toBe(false);
    expect(rutaSegura('')).toBe(false);
    expect(rutaEnLaApi('/curso-../x')).toBeNull();
  });

  it('cambia los archivos compilados por los de este build', () => {
    const final = conArchivosDelBuild(fichaDeLaApi, plantillaNueva);
    expect(final).toContain('/assets/index-BjsL9GI5.js');
    expect(final).not.toContain('index-Z9adx2l8.js');
    expect(final).toContain('/assets/index-D9sKa1xj.css');
    expect(final).toContain('<h1>Curso de BPM</h1>');
  });

  it('no guarda una página cuyo archivo compilado ya no existe', () => {
    const conOtro = fichaDeLaApi.replace('</head>', '<link rel="modulepreload" href="/assets/vendor-AbCdEf12.js"></head>');
    expect(conArchivosDelBuild(conOtro, plantillaNueva)).toBeNull();
  });

  it('solo acepta la página pedida, completa y con su propio canonical', () => {
    expect(problemaDeLaPagina(fichaDeLaApi, `${SITIO}/curso-de-bpm`)).toBe('');
    expect(problemaDeLaPagina(plantillaVieja, `${SITIO}/curso-de-bpm`)).toBe('sin contenido');
    expect(problemaDeLaPagina(fichaDeLaApi, `${SITIO}/curso-de-otra-cosa`)).toMatch(/^canonical/);
    expect(problemaDeLaPagina(fichaDeLaApi.slice(0, -20), `${SITIO}/curso-de-bpm`)).toBe('documento incompleto');
    expect(problemaDeLaPagina('{"ok":false}', `${SITIO}/curso-de-bpm`)).toBe('documento incompleto');
  });

  it('la página de una dirección antigua redirige al destino y lo declara canonical', () => {
    const html = paginaDeRedireccion(`${SITIO}/curso-de-farmacoterapia-de-la-diabetes`);
    expect(html).toContain('<meta http-equiv="refresh" content="0; url=https://edvanta.co/curso-de-farmacoterapia-de-la-diabetes">');
    expect(html).toContain('<link rel="canonical" href="https://edvanta.co/curso-de-farmacoterapia-de-la-diabetes">');
    expect(html).toContain('location.replace("https://edvanta.co/curso-de-farmacoterapia-de-la-diabetes" + location.search');
    expect(html).not.toMatch(/noindex/);
  });

  it('procesa la lista completa sin pasar del límite a la vez', async () => {
    let activas = 0;
    let maximo = 0;
    const hechas = [];
    await deAPocos([1, 2, 3, 4, 5, 6, 7], 3, async (n) => {
      activas++;
      maximo = Math.max(maximo, activas);
      await new Promise((r) => setTimeout(r, 5));
      hechas.push(n);
      activas--;
    });
    expect(hechas.sort()).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(maximo).toBeLessThanOrEqual(3);
  });
});
