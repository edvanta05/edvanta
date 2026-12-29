/** Biblioteca multimedia en un diálogo: elegir un archivo o subir uno nuevo. */
import { useCallback, useState } from 'react';
import { AudioLines, FileText, Lock } from 'lucide-react';
import { Modal } from '../../../aula/ui/Dialog';
import { FileUploader } from '../../../aula/ui/FileUploader';
import { Checkbox, errorsFrom, TextInput } from '../../../aula/ui/Form';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../../aula/ui/States';
import { Pagination, SearchInput } from '../../../aula/ui/Table';
import { Segmented } from '../../../aula/ui/Tabs';
import { Button } from '../../../aula/ui/Button';
import { fmtBytes } from '../../../aula/labels';
import { fileUrl, post, useStudioGet } from '../../api';
import { useStudio } from '../../contexto';

export const EXTENSIONES = { imagen: ['png', 'jpg', 'jpeg', 'webp', 'gif'], audio: ['mp3', 'm4a', 'wav', 'ogg'], documento: ['pdf', 'docx', 'pptx', 'xlsx', 'csv', 'txt', 'zip'] };
export const esImagen = (m) => EXTENSIONES.imagen.includes(m.extension);

export function MiniaturaDeMedio({ m, className = '' }) {
  if (esImagen(m)) return <img src={fileUrl(m.fileId)} alt="" loading="lazy" className={`h-full w-full object-cover ${className}`} />;
  const Icono = EXTENSIONES.audio.includes(m.extension) ? AudioLines : FileText;
  return <span className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#5E51A8]"><Icono className="h-7 w-7" aria-hidden="true" /><span className="text-xs font-bold uppercase">{m.extension}</span></span>;
}

/** Subir y describir un archivo. Llama a onListo con el medio creado. */
export function SubirMedio({ clase, onListo }) {
  const [archivo, setArchivo] = useState(null);
  const [f, setF] = useState({ titulo: '', alt: '', creditos: '', licencia: '', publico: true });
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const poner = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const [contexto] = useState(() => ({ accept: clase ? EXTENSIONES[clase] : Object.values(EXTENSIONES).flat() }));
  const { fields, general } = errorsFrom(error, ['titulo', 'alt', 'creditos', 'licencia']);
  const imagen = archivo && EXTENSIONES.imagen.includes(archivo.extension);
  const guardar = async (e) => {
    e.preventDefault(); e.stopPropagation();
    setOcupado(true); setError(null);
    try { onListo(await post('/medios', { fileId: archivo.id, ...f })); } catch (err) { setError(err); setOcupado(false); }
  };
  return (
    <form onSubmit={guardar} className="flex flex-col gap-4" noValidate>
      <FileUploader purpose="contenido" context={contexto} accept={contexto.accept.map((x) => `.${x}`).join(',')} value={archivo} onChange={(a) => { setArchivo(a); if (a) setF((v) => ({ ...v, titulo: v.titulo || a.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ') })); }} />
      {archivo && (
        <>
          <TextInput label="Título" value={f.titulo} onChange={poner('titulo')} error={fields.titulo} required />
          <TextInput label="Texto alternativo" value={f.alt} onChange={poner('alt')} error={fields.alt} required={imagen} hint={imagen ? 'Describe la imagen para quien no puede verla.' : 'Opcional en audios y documentos.'} />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Créditos" value={f.creditos} onChange={poner('creditos')} error={fields.creditos} placeholder="Autor o fuente" />
            <TextInput label="Licencia" value={f.licencia} onChange={poner('licencia')} error={fields.licencia} placeholder="Propia, CC BY 4.0…" />
          </div>
          <Checkbox label="Se puede ver en páginas públicas" description="Hace falta para publicar un contenido que lo use." checked={f.publico} onChange={poner('publico')} />
          {general && <Alert tone="danger">{general}</Alert>}
          <div className="flex justify-end"><Button type="submit" loading={ocupado}>Guardar en la biblioteca</Button></div>
        </>
      )}
    </form>
  );
}

export default function ElegirMedio({ clase, onElegir, onCerrar }) {
  const { puede } = useStudio();
  const [modo, setModo] = useState('biblioteca');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const buscar = useCallback((t) => { setQ(t); setPage(1); }, []);
  const { data, error, loading, reload } = useStudioGet(modo === 'biblioteca' ? `/medios?clase=${clase || ''}&pageSize=24&page=${page}&q=${encodeURIComponent(q)}` : null);
  return (
    <Modal open onClose={onCerrar} size="lg" title={{ imagen: 'Elegir una imagen', audio: 'Elegir un audio', documento: 'Elegir un documento' }[clase] || 'Elegir un archivo'}>
      {puede('medios.editar') && <div className="mb-4"><Segmented label="Origen del archivo" value={modo} onChange={setModo} options={[{ value: 'biblioteca', label: 'Biblioteca' }, { value: 'subir', label: 'Subir uno nuevo' }]} /></div>}
      {modo === 'subir' ? <SubirMedio clase={clase} onListo={onElegir} /> : (
        <>
          <SearchInput value={q} onChange={buscar} placeholder="Título, descripción o nombre del archivo" />
          <div className="mt-4">
            {error ? <ErrorState error={error} onRetry={reload} /> : loading && !data ? <LoadingBlock rows={3} /> : !data?.items.length
              ? <EmptyState title={q ? 'Nada coincide' : 'La biblioteca está vacía'} description={puede('medios.editar') ? 'Sube un archivo para usarlo aquí.' : 'Pide a quien edita la biblioteca que suba el archivo.'} />
              : (
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {data.items.map((m) => (
                    <li key={m.id}>
                      <button type="button" onClick={() => onElegir(m)} className="block w-full overflow-hidden rounded-xl border border-[var(--aula-border)] text-left hover:border-[#5E51A8]">
                        <span className="block aspect-[4/3] bg-[var(--aula-surface-muted)]"><MiniaturaDeMedio m={m} /></span>
                        <span className="block p-2"><span className="block truncate text-xs font-semibold">{m.titulo}</span><span className="flex items-center gap-1 text-[11px] text-[var(--aula-muted)]">{!m.publico && <Lock className="h-3 w-3" aria-label="Privado" />}{fmtBytes(m.peso)}</span></span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            {data && <Pagination page={data.page} pages={data.pages} total={data.total} pageSize={data.pageSize} onPage={setPage} />}
          </div>
        </>
      )}
    </Modal>
  );
}
