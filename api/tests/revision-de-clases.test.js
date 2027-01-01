import { describe, expect, it } from 'vitest';
import { datosDeClase, htmlDeRevision } from '../lib/clase-publica.js';
import { REESCRITOS_SIN_REVISAR, REVISION_DE_CLASES, fechaDeLaClase, fechaDelTexto, revisionDeClase, revisionDeCurso } from '../lib/revision-de-clases.js';

// Una clase no puede decir «Verificada por Karla» si su texto se escribió
// después de que Karla la revisó.
describe('quién verificó cada curso', () => {
  // Cardiovascular salió de este ejemplo el 26-dic-2026: su unidad 4 se reescribió.
  it('los cursos sin cambios después de la revisión conservan la etiqueta', () => {
    expect(revisionDeCurso('curso-de-farmacologia-respiratoria')).toEqual(REVISION_DE_CLASES);
    expect(htmlDeRevision(revisionDeCurso('curso-de-farmacologia-respiratoria'))).toContain('Verificada por');
    expect(fechaDelTexto('curso-de-farmacologia-respiratoria')).toBe(REVISION_DE_CLASES.fecha);
  });

  it('los cursos reescritos después no dicen que Karla los revisó', () => {
    for (const [slug, fecha] of REESCRITOS_SIN_REVISAR) {
      expect(fecha > REVISION_DE_CLASES.fecha, slug).toBe(true);
      expect(revisionDeCurso(slug), slug).toBeNull();
      expect(htmlDeRevision(revisionDeCurso(slug)), slug).toBe('');
      expect(fechaDelTexto(slug), slug).toBe(fecha);
    }
  });

  it('las 19 clases de SNC leídas aparte llevan los dos nombres; las demás del curso no cambian', async () => {
    const curso = 'curso-de-farmacologia-del-sistema-nervioso-central';
    let total = 0;
    for (const n of [1, 2, 3]) {
      const { CLASES } = await import(`../../contenido/experiencias/sistema-nervioso-central-texto-${n}/index.mjs`);
      for (const { titulo } of CLASES) {
        total += 1;
        expect(revisionDeClase(curso, titulo).fecha, titulo).toBe('2026-12-31');
        expect(htmlDeRevision(revisionDeClase(curso, titulo))).toContain('Juan Guillermo Jaramillo');
        expect(fechaDeLaClase(curso, titulo)).toBe('2026-12-31');
      }
    }
    expect(total).toBe(19);
    expect(revisionDeClase(curso, 'Otra clase')).toEqual(revisionDeCurso(curso));
    expect(htmlDeRevision(revisionDeClase(curso, 'Otra clase'))).not.toContain('Jaramillo');
  });

  it('los datos estructurados tampoco lo dicen y llevan la fecha del texto', () => {
    const slug = 'curso-de-gestion-de-desviaciones-y-capa';
    const datos = {
      clase: { titulo: 'Los 5 porqués', slug: 'los-5-porques', unidad: 'Unidad 3', unidadNumero: 3, videos: [], experiencia: { referencias: [], objetivos: [], conceptos: [], resumen: [], secciones: [], comprueba: [] } },
      curso: { nombre: 'Curso X', slug, titulo: 'Curso X' },
      numero: 1, total: 1, indice: [], lecturas: { vademecum: [], articulos: [] },
      revision: revisionDeCurso(slug), modificada: fechaDelTexto(slug),
    };
    const [pagina] = datosDeClase(datos, { canonical: `https://edvanta.co/${slug}/clase/los-5-porques`, cursoUrl: `https://edvanta.co/${slug}`, inicio: 'https://edvanta.co' });
    expect(pagina.reviewedBy).toBeUndefined();
    expect(pagina.lastReviewed).toBeUndefined();
    expect(pagina.dateModified).toBe('2026-12-02');
    expect(pagina.description).not.toMatch(/verificada/i);
    expect(pagina.description.length).toBeLessThanOrEqual(155);
  });
});
