/**
 * Bloque que Docs no edita y conserva tal cual: una experiencia de clase,
 * un tipo que el editor todavía no conoce o un texto con un formato que
 * no se podría editar sin cambiarlo. Se puede mover, duplicar o quitar,
 * ver cómo queda y, si es texto, convertirlo en texto editable.
 */
import { useState } from 'react';
import { NodeViewWrapper } from '@tiptap/react';
import {
  ArrowDown, ArrowUp, ChevronDown, ChevronRight, ExternalLink, Lock, Trash2, Type,
} from 'lucide-react';
import { BlockView } from '../../../aula/blocks/BlockView';
import { BLOCK_META } from '../../../aula/blocks/meta';
import { ConfirmDialog } from '../../../aula/ui/Dialog';
import { urlDelSitio } from '../../lib/estructura';
import { nodosDesdeHtml } from '../conversion';
import { useEditorDeClaseOpcional } from '../estado/contexto';
import { borrarPorClave, moverBloque } from '../acciones';
import { ListaDeProblemas } from './VistaDeBloque';

function resumen(bloque) {
  const d = bloque?.data || {};
  if (bloque?.type === 'experiencia') {
    const secciones = (d.secciones || []).length;
    const conceptos = (d.conceptos || []).length;
    return [d.gancho?.titulo, secciones && `${secciones} ${secciones === 1 ? 'sección' : 'secciones'}`, conceptos && `${conceptos} conceptos`].filter(Boolean).join(' · ');
  }
  if (bloque?.type === 'texto') return 'Texto con un formato que el editor conserva sin tocar.';
  return d.title || d.text || '';
}

export default function VistaConservado({ node, editor, getPos, selected }) {
  const ctx = useEditorDeClaseOpcional();
  const [abierto, setAbierto] = useState(false);
  const [convertir, setConvertir] = useState(false);
  const bloque = node.attrs.bloque || { type: 'desconocido', data: {} };
  const meta = BLOCK_META[bloque.type];
  const Icono = meta?.icon || Lock;
  const soloLectura = !editor.isEditable;
  const clave = node.attrs.clave;
  const problemas = ctx?.problemasDe?.(clave) || [];
  const pos = () => (typeof getPos === 'function' ? getPos() : null);
  const enClasico = ctx?.permisos?.publicar && ctx?.courseId && ctx?.lessonId
    ? urlDelSitio(`/aula/admin/cursos/${ctx.courseId}/clases/${ctx.lessonId}`)
    : null;

  const aTexto = () => {
    const p = pos();
    if (p === null || p === undefined) return;
    const nodos = nodosDesdeHtml(bloque.data?.html || '', editor.schema).map((j) => editor.schema.nodeFromJSON(j));
    if (!nodos.length) return;
    // El primer nodo conserva el bloque del Aula (se actualiza el mismo, no se crea otro).
    const primero = nodos[0].type.create({ ...nodos[0].attrs, blockId: node.attrs.blockId ?? null, ...(nodos[0].type.name === 'heading' ? { enTexto: true } : {}) }, nodos[0].content, nodos[0].marks);
    nodos[0] = primero;
    editor.view.dispatch(editor.state.tr.replaceWith(p, p + node.nodeSize, nodos));
    editor.view.focus();
  };

  return (
    <NodeViewWrapper className={`ed-conservado ${selected ? 'is-seleccionado' : ''}`} data-tipo={bloque.type}>
      <div contentEditable={false}>
        <div className="ed-conservado-cabeza">
          <span className="ed-conservado-icono"><Icono className="h-4 w-4" aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[var(--aula-text)]">
              {meta?.label || `Bloque «${bloque.type}»`}
              <span className="ed-conservado-sello"><Lock className="h-3 w-3" aria-hidden="true" />Se conserva tal cual</span>
            </p>
            {resumen(bloque) && <p className="truncate text-xs text-[var(--aula-muted)]">{resumen(bloque)}</p>}
          </div>
          <button type="button" className="ed-boton-sec" aria-expanded={abierto} onClick={() => setAbierto((v) => !v)}>
            {abierto ? <ChevronDown className="h-4 w-4" aria-hidden="true" /> : <ChevronRight className="h-4 w-4" aria-hidden="true" />}
            {abierto ? 'Ocultar' : 'Ver cómo queda'}
          </button>
        </div>
        <p className="ed-conservado-nota">
          {bloque.type === 'experiencia'
            ? 'Esta experiencia de clase se edita en el editor clásico del Aula. Aquí la puedes mover o quitar; su contenido no cambia al guardar.'
            : bloque.type === 'texto'
              ? 'Este texto trae un formato que el editor no puede editar sin cambiarlo (por ejemplo, una tabla con encabezado o una lista de definiciones). Al guardar queda igual.'
              : 'Este tipo de bloque no se edita en Docs. Al guardar queda igual.'}
        </p>
        {!soloLectura && (
          <div className="ed-conservado-acciones">
            {bloque.type === 'texto' && (
              <button type="button" className="ed-boton-sec" onClick={() => setConvertir(true)}><Type className="h-4 w-4" aria-hidden="true" />Convertir en texto editable</button>
            )}
            {enClasico && bloque.type !== 'texto' && (
              <a className="ed-boton-sec" href={enClasico} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4" aria-hidden="true" />Abrir en el editor clásico</a>
            )}
            <span className="flex-1" />
            <button type="button" className="ed-boton-icono" aria-label="Mover arriba" title="Mover arriba" onClick={() => moverBloque(editor, pos(), -1)}><ArrowUp className="h-4 w-4" aria-hidden="true" /></button>
            <button type="button" className="ed-boton-icono" aria-label="Mover abajo" title="Mover abajo" onClick={() => moverBloque(editor, pos(), 1)}><ArrowDown className="h-4 w-4" aria-hidden="true" /></button>
            <button type="button" className="ed-boton-icono is-peligro" aria-label="Quitar este bloque" title="Quitar este bloque" onClick={() => borrarPorClave(editor, clave)}><Trash2 className="h-4 w-4" aria-hidden="true" /></button>
          </div>
        )}
        {abierto && (
          <div className="ed-conservado-vista">
            <BlockView block={{ id: node.attrs.blockId, type: bloque.type, data: bloque.data || {}, allowDownload: Boolean(bloque.allowDownload) }} files={ctx?.archivos} modoAutoria />
          </div>
        )}
      </div>
      <ListaDeProblemas problemas={problemas} avisos={[]} soloLectura />
      <ConfirmDialog
        open={convertir}
        onClose={() => setConvertir(false)}
        onConfirm={async () => { aTexto(); setConvertir(false); }}
        title="Convertir en texto editable"
        confirmLabel="Convertir"
      >
        <p className="text-sm leading-relaxed text-[var(--aula-muted)]">
          El texto queda editable en la hoja. Lo que el editor no maneja (encabezados de tabla, listas de definiciones, abreviaturas…) se convierte en texto normal. Puedes deshacerlo con Ctrl+Z.
        </p>
      </ConfirmDialog>
    </NodeViewWrapper>
  );
}
