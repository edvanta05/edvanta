/** Extensiones propias de TipTap para las etiquetas que StarterKit no trae. */
import { Extension, Mark, Node, mergeAttributes, NodeViewWrapper, ReactNodeViewRenderer } from '@tiptap/react';
import { Plugin } from '@tiptap/pm/state';
import { useCitas } from '../citas';
import { conMarcas, conNodos, conSuperindices, docAPlano } from './marcas';
import { limpiar } from '../limpiar';

function VistaDeCita({ node, selected }) {
  const { numeros, referencias } = useCitas();
  const ref = referencias.get(node.attrs.id);
  return (
    <NodeViewWrapper as="sup" className={`ed-cita ${selected ? 'es-activa' : ''} ${ref?.estado === 'retractada' || ref?.estado === 'no_encontrada' ? 'es-mala' : ''}`} title={ref?.cita || 'Fuente de la biblioteca'} contentEditable={false}>
      {numeros.get(node.attrs.id) ?? '·'}
    </NodeViewWrapper>
  );
}
export const Cita = Node.create({
  name: 'cita', group: 'inline', inline: true, atom: true, selectable: true, draggable: false,
  addAttributes() { return { id: { default: 0, parseHTML: (el) => Number(el.getAttribute('data-cita')) || 0, renderHTML: (a) => ({ 'data-cita': a.id }) } }; },
  parseHTML() { return [{ tag: 'span[data-cita]' }]; },
  renderHTML({ HTMLAttributes }) { return ['span', HTMLAttributes]; },
  renderText({ node }) { return `[@${node.attrs.id}]`; },
  addNodeView() { return ReactNodeViewRenderer(VistaDeCita); },
});

function VistaFija({ node, selected }) {
  const { numeros } = useCitas();
  return (
    <NodeViewWrapper className={`ed-fijo ${selected ? 'es-activa' : ''}`} contentEditable={false}>
      {/* eslint-disable-next-line react/no-danger */}
      <div className="aula-prose" dangerouslySetInnerHTML={{ __html: conSuperindices(limpiar(node.attrs.html), numeros) }} />
      <p className="ed-fijo-nota">Se conserva como está. Para cambiarla, usa «Separar en bloques» en el menú del bloque.</p>
    </NodeViewWrapper>
  );
}
/** Tablas y listas de definiciones dentro de un texto: se muestran y se guardan sin tocarlas. */
export const Fijo = Node.create({
  name: 'fijo', group: 'block', atom: true, selectable: true,
  addAttributes() { return { html: { default: '', renderHTML: () => ({}) } }; },
  parseHTML() { return ['table', 'dl'].map((tag) => ({ tag, priority: 100, getAttrs: (el) => ({ html: conMarcas(el.outerHTML) }) })); },
  renderHTML({ node }) {
    const caja = document.createElement('div');
    caja.innerHTML = conNodos(limpiar(node.attrs.html));
    return caja.firstElementChild || ['p', ''];
  },
  addNodeView() { return ReactNodeViewRenderer(VistaFija); },
});

const marca = (name, tag, extra = {}) => Mark.create({
  name, parseHTML: () => [{ tag }], renderHTML: ({ HTMLAttributes }) => [tag, mergeAttributes(HTMLAttributes), 0],
  addCommands() { return { [`alternar${name}`]: () => ({ commands }) => commands.toggleMark(name) }; }, ...extra,
});
export const Superindice = marca('superindice', 'sup', { excludes: 'subindice' });
export const Subindice = marca('subindice', 'sub', { excludes: 'superindice' });
export const Resaltado = marca('resaltado', 'mark');
export const Pequeno = marca('pequeno', 'small');
export const Sigla = marca('sigla', 'abbr', { addAttributes() { return { title: { default: null } }; } });

/** No deja pasar de `max` y avisa, en vez de que el servidor recorte en silencio. */
export const Limite = Extension.create({
  name: 'limite',
  addOptions() { return { max: 0, alPasar: () => {} }; },
  addProseMirrorPlugins() {
    const { max, alPasar } = this.options;
    return max ? [new Plugin({ filterTransaction: (tr, estado) => {
      if (!tr.docChanged || tr.getMeta('externo')) return true;
      const n = docAPlano(tr.doc).length;
      if (n <= max || n < docAPlano(estado.doc).length) return true;
      alPasar(n);
      return false;
    } })] : [];
  },
});
