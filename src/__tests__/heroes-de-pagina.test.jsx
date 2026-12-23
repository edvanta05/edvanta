/**
 * El héroe escrito en el HTML y el que pinta React tienen que coincidir.
 *
 * Es la condición de la que depende todo: si no coinciden, React mueve
 * el elemento al montar y Google vuelve a cronometrar, tarde. Por eso
 * estas pruebas comparan lo que sale de los dos lados.
 */
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { BookOpenText, GraduationCap, Quote, PlayCircle, Award } from 'lucide-react';
import { HeroeInicio } from '../components/edvanta/piezasCatalogo';
import { HeroeFoto } from '../components/edvanta/instituciones';
import { HEROES_DE_PAGINA, textosDelHeroe } from '../data/edvanta/heroesDePagina';

const pintar = (nodo) => renderToStaticMarkup(<MemoryRouter>{nodo}</MemoryRouter>);
const soloTexto = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

describe('el héroe de las páginas de consulta', () => {
  it('tiene los datos que el prerenderizado necesita', () => {
    for (const [ruta, h] of Object.entries(HEROES_DE_PAGINA)) {
      expect(h.componente, ruta).toBeTruthy();
      expect(h.props.foto, ruta).toBeTruthy();
      expect(h.props.alt, `${ruta}: la foto necesita texto alternativo`).toBeTruthy();
      expect(Array.isArray(h.props.titulo), `${ruta}: el título va en dos trozos`).toBe(true);
      expect(h.props.migas?.length, ruta).toBeGreaterThan(1);
    }
  });

  it('/cursos: la página pinta los textos del archivo de datos', () => {
    const d = textosDelHeroe('/cursos');
    const html = pintar(
      <HeroeInicio
        {...d}
        icono={GraduationCap}
        titulo={<>Cursos de Edvanta <em>y recomendados</em></>}
        puntos={[{ icono: PlayCircle, texto: 'Primera unidad gratis' }, { icono: Award, texto: 'Certificado verificable' }]}
      />,
    );
    expect(html).toContain('/img/inicio/aprende-a-tu-ritmo-movil.webp');
    expect(html).toContain('fetchpriority="high"');
    expect(html).toContain('class="ph"');
    expect(soloTexto(html)).toContain(d.lead);
    expect(soloTexto(html)).toContain('Catálogo de cursos');
    expect((html.match(/<h1/g) || []).length).toBe(1);
  });

  it('/vademecum: la página pinta los textos del archivo de datos', () => {
    const d = textosDelHeroe('/vademecum');
    const html = pintar(
      <HeroeFoto
        {...d}
        titulo={<>Vademécum <em>de Edvanta</em></>}
        icono={BookOpenText}
        ficha={{ ...d.ficha, icono: Quote }}
      />,
    );
    expect(html).toContain('/img/recursos/vademecum');
    expect(html).toContain('fetchpriority="high"');
    expect(soloTexto(html)).toContain(d.lead);
    expect(soloTexto(html)).toContain('Formato Vancouver');
    expect((html.match(/<h1/g) || []).length).toBe(1);
  });

  it('el título en dos trozos no pierde ni repite palabras', () => {
    for (const [ruta, h] of Object.entries(HEROES_DE_PAGINA)) {
      const [a, b] = h.props.titulo;
      expect(`${a}${b}`.includes('  '), `${ruta}: dos espacios seguidos`).toBe(false);
      expect(a.trim().length, ruta).toBeGreaterThan(0);
      expect(b.trim().length, ruta).toBeGreaterThan(0);
    }
  });
});
