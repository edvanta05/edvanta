/**
 * Cinta de opciones al estilo de Word: Inicio, Insertar, Diseño, Revisar y
 * Vista, más la pestaña «Tabla» cuando el cursor está en una tabla.
 */
import { useEffect, useState } from 'react';
import { useEditorState } from '@tiptap/react';
import {
  AlignCenter, AlignJustify, AlignLeft, AlignRight, AppWindow, AudioLines, BetweenHorizontalEnd, BetweenHorizontalStart,
  BetweenVerticalEnd, BetweenVerticalStart, Bold, BookOpenCheck, ClipboardList, Code2, Columns3, Eraser, Eye, FileDown,
  FileText, FileUp, Focus, GalleryHorizontalEnd, Highlighter, History, IndentDecrease,
  IndentIncrease, Italic, Keyboard, LayoutTemplate, Link2, List, ListChecks, ListCollapse, ListOrdered, ListTree,
  Maximize2, MessageSquarePlus, MessagesSquare, Minus, PaintBucket, Pilcrow, Presentation, Quote, Redo2, Replace,
  Rows3, Save, Search, SquareCode, SquareSplitHorizontal, Strikethrough, Subscript, Superscript, Table2, TableCellsMerge,
  Trash2, TriangleAlert, Type, Underline, Undo2, Video, ZoomIn, ZoomOut, Image, Clock, Ruler, Info, AlertOctagon,
  Lightbulb, Link as LinkIcon, SpellCheck,
} from 'lucide-react';
import {
  FUENTES, PALETA_CELDA, PALETA_RESALTADO, PALETA_TEXTO, TAMANOS,
} from '../../../aula/ui/formatoPermitido';
import { CATALOGO } from '../acciones';
import {
  BotonCinta, Desplegable, GrupoCinta, OpcionMenu, Paleta, SelectorDeTabla,
} from './piezas';

const PESTANAS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'insertar', label: 'Insertar' },
  { id: 'diseno', label: 'Diseño' },
  { id: 'revisar', label: 'Revisar' },
  { id: 'vista', label: 'Vista' },
];

const item = (id) => CATALOGO.find((i) => i.id === id);

function estadoDe(editor) {
  if (!editor) return {};
  const ts = editor.getAttributes('textStyle');
  const nivel = [2, 3, 4].find((l) => editor.isActive('heading', { level: l }));
  const alineacion = ['center', 'right', 'justify'].find((a) => editor.isActive({ textAlign: a })) || 'left';
  return {
    bold: editor.isActive('bold'),
    italic: editor.isActive('italic'),
    underline: editor.isActive('underline'),
    strike: editor.isActive('strike'),
    sub: editor.isActive('subscript'),
    sup: editor.isActive('superscript'),
    code: editor.isActive('code'),
    link: editor.isActive('link'),
    bullet: editor.isActive('bulletList'),
    ordered: editor.isActive('orderedList'),
    task: editor.isActive('taskList'),
    quote: editor.isActive('blockquote'),
    codeBlock: editor.isActive('codeBlock'),
    nivel: nivel || 0,
    alineacion,
    color: ts.color || null,
    fondo: ts.backgroundColor || null,
    resaltado: editor.getAttributes('highlight').color || (editor.isActive('highlight') ? '#fff1a8' : null),
    tamano: ts.fontSize ? parseInt(ts.fontSize, 10) : '',
    fuente: ts.fontFamily ? String(ts.fontFamily).replace(/["']/g, '').split(',')[0].trim() : '',
    tabla: editor.isActive('table'),
    enLista: editor.isActive('listItem') || editor.isActive('taskItem'),
    puedeDeshacer: editor.can().undo(),
    puedeRehacer: editor.can().redo(),
    puedeCombinar: editor.can().mergeCells(),
    puedeDividir: editor.can().splitCell(),
  };
}

const ESTILOS = [
  { id: 'normal', etiqueta: 'Normal', clase: 'ed-estilo-normal', aplicar: (e) => e.chain().focus().setParagraph().run(), activo: (s) => !s.nivel && !s.quote && !s.codeBlock },
  { id: 't1', etiqueta: 'Título 1', clase: 'ed-estilo-t1', aplicar: (e) => e.chain().focus().setHeading({ level: 2 }).run(), activo: (s) => s.nivel === 2 },
  { id: 't2', etiqueta: 'Título 2', clase: 'ed-estilo-t2', aplicar: (e) => e.chain().focus().setHeading({ level: 3 }).run(), activo: (s) => s.nivel === 3 },
  { id: 't3', etiqueta: 'Título 3', clase: 'ed-estilo-t3', aplicar: (e) => e.chain().focus().setHeading({ level: 4 }).run(), activo: (s) => s.nivel === 4 },
  { id: 'cita', etiqueta: 'Cita', clase: 'ed-estilo-cita', aplicar: (e) => e.chain().focus().toggleBlockquote().run(), activo: (s) => s.quote },
  { id: 'codigo', etiqueta: 'Código', clase: 'ed-estilo-codigo', aplicar: (e) => e.chain().focus().toggleCodeBlock().run(), activo: (s) => s.codeBlock },
];

function Inicio({ editor, s, acciones }) {
  const c = () => editor.chain().focus();
  return (
    <>
      <GrupoCinta titulo="Deshacer">
        <div className="ed-fila">
          <BotonCinta icon={Undo2} label="Deshacer" atajo="Ctrl+Z" disabled={!s.puedeDeshacer} onClick={() => c().undo().run()} />
          <BotonCinta icon={Redo2} label="Rehacer" atajo="Ctrl+Y" disabled={!s.puedeRehacer} onClick={() => c().redo().run()} />
        </div>
        <div className="ed-fila">
          <BotonCinta icon={Eraser} label="Borrar formato" atajo="Ctrl+Espacio" onClick={() => c().unsetAllMarks().run()} />
          <BotonCinta icon={Save} label="Guardar ahora" atajo="Ctrl+S" onClick={() => acciones.guardar?.()} />
        </div>
      </GrupoCinta>

      <GrupoCinta titulo="Fuente">
        <div className="ed-fila">
          <select
            className="ed-select w-36"
            aria-label="Fuente"
            title="Fuente"
            value={s.fuente || ''}
            onChange={(e) => (e.target.value ? c().ponerFuente(e.target.value).run() : c().quitarFuente().run())}
          >
            <option value="">Fuente de la clase</option>
            {FUENTES.map((f) => <option key={f.valor} value={f.valor}>{f.etiqueta}</option>)}
          </select>
          <select
            className="ed-select w-[4.2rem]"
            aria-label="Tamaño de la letra"
            title="Tamaño de la letra (Ctrl+] y Ctrl+[)"
            value={s.tamano || ''}
            onChange={(e) => (e.target.value ? c().ponerTamano(Number(e.target.value)).run() : c().quitarTamano().run())}
          >
            <option value="">Auto</option>
            {TAMANOS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="ed-fila">
          <BotonCinta icon={Bold} label="Negrita" atajo="Ctrl+B" activo={s.bold} onClick={() => c().toggleBold().run()} />
          <BotonCinta icon={Italic} label="Cursiva" atajo="Ctrl+I" activo={s.italic} onClick={() => c().toggleItalic().run()} />
          <BotonCinta icon={Underline} label="Subrayado" atajo="Ctrl+U" activo={s.underline} onClick={() => c().toggleUnderline().run()} />
          <BotonCinta icon={Strikethrough} label="Tachado" atajo="Ctrl+Mayús+X" activo={s.strike} onClick={() => c().toggleStrike().run()} />
          <BotonCinta icon={Subscript} label="Subíndice" atajo="Ctrl+=" activo={s.sub} onClick={() => c().toggleSubscript().run()} />
          <BotonCinta icon={Superscript} label="Superíndice" atajo="Ctrl+Mayús+=" activo={s.sup} onClick={() => c().toggleSuperscript().run()} />
          <Desplegable icon={Highlighter} label="Resaltar" muestra={s.resaltado || undefined}>
            {(cerrar) => (
              <Paleta titulo="Color de resaltado" colores={PALETA_RESALTADO} actual={s.resaltado} etiquetaQuitar="Sin resaltado"
                onElegir={(v) => { c().setHighlight({ color: v }).run(); cerrar(); }}
                onQuitar={() => { c().unsetHighlight().run(); cerrar(); }} />
            )}
          </Desplegable>
          <Desplegable icon={Type} label="Color del texto" muestra={s.color || undefined}>
            {(cerrar) => (
              <Paleta titulo="Color del texto" colores={PALETA_TEXTO} actual={s.color}
                onElegir={(v) => { c().ponerColor(v).run(); cerrar(); }}
                onQuitar={() => { c().quitarColor().run(); cerrar(); }} />
            )}
          </Desplegable>
        </div>
      </GrupoCinta>

      <GrupoCinta titulo="Párrafo">
        <div className="ed-fila">
          <BotonCinta icon={List} label="Lista con viñetas" atajo="Ctrl+Mayús+L" activo={s.bullet} onClick={() => c().toggleBulletList().run()} />
          <BotonCinta icon={ListOrdered} label="Lista numerada" atajo="Ctrl+Mayús+7" activo={s.ordered} onClick={() => c().toggleOrderedList().run()} />
          <BotonCinta icon={ListChecks} label="Lista de verificación" atajo="Ctrl+Mayús+9" activo={s.task} onClick={() => c().toggleTaskList().run()} />
          <BotonCinta icon={IndentDecrease} label="Disminuir sangría" atajo="Mayús+Tab" disabled={!s.enLista}
            onClick={() => (editor.isActive('taskItem') ? c().liftListItem('taskItem').run() : c().liftListItem('listItem').run())} />
          <BotonCinta icon={IndentIncrease} label="Aumentar sangría" atajo="Tab" disabled={!s.enLista}
            onClick={() => (editor.isActive('taskItem') ? c().sinkListItem('taskItem').run() : c().sinkListItem('listItem').run())} />
        </div>
        <div className="ed-fila">
          <BotonCinta icon={AlignLeft} label="Alinear a la izquierda" atajo="Ctrl+L" activo={s.alineacion === 'left'} onClick={() => c().setTextAlign('left').run()} />
          <BotonCinta icon={AlignCenter} label="Centrar" atajo="Ctrl+E" activo={s.alineacion === 'center'} onClick={() => c().setTextAlign('center').run()} />
          <BotonCinta icon={AlignRight} label="Alinear a la derecha" atajo="Ctrl+R" activo={s.alineacion === 'right'} onClick={() => c().setTextAlign('right').run()} />
          <BotonCinta icon={AlignJustify} label="Justificar" atajo="Ctrl+J" activo={s.alineacion === 'justify'} onClick={() => c().setTextAlign('justify').run()} />
          <BotonCinta icon={Quote} label="Cita" activo={s.quote} onClick={() => c().toggleBlockquote().run()} />
        </div>
      </GrupoCinta>

      <GrupoCinta titulo="Estilos" className="ed-grupo-estilos">
        <div className="ed-estilos" role="listbox" aria-label="Estilos de párrafo">
          {ESTILOS.map((e) => (
            <button
              key={e.id}
              type="button"
              role="option"
              aria-selected={e.activo(s)}
              onMouseDown={(ev) => ev.preventDefault()}
              onClick={() => e.aplicar(editor)}
              className={`ed-estilo ${e.clase} ${e.activo(s) ? 'is-activo' : ''}`}
            >
              <span className="ed-estilo-muestra">AaBb</span>
              <span className="ed-estilo-nombre">{e.etiqueta}</span>
            </button>
          ))}
        </div>
      </GrupoCinta>

      <GrupoCinta titulo="Edición">
        <div className="ed-fila">
          <BotonCinta icon={Search} label="Buscar" atajo="Ctrl+F" texto="Buscar" onClick={() => acciones.buscar?.()} />
        </div>
        <div className="ed-fila">
          <BotonCinta icon={Replace} label="Reemplazar" atajo="Ctrl+H" texto="Reemplazar" onClick={() => acciones.reemplazar?.()} />
        </div>
      </GrupoCinta>
    </>
  );
}

function Insertar({ editor, ctx, acciones, permisos }) {
  const correr = (id) => () => item(id)?.ejecutar(editor, ctx);
  return (
    <>
      <GrupoCinta titulo="Medios">
        <BotonCinta grande icon={Image} label="Imagen" texto="Imagen" onClick={correr('imagen')} />
        <BotonCinta grande icon={GalleryHorizontalEnd} label="Galería" texto="Galería" onClick={correr('galeria')} />
        <BotonCinta grande icon={Video} label="Video" texto="Video" onClick={correr('video')} />
        <BotonCinta grande icon={AudioLines} label="Audio" texto="Audio" onClick={correr('audio')} />
      </GrupoCinta>
      <GrupoCinta titulo="Documentos">
        <BotonCinta grande icon={FileText} label="Documento PDF" texto="PDF" onClick={correr('pdf')} />
        <BotonCinta grande icon={Presentation} label="Presentación" texto="Presentación" onClick={correr('presentacion')} />
        <BotonCinta grande icon={ClipboardList} label="Infografía" texto="Infografía" onClick={correr('infografia')} />
        <BotonCinta grande icon={FileDown} label="Archivos para descargar" texto="Archivos" onClick={correr('archivos')} />
      </GrupoCinta>
      <GrupoCinta titulo="Interactivo">
        <BotonCinta grande icon={AppWindow} label="Inserción de un servicio (Genially, Canva, H5P, Forms…)" texto="Inserción" onClick={correr('embed')} />
        {permisos?.html && <BotonCinta grande icon={Code2} label="HTML propio" texto="HTML" onClick={correr('html')} />}
        <BotonCinta grande icon={Link2} label="Tarjeta de enlace" texto="Tarjeta" onClick={correr('enlace')} />
      </GrupoCinta>
      <GrupoCinta titulo="Texto">
        <Desplegable grande icon={Table2} label="Tabla" texto="Tabla">
          {(cerrar) => (
            <SelectorDeTabla onElegir={(f, col) => { editor.chain().focus().insertTable({ rows: f, cols: col, withHeaderRow: true }).run(); cerrar(); }} />
          )}
        </Desplegable>
        <Desplegable grande icon={Info} label="Recuadro destacado" texto="Recuadro" ancho="17rem">
          {(cerrar) => (
            <div className="p-1">
              {[['recuadro-info', Info], ['recuadro-importante', AlertOctagon], ['recuadro-advertencia', TriangleAlert], ['recuadro-consejo', Lightbulb]].map(([id, Icono]) => (
                <OpcionMenu key={id} icon={Icono} descripcion={item(id).descripcion} onClick={() => { item(id).ejecutar(editor, ctx); cerrar(); }}>{item(id).etiqueta}</OpcionMenu>
              ))}
            </div>
          )}
        </Desplegable>
        <div className="ed-columna">
          <BotonCinta icon={ListCollapse} label="Desplegable" texto="Desplegable" onClick={correr('desplegable')} />
          <BotonCinta icon={Minus} label="Línea separadora" texto="Línea" onClick={correr('linea')} />
          <BotonCinta icon={SquareCode} label="Bloque de código" texto="Código" onClick={correr('codigo')} />
        </div>
        <BotonCinta grande icon={LinkIcon} label="Vínculo" atajo="Ctrl+K" texto="Vínculo" onClick={() => acciones.vinculo?.()} />
      </GrupoCinta>
      <GrupoCinta titulo="Traer contenido">
        <BotonCinta grande icon={FileUp} label="Importar un documento de Word (.docx)" texto="Word" onClick={() => acciones.abrir?.('word')} />
        <BotonCinta grande icon={LayoutTemplate} label="Plantilla de clase" texto="Plantilla" onClick={() => acciones.abrir?.('plantillas')} />
      </GrupoCinta>
    </>
  );
}

function Diseno({ ajustes, setAjustes, clase, acciones }) {
  const [minutos, setMinutos] = useState(clase?.durationMinutes ?? '');
  useEffect(() => { setMinutos(clase?.durationMinutes ?? ''); }, [clase?.durationMinutes]);
  return (
    <>
      <GrupoCinta titulo="Plantillas">
        <BotonCinta grande icon={LayoutTemplate} label="Aplicar una plantilla" texto="Plantilla" onClick={() => acciones.abrir?.('plantillas')} />
      </GrupoCinta>
      <GrupoCinta titulo="Hoja">
        <BotonCinta grande icon={Ruler} label="Hoja de ancho normal (como el Aula)" texto="Normal" activo={ajustes.ancho === 'normal'} onClick={() => setAjustes({ ancho: 'normal' })} />
        <BotonCinta grande icon={Columns3} label="Hoja ancha" texto="Ancha" activo={ajustes.ancho === 'ancha'} onClick={() => setAjustes({ ancho: 'ancha' })} />
      </GrupoCinta>
      <GrupoCinta titulo="Clase">
        <div className="flex flex-col gap-1 px-1">
          <label htmlFor="ed-duracion" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--aula-muted)]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />Duración (minutos)
          </label>
          <div className="flex items-center gap-1.5">
            <input
              id="ed-duracion"
              type="number"
              min={1}
              max={600}
              className="ed-select w-20"
              value={minutos}
              disabled={!acciones.duracion}
              onChange={(e) => setMinutos(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') acciones.duracion?.(Number(minutos)); }}
            />
            <button type="button" className="ed-boton-sec !h-8" disabled={!acciones.duracion || String(minutos) === String(clase?.durationMinutes ?? '')}
              onClick={() => acciones.duracion?.(Number(minutos))}>Guardar</button>
          </div>
        </div>
      </GrupoCinta>
      <GrupoCinta titulo="Lectura">
        <BotonCinta grande icon={Pilcrow} label="Mostrar las marcas de párrafo" texto="Marcas" activo={ajustes.marcas} onClick={() => setAjustes({ marcas: !ajustes.marcas })} />
      </GrupoCinta>
    </>
  );
}

function Revisar({ acciones, paneles, abrirPanel, problemas, ajustes, setAjustes }) {
  return (
    <>
      <GrupoCinta titulo="Calidad">
        <BotonCinta grande icon={BookOpenCheck} label="Revisión de calidad de la clase" texto="Revisar clase" activo={paneles.derecho === 'calidad'} onClick={() => abrirPanel('calidad')} />
        <BotonCinta grande icon={TriangleAlert} label="Problemas para la plataforma" texto={problemas ? `Problemas (${problemas})` : 'Problemas'} activo={paneles.derecho === 'problemas'} onClick={() => abrirPanel('problemas')} />
        <BotonCinta grande icon={SpellCheck} label="Revisar ortografía mientras escribes" texto="Ortografía" activo={ajustes.ortografia} onClick={() => setAjustes({ ortografia: !ajustes.ortografia })} />
      </GrupoCinta>
      <GrupoCinta titulo="Comentarios">
        <BotonCinta grande icon={MessageSquarePlus} label="Nuevo comentario sobre lo seleccionado" atajo="Ctrl+Alt+M" texto="Nuevo" onClick={() => acciones.comentar?.()} />
        <BotonCinta grande icon={MessagesSquare} label="Ver los comentarios" texto="Comentarios" activo={paneles.derecho === 'comentarios'} onClick={() => abrirPanel('comentarios')} />
      </GrupoCinta>
      <GrupoCinta titulo="Versiones">
        <BotonCinta grande icon={History} label="Historial de versiones" texto="Historial" activo={paneles.derecho === 'historial'} onClick={() => abrirPanel('historial')} />
        <BotonCinta grande icon={Save} label="Guardar una versión con nombre" texto="Guardar versión" onClick={() => acciones.abrir?.('version')} />
      </GrupoCinta>
    </>
  );
}

function Vista({ paneles, abrirPanel, alternarEsquema, ajustes, setAjustes, acciones }) {
  return (
    <>
      <GrupoCinta titulo="Vistas">
        <BotonCinta grande icon={Eye} label="Vista en vivo: así se ve en el Aula" texto="En vivo" activo={paneles.derecho === 'vista'} onClick={() => abrirPanel('vista')} />
        <BotonCinta grande icon={ListTree} label="Esquema de la clase" texto="Esquema" activo={paneles.esquema} onClick={alternarEsquema} />
        <BotonCinta grande icon={Focus} label="Modo enfoque: atenúa todo menos el párrafo actual" texto="Enfoque" activo={ajustes.enfoque} onClick={() => setAjustes({ enfoque: !ajustes.enfoque })} />
        <BotonCinta grande icon={Maximize2} label="Pantalla completa" texto="Pantalla completa" onClick={() => acciones.pantallaCompleta?.()} />
      </GrupoCinta>
      <GrupoCinta titulo="Zoom">
        <div className="ed-fila">
          <BotonCinta icon={ZoomOut} label="Alejar" onClick={() => setAjustes({ zoom: Math.max(70, ajustes.zoom - 10) })} />
          <button type="button" className="ed-cb !w-auto px-2 text-xs font-bold tabular-nums" aria-label="Volver al 100 %" title="Volver al 100 %" onClick={() => setAjustes({ zoom: 100 })}>{ajustes.zoom} %</button>
          <BotonCinta icon={ZoomIn} label="Acercar" onClick={() => setAjustes({ zoom: Math.min(160, ajustes.zoom + 10) })} />
        </div>
      </GrupoCinta>
      <GrupoCinta titulo="Ayuda">
        <BotonCinta grande icon={Keyboard} label="Atajos de teclado" atajo="Ctrl+/" texto="Atajos" onClick={() => acciones.atajos?.()} />
      </GrupoCinta>
    </>
  );
}

function Tabla({ editor }) {
  const c = () => editor.chain().focus();
  const s = useEditorState({ editor, selector: ({ editor: e }) => ({ combinar: e.can().mergeCells(), dividir: e.can().splitCell() }) });
  return (
    <>
      <GrupoCinta titulo="Filas y columnas">
        <BotonCinta grande icon={BetweenHorizontalStart} label="Insertar fila arriba" texto="Fila arriba" onClick={() => c().addRowBefore().run()} />
        <BotonCinta grande icon={BetweenHorizontalEnd} label="Insertar fila abajo" texto="Fila abajo" onClick={() => c().addRowAfter().run()} />
        <BotonCinta grande icon={BetweenVerticalStart} label="Insertar columna a la izquierda" texto="Col. izquierda" onClick={() => c().addColumnBefore().run()} />
        <BotonCinta grande icon={BetweenVerticalEnd} label="Insertar columna a la derecha" texto="Col. derecha" onClick={() => c().addColumnAfter().run()} />
      </GrupoCinta>
      <GrupoCinta titulo="Combinar">
        <BotonCinta grande icon={TableCellsMerge} label="Combinar celdas" texto="Combinar" disabled={!s.combinar} onClick={() => c().mergeCells().run()} />
        <BotonCinta grande icon={SquareSplitHorizontal} label="Dividir celda" texto="Dividir" disabled={!s.dividir} onClick={() => c().splitCell().run()} />
      </GrupoCinta>
      <GrupoCinta titulo="Formato">
        <BotonCinta grande icon={Rows3} label="Fila de títulos" texto="Fila títulos" onClick={() => c().toggleHeaderRow().run()} />
        <BotonCinta grande icon={Columns3} label="Columna de títulos" texto="Col. títulos" onClick={() => c().toggleHeaderColumn().run()} />
        <Desplegable grande icon={PaintBucket} label="Color de la celda" texto="Sombreado">
          {(cerrar) => (
            <Paleta titulo="Color de la celda" colores={PALETA_CELDA} etiquetaQuitar="Sin color"
              onElegir={(v) => { c().setCellAttribute('backgroundColor', v).run(); cerrar(); }}
              onQuitar={() => { c().setCellAttribute('backgroundColor', null).run(); cerrar(); }} />
          )}
        </Desplegable>
      </GrupoCinta>
      <GrupoCinta titulo="Borrar">
        <div className="ed-columna">
          <BotonCinta icon={Trash2} label="Borrar fila" texto="Fila" onClick={() => c().deleteRow().run()} />
          <BotonCinta icon={Trash2} label="Borrar columna" texto="Columna" onClick={() => c().deleteColumn().run()} />
          <BotonCinta icon={Trash2} label="Borrar tabla" texto="Tabla" onClick={() => c().deleteTable().run()} />
        </div>
      </GrupoCinta>
    </>
  );
}

export default function Cinta({
  editor, ctx, acciones, permisos, paneles, abrirPanel, alternarEsquema, ajustes, setAjustes, clase, problemas,
}) {
  const [pestana, setPestana] = useState('inicio');
  const s = useEditorState({ editor, selector: ({ editor: e }) => estadoDe(e) }) || {};
  const pestanas = s.tabla ? [...PESTANAS, { id: 'tabla', label: 'Tabla', contextual: true }] : PESTANAS;
  const actual = pestana === 'tabla' && !s.tabla ? 'inicio' : pestana;

  const onKeyDown = (e) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    const i = pestanas.findIndex((p) => p.id === actual);
    const siguiente = pestanas[(i + (e.key === 'ArrowRight' ? 1 : -1) + pestanas.length) % pestanas.length];
    setPestana(siguiente.id);
    e.currentTarget.querySelector(`[data-pestana="${siguiente.id}"]`)?.focus();
  };

  return (
    <div className="ed-cinta">
      <div role="tablist" aria-label="Cinta de opciones" className="ed-pestanas" onKeyDown={onKeyDown}>
        {pestanas.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            id={`ed-pestana-${p.id}`}
            data-pestana={p.id}
            aria-selected={actual === p.id}
            aria-controls="ed-cinta-panel"
            tabIndex={actual === p.id ? 0 : -1}
            onClick={() => setPestana(p.id)}
            className={`ed-pestana ${actual === p.id ? 'is-activa' : ''} ${p.contextual ? 'is-contextual' : ''}`}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div id="ed-cinta-panel" role="tabpanel" aria-labelledby={`ed-pestana-${actual}`} className="ed-cinta-panel">
        {actual === 'inicio' && <Inicio editor={editor} s={s} acciones={acciones} />}
        {actual === 'insertar' && <Insertar editor={editor} ctx={ctx} acciones={acciones} permisos={permisos} />}
        {actual === 'diseno' && <Diseno ajustes={ajustes} setAjustes={setAjustes} clase={clase} acciones={acciones} />}
        {actual === 'revisar' && <Revisar acciones={acciones} paneles={paneles} abrirPanel={abrirPanel} problemas={problemas} ajustes={ajustes} setAjustes={setAjustes} />}
        {actual === 'vista' && <Vista paneles={paneles} abrirPanel={abrirPanel} alternarEsquema={alternarEsquema} ajustes={ajustes} setAjustes={setAjustes} acciones={acciones} />}
        {actual === 'tabla' && <Tabla editor={editor} />}
      </div>
    </div>
  );
}

