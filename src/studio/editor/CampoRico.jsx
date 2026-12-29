/**
 * Campo de texto de Studio: con formato (HTML) o plano. Las citas se
 * guardan como [@id] y se ven como su número.
 *
 * Mientras nadie lo toca se dibuja como texto quieto: un artículo de
 * doscientos bloques no monta doscientos editores.
 */
import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { EditorContent, useEditor, useEditorState } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { DOMSerializer, Fragment } from '@tiptap/pm/model';
import { Placeholder } from '@tiptap/extensions';
import {
  Bold, Code, Highlighter, Italic, Link2, List, ListOrdered, Quote, RemoveFormatting, SquareCode, Strikethrough, Subscript, Superscript, TextQuote,
  Underline as IconoSubrayado, Unlink,
} from 'lucide-react';
import { enlaceSeguro } from '../../../api/lib/estudio/documento.js';
import { Button } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import { TextInput } from '../../aula/ui/Form';
import { useCitas } from './citas';
import { conSuperindices, docAPlano, paraEditar, paraGuardar, planoAHtml, planoAVista } from './campos/marcas';
import { Cita, Fijo, Limite, Pequeno, Resaltado, Sigla, Subindice, Superindice } from './campos/nodos';
import { limpiar } from './limpiar';
import './editor.css';

const extensiones = ({ plano, max, alPasar, sugerencia }) => (plano
  ? [StarterKit.configure({ heading: false, bold: false, italic: false, strike: false, underline: false, code: false, codeBlock: false, blockquote: false, bulletList: false, orderedList: false, listItem: false, listKeymap: false, horizontalRule: false, link: false, trailingNode: false }),
    Limite.configure({ max, alPasar }), Placeholder.configure({ placeholder: sugerencia, showOnlyCurrent: false }), Cita]
  : [StarterKit.configure({ heading: { levels: [2, 3, 4, 5, 6] }, trailingNode: false, link: { openOnClick: false, autolink: true, defaultProtocol: 'https', protocols: ['http', 'https', 'mailto', 'tel'], isAllowedUri: (u) => Boolean(enlaceSeguro(u)), HTMLAttributes: { target: null, rel: null } } }),
    Placeholder.configure({ placeholder: sugerencia }), Cita, Fijo, Superindice, Subindice, Resaltado, Pequeno, Sigla]);

function Boton({ icono: Icono, nombre, activo, onClick, children, ...resto }) {
  return (
    <button type="button" title={nombre} aria-label={nombre} aria-pressed={activo} onMouseDown={(e) => e.preventDefault()} onClick={onClick} className={`ed-boton ${activo ? 'es-activo' : ''}`} {...resto}>
      {Icono && <Icono className="h-4 w-4" aria-hidden="true" />}{children}
    </button>
  );
}

function DialogoEnlace({ inicial, onCerrar, onGuardar }) {
  const [url, setUrl] = useState(inicial || '');
  const [error, setError] = useState(null);
  const guardar = (e) => {
    e.preventDefault(); e.stopPropagation();
    const u = enlaceSeguro(url.trim());
    if (u) onGuardar(u); else setError('Escribe una dirección completa (https://…) o una ruta del sitio (/vademecum/…).');
  };
  return (
    <Modal open onClose={onCerrar} title="Enlace" size="sm" footer={<><Button variant="ghost" onClick={onCerrar}>Cancelar</Button><Button type="submit" form="ed-enlace">Aplicar</Button></>}>
      <form id="ed-enlace" onSubmit={guardar} noValidate><TextInput label="Dirección" value={url} error={error} onChange={(e) => setUrl(e.target.value)} placeholder="https://… o /vademecum/…" data-autofocus /></form>
    </Modal>
  );
}

const NIVELES = [['p', 'Párrafo'], ['2', 'Título H2'], ['3', 'Título H3'], ['4', 'Título H4'], ['5', 'Título H5'], ['6', 'Título H6']];

function Barra({ editor, id, plano, onCitar, onEnlace }) {
  const e = useEditorState({ editor, selector: ({ editor: x }) => ({
    negrita: x.isActive('bold'), cursiva: x.isActive('italic'), subrayado: x.isActive('underline'), tachado: x.isActive('strike'), codigo: x.isActive('code'),
    sup: x.isActive('superindice'), sub: x.isActive('subindice'), marca: x.isActive('resaltado'), vinetas: x.isActive('bulletList'), numeros: x.isActive('orderedList'),
    cita: x.isActive('blockquote'), pre: x.isActive('codeBlock'), enlace: x.isActive('link'), nivel: x.isActive('heading') ? String(x.getAttributes('heading').level) : 'p',
  }) });
  const con = (fn) => () => fn(editor.chain().focus()).run();
  if (plano) return onCitar ? <div className="ed-barra es-corta" role="toolbar" aria-label="Citar" aria-controls={id}><Boton icono={TextQuote} nombre="Citar una fuente" onClick={onCitar}><span>Citar</span></Boton></div> : null;
  return (
    <div className="ed-barra" role="toolbar" aria-label="Formato del texto" aria-controls={id}>
      <select aria-label="Tipo de párrafo" value={e.nivel} onChange={(ev) => (ev.target.value === 'p' ? editor.chain().focus().setParagraph().run() : editor.chain().focus().setHeading({ level: Number(ev.target.value) }).run())}>
        {NIVELES.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
      <Boton icono={Bold} nombre="Negrita" activo={e.negrita} onClick={con((c) => c.toggleBold())} />
      <Boton icono={Italic} nombre="Cursiva" activo={e.cursiva} onClick={con((c) => c.toggleItalic())} />
      <Boton icono={IconoSubrayado} nombre="Subrayado" activo={e.subrayado} onClick={con((c) => c.toggleUnderline())} />
      <Boton icono={Strikethrough} nombre="Tachado" activo={e.tachado} onClick={con((c) => c.toggleStrike())} />
      <Boton icono={Superscript} nombre="Superíndice" activo={e.sup} onClick={con((c) => c.toggleMark('superindice'))} />
      <Boton icono={Subscript} nombre="Subíndice" activo={e.sub} onClick={con((c) => c.toggleMark('subindice'))} />
      <Boton icono={Highlighter} nombre="Resaltar" activo={e.marca} onClick={con((c) => c.toggleMark('resaltado'))} />
      <span className="ed-raya" aria-hidden="true" />
      <Boton icono={List} nombre="Lista con viñetas" activo={e.vinetas} onClick={con((c) => c.toggleBulletList())} />
      <Boton icono={ListOrdered} nombre="Lista numerada" activo={e.numeros} onClick={con((c) => c.toggleOrderedList())} />
      <Boton icono={Quote} nombre="Cita textual" activo={e.cita} onClick={con((c) => c.toggleBlockquote())} />
      <Boton icono={Code} nombre="Código" activo={e.codigo} onClick={con((c) => c.toggleCode())} />
      <Boton icono={SquareCode} nombre="Bloque de código" activo={e.pre} onClick={con((c) => c.toggleCodeBlock())} />
      <span className="ed-raya" aria-hidden="true" />
      <Boton icono={Link2} nombre="Enlace" activo={e.enlace} onClick={onEnlace} />
      {e.enlace && <Boton icono={Unlink} nombre="Quitar el enlace" onClick={con((c) => c.extendMarkRange('link').unsetLink())} />}
      <Boton icono={RemoveFormatting} nombre="Quitar el formato" onClick={con((c) => c.unsetAllMarks().clearNodes())} />
      {onCitar && <Boton icono={TextQuote} nombre="Citar una fuente" onClick={onCitar}><span>Citar</span></Boton>}
    </div>
  );
}

function Editor({ id, valor, onChange, plano, unaLinea, max, etiqueta, describe, invalido, alto, sugerencia, punto, onBarra, onPegarBloques, onPegarTexto, onLimite }) {
  const { pedirCita } = useCitas();
  const [enlace, setEnlace] = useState(null);
  const emitido = useRef(valor || '');
  const vivo = useRef({});
  vivo.current = { onChange, onBarra, onPegarBloques, onPegarTexto, onLimite };
  const aHtml = plano ? planoAHtml : paraEditar;
  const leer = useCallback((ed) => (plano ? docAPlano(ed.state.doc).replace(unaLinea ? /\s*\n\s*/g : /$^/, ' ') : ed.isEmpty ? '' : paraGuardar(ed.getHTML())), [plano, unaLinea]);

  const editor = useEditor({
    extensions: extensiones({ plano, max, sugerencia, alPasar: (n) => vivo.current.onLimite(n) }),
    content: aHtml(valor || ''),
    editorProps: {
      attributes: { id, role: 'textbox', 'aria-multiline': String(!unaLinea), 'aria-label': etiqueta, class: `ed-texto ${plano ? '' : 'aula-prose'}`, style: `min-height:${alto}px` },
      handleKeyDown: (vista, ev) => {
        if (unaLinea && ev.key === 'Enter') { ev.preventDefault(); return true; }
        if (ev.key === '/' && vivo.current.onBarra && !ev.ctrlKey && !ev.metaKey) {
          const { $from, empty } = vista.state.selection;
          if (!empty || $from.depth !== 1 || $from.parent.type.name !== 'paragraph' || $from.parent.content.size) return false;
          ev.preventDefault();
          const doc = edRef.current.getJSON();
          const i = $from.index(0);
          const trozo = (nodos) => { const h = nodos.length ? paraGuardar(generar(edRef.current, nodos)) : ''; return h.replace(/<p><\/p>/g, '') ? h : ''; };
          vivo.current.onBarra({ antes: trozo(doc.content.slice(0, i)), despues: trozo(doc.content.slice(i + 1)) });
          return true;
        }
        return false;
      },
      handlePaste: (vista, ev) => {
        const html = ev.clipboardData?.getData('text/html') || '';
        const texto = ev.clipboardData?.getData('text/plain') || '';
        if (vivo.current.onPegarTexto?.(texto)) { ev.preventDefault(); return true; }
        if (vivo.current.onPegarBloques && /<(table|h[1-6]|img|figure|details)[\s>]/i.test(html) && vivo.current.onPegarBloques(html)) { ev.preventDefault(); return true; }
        return false;
      },
      transformPastedHTML: (html) => paraEditar(html),
    },
    onUpdate: ({ editor: ed }) => { const v = leer(ed); if (v === emitido.current) return; emitido.current = v; vivo.current.onLimite(0); vivo.current.onChange(v); },
  });
  const edRef = useRef(editor);
  edRef.current = editor;

  // Entra donde se hizo clic; con el teclado, al final.
  // En el mismo instante (commands.focus espera un cuadro): lo que se teclea al entrar no se pierde.
  useLayoutEffect(() => {
    if (!editor) return;
    const p = punto && editor.view.posAtCoords(punto);
    editor.commands.setTextSelection(p ? p.pos : editor.state.doc.content.size);
    editor.view.focus();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor]);
  // Un cambio que no salió de aquí (deshacer, IA, otra versión) se refleja. En el
  // mismo dibujado: un efecto diferido llega tarde y pisa lo que se tecleó entretanto.
  useLayoutEffect(() => {
    if (!editor || (valor || '') === emitido.current) return;
    emitido.current = valor || '';
    editor.chain().setMeta('externo', true).setContent(aHtml(valor || ''), { emitUpdate: false }).run();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valor, editor]);
  useEffect(() => { const d = editor?.view.dom; if (!d) return; if (invalido) d.setAttribute('aria-invalid', 'true'); else d.removeAttribute('aria-invalid'); if (describe) d.setAttribute('aria-describedby', describe); }, [editor, invalido, describe]);

  if (!editor) return null;
  const citar = pedirCita && (async () => {
    const donde = editor.state.selection.to;
    const ref = await pedirCita();
    if (ref) editor.chain().focus().insertContentAt(donde, { type: 'cita', attrs: { id: Number(ref) } }).run();
  });
  return (
    <>
      <Barra editor={editor} id={id} plano={plano} onCitar={citar || null} onEnlace={() => setEnlace(editor.getAttributes('link').href || '')} />
      <EditorContent editor={editor} />
      {enlace !== null && <DialogoEnlace inicial={enlace} onCerrar={() => setEnlace(null)} onGuardar={(href) => {
        setEnlace(null);
        const c = editor.chain().focus();
        if (editor.state.selection.empty && !editor.isActive('link')) c.insertContent({ type: 'text', text: href, marks: [{ type: 'link', attrs: { href } }] }).run();
        else c.extendMarkRange('link').setLink({ href }).run();
      }} />}
    </>
  );
}
/** HTML de unos nodos sueltos del documento. */
function generar(editor, nodos) {
  const caja = document.createElement('div');
  caja.appendChild(DOMSerializer.fromSchema(editor.schema).serializeFragment(Fragment.fromJSON(editor.schema, nodos)));
  return caja.innerHTML;
}

export default function CampoRico({
  etiqueta, valor, onChange, plano = false, max = 0, filas = plano ? 1 : 3, ayuda, error, soloLectura = false, obligatorio = false, sinEtiqueta = false, sugerencia, variante = '', onBarra, onPegarBloques, onPegarTexto,
}) {
  const id = useId();
  const { numeros } = useCitas();
  const [activo, setActivo] = useState(false);
  const [exceso, setExceso] = useState(0);
  const punto = useRef(null);
  const unaLinea = plano && filas === 1;
  const vista = useMemo(() => (activo ? '' : plano ? planoAVista(valor, numeros) : conSuperindices(limpiar(valor), numeros)), [activo, plano, valor, numeros]);
  const sug = sugerencia ?? (plano ? '' : onBarra ? 'Escribe, o presiona / para insertar un bloque' : 'Escribe aquí…');
  const mal = error || (exceso ? `Máximo ${max.toLocaleString('es-CO')} caracteres; con ese cambio serían ${exceso.toLocaleString('es-CO')}.` : null);
  const describe = mal ? `${id}-e` : ayuda ? `${id}-a` : undefined;
  const alto = Math.max(1, filas) * 24 + 14;
  const largo = String(valor || '').length;
  return (
    <div className={`ed-campo ${variante && `es-${variante}`} ${unaLinea ? 'es-linea' : ''}`}>
      {etiqueta && !sinEtiqueta && <div className="ed-etiqueta"><label htmlFor={id} onClick={() => !soloLectura && setActivo(true)}>{etiqueta}{obligatorio && <span aria-hidden="true" className="text-[var(--aula-danger)]"> *</span>}</label>{plano && max > 0 && largo > max * 0.8 && <span className="ed-cuenta">{largo}/{max}</span>}</div>}
      <div className={`ed-caja ${mal ? 'es-error' : ''} ${soloLectura ? 'es-quieta' : ''}`}>
        {activo && !soloLectura
          ? <Editor {...{ id, valor, onChange, plano, unaLinea, max, describe, alto, onBarra, onPegarBloques, onPegarTexto }} etiqueta={etiqueta || 'Texto'} invalido={Boolean(mal)} sugerencia={sug} punto={punto.current} onLimite={setExceso} />
          : (
            <div id={id} role="textbox" tabIndex={soloLectura ? -1 : 0} aria-readonly={soloLectura || undefined} aria-multiline={!unaLinea} aria-label={etiqueta || 'Texto'} aria-describedby={describe} aria-invalid={mal ? true : undefined}
              data-vacio={!vista && !soloLectura ? sug : undefined} className={`ed-texto ${plano ? '' : 'aula-prose'}`} style={{ minHeight: alto }}
              onPointerDown={(e) => { punto.current = { left: e.clientX, top: e.clientY }; }} onFocus={() => !soloLectura && flushSync(() => setActivo(true))}
              // eslint-disable-next-line react/no-danger
              dangerouslySetInnerHTML={{ __html: vista }} />
          )}
      </div>
      {mal ? <p id={`${id}-e`} role="alert" className="ed-error">{mal}</p> : ayuda && <p id={`${id}-a`} className="ed-ayuda">{ayuda}</p>}
    </div>
  );
}
