/**
 * Mi aula: que no vuelvan los desajustes de diseño.
 *
 *   · La barra de arriba y el contenido comparten ancho y van centrados.
 *   · La tarjeta «Continuar» no la estira la foto: la mide el texto.
 *   · El ícono del título de una sección va en la misma línea del título.
 *   · Un curso sin portada lleva una portada de texto con su nombre, no la
 *     misma foto de relleno que todos.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { cleanup, fireEvent, render } from '@testing-library/react';
import PortadaDeCurso, { temaDePortada, textoDePortada } from '../aula/components/PortadaDeCurso';

afterEach(cleanup);

const css = readFileSync(path.join(process.cwd(), 'src/aula/aula-nueva.css'), 'utf8');
const regla = (selector) => {
  const i = css.indexOf(`${selector}{`);
  expect(i, selector).toBeGreaterThan(-1);
  return css.slice(i, css.indexOf('}', i));
};

describe('Mi aula · alineación', () => {
  it('la barra de arriba y el contenido van centrados al mismo ancho', () => {
    expect(regla(':where(.pa) .tb')).toMatch(/max-width:1360px;margin:0 auto/);
    expect(regla(':where(.pa) .bd')).toMatch(/max-width:1360px;margin:0 auto/);
  });

  it('la portada de «Continuar» llena su mitad sin fijar el alto de la tarjeta', () => {
    expect(regla(':where(.pa) .cn>img,:where(.pa) .cn>.pt')).toMatch(/position:absolute/);
    expect(regla(':where(.pa) .cn>div')).toMatch(/grid-column:2/);
    // El botón va después del avance, no empujado al fondo.
    expect(regla(':where(.pa) .cn .btn')).not.toMatch(/margin-top:auto/);
  });

  it('el ícono del título de sección no cae en su propia línea', () => {
    expect(regla(':where(.pa) .h0 h2 .i')).toMatch(/display:inline-block/);
  });

  it('Mi aula ya no usa una sola foto de relleno para todos los cursos', () => {
    const codigo = readFileSync(path.join(process.cwd(), 'src/aula/pages/MiAula.jsx'), 'utf8');
    expect(codigo).not.toMatch(/profesionales-estudiando-con-laptop/);
    expect(codigo.match(/<PortadaDeCurso\b/g)).toHaveLength(3);
  });
});

describe('PortadaDeCurso', () => {
  it('separa «Curso de», el nombre y para quién es', () => {
    expect(textoDePortada('Curso de metoprolol para visitadores médicos'))
      .toEqual({ entrada: 'Curso de', nombre: 'Metoprolol', para: 'para visitadores médicos' });
    expect(textoDePortada('Curso de lidocaína en parche para pacientes'))
      .toEqual({ entrada: 'Curso de', nombre: 'Lidocaína en parche', para: 'para pacientes' });
    expect(textoDePortada('Curso de Gestión de Riesgos en la Calidad Farmacéutica'))
      .toEqual({ entrada: 'Curso de', nombre: 'Gestión de Riesgos en la Calidad Farmacéutica', para: null });
    expect(textoDePortada('Central de Mezclas: Preparaciones Estériles'))
      .toEqual({ entrada: null, nombre: 'Central de Mezclas: Preparaciones Estériles', para: null });
  });

  it('elige el color y el ícono por el área del curso', () => {
    const icono = (categoria) => temaDePortada(categoria)[1].displayName;
    expect(icono('Visita médica por producto')).toBe('Stethoscope');
    expect(icono('Calidad farmacéutica')).toBe('ClipboardCheck');
    expect(icono('Asuntos regulatorios — productos especiales')).toBe('ShieldCheck');
    expect(icono('Farmacología clínica')).toBe('Pill');
    expect(icono('Marketing farmacéutico')).toBe('Megaphone');
    expect(icono('Mi tratamiento')).toBe('HeartPulse');
    expect(icono('Otra cosa')).toBe('BookOpen');
    expect(icono(null)).toBe('BookOpen');
  });

  it('con portada pinta la imagen; sin ella, la portada de texto', () => {
    const conPortada = render(<PortadaDeCurso curso={{ title: 'Curso de Oratoria', category: 'Oratoria', coverUrl: '/img/cursos/portadas-2026/oratoria.webp' }} />);
    expect(conPortada.container.querySelector('img').getAttribute('src')).toBe('/img/cursos/portadas-2026/oratoria.webp');
    expect(conPortada.container.querySelector('img').getAttribute('loading')).toBe('lazy');
    cleanup();

    const { container } = render(<PortadaDeCurso curso={{ title: 'Curso de vitamina D para visitadores médicos', category: 'Visita médica por producto', coverUrl: null }} />);
    const portada = container.querySelector('.pt');
    expect(container.querySelector('img')).toBeNull();
    expect(portada.getAttribute('aria-hidden')).toBe('true');
    expect(portada.querySelector('b').textContent).toBe('Vitamina D');
    expect(portada.style.getPropertyValue('--pt-a')).toBe('#e2f1f3');
  });

  it('si la portada no carga, pasa a la de texto', () => {
    const { container } = render(<PortadaDeCurso curso={{ title: 'Curso de Farmacología Renal', category: 'Farmacología clínica', coverUrl: '/no-existe.webp' }} diferida={false} />);
    const img = container.querySelector('img');
    expect(img.hasAttribute('loading')).toBe(false);
    fireEvent.error(img);
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('.pt b').textContent).toBe('Farmacología Renal');
  });
});
