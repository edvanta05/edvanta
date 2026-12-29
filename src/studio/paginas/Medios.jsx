/** Biblioteca multimedia: archivos con su descripción, créditos y licencia. */
import { useCallback, useState } from 'react';
import { Download, Lock, Upload } from 'lucide-react';
import { useTableState } from '../../aula/hooks';
import { fmtBytes, fmtDate } from '../../aula/labels';
import { Button } from '../../aula/ui/Button';
import { ConfirmDialog, Modal } from '../../aula/ui/Dialog';
import { Checkbox, errorsFrom, TextInput } from '../../aula/ui/Form';
import { PageHeader } from '../../aula/ui/Page';
import { Alert, EmptyState, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { FilterSelect, Pagination, SearchInput } from '../../aula/ui/Table';
import { useToast } from '../../aula/ui/Toast';
import { del, fileUrl, put, useStudioGet } from '../api';
import { useStudio } from '../contexto';
import { esImagen, MiniaturaDeMedio, SubirMedio } from '../editor/bloques/ElegirMedio';

function Ficha({ m, onCerrar, onCambio }) {
  const { puede } = useStudio();
  const toast = useToast();
  const edita = puede('medios.editar');
  const [f, setF] = useState({ titulo: m.titulo, alt: m.alt, creditos: m.creditos, licencia: m.licencia, etiquetas: m.etiquetas.join(', '), publico: m.publico });
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const [quitar, setQuitar] = useState(false);
  const poner = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const { fields, general } = errorsFrom(error, ['titulo', 'alt', 'creditos', 'licencia']);
  const guardar = async (e) => {
    e.preventDefault();
    if (esImagen(m) && !f.alt.trim()) { setError({ message: 'Describe la imagen para quien no puede verla.', field: 'alt' }); return; }
    setOcupado(true); setError(null);
    try { await put(`/medios/${m.id}`, { ...f, etiquetas: f.etiquetas.split(',') }); toast.success('Archivo actualizado.'); onCambio(); } catch (err) { setError(err); setOcupado(false); }
  };
  return (
    <Modal open onClose={onCerrar} size="lg" title={m.titulo} description={`${m.nombre} · ${fmtBytes(m.peso)} · ${fmtDate(m.creadoEn)}`}
      footer={<>{edita && <Button variant="danger-soft" className="mr-auto" onClick={() => setQuitar(true)}>Quitar</Button>}<Button variant="secondary" icon={Download} href={fileUrl(m.fileId, { download: true })}>Descargar</Button>{edita && <Button type="submit" form="md-ficha" loading={ocupado}>Guardar</Button>}</>}>
      <div className="grid gap-5 md:grid-cols-[14rem_1fr]">
        <div>{/^audio\//.test(m.mime) ? <audio controls src={fileUrl(m.fileId)} className="w-full" /> : <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[var(--aula-surface-muted)]"><MiniaturaDeMedio m={m} className="!object-contain" /></div>}</div>
        <form id="md-ficha" onSubmit={guardar} noValidate><fieldset disabled={!edita} className="flex flex-col gap-4">
          <TextInput label="Título" required value={f.titulo} onChange={poner('titulo')} error={fields.titulo} />
          <TextInput label="Texto alternativo" required={esImagen(m)} value={f.alt} onChange={poner('alt')} error={fields.alt} />
          <div className="grid gap-4 sm:grid-cols-2"><TextInput label="Créditos" value={f.creditos} onChange={poner('creditos')} error={fields.creditos} /><TextInput label="Licencia" value={f.licencia} onChange={poner('licencia')} error={fields.licencia} /></div>
          <TextInput label="Etiquetas" value={f.etiquetas} onChange={poner('etiquetas')} hint="Separadas por comas." />
          <Checkbox label="Se puede ver en páginas públicas" description="Hace falta para publicar un contenido que lo use." checked={f.publico} onChange={poner('publico')} />
          {general && <Alert tone="danger">{general}</Alert>}
        </fieldset></form>
      </div>
      <ConfirmDialog open={quitar} onClose={() => setQuitar(false)} tone="danger" title="¿Quitar este archivo de la biblioteca?" description="Deja de poder elegirse. Si algún contenido lo usa, no se quita." confirmLabel="Quitar" onConfirm={async () => { await del(`/medios/${m.id}`); toast.success('Archivo quitado.'); onCambio(); }} />
    </Modal>
  );
}

export default function Medios() {
  const { puede } = useStudio();
  const toast = useToast();
  const t = useTableState({});
  const { data, error, loading, reload } = useStudioGet(`/medios?${t.query({ pageSize: 36 })}`);
  const [abierto, setAbierto] = useState(null);
  const [subir, setSubir] = useState(false);
  const buscar = useCallback((q) => t.update({ q }), [t]);
  const sube = puede('medios.editar') && <Button icon={Upload} onClick={() => setSubir(true)}>Subir un archivo</Button>;
  return (
    <>
      <PageHeader title="Biblioteca multimedia" description="Imágenes, audios y documentos para usar en cualquier contenido." actions={sube} />
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <SearchInput value={t.state.q} onChange={buscar} placeholder="Título, descripción o nombre del archivo" className="min-w-56 flex-1" />
        <FilterSelect label="Tipo" value={t.state.clase} onChange={(clase) => t.update({ clase })} options={[{ value: 'imagen', label: 'Imágenes' }, { value: 'audio', label: 'Audios' }, { value: 'documento', label: 'Documentos' }]} />
      </div>
      {error ? <ErrorState error={error} onRetry={reload} /> : loading && !data ? <LoadingBlock rows={4} /> : !data.items.length
        ? <EmptyState title={t.state.q || t.state.clase ? 'Ningún archivo coincide' : 'La biblioteca está vacía'} description={t.state.q || t.state.clase ? 'Prueba con otra palabra o tipo.' : 'Los archivos que subas quedan disponibles para todos los contenidos.'} action={!t.state.q && !t.state.clase && sube} />
        : (
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {data.items.map((m) => (
              <li key={m.id}><button type="button" onClick={() => setAbierto(m)} className="block w-full overflow-hidden rounded-2xl border border-[var(--aula-border)] bg-white text-left hover:border-[var(--studio-morado)]">
                <span className="block aspect-[4/3] bg-[var(--aula-surface-muted)]"><MiniaturaDeMedio m={m} /></span>
                <span className="block px-3 py-2.5"><span className="block truncate text-sm font-semibold">{m.titulo}</span><span className="flex items-center gap-1.5 text-xs text-[var(--aula-muted)]">{m.publico ? 'Público' : <><Lock className="h-3 w-3" aria-hidden="true" /> Privado</>} · {fmtBytes(m.peso)}</span></span>
              </button></li>
            ))}
          </ul>
        )}
      {data && <Pagination page={data.page} pages={data.pages} total={data.total} pageSize={data.pageSize} onPage={(page) => t.update({ page }, { resetPage: false })} />}
      {abierto && <Ficha key={abierto.id} m={abierto} onCerrar={() => setAbierto(null)} onCambio={() => { setAbierto(null); reload(); }} />}
      {subir && <Modal open onClose={() => setSubir(false)} title="Subir un archivo"><SubirMedio onListo={() => { setSubir(false); toast.success('Archivo en la biblioteca.'); reload(); }} /></Modal>}
    </>
  );
}
