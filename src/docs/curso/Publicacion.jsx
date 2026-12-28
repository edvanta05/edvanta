/**
 * Publicar en vivo: lo que el Aula va a mostrar a partir de ahora. Antes
 * de publicar se ve qué cambió desde la versión anterior, qué impide
 * publicar, qué conviene revisar y a cuántas personas inscritas les llega
 * (GET /docs/cursos/:id/publicar, que es `publishCheck` del Aula).
 */
import { useState } from 'react';
import {
  AlertTriangle, ExternalLink, Eye, Rocket, Users, XCircle,
} from 'lucide-react';
import { useAsync } from '../../aula/hooks';
import { Link } from '../../aula/navegacion';
import { Button } from '../../aula/ui/Button';
import { ConfirmDialog } from '../../aula/ui/Dialog';
import { Checkbox, TextArea } from '../../aula/ui/Form';
import { Card } from '../../aula/ui/Page';
import { Alert, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { publicarCurso, revisarPublicacion } from '../api';
import { ruta } from '../base';
import { numero } from '../lib/estados';
import { urlDelSitio } from '../lib/estructura';

const plural = (n, uno, varios) => `${numero(n)} ${Number(n) === 1 ? uno : varios}`;

function Cambios({ diff }) {
  if (!diff) return null;
  if (diff.first) {
    return (
      <p className="text-sm leading-relaxed">
        Es la <strong>primera publicación</strong>: el curso sale al Aula con {plural(diff.modulesAdded, 'unidad', 'unidades')} y {plural(diff.lessonsAdded, 'clase', 'clases')}.
      </p>
    );
  }
  const lineas = [
    diff.lessonsAdded && `${plural(diff.lessonsAdded, 'clase nueva', 'clases nuevas')}`,
    diff.lessonsChanged && `${plural(diff.lessonsChanged, 'clase con cambios', 'clases con cambios')}`,
    diff.lessonsRemoved && `${plural(diff.lessonsRemoved, 'clase retirada', 'clases retiradas')}`,
    diff.modulesAdded && `${plural(diff.modulesAdded, 'unidad nueva', 'unidades nuevas')}`,
    diff.modulesChanged && `${plural(diff.modulesChanged, 'unidad cambiada', 'unidades cambiadas')} (título, orden o clases)`,
    diff.modulesRemoved && `${plural(diff.modulesRemoved, 'unidad retirada', 'unidades retiradas')}`,
  ].filter(Boolean);
  return (
    <div className="flex flex-col gap-3">
      {lineas.length ? (
        <ul className="grid gap-2 sm:grid-cols-2">
          {lineas.map((l) => (
            <li key={l} className="flex items-center gap-2 rounded-[var(--aula-radius-sm)] bg-[var(--aula-surface-muted)] px-3 py-2 text-sm">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--aula-secondary)]" aria-hidden="true" />{l}
            </li>
          ))}
        </ul>
      ) : <p className="text-sm text-[var(--aula-muted)]">No cambian clases ni unidades.</p>}
      {diff.rules?.length > 0 && (
        <ul className="text-sm">
          {diff.rules.map((r) => <li key={r.key}>{r.label}: {r.before} → <strong>{r.after}</strong></li>)}
        </ul>
      )}
    </div>
  );
}

function Lista({ items, tono, courseId }) {
  const Icono = tono === 'danger' ? XCircle : AlertTriangle;
  const color = tono === 'danger' ? 'text-[var(--aula-danger)]' : 'text-[var(--aula-warning)]';
  return (
    <ul className="flex flex-col gap-2">
      {items.map((e, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <li key={`${e.code}-${i}`} className="flex items-start gap-2.5 text-sm leading-relaxed">
          <Icono className={`mt-0.5 h-4 w-4 shrink-0 ${color}`} aria-hidden="true" />
          <span className="min-w-0 flex-1">
            {e.message}
            {e.lessonId && (
              <> {' '}<Link to={ruta(`/cursos/${courseId}/clases/${e.lessonId}`)} className="font-semibold text-[var(--aula-primary)] hover:underline">Abrir la clase</Link></>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Impacto({ impact, primera }) {
  if (!impact) return null;
  if (!impact.total) {
    return <p className="text-sm text-[var(--aula-muted)]">Nadie está inscrito todavía. {primera ? 'Desde que publiques, el curso se podrá tomar.' : ''}</p>;
  }
  return (
    <dl className="grid gap-3 sm:grid-cols-3">
      <div className="rounded-[var(--aula-radius)] bg-[var(--aula-surface-muted)] p-3">
        <dt className="text-xs text-[var(--aula-muted)]">Reciben la versión nueva al entrar</dt>
        <dd className="mt-1 text-xl font-extrabold tabular-nums">{numero(impact.automatic)}</dd>
      </div>
      <div className="rounded-[var(--aula-radius)] bg-[var(--aula-surface-muted)] p-3">
        <dt className="text-xs text-[var(--aula-muted)]">Van a mitad del curso</dt>
        <dd className="mt-1 text-xl font-extrabold tabular-nums">{numero(impact.inProgress)}</dd>
      </div>
      <div className="rounded-[var(--aula-radius)] bg-[var(--aula-surface-muted)] p-3">
        <dt className="text-xs text-[var(--aula-muted)]">Ya lo terminaron</dt>
        <dd className="mt-1 text-xl font-extrabold tabular-nums">{numero(impact.completed)}</dd>
      </div>
    </dl>
  );
}

export default function Publicacion({ courseId, datos, recargar }) {
  const toast = useToast();
  const chequeo = useAsync(() => revisarPublicacion(courseId), [courseId]);
  const [resumen, setResumen] = useState('');
  const [obligatoria, setObligatoria] = useState(false);
  const [confirmar, setConfirmar] = useState(false);
  const [publicada, setPublicada] = useState(null);
  const curso = datos.curso || {};
  const enVivo = curso.urlAula ? (curso.urlAula.startsWith('http') ? curso.urlAula : urlDelSitio(curso.urlAula)) : null;
  const unidades = datos.unidades || [];
  const clases = unidades.flatMap((u) => u.clases);
  const sinAprobar = clases.filter((c) => c.estado !== 'aprobada').length;

  if (chequeo.error) return <ErrorState error={chequeo.error} onRetry={chequeo.reload} />;
  if (chequeo.loading && !chequeo.data) return <LoadingBlock rows={4} label="Revisando el curso" />;
  const c = chequeo.data || {};
  const primera = Boolean(c.diff?.first);
  const faltaResumen = !primera && resumen.trim().length < 5;

  const publicar = async () => {
    const res = await publicarCurso(courseId, { resumen: resumen.trim(), obligatoria: !primera && obligatoria });
    const numeroPublicado = res?.version?.number ?? c.nextVersion;
    setPublicada({ numero: numeroPublicado });
    toast.success(`Versión ${numeroPublicado} publicada. Ya está en vivo en el Aula.`);
    setResumen('');
    setObligatoria(false);
    chequeo.reload();
    recargar();
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="secondary" icon={Eye} href={urlDelSitio(`/aula/admin/cursos/${courseId}/vista-previa`)} target="_blank" rel="noopener noreferrer">
          Vista previa como participante
        </Button>
        {curso.publicado && enVivo && (
          <Button variant="ghost" icon={ExternalLink} href={enVivo} target="_blank" rel="noopener noreferrer">
            Ver en el Aula
          </Button>
        )}
        {curso.versionPublicada && <span className="text-sm text-[var(--aula-muted)]">Versión publicada: {curso.versionPublicada}</span>}
      </div>

      {publicada && (
        <Alert tone="success" title={`Versión ${publicada.numero} publicada`} action={enVivo ? <Button size="sm" icon={ExternalLink} href={enVivo} target="_blank" rel="noopener noreferrer">Ver en el Aula</Button> : null}>
          Ya está en vivo: quienes entren al curso ven esta versión según las reglas de actualización.
        </Alert>
      )}
      {c.unchanged && !publicada && (
        <Alert tone="success" title="El Aula ya muestra lo último">No hay cambios de contenido ni de reglas desde la última versión publicada.</Alert>
      )}
      {!c.unchanged && sinAprobar > 0 && clases.length > 0 && (
        <Alert tone="warning" title={`${plural(sinAprobar, 'clase no está aprobada', 'clases no están aprobadas')}`}>
          Puedes publicar igual, pero lo recomendable es que pasen por revisión primero.
        </Alert>
      )}

      <Card title="Qué cambia" description={c.nextVersion ? `Se publicará como la versión ${c.nextVersion}.` : undefined}>
        <Cambios diff={c.diff} />
        {c.totals && (
          <p className="mt-3 text-xs text-[var(--aula-muted)]">
            En total: {plural(c.totals.modules, 'unidad', 'unidades')}, {plural(c.totals.lessons, 'clase', 'clases')}{typeof c.totals.requiredLessons === 'number' ? `, ${plural(c.totals.requiredLessons, 'obligatoria', 'obligatorias')}` : ''}.
          </p>
        )}
      </Card>

      {(c.errors?.length > 0 || c.warnings?.length > 0) && (
        <Card title="Antes de publicar">
          <div className="flex flex-col gap-5">
            {c.errors?.length > 0 && (
              <div>
                <p className="mb-2 text-sm font-bold text-[var(--aula-danger)]">Esto impide publicar</p>
                <Lista items={c.errors} tono="danger" courseId={courseId} />
              </div>
            )}
            {c.warnings?.length > 0 && (
              <div>
                <p className="mb-2 text-sm font-bold text-[var(--aula-warning)]">Conviene revisar</p>
                <Lista items={c.warnings} tono="warning" courseId={courseId} />
              </div>
            )}
          </div>
        </Card>
      )}
      {!c.errors?.length && !c.unchanged && (
        <Alert tone="success">El curso cumple lo necesario para publicarse.</Alert>
      )}

      <Card title="A quién le llega" actions={<Users className="h-4 w-4 text-[var(--aula-muted)]" aria-hidden="true" />}>
        <Impacto impact={c.impact} primera={primera} />
      </Card>

      <Card title="Publicar en el Aula">
        <div className="flex flex-col gap-4">
          {!primera && (
            <TextArea label="Qué cambió en esta versión" required rows={3} maxLength={500} value={resumen} onChange={(e) => setResumen(e.target.value)}
              hint="Lo lee el equipo en el historial de versiones. Mínimo 5 caracteres." />
          )}
          {!primera && c.impact?.inProgress > 0 && (
            <Checkbox checked={obligatoria} onChange={(e) => setObligatoria(e.target.checked)} label="Actualización obligatoria"
              description="Quienes van a mitad del curso pasan a esta versión al volver a entrar. Si no la marcas, terminan con la que empezaron." />
          )}
          <div className="flex flex-wrap items-center gap-3">
            <Button icon={Rocket} onClick={() => setConfirmar(true)} disabled={!c.canPublish || faltaResumen}>
              {primera ? 'Publicar por primera vez' : `Publicar cambios (versión ${c.nextVersion || ''})`.replace(' ()', '')}
            </Button>
            {!c.canPublish && !c.unchanged && <span className="text-sm text-[var(--aula-muted)]">Resuelve lo que impide publicar.</span>}
          </div>
        </div>
      </Card>

      <ConfirmDialog
        open={confirmar}
        onClose={() => setConfirmar(false)}
        onConfirm={publicar}
        title={primera ? 'Publicar el curso' : `Publicar la versión ${c.nextVersion}`}
        description={`«${curso.title}»`}
        confirmLabel="Publicar ahora"
      >
        <p className="text-sm leading-relaxed text-[var(--aula-muted)]">
          Desde este momento el Aula muestra esta versión{c.impact?.total ? ` a ${plural(c.impact.total, 'persona inscrita', 'personas inscritas')} según las reglas de arriba` : ''}.
          {' '}La versión anterior queda en el historial del curso.
        </p>
      </ConfirmDialog>
    </div>
  );
}
