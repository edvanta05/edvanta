import DOMPurify from 'dompurify';
import { DOMParser as ProseParser } from '@tiptap/pm/model';
import { createContext, useContext, useEffect, useId, useMemo, useRef, useState } from 'react';
import { EditorContent, Node, NodeViewWrapper, ReactNodeViewRenderer, useEditor, useEditorState } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Placeholder } from '@tiptap/extensions';
import {
  ArrowDown, ArrowUp, Bold, BookMarked, CircleHelp, Eye, FileText, GripVertical, Heading3, Image,
  Italic, Link2, List, ListOrdered, Pencil, Plus, Quote, Redo2, Strikethrough,
  Table2, Trash2, Underline, Undo2, Unlink,
} from 'lucide-react';
import { agregarFuente, sumarCita } from '../../../api/lib/estudio/citas-de-clase.js';
import { caracteresDeExperiencia, leerExperiencia, parrafosDeDocumento } from '../../../api/lib/experiencia.js';
import { fileUrl } from '../api';
import { FileUploader } from '../ui/FileUploader';
import { BLOCK_ACCEPT } from './meta';
import ExperienciaDeClase from '../../components/experiencia/ExperienciaDeClase';

const Archivos = createContext({});
const caja = 'w-full min-w-0 rounded-lg border border-[var(--aula-border)] bg-[var(--aula-bg)] px-3 py-2 text-sm font-normal text-[var(--aula-text)] focus:ring-2 focus:ring-violet-400';
const boton = 'inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold transition-colors hover:bg-[var(--aula-primary-soft)] disabled:opacity-40';
const activo = 'bg-[var(--aula-primary-soft)] text-[var(--aula-primary)]';
const tenue = 'text-xs font-medium text-[var(--aula-muted)]';
const tipos = { imagen: 'Imagen', pdf: 'PDF', drive: 'Drive', tabla: 'Tabla', pausa: 'Pregunta' };
const piezas = ['figuras', 'pausas', 'acciones', 'presentaciones', 'ilustraciones', 'dialogos'];

function Boton({ nombre, icono: Icono, children, ...props }) {
  return <button type="button" title={nombre} aria-label={nombre} className={boton} {...props}>
    {Icono && <Icono size={16} aria-hidden="true" />}{children}
  </button>;
}

function Campo({ titulo, valor, cambiar, largo, max = 400, citar, ...props }) {
  const Control = largo ? 'textarea' : 'input';
  const zona = useRef(null);
  const campo = <label className="grid min-w-0 gap-1 text-sm font-semibold">
    {titulo}<Control ref={zona} className={caja} maxLength={max} value={valor ?? ''} onChange={e => cambiar(e.target.value)} {...props} />
  </label>;
  if (!citar) return campo;
  return <div className="grid gap-1">{campo}
    <Boton nombre={`Citar una fuente en «${titulo}»`} icono={BookMarked} className={boton + ' justify-self-start'} onClick={async () => {
      const pos = zona.current?.selectionEnd ?? String(valor || '').length;
      const n = await citar();
      if (!n) return;
      const texto = String(zona.current?.value ?? valor ?? '');
      const nuevo = sumarCita(texto.slice(0, pos), n) + texto.slice(pos);
      if (nuevo.length <= max) cambiar(nuevo);
    }}>Citar</Boton>
  </div>;
}

function Tabla({ filas, cambiar }) {
  const columnas = filas[0].length;
  return <div className="overflow-x-auto">
    <table className="w-full"><tbody>{filas.map((fila, i) =>
      <tr key={i}>{fila.map((v, j) => <td key={j} className="p-0.5">
        <input className={caja + (i ? '' : ' font-bold')} aria-label={`Fila ${i + 1}, columna ${j + 1}`}
          style={{ minWidth: '7rem' }} maxLength={240} value={v} placeholder={i ? 'Dato' : 'Encabezado'}
          onChange={e => cambiar(filas.map((f, k) => k === i ? f.map((c, l) => l === j ? e.target.value : c) : f))} />
      </td>)}</tr>)}</tbody></table>
    <div className="flex flex-wrap">
      <Boton nombre="Agregar fila" disabled={filas.length >= 16} onClick={() => cambiar([...filas, Array(columnas).fill('')])}>+ Fila</Boton>
      <Boton nombre="Agregar columna" disabled={columnas >= 6} onClick={() => cambiar(filas.map(f => [...f, '']))}>+ Columna</Boton>
      <Boton nombre="Quitar última fila" disabled={filas.length <= 2} onClick={() => cambiar(filas.slice(0, -1))}>− Fila</Boton>
      <Boton nombre="Quitar última columna" disabled={columnas <= 2} onClick={() => cambiar(filas.map(f => f.slice(0, -1)))}>− Columna</Boton>
    </div>
  </div>;
}

function Recurso({ node, updateAttributes, deleteNode, editor, getPos }) {
  const { files, onFile } = useContext(Archivos);
  const a = node.attrs;
  const esArchivo = ['imagen', 'pdf'].includes(a.tipo);
  const set = k => v => updateAttributes({ [k]: v });
  const pregunta = a.tipo === 'pausa';
  const mover = direccion => {
    const pos = getPos();
    if (typeof pos !== 'number') return;
    const { state, view } = editor;
    const punto = state.doc.resolve(pos);
    if (punto.depth !== 0) return;
    const vecino = direccion < 0 ? punto.nodeBefore : state.doc.resolve(pos + node.nodeSize).nodeAfter;
    if (!vecino) return;
    view.dispatch(state.tr.delete(pos, pos + node.nodeSize).insert(pos + direccion * vecino.nodeSize, node));
  };
  return <NodeViewWrapper className="not-prose my-5" contentEditable={false}>
    <div className="grid gap-3 rounded-xl border border-[var(--aula-border)] p-4" onKeyDown={e => e.stopPropagation()}>
      <div className="flex flex-wrap items-center gap-1">
        <span data-drag-handle="" draggable="true" className="cursor-grab p-1" title="Arrastra para mover"><GripVertical size={17} /></span>
        <strong className="mr-auto text-sm text-[var(--aula-primary)]">{tipos[a.tipo]}</strong>
        <Boton icono={ArrowUp} nombre="Subir recurso" onClick={() => mover(-1)} />
        <Boton icono={ArrowDown} nombre="Bajar recurso" onClick={() => mover(1)} />
        <Boton icono={Trash2} nombre="Quitar recurso" onClick={deleteNode} />
      </div>
      <Campo titulo={pregunta ? 'Pregunta de reflexión' : 'Título del recurso'} valor={a.titulo} cambiar={set('titulo')} max={300} />
      {esArchivo && <FileUploader label={`Subir ${tipos[a.tipo].toLowerCase()}`} purpose="contenido"
        context={{ accept: BLOCK_ACCEPT[a.tipo] }}
        value={a.fileId ? { id: a.fileId, name: files?.[a.fileId]?.name || 'Archivo de esta clase', size: files?.[a.fileId]?.size } : null}
        onChange={f => { if (f) onFile?.(f); set('fileId')(f ? Number(f.id) : null); }} />}
      {a.tipo === 'imagen' && <>
        {a.fileId && <img className="mx-auto max-h-80 max-w-full object-contain" alt={a.alt} src={fileUrl(a.fileId)} />}
        <Campo titulo="Texto alternativo" valor={a.alt} cambiar={set('alt')} max={350} />
      </>}
      {a.tipo === 'pdf' && <Campo titulo="Página inicial" type="number" min={1} max={9999} valor={a.pagina} cambiar={v => set('pagina')(Number(v))} />}
      {a.tipo === 'drive' && <Campo titulo="Enlace de vista previa de Google Drive" placeholder="https://drive.google.com/file/d/…/view" valor={a.url} cambiar={set('url')} max={2048} />}
      {a.tipo === 'tabla' && <Tabla filas={a.filas} cambiar={set('filas')} />}
      {pregunta
        ? <Campo largo titulo="Explicación que se revela al responder" valor={a.respuesta} cambiar={set('respuesta')} max={900} />
        : <Campo titulo="Fuente o referencia" valor={a.fuente} cambiar={set('fuente')} max={500} />}
    </div>
  </NodeViewWrapper>;
}

const Raiz = Node.create({ name: 'doc', topNode: true, content: '(block | material)+' });
const Material = Node.create({
  name: 'material', atom: true, draggable: true,
  addAttributes() {
    return Object.fromEntries(Object.entries({
      tipo: '', fileId: null, titulo: '', alt: '', pagina: 1, fuente: '', url: '', filas: [['', ''], ['', '']], respuesta: '',
    }).map(([k, v]) => [k, { default: v, rendered: false }]));
  },
  renderHTML({ node }) { return ['div', { 'data-material': '1' }, node.attrs.titulo || tipos[node.attrs.tipo]]; },
  addNodeView() { return ReactNodeViewRenderer(Recurso); },
});

export function documentoInicial(s) {
  return s.documento || { type: 'doc', content: s.parrafos.map(p => ({
    type: 'paragraph', content: p.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map(t => {
      const negrita = /^\*\*[^*]+\*\*$/.test(t);
      return negrita ? { type: 'text', text: t.slice(2, -2), marks: [{ type: 'bold' }] } : { type: 'text', text: t };
    }),
  })) };
}

function Herramientas({ editor, citar }) {
  const [enlace, setEnlace] = useState(null);
  const seleccion = useEditorState({ editor, selector: ({ editor: e }) => e ? {
    marcas: ['bold','italic','underline','strike','heading','bulletList','orderedList','blockquote','link'].filter(m => e.isActive(m)),
    deshacer: e.can().undo(), rehacer: e.can().redo(),
    interior: e.state.selection.$from.depth > 1 || !e.state.selection.empty,
  } : { marcas: [] } });
  if (!editor) return null;
  const formato = (nombre, icono, accion, tipo, disabled) => <Boton nombre={nombre} icono={icono} disabled={disabled}
    {...(tipo ? { 'aria-pressed': seleccion.marcas.includes(tipo) } : {})}
    className={boton + (seleccion.marcas.includes(tipo) ? ' ' + activo : '')}
    onMouseDown={e => e.preventDefault()} onClick={() => accion(editor.chain().focus()).run()} />;
  function insertar(tipo) {
    const fin = editor.state.selection.$from.end();
    const pos = editor.state.selection.from;
    const nodos = [{ type: 'material', attrs: { tipo } }];
    if (pos === fin) nodos.push({ type: 'paragraph' });
    editor.chain().focus().insertContent(nodos).run();
  }
  async function alCitar() {
    const { to, $to } = editor.state.selection;
    if (!$to.parent.isTextblock) return;
    const n = await citar();
    if (!n || to > editor.state.doc.content.size) return;
    const antes = editor.state.doc.textBetween(to - $to.parentOffset, to);
    const texto = sumarCita(antes, n);
    let i = 0;
    while (i < antes.length && antes[i] === texto[i]) i += 1;
    editor.chain().focus().insertContentAt({ from: to - (antes.length - i), to }, texto.slice(i)).run();
  }
  return <div className="border-b border-[var(--aula-border)] p-2">
    <div role="group" aria-label="Formato del texto" className="flex flex-wrap items-center">
      {formato('Deshacer', Undo2, c => c.undo(), null, !seleccion.deshacer)}
      {formato('Rehacer', Redo2, c => c.redo(), null, !seleccion.rehacer)}
      {formato('Subtítulo', Heading3, c => c.toggleHeading({ level: 3 }), 'heading')}
      {formato('Negrita', Bold, c => c.toggleBold(), 'bold')}
      {formato('Cursiva', Italic, c => c.toggleItalic(), 'italic')}
      {formato('Subrayado', Underline, c => c.toggleUnderline(), 'underline')}
      {formato('Tachado', Strikethrough, c => c.toggleStrike(), 'strike')}
      {formato('Viñetas', List, c => c.toggleBulletList(), 'bulletList')}
      {formato('Numeración', ListOrdered, c => c.toggleOrderedList(), 'orderedList')}
      {formato('Cita', Quote, c => c.toggleBlockquote(), 'blockquote')}
      <Boton nombre="Enlace" icono={Link2} onMouseDown={e => e.preventDefault()} onClick={() => setEnlace(editor.getAttributes('link').href || '')} />
      {formato('Quitar enlace', Unlink, c => c.unsetLink(), 'link', !seleccion.marcas.includes('link'))}
      {citar && <Boton nombre="Citar una fuente" icono={BookMarked} onMouseDown={e => e.preventDefault()} onClick={alCitar}>Citar</Boton>}
    </div>
    {enlace !== null && <div className="flex flex-wrap items-end gap-1 p-2">
      <Campo titulo="Dirección del enlace" valor={enlace} cambiar={setEnlace} placeholder="https://…" max={2048} />
      <Boton nombre="Aplicar enlace" disabled={!/^https?:\/\/[^\s]+$/i.test(enlace)} onClick={() => {
        const c = editor.chain().focus();
        if (editor.state.selection.empty && !editor.isActive('link')) c.insertContent({ type: 'text', text: enlace, marks: [{ type: 'link', attrs: { href: enlace } }] });
        else c.extendMarkRange('link').setLink({ href: enlace });
        c.run(); setEnlace(null);
      }}>Aplicar</Boton>
      <Boton nombre="Cerrar enlace" onClick={() => setEnlace(null)}>Cerrar</Boton>
    </div>}
    <div role="group" aria-label="Insertar en el cursor" className="mt-1 flex flex-wrap items-center gap-1 text-[var(--aula-primary)]">
      {Object.entries({ imagen: Image, pdf: FileText, tabla: Table2, drive: Link2, pausa: CircleHelp }).map(([t, icono]) =>
        <Boton key={t} icono={icono} nombre={`Insertar ${tipos[t].toLowerCase()}`} disabled={seleccion.interior}
          onMouseDown={e => e.preventDefault()} onClick={() => insertar(t)}>{tipos[t]}</Boton>)}
    </div>
    {seleccion.interior && <p className={tenue}>Coloca el cursor en un párrafo sin seleccionar texto para insertar un recurso.</p>}
  </div>;
}

/** Conserva los archivos privados mediante marcadores locales, nunca en HTML externo. */
export function importarHTML(html, schema, recursos = []) {
  if (html.length > 250000) throw Error('Divide el documento en archivos más pequeños.');
  const limpio = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['div','p','br','strong','b','i','em','u','s','del','strike','h1','h2','h3','h4','h5','h6','ol','ul','li','blockquote','a','table','thead','tbody','tr','th','td','caption','span'],
    ALLOWED_ATTR: ['href','start','data-recurso'], ALLOW_DATA_ATTR: false, RETURN_DOM_FRAGMENT: true,
  });
  if (/<\s*(img|iframe|video|audio|object|embed)\b/i.test(html)) throw Error('Usa Insertar para añadir imágenes y archivos con acceso controlado. El texto original sigue intacto.');
  const contenido = [];
  const zona = document.createElement('div');
  zona.append(limpio);
  for (const a of zona.querySelectorAll('a')) if (!/^https?:\/\//i.test(a.getAttribute('href') || '')) a.replaceWith(...a.childNodes);
  for (const tag of zona.querySelectorAll('h1,h2,h4,h5,h6')) {
    const h = document.createElement('h3');
    h.append(...tag.childNodes); tag.replaceWith(h);
  }
  const usados = new Set();
  const parser = ProseParser.fromSchema(schema);
  const parte = document.createElement('div');
  function vaciar() {
    if (!parte.textContent.trim() && !parte.querySelector('br, p, h3')) { parte.replaceChildren(); return; }
    const nodos = parser.parse(parte).toJSON().content || [];
    contenido.push(...nodos); parte.replaceChildren();
  }
  if ([...zona.querySelectorAll('table,[data-recurso]')].some(n => n.parentNode !== zona)) throw Error('Coloca las tablas y los recursos fuera de otros bloques.');
  for (const n of [...zona.childNodes]) {
    if (n.nodeType === 1 && n.hasAttribute('data-recurso')) {
      vaciar();
      const pos = Number(n.getAttribute('data-recurso'));
      if (!recursos[pos] || usados.has(pos)) throw Error('Hay un marcador de recurso incorrecto o repetido.');
      usados.add(pos); contenido.push(recursos[pos]);
    } else if (n.nodeName === 'TABLE') {
      vaciar();
      const filas = [...n.rows].map(f => [...f.cells].map(c => c.textContent.trim()));
      if (filas.length < 2 || filas.length > 16 || filas[0].length < 2 || filas[0].length > 6 || filas.some(f => f.length !== filas[0].length)) throw Error('Usa tablas rectangulares de 2 a 6 columnas y de 2 a 16 filas.');
      contenido.push({ type: 'material', attrs: { tipo: 'tabla', titulo: n.caption?.textContent || '', fuente: '', filas } });
    } else parte.append(n);
  }
  vaciar();
  if (usados.size !== recursos.length) throw Error('Falta un recurso de la sección. Para quitarlo, usa el editor visual.');
  const doc = { type: 'doc', content: contenido };
  if (!parrafosDeDocumento(doc).length) throw Error('Escribe al menos un párrafo de texto.');
  return doc;
}

function FuenteHTML({ editor, cambiarModo }) {
  const [fuente, cambiarFuente] = useState(null);
  const [error, avisar] = useState('');
  const originales = useRef([]);
  function abrir() {
    const zona = document.createElement('div');
    zona.innerHTML = DOMPurify.sanitize(editor.getHTML(), { ADD_ATTR: ['data-material'] });
    originales.current = editor.getJSON().content.filter(n => n.type === 'material');
    zona.querySelectorAll('[data-material]').forEach((n, i) => {
      n.removeAttribute('data-material'); n.setAttribute('data-recurso', String(i));
    });
    cambiarFuente([...zona.children].map(n => n.outerHTML).join('\n'));
    cambiarModo(true);
  }
  function cerrar() { cambiarFuente(null); cambiarModo(false); avisar(''); }
  if (fuente === null) return <Boton nombre="Editar HTML" onClick={abrir}>Editar HTML</Boton>;
  return <div className="grid gap-2 p-3">
    <p className={tenue}>Admite párrafos, títulos, formato de texto, listas, enlaces, citas y tablas. Conserva cada marcador de recurso. Los scripts y los estilos externos se descartan.</p>
    <textarea className={caja + ' font-mono'} rows={12} spellCheck={false} aria-label="HTML de la sección" value={fuente} onChange={e => cambiarFuente(e.target.value)} />
    <div className="flex flex-wrap gap-2">
      <Boton nombre="Aplicar HTML" className={boton + ' ' + activo} onClick={() => {
        try {
          const doc = importarHTML(fuente, editor.schema, originales.current);
          editor.commands.setContent(doc, { errorOnInvalidContent: true });
          cerrar();
        } catch (e) { avisar(e.message); }
      }}>Aplicar HTML</Boton>
      <Boton nombre="Cancelar HTML" onClick={cerrar}>Cancelar</Boton>
    </div>
    {error && <p role="alert">{error}</p>}
  </div>;
}

/** Contenido puesto desde fuera (citas renumeradas, una versión restaurada): no se deshace con Ctrl+Z. */
function ponerDocumento(editor, seccion) {
  const { from, to } = editor.state.selection;
  const foco = editor.isFocused;
  editor.chain().setMeta('addToHistory', false).setContent(documentoInicial(seccion), { emitUpdate: false }).run();
  if (foco) { const fin = editor.state.doc.content.size; editor.commands.setTextSelection({ from: Math.min(from, fin), to: Math.min(to, fin) }); }
}

function Redaccion({ seccion, cambiar, editarHTML, citar }) {
  const [enCodigo, codigo] = useState(false);
  const ultima = useRef(cambiar);
  ultima.current = cambiar;
  const editor = useEditor({
    extensions: [Raiz, StarterKit.configure({ document: false,
      heading: { levels: [3] }, codeBlock: false, code: false, horizontalRule: false,
      link: { openOnClick: false, defaultProtocol: 'https', isAllowedUri: u => /^https?:\/\//i.test(u) },
    }), Placeholder.configure({ placeholder: 'Escribe o pega el contenido de tu clase…' }), Material],
    content: documentoInicial(seccion),
    editorProps: { attributes: {
      role: 'textbox', 'aria-label': 'Texto de la sección', 'aria-multiline': 'true',
      class: 'aula-prose aula-editor min-h-64 p-5 focus:outline-none',
    } },
    onUpdate: ({ editor: e }) => {
      const documento = e.getJSON();
      ultima.current({ documento, parrafos: parrafosDeDocumento(documento) });
    },
  });
  useEffect(() => {
    if (!editor || editor.isDestroyed) return;
    const actual = editor.getJSON();
    const distinto = seccion.documento ? JSON.stringify(actual) !== JSON.stringify(seccion.documento) : JSON.stringify(parrafosDeDocumento(actual)) !== JSON.stringify(seccion.parrafos.filter(Boolean));
    if (distinto) ponerDocumento(editor, seccion);
  }, [editor, seccion]);
  return <div className="overflow-hidden rounded-xl border border-[var(--aula-border)]">
    {editor && <FuenteHTML editor={editor} cambiarModo={v => { codigo(v); editarHTML(v); }} />}
    <div hidden={enCodigo}>
      <Herramientas editor={editor} citar={citar} />
      <EditorContent editor={editor} />
    </div>
  </div>;
}

function Grupo({ nombre, valores, max, cambiar, render, restringido = false }) {
  return <div className="grid gap-3">
    {valores.map((v, i) => <div className="flex items-start gap-1" key={i}>
      <div className="grid min-w-0 flex-1 gap-2">{render(v, i, x => cambiar(valores.map((a, k) => k === i ? x : a)))}</div>
      {!restringido && valores.length > 1 && <Boton icono={Trash2} nombre={`Quitar ${nombre} ${i + 1}`} onClick={() => cambiar(valores.filter((_, k) => k !== i))} />}
    </div>)}
    {valores.length < max && <Boton nombre={`Agregar ${nombre}`} icono={Plus} onClick={() => cambiar([...valores, nombre === 'referencia' ? { cita: '', url: '' } : ''])}>Agregar {nombre}</Boton>}
  </div>;
}

export function moverSeccion(d, de, a) {
  const orden = d.secciones.map((_, k) => k);
  orden.splice(a, 0, orden.splice(de, 1)[0]);
  const copia = { ...d, secciones: orden.map(k => d.secciones[k]) };
  for (const grupo of piezas) if (d[grupo]) copia[grupo] = d[grupo].map(p => !p.despuesDe ? p : {
    ...p, despuesDe: orden.indexOf(p.despuesDe - 1) + 1,
  });
  return copia;
}

/**
 * `pedirFuente` (Studio): () => Promise<{ cita, url } | null>. Con ella aparece
 * «Citar» y la fuente elegida entra a la lista de la clase.
 */
export default function EditorDeClase({ value: d, onChange, files, onFile, allowDownload, errors = {}, pedirFuente }) {
  const [pagina, ir] = useState(d.secciones[0]?.titulo ? 0 : -1);
  const [vista, ver] = useState(false);
  const [quitar, confirmar] = useState(false);
  const [pendiente, editarHTML] = useState(false);
  const [version, nuevaVersion] = useState(0);
  const id = useId();
  const actual = d.secciones[pagina];
  const anexos = piezas.flatMap(t => (d[t] || []).filter(p => p.despuesDe === pagina + 1).map(p => p.titulo || p.pregunta || p.pie || t));
  const borrador = useRef(d);
  borrador.current = d;
  const set = patch => { borrador.current = { ...borrador.current, ...patch }; onChange(borrador.current); };
  const actualizar = patch => set({ secciones: d.secciones.map((s, i) => i === pagina ? { ...s, ...patch } : s) });
  const citar = pedirFuente && (async () => {
    const fuente = await pedirFuente();
    if (!fuente) return null;
    const { datos, numero } = agregarFuente(borrador.current, fuente);
    if (numero && datos !== borrador.current) set({ referencias: datos.referencias });
    return numero;
  });
  const cambiarPagina = i => { ir(i); confirmar(false); };
  function mover(a) {
    onChange(moverSeccion(d, pagina, a));
    cambiarPagina(a);
    nuevaVersion(n => n + 1);
  }
  const { lista, error } = useMemo(() => {
    try { return { lista: leerExperiencia(d) }; } catch (e) { return { error: e.message }; }
  }, [d]);
  const menu = (i, t) => <button key={i} type="button" aria-current={pagina === i ? 'step' : undefined}
    className={'rounded-lg p-2.5 text-left text-sm leading-snug hover:bg-[var(--aula-primary-soft)] ' + (pagina === i ? activo + ' font-semibold' : '')}
    disabled={pendiente} onClick={() => cambiarPagina(i)}>{t}</button>;
  return <Archivos.Provider value={{ files, onFile }}>
    <div className="grid min-w-0 gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h3 className="text-lg font-bold">Editor de clase</h3>
          <p className={tenue}>{lista ? `${caracteresDeExperiencia(lista).toLocaleString('es-CO')} caracteres de lectura · ${d.secciones.length} secciones` : 'Borrador en edición'}</p>
        </div>
        <Boton icono={vista ? Pencil : Eye} nombre={vista ? 'Volver a escribir' : 'Vista del estudiante'} className={boton + ' ' + activo}
          onClick={() => ver(!vista)} disabled={pendiente || !lista}>{vista ? 'Volver a escribir' : 'Vista del estudiante'}</Boton>
      </div>
      {vista && lista && <ExperienciaDeClase data={lista} idBase={`vista-${id}`} permitirDescarga={Boolean(allowDownload)} />}
      <div className={vista ? 'hidden' : 'grid min-w-0 gap-4 lg:grid-cols-[180px_minmax(0,1fr)]'}>
        <nav className="flex min-w-0 flex-col gap-1 rounded-xl bg-[var(--aula-bg)] p-2" aria-label="Índice de edición">
          <span className={tenue + ' p-2 uppercase tracking-wider'}>Índice de clase</span>
          {menu(-1, 'Inicio y objetivos')}
          {d.secciones.map((s, i) => menu(i, `${i + 1}. ${s.titulo || 'Nueva sección'}`))}
          <Boton nombre="Agregar sección" icono={Plus} disabled={pendiente || d.secciones.length >= 8} onClick={() => {
            set({ secciones: [...d.secciones, { titulo: '', parrafos: [''] }] }); cambiarPagina(d.secciones.length);
          }}>Sección</Boton>
          {menu(-2, 'Resumen y referencias')}
        </nav>
        <div className="grid min-w-0 content-start gap-4">
          {pagina === -1 && <>
            {d.bienvenida && <Campo largo max={1800} titulo="Bienvenida" valor={d.bienvenida.texto} cambiar={texto => set({ bienvenida: { ...d.bienvenida, texto } })} />}
            <Campo titulo="Título de apertura" max={160} valor={d.gancho.titulo} cambiar={titulo => set({ gancho: { ...d.gancho, titulo } })} />
            <Campo titulo="Situación inicial" largo rows={4} max={1800} citar={citar} valor={d.gancho.texto} cambiar={texto => set({ gancho: { ...d.gancho, texto } })} />
            {d.bienvenida && <Campo titulo="Objetivo general" largo max={1800} valor={d.objetivo} cambiar={objetivo => set({ objetivo })} />}
            <Grupo nombre="objetivo" restringido={Boolean(d.pausas || d.comprueba?.length || d.caso || d.practica)} valores={d.objetivos} max={6} cambiar={objetivos => set({ objetivos })}
              render={(v, i, cambiar) => <Campo titulo={`Objetivo ${i + 1}`} valor={v} cambiar={cambiar} />} />
          </>}
          {actual && <>
            <Campo titulo="Título de la sección" max={160} valor={actual.titulo} cambiar={titulo => actualizar({ titulo })} />
            <div className="flex flex-wrap items-center gap-1">
              <span className={tenue + ' mr-auto'}>Sección {pagina + 1} de {d.secciones.length} · {actual.parrafos.filter(Boolean).length} de 10 párrafos</span>
              <Boton nombre="Subir sección" icono={ArrowUp} disabled={pendiente || pagina === 0} onClick={() => mover(pagina - 1)} />
              <Boton nombre="Bajar sección" icono={ArrowDown} disabled={pendiente || pagina === d.secciones.length - 1} onClick={() => mover(pagina + 1)} />
              <Boton nombre="Eliminar sección" icono={Trash2} disabled={pendiente || d.secciones.length === 1 || anexos.length > 0} onClick={() => confirmar(true)} />
            </div>
            {quitar && <div role="alert">¿Eliminar la sección y sus recursos?
              <Boton nombre="Cancelar" onClick={() => confirmar(false)}>Cancelar</Boton>
              <Boton nombre="Confirmar eliminación" onClick={() => {
                const copia = moverSeccion(d, pagina, d.secciones.length - 1);
                copia.secciones.pop(); onChange(copia); cambiarPagina(0); nuevaVersion(n => n + 1);
              }}>Eliminar</Boton>
            </div>}
            <Redaccion key={`${version}-${pagina}`} seccion={actual} cambiar={actualizar} citar={citar} editarHTML={v => { editarHTML(v); set({ htmlPendiente: v || undefined }); }} />
            {anexos.length > 0 && <div className={tenue}>Después de esta sección se conservan
              <ul className="ml-5 list-disc">{anexos.map((v, k) => <li key={k}>{v}</li>)}</ul>
            </div>}
          </>}
          {pagina === -2 && <>
            <Grupo nombre="idea" valores={d.resumen} max={8} cambiar={resumen => set({ resumen })}
              render={(v, i, cambiar) => <Campo largo titulo={`Idea clave ${i + 1}`} citar={citar} valor={v} cambiar={cambiar} />} />
            <Grupo nombre="referencia" restringido={d.estiloCitas === 'vancouver'} valores={d.referencias} max={25} cambiar={referencias => set({ referencias })}
              render={(v, i, cambiar) => <>
                <Campo titulo={`Referencia ${i + 1}`} largo max={600} valor={v.cita} cambiar={cita => cambiar({ ...v, cita })} />
                <Campo titulo="Enlace a la fuente (opcional)" max={2048} valor={v.url} cambiar={url => cambiar({ ...v, url })} />
              </>} />
          </>}
        </div>
      </div>
      {!vista && <p className={tenue} aria-live="polite">{error || errors.json || (pedirFuente ? 'Revisa la vista del estudiante antes de enviarla a revisión.' : 'Revisa la vista del estudiante y utiliza «Guardar bloque» para conservar los cambios.')}</p>}
    </div>
  </Archivos.Provider>;
}
