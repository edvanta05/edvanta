/** Publicar la estructura del curso: qué cambia, qué falta, a quién llega y por qué se hace. */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../aula/ui/Button';
import { Modal } from '../../aula/ui/Dialog';
import { TextArea } from '../../aula/ui/Form';
import { Alert, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { plural } from '../../aula/labels';
import { post, useStudioGet } from '../api';
import Estado from './Estado';

function Cambios({ diff }) {
  const lineas = [
    [diff.modulesAdded, 'unidad nueva', 'unidades nuevas'], [diff.modulesChanged, 'unidad cambiada', 'unidades cambiadas'], [diff.modulesRemoved, 'unidad quitada', 'unidades quitadas'],
    [diff.lessonsAdded, 'clase nueva', 'clases nuevas'], [diff.lessonsChanged, 'clase cambiada', 'clases cambiadas'], [diff.lessonsRemoved, 'clase quitada', 'clases quitadas'],
  ].filter(([n]) => n > 0);
  return (
    <div className="text-sm">
      <h3 className="mb-1 font-bold">Qué cambia</h3>
      {lineas.length > 0 || diff.rules?.length > 0 ? (
        <ul className="list-disc pl-5">
          {lineas.map(([n, a, b]) => <li key={a}>{plural(n, a, b)}</li>)}
          {(diff.rules || []).map((r) => <li key={r.key}>{r.label}: {r.before} → <strong>{r.after}</strong></li>)}
        </ul>
      ) : <p className="text-[var(--aula-muted)]">Cambia el orden u otro dato del curso.</p>}
      {!diff.first && diff.requiredAdded > 0 && <p className="mt-1 text-[var(--aula-warning)]">{plural(diff.requiredAdded, 'clase obligatoria nueva', 'clases obligatorias nuevas')}: quien pase a esta versión la verá pendiente.</p>}
    </div>
  );
}

export default function PublicarCurso({ curso, onCerrar, onListo }) {
  const { data, error: fallo, loading, reload } = useStudioGet(`/cursos/${curso.id}/publicar`);
  const toast = useToast();
  const [motivo, setMotivo] = useState('');
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const enviar = async (e) => {
    e.preventDefault();
    if (motivo.trim().length < 5) { setError({ field: 'motivo', message: 'Escribe qué cambia en esta versión (mínimo 5 caracteres).' }); return; }
    setOcupado(true); setError(null);
    try { const r = await post(`/cursos/${curso.id}/publicar`, { motivo }); toast.success(`Versión ${r.version.number} publicada.${r.moved ? ` ${plural(r.moved, 'inscripción pasó', 'inscripciones pasaron')} a ella.` : ''}`); onListo(); } catch (err) { setError(err); setOcupado(false); if (err.code === 'curso_incompleto') reload(); }
  };
  const i = data?.impact;
  const problema = (p, k) => <li key={`${p.code}-${k}`}>{p.lessonId ? <Link to={`/studio/clases?curso=${curso.id}`} onClick={onCerrar} className="underline">{p.message}</Link> : p.message}</li>;
  return (
    <Modal open onClose={onCerrar} dismissable={!ocupado} size="lg" title={data ? `Publicar la versión ${data.nextVersion}` : 'Publicar el curso'} description="Pone a la vista el orden, las unidades, las clases y las reglas como están ahora. La versión anterior queda guardada."
      footer={<><Button variant="ghost" onClick={onCerrar} disabled={ocupado}>Cancelar</Button><Button type="submit" form="st-publicar-curso" loading={ocupado} disabled={!data?.canPublish}>Publicar</Button></>}>
      {loading && !data && <LoadingBlock rows={3} label="Revisando el curso" />}
      {fallo && <ErrorState error={fallo} onRetry={reload} />}
      {data && (
        <form id="st-publicar-curso" onSubmit={enviar} noValidate className="flex flex-col gap-5">
          {error && error.field !== 'motivo' && <Alert tone="danger">{error.message}</Alert>}
          {data.unchanged && <Alert tone="info" title="No hay nada nuevo que publicar">La estructura y las reglas son iguales a la versión publicada. Lo que se edita en una clase se publica desde la clase.</Alert>}
          {data.errors.length > 0 && <Alert tone="danger" title="Antes de publicar, resuelve esto"><ul className="list-disc pl-4">{data.errors.map(problema)}</ul></Alert>}
          {!data.unchanged && <Cambios diff={data.diff} />}
          {data.borradores.length > 0 && (
            <details className="rounded-xl border border-[var(--aula-border)] text-sm">
              <summary className="cursor-pointer px-4 py-3 font-semibold">{plural(data.borradores.length, 'clase tiene un borrador que no sale', 'clases tienen borradores que no salen')} en esta versión</summary>
              <p className="px-4 text-[var(--aula-muted)]">Se publica lo que esas clases tienen hoy en el aula. Para que salga el borrador, publica primero la clase.</p>
              <ul className="p-4 pt-2">{data.borradores.map((b) => <li key={b.id} className="flex justify-between gap-3 py-1"><Link to={`/studio/contenido/${b.id}`} className="min-w-0 truncate font-semibold text-[var(--studio-morado)] hover:underline">{b.titulo}</Link><Estado estado={b.estado} /></li>)}</ul>
            </details>
          )}
          {data.warnings.length > 0 && <details className="rounded-xl border border-[var(--aula-border)] px-4 py-3 text-sm"><summary className="cursor-pointer font-semibold">{plural(data.warnings.length, 'recomendación', 'recomendaciones')} que no impiden publicar</summary><ul className="mt-2 list-disc pl-5">{data.warnings.map(problema)}</ul></details>}
          {data.canPublish && (
            <>
              <div className="text-sm">
                <h3 className="mb-1 font-bold">A quién llega</h3>
                {i.total === 0 ? <p className="text-[var(--aula-muted)]">Nadie está inscrito todavía.</p> : (
                  <ul className="list-disc pl-5">
                    <li>{plural(i.automatic, 'inscripción sin empezar pasa', 'inscripciones sin empezar pasan')} a esta versión.</li>
                    {i.inProgress > 0 && <li>{plural(i.inProgress, 'en curso sigue', 'en curso siguen')} en la suya, con su avance.</li>}
                    {i.completed > 0 && <li>{plural(i.completed, 'terminada conserva', 'terminadas conservan')} su resultado.</li>}
                  </ul>
                )}
              </div>
              <TextArea label="Qué cambia y por qué" required rows={3} maxLength={1000} value={motivo} onChange={(e) => setMotivo(e.target.value)} error={error?.field === 'motivo' ? error.message : null} hint="Queda en el historial de versiones del curso." data-autofocus />
            </>
          )}
        </form>
      )}
    </Modal>
  );
}
