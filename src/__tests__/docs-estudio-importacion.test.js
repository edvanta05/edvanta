/**
 * Importación masiva por CSV (CONTRATO.md, punto 4.7): lo que el navegador
 * hace antes de mandar nada al servidor. Leer las columnas, normalizar
 * cada fila, agrupar cursos, unidades y clases en el orden del archivo y
 * partir en tandas de hasta 50 cursos.
 */
import { describe, expect, it } from 'vitest';
import Papa from 'papaparse';
import {
  COLUMNAS, CURSOS_POR_PARTE, agruparCursos, claveDeTitulo, huella, leerFecha, leerFilasDeCursos,
  leerFilasDeEquipo, partirEnPartes, plantillaDeCursos, plantillaDeEquipo, totalesDe,
} from '../docs/lib/importacion';

const leer = (csv) => {
  const r = Papa.parse(csv.replace(/^\uFEFF/, ''), { header: true, skipEmptyLines: false });
  const leido = leerFilasDeCursos(r.data, r.meta.fields);
  return { ...leido, cursos: agruparCursos(leido.filas, leido.errores, leido.avisos) };
};

describe('docs · CSV de cursos', () => {
  it('la plantilla trae exactamente las columnas del contrato, en orden', () => {
    expect(COLUMNAS).toEqual(['curso', 'escuela', 'nivel', 'descripcion_corta', 'unidad', 'clase', 'subtitulo', 'minutos', 'redactor', 'revisor', 'fecha_limite', 'prioridad']);
    const csv = plantillaDeCursos();
    expect(csv.startsWith('\uFEFF')).toBe(true); // Excel la abre con tildes
    expect(csv.replace(/^\uFEFF/, '').split(/\r?\n/)[0]).toBe(COLUMNAS.join(','));
  });

  it('la plantilla se lee sin errores y forma sus cursos', () => {
    const { errores, cursos, columnas } = leer(plantillaDeCursos());
    expect(columnas.faltantes).toEqual([]);
    expect(errores).toEqual([]);
    expect(cursos.map((c) => c.curso)).toEqual([
      'Curso de ejemplo: almacenamiento de medicamentos',
      'Curso de ejemplo: comunicación con el paciente',
    ]);
    const [primero] = cursos;
    expect(primero.unidades.map((u) => u.title)).toEqual(['Unidad 1. Recepción técnica', 'Unidad 2. Condiciones de almacenamiento']);
    expect(primero.unidades[0].clases.map((c) => c.title)).toEqual(['Qué se revisa al recibir un pedido', 'Registro de la recepción']);
    expect(primero.clases).toBe(3);
    expect(primero.nivel).toBe('basico');
    expect(primero.prioridad).toBe('alta');
    expect(primero.fecha_limite).toBe('2027-03-15');
    expect(primero.redactores).toEqual(['redactora@ejemplo.com']);
    expect(primero.revisores).toEqual(['revisora@ejemplo.com']);
  });

  it('normaliza nivel, prioridad, fecha, correos y minutos; guarda la línea de cada fila', () => {
    const csv = [
      'Curso;Escuela;Nivel;Descripción corta;Unidad;Clase;Subtítulo;Minutos;Redactor;Revisor;Fecha límite;Prioridad',
      'Farmacovigilancia;Farmacología;Básico;;U1;Qué es;;30;ANA@Ejemplo.com;;15/03/2027;ALTA',
    ].join('\n');
    const { filas, errores, columnas } = leer(csv);
    expect(columnas.faltantes).toEqual([]);
    expect(errores).toEqual([]);
    expect(filas[0]).toMatchObject({
      fila: 2, curso: 'Farmacovigilancia', nivel: 'basico', prioridad: 'alta', fecha_limite: '2027-03-15', redactor: 'ana@ejemplo.com', minutos: 30,
    });
  });

  it('señala cada error con su fila y su columna', () => {
    const csv = [
      COLUMNAS.join(','),
      'A,,experto,,U1,C1,,abc,no-es-correo,,2027-02-30,urgente',
      ',,,,U1,C2,,,,,,',
      'B,,,,,C3,,,,,,',
    ].join('\n');
    const { errores, cursos } = leer(csv);
    const de = (fila) => errores.filter((e) => e.fila === fila).map((e) => e.campo).sort();
    expect(de(2)).toEqual(['fecha_limite', 'minutos', 'nivel', 'prioridad', 'redactor']);
    expect(de(3)).toEqual(['curso']);
    expect(de(4)).toEqual(['unidad']);
    expect(cursos.find((c) => c.curso === 'A').errores.length).toBeGreaterThan(0);
  });

  it('avisa si faltan columnas obligatorias o hay columnas que no reconoce', () => {
    const { columnas } = leer('curso,clase,color\nA,C1,azul');
    expect(columnas.faltantes).toEqual(['unidad']);
    expect(columnas.desconocidas).toEqual(['color']);
  });

  it('salta las líneas vacías y avisa los datos del curso que se contradicen', () => {
    const csv = [
      COLUMNAS.join(','),
      'Curso X,Escuela 1,basico,,U1,C1,,,,,,',
      ',,,,,,,,,,,',
      'curso x,Escuela 2,,,U1,C2,,,,,,',
    ].join('\n');
    const { filas, avisos, cursos } = leer(csv);
    expect(filas).toHaveLength(2);
    expect(cursos).toHaveLength(1); // el mismo título, sin importar mayúsculas
    expect(cursos[0].escuela).toBe('Escuela 1');
    expect(avisos.some((a) => a.fila === 4 && a.campo === 'escuela')).toBe(true);
  });

  it('acepta fechas reales y rechaza las imposibles', () => {
    expect(leerFecha('2027-01-31')).toBe('2027-01-31');
    expect(leerFecha('31/01/2027')).toBe('2027-01-31');
    expect(leerFecha('2027-02-29')).toBeNull();
    expect(leerFecha('ayer')).toBeNull();
  });

  it('parte mil cursos en tandas de 50 sin repartir un curso entre dos', () => {
    const filas = [COLUMNAS.join(',')];
    for (let i = 1; i <= 1000; i += 1) {
      filas.push(`Curso ${i},,,,Unidad 1,Clase 1,,,,,,`);
      filas.push(`Curso ${i},,,,Unidad 1,Clase 2,,,,,,`);
    }
    const { cursos, errores } = leer(filas.join('\n'));
    expect(errores).toEqual([]);
    expect(cursos).toHaveLength(1000);
    const partes = partirEnPartes(cursos);
    expect(CURSOS_POR_PARTE).toBe(50);
    expect(partes).toHaveLength(20);
    expect(partes[0].cursos).toHaveLength(50);
    expect(partes[0].filas).toHaveLength(100);
    expect(partes[19].cursos[49]).toBe('Curso 1000');
    expect(totalesDe(cursos)).toEqual({ cursos: 1000, unidades: 1000, clases: 2000, conErrores: 0 });
  });

  it('reconoce el mismo archivo para reanudar', () => {
    const a = plantillaDeCursos();
    expect(huella(a)).toBe(huella(`${a}`));
    expect(huella(a)).not.toBe(huella(`${a} `));
    expect(claveDeTitulo('  Curso   de Farmacología ')).toBe(claveDeTitulo('curso de farmacologia'));
  });
});

describe('docs · CSV del equipo', () => {
  it('lee la plantilla y separa nombre y apellido', () => {
    const r = Papa.parse(plantillaDeEquipo().replace(/^\uFEFF/, ''), { header: true, skipEmptyLines: false });
    const { filas, errores, faltantes } = leerFilasDeEquipo(r.data, r.meta.fields);
    expect(faltantes).toEqual([]);
    expect(errores).toEqual([]);
    expect(filas.map(({ firstName, lastName, email }) => ({ firstName, lastName, email }))).toEqual([
      { firstName: 'Ana', lastName: 'Ruiz', email: 'ana.ruiz@ejemplo.com' },
      { firstName: 'Juan Pablo', lastName: 'Gómez', email: 'juan.gomez@ejemplo.com' },
    ]);
  });

  it('marca correos inválidos y repetidos', () => {
    const r = Papa.parse('nombre,correo\nAna,ana@x.co\nAna B,ANA@x.co\nLuis,luis', { header: true });
    const { errores } = leerFilasDeEquipo(r.data, r.meta.fields);
    expect(errores.map((e) => e.fila).sort()).toEqual([3, 4]);
  });
});
