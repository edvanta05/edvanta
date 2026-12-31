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

describe('iniciativas: proyectos del portafolio', () => {
  it('muestra los seis proyectos, con su fase calculada y el botón de la jornada piloto', async () => {
    const { default: ProyectosTerritorio } = await import('../aula/pages/admin/ProyectosTerritorio');
    const sin = renderToStaticMarkup(<ProyectosTerritorio iniciativas={[]} ocupado={false} alCrearPiloto={() => {}} />);
    for (const t of ['EET-01', 'EET-06', 'Farmacia sin estigma', 'Bolsa de medicamentos', 'Gobierno del portafolio']) expect(sin).toContain(t);
    expect(sin.match(/Crear la jornada piloto/g)).toHaveLength(6);
    expect(sin.match(/acta por aprobar/g).length).toBeGreaterThanOrEqual(6);
    const con = renderToStaticMarkup(<ProyectosTerritorio iniciativas={[{ id: 1, linea: 'reduccion-de-danos', estado: 'preparacion' }]} ocupado={false} alCrearPiloto={() => {}} />);
    expect(con.match(/Crear la jornada piloto/g)).toHaveLength(5);
    expect(con).toContain('Planeación');
  });

  it('el documento de un proyecto trae sus citas enlazadas y la lista de referencias', async () => {
    const { Documento } = await import('../aula/pages/admin/ProyectosTerritorio');
    const { documento, PROYECTOS } = await import('../../api/lib/aula/territorio/index.js');
    const html = renderToStaticMarkup(<Documento doc={documento(PROYECTOS.find((p) => p.codigo === 'EET-06'))} />);
    for (const t of ['1. Acta del proyecto', '2. Plan de gestión', '4. Estrategia de marketing', 'Referencias', 'Resolución 2100 de 2025']) expect(html).toContain(t);
    expect(html).toContain('href="#eet-06-ref-1"');
    expect(html).toContain('id="eet-06-ref-1"');
  });
});
