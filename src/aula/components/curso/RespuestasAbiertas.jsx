/** Intentos de quiz con respuestas abiertas por leer. Al poner todos los puntos, el intento queda calificado. */
import { useState } from 'react';
import { ClipboardList } from 'lucide-react';
import { get, post } from '../../api';
import { useAsync } from '../../hooks';
import { fmtDateTime, plural } from '../../labels';
import { Button } from '../../ui/Button';
import { Modal } from '../../ui/Dialog';
import { errorsFrom, TextArea, TextInput } from '../../ui/Form';
import { RichText } from '../../ui/RichText';
import { Alert, ErrorState, LoadingBlock } from '../../ui/States';
import { Pagination } from '../../ui/Table';
import { useToast } from '../../ui/Toast';

function Calificar({ base, id, onCerrar, onListo }) {
  const { data, error: fallo, loading, reload } = useAsync(({ signal }) => get(`${base}/authoring/attempts/${id}/review`, { signal }), [base, id]);
  const toast = useToast();
  const [notas, setNotas] = useState({});
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const de = (q) => notas[q.id] || { puntos: q.points === null ? '' : String(q.points).replace('.', ','), comentario: q.feedback };
  const poner = (q, cambio) => setNotas((n) => ({ ...n, [q.id]: { ...de(q), ...cambio } }));
  const { fields, general } = errorsFrom(error);
  const enviar = async (e) => {
    e.preventDefault();
    const listas = data.questions.map((q) => ({ q, ...de(q) })).filter((x) => x.puntos.trim());
    if (!listas.length) { setError(new Error('Pon los puntos de al menos una respuesta.')); return; }
    setOcupado(true); setError(null);
    try {
      const r = await post(`${base}/authoring/attempts/${id}/review`, { answers: listas.map((x) => ({ questionId: x.q.id, points: Number(x.puntos.replace(',', '.')), feedback: x.comentario })) });
      toast.success(r.status === 'calificado' ? `Intento calificado: ${String(r.scorePct).replace('.', ',')}/100. El estudiante ya ve su nota.` : `Guardado. Por calificar: ${plural(r.pending, 'respuesta')}.`);
      onListo();
    } catch (err) {
      const i = /^answers\.(\d+)\.points$/.exec(err.field || '')?.[1];
      setError(i === undefined ? err : { ...err, message: err.message, field: `p${listas[i].q.id}` });
      setOcupado(false);
    }
  };
  return (
    <Modal open size="lg" onClose={onCerrar} dismissable={!ocupado} title={data ? data.attempt.title : 'Respuestas abiertas'} description={data ? `${data.attempt.student}, intento ${data.attempt.number}. El resto del quiz suma ${String(data.attempt.autoScore).replace('.', ',')} de ${String(data.attempt.maxScore).replace('.', ',')} puntos.` : undefined}
      footer={<><Button variant="ghost" onClick={onCerrar} disabled={ocupado}>Cancelar</Button><Button type="submit" form="calificar-abiertas" loading={ocupado} disabled={!data}>Guardar la nota</Button></>}>
      {loading && !data && <LoadingBlock rows={3} />}
      {fallo && <ErrorState error={fallo} onRetry={reload} />}
      {data && (
        <form id="calificar-abiertas" onSubmit={enviar} noValidate className="flex flex-col gap-6">
          {general && <Alert tone="danger">{general}</Alert>}
          {data.questions.map((q) => (
            <section key={q.id} className="flex flex-col gap-3">
              <RichText html={q.promptHtml} />
              <p className="whitespace-pre-wrap rounded-[var(--aula-radius)] bg-[var(--aula-surface-muted)] p-4 text-sm leading-relaxed [overflow-wrap:anywhere]">{q.text}</p>
              {q.guide && <details className="text-sm"><summary className="cursor-pointer font-semibold text-[var(--aula-primary)]">Qué se espera</summary><p className="mt-1 whitespace-pre-wrap">{q.guide}</p></details>}
              <div className="grid gap-3 sm:grid-cols-[160px_1fr]">
                <TextInput label={`Puntos de ${q.maxPoints}`} required inputMode="decimal" value={de(q).puntos} error={fields[`p${q.id}`]} onChange={(e) => poner(q, { puntos: e.target.value })} />
                <TextArea label="Comentario para el estudiante" rows={2} maxLength={5000} value={de(q).comentario} onChange={(e) => poner(q, { comentario: e.target.value })} />
              </div>
            </section>
          ))}
        </form>
      )}
    </Modal>
  );
}

export default function RespuestasAbiertas({ courseId, base }) {
  const [page, setPage] = useState(1);
  const [abierto, setAbierto] = useState(null);
  const { data, error, reload } = useAsync(({ signal }) => get(`${base}/authoring/courses/${courseId}/attempts/pending?page=${page}`, { signal }), [base, courseId, page]);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (!data?.items.length) return null;
  return (
    <section>
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold"><ClipboardList className="h-5 w-5 text-[var(--aula-secondary)]" aria-hidden="true" />Respuestas abiertas de quiz</h2>
      <ul className="flex flex-col gap-2">
        {data.items.map((a) => (
          <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--aula-radius-lg)] border border-[var(--aula-border)] bg-white p-4">
            <div>
              <p className="font-semibold">{a.student}</p>
              <p className="text-xs text-[var(--aula-muted)]">{a.title}, intento {a.number}, {fmtDateTime(a.submittedAt)}. {plural(a.pending, 'respuesta')} por leer.</p>
            </div>
            <Button size="sm" variant="secondary" onClick={() => setAbierto(a.id)}>Calificar</Button>
          </li>
        ))}
      </ul>
      <Pagination page={data.page} pages={data.pages} total={data.total} pageSize={data.pageSize} onPage={setPage} />
      {abierto && <Calificar key={abierto} base={base} id={abierto} onCerrar={() => setAbierto(null)} onListo={() => { setAbierto(null); reload(); }} />}
    </section>
  );
}
