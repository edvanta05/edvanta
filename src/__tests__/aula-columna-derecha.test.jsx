/**
 * La columna derecha de Mi aula y del muro.
 *
 * Las tarjetas «Mi semana» y «Un minuto para repasar» se retiraron de las
 * dos páginas para dejarle el ancho al contenido. Esta prueba evita que
 * vuelvan sin querer, por ejemplo al traerse un componente de la carpeta
 * de comunidad donde quedaron guardados.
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

  it('los dos componentes quedan guardados, listos para reusar', () => {
    expect(leer('src/aula/comunidad/MiSemana.jsx')).toMatch(/export default function MiSemana/);
    expect(leer('src/aula/comunidad/Repaso.jsx')).toMatch(/export default function Repaso/);
  });

  it('el contenido gana ancho en esas dos páginas', () => {
    const css = leer('src/aula/aula-nueva.css');
    expect(css).toMatch(/\.rs-muro \.c2,:where\(\.pa\) \.mi-aula \.c2\{grid-template-columns:minmax\(0,1fr\) 288px/);
    expect(leer('src/aula/pages/MiAula.jsx')).toMatch(/className="bd mi-aula"/);
  });

  it('la ruta del estudiante marca la práctica con algo que todavía puede hacer', () => {
    const codigo = leer('src/aula/pages/MiAula.jsx');
    expect(codigo).toMatch(/practicas=\{\(semana\.data\?\.repaso\.vistas\.length \|\| 0\) \+ perfil\.data\.constancias\.length\}/);
  });
});
