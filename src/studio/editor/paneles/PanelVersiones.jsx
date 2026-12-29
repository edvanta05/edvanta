/** Versiones: comparar dos entre sí o con el borrador, y restaurar. */
import { useEffect, useState } from 'react';
import { Button } from '../../../aula/ui/Button';
import { ConfirmDialog, Modal } from '../../../aula/ui/Dialog';
import { Select } from '../../../aula/ui/Form';
import { ErrorState, LoadingBlock } from '../../../aula/ui/States';
import { useToast } from '../../../aula/ui/Toast';
import { fmtDateTime } from '../../../aula/labels';
import { post, useStudioGet } from '../../api';
import Cambios from '../Cambios';

const CLASE = { inicial: 'Inicio', guardado: 'Guardado', automatica: 'Guardado automático', publicacion: 'Publicación', restauracion: 'Restauración', aula: 'Traída del aula', ia: 'Propuesta de IA aplicada' };

function Comparar({ contenido, versiones, inicial, onCerrar }) {
  const [a, setA] = useState(inicial);
  const [b, setB] = useState('borrador');
  const { data, error, loading, reload } = useStudioGet(`/contenidos/${contenido.id}/comparar?a=${a}&b=${b}`);
  const opciones = [{ value: 'borrador', label: 'Borrador actual' }, ...versiones.map((v) => ({ value: String(v.numero), label: `Versión ${v.numero} · ${CLASE[v.clase] || v.clase}, ${fmtDateTime(v.fecha)}` }))];
  return (
    <Modal open onClose={onCerrar} size="xl" title="Comparar versiones" footer={<Button onClick={onCerrar}>Cerrar</Button>}>
      <div className="mb-4 grid gap-3 sm:grid-cols-2"><Select label="Antes" value={a} options={opciones} onChange={(e) => setA(e.target.value)} /><Select label="Después" value={b} options={opciones} onChange={(e) => setB(e.target.value)} /></div>
      {error ? <ErrorState error={error} onRetry={reload} /> : loading || !data ? <LoadingBlock rows={4} /> : (
        <>
          {data.a.titulo !== data.b.titulo && <p className="dif mb-3 text-sm"><strong>Título:</strong> <del>{data.a.titulo}</del> <ins>{data.b.titulo}</ins></p>}
          {JSON.stringify(data.a.seo) !== JSON.stringify(data.b.seo) && <p className="mb-3 text-sm font-semibold">Cambiaron los datos para buscadores.</p>}
          <Cambios cambios={data.cambios} formato={data.formato} datosA={data.datosA} datosB={data.datosB} />
        </>
      )}
    </Modal>
  );
}

export default function PanelVersiones({ contenido, soloLectura, guardarYa, recargar, marca }) {
  const toast = useToast();
  const { data, error, loading, reload } = useStudioGet(`/contenidos/${contenido.id}/versiones`);
  const [comparar, setComparar] = useState(null);
  const [restaurar, setRestaurar] = useState(null);
  const [todas, setTodas] = useState(false);
  // Aparece una versión nueva al guardar a mano, publicar o restaurar.
  useEffect(() => { if (marca) reload(); }, [marca, reload]);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (loading && !data) return <LoadingBlock rows={4} />;
  const v = data.versiones;
  const abrir = async (n) => { try { await guardarYa(); } catch { toast.info('Se compara con lo último que se pudo guardar.'); } setComparar(String(n)); };
  return (
    <div>
      <p className="mb-2 text-sm text-[var(--aula-muted)]">Se crea una versión al guardar, al publicar y cada tanto mientras escribes.</p>
      <ol className="flex flex-col">
        {v.slice(0, todas ? v.length : 25).map((x) => (
          <li key={x.id} className="border-b border-[var(--aula-border)] py-2.5">
            <p className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm"><span className="font-bold">Versión {x.numero}</span><span className="text-xs text-[var(--aula-muted)]">{fmtDateTime(x.fecha)}</span></p>
            <p className="text-xs text-[var(--aula-muted)]">{[CLASE[x.clase] || x.clase, x.autor].filter(Boolean).join(' · ')}{x.vigente && <strong className="text-[var(--studio-verde)]"> · En el sitio</strong>}{x.igualAlBorrador && ' · Igual al borrador'}</p>
            {x.motivo && <p className="mt-0.5 break-words text-sm">{x.motivo}</p>}
            {!x.igualAlBorrador && <p className="mt-1 flex gap-3 text-xs font-bold text-[var(--studio-morado)]"><button type="button" onClick={() => abrir(x.numero)}>Comparar</button>{!soloLectura && <button type="button" onClick={() => setRestaurar(x)}>Restaurar</button>}</p>}
          </li>
        ))}
      </ol>
      {!todas && v.length > 25 && <Button size="sm" variant="ghost" onClick={() => setTodas(true)}>Ver las {v.length}</Button>}
      {comparar && <Comparar contenido={contenido} versiones={v} inicial={comparar} onCerrar={() => setComparar(null)} />}
      <ConfirmDialog open={Boolean(restaurar)} onClose={() => setRestaurar(null)} title={`Restaurar la versión ${restaurar?.numero}`} confirmLabel="Restaurar" description="El borrador pasa a tener ese contenido. Lo que hay ahora queda guardado como versión y lo publicado no cambia."
        onConfirm={async () => { await guardarYa({ version: true }); await post(`/contenidos/${contenido.id}/restaurar`, { numero: restaurar.numero }); await recargar(); reload(); toast.success(`Versión ${restaurar.numero} restaurada en el borrador.`); }} />
    </div>
  );
}
