/**
 * Las aulas de herramientas de Edvanta Contigo.
 *
 * Cada ruta de condición tiene la suya, con sus herramientas agrupadas
 * por el enfoque biopsicosocial. Lo que estas pruebas cuidan: que
 * ninguna herramienta prometa lo que la ley y la seguridad clínica no
 * permiten, que lo que se enlaza exista de verdad y que a una
 * institución nunca se le ofrezca un dato de una persona.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  AVISO_DE_URGENCIA, DIMENSIONES, EVIDENCIA, INDICADORES, LIMITES, LO_QUE_NO_PROMETEMOS,
  MINIMO_PARA_MOSTRAR, ORDEN_DIMENSIONES, esHerramientaValida,
} from '../data/contigo/aulas-de-herramientas';
import { AULAS_ABIERTAS, AULAS_DE_CUIDADO, aulaPorSlug } from '../data/contigo/rutas';

const APP = readFileSync('src/App.jsx', 'utf8');

describe('aulas de herramientas por ruta', () => {
  it('las tres dimensiones del enfoque están completas', () => {
    expect(ORDEN_DIMENSIONES).toEqual(['bio', 'psico', 'social']);
    for (const d of Object.values(DIMENSIONES)) {
      expect(d.nombre && d.texto && d.icono && d.tono).toBeTruthy();
    }
  });

  it('las rutas abiertas tienen herramientas en las tres dimensiones', () => {
    expect(AULAS_ABIERTAS.map((a) => a.slug)).toEqual(['tiroides', 'diabetes']);
    for (const aula of AULAS_ABIERTAS) {
      for (const dim of ORDEN_DIMENSIONES) {
        expect(aula.herramientas.filter((h) => h.dimension === dim).length, `${aula.slug}/${dim}`).toBeGreaterThanOrEqual(4);
      }
      expect(aula.alarmas.length, aula.slug).toBeGreaterThanOrEqual(5);
    }
  });

  it('diabetes dice lo que ninguna herramienta suya puede hacer', () => {
    const diabetes = aulaPorSlug('diabetes');
    const propios = diabetes.limites.join(' ');
    expect(propios).toMatch(/dosis de insulina calculada/i);
    expect(propios).toMatch(/no interpretamos una glucometría/i);
    expect(propios).toMatch(/no te damos una dieta/i);
    // Y sus indicadores traen denominador, no un número suelto.
    expect(diabetes.indicadores.length).toBe(2);
    for (const i of diabetes.indicadores) expect(i.texto).toMatch(/de las personas/i);
  });

  it('la herramienta de preparar la consulta sirve en cualquier ruta abierta', () => {
    for (const aula of AULAS_ABIERTAS) {
      const consulta = aula.herramientas.find((h) => h.id === 'consulta');
      expect(consulta.to, aula.slug).toBe(`/mi-cuidado/ruta/${aula.slug}/consulta`);
      expect(consulta.estado).toBe('disponible');
    }
  });

  it('toda herramienta dice para qué sirve, cómo se usa y qué señal deja', () => {
    for (const aula of AULAS_DE_CUIDADO) {
      for (const h of aula.herramientas) {
        expect(esHerramientaValida(h), `${aula.slug}/${h.id}`).toBe(true);
        // Lo que se puede usar tiene que abrir en alguna parte; lo que
        // está a medias dice qué le falta.
        if (h.estado !== 'en-preparacion') expect(h.to, `${aula.slug}/${h.id}`).toMatch(/^\//);
        if (h.estado === 'parcial') expect(h.falta, `${aula.slug}/${h.id}`).toBeTruthy();
      }
    }
  });

  it('lo que se enlaza existe: todas abren en el espacio privado del paciente', () => {
    const abiertas = AULAS_DE_CUIDADO.flatMap((a) => a.herramientas).filter((h) => h.to);
    expect(abiertas.length).toBeGreaterThan(5);
    for (const h of abiertas) {
      expect(h.to, h.id).toMatch(/^\/(fst-app|mi-espacio|mi-cuidado)\//);
      // La sección existe de verdad, no es un enlace inventado.
      if (h.to.startsWith('/fst-app/')) {
        const seccion = h.to.replace('/fst-app/', '');
        expect(readFileSync('src/pages/FstAppPortal.jsx', 'utf8')).toContain(`/fst-app/${seccion}`);
      } else {
        expect(APP).toMatch(/path="\/mi-cuidado\/ruta\/:ruta\/consulta"/);
      }
    }
  });

  it('ninguna herramienta promete diagnosticar ni cambiar un tratamiento', () => {
    const prohibido = /\b(diagnostic|te recomendamos la dosis|ajusta tu dosis|sube la dosis|baja la dosis|interpretamos tu|reemplaza a tu)/i;
    for (const aula of AULAS_DE_CUIDADO) {
      for (const h of aula.herramientas) {
        const texto = `${h.titulo} ${h.paraQue} ${h.comoSeUsa}`;
        expect(prohibido.test(texto), `${h.id}: ${texto}`).toBe(false);
      }
    }
    expect(LIMITES.length).toBeGreaterThanOrEqual(5);
    expect(LIMITES.join(' ')).toMatch(/nunca vas a encontrar una dosis sugerida/i);
    // Y no se le habla al paciente como a un incumplido.
    expect(LIMITES.join(' ')).toMatch(/no hay pacientes cumplidos ni incumplidos/i);
  });

  it('las señales de alarma traen su fuente y no se inventan', () => {
    const tiroides = aulaPorSlug('tiroides');
    expect(tiroides.alarmas.length).toBeGreaterThanOrEqual(5);
    for (const a of tiroides.alarmas) {
      expect(a.texto.length).toBeGreaterThan(30);
      expect(a.fuente).toBeTruthy();
      expect(a.url).toMatch(/^https:\/\/(medlineplus\.gov|cima\.aemps\.es)/);
    }
    expect(AVISO_DE_URGENCIA).toMatch(/urgencia/i);
  });

  it('la evidencia existe, está fechada y no promete lo que no se ha medido', () => {
    expect(EVIDENCIA.length).toBeGreaterThanOrEqual(4);
    for (const e of EVIDENCIA) {
      expect(e.cita).toMatch(/20(2[1-9]|[3-9]\d);/);
      expect(e.url).toMatch(/^https:\/\/doi\.org\//);
      expect(e.dice.length).toBeGreaterThan(30);
    }
    expect(LO_QUE_NO_PROMETEMOS.join(' ')).toMatch(/porcentaje de mejora/i);
  });

  it('a una institución se le dan cifras del grupo, nunca de una persona', () => {
    expect(MINIMO_PARA_MOSTRAR).toBeGreaterThanOrEqual(5);
    expect(INDICADORES.length).toBeGreaterThanOrEqual(5);
    for (const i of INDICADORES) {
      expect(i.titulo && i.texto && i.para).toBeTruthy();
      // Nada que identifique: ni nombres, ni documentos, ni diagnósticos.
      expect(/nombre|cédula|documento|diagnóstico de cada/i.test(`${i.titulo} ${i.texto}`)).toBe(false);
    }
  });

  it('cada aula tiene su dirección y no se indexa', () => {
    expect(APP).toMatch(/path="\/mi-cuidado\/ruta\/:ruta"/);
    const pagina = readFileSync('src/pages/contigo/AulaDeHerramientas.jsx', 'utf8');
    expect(pagina).toMatch(/robots: 'noindex,nofollow'/);
  });
});
