/**
 * La cola de revisión: las clases que el equipo envió, de la más antigua
 * a la más nueva. Se abren en el editor para leerlas con calma, o se
 * aprueban o devuelven desde aquí (devolver pide una nota, que llega a
 * quien la escribió como comentario de revisión).
 */
import { useState } from 'react';
import { CheckCircle2, ClipboardCheck, PenLine, Undo2 } from 'lucide-react';
import { useAsync, useTableState } from '../../aula/hooks';
import { Button } from '../../aula/ui/Button';
import { ConfirmDialog, Modal } from '../../aula/ui/Dialog';
import { TextArea } from '../../aula/ui/Form';
import { PageHeader } from '../../aula/ui/Page';
import { Alert, EmptyState } from '../../aula/ui/States';
import { DataTable, Pagination } from '../../aula/ui/Table';
import { useToast } from '../../aula/ui/Toast';
import { cambiarEstado, colaDeRevision } from '../api';
import { ruta } from '../base';
import { hace, numero } from '../lib/estados';
import { Avatar, useTitulo } from '../piezas';

function Devolver({ clase, onClose, onListo }) {
  const [nota, setNota] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const enviar = async () => {
    if (nota.trim().length < 5) { setError(new Error('Cuéntale a quien la escribió qué cambiar (mínimo 5 caracteres).')); return; }
    setBusy(true);
    setError(null);
    try {
      await cambiarEstado(clase.lessonId, { estado: 'cambios', nota: nota.trim() });
      setNota('');
      onListo();
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };
  return (
    <Modal
      open={Boolean(clase)}
      onClose={busy ? undefined : onClose}
      dismissable={!busy}
      title="Devolver con cambios"
      description={clase ? `«${clase.lessonTitle}», de ${clase.autor?.nombre || 'el equipo'}` : undefined}
      footer={(
        <>
          <Button variant="ghost" onClick={onClose} disabled={busy}>Cancelar</Button>
          <Button icon={Undo2} onClick={enviar} loading={busy} loadingLabel="Devolviendo…">Devolver</Button>
        </>
      )}
    >
      <div className="flex flex-col gap-3">
        {error && <Alert tone="danger">{error.message}</Alert>}
        <TextArea label="Qué hay que cambiar" required rows={5} maxLength={2000} value={nota} onChange={(e) => setNota(e.target.value)} data-autofocus
          hint="Sé concreto: qué parte, qué falta y, si puedes, cómo resolverlo. Para comentar frases exactas, abre la clase en el editor." />
      </div>
    </Modal>
  );
}

export default function Revision() {
  const toast = useToast();
  useTitulo('Revisión');
  const { state, update, key } = useTableState({ page: '1', curso: '' });
  const page = Math.max(1, Number(state.page) || 1);
  const pageSize = 25;
  const { data, error, loading, reload } = useAsync(() => colaDeRevision({ page, pageSize, courseId: state.curso || undefined }), [key]);
  const [aprobando, setAprobando] = useState(null);
  const [devolviendo, setDevolviendo] = useState(null);
  const rows = data?.items || [];
  const total = data?.total || 0;
  const editor = (r) => ruta(`/cursos/${r.courseId}/clases/${r.lessonId}`);

  const columns = [
    {
      key: 'lessonTitle',
      header: 'Clase',
      render: (r) => (
        <span className="flex min-w-[14rem] flex-col">
          <span className="font-semibold">{r.lessonTitle}</span>
          <span className="text-xs text-[var(--aula-muted)]">{[r.courseTitle, r.moduleTitle].filter(Boolean).join(' · ')}</span>
        </span>
      ),
    },
    { key: 'autor', header: 'Escrita por', render: (r) => <span className="inline-flex items-center gap-2"><Avatar persona={r.autor} size="sm" />{r.autor?.nombre || '—'}</span> },
    { key: 'enviadaEn', header: 'Enviada', render: (r) => <span className="whitespace-nowrap text-[var(--aula-muted)]">{hace(r.enviadaEn)}</span> },
    { key: 'palabras', header: 'Palabras', align: 'right', render: (r) => <span className="tabular-nums">{numero(r.palabras)}</span> },
    {
      key: 'acciones',
      header: <span className="sr-only">Acciones</span>,
      align: 'right',
      render: (r) => (
        <span className="flex justify-end gap-1.5">
          <Button size="sm" variant="secondary" icon={PenLine} to={editor(r)}>Leer</Button>
          <Button size="sm" variant="soft" icon={CheckCircle2} onClick={() => setAprobando(r)}>Aprobar</Button>
          <Button size="sm" variant="ghost" icon={Undo2} onClick={() => setDevolviendo(r)}>Devolver</Button>
        </span>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Revisión"
        description="Las clases que el equipo envió a revisión. Ábrelas en el editor para comentar frases concretas; apruébalas o devuélvelas con una nota."
        actions={state.curso ? <Button variant="ghost" onClick={() => update({ curso: '' })}>Ver todos los cursos</Button> : null}
      />
      <DataTable
        caption="Clases en revisión"
        columns={columns}
        rows={rows}
        rowKey="lessonId"
        loading={loading}
        error={error}
        onRetry={reload}
        rowHref={editor}
        empty={<EmptyState icon={ClipboardCheck} title="No hay clases esperando revisión" description="Cuando alguien del equipo envíe una clase, aparecerá aquí. Si revisas cursos, la administración te los asigna como revisor." />}
      />
      <Pagination page={page} pages={Math.max(1, Math.ceil(total / pageSize))} total={total} pageSize={pageSize} onPage={(p) => update({ page: String(p) }, { resetPage: false })} />

      <ConfirmDialog
        open={Boolean(aprobando)}
        onClose={() => setAprobando(null)}
        onConfirm={async () => {
          await cambiarEstado(aprobando.lessonId, { estado: 'aprobada' });
          toast.success('Clase aprobada.');
          reload();
        }}
        title="Aprobar la clase"
        description={aprobando ? `«${aprobando.lessonTitle}»` : undefined}
        confirmLabel="Aprobar"
      >
        <p className="text-sm text-[var(--aula-muted)]">Queda lista para publicarse con el curso. Si alguien la vuelve a editar, regresa a borrador.</p>
      </ConfirmDialog>
      <Devolver clase={devolviendo} onClose={() => setDevolviendo(null)} onListo={() => { setDevolviendo(null); toast.success('Clase devuelta con tu nota.'); reload(); }} />
    </>
  );
}
