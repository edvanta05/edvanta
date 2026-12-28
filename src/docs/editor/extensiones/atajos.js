/**
 * Atajos de teclado de Word (y los de Edvanta Docs).
 *
 * Las acciones que abren algo de la interfaz (vínculo, comentario, buscar…)
 * llegan en `acciones`, un objeto { current } que el editor actualiza.
 */
import { Extension } from '@tiptap/core';
import { moverBloque } from '../acciones';
import { TAMANOS } from '../../../aula/ui/formatoPermitido';

/** Lista de atajos para la ayuda (Ctrl se lee Cmd en Mac). */
export const ATAJOS = [
  { grupo: 'Texto', teclas: 'Ctrl+B', accion: 'Negrita' },
  { grupo: 'Texto', teclas: 'Ctrl+I', accion: 'Cursiva' },
  { grupo: 'Texto', teclas: 'Ctrl+U', accion: 'Subrayado' },
  { grupo: 'Texto', teclas: 'Ctrl+Mayús+X', accion: 'Tachado' },
  { grupo: 'Texto', teclas: 'Ctrl+=', accion: 'Subíndice' },
  { grupo: 'Texto', teclas: 'Ctrl+Mayús+=', accion: 'Superíndice' },
  { grupo: 'Texto', teclas: 'Ctrl+]  ·  Ctrl+[', accion: 'Agrandar o achicar la letra' },
  { grupo: 'Texto', teclas: 'Ctrl+Espacio', accion: 'Quitar el formato del texto' },
  { grupo: 'Texto', teclas: 'Ctrl+K', accion: 'Insertar o editar un vínculo' },
  { grupo: 'Párrafo', teclas: 'Ctrl+Alt+1 / 2 / 3', accion: 'Título 1, 2 o 3' },
  { grupo: 'Párrafo', teclas: 'Ctrl+Mayús+N', accion: 'Texto normal' },
  { grupo: 'Párrafo', teclas: 'Ctrl+L / E / R / J', accion: 'Alinear a la izquierda, centrar, a la derecha, justificar' },
  { grupo: 'Párrafo', teclas: 'Ctrl+Mayús+L', accion: 'Lista con viñetas' },
  { grupo: 'Párrafo', teclas: 'Ctrl+Mayús+7', accion: 'Lista numerada' },
  { grupo: 'Párrafo', teclas: 'Tab  ·  Mayús+Tab', accion: 'Aumentar o disminuir la sangría de una lista' },
  { grupo: 'Párrafo', teclas: 'Alt+Mayús+↑ / ↓', accion: 'Mover el bloque arriba o abajo' },
  { grupo: 'Insertar', teclas: '/', accion: 'Menú para insertar (al empezar un párrafo o después de un espacio)' },
  { grupo: 'Insertar', teclas: 'Ctrl+Alt+M', accion: 'Comentario sobre lo seleccionado' },
  { grupo: 'Insertar', teclas: 'Mayús+Enter', accion: 'Salto de línea dentro del párrafo' },
  { grupo: 'Documento', teclas: 'Ctrl+S', accion: 'Guardar ahora' },
  { grupo: 'Documento', teclas: 'Ctrl+Z  ·  Ctrl+Y', accion: 'Deshacer y rehacer' },
  { grupo: 'Documento', teclas: 'Ctrl+F', accion: 'Buscar' },
  { grupo: 'Documento', teclas: 'Ctrl+H', accion: 'Buscar y reemplazar' },
  { grupo: 'Documento', teclas: 'Ctrl+/', accion: 'Ver estos atajos' },
];

function cambiarTamano(editor, paso) {
  const actual = parseInt(editor.getAttributes('textStyle').fontSize, 10) || 17;
  const lista = TAMANOS.map((t) => parseInt(t, 10));
  const siguiente = paso > 0 ? lista.find((t) => t > actual) : [...lista].reverse().find((t) => t < actual);
  if (!siguiente) return true;
  return editor.chain().focus().ponerTamano(`${siguiente}px`).run();
}

export const AtajosDeWord = Extension.create({
  name: 'atajosDeWord',
  priority: 1000,

  addOptions() {
    return { acciones: { current: {} } };
  },

  addKeyboardShortcuts() {
    const a = () => this.options.acciones.current || {};
    const llamar = (nombre) => () => { a()[nombre]?.(); return true; };
    const e = this.editor;
    return {
      'Mod-e': () => e.chain().focus().setTextAlign('center').run(),
      'Mod-l': () => e.chain().focus().setTextAlign('left').run(),
      'Mod-r': () => e.chain().focus().setTextAlign('right').run(),
      'Mod-j': () => e.chain().focus().setTextAlign('justify').run(),
      'Mod-Alt-1': () => e.chain().focus().setHeading({ level: 2 }).run(),
      'Mod-Alt-2': () => e.chain().focus().setHeading({ level: 3 }).run(),
      'Mod-Alt-3': () => e.chain().focus().setHeading({ level: 4 }).run(),
      'Mod-Alt-0': () => e.chain().focus().setParagraph().run(),
      'Mod-Shift-n': () => e.chain().focus().setParagraph().run(),
      'Mod-Shift-l': () => e.chain().focus().toggleBulletList().run(),
      'Mod-Space': () => e.chain().focus().unsetAllMarks().run(),
      'Mod-=': () => e.chain().focus().toggleSubscript().run(),
      'Mod-Shift-=': () => e.chain().focus().toggleSuperscript().run(),
      'Mod-+': () => e.chain().focus().toggleSuperscript().run(),
      'Mod-]': () => cambiarTamano(e, 1),
      'Mod-[': () => cambiarTamano(e, -1),
      'Alt-Shift-ArrowUp': () => moverBloque(e, e.state.selection.from, -1) || true,
      'Alt-Shift-ArrowDown': () => moverBloque(e, e.state.selection.from, 1) || true,
      'Mod-k': llamar('vinculo'),
      'Mod-s': llamar('guardar'),
      'Mod-Alt-m': llamar('comentar'),
      'Mod-f': llamar('buscar'),
      'Mod-h': llamar('reemplazar'),
      'Mod-/': llamar('atajos'),
    };
  },
});
