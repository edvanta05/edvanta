/**
 * Menús que flotan sobre la hoja:
 * - MenuFlotante: aparece al seleccionar texto (formato rápido, vínculo, comentario).
 * - MenuDeBarra: lo que se puede insertar al escribir «/».
 */
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { useEditorState } from '@tiptap/react';
import { BubbleMenu } from '@tiptap/react/menus';
import { NodeSelection } from '@tiptap/pm/state';
import {
  Bold, Heading2, Heading3, Highlighter, Italic, Link2, MessageSquarePlus, RemoveFormatting, Strikethrough, Type, Underline,
} from 'lucide-react';
import { PALETA_RESALTADO, PALETA_TEXTO } from '../../../aula/ui/formatoPermitido';
import { BotonCinta, Desplegable, Paleta } from './piezas';

export function MenuFlotante({ editor, acciones }) {
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e.isActive('bold'),
      italic: e.isActive('italic'),
      underline: e.isActive('underline'),
      strike: e.isActive('strike'),
      link: e.isActive('link'),
      h2: e.isActive('heading', { level: 2 }),
      h3: e.isActive('heading', { level: 3 }),
      color: e.getAttributes('textStyle').color || null,
    }),
  }) || {};
  const c = () => editor.chain().focus();
  return (
    <BubbleMenu
      editor={editor}
      options={{ placement: 'top', offset: 8 }}
      shouldShow={({ editor: e, state, from, to }) => {
        if (!e.isEditable || from === to) return false;
        if (state.selection instanceof NodeSelection) return false;
        if (e.isActive('codeBlock')) return false;
        return state.doc.textBetween(from, to, ' ').trim().length > 0;
      }}
      className="ed-menu-flotante"
      role="toolbar"
      aria-label="Formato del texto seleccionado"
    >
      <BotonCinta icon={Bold} label="Negrita" atajo="Ctrl+B" activo={s.bold} onClick={() => c().toggleBold().run()} />
      <BotonCinta icon={Italic} label="Cursiva" atajo="Ctrl+I" activo={s.italic} onClick={() => c().toggleItalic().run()} />
      <BotonCinta icon={Underline} label="Subrayado" atajo="Ctrl+U" activo={s.underline} onClick={() => c().toggleUnderline().run()} />
      <BotonCinta icon={Strikethrough} label="Tachado" activo={s.strike} onClick={() => c().toggleStrike().run()} />
      <span className="ed-sep" aria-hidden="true" />
      <BotonCinta icon={Heading2} label="Título 1" atajo="Ctrl+Alt+1" activo={s.h2} onClick={() => c().toggleHeading({ level: 2 }).run()} />
      <BotonCinta icon={Heading3} label="Título 2" atajo="Ctrl+Alt+2" activo={s.h3} onClick={() => c().toggleHeading({ level: 3 }).run()} />
      <span className="ed-sep" aria-hidden="true" />
      <Desplegable icon={Type} label="Color del texto" muestra={s.color || undefined}>
        {(cerrar) => (
          <Paleta titulo="Color del texto" colores={PALETA_TEXTO} actual={s.color}
            onElegir={(v) => { c().ponerColor(v).run(); cerrar(); }} onQuitar={() => { c().quitarColor().run(); cerrar(); }} />
        )}
      </Desplegable>
      <Desplegable icon={Highlighter} label="Resaltar">
        {(cerrar) => (
          <Paleta titulo="Color de resaltado" colores={PALETA_RESALTADO} etiquetaQuitar="Sin resaltado"
            onElegir={(v) => { c().setHighlight({ color: v }).run(); cerrar(); }} onQuitar={() => { c().unsetHighlight().run(); cerrar(); }} />
        )}
      </Desplegable>
      <BotonCinta icon={Link2} label={s.link ? 'Editar el vínculo' : 'Vínculo'} atajo="Ctrl+K" activo={s.link} onClick={() => acciones.vinculo?.()} />
      <BotonCinta icon={RemoveFormatting} label="Borrar formato" atajo="Ctrl+Espacio" onClick={() => c().unsetAllMarks().run()} />
      <span className="ed-sep" aria-hidden="true" />
      <BotonCinta icon={MessageSquarePlus} label="Comentar" atajo="Ctrl+Alt+M" texto="Comentar" className="!w-auto px-2" onClick={() => acciones.comentar?.()} />
    </BubbleMenu>
  );
}

export function MenuDeBarra({ almacen }) {
  const estado = useSyncExternalStore(almacen.suscribir, almacen.leer, () => null);
  const lista = useRef(null);
  const [pos, setPos] = useState(null);

  useLayoutEffect(() => {
    if (!estado?.rect) { setPos(null); return; }
    const r = estado.rect;
    // Abajo del cursor, como en Word; arriba solo si abajo no caben ni 240 px.
    const ideal = Math.min(380, Math.round(window.innerHeight * 0.55));
    const debajo = window.innerHeight - r.bottom - 14;
    const encima = r.top - 14;
    const abajo = debajo >= Math.min(ideal, 240) || debajo >= encima;
    const alto = Math.max(160, Math.min(ideal, abajo ? debajo : encima));
    setPos({
      left: Math.max(8, Math.min(r.left, window.innerWidth - 340)),
      top: abajo ? r.bottom + 6 : Math.max(8, r.top - alto - 6),
      maxHeight: alto,
    });
  }, [estado?.rect]);

  useEffect(() => {
    lista.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [estado?.indice]);

  if (!estado || !pos) return null;
  let grupo = null;
  return createPortal(
    <div className="aula-root ed-raiz-flotante">
      <div
        ref={lista}
        className="ed-menu-barra"
        style={{ left: pos.left, top: pos.top, maxHeight: pos.maxHeight }}
        role="listbox"
        aria-label="Insertar"
        id="ed-menu-barra"
      >
        {estado.items.length === 0 && <p className="px-3 py-2 text-sm text-[var(--aula-muted)]">Nada coincide con «{estado.consulta}».</p>}
        {estado.items.map((it, i) => {
          const cabecera = it.grupo !== grupo ? it.grupo : null;
          grupo = it.grupo;
          const Icono = it.icono;
          return (
            <div key={it.id}>
              {cabecera && <p className="ed-menu-barra-grupo" aria-hidden="true">{cabecera}</p>}
              <button
                type="button"
                role="option"
                aria-selected={i === estado.indice}
                className={`ed-menu-barra-item ${i === estado.indice ? 'is-actual' : ''}`}
                onMouseDown={(e) => { e.preventDefault(); estado.elegir(it); }}
                onMouseEnter={() => almacen.poner({ ...estado, indice: i })}
              >
                <span className="ed-menu-barra-icono"><Icono className="h-4 w-4" aria-hidden="true" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{it.etiqueta}</span>
                  <span className="block truncate text-xs text-[var(--aula-muted)]">{it.descripcion}</span>
                </span>
                {it.atajo && <kbd className="ed-kbd">{it.atajo}</kbd>}
              </button>
            </div>
          );
        })}
      </div>
    </div>,
    document.body,
  );
}
