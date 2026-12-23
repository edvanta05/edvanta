/**
 * El héroe de /contigo se escribe en dos sitios: React, al montar la
 * página, y el prerenderizado, que lo deja ya en el HTML para que la
 * foto no espere a que cargue la aplicación. Si los dos no dicen lo
 * mismo, la página salta al montar. Esto los compara.
 *
 * Medición del 23-dic-2026 (celular, red 4G y procesador a un cuarto):
 * el LCP de /contigo pasó de 2.728 ms a 672 ms.
 */
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { Heart, ShieldCheck, Download } from 'lucide-react';
import {
  Antetitulo, Aviso, Boton, Flotante, HeroFoto, Migas,
} from '../components/contigo/PacientesPg';
import { CONTIGO_HEROE } from '../data/edvanta/contigo';
import { heroeDeContigo, precargasDeContigo } from '../../scripts/lib/enlaces-del-inicio.mjs';

const h = CONTIGO_HEROE;
const estatico = heroeDeContigo(h);

const deReact = renderToStaticMarkup(
  <MemoryRouter>
    <>
      <Migas items={h.migas.map(([label, to]) => (to ? { label, to } : { label }))} />
      <HeroFoto
        tono="m"
        foto={h.foto}
        alt={h.alt}
        flotante={<Flotante icono={Download} {...h.flotante} />}
      >
        <Antetitulo icono={Heart}>{h.eyebrow}</Antetitulo>
        <h1 className="h1 md">{h.titulo[0]}<em>{h.titulo[1]}</em></h1>
        <p className="ld">{h.lead}</p>
        <div className="act">
          {h.acciones.map((a) => <Boton key={a.href} href={a.href} tono={a.tono}>{a.texto}</Boton>)}
        </div>
        <Aviso icono={ShieldCheck}>{h.aviso}</Aviso>
      </HeroFoto>
    </>
  </MemoryRouter>,
);

describe('el héroe de /contigo', () => {
  it('la foto es la misma, con el mismo srcset y las mismas medidas', () => {
    const img = /<img[^>]*class="ph"[^>]*>/.exec(deReact)[0];
    for (const trozo of [
      `/img/pacientes/${h.foto}.webp`,
      `/img/pacientes/${h.foto}-1200.webp 1200w`,
      'width="1920"',
      'height="815"',
      'fetchpriority="high"',
    ]) {
      expect(img, `React: ${trozo}`).toContain(trozo);
      expect(estatico, `HTML: ${trozo}`).toContain(trozo);
    }
    expect(estatico).toContain(`<source media="(max-width:900px)" srcset="/img/pacientes/${h.foto}-movil.webp">`);
  });

  it('dice exactamente lo mismo', () => {
    const texto = (html) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const esperado = [h.eyebrow, h.titulo[0].trim(), h.titulo[1], h.lead, h.aviso,
      h.flotante.arriba, h.flotante.texto, ...h.acciones.map((a) => a.texto)];
    for (const frase of esperado) {
      expect(texto(deReact), `React: ${frase}`).toContain(frase);
      expect(texto(estatico), `HTML: ${frase}`).toContain(frase);
    }
  });

  it('lleva las mismas clases, para que nada salte al montar', () => {
    for (const clase of ['ha m', 'pc-migas', 'h1 md', 'ld', 'act', 'bt p', 'bt s', 'pf', 'fl', 'ey']) {
      expect(deReact, `React: ${clase}`).toContain(`class="${clase}"`);
      expect(estatico, `HTML: ${clase}`).toContain(`class="${clase}"`);
    }
  });

  it('el h1 de la página es el del héroe, y es único', () => {
    expect(estatico.match(/<h1\b/g)).toHaveLength(1);
    expect(estatico).toContain(`<h1 class="h1 md">${h.titulo[0]}<em>${h.titulo[1]}</em></h1>`);
  });

  it('marca Pacientes en el menú de públicos', () => {
    expect(estatico).toContain('<a class="cur" aria-current="true" href="/contigo">Pacientes</a>');
    expect(estatico).toContain('<a href="/escuelas">Profesionales</a>');
  });

  it('la foto se anuncia en el encabezado, sin bajar dos veces la misma', () => {
    const pre = precargasDeContigo(h);
    expect(pre.match(/rel="preload"/g)).toHaveLength(2);
    expect(pre).toContain('media="(max-width:900px)"');
    expect(pre).toContain('media="not all and (max-width:900px)"');
    expect(pre.match(/fetchpriority="high"/g)).toHaveLength(2);
  });

  it('el contenido para los buscadores va debajo del héroe', () => {
    const con = heroeDeContigo(h, '<p>Un texto de prueba</p>');
    expect(con).toContain('<p>Un texto de prueba</p>');
    expect(con.indexOf('Un texto de prueba')).toBeGreaterThan(con.indexOf('class="ha m"'));
  });
});
