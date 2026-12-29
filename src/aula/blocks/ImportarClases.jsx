import { useRef, useState } from 'react';
import { getSchema } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import DOMPurify from 'dompurify';
import { Modal } from '../ui/Dialog';
import { FileUploader } from '../ui/FileUploader';
import { post } from '../api';
import { leerExperiencia, parrafosDeDocumento } from '../../../api/lib/experiencia.js';
import { importarHTML } from './EditorDeClase';

const esquema = getSchema([StarterKit.configure({ heading: { levels: [3] }, horizontalRule: false, code: false, codeBlock: false })]);
const normal = t => String(t).trim().replace(/\s+/g, ' ').toLocaleLowerCase('es');
const escapar = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const campo = 'w-full rounded-lg border border-[var(--aula-border)] bg-[var(--aula-bg)] p-2 text-sm';
const accion = 'rounded-lg bg-[var(--aula-primary)] px-4 py-2 text-sm font-bold text-white disabled:opacity-40';

// Se extrae únicamente el texto principal de Word. No se ejecutan macros ni se abren vínculos o archivos externos.
export async function textoWord(buffer) {
  const vista = new DataView(buffer);
  const u16 = i => vista.getUint16(i, true);
  const u32 = i => vista.getUint32(i, true);
  const bytes = new Uint8Array(buffer);
  const dec = new TextDecoder();
  let final = bytes.length - 22;
  while (final > 0 && bytes.length - final < 65560 && u32(final) !== 0x06054b50) final--;
  if (final <= 0 || u32(final) !== 0x06054b50) throw Error('Documento de Word no reconocido.');
  let pos = u32(final + 16);
  for (let i = 0; i < Math.min(3000, u16(final + 10)); i++) {
    if (u32(pos) !== 0x02014b50) break;
    const nombre = dec.decode(bytes.subarray(pos + 46, pos + 46 + u16(pos + 28)));
    if (nombre !== 'word/document.xml') {
      pos += 46 + u16(pos + 28) + u16(pos + 30) + u16(pos + 32);
      continue;
    }
    const local = u32(pos + 42);
    if (u32(local) !== 0x04034b50 || u16(pos + 8) & 1 || ![0,8].includes(u16(pos + 10))) throw Error('Guarda una copia DOCX sin contraseña.');
    const inicio = local + 30 + u16(local + 26) + u16(local + 28);
    const archivo = new Blob([bytes.slice(inicio, inicio + u32(pos + 20))]);
    const flujo = u16(pos + 10) === 8 ? archivo.stream().pipeThrough(new DecompressionStream('deflate-raw')) : archivo.stream();
    const lector = flujo.getReader();
    const partes = [];
    let total = 0;
    for (;;) {
      const { done, value } = await lector.read();
      if (done) break;
      total += value.length;
      if (total > 4000000) { await lector.cancel(); throw Error('Divide el documento en varias clases.'); }
      partes.push(value);
    }
    const xml = await new Blob(partes).text();
    if (/<!DOCTYPE|<!ENTITY/i.test(xml)) throw Error('Documento no compatible.');
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    const buscar = (n, t) => [...n.getElementsByTagNameNS('*', t)];
    if (buscar(doc, 'parsererror').length || !buscar(doc, 'body').length) throw Error('No se pudo leer el texto de Word.');
    const p = n => {
      const estilo = buscar(n, 'pStyle')[0]?.getAttribute('w:val') || '';
      const tag = /^(heading|t[ií]tulo)1$/i.test(estilo) ? 'h1' : /^(heading|t[ií]tulo)2$/i.test(estilo) ? 'h2' : 'p';
      const t = buscar(n, 'r').map(r => {
        let s = buscar(r, 't').map(t => escapar(t.textContent)).join('');
        for (const m of ['b','i','u']) if (buscar(r, m).some(v => !['0','false','none'].includes(v.getAttribute('w:val')))) s = `<${m}>${s}</${m}>`;
        return s;
      }).join('');
      return t ? `<${tag}>${t}</${tag}>` : '';
    };
    return [...buscar(doc, 'body')[0].children].map(n => {
      if (n.localName === 'p') return p(n);
      if (n.localName !== 'tbl') return '';
      return '<table>' + buscar(n, 'tr').map(f => '<tr>' + buscar(f, 'tc').map(c => '<td>' + buscar(c, 'p').map(p).join('') + '</td>').join('') + '</tr>').join('') + '</table>';
    }).join('');
  }
  throw Error('No se encontró el cuerpo del documento.');
}

export async function leerArchivo(f) {
  if (f.size > 12000000) throw Error('El archivo supera 12 MB.');
  const nombre = f.name.replace(/\.[^.]+$/, '').replaceAll('_', ' ');
  if (/\.json$/i.test(f.name)) {
    const entrada = JSON.parse(await f.text());
    return (Array.isArray(entrada) ? entrada : [entrada]).map(x => ({
      title: x.title || nombre, type: 'experiencia', data: leerExperiencia(x.data || x),
    }));
  }
  let html;
  if (/\.docx$/i.test(f.name)) html = await textoWord(await f.arrayBuffer());
  else if (/\.html?$/i.test(f.name)) html = await f.text();
  else if (/\.txt$/i.test(f.name)) html = (await f.text()).split(/\r?\n/).filter(t => t.trim()).map(t => {
    const tag = t.startsWith('# ') ? 'h1' : t.startsWith('## ') ? 'h2' : 'p';
    return `<${tag}>${escapar(t.replace(/^#{1,2} /, ''))}</${tag}>`;
  }).join('');
  else throw Error('Formato no compatible.');
  if (html.length > 250000) throw Error('Divide el documento en varias clases.');
  if (/<\s*(img|iframe|audio|video|embed|object)\b/i.test(html)) throw Error('Separa los archivos multimedia e insértalos desde el editor.');
  const raiz = document.createElement('div');
  raiz.append(DOMPurify.sanitize(html, { RETURN_DOM_FRAGMENT: true, ALLOW_DATA_ATTR: false, ALLOWED_ATTR: ['href','start'] }));
  const clases = [];
  let actual;
  for (const n of raiz.childNodes) {
    if (!n.textContent.trim()) continue;
    if (!actual || n.nodeName === 'H1') {
      actual = { title: n.nodeName === 'H1' ? n.textContent.trim() : nombre, grupos: [] };
      clases.push(actual);
      if (n.nodeName === 'H1') continue;
    }
    if (!actual.grupos.length || n.nodeName === 'H2') {
      actual.grupos.push({ titulo: n.nodeName === 'H2' ? n.textContent.trim() : 'Desarrollo', html: '' });
      if (n.nodeName === 'H2') continue;
    }
    actual.grupos.at(-1).html += n.outerHTML || `<p>${escapar(n.textContent)}</p>`;
  }
  if (!clases.length) throw Error('El archivo está vacío.');
  return clases.map(({ title, grupos }) => {
    const secciones = grupos.map(({ titulo, html }) => {
      const documento = importarHTML(html, esquema);
      for (const n of documento.content) if (n.type === 'material' && n.attrs.tipo === 'tabla') {
        n.attrs.titulo ||= titulo;
        n.attrs.fuente = f.name;
      }
      return { titulo, documento, parrafos: parrafosDeDocumento(documento) };
    });
    const parrafos = secciones.flatMap(s => s.parrafos);
    if (!parrafos.length) throw Error(`Falta contenido en «${title}».`);
    return { title, type: 'experiencia', data: {
      gancho: { titulo: title, texto: '' }, objetivos: [''], secciones, resumen: [''], referencias: [{ cita: f.name, url: '' }],
    } };
  });
}

export function revisarLote(filas, existentes) {
  const usados = new Set(existentes.map(l => normal(l.title)));
  return filas.map(f => {
    const t = normal(f.title);
    if (!t || f.title.length > 160) return 'Escribe un título de hasta 160 caracteres.';
    if (usados.has(t)) return 'Este título ya existe en el módulo o en el lote.';
    usados.add(t);
    try {
      if (f.type === 'experiencia') leerExperiencia(f.data);
      else if (!f.data.fileId) return 'Sube la guía.';
      return '';
    } catch (e) { return e.message; }
  });
}

// Detenerse al primer error evita lanzar el resto del lote si el servidor rechaza una clase.
// Ante una respuesta ambigua se revisa el módulo antes de volver a crear.
export async function guardarLote(modulo, filas, informar, enviar = post) {
  const avisos = revisarLote(filas, modulo.lessons);
  if (!filas.length || filas.length > 30 || avisos.some(Boolean)) throw Error(avisos.find(Boolean) || 'Selecciona entre 1 y 30 clases.');
  for (const [i, fila] of filas.entries()) {
    const { id } = await enviar(`/admin/modules/${modulo.id}/lessons`, {
      title: fila.title.trim(), subtitle: '', isRequired: false, completionRule: 'manual', minSeconds: 0, durationMinutes: null,
    });
    if (!id) throw Error('Comprueba el módulo antes de continuar.');
    informar(i, id, false);
    const bloque = await enviar(`/admin/lessons/${id}/blocks`, {
      type: fila.type, data: fila.type === 'experiencia' ? leerExperiencia(fila.data) : fila.data,
      allowDownload: Boolean(fila.descargar), position: 'inicio',
    });
    if (!bloque?.block?.id) throw Error('Revisa el bloque de la clase recién creada.');
    informar(i, id, true);
  }
}

export default function ImportarClases({ modulo, cerrar }) {
  const [filas, actualizar] = useState([]);
  const [estado, informar] = useState({});
  const [aviso, avisar] = useState('');
  const [ocupado, esperar] = useState(false);
  const [iniciado, iniciar] = useState(false);
  const [completo, terminar] = useState(false);
  const cerrojo = useRef(false);
  const problemas = revisarLote(filas, modulo.lessons);
  const editar = (i, cambio) => actualizar(prev => prev.map((f, k) => i === k ? { ...f, ...cambio } : f));
  async function preparar(e) {
    const archivos = Array.from(e.target.files);
    e.target.value = '';
    if (!archivos.length) return;
    if (archivos.length > 30 || archivos.reduce((n, f) => n + f.size, 0) > 40000000) { avisar('Elige hasta 30 archivos con un total de 40 MB.'); return; }
    esperar(true); avisar('');
    try {
      const propuestas = [];
      for (const f of archivos) {
        try { propuestas.push(...await leerArchivo(f)); }
        catch (err) { throw Error(f.name + ' · ' + err.message); }
        if (filas.length + propuestas.length > 30) throw Error('El máximo por lote es de 30 clases.');
      }
      actualizar(prev => [...prev, ...propuestas]);
    } catch (err) { avisar(err.message); } finally { esperar(false); }
  }
  async function crear() {
    if (cerrojo.current || ocupado || iniciado) return;
    cerrojo.current = true;
    iniciar(true); esperar(true); avisar('');
    try {
      await guardarLote(modulo, filas, (i, id, lista) => informar(v => ({ ...v, [i]: { id, lista } })));
      terminar(true);
    } catch (err) {
      avisar(`Se detuvo la carga. ${err.message} Revisa las clases creadas en el módulo antes de volver a importar las pendientes.`);
    } finally { esperar(false); }
  }
  return <Modal open size="xl" title={`Importar clases y guías · ${modulo.title}`} dismissable={!ocupado} onClose={ocupado ? undefined : () => cerrar(iniciado)}
    footer={<div className="flex flex-wrap items-center gap-3">
      <button type="button" disabled={ocupado} onClick={() => cerrar(iniciado)}>{iniciado ? 'Volver al módulo' : 'Cancelar'}</button>
      {!iniciado && <button type="button" className={accion} disabled={ocupado || !filas.length || filas.length > 30 || problemas.some(Boolean)} onClick={crear}>Crear borradores ({filas.length})</button>}
    </div>}>
    <div className="grid gap-4">
      {!iniciado && <fieldset className="grid gap-3" disabled={ocupado}>
        <p className="text-sm">Selecciona documentos de Word, HTML, TXT o clases de Edvanta en JSON. Cada título de nivel 1 inicia una clase y cada título de nivel 2 abre una sección. En TXT usa # y ##.</p>
        <p className="text-sm">De Word se importan texto, negrita, cursiva, subrayado y tablas simples. Revisa listas y enlaces. Añade las imágenes y los archivos desde cada sección.</p>
        <label className="grid gap-2 text-sm font-semibold">Seleccionar documentos
          <input type="file" accept=".docx,.html,.htm,.txt,.json" multiple onChange={preparar} className={campo} />
        </label>
        {filas.length < 30 && <FileUploader label="Agregar guía PDF como clase" purpose="contenido" context={{ accept: ['pdf'] }}
          value={null} onChange={f => { if (f) actualizar(prev => [...prev, { type: 'pdf', title: f.name.replace(/\.pdf$/i, ''), data: { title: f.name, fileId: f.id, description: '' } }]); }} />}
        <p className="text-sm">Hasta 30 borradores opcionales por lote. Puedes ajustar su obligatoriedad después. Crear borradores no publica el curso.</p>
      </fieldset>}
      {filas.map((f, i) => {
        const d = f.data;
        const set = patch => editar(i, { data: { ...d, ...patch } });
        const campos = [
          ['Situación inicial', d.gancho?.texto, t => set({ gancho: { ...d.gancho, texto: t } })],
          ['Primer objetivo', d.objetivos?.[0], t => set({ objetivos: [t, ...d.objetivos.slice(1)] })],
          ['Primera idea del resumen', d.resumen?.[0], t => set({ resumen: [t, ...d.resumen.slice(1)] })],
          ['Primera referencia', d.referencias?.[0]?.cita, t => set({ referencias: [{ ...d.referencias[0], cita: t }, ...d.referencias.slice(1)] })],
        ];
        return <details key={i} className="rounded-xl border border-[var(--aula-border)] p-3">
          <summary className="cursor-pointer font-semibold">{i + 1}. {f.title || 'Sin título'} · {estado[i] ? (estado[i].lista ? 'Creada' : 'Revisar contenido') + ' #' + estado[i].id : problemas[i] || 'Lista para crear'}</summary>
          <fieldset className="mt-3 grid gap-3" disabled={iniciado || ocupado}>
            <label>Título<input value={f.title} maxLength={160} className={campo} onChange={e => editar(i, { title: e.target.value })} /></label>
            {f.type === 'experiencia' && <>
              {campos.map(([label,v,fn]) => <label key={label}>{label}<textarea rows={2} className={campo} value={v || ''} onChange={e => fn(e.target.value)} /></label>)}
              {d.secciones.map((s, j) => <details key={j}><summary>{s.titulo}</summary>{s.parrafos.map((p, k) => <p key={k}>{p}</p>)}</details>)}
            </>}
            <label><input type="checkbox" checked={!!f.descargar} onChange={e => editar(i, { descargar: e.target.checked })} /> Permitir descargas de archivos del aula</label>
            <button type="button" className="justify-self-end underline" onClick={() => actualizar(filas.filter((_,j) => i !== j))}>Quitar del lote</button>
          </fieldset>
        </details>;
      })}
      {ocupado && <p role="status">Procesando el lote…</p>}
      {completo && <p role="status">Borradores creados. Revisa el contenido en cada clase antes de publicar.</p>}
      {aviso && <p role="alert">{aviso}</p>}
    </div>
  </Modal>;
}
