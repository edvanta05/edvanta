import { describe, expect, it } from 'vitest';
import {
  MAXIMOS as MAXIMOS_SERVIDOR,
  NIVELES_IDIOMA as NIVELES_SERVIDOR,
  TIPOS_EXPERIENCIA as TIPOS_SERVIDOR,
} from '../../api/lib/aula/perfil.js';
import {
  MAXIMOS, NIVELES_IDIOMA, TIPOS_EXPERIENCIA,
  duracion, mesCorto, mesDeHoy, mesesEntre, nivelDelPerfil, pasosDelPerfil, rangoDeEducacion, rangoDeExperiencia,
} from '../aula/perfil/datos.js';
import { escalaBase, limitar } from '../aula/perfil/Recortar.jsx';
import { aLaVista } from '../aula/comunidad/red.jsx';

describe('perfil profesional: opciones iguales a las del servidor', () => {
  it('usa los mismos tipos de empleo, niveles de idioma y máximos que acepta la API', () => {
    expect(TIPOS_EXPERIENCIA).toEqual(TIPOS_SERVIDOR);
    expect(NIVELES_IDIOMA).toEqual(NIVELES_SERVIDOR);
    expect(MAXIMOS).toEqual(MAXIMOS_SERVIDOR);
  });
});

describe('perfil profesional: fechas', () => {
  it('escribe el mes corto en español', () => {
    expect(mesCorto('2024-01')).toBe('ene. 2024');
    expect(mesCorto('2023-09')).toBe('sept. 2023');
    expect(mesCorto('')).toBe('');
  });

  it('cuenta los meses incluyendo el primero y el último', () => {
    expect(mesesEntre('2024-01', '2024-03')).toBe(3);
    expect(mesesEntre('2024-05', '2024-05')).toBe(1);
    expect(mesesEntre('2023-11', '2025-03')).toBe(17);
  });

  it('dice la duración en años y meses', () => {
    expect(duracion(1)).toBe('1 mes');
    expect(duracion(11)).toBe('11 meses');
    expect(duracion(12)).toBe('1 año');
    expect(duracion(17)).toBe('1 año 5 meses');
    expect(duracion(25)).toBe('2 años 1 mes');
  });

  it('arma el rango de un cargo actual y de uno terminado', () => {
    expect(rangoDeExperiencia({ desde: '2024-02' }, '2026-12')).toBe('feb. 2024 - actualidad · 2 años 11 meses');
    expect(rangoDeExperiencia({ desde: '2021-06', hasta: '2023-12' }, '2026-12')).toBe('jun. 2021 - dic. 2023 · 2 años 7 meses');
  });

  it('marca como previsto un estudio que termina después de este año', () => {
    expect(rangoDeEducacion({ desde: 2025, hasta: 2027 }, 2026)).toBe('2025 - 2027 (previsto)');
    expect(rangoDeEducacion({ desde: 2015, hasta: 2020 }, 2026)).toBe('2015 - 2020');
    expect(rangoDeEducacion({ hasta: 2019 }, 2026)).toBe('2019');
  });

  it('toma el mes de hoy en hora de Colombia', () => {
    // 1 de enero a las 3 a. m. en UTC todavía es 31 de diciembre en Bogotá.
    expect(mesDeHoy(new Date('2027-01-01T03:00:00Z'))).toBe('2026-12');
  });
});

describe('perfil profesional: nivel del perfil', () => {
  const vacio = { perfil: { visible: false }, experiencia: [], educacion: [], aptitudes: [] };
  const completo = {
    perfil: { visible: true, fotoId: 1, portadaId: 2, titular: 'QF', sobreMi: 'Hola', ciudad: 'Cali' },
    experiencia: [{}], educacion: [{}], aptitudes: [{}, {}, {}],
  };

  it('empieza en principiante y propone la foto primero', () => {
    const n = nivelDelPerfil(pasosDelPerfil(vacio));
    expect(n.nombre).toBe('Principiante');
    expect(n.hechos).toBe(0);
    expect(n.siguiente.clave).toBe('foto');
  });

  it('pide tres aptitudes, no una', () => {
    const pasos = pasosDelPerfil({ ...completo, aptitudes: [{}, {}] });
    const n = nivelDelPerfil(pasos);
    expect(n.nombre).toBe('Avanzado');
    expect(n.siguiente.clave).toBe('aptitudes');
  });

  it('llega a experto con todo hecho', () => {
    const n = nivelDelPerfil(pasosDelPerfil(completo));
    expect(n).toMatchObject({ nombre: 'Experto', pct: 100, siguiente: null });
  });
});

describe('perfil profesional: recorte de fotos', () => {
  it('escala la imagen para cubrir el marco sin dejar bordes', () => {
    expect(escalaBase({ ancho: 2000, alto: 1000 }, { ancho: 400, alto: 400 })).toBe(0.4);
    expect(escalaBase({ ancho: 800, alto: 1600 }, { ancho: 792, alto: 198 })).toBeCloseTo(0.99);
  });

  it('no deja mover la imagen más allá del borde del marco', () => {
    expect(limitar(500, 800, 400)).toBe(200);
    expect(limitar(-500, 800, 400)).toBe(-200);
    expect(limitar(50, 800, 400)).toBe(50);
    expect(limitar(30, 400, 400)).toBe(0);
  });
});

describe('muro: qué cuenta como visto', () => {
  const e = (ratio, visible, alto) => ({ isIntersecting: ratio > 0, intersectionRatio: ratio, intersectionRect: { height: visible }, boundingClientRect: { height: alto } });

  it('cuenta la mitad de una publicación corta', () => {
    expect(aLaVista(e(0.5, 200, 400), 800)).toBe(true);
    expect(aLaVista(e(0.3, 120, 400), 800)).toBe(false);
    expect(aLaVista(e(0, 0, 400), 800)).toBe(false);
  });

  it('cuenta una publicación más alta que la pantalla cuando ocupa media pantalla', () => {
    // 2000 px de alto en una pantalla de 800: nunca llega al 50 %.
    expect(aLaVista(e(0.25, 500, 2000), 800)).toBe(true);
    expect(aLaVista(e(0.1, 200, 2000), 800)).toBe(false);
  });
});
