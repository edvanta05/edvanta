import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { EXAMENES } from '../data/examenes/index.js';
import { preguntasDeHoy } from '../aula/comunidad/Repaso';
import { ConEnlaces, inicialesDe, Pestanas } from '../aula/comunidad/piezas';
import { queSigue } from '../aula/pages/Proyecto';

const p = (cambios) => ({ estado: 'borrador', etapa: 0, puedo: {}, tareas: [], equipo: [{ yo: true, rol: 'autor', acepto: true }], requisitos: [], ...cambios });

describe('sala de proyecto: qué sigue', () => {
  it('primero la revisión que me toca, luego mi tarea, luego el acuerdo y lo que falta', () => {
    const mia = { texto: 'Buscar en PubMed', estado: 0, responsable: { yo: true } };
    expect(queSigue(p({ estado: 'revision_pares', etapa: 1, puedo: { revisar: true }, tareas: [mia] }))[2]).toBe('revision');
    expect(queSigue(p({ tareas: [mia] }))).toEqual(['Tu próxima tarea: Buscar en PubMed.', 'Ver mis tareas', 'tareas']);
    expect(queSigue(p({ tareas: [{ ...mia, estado: 2 }], equipo: [{ yo: true, rol: 'lider', acepto: false }] }))[2]).toBe('equipo');
    expect(queSigue(p({ requisitos: [{ ok: true, ir: 'equipo' }, { ok: false, ir: 'fuentes', texto: '0 de 3 fuentes' }] }))[2]).toBe('fuentes');
    expect(queSigue(p({ estado: 'publicado', etapa: 3 }))[1]).toBe('Ver mi constancia');
  });
});

describe('repaso de un minuto', () => {
  it('trae tres preguntas reales y pone primero las vencidas', () => {
    const vacio = { vencidas: [], vistas: [], respondidasHoy: 0 };
    const hoy = preguntasDeHoy(EXAMENES, vacio, 'calidad');
    expect(hoy).toHaveLength(3);
    const otra = preguntasDeHoy(EXAMENES, vacio, 'farmacia-clinica').find((q) => !hoy.some((h) => h.clave === q.clave));
    expect(preguntasDeHoy(EXAMENES, { ...vacio, vencidas: [otra.clave] }, 'calidad')[0].clave).toBe(otra.clave);
  });
});

describe('piezas', () => {
  it('un texto de otra persona no puede meter HTML ni enlaces peligrosos', () => {
    const html = renderToStaticMarkup(<ConEnlaces texto={'<img src=x onerror=alert(1)> javascript:alert(1) https://www.who.int/es.'} />);
    expect(html).not.toContain('<img');
    expect(html.match(/<a /g)).toHaveLength(1);
    expect(html).toContain('rel="noopener noreferrer nofollow"');
  });
  it('iniciales y pestañas accesibles', () => {
    expect(inicialesDe({ firstName: 'Ana', lastName: 'Zapata' })).toBe('AZ');
    const html = renderToStaticMarkup(<Pestanas etiqueta="Partes" items={[['a', 'Uno'], ['b', 'Dos']]} activa="b" alCambiar={() => {}} />);
    expect(html).toContain('role="tablist"');
    expect(html.match(/aria-selected="true"/g)).toHaveLength(1);
  });
});
