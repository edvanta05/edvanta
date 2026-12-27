import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { EXAMENES } from '../data/examenes/index.js';
import { preguntasDeHoy } from '../aula/comunidad/Repaso';
import { ConEnlaces, inicialesDe, Pestanas } from '../aula/comunidad/piezas';
import { queSigue } from '../aula/pages/Proyecto';
import { compacto, FONDOS, REACCIONES, textoDelMotivo } from '../aula/comunidad/red';
import { prepararFoto } from '../aula/comunidad/Compositor';
import { cambioPct, ORIGEN_PERFIL, PERIODOS, porSemana, textoDeRacha } from '../aula/pages/Estadisticas';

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

describe('red del muro', () => {
  const pub = (cambios) => ({ autor: { nombre: 'Cata R.' }, area: 'calidad', areaNombre: 'Calidad', ...cambios });
  it('dice por qué aparece cada publicación, y calla si no hay motivo', () => {
    expect(textoDelMotivo(pub({ motivo: 'sigues' }))).toBe('Sigues a Cata R.');
    expect(textoDelMotivo(pub({ motivo: 'pregunta' }))).toBe('Pregunta sin respuesta en Calidad');
    expect(textoDelMotivo(pub({ motivo: 'pregunta', area: 'general', areaNombre: 'General' }))).toBe('Pregunta sin respuesta');
    expect(textoDelMotivo(pub({ motivo: 'interes' }))).toBe('Por tu interés en Calidad');
    expect(textoDelMotivo(pub({ motivo: null }))).toBeNull();
  });
  it('las reacciones y los fondos son los mismos que acepta el servidor', () => {
    expect(REACCIONES.map((r) => r.clave)).toEqual(['sirve', 'celebro', 'apoyo', 'interesante', 'aprendi']);
    expect(FONDOS.map((f) => f.clave)).toEqual(['menta', 'lavanda', 'noche', 'arena', 'coral']);
    // El color de la marca no se usa como texto: cada reacción trae su tinta.
    expect(REACCIONES.every((r) => /^#[0-9a-f]{6}$/i.test(r.tinta) && r.tinta !== r.color)).toBe(true);
  });
  it('las cifras grandes se abrevian y las pequeñas no', () => {
    expect(compacto(950)).toBe('950');
    expect(compacto(null)).toBe('0');
    expect(compacto(12500)).toMatch(/^12,5\s?(mil|k)$/);
  });
  it('sin lienzo disponible la foto sube tal cual', async () => {
    const f = { name: 'a.jpg', type: 'image/jpeg', size: 10 };
    expect(await prepararFoto(f)).toBe(f);
  });
});

describe('estadísticas de quien publica', () => {
  it('los periodos y los orígenes son los mismos que acepta el servidor', () => {
    expect(PERIODOS.map(([k]) => Number(k))).toEqual([7, 14, 28, 90, 365]);
    expect(Object.keys(ORIGEN_PERFIL).sort()).toEqual(['colegas', 'enlace', 'muro', 'publicacion', 'sala', 'seguidores', 'sugerencias']);
  });
  it('un año se resume por semanas que empiezan el lunes', () => {
    const serie = ['2027-03-06', '2027-03-07', '2027-03-08', '2027-03-09', '2027-03-14', '2027-03-15']
      .map((dia, i) => ({ dia, impresiones: i + 1, otra: 1 }));
    expect(porSemana(serie, ['impresiones'])).toEqual([
      { dia: '2027-03-01', semana: true, impresiones: 3 },
      { dia: '2027-03-08', semana: true, impresiones: 3 + 4 + 5 },
      { dia: '2027-03-15', semana: true, impresiones: 6 },
    ]);
  });
  it('el cambio frente al periodo anterior no inventa porcentajes sin base', () => {
    expect(cambioPct(15, 10)).toBe(50);
    expect(cambioPct(5, 10)).toBe(-50);
    expect(cambioPct(4, 0)).toBeNull();
    expect(cambioPct(4, undefined)).toBeNull();
  });
  it('una semana sola todavía no es racha', () => {
    expect(textoDeRacha({ semanas: 1, estaSemana: true })).toMatch(/empiezas una racha/);
    expect(textoDeRacha({ semanas: 3, estaSemana: true })).toBe('Llevas 3 semanas seguidas publicando.');
    expect(textoDeRacha({ semanas: 1, estaSemana: false })).toBe('Tu racha de 1 semana sigue si publicas esta semana.');
  });
});
