/**
 * Los tres públicos de Edvanta y su camino: dónde entran, dónde se
 * registran y a qué panel llegan.
 *
 * Lo que cuidan estas pruebas: que un paciente no termine creando un
 * «perfil profesional», que el equipo de una institución llegue a su
 * campus y no al aula abierta, y que el botón grande de la barra lleve
 * siempre al espacio del público que está mirando.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { PUBLICOS, datosDelPublico, panelDe, publicoDe } from '../config/publicos';

describe('los tres públicos y sus paneles', () => {
  it('cada público tiene su entrada, su panel y su registro', () => {
    expect(Object.keys(PUBLICOS)).toEqual(['profesionales', 'pacientes', 'instituciones']);
    expect(PUBLICOS.profesionales.panel).toBe('/aula');
    expect(PUBLICOS.pacientes.panel).toBe('/mi-cuidado');
    expect(PUBLICOS.pacientes.panelConSesion).toBe('/mi-espacio');
    expect(PUBLICOS.instituciones.panel).toBe('/campus');
    for (const p of Object.values(PUBLICOS)) {
      expect(p.entrada.startsWith('/')).toBe(true);
      expect(p.registro.startsWith('/')).toBe(true);
      expect(p.acceso.titulo.length).toBeGreaterThan(10);
      expect(p.acceso.beneficios).toHaveLength(3);
    }
  });

  it('con sesión, el paciente entra directo a su espacio', () => {
    expect(panelDe(PUBLICOS.pacientes, false)).toBe('/mi-cuidado');
    expect(panelDe(PUBLICOS.pacientes, true)).toBe('/mi-espacio');
    // Los otros dos tienen una sola puerta, que decide sola quién entra.
    expect(panelDe(PUBLICOS.profesionales, true)).toBe('/aula');
    expect(panelDe(PUBLICOS.instituciones, true)).toBe('/campus');
  });

  it('el paciente no se registra donde el consentimiento es profesional', () => {
    // En /cuenta el registro firma consentimiento de datos profesionales
    // (ProfessionalAccount, consentScope 'professional'). El del paciente
    // es de datos de salud y se firma en su propio espacio.
    expect(PUBLICOS.pacientes.registro).toBe('/mi-espacio');
    expect(PUBLICOS.pacientes.registro).not.toMatch(/^\/cuenta/);
  });

  it('una institución no se registra sola: pide una propuesta', () => {
    expect(PUBLICOS.instituciones.sinRegistroAbierto).toBe(true);
    expect(PUBLICOS.instituciones.registro).toMatch(/^\/instituciones/);
    expect(PUBLICOS.instituciones.registroTexto).toBe('Solicitar propuesta');
    // Los otros dos sí, y gratis.
    expect(PUBLICOS.profesionales.registroTexto).toBe('Crear cuenta gratis');
    expect(PUBLICOS.pacientes.registroTexto).toBe('Crear cuenta gratis');
  });

  it('la dirección dice de qué público es la página', () => {
    expect(publicoDe('/contigo/tiroides')).toBe('pacientes');
    expect(publicoDe('/mi-cuidado')).toBe('pacientes');
    expect(publicoDe('/medicamentos/levotiroxina')).toBe('pacientes');
    expect(publicoDe('/instituciones/visitadores-medicos')).toBe('instituciones');
    expect(publicoDe('/campus')).toBe('instituciones');
    expect(publicoDe('/empresas/regentes-de-farmacia')).toBe('instituciones');
    expect(publicoDe('/cursos')).toBe('profesionales');
    expect(publicoDe('/aula')).toBe('profesionales');
  });

  it('un valor inventado en la dirección no cambia el público', () => {
    expect(datosDelPublico('hackers').id).toBe('profesionales');
    expect(datosDelPublico(null).id).toBe('profesionales');
    expect(datosDelPublico('pacientes').id).toBe('pacientes');
  });

  it('la barra lleva a cada público a su espacio y a su registro', () => {
    const header = readFileSync('src/components/edvanta/SiteHeader.jsx', 'utf8');
    expect(header).toMatch(/delPublico\(contexto\)\.panel/);
    expect(header).toMatch(/delPublico\(contexto\)\.registro/);
    expect(header).toMatch(/\/cuenta\?publico=\$\{contexto\}/);
    // Ya no manda a todo el mundo al aula de los profesionales.
    expect(header).not.toMatch(/className="btn v" to="\/aula"/);
  });

  it('la página de acceso habla el idioma de quien entra', () => {
    const cuenta = readFileSync('src/pages/ProfessionalAccount.jsx', 'utf8');
    expect(cuenta).toMatch(/const publico = datosDelPublico\(searchParams\.get\('publico'\)\)/);
    expect(cuenta).toMatch(/publico\.acceso\.titulo/);
    // Y devuelve a cada quien a su propio espacio.
    expect(cuenta).toMatch(/publico\.id === 'profesionales' \? '\/app' : publico\.panel/);
  });
});
