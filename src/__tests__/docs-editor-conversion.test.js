/**
 * Edvanta Docs · conversión bloques ↔ documento (CONTRATO.md, punto 3.1).
 *
 * Una clase que sale del Aula y vuelve sin que nadie la toque debe quedar
 * igual: mismos tipos, mismos datos, mismos ids. Lo que Docs no edita
 * (experiencia, tipos desconocidos) viaja intacto.
 */
import { describe, expect, it } from 'vitest';
import { bloquesADocumento, documentoABloques, htmlEsEditable } from '../docs/editor/conversion';
import { esquemaDeClase } from '../docs/editor/esquema';
import { cleanHtml } from '../aula/ui/limpiarHtml';

const EXPERIENCIA = {
  version: 2,
  secciones: [
    { id: 'mapa', tipo: 'mapa', titulo: 'Mapa conceptual', nodos: [{ id: 'a', texto: 'Tiroides' }, { id: 'b', texto: 'TSH' }], enlaces: [['a', 'b']] },
    { id: 'caso', tipo: 'caso', titulo: 'Caso clínico', pasos: [{ pregunta: '¿Qué pides?', opciones: ['TSH', 'T4L'], correcta: 0 }] },
    { id: 'ref', tipo: 'referencias', items: ['Jonklaas J, et al. Thyroid. 2014;24(12):1670-751.'] },
  ],
  audio: { fileId: 77, transcripcion: 'Hola' },
};

const CLASE = [
  { id: 1, type: 'encabezado', data: { text: 'Qué es la tiroides', level: 2 }, allowDownload: false },
  { id: 2, type: 'texto', data: { html: '<p>La <strong>tiroides</strong> produce <em>hormonas</em> y <a href="https://edvanta.co" target="_blank" rel="noopener noreferrer nofollow">regula</a> el metabolismo.</p><ul><li><p>T4</p></li><li><p>T3</p></li></ul>' }, allowDownload: false },
  { id: 3, type: 'encabezado', data: { text: 'Centrado', level: 3, align: 'center' }, allowDownload: false },
  { id: 4, type: 'imagen', data: { fileId: 10, alt: 'Corte de la glándula', decorative: false, caption: 'Figura 1', size: 'ancha', align: 'center' }, allowDownload: false },
  { id: 5, type: 'galeria', data: { items: [{ fileId: 11, alt: 'Uno', decorative: false, caption: '' }, { fileId: 12, alt: '', decorative: true, caption: 'Dos' }], layout: 'carrusel' }, allowDownload: true },
  { id: 6, type: 'video', data: { source: 'enlace', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', title: 'Explicación', transcript: 'Texto' }, allowDownload: false },
  { id: 7, type: 'video', data: { source: 'archivo', fileId: 13, title: 'Video propio', poster: null }, allowDownload: true },
  { id: 8, type: 'audio', data: { fileId: 14, title: 'Pódcast', transcript: 'Transcripción completa' }, allowDownload: false },
  { id: 9, type: 'pdf', data: { fileId: 15, title: 'Guía', description: 'Para leer' }, allowDownload: true },
  { id: 10, type: 'presentacion', data: { source: 'enlace', url: 'https://docs.google.com/presentation/d/abc/edit', title: 'Diapositivas' }, allowDownload: false },
  { id: 11, type: 'archivos', data: { items: [{ fileId: 16, label: 'Formato', description: 'Para llenar' }] }, allowDownload: true },
  { id: 12, type: 'infografia', data: { fileId: 17, alt: 'Eje', description: 'Hipotálamo, hipófisis y tiroides.' }, allowDownload: false },
  { id: 13, type: 'enlace', data: { url: 'https://www.thyroid.org', title: 'ATA', description: 'Guías' }, allowDownload: false },
  { id: 14, type: 'destacado', data: { tone: 'advertencia', title: 'Ojo', html: '<p>No suspendas la levotiroxina sin hablar con tu médico.</p>' }, allowDownload: false },
  { id: 15, type: 'html', data: { html: '<div id="x"><script>document.title="hola"</script></div>', title: 'Simulador', height: null }, allowDownload: false },
  { id: 16, type: 'embed', data: { url: 'https://view.genial.ly/123', title: 'Genially', aspect: '16:9', height: null }, allowDownload: false },
  { id: 17, type: 'experiencia', data: EXPERIENCIA, allowDownload: false },
  { id: 18, type: 'tipo_del_futuro', data: { cualquier: ['cosa', 1, { anidada: true }] }, allowDownload: true },
  { id: 19, type: 'texto', data: { html: '<p style="text-align:center">Formato del <span style="color:#ff0000;font-size:18px">Aula</span> <mark data-color="#fff1a8" style="background-color:#fff1a8;color:inherit">resaltado</mark> H<sub>2</sub>O x<sup>2</sup> <u>sub</u> <s>tachado</s> <code>c</code></p><h4>Subtítulo menor</h4><blockquote><p>Cita</p></blockquote><hr><pre><code>a &lt; b</code></pre>' }, allowDownload: false },
];

/** Lo que se compara: el formato del servidor normaliza estilos, así que se compara contra cleanHtml. */
function esperado(b) {
  if (b.type === 'texto' || b.type === 'destacado') return { ...b, data: { ...b.data, html: cleanHtml(b.data.html) } };
  return b;
}

describe('bloques → documento → bloques', () => {
  it('cada tipo de bloque vuelve igual, con su id', () => {
    const doc = bloquesADocumento(CLASE);
    // El documento es válido para el esquema del editor.
    expect(() => esquemaDeClase().nodeFromJSON(doc).check()).not.toThrow();
    const { bloques, claves, pendientes } = documentoABloques(doc);
    expect(pendientes).toBe(0);
    expect(claves).toHaveLength(bloques.length);
    expect(bloques.map((b) => b.type)).toEqual(CLASE.map((b) => b.type));
    expect(bloques.map((b) => b.id)).toEqual(CLASE.map((b) => b.id));
    bloques.forEach((b, i) => {
      const original = CLASE[i];
      if (b.type === 'texto' || b.type === 'destacado') {
        // Mismo contenido; la forma exacta del HTML es la de TipTap y la acepta el sanitizador.
        expect(cleanHtml(b.data.html)).toBe(b.data.html);
        expect(b.data.html.replace(/\s+/g, ' ')).toContain(original.data.html.match(/>([^<]{4,})</)[1].trim());
        if (b.type === 'destacado') {
          expect(b.data.tone).toBe(original.data.tone);
          expect(b.data.title).toBe(original.data.title);
        }
      } else {
        expect(b).toEqual(esperado(original));
      }
    });
  });

  it('experiencia y tipos desconocidos se conservan idénticos (sin tocar un byte)', () => {
    const { bloques } = documentoABloques(bloquesADocumento(CLASE));
    const exp = bloques.find((b) => b.type === 'experiencia');
    expect(exp).toEqual({ id: 17, type: 'experiencia', data: EXPERIENCIA, allowDownload: false });
    const raro = bloques.find((b) => b.type === 'tipo_del_futuro');
    expect(raro).toEqual(CLASE.find((b) => b.id === 18));
  });

  it('el HTML propio no se sanitiza (vive en su iframe)', () => {
    const { bloques } = documentoABloques(bloquesADocumento(CLASE));
    expect(bloques.find((b) => b.type === 'html').data.html).toBe('<div id="x"><script>document.title="hola"</script></div>');
  });

  it('una segunda vuelta no cambia nada (estable)', () => {
    const una = documentoABloques(bloquesADocumento(CLASE)).bloques;
    const dos = documentoABloques(bloquesADocumento(una)).bloques;
    expect(dos).toEqual(una);
  });

  it('el formato del punto 3.2 sobrevive la vuelta', () => {
    const { bloques } = documentoABloques(bloquesADocumento(CLASE));
    const html = bloques.find((b) => b.id === 19).data.html;
    expect(html).toContain('text-align: center');
    expect(html).toMatch(/<span style="color: ?(#ff0000|rgb\(255, 0, 0\)); ?font-size: ?18px;?">Aula<\/span>/);
    expect(html).toContain('<mark data-color="#fff1a8"');
    for (const etiqueta of ['<sub>', '<sup>', '<u>', '<s>', '<code>', '<h4>', '<blockquote>', '<hr>', '<pre>']) expect(html).toContain(etiqueta);
  });

  it('un texto con algo que Docs no sabe editar se conserva entero', () => {
    const html = '<p>Hola</p><iframe src="https://x.co"></iframe>';
    expect(htmlEsEditable(html)).toBe(false);
    const doc = bloquesADocumento([{ id: 40, type: 'texto', data: { html }, allowDownload: false }]);
    expect(doc.content[0].type).toBe('bloqueConservado');
    expect(documentoABloques(doc).bloques).toEqual([{ id: 40, type: 'texto', data: { html }, allowDownload: false }]);
  });

  it('dos textos seguidos siguen siendo dos bloques; un texto nuevo no lleva id', () => {
    const doc = bloquesADocumento([
      { id: 50, type: 'texto', data: { html: '<p>Uno</p>' } },
      { id: 51, type: 'texto', data: { html: '<p>Dos</p>' } },
    ]);
    doc.content.push({ type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: 'Nuevo título' }] });
    doc.content.push({ type: 'paragraph', content: [{ type: 'text', text: 'Texto nuevo' }] });
    const { bloques } = documentoABloques(doc);
    expect(bloques).toEqual([
      { id: 50, type: 'texto', data: { html: '<p>Uno</p>' }, allowDownload: false },
      { id: 51, type: 'texto', data: { html: '<p>Dos</p>' }, allowDownload: false },
      { type: 'encabezado', data: { text: 'Nuevo título', level: 2 }, allowDownload: false },
      { type: 'texto', data: { html: '<p>Texto nuevo</p>' }, allowDownload: false },
    ]);
  });

  it('un id repetido (bloque duplicado) solo lo conserva el primero', () => {
    const doc = bloquesADocumento([{ id: 60, type: 'imagen', data: { fileId: 1, alt: 'a', decorative: false, caption: '', size: 'normal' } }]);
    doc.content.push(JSON.parse(JSON.stringify(doc.content[0])));
    const { bloques } = documentoABloques(doc);
    expect(bloques.map((b) => b.id)).toEqual([60, undefined]);
  });

  it('una imagen que todavía sube no viaja (no se guarda a medias)', () => {
    const doc = { type: 'doc', content: [{ type: 'imagenDeClase', attrs: { datos: { alt: '' }, subida: 'sub-1' } }, { type: 'paragraph', content: [{ type: 'text', text: 'x' }] }] };
    const r = documentoABloques(doc);
    expect(r.pendientes).toBe(1);
    expect(r.bloques.map((b) => b.type)).toEqual(['texto']);
  });

  it('una clase vacía abre con un párrafo y guarda cero bloques', () => {
    const doc = bloquesADocumento([]);
    expect(doc).toEqual({ type: 'doc', content: [{ type: 'paragraph' }] });
    expect(documentoABloques(doc).bloques).toEqual([]);
  });

  it('los títulos dentro de un texto (enTexto) no se separan en encabezados', () => {
    const html = '<h2>Dentro</h2><p>del mismo bloque</p>';
    const { bloques } = documentoABloques(bloquesADocumento([{ id: 70, type: 'texto', data: { html } }]));
    expect(bloques).toHaveLength(1);
    expect(bloques[0]).toMatchObject({ id: 70, type: 'texto' });
    expect(bloques[0].data.html).toBe('<h2>Dentro</h2><p>del mismo bloque</p>');
  });
});

describe('cleanHtml (punto 3.2)', () => {
  it('conserva exactamente el formato permitido', () => {
    const permitido = [
      '<p style="text-align: justify">a</p>',
      '<h2 style="text-align: center">b</h2>',
      '<p><span style="color: #1a2b3c; background-color: rgba(0, 0, 0, 0.2); font-size: 24px; font-family: &quot;Source Serif 4&quot;">c</span></p>',
      '<p><mark data-color="#fff1a8" style="background-color: #fff1a8; color: inherit">d</mark></p>',
      '<table style="min-width: 75px"><colgroup><col style="width: 120px"></colgroup><tbody><tr><th colspan="2" rowspan="1" colwidth="120" style="background-color: #e8eefb; text-align: center"><p>A</p></th></tr></tbody></table>',
      '<ul data-type="taskList"><li data-type="taskItem" data-checked="true"><label><input type="checkbox" checked="checked" disabled=""><span></span></label><div><p>hecho</p></div></li></ul>',
      '<details><summary>Ver</summary><div data-type="details-content"><p>x</p></div></details>',
      '<p><code>c</code> <sub>1</sub> <sup>2</sup> <u>u</u> <s>s</s><br>fin</p><hr><pre><code>x</code></pre>',
    ];
    for (const html of permitido) {
      const limpio = cleanHtml(html);
      const normal = (s) => s.replace(/;\s*/g, ';').replace(/:\s*/g, ':').replace(/;"/g, '"');
      expect(normal(limpio)).toBe(normal(html));
    }
  });

  it('quita scripts, eventos, class, id, url() y propiedades no admitidas', () => {
    const sucio = '<p class="x" id="y" onclick="alert(1)" style="text-align: center; position: fixed">'
      + '<span style="color: red; background-image: url(https://x.co/a.png); font-size: 200px; font-family: Comic Sans MS">t</span>'
      + '<a href="javascript:alert(1)">mal</a><img src="x" onerror="alert(1)"></p><script>alert(1)</script>'
      + '<p style="color: expression(alert(1))">e</p><input type="text" value="x">';
    const limpio = cleanHtml(sucio);
    expect(limpio).not.toMatch(/script|onclick|onerror|class=|id=|url\(|expression|position|javascript:|200px|Comic|type="text"/i);
    expect(limpio).toContain('text-align: center');
    expect(limpio).toContain('>t</span>');
  });

  it('font-size fuera de 10–72 px y fuentes fuera de la lista se descartan', () => {
    expect(cleanHtml('<p><span style="font-size: 9px">a</span></p>')).not.toContain('font-size');
    expect(cleanHtml('<p><span style="font-size: 72px">a</span></p>')).toContain('font-size: 72px');
    expect(cleanHtml('<p><span style="font-family: Papyrus">a</span></p>')).not.toContain('font-family');
    expect(cleanHtml('<p><span style="font-family: Georgia">a</span></p>')).toContain('font-family: Georgia');
  });

  it('data-type y data-checked solo con los valores de TipTap', () => {
    const limpio = cleanHtml('<ul data-type="otro"><li data-type="taskItem" data-checked="quizas"><p>x</p></li></ul>');
    expect(limpio).not.toContain('data-type="otro"');
    expect(limpio).not.toContain('quizas');
  });
});
