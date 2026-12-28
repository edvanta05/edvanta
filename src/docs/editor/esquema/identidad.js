/**
 * Identidad de los nodos del primer nivel (CONTRATO.md, punto 3.1).
 *
 * - `blockId`: el id del bloque del Aula del que salió el nodo (o null si
 *   es nuevo). Así el servidor actualiza el mismo bloque en vez de crear
 *   otro. En un tramo de texto lo lleva el primer nodo de cada bloque.
 * - `clave`: identificador local, único en el documento, para encontrar un
 *   nodo aunque cambie de lugar (anotar ids al guardar, marcar problemas,
 *   anclar comentarios, ir a un título).
 * - `enTexto` (solo títulos): el título venía dentro del HTML de un bloque
 *   de texto, no era un bloque «encabezado». Se conserva así al guardar.
 *
 * Ninguno sale en el HTML: no viajan al copiar y pegar (lo pegado es nuevo).
 */
import { Extension } from '@tiptap/core';
import { Plugin, PluginKey } from '@tiptap/pm/state';

export const TIPOS_DE_TEXTO = [
  'paragraph', 'heading', 'bulletList', 'orderedList', 'taskList', 'blockquote', 'table',
  'horizontalRule', 'codeBlock', 'details',
];

let secuencia = 0;
/** Clave local nueva: corta, única en esta pestaña. */
export function nuevaClave() {
  secuencia += 1;
  return `n${Date.now().toString(36)}${secuencia.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export const claveKey = new PluginKey('edvantaClaves');

export const IdentidadDeBloque = Extension.create({
  name: 'identidadDeBloque',

  addGlobalAttributes() {
    return [
      {
        types: TIPOS_DE_TEXTO,
        attributes: {
          blockId: { default: null, rendered: false, keepOnSplit: false },
          clave: { default: null, rendered: false, keepOnSplit: false },
        },
      },
      {
        types: ['heading'],
        attributes: { enTexto: { default: false, rendered: false, keepOnSplit: false } },
      },
    ];
  },

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: claveKey,
        // Cada nodo del primer nivel tiene una clave única. Lo pegado o
        // duplicado recibe una nueva.
        appendTransaction: (transactions, _old, state) => {
          if (!transactions.some((t) => t.docChanged) && !transactions.some((t) => t.getMeta('edvantaClaves'))) return null;
          const vistas = new Set();
          let tr = null;
          state.doc.forEach((node, pos) => {
            if (!('clave' in node.attrs)) return;
            const c = node.attrs.clave;
            if (c && !vistas.has(c)) { vistas.add(c); return; }
            const nueva = nuevaClave();
            vistas.add(nueva);
            tr = (tr || state.tr).setNodeAttribute(pos, 'clave', nueva);
          });
          if (tr) tr.setMeta('addToHistory', false).setMeta('edvantaSinCambios', true);
          return tr;
        },
      }),
    ];
  },
});

/** Posición y nodo del primer nivel con esa clave (o null). */
export function buscarPorClave(doc, clave) {
  if (!clave) return null;
  let hallado = null;
  doc.forEach((node, pos, index) => {
    if (!hallado && node.attrs?.clave === clave) hallado = { node, pos, index };
  });
  return hallado;
}
