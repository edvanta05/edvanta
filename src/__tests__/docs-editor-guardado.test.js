/**
 * Edvanta Docs · guardado automático (CONTRATO.md, punto 4.4), calidad de
 * la clase, limpieza de lo pegado desde Word y el menú «/».
 */
import { describe, expect, it, vi } from 'vitest';
import { Guardador } from '../docs/editor/estado/guardador';
import { analizarCalidad } from '../docs/editor/calidad';
import { limpiarPegado } from '../docs/editor/extensiones/pegado';
import { CATALOGO, filtrarCatalogo } from '../docs/editor/acciones';
import { bloquesADocumento } from '../docs/editor/conversion';
import { esquemaDeClase } from '../docs/editor/esquema';

/** Reloj manual: el tiempo solo avanza cuando la prueba lo pide. */
function relojFalso() {
  let t = 0;
  let id = 0;
  const tareas = new Map();
  return {
    ahora: () => t,
    programar: (fn, ms) => { id += 1; tareas.set(id, { fn, en: t + ms }); return id; },
    cancelar: (i) => tareas.delete(i),
    async avanzar(ms) {
      const fin = t + ms;
      for (;;) {
        const siguiente = [...tareas.entries()].sort((a, b) => a[1].en - b[1].en).find(([, x]) => x.en <= fin);
        if (!siguiente) break;
        tareas.delete(siguiente[0]);
        t = siguiente[1].en;
        siguiente[1].fn();
        await Promise.resolve(); await Promise.resolve(); await Promise.resolve();
      }
      t = fin;
      await new Promise((r) => setTimeout(r, 0));
    },
  };
}

function armarGuardador({ enviar }) {
  const reloj = relojFalso();
  const fases = [];
  let n = 0;
  const g = new Guardador({
    armar: (extra) => ({ n: (n += 1), extra }),
    enviar,
    alCambiar: (e) => fases.push(e.fase),
    reloj,
  });
  return { g, reloj, fases };
}

describe('Guardador', () => {
  it('guarda 2 s después de dejar de escribir', async () => {
    const enviar = vi.fn(async () => ({ revision: 2 }));
    const { g, reloj } = armarGuardador({ enviar });
    g.marcar();
    await reloj.avanzar(1500);
    g.marcar();
    await reloj.avanzar(1500);
    expect(enviar).not.toHaveBeenCalled();
    await reloj.avanzar(600);
    expect(enviar).toHaveBeenCalledTimes(1);
    expect(g.estado.fase).toBe('guardado');
    expect(g.pendiente).toBe(false);
  });

  it('si no se deja de escribir, guarda como máximo cada 30 s', async () => {
    const enviar = vi.fn(async () => ({}));
    const { g, reloj } = armarGuardador({ enviar });
    for (let i = 0; i < 40; i += 1) { g.marcar(); await reloj.avanzar(1000); }
    expect(enviar.mock.calls.length).toBeGreaterThanOrEqual(1);
    expect(enviar.mock.calls.length).toBeLessThanOrEqual(2);
  });

  it('nunca dos guardados a la vez; lo cambiado durante el guardado se guarda después', async () => {
    let soltar;
    let activos = 0;
    let maximo = 0;
    const enviar = vi.fn(() => { activos += 1; maximo = Math.max(maximo, activos); return new Promise((r) => { soltar = () => { activos -= 1; r({}); }; }); });
    const { g, reloj } = armarGuardador({ enviar });
    g.marcar();
    await reloj.avanzar(2000);
    expect(enviar).toHaveBeenCalledTimes(1);
    g.marcar();
    const segundo = g.ahora();
    await reloj.avanzar(5000);
    expect(enviar).toHaveBeenCalledTimes(1);
    soltar();
    await new Promise((r) => setTimeout(r, 0));
    expect(enviar).toHaveBeenCalledTimes(2);
    soltar();
    expect(await segundo).toBe(true);
    expect(maximo).toBe(1);
  });

  it('sin conexión reintenta solo con espera creciente y conserva la versión pedida', async () => {
    let fallar = 2;
    const enviar = vi.fn(async (p) => {
      if (fallar > 0) { fallar -= 1; const e = new Error('Sin conexión'); e.status = 0; e.code = 'sin_conexion'; throw e; }
      return { ok: true, p };
    });
    const { g, reloj } = armarGuardador({ enviar });
    g.marcar();
    const ok = await g.ahora({ guardarVersion: true, etiqueta: 'Antes de importar' });
    expect(ok).toBe(false);
    expect(g.estado.fase).toBe('sin_conexion');
    await reloj.avanzar(2000);
    expect(enviar).toHaveBeenCalledTimes(2);
    expect(g.estado.fase).toBe('sin_conexion');
    await reloj.avanzar(4000);
    expect(enviar).toHaveBeenCalledTimes(3);
    expect(g.estado.fase).toBe('guardado');
    expect(enviar.mock.calls[2][0].extra).toEqual({ guardarVersion: true, etiqueta: 'Antes de importar' });
  });

  it('409 se detiene en conflicto hasta que se decide; forzar guarda encima', async () => {
    let conflicto = true;
    const enviar = vi.fn(async (p) => {
      if (conflicto) { conflicto = false; const e = new Error('Otra versión'); e.status = 409; e.code = 'revision_desactualizada'; throw e; }
      return { p };
    });
    const { g, reloj } = armarGuardador({ enviar });
    g.marcar();
    await reloj.avanzar(2000);
    expect(g.estado.fase).toBe('conflicto');
    g.marcar();
    await reloj.avanzar(60000);
    expect(enviar).toHaveBeenCalledTimes(1);
    expect(await g.resolver({ forzar: true })).toBe(true);
    expect(enviar.mock.calls[1][0].extra).toEqual({ forzar: true });
  });

  it('un error del servidor (400) no reintenta en bucle', async () => {
    const enviar = vi.fn(async () => { const e = new Error('Datos inválidos'); e.status = 400; throw e; });
    const { g, reloj } = armarGuardador({ enviar });
    g.marcar();
    await reloj.avanzar(2000);
    await reloj.avanzar(120000);
    expect(enviar).toHaveBeenCalledTimes(1);
    expect(g.estado.fase).toBe('error');
    expect(g.pendiente).toBe(true);
  });
});

describe('calidad de la clase', () => {
  const doc = (bloques) => esquemaDeClase().nodeFromJSON(bloquesADocumento(bloques));

  it('cuenta palabras y minutos, y avisa imágenes sin texto alternativo y títulos saltados', () => {
    const r = analizarCalidad(doc([
      { id: 1, type: 'texto', data: { html: `<p>${'palabra '.repeat(450)}</p>` } },
      { id: 2, type: 'imagen', data: { fileId: 1, alt: '', decorative: false, caption: '', size: 'normal' } },
      { id: 3, type: 'texto', data: { html: '<h4>Sin título antes</h4><p><a href="http://inseguro.co">aquí</a></p>' } },
    ]), { titulo: 'Clase', subtitulo: '' });
    expect(r.palabras).toBeGreaterThanOrEqual(450);
    expect(r.minutos).toBe(3);
    expect(r.sinAlt).toBe(1);
    const ids = r.items.map((i) => i.id);
    expect(ids.some((id) => /alt/.test(id))).toBe(true);
    expect(r.items.some((i) => /http/i.test(i.texto + (i.detalle || '')))).toBe(true);
    expect(r.conReferencias).toBe(false);
  });

  it('reconoce la sección de referencias', () => {
    const r = analizarCalidad(doc([
      { id: 1, type: 'encabezado', data: { text: 'Introducción', level: 2 } },
      { id: 2, type: 'texto', data: { html: '<p>Texto.</p>' } },
      { id: 3, type: 'encabezado', data: { text: 'Referencias', level: 2 } },
      { id: 4, type: 'texto', data: { html: '<ol><li><p>Autor A. Título. Revista. 2024.</p></li></ol>' } },
    ]), { titulo: 'Clase', subtitulo: 'Qué aprendes' });
    expect(r.conReferencias).toBe(true);
  });
});

describe('pegar desde Word y Google Docs', () => {
  it('quita clases, estilos de Office y fuentes, y conserva negritas y enlaces', () => {
    const html = '<html><head><style>p{}</style><meta charset="utf-8"></head><body><!--[if gte mso 9]>x<![endif]-->'
      + '<p class="MsoNormal" style="mso-line-height-alt:12pt;font-family:Calibri;font-size:11pt;color:black"><b>Hola</b> <a href="https://edvanta.co">sitio</a><o:p></o:p></p></body></html>';
    const limpio = limpiarPegado(html);
    expect(limpio).not.toMatch(/MsoNormal|mso-|Calibri|11pt|<style|<meta|o:p|<!--/);
    expect(limpio).toContain('<b>Hola</b>');
    expect(limpio).toContain('href="https://edvanta.co"');
  });

  it('las listas de Word (MsoListParagraph) llegan como listas', () => {
    const html = '<p class="MsoListParagraphCxSpFirst" style="mso-list:l0 level1 lfo1"><span style="mso-list:Ignore">·<span>&nbsp;&nbsp;</span></span>Uno</p>'
      + '<p class="MsoListParagraphCxSpLast" style="mso-list:l0 level1 lfo1"><span style="mso-list:Ignore">·<span>&nbsp;&nbsp;</span></span>Dos</p>';
    const limpio = limpiarPegado(html);
    expect(limpio).toMatch(/<ul>\s*<li>[\s\S]*Uno[\s\S]*<\/li>\s*<li>[\s\S]*Dos/);
    expect(limpio).not.toContain('·');
  });

  it('lo copiado dentro del mismo editor no se toca', () => {
    const html = '<p data-pm-slice="1 1 []" class="x">a</p>';
    expect(limpiarPegado(html)).toBe(html);
  });
});

describe('menú «/»', () => {
  it('encuentra bloques por nombre y sinónimos, sin tildes', () => {
    expect(filtrarCatalogo('imagen', { permisos: {} }).map((i) => i.id)).toContain('imagen');
    expect(filtrarCatalogo('genially', { permisos: {} }).map((i) => i.id)).toContain('embed');
    expect(filtrarCatalogo('vineta', { permisos: {} }).map((i) => i.id)).toContain('vinetas');
  });

  it('el HTML propio solo aparece con permiso', () => {
    expect(filtrarCatalogo('html', { permisos: { html: false } }).map((i) => i.id)).not.toContain('html');
    expect(filtrarCatalogo('html', { permisos: { html: true } }).map((i) => i.id)).toContain('html');
  });

  it('cada opción tiene etiqueta, icono y acción', () => {
    for (const item of CATALOGO) {
      expect(item.etiqueta).toBeTruthy();
      expect(item.icono).toBeTruthy();
      expect(typeof item.ejecutar).toBe('function');
    }
  });
});
