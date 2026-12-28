/**
 * Edvanta Docs · bloque «HTML propio» (CONTRATO.md, punto 3.3): se muestra
 * en un iframe aislado con srcdoc, sin allow-same-origin, y con el script
 * que avisa su alto. También el bloque «Inserción» y los nuevos ajustes de
 * imagen y encabezado en BlockView.
 */
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import {
  ALTO_MAX, ALTO_MIN, HTML_SANDBOX, MENSAJE_ALTO, altoDelMensaje, altoValido, srcdocDeHtml,
} from '../aula/blocks/htmlPropio';
import { BlockView } from '../aula/blocks/BlockView';
import { embedHint, parseEmbedUrl } from '../aula/blocks/inserciones';

describe('srcdoc del bloque html', () => {
  it('envuelve un fragmento en un documento con el script de alto', () => {
    const doc = srcdocDeHtml('<button>Calcular</button>');
    expect(doc.startsWith('<!doctype html><html lang="es">')).toBe(true);
    expect(doc).toContain('<body><button>Calcular</button><script>');
    expect(doc).toContain(MENSAJE_ALTO);
    expect(doc).toContain("parent.postMessage({tipo:'edvanta-html-alto'");
    expect(doc.endsWith('</script></body></html>')).toBe(true);
  });

  it('respeta un documento completo y pone el script antes del último </body>', () => {
    const doc = srcdocDeHtml('<html><head><title>x</title></head><body><p>a</p></body></html>');
    expect(doc).toMatch(/<p>a<\/p><script>[\s\S]*<\/script><\/body><\/html>$/);
    expect(doc.match(/<html/g)).toHaveLength(1);
  });

  it('sin alto automático no agrega el script', () => {
    expect(srcdocDeHtml('<p>a</p>', { medirAlto: false })).not.toContain('<script>');
  });

  it('el alto se limita a 80–4000 y solo se aceptan mensajes del tipo correcto', () => {
    expect(altoValido(null)).toBe(null);
    expect(altoValido('')).toBe(null);
    expect(altoValido(10)).toBe(ALTO_MIN);
    expect(altoValido(99999)).toBe(ALTO_MAX);
    expect(altoValido(480.4)).toBe(480);
    expect(altoDelMensaje({ tipo: MENSAJE_ALTO, alto: 512.2 })).toBe(513);
    expect(altoDelMensaje(JSON.stringify({ tipo: MENSAJE_ALTO, alto: 300 }))).toBe(300);
    expect(altoDelMensaje({ tipo: 'otro', alto: 300 })).toBe(null);
    expect(altoDelMensaje('no es json')).toBe(null);
  });

  it('BlockView lo muestra aislado: sandbox sin allow-same-origin, sin referrer', () => {
    const { container } = render(<BlockView block={{ id: 1, type: 'html', data: { html: '<p id="propio">Hola</p>', title: 'Simulador', height: 600 } }} files={{}} />);
    const iframe = container.querySelector('iframe[data-bloque="html"]');
    expect(iframe).not.toBeNull();
    expect(iframe.getAttribute('sandbox')).toBe(HTML_SANDBOX);
    expect(iframe.getAttribute('sandbox')).not.toContain('allow-same-origin');
    expect(iframe.getAttribute('title')).toBe('Simulador');
    expect(iframe.getAttribute('referrerpolicy')).toBe('no-referrer');
    expect(iframe.style.height).toBe('600px');
    expect(iframe.getAttribute('srcdoc')).toContain('<p id="propio">Hola</p>');
    // El HTML no entra al DOM del sitio.
    expect(container.querySelector('#propio')).toBeNull();
  });
});

describe('inserciones y nuevos ajustes de BlockView', () => {
  it('reconoce servicios y da una pista cuando el enlace no sirve', () => {
    const yt = parseEmbedUrl('https://youtu.be/dQw4w9WgXcQ');
    expect(yt?.embedUrl).toContain('youtube');
    const canva = parseEmbedUrl('https://www.canva.com/design/DAF123/view');
    expect(canva?.provider).toBe('canva');
    expect(parseEmbedUrl('javascript:alert(1)')).toBe(null);
    expect(embedHint('https://wordwall.net/resource/123')).toMatch(/Insertar/);
    expect(embedHint('https://view.genial.ly/123')).toBe(null);
  });

  it('el bloque embed se muestra en un iframe con la URL de inserción', () => {
    const url = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
    const { container } = render(<BlockView block={{ id: 2, type: 'embed', data: { url, ...parseEmbedUrl(url), title: 'Video', aspect: '16:9', height: null } }} files={{}} />);
    const iframe = container.querySelector('iframe');
    expect(iframe).not.toBeNull();
    expect(iframe.getAttribute('src')).toContain('youtube');
    expect(iframe.getAttribute('title')).toBe('Video');
  });

  it('el encabezado respeta la alineación', () => {
    const { container } = render(<BlockView block={{ id: 3, type: 'encabezado', data: { text: 'Centrado', level: 2, align: 'center' } }} files={{}} />);
    const h = container.querySelector('h2');
    expect(h?.textContent).toBe('Centrado');
    expect(h.style.textAlign || h.className).toMatch(/center/);
  });
});
