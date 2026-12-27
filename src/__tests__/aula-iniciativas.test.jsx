/** Administración de Edvanta en territorio: la hora de Colombia y el formulario. */
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { aIso, aLocal, Formulario, VACIA } from '../aula/pages/admin/Iniciativas';

const LINEAS = [
  { clave: 'salidas-de-campo', nombre: 'Salidas de campo de atención farmacéutica', cuidado: 'Cada salida tiene un químico farmacéutico responsable.' },
  { clave: 'encuentros', nombre: 'Encuentros de la comunidad', cuidado: 'Sin costo.' },
];

describe('iniciativas: fecha y hora', () => {
  it('la hora se escribe y se lee en hora de Colombia, sin importar la del equipo', () => {
    expect(aIso('2027-02-06T09:00')).toBe('2027-02-06T09:00:00-05:00');
    expect(new Date(aIso('2027-02-06T09:00')).toISOString()).toBe('2027-02-06T14:00:00.000Z');
    expect(aLocal('2027-02-06T14:00:00.000Z')).toBe('2027-02-06T09:00');
    expect(aLocal(aIso('2027-12-31T23:30'))).toBe('2027-12-31T23:30');
    expect(aIso('')).toBeNull();
    expect(aLocal(null)).toBe('');
  });
});

describe('iniciativas: formulario', () => {
  it('pide lo necesario para convocar y recuerda no escribir datos de pacientes', () => {
    const html = renderToStaticMarkup(<Formulario inicial={VACIA} lineas={LINEAS} ocupado={false} alGuardar={() => {}} />);
    for (const t of ['Químico farmacéutico responsable', 'Cupos', 'Municipio', 'Fecha y hora de inicio (hora de Colombia)', 'Sin nombres, documentos ni teléfonos de pacientes']) {
      expect(html).toContain(t);
    }
    expect(html).toContain('Cada salida tiene un químico farmacéutico responsable.');
    const virtual = renderToStaticMarkup(<Formulario inicial={{ ...VACIA, modalidad: 'virtual' }} lineas={LINEAS} ocupado={false} alGuardar={() => {}} />);
    expect(virtual).not.toContain('Municipio');
  });
});
