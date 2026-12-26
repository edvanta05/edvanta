/**
 * Los mismos dibujos e iconos de las clases (src/components/experiencia),
 * convertidos a SVG estático para el PDF. Vite los carga sin compilar el
 * sitio y React los dibuja a texto.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DIBUJOS } from '../../../api/lib/experiencia-piezas.js';

export async function cargarSvg(raiz) {
  const { createServer } = await import('vite');
  const vite = await createServer({
    root: raiz, logLevel: 'error', appType: 'custom',
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const { default: Dibujo } = await vite.ssrLoadModule('/src/components/experiencia/dibujos.jsx');
    const { ICONO } = await vite.ssrLoadModule('/src/components/experiencia/iconos.js');
    // El vademécum nombra sus iconos con los de lucide-react, que el sitio ya usa.
    const lucide = await vite.ssrLoadModule('lucide-react');
    const dibujos = Object.fromEntries(DIBUJOS.map((n) => [n, renderToStaticMarkup(createElement(Dibujo, { nombre: n, size: 56 }))]));
    const iconos = {};
    const icono = (nombre, size = 20) => {
      const C = ICONO[nombre] || lucide[nombre] || ICONO.Lightbulb;
      const k = `${nombre}-${size}`;
      iconos[k] ??= renderToStaticMarkup(createElement(C, { size, strokeWidth: 1.9, 'aria-hidden': true }));
      return iconos[k];
    };
    return { dibujo: (n) => dibujos[n] || '', icono };
  } finally {
    await vite.close();
  }
}
