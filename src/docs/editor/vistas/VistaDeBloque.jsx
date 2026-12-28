/**
 * Vista en la hoja de un bloque de la clase (imagen, video, PDF, inserción…).
 *
 * Se ve igual que en el Aula (usa BlockView). Al seleccionarlo aparece su
 * barra: editar, tamaño y alineación (imágenes), descarga, mover,
 * duplicar y quitar. Mientras el archivo sube se ve el avance; si falta
 * algo para la plataforma, se dice debajo con un botón para corregirlo.
 */
import { useMemo, useState } from 'react';
import { NodeViewWrapper } from '@tiptap/react';
import {
  AlignCenter, AlignLeft, AlignRight, ArrowDown, ArrowUp, Copy, Download, Link2, Pencil, RotateCcw, Trash2, Upload, X,
} from 'lucide-react';
import { BlockView } from '../../../aula/blocks/BlockView';
import { canToggleDownload, validateBlock } from '../../../aula/blocks/BlockForm';
import { BLOCK_ACCEPT, BLOCK_META, emptyBlockData } from '../../../aula/blocks/meta';
import { TIPO_POR_NODO } from '../esquema/nodos';
import { useEditorDeClaseOpcional } from '../estado/contexto';
import { cancelarSubida, reintentarSubida, useSubida } from '../estado/subidas';
import {
  aceptarDe, borrarPorClave, duplicarBloque, elegirArchivos, moverBloque, subirAlBloque,
} from '../acciones';

/** ¿El bloque todavía no tiene lo esencial (archivo, enlace o código)? */
export function estaVacio(tipo, d = {}) {
  switch (tipo) {
    case 'imagen':
    case 'infografia':
    case 'audio':
    case 'pdf':
      return !d.fileId;
    case 'video':
    case 'presentacion':
      return d.source === 'archivo' ? !d.fileId : !String(d.url || '').trim();
    case 'galeria':
    case 'archivos':
      return !(d.items || []).length;
    case 'enlace':
    case 'embed':
      return !String(d.url || '').trim();
    case 'html':
      return !String(d.html || '').trim();
    default:
      return false;
  }
}

const TAMANOS_IMAGEN = [
  { value: 'pequena', label: 'Pequeña' },
  { value: 'normal', label: 'Normal' },
  { value: 'ancho', label: 'Ancha' },
  { value: 'completa', label: 'A sangre' },
];

const LADOS = [
  { value: 'izquierda', label: 'Alinear a la izquierda', icon: AlignLeft },
  { value: 'centro', label: 'Centrar', icon: AlignCenter },
  { value: 'derecha', label: 'Alinear a la derecha', icon: AlignRight },
];

function BotonBarra({ icon: Icon, label, onClick, activo, peligro, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={activo === undefined ? undefined : activo}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`ed-bb-boton ${activo ? 'is-activo' : ''} ${peligro ? 'is-peligro' : ''}`}
    >
      {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
      {children}
    </button>
  );
}

function BarraDelBloque({ tipo, datos, descarga, clave, editor, getPos, ctx, actualizar }) {
  const meta = BLOCK_META[tipo] || {};
  const Icono = meta.icon;
  const pos = () => (typeof getPos === 'function' ? getPos() : null);
  const esImagen = tipo === 'imagen';
  const tamano = datos.size || 'normal';
  const conLado = esImagen && (tamano === 'pequena' || tamano === 'normal');
  return (
    <div className="ed-barra-bloque" role="toolbar" aria-label={`Opciones de ${meta.label || 'bloque'}`} contentEditable={false}>
      <span className="ed-bb-tipo">{Icono && <Icono className="h-3.5 w-3.5" aria-hidden="true" />}{meta.label}</span>
      <BotonBarra icon={Pencil} label={`Editar ${(meta.label || 'bloque').toLowerCase()}`} onClick={() => ctx?.abrirEdicion(clave)}>
        <span>Editar</span>
      </BotonBarra>
      {esImagen && (
        <span className="ed-bb-grupo" role="group" aria-label="Tamaño de la imagen">
          {TAMANOS_IMAGEN.map((t) => (
            <BotonBarra key={t.value} label={`Tamaño: ${t.label}`} activo={tamano === t.value}
              onClick={() => actualizar({ datos: { ...datos, size: t.value } })}>
              <span>{t.label}</span>
            </BotonBarra>
          ))}
        </span>
      )}
      {conLado && (
        <span className="ed-bb-grupo" role="group" aria-label="Alineación de la imagen">
          {LADOS.map((l) => (
            <BotonBarra key={l.value} icon={l.icon} label={l.label} activo={(datos.align || 'centro') === l.value}
              onClick={() => actualizar({ datos: { ...datos, align: l.value === 'centro' ? undefined : l.value } })} />
          ))}
        </span>
      )}
      {canToggleDownload(tipo, datos) && (
        <BotonBarra icon={Download} label={descarga ? 'Quitar el botón de descarga' : 'Permitir descargar'} activo={descarga}
          onClick={() => actualizar({ descarga: !descarga })} />
      )}
      <span className="ed-bb-sep" aria-hidden="true" />
      <BotonBarra icon={ArrowUp} label="Mover arriba (Alt+Mayús+↑)" onClick={() => moverBloque(editor, pos(), -1)} />
      <BotonBarra icon={ArrowDown} label="Mover abajo (Alt+Mayús+↓)" onClick={() => moverBloque(editor, pos(), 1)} />
      <BotonBarra icon={Copy} label="Duplicar" onClick={() => duplicarBloque(editor, pos())} />
      <BotonBarra icon={Trash2} label="Quitar este bloque" peligro onClick={() => borrarPorClave(editor, clave)} />
    </div>
  );
}

const TEXTOS_VACIO = {
  imagen: { titulo: 'Agrega una imagen', ayuda: 'Arrástrala aquí, pégala (Ctrl+V) o elígela. PNG, JPG, WEBP o GIF.', boton: 'Elegir imagen' },
  infografia: { titulo: 'Agrega la infografía', ayuda: 'Una imagen grande; después escribe su descripción completa.', boton: 'Elegir imagen' },
  galeria: { titulo: 'Agrega las imágenes de la galería', ayuda: 'Elige o arrastra dos o más imágenes.', boton: 'Elegir imágenes', varios: true },
  audio: { titulo: 'Agrega el audio', ayuda: 'MP3, M4A, WAV u OGG. Después agrega la transcripción.', boton: 'Elegir audio' },
  pdf: { titulo: 'Agrega el PDF', ayuda: 'Se lee dentro de la clase.', boton: 'Elegir PDF' },
  archivos: { titulo: 'Agrega los archivos para descargar', ayuda: 'Plantillas, guías, hojas de cálculo… hasta 30.', boton: 'Elegir archivos', varios: true },
  video: { titulo: 'Agrega el video', ayuda: 'Pega un enlace de YouTube o Vimeo, o sube el archivo (MP4, MOV, WEBM).', boton: 'Subir archivo', enlace: 'Pegar enlace' },
  presentacion: { titulo: 'Agrega la presentación', ayuda: 'Un PDF de las diapositivas o un enlace de Google Slides o Canva.', boton: 'Subir PDF', enlace: 'Pegar enlace' },
  enlace: { titulo: 'Configura la tarjeta de enlace', ayuda: 'Dirección, título y una descripción corta.', enlace: 'Configurar' },
  embed: { titulo: 'Inserta un servicio', ayuda: 'Genially, Canva, H5P, Google, Padlet, Miro, Wordwall, Quizlet y más.', enlace: 'Pegar enlace' },
  html: { titulo: 'Escribe o pega tu HTML', ayuda: 'Se muestra aislado del resto de la página, como en el Aula.', enlace: 'Abrir el editor de código' },
};

function Vacio({ tipo, clave, editor, ctx, soloLectura }) {
  const t = TEXTOS_VACIO[tipo] || { titulo: 'Bloque sin configurar', ayuda: '', enlace: 'Configurar' };
  const Icono = BLOCK_META[tipo]?.icon;
  const conArchivo = Boolean(t.boton);
  const tipoDeArchivo = tipo === 'presentacion' ? 'presentacion' : tipo;
  const elegir = async () => {
    const files = await elegirArchivos({ accept: aceptarDe(tipoDeArchivo) || undefined, multiple: Boolean(t.varios) });
    for (const f of files) subirAlBloque(editor, clave, tipo, f, ctx);
  };
  return (
    <div className="ed-vacio" data-zona-clave={conArchivo ? clave : undefined} data-zona-tipo={conArchivo ? tipo : undefined}>
      {Icono && <span className="ed-vacio-icono"><Icono className="h-5 w-5" aria-hidden="true" /></span>}
      <div className="min-w-0 flex-1">
        <p className="ed-vacio-titulo">{t.titulo}</p>
        {t.ayuda && <p className="ed-vacio-ayuda">{t.ayuda}</p>}
      </div>
      {!soloLectura && (
        <div className="flex flex-wrap gap-2">
          {t.enlace && (
            <button type="button" className="ed-boton-sec" onClick={() => ctx?.abrirEdicion(clave)}>
              <Link2 className="h-4 w-4" aria-hidden="true" />{t.enlace}
            </button>
          )}
          {conArchivo && (
            <button type="button" className="ed-boton-pri" onClick={elegir}>
              <Upload className="h-4 w-4" aria-hidden="true" />{t.boton}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function Progreso({ subida, clave, editor }) {
  const pct = Math.round((subida.progreso || 0) * 100);
  const error = subida.estado === 'error';
  const cancelada = subida.estado === 'cancelada';
  return (
    <div className={`ed-progreso ${error || cancelada ? 'is-error' : ''}`} role="status" aria-live="polite">
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{subida.nombre}</p>
        {error || cancelada ? (
          <p className="text-xs text-[var(--aula-danger)]">{cancelada ? 'Subida cancelada.' : subida.error}</p>
        ) : (
          <>
            <div className="ed-progreso-barra" aria-hidden="true"><span style={{ width: `${pct}%` }} /></div>
            <p className="text-xs text-[var(--aula-muted)]">{subida.estado === 'verificando' ? 'Revisando el archivo…' : `Subiendo… ${pct} %`}</p>
          </>
        )}
      </div>
      {error || cancelada ? (
        <>
          <button type="button" className="ed-boton-sec" onClick={() => reintentarSubida(subida.id)}><RotateCcw className="h-4 w-4" aria-hidden="true" />Reintentar</button>
          <button type="button" className="ed-boton-sec" onClick={() => borrarPorClave(editor, clave)}><Trash2 className="h-4 w-4" aria-hidden="true" />Quitar</button>
        </>
      ) : (
        <button type="button" className="ed-boton-icono" aria-label={`Cancelar la subida de ${subida.nombre}`} onClick={() => cancelarSubida(subida.id)}>
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export function ListaDeProblemas({ problemas, avisos, onCorregir, soloLectura }) {
  if (!problemas.length && !avisos.length) return null;
  return (
    <div className={`ed-problemas ${problemas.length ? 'is-error' : 'is-aviso'}`} contentEditable={false}>
      <ul>
        {problemas.map((p, i) => (
          // eslint-disable-next-line react/no-array-index-key
          <li key={`p${i}`}><strong>Para la plataforma:</strong> {p.message}</li>
        ))}
        {avisos.map((a) => <li key={a}>{a}</li>)}
      </ul>
      {!soloLectura && onCorregir && <button type="button" className="ed-boton-sec" onClick={onCorregir}>Corregir</button>}
    </div>
  );
}

export default function VistaDeBloque({ node, selected, editor, getPos, updateAttributes }) {
  const ctx = useEditorDeClaseOpcional();
  const tipo = TIPO_POR_NODO[node.type.name];
  const datos = node.attrs.datos || emptyBlockData(tipo);
  const clave = node.attrs.clave;
  const subida = useSubida(node.attrs.subida);
  const soloLectura = !editor.isEditable;
  const [interactuar, setInteractuar] = useState(false);
  const vacio = estaVacio(tipo, datos);
  const subiendo = subida && subida.estado !== 'lista';

  const avisos = useMemo(() => (vacio || subiendo ? [] : Object.values(validateBlock(tipo, datos) || {})), [tipo, datos, vacio, subiendo]);
  const problemas = ctx?.problemasDe?.(clave) || [];
  const bloque = useMemo(() => ({ id: node.attrs.blockId, type: tipo, data: datos, allowDownload: Boolean(node.attrs.descarga) }), [node.attrs.blockId, tipo, datos, node.attrs.descarga]);
  const actualizar = (attrs) => updateAttributes(attrs);
  const archivoPermitido = BLOCK_ACCEPT[tipo];

  let cuerpo;
  if (subiendo && (vacio || !['galeria', 'archivos'].includes(tipo))) {
    cuerpo = <Progreso subida={subida} clave={clave} editor={editor} />;
  } else if (vacio) {
    cuerpo = <Vacio tipo={tipo} clave={clave} editor={editor} ctx={ctx} soloLectura={soloLectura} />;
  } else {
    cuerpo = (
      <div className="ed-bloque-vista" data-zona-clave={archivoPermitido && ['galeria', 'archivos'].includes(tipo) ? clave : undefined} data-zona-tipo={tipo}>
        <BlockView block={bloque} files={ctx?.archivos} />
        {/* Una capa encima evita que el primer clic entre al video o al iframe: primero se selecciona el bloque. */}
        {!(selected && interactuar) && (
          <div
            className="ed-bloque-escudo"
            aria-hidden="true"
            onDoubleClick={() => { if (!soloLectura) ctx?.abrirEdicion(clave); }}
          />
        )}
        {selected && ['video', 'audio', 'embed', 'html', 'pdf', 'presentacion', 'galeria'].includes(tipo) && (
          <button type="button" className="ed-probar" onMouseDown={(e) => e.preventDefault()} onClick={() => setInteractuar((v) => !v)}>
            {interactuar ? 'Terminar de probar' : 'Probar aquí'}
          </button>
        )}
        {subiendo && <Progreso subida={subida} clave={clave} editor={editor} />}
      </div>
    );
  }

  return (
    <NodeViewWrapper
      className={`ed-bloque ${selected ? 'is-seleccionado' : ''} ${problemas.length ? 'is-problema' : ''}`}
      data-tipo={tipo}
      data-clave={clave || undefined}
    >
      {selected && !soloLectura && (
        <BarraDelBloque tipo={tipo} datos={datos} descarga={Boolean(node.attrs.descarga)} clave={clave} editor={editor} getPos={getPos} ctx={ctx} actualizar={actualizar} />
      )}
      <div contentEditable={false}>{cuerpo}</div>
      <ListaDeProblemas problemas={problemas} avisos={avisos} soloLectura={soloLectura} onCorregir={() => ctx?.abrirEdicion(clave)} />
    </NodeViewWrapper>
  );
}
