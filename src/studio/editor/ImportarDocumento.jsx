/** Traer texto de Word, HTML, Markdown o JSON a los bloques del documento. Nada sale del navegador hasta guardar. */
import { useMemo, useRef, useState } from 'react';
import { FileUp } from 'lucide-react';
import { importarHtml, importarMarkdown } from '../../../api/lib/estudio/importar.js';
import { leerDocumento, MAX_BLOQUES, mapearTextos, nuevoId } from '../../../api/lib/estudio/documento.js';
import { expandir } from '../../../api/lib/estudio/citas.js';
import { BLOQUES } from '../../../api/lib/estudio/bloques.js';
import { Button } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import { Checkbox } from '../../aula/ui/Form';
import { Alert } from '../../aula/ui/States';
import { post } from '../api';
import { useStudio } from '../contexto';
import { limpiar } from './limpiar';

const parece = (t) => /<(p|h[1-6]|ul|ol|table|div|section|article)[\s>]/i.test(t);
async function leerArchivo(f) {
  if (f.size > 12e6) throw new Error('El archivo supera 12 MB. Divídelo y tráelo por partes.');
  if (/\.docx$/i.test(f.name)) { const { textoWord } = await import('../../aula/blocks/ImportarClases'); return importarHtml(await textoWord(await f.arrayBuffer())); }
  const t = await f.text();
  if (/\.html?$/i.test(f.name)) return importarHtml(t);
  if (/\.(md|markdown|txt)$/i.test(f.name)) return importarMarkdown(t);
  if (/\.json$/i.test(f.name)) {
    let d; try { d = JSON.parse(t); } catch { throw new Error('El archivo JSON está dañado.'); }
    d = d?.datos || d;
    if (!Array.isArray(d?.bloques) || d.bloques.some((b) => !b?.tipo)) throw new Error('Ese JSON no es un documento exportado de Studio.');
    return { titulo: '', bloques: leerDocumento(d, { limpiar }).bloques, fuentes: [] };
  }
  throw new Error('Usa un archivo .docx, .html, .md, .txt o .json.');
}

/** Registra las fuentes (pendientes de verificar) y cambia [n] por su marca. */
async function registrar(bloques, fuentes, avisar) {
  const ids = [];
  for (const [i, f] of fuentes.entries()) {
    avisar(`Guardando la fuente ${i + 1} de ${fuentes.length}…`);
    const url = /^https?:\/\//i.test(f.url || '') ? f.url : '';
    const titulo = f.cita.replace(url, '').replace(/\s*(Disponible en:?|Available from:?)\s*$/i, '').trim().slice(0, 1000) || url;
    const doi = (/\b(10\.\d{4,9}\/[^\s"<>]+?)[.,;)]*$/i.exec(url) || /\b(10\.\d{4,9}\/[^\s"<>]+?)[.,;)]*(?:\s|$)/i.exec(f.cita) || [])[1];
    const pmid = (/PMID:?\s*(\d{5,9})/i.exec(f.cita) || /pubmed\.ncbi\.nlm\.nih\.gov\/(\d{5,9})/i.exec(url) || [])[1];
    try { ids.push(await post('/referencias', { tipo: doi || pmid ? 'articulo' : 'web', titulo, url, ...(doi ? { doi } : {}), ...(pmid ? { pmid } : {}) })); } catch (e) {
      if (e.code !== 'ya_existe' || !e.details?.id) throw e;
      ids.push({ id: e.details.id });
    }
  }
  const usadas = new Set();
  const doc = mapearTextos({ bloques }, (t) => t.replace(/\[(\d{1,3}(?:\s*[-–,]\s*\d{1,3})*)\]/g, (todo, dentro) => {
    const n = expandir(dentro);
    if (n.some((x) => !ids[x - 1])) return todo;
    return n.map((x) => { usadas.add(ids[x - 1].id); return `[@${ids[x - 1].id}]`; }).join('');
  }));
  return { bloques: doc.bloques, sueltas: ids.map((r) => r.id).filter((id) => !usadas.has(id)) };
}

export default function ImportarDocumento({ actuales, onImportar, onCerrar }) {
  const { puede } = useStudio();
  const [texto, setTexto] = useState('');
  const [rico, setRico] = useState('');
  const [archivo, setArchivo] = useState(null);
  const [error, setError] = useState(null);
  const [reemplazar, setReemplazar] = useState(false);
  const [conFuentes, setConFuentes] = useState(true);
  const [estado, setEstado] = useState('');
  const campo = useRef(null);
  const leido = useMemo(() => {
    if (archivo) return archivo.leido;
    if (rico) return importarHtml(rico);
    if (!texto.trim()) return null;
    return parece(texto) ? importarHtml(texto) : importarMarkdown(texto);
  }, [archivo, rico, texto]);
  const abrir = async (f) => {
    if (!f) return;
    setError(null); setEstado('Leyendo el archivo…');
    try { setArchivo({ nombre: f.name, leido: await leerArchivo(f) }); setRico(''); setTexto(''); } catch (e) { setArchivo(null); setError(e.message); }
    setEstado('');
  };
  const cuenta = useMemo(() => { const c = {}; leido?.bloques.forEach((b) => { c[b.tipo] = (c[b.tipo] || 0) + 1; }); return Object.entries(c).map(([t, n]) => `${n} ${BLOQUES[t].etiqueta.toLowerCase()}`).join(', '); }, [leido]);
  const total = (reemplazar ? 0 : actuales) + (leido?.bloques.length || 0);
  const guardaFuentes = leido?.fuentes.length > 0 && puede('referencias.editar');
  const importar = async () => {
    setError(null); setEstado('Preparando…');
    try {
      // Con claves nuevas: el mismo archivo se puede traer dos veces.
      let bloques = leido.bloques.map((b) => ({ ...b, id: nuevoId() })); let sueltas = [];
      if (guardaFuentes && conFuentes) ({ bloques, sueltas } = await registrar(bloques, leido.fuentes, setEstado));
      else if (leido.fuentes.length) {
        const seguro = document.createElement('div');
        const li = leido.fuentes.map((f) => { seguro.textContent = f.cita; return `<li>${seguro.innerHTML}</li>`; }).join('');
        bloques.push({ id: nuevoId(), tipo: 'encabezado', datos: { texto: 'Fuentes', nivel: '2' } }, { id: nuevoId(), tipo: 'texto', datos: { html: `<ol>${li}</ol>` } });
      }
      onImportar({ bloques, titulo: leido.titulo, sueltas, reemplazar });
    } catch (e) { setError(`${e.message} Nada cambió en el documento.`); setEstado(''); }
  };
  return (
    <Modal open onClose={onCerrar} size="lg" dismissable={!estado} title="Importar texto" description="Los títulos, listas y tablas pasan a bloques. Las imágenes se agregan después desde la biblioteca."
      footer={<><Button variant="ghost" onClick={onCerrar} disabled={Boolean(estado)}>Cancelar</Button><Button onClick={importar} loading={Boolean(estado)} disabled={!leido?.bloques.length || total > MAX_BLOQUES}>{reemplazar ? 'Reemplazar el contenido' : 'Agregar al final'}</Button></>}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="secondary" icon={FileUp} onClick={() => campo.current?.click()}>Elegir un archivo</Button>
          <input ref={campo} type="file" accept=".docx,.html,.htm,.md,.markdown,.txt,.json" className="sr-only" tabIndex={-1} aria-label="Archivo para importar" onChange={(e) => { abrir(e.target.files?.[0]); e.target.value = ''; }} />
          <span className="text-sm text-[var(--aula-muted)]">{archivo ? archivo.nombre : 'Word, HTML, Markdown o un JSON de Studio'}</span>
        </div>
        <label className="flex flex-col gap-1.5 text-sm font-semibold">O pega el texto
          <textarea rows={7} value={texto} placeholder="Pega desde Word, Google Docs, una página o un texto en Markdown" className="w-full rounded-xl border border-[var(--aula-border-strong)] p-3 text-sm font-normal"
            onChange={(e) => { setTexto(e.target.value); setRico(''); setArchivo(null); }}
            onPaste={(e) => { const html = e.clipboardData.getData('text/html'); if (parece(html)) { e.preventDefault(); setTexto(e.clipboardData.getData('text/plain')); setRico(html); setArchivo(null); } }} />
        </label>
        {leido && (leido.bloques.length
          ? <Alert tone={total > MAX_BLOQUES ? 'danger' : 'info'} title={leido.titulo || `${leido.bloques.length} bloques`}>{cuenta}.{leido.fuentes.length > 0 && ` Se encontraron ${leido.fuentes.length} fuentes.`}{total > MAX_BLOQUES && ` El documento quedaría con ${total} bloques y admite ${MAX_BLOQUES}: divídelo.`}</Alert>
          : <Alert tone="warning">No se encontró texto para importar.</Alert>)}
        {guardaFuentes && <Checkbox label={`Guardar las ${leido.fuentes.length} fuentes en la biblioteca`} description="Quedan pendientes de verificar y los números [1], [2]… se enlazan con ellas. Si no, van como una lista al final del texto." checked={conFuentes} onChange={(e) => setConFuentes(e.target.checked)} />}
        {actuales > 0 && leido && <Checkbox label="Reemplazar lo que hay ahora" description="Se puede deshacer." checked={reemplazar} onChange={(e) => setReemplazar(e.target.checked)} />}
        {estado && <p role="status" className="text-sm text-[var(--aula-muted)]">{estado}</p>}
        {error && <Alert tone="danger">{error}</Alert>}
      </div>
    </Modal>
  );
}
