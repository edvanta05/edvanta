/**
 * Los siete cursos cortos de producto para visitadores, del contenido al aula: cada clase pasa el
 * control de fuentes y de normas, y el formato que se dibuja no se rompe
 * (scripts/lib/cursos-de-producto.mjs).
 */
import { describe, expect, it } from 'vitest';
import { VISITADORES, claves, cursoDeVisita, textos } from '../../scripts/lib/cursos-de-producto.mjs';

describe.each(VISITADORES)('curso para visitadores de %s', (id) => {
  it('trae todas sus clases, sin fallas del control', async () => {
    const { clases, fallas } = await cursoDeVisita(id);
    expect(fallas).toEqual([]);
    expect(clases.map((c) => c.n)).toEqual(Array.from({ length: 12 }, (_, i) => i + 1));
    for (const { datos } of clases) {
      // No queda ninguna clave de fuente sin numerar.
      expect(textos(datos).flatMap(claves)).toEqual([]);
      expect(datos.referencias.length).toBeGreaterThan(0);
      // Una pausa tiene una sola respuesta correcta.
      for (const p of datos.pausas) expect(p.opciones.filter((o) => o.correcta)).toHaveLength(1);
    }
  });

  it('solo la primera clase da la bienvenida al curso', async () => {
    const { clases } = await cursoDeVisita(id);
    clases.forEach(({ datos }, i) => {
      expect(Boolean(datos.bienvenida)).toBe(i === 0);
    });
  });
});
