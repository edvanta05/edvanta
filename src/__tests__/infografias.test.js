import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { cargarProductos, revisar } from '../../scripts/infografias/lib/revisar.mjs';
import { ACENTO_EDVANTA, AVISOS, FORMATOS, PRODUCTOS, TEMAS, TOKENS } from '../../contenido/infografias/marca.mjs';

const RAIZ = path.resolve(__dirname, '../..');
const productos = await cargarProductos();

describe('infografías', () => {
  it('hay al menos un producto con piezas', () => {
    expect(productos.length).toBeGreaterThan(0);
    expect(productos.every((p) => p.piezas.length > 0)).toBe(true);
  });

  it('los datos de cada producto pasan el control', () => {
    expect(productos.flatMap(revisar)).toEqual([]);
  });

  it('cada pieza está rendida en todos sus formatos', () => {
    const faltan = [];
    for (const datos of productos) {
      for (const pieza of datos.piezas) {
        for (const formato of pieza.formatos) {
          const base = datos.privado ? 'salida/infografias' : 'public/img/infografias';
          const archivo = `${base}/${datos.producto}/${pieza.slug}-${formato}.webp`;
          if (!existsSync(path.join(RAIZ, archivo))) faltan.push(archivo);
        }
      }
    }
    expect(faltan).toEqual([]);
  });

  it('las piezas de pacientes llevan el aviso de que no reemplazan la consulta', () => {
    const piezas = productos.flatMap((p) => p.piezas).filter((p) => p.publico === 'pacientes');
    expect(piezas.length).toBeGreaterThan(0);
    expect(piezas.every((p) => (p.aviso || AVISOS.pacientes).includes('No reemplaza la consulta médica'))).toBe(true);
  });

  it('ningún producto usa una paleta de laboratorio en canal abierto', () => {
    for (const [slug, producto] of Object.entries(PRODUCTOS)) {
      if (!producto.acento) continue;
      const datos = productos.find((p) => p.producto === slug);
      expect(datos?.piezas.every((p) => p.canal === 'restringido')).toBe(true);
      expect(producto.acento.origen).toBeTruthy();
    }
  });

  it('la paleta es la del rediseño vigente', () => {
    expect(TOKENS.navy).toBe('#152D60');
    expect(ACENTO_EDVANTA.fuerte).toBe('#1F666C');
    expect(Object.keys(FORMATOS)).toEqual(['web', 'cuadrado', 'vertical', 'a4']);
  });

  it('cada pieza usa un tema de lámina del sistema', () => {
    const piezas = productos.flatMap((p) => p.piezas);
    expect(piezas.every((p) => Object.keys(TEMAS).includes(p.tema))).toBe(true);
  });
});
