/**
 * Pegar y arrastrar.
 *
 * - Archivos (capturas, fotos, PDF, videos) pegados o soltados en la hoja:
 *   cada uno va a su bloque y sube solo.
 * - HTML de fuera (Word, Google Docs, páginas web): se conserva la
 *   estructura y el formato de verdad (negrita, cursiva, listas, tablas,
 *   títulos, vínculos) y se quita lo que solo ensucia: estilos de Office,
 *   letra y tamaño del documento de origen, el negro de siempre, clases.
 * - Lo que se copia dentro del mismo editor se pega tal cual.
 */
import { Extension } from '@tiptap/core';
import { Plugin, PluginKey } from '@tiptap/pm/state';
import { insertarArchivos, subirAlBloque } from '../acciones';
import { BLOCK_ACCEPT } from '../../../aula/blocks/meta';
import { extensionDe } from '../estado/subidas';

const NEGROS = /^(#000(000)?|black|windowtext|rgb\(\s*0\s*,\s*0\s*,\s*0\s*\)|rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*1\s*\))$/i;
const BLANCOS = /^(#fff(fff)?|white|transparent|rgba\(.*,\s*0\s*\)|rgb\(\s*255\s*,\s*255\s*,\s*255\s*\))$/i;

/** Listas de Word pegadas como párrafos «MsoListParagraph» → <ul>/<ol> de verdad. */
function listasDeWord(raiz) {
  const parrafos = [...raiz.querySelectorAll('p')].filter((p) => /mso-list\s*:/i.test(p.getAttribute('style') || ''));
  if (!parrafos.length) return;
  let pila = []; // [{ nivel, lista }]
  let anterior = null;
  for (const p of parrafos) {
    const estilo = p.getAttribute('style') || '';
    const nivel = Number(/level(\d+)/i.exec(estilo)?.[1] || 1);
    // El marcador (viñeta o número) viene en un span «mso-list:Ignore» o entre comentarios condicionales.
    let marcador = '';
    p.querySelectorAll('span').forEach((s) => {
      if (/mso-list\s*:\s*ignore/i.test(s.getAttribute('style') || '')) { marcador += s.textContent; s.remove(); }
    });
    const ordenada = /^\s*(\d+|[a-z]|[ivxlc]+)[.)]/i.test(marcador);
    const seguido = anterior && anterior.nextElementSibling === p;
    if (!seguido) pila = [];
    while (pila.length && pila.at(-1).nivel > nivel) pila.pop();
    let actual = pila.at(-1);
    if (!actual || actual.nivel < nivel) {
      const lista = document.createElement(ordenada ? 'ol' : 'ul');
      if (actual) {
        const ultimoLi = actual.lista.lastElementChild;
        (ultimoLi || actual.lista).appendChild(lista);
      } else {
        p.before(lista);
      }
      actual = { nivel, lista };
      pila.push(actual);
    }
    const li = document.createElement('li');
    const contenido = document.createElement('p');
    contenido.append(...p.childNodes);
    li.appendChild(contenido);
    actual.lista.appendChild(li);
    anterior = p;
    // El párrafo queda vacío en su lugar para saber si el siguiente es seguido; se borra al final.
    p.setAttribute('data-lista-vacia', '');
  }
  raiz.querySelectorAll('[data-lista-vacia]').forEach((p) => p.remove());
}

/** Limpia HTML que viene de fuera del editor. */
export function limpiarPegado(html) {
  if (!html || /data-pm-slice/.test(html)) return html;
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const raiz = doc.body;
  // Comentarios condicionales de Office, <o:p>, estilos y metadatos.
  const recorrer = doc.createTreeWalker(raiz, NodeFilter.SHOW_COMMENT);
  const comentarios = [];
  while (recorrer.nextNode()) comentarios.push(recorrer.currentNode);
  comentarios.forEach((c) => c.remove());
  raiz.querySelectorAll('style, meta, link, script, title, xml, o\\:p').forEach((el) => el.remove());
  listasDeWord(raiz);

  for (const el of raiz.querySelectorAll('*')) {
    el.removeAttribute('class');
    el.removeAttribute('id');
    el.removeAttribute('lang');
    const estilo = el.getAttribute('style');
    if (!estilo) continue;
    const quedan = [];
    for (const parte of estilo.split(';')) {
      const [prop, ...resto] = parte.split(':');
      const nombre = (prop || '').trim().toLowerCase();
      const valor = resto.join(':').trim();
      if (!nombre || !valor) continue;
      if (nombre.startsWith('mso-')) continue;
      if (nombre === 'font-family' || nombre === 'font-size' || nombre === 'line-height') continue;
      if (nombre === 'color' && NEGROS.test(valor)) continue;
      if (nombre === 'background-color' || nombre === 'background') {
        if (BLANCOS.test(valor) || nombre === 'background') continue;
      }
      if (nombre === 'text-align' && /^(left|start|justify)$/i.test(valor) && el.tagName !== 'P') continue;
      quedan.push(`${nombre}: ${valor}`);
    }
    if (quedan.length) el.setAttribute('style', quedan.join('; '));
    else el.removeAttribute('style');
  }
  // Google Docs envuelve todo en <b style="font-weight:normal">: se deja el contenido.
  raiz.querySelectorAll('b[id^="docs-internal-guid"]').forEach((b) => b.replaceWith(...b.childNodes));
  return raiz.innerHTML;
}

const archivosDe = (dataTransfer) => [...(dataTransfer?.files || [])];

export const PegadoDeClase = Extension.create({
  name: 'pegadoDeClase',

  addOptions() {
    return { contexto: { current: null } };
  },

  addProseMirrorPlugins() {
    const { contexto } = this.options;
    const editor = this.editor;
    return [
      new Plugin({
        key: new PluginKey('edvantaPegado'),
        props: {
          transformPastedHTML: (html) => limpiarPegado(html),
          handlePaste: (view, event) => {
            if (!view.editable) return false;
            const files = archivosDe(event.clipboardData);
            if (!files.length) return false;
            // Si también viene texto con formato (copiar de Word), gana el texto.
            const html = event.clipboardData.getData('text/html');
            if (html && /<(p|h\d|li|table|span)\b/i.test(html) && !/^\s*<img[^>]*>\s*$/i.test(html.replace(/<\/?(html|body|meta)[^>]*>/gi, ''))) return false;
            event.preventDefault();
            insertarArchivos(editor, files, { ctx: contexto.current });
            return true;
          },
          handleDrop: (view, event, _slice, moved) => {
            if (!view.editable || moved) return false;
            const files = archivosDe(event.dataTransfer);
            if (!files.length) return false;
            event.preventDefault();
            // Soltado sobre un bloque que espera su archivo: va a ese bloque.
            const zona = event.target?.closest?.('[data-zona-clave]');
            if (zona) {
              const clave = zona.getAttribute('data-zona-clave');
              const tipo = zona.getAttribute('data-zona-tipo');
              const sirven = files.filter((f) => !BLOCK_ACCEPT[tipo] || BLOCK_ACCEPT[tipo].includes(extensionDe(f.name)));
              if (!sirven.length) {
                contexto.current?.toast?.error(`Ese formato no sirve para este bloque. Usa: ${(BLOCK_ACCEPT[tipo] || []).map((e) => e.toUpperCase()).join(', ')}.`);
                return true;
              }
              const varios = tipo === 'galeria' || tipo === 'archivos';
              (varios ? sirven : sirven.slice(0, 1)).forEach((f) => subirAlBloque(editor, clave, tipo, f, contexto.current));
              return true;
            }
            const lugar = view.posAtCoords({ left: event.clientX, top: event.clientY });
            insertarArchivos(editor, files, { pos: lugar?.pos, ctx: contexto.current });
            return true;
          },
        },
      }),
    ];
  },
});
