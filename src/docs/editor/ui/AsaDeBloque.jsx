/**
 * Asa de cada bloque, en el margen izquierdo de la hoja:
 * - «+» agrega un bloque debajo (abre el menú «/»);
 * - el asa se arrastra para mover el bloque, y con un clic abre sus
 *   opciones (mover, duplicar, convertir, quitar).
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { NodeSelection, TextSelection } from '@tiptap/pm/state';
import {
  ArrowDown, ArrowUp, Copy, GripVertical, Heading2, Heading3, List, ListOrdered, Pilcrow, Plus, Quote, Trash2,
} from 'lucide-react';
import { borrarBloque, bloqueEn, duplicarBloque, moverBloque } from '../acciones';
import { OpcionMenu } from './piezas';

const CONVERTIBLES = ['paragraph', 'heading', 'bulletList', 'orderedList', 'blockquote'];

export default function AsaDeBloque({ editor, hojaRef, zoom = 1 }) {
  const [blk, setBlk] = useState(null);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef(null);
  const asaRef = useRef(null);

  const ubicar = useCallback((clientY) => {
    const view = editor?.view;
    const hoja = hojaRef.current;
    if (!view || !hoja || editor.isDestroyed) return;
    const r = view.dom.getBoundingClientRect();
    const coords = view.posAtCoords({ left: r.left + Math.min(60, r.width / 3), top: clientY });
    if (!coords) return;
    const actual = bloqueEn(view.state, coords.inside >= 0 ? coords.inside : coords.pos);
    if (!actual) return;
    const el = view.nodeDOM(actual.pos);
    if (!(el instanceof HTMLElement)) return;
    const rb = el.getBoundingClientRect();
    const rh = hoja.getBoundingClientRect();
    const linea = parseFloat(window.getComputedStyle(el).lineHeight) || 24;
    setBlk({
      pos: actual.pos,
      tipo: actual.node.type.name,
      top: (rb.top - rh.top) / zoom + Math.min(linea, rb.height / zoom) / 2 - 14,
    });
  }, [editor, hojaRef, zoom]);

  useEffect(() => {
    const hoja = hojaRef.current;
    if (!hoja || !editor) return undefined;
    const mover = (e) => { if (!menu) ubicar(e.clientY); };
    const salir = (e) => { if (!menu && !hoja.contains(e.relatedTarget)) setBlk(null); };
    const escribir = () => { if (!menu) setBlk(null); };
    hoja.addEventListener('mousemove', mover);
    hoja.addEventListener('mouseleave', salir);
    editor.view.dom.addEventListener('keydown', escribir);
    return () => {
      hoja.removeEventListener('mousemove', mover);
      hoja.removeEventListener('mouseleave', salir);
      editor.view?.dom?.removeEventListener('keydown', escribir);
    };
  }, [editor, hojaRef, ubicar, menu]);

  useEffect(() => {
    if (!menu) return undefined;
    const fuera = (e) => {
      if (menuRef.current?.contains(e.target) || asaRef.current?.contains(e.target)) return;
      setMenu(false);
    };
    const tecla = (e) => { if (e.key === 'Escape') { setMenu(false); asaRef.current?.focus(); } };
    document.addEventListener('mousedown', fuera);
    document.addEventListener('keydown', tecla);
    requestAnimationFrame(() => menuRef.current?.querySelector('button')?.focus());
    return () => {
      document.removeEventListener('mousedown', fuera);
      document.removeEventListener('keydown', tecla);
    };
  }, [menu]);

  if (!editor || !editor.isEditable || !blk) return null;

  const agregarDebajo = () => {
    const nodo = editor.state.doc.nodeAt(blk.pos);
    if (!nodo) return;
    const fin = blk.pos + nodo.nodeSize;
    const { schema } = editor.state;
    const tr = editor.state.tr.insert(fin, schema.nodes.paragraph.create(null, schema.text('/')));
    tr.setSelection(TextSelection.create(tr.doc, fin + 2));
    editor.view.dispatch(tr.scrollIntoView());
    editor.view.focus();
  };

  const alArrastrar = (e) => {
    const { view } = editor;
    const nodo = view.state.doc.nodeAt(blk.pos);
    if (!nodo) return;
    const seleccion = NodeSelection.create(view.state.doc, blk.pos);
    view.dispatch(view.state.tr.setSelection(seleccion));
    const slice = seleccion.content();
    const { dom, text } = view.serializeForClipboard(slice);
    e.dataTransfer.clearData();
    e.dataTransfer.setData('text/html', dom.innerHTML);
    e.dataTransfer.setData('text/plain', text);
    e.dataTransfer.effectAllowed = 'copyMove';
    const el = view.nodeDOM(blk.pos);
    if (el instanceof HTMLElement) e.dataTransfer.setDragImage(el, 0, 0);
    view.dragging = { slice, move: true, node: seleccion };
  };

  const convertir = (fn) => {
    const nodo = editor.state.doc.nodeAt(blk.pos);
    if (!nodo) return;
    editor.chain().focus().setTextSelection(blk.pos + 1).run();
    fn(editor.chain().focus()).run();
    setMenu(false);
  };
  const convertible = CONVERTIBLES.includes(blk.tipo);

  return (
    <div className="ed-asa" style={{ top: blk.top }} contentEditable={false}>
      <button type="button" className="ed-asa-boton" aria-label="Agregar un bloque debajo" title="Agregar debajo (abre el menú «/»)" onClick={agregarDebajo}>
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        ref={asaRef}
        type="button"
        className="ed-asa-boton is-agarre"
        aria-label="Opciones del bloque. Arrástralo para moverlo"
        title="Arrastra para mover · clic para más opciones"
        aria-haspopup="menu"
        aria-expanded={menu}
        draggable
        onDragStart={alArrastrar}
        onDragEnd={() => setBlk(null)}
        onClick={() => setMenu((v) => !v)}
      >
        <GripVertical className="h-4 w-4" aria-hidden="true" />
      </button>
      {menu && (
        <div ref={menuRef} className="ed-flotante left-14 top-0 w-60" role="menu" aria-label="Opciones del bloque">
          <OpcionMenu icon={ArrowUp} atajo="Alt+Mayús+↑" onClick={() => { moverBloque(editor, blk.pos, -1); setMenu(false); setBlk(null); }}>Mover arriba</OpcionMenu>
          <OpcionMenu icon={ArrowDown} atajo="Alt+Mayús+↓" onClick={() => { moverBloque(editor, blk.pos, 1); setMenu(false); setBlk(null); }}>Mover abajo</OpcionMenu>
          <OpcionMenu icon={Copy} onClick={() => { duplicarBloque(editor, blk.pos); setMenu(false); }}>Duplicar</OpcionMenu>
          {convertible && (
            <>
              <p className="ed-menu-titulo">Convertir en</p>
              <OpcionMenu icon={Pilcrow} onClick={() => convertir((c) => c.clearNodes())}>Texto normal</OpcionMenu>
              <OpcionMenu icon={Heading2} onClick={() => convertir((c) => c.setHeading({ level: 2 }))}>Título 1</OpcionMenu>
              <OpcionMenu icon={Heading3} onClick={() => convertir((c) => c.setHeading({ level: 3 }))}>Título 2</OpcionMenu>
              <OpcionMenu icon={List} onClick={() => convertir((c) => c.toggleBulletList())}>Lista con viñetas</OpcionMenu>
              <OpcionMenu icon={ListOrdered} onClick={() => convertir((c) => c.toggleOrderedList())}>Lista numerada</OpcionMenu>
              <OpcionMenu icon={Quote} onClick={() => convertir((c) => c.toggleBlockquote())}>Cita</OpcionMenu>
            </>
          )}
          <div className="my-1 border-t border-[var(--aula-border)]" />
          <OpcionMenu icon={Trash2} peligro onClick={() => { borrarBloque(editor, blk.pos); setMenu(false); setBlk(null); }}>Quitar</OpcionMenu>
        </div>
      )}
    </div>
  );
}
