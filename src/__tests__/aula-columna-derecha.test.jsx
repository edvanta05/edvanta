/**
 * El ancho del aula de quien estudia.
 *
 * Mi aula quedó a una sola columna y el menú lateral dejó de estar
 * siempre abierto: el ancho es para mostrar y vender los cursos y las
 * guías. Lo que acompañaba quedó guardado en comunidad/. Estas pruebas
 * evitan que vuelva sin querer.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const leer = (p) => readFileSync(path.join(process.cwd(), p), 'utf8');

describe('aula · la columna derecha ya no lleva metas ni repaso', () => {
  for (const pagina of ['src/aula/pages/MiAula.jsx', 'src/aula/pages/Muro.jsx']) {
    it(`${path.basename(pagina)} no muestra «Mi semana» ni el repaso`, () => {
      const codigo = leer(pagina);
      expect(codigo).not.toMatch(/<MiSemana\b/);
      expect(codigo).not.toMatch(/<Repaso\b/);
      expect(codigo).not.toMatch(/from '\.\.\/comunidad\/(Repaso|MiSemana)'/);
    });
  }

  it('los componentes quedan guardados, listos para reusar', () => {
    expect(leer('src/aula/comunidad/MiSemana.jsx')).toMatch(/export default function MiSemana/);
    expect(leer('src/aula/comunidad/Repaso.jsx')).toMatch(/export default function Repaso/);
    const acompanan = leer('src/aula/comunidad/TarjetasDeAcompanamiento.jsx');
    expect(acompanan).toMatch(/export function ProximaSesion/);
    expect(acompanan).toMatch(/export function EnElMuro/);
  });

  it('Mi aula va a una sola columna, sin nada al lado', () => {
    const codigo = leer('src/aula/pages/MiAula.jsx');
    expect(codigo).not.toMatch(/<aside/);
    expect(codigo).not.toMatch(/className="c2"/);
    expect(codigo).not.toMatch(/<ProximaSesion\b|<EnElMuro\b/);
  });

  it('el menú del aula se abre con un botón y no está siempre', () => {
    const marco = leer('src/aula/layout/MarcoAula.jsx');
    expect(marco).toMatch(/aria-expanded=\{menu\}/);
    expect(marco).toMatch(/aria-controls="menu-del-aula"/);
    // Escape lo cierra y el foco vuelve al botón.
    expect(marco).toMatch(/e\.key === 'Escape'/);
    // Al entrar a una página se cierra solo.
    expect(marco).toMatch(/setMenu\(false\);\n    principal\.current\?\.focus/);

    const css = leer('src/aula/aula-nueva.css');
    expect(css).toMatch(/\.sd\{[^}]*position:fixed/);
    expect(css).toMatch(/\.sd\{[^}]*transform:translateX\(-102%\)/);
    expect(css).toMatch(/\.sd\.on\{transform:none/);
    expect(css).not.toMatch(/\.ap\{display:grid;grid-template-columns:256px/);
  });

  it('el muro deja más ancho a las publicaciones', () => {
    const css = leer('src/aula/aula-nueva.css');
    expect(css).toMatch(/\.rs-muro \.c2[^{]*\{grid-template-columns:minmax\(0,1fr\) 288px/);
  });

  it('la ruta del estudiante marca la práctica con algo que todavía puede hacer', () => {
    const codigo = leer('src/aula/pages/MiAula.jsx');
    expect(codigo).toMatch(/practicas=\{\(semana\.data\?\.repaso\.vistas\.length \|\| 0\) \+ perfil\.data\.constancias\.length\}/);
  });
});
