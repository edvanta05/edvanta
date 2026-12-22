import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { canonicalDe, conAssetsDelBuild, endpointDe } from '../../scripts/prerenderizar-desde-api.mjs';
import { NOMBRE_DEL_RESPALDO, plantillaDeRespaldo } from '../../scripts/plantilla-de-respaldo.mjs';

// 19-dic-2026: en Amplify, las fichas de curso y los perfiles caían en
// index.html con el canonical del inicio, y toda dirección inexistente
// respondía 200 como copia indexable de la portada.

const plantilla = `<!DOCTYPE html><html><head>
    <title>Edvanta</title>
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="https://edvanta.co/" />
    <script>var s=document.createElement("script");s.src="/assets/index-NUEVO123.js";</script>
    <link rel="stylesheet" crossorigin href="/assets/index-CSSNUEVO.css">
  </head><body><div id="root"></div></body></html>`;

describe('páginas de la API en el build de Amplify', () => {
  it('cada tipo de dirección va a su endpoint, y las demás no se piden', () => {
    expect(endpointDe('/curso-de-farmacologia-clinica')).toBe('/api/paginas/slug/curso-de-farmacologia-clinica');
    expect(endpointDe('/curso-de-bpm/clase/introduccion')).toBe('/api/paginas/slug/curso-de-bpm/clase/introduccion');
    expect(endpointDe('/carreras/regente-de-farmacia')).toBe('/api/paginas/carreras/regente-de-farmacia');
    expect(endpointDe('/rutas/x')).toBe('/api/paginas/rutas/x');
    expect(endpointDe('/competencias/x')).toBe('/api/paginas/competencias/x');
    expect(endpointDe('/cursos/udemy')).toBe('/api/paginas/catalogo/udemy');
    expect(endpointDe('/publicaciones')).toBe('/api/paginas/publicaciones');
    expect(endpointDe('/publicaciones/x')).toBe('/api/paginas/publicaciones/x');
    expect(endpointDe('/articulos/x')).toBeNull();
    expect(endpointDe('/curso-de-bpm/inscripcion')).toBeNull();
  });

  it('cambia los archivos compilados de la API por los de este build', () => {
    const deLaApi = plantilla
      .replace('index-NUEVO123.js', 'index-VIEJO999.js')
      .replace('index-CSSNUEVO.css', 'index-CSSVIEJO.css')
      .replace('https://edvanta.co/"', 'https://edvanta.co/curso-de-bpm"');
    const final = conAssetsDelBuild(deLaApi, plantilla);
    expect(final).toContain('/assets/index-NUEVO123.js');
    expect(final).toContain('/assets/index-CSSNUEVO.css');
    expect(final).not.toContain('VIEJO');
    expect(canonicalDe(final)).toBe('https://edvanta.co/curso-de-bpm');
  });

  it('no guarda una página que cargaría un archivo sin equivalente', () => {
    const deLaApi = plantilla.replace('</head>', '<script src="/assets/otro-ABCDEF12.js"></script></head>');
    expect(conAssetsDelBuild(deLaApi, plantilla)).toBeNull();
  });
});

describe('respaldo de Amplify para direcciones sin archivo', () => {
  it('lleva noindex y ningún canonical', () => {
    const html = plantillaDeRespaldo(plantilla);
    expect(html).toContain('<meta name="robots" content="noindex, follow" />');
    expect(html).not.toMatch(/rel="canonical"/);
    expect(html).toContain('<div id="root"></div>');
  });

  it('amplify.jsonc lo usa como spa_fallback y corre los dos pasos en el build', () => {
    const config = readFileSync('amplify.jsonc', 'utf8');
    expect(config).toContain(`"spa_fallback": "/${NOMBRE_DEL_RESPALDO}"`);
    const build = config.match(/"build": "([^"]+)"/)[1];
    const orden = ['npm run build', 'prerenderizar-desde-api.mjs', 'plantilla-de-respaldo.mjs', 'amplify-urls-limpias.mjs'];
    const posiciones = orden.map((paso) => build.indexOf(paso));
    expect(posiciones.every((p) => p >= 0)).toBe(true);
    expect([...posiciones].sort((a, b) => a - b)).toEqual(posiciones);
  });
});
