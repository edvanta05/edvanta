/**
 * Menú «/»: al escribir «/» al empezar un párrafo (o después de un
 * espacio) se abre la lista de lo que se puede insertar; se filtra
 * escribiendo y se elige con las flechas y Enter.
 *
 * El estado vive en un almacén pequeño fuera de React; el componente
 * <MenuDeBarra> lo dibuja.
 */
import { Extension } from '@tiptap/core';
import { PluginKey } from '@tiptap/pm/state';
import { Suggestion } from '@tiptap/suggestion';
import { filtrarCatalogo } from '../acciones';

export const claveMenuBarra = new PluginKey('edvantaMenuBarra');

export function crearAlmacenDeBarra() {
  let estado = null; // { items, rect, indice, elegir }
  const oyentes = new Set();
  const avisar = () => oyentes.forEach((fn) => fn());
  return {
    leer: () => estado,
    suscribir: (fn) => { oyentes.add(fn); return () => oyentes.delete(fn); },
    poner(nuevo) { estado = nuevo; avisar(); },
    mover(paso) {
      if (!estado?.items.length) return;
      const n = estado.items.length;
      estado = { ...estado, indice: (estado.indice + paso + n) % n };
      avisar();
    },
    elegirActual() {
      const item = estado?.items[estado.indice];
      if (item) estado.elegir(item);
      return Boolean(item);
    },
  };
}

export const MenuBarra = Extension.create({
  name: 'menuBarra',

  addOptions() {
    return { almacen: null, contexto: { current: null } };
  },

  addProseMirrorPlugins() {
    const { almacen, contexto } = this.options;
    return [
      Suggestion({
        editor: this.editor,
        pluginKey: claveMenuBarra,
        char: '/',
        allowSpaces: false,
        startOfLine: false,
        allowedPrefixes: [' ', '\u00a0'],
        allow: ({ state, range }) => {
          const $from = state.doc.resolve(range.from);
          // Solo en párrafos normales (no en código, títulos de desplegables ni tablas).
          if ($from.parent.type.name !== 'paragraph') return false;
          for (let d = $from.depth; d > 0; d -= 1) {
            const n = $from.node(d).type.name;
            if (n === 'tableCell' || n === 'tableHeader' || n === 'codeBlock') return false;
          }
          return true;
        },
        items: ({ query }) => filtrarCatalogo(query, { permisos: contexto.current?.permisos }).slice(0, 40),
        command: ({ editor, range, props }) => {
          editor.chain().focus().deleteRange(range).run();
          props.ejecutar(editor, contexto.current);
        },
        render: () => {
          let actual = null;
          const publicar = (p, reiniciar) => {
            actual = p;
            almacen?.poner({
              items: p.items,
              consulta: p.query,
              rect: p.clientRect?.() || null,
              indice: reiniciar ? 0 : Math.min(almacen.leer()?.indice ?? 0, Math.max(0, p.items.length - 1)),
              elegir: (item) => actual?.command(item),
            });
          };
          return {
            onStart: (p) => publicar(p, true),
            onUpdate: (p) => publicar(p, true),
            onKeyDown: ({ event }) => {
              if (!almacen?.leer()) return false;
              if (event.key === 'ArrowDown') { almacen.mover(1); return true; }
              if (event.key === 'ArrowUp') { almacen.mover(-1); return true; }
              if (event.key === 'Enter' || event.key === 'Tab') return almacen.elegirActual();
              return false;
            },
            onExit: () => { actual = null; almacen?.poner(null); },
          };
        },
      }),
    ];
  },
});
