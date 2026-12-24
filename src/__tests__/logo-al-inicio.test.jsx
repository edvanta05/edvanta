/**
 * El logo de Edvanta lleva siempre al inicio, en cualquier parte del
 * sitio. El del pie era una imagen sin enlace y no respondía al clic.
 */
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const src = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const archivos = readdirSync(src, { recursive: true }).map(String).filter((f) => f.endsWith('.jsx') && !f.includes('__tests__'));

// Aquí el logo es parte de un certificado dibujado, no un botón: el
// proyecto y la sección «Licencias y certificaciones» del perfil, donde
// marca a Edvanta como quien emite el certificado.
const DIBUJOS = ['aula/pages/Proyecto.jsx', 'aula/perfil/Secciones.jsx'];

describe('logo de Edvanta', () => {
  const logos = archivos.filter((f) => !DIBUJOS.includes(f.replaceAll('\\', '/'))).flatMap((f) => {
    const s = readFileSync(path.join(src, f), 'utf8');
    return [...s.matchAll(/<img[^>]*src="\/img\/logo-edvanta\.(?:svg|png)"/g)].map((m) => {
      const antes = s.slice(0, m.index);
      const abre = antes.lastIndexOf('<Link');
      return { f, enlace: abre > antes.lastIndexOf('</Link>') ? antes.slice(abre) : '' };
    });
  });

  it('está en el encabezado, el pie, las clases, el aula, Brasil y la hoja de vida', () => {
    expect(logos.length).toBeGreaterThanOrEqual(10);
  });

  it('siempre está dentro de un enlace al inicio', () => {
    expect(logos.filter((l) => !/\sto="\/"/.test(l.enlace)).map((l) => l.f)).toEqual([]);
  });
});
