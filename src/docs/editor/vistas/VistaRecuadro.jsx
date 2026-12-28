/**
 * Recuadro destacado (bloque `destacado`) con su contenido editable dentro.
 * Se ve como en el Aula; arriba se elige el tono y se escribe el título.
 */
import { NodeViewContent, NodeViewWrapper } from '@tiptap/react';
import { Trash2 } from 'lucide-react';
import { CALLOUT } from '../../../aula/blocks/BlockView';
import { CALLOUT_TONES } from '../../../aula/blocks/meta';
import { useEditorDeClaseOpcional } from '../estado/contexto';
import { ListaDeProblemas } from './VistaDeBloque';

export default function VistaRecuadro({ node, updateAttributes, editor, deleteNode, selected }) {
  const ctx = useEditorDeClaseOpcional();
  const tono = CALLOUT[node.attrs.tono] ? node.attrs.tono : 'info';
  const estilo = CALLOUT[tono];
  const Icono = estilo.icon;
  const soloLectura = !editor.isEditable;
  const problemas = ctx?.problemasDe?.(node.attrs.clave) || [];
  return (
    <NodeViewWrapper as="aside" className={`ed-recuadro rounded-[var(--aula-radius-lg)] border ${estilo.box} ${selected ? 'is-seleccionado' : ''}`} data-tono={tono}>
      <div className="ed-recuadro-cabeza" contentEditable={false}>
        <Icono className={`h-5 w-5 shrink-0 ${estilo.text}`} aria-hidden="true" />
        {soloLectura ? (
          <p className={`text-sm font-bold ${estilo.text}`}>{node.attrs.titulo || estilo.label}</p>
        ) : (
          <>
            <input
              type="text"
              className={`ed-recuadro-titulo ${estilo.text}`}
              value={node.attrs.titulo || ''}
              placeholder={`${estilo.label} (título opcional)`}
              aria-label="Título del recuadro"
              maxLength={200}
              onChange={(e) => updateAttributes({ titulo: e.target.value })}
            />
            <select
              className="ed-recuadro-tono"
              value={tono}
              aria-label="Tipo de recuadro"
              onChange={(e) => updateAttributes({ tono: e.target.value })}
            >
              {CALLOUT_TONES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
            <button type="button" className="ed-boton-icono" aria-label="Quitar el recuadro" title="Quitar el recuadro" onClick={() => deleteNode()}>
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        )}
      </div>
      <NodeViewContent className="ed-recuadro-cuerpo" />
      <ListaDeProblemas problemas={problemas} avisos={[]} soloLectura />
    </NodeViewWrapper>
  );
}
