/**
 * Quién escribe y quién revisa el curso, para cuándo y con qué prioridad.
 * La administración lo cambia; el resto del equipo lo ve.
 */
import { useEffect, useRef, useState } from 'react';
import { Save, UserPlus } from 'lucide-react';
import { useAsync } from '../../aula/hooks';
import { Button } from '../../aula/ui/Button';
import { Select, TextArea, TextInput } from '../../aula/ui/Form';
import { Card } from '../../aula/ui/Page';
import { Alert } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { actualizarCurso, asignarCurso, listarLotes } from '../api';
import { PRIORIDAD_OPCIONES } from '../lib/estados';
import { FechaLimite, Personas, Prioridad } from '../piezas';
import { SelectorDePersonas, useEquipo } from '../SelectorDePersonas';

const ids = (lista) => lista.map((p) => p.id).sort((a, b) => a - b).join(',');

function Asignaciones({ courseId, asignaciones, puede, setDatos }) {
  const toast = useToast();
  const equipo = useEquipo(puede);
  const [redactores, setRedactores] = useState(asignaciones?.redactores || []);
  const [revisores, setRevisores] = useState(asignaciones?.revisores || []);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  // Si el curso se recarga, se toma lo nuevo solo si aquí no hay cambios sin guardar.
  const previas = useRef(asignaciones);
  useEffect(() => {
    const antes = previas.current;
    previas.current = asignaciones;
    setRedactores((r) => (ids(r) === ids(antes?.redactores || []) ? asignaciones?.redactores || [] : r));
    setRevisores((r) => (ids(r) === ids(antes?.revisores || []) ? asignaciones?.revisores || [] : r));
  }, [asignaciones]);
  const sucio = ids(redactores) !== ids(asignaciones?.redactores || []) || ids(revisores) !== ids(asignaciones?.revisores || []);

  // Quien ya está asignado aparece aunque no esté en la lista del equipo (por ejemplo, una cuenta de administración).
  const opciones = [...equipo.personas];
  for (const p of [...(asignaciones?.redactores || []), ...(asignaciones?.revisores || [])]) {
    if (!opciones.some((o) => o.id === p.id)) opciones.push(p);
  }

  const guardar = async () => {
    setBusy(true);
    setError(null);
    try {
      const res = await asignarCurso(courseId, { redactores: redactores.map((p) => p.id), revisores: revisores.map((p) => p.id) });
      setDatos((d) => ({ ...d, asignaciones: res?.asignaciones || { redactores, revisores } }));
      toast.success('Asignaciones guardadas. Cada persona verá el curso en su tablero.');
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  if (!puede) {
    return (
      <Card title="Equipo del curso">
        <dl className="grid gap-4 sm:grid-cols-2">
          <div><dt className="text-xs font-semibold uppercase tracking-wide text-[var(--aula-muted)]">Redacción</dt><dd className="mt-1.5"><Personas lista={asignaciones?.redactores || []} max={5} /></dd></div>
          <div><dt className="text-xs font-semibold uppercase tracking-wide text-[var(--aula-muted)]">Revisión</dt><dd className="mt-1.5"><Personas lista={asignaciones?.revisores || []} vacio="La administración" max={5} /></dd></div>
        </dl>
      </Card>
    );
  }
  return (
    <Card
      title="Equipo del curso"
      description="Quien redacta escribe las clases y arma la estructura; quien revisa las aprueba o las devuelve con una nota."
      actions={<Button icon={UserPlus} onClick={guardar} loading={busy} loadingLabel="Guardando…" disabled={!sucio}>Guardar equipo</Button>}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {error && <Alert tone="danger" className="lg:col-span-2">{error.message}</Alert>}
        <SelectorDePersonas label="Redacción" personas={opciones} cargando={equipo.loading} error={equipo.error} value={redactores} onChange={setRedactores} />
        <SelectorDePersonas label="Revisión" personas={opciones} cargando={equipo.loading} value={revisores} onChange={setRevisores} />
      </div>
    </Card>
  );
}

function Plazos({ courseId, produccion, esAdmin, setDatos }) {
  const toast = useToast();
  const lotes = useAsync(() => (esAdmin ? listarLotes() : Promise.resolve([])), [esAdmin]);
  const desde = (p = {}) => ({
    prioridad: p.prioridad ? String(p.prioridad) : '2',
    fechaLimite: p.fechaLimite ? String(p.fechaLimite).slice(0, 10) : '',
    notas: p.notas || '',
    loteId: p.lote?.id ? String(p.lote.id) : '',
  });
  const [form, setForm] = useState(() => desde(produccion));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const previa = useRef(produccion);
  useEffect(() => {
    const antes = JSON.stringify(desde(previa.current));
    previa.current = produccion;
    setForm((f) => (JSON.stringify(f) === antes ? desde(produccion) : f));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [produccion]);
  const sucio = JSON.stringify(form) !== JSON.stringify(desde(produccion));
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const guardar = async () => {
    setBusy(true);
    setError(null);
    try {
      const body = {
        prioridad: Number(form.prioridad),
        fechaLimite: form.fechaLimite || null,
        notas: form.notas.trim(),
        loteId: form.loteId ? Number(form.loteId) : null,
      };
      const res = await actualizarCurso(courseId, body);
      if (res?.curso) setDatos(res);
      toast.success('Plazos guardados.');
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  if (!esAdmin) {
    return (
      <Card title="Plazos y notas">
        <dl className="grid gap-4 sm:grid-cols-3">
          <div><dt className="text-xs font-semibold uppercase tracking-wide text-[var(--aula-muted)]">Fecha límite</dt><dd className="mt-1.5"><FechaLimite fecha={produccion?.fechaLimite} completo /></dd></div>
          <div><dt className="text-xs font-semibold uppercase tracking-wide text-[var(--aula-muted)]">Prioridad</dt><dd className="mt-1.5"><Prioridad valor={produccion?.prioridad} /></dd></div>
          <div><dt className="text-xs font-semibold uppercase tracking-wide text-[var(--aula-muted)]">Lote</dt><dd className="mt-1.5 text-sm">{produccion?.lote?.nombre || '—'}</dd></div>
        </dl>
        {produccion?.notas && (
          <div className="mt-4 rounded-[var(--aula-radius)] bg-[var(--aula-surface-muted)] p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--aula-muted)]">Notas de la administración</p>
            <p className="mt-1 whitespace-pre-line text-sm leading-relaxed">{produccion.notas}</p>
          </div>
        )}
      </Card>
    );
  }
  return (
    <Card title="Plazos y notas" description="Las notas las ve todo el equipo del curso: úsalas para el enfoque, las fuentes o lo que haya que cuidar."
      actions={<Button icon={Save} onClick={guardar} loading={busy} loadingLabel="Guardando…" disabled={!sucio}>Guardar plazos</Button>}>
      <div className="grid gap-4 md:grid-cols-3">
        {error && <Alert tone="danger" className="md:col-span-3">{error.message}</Alert>}
        <TextInput label="Fecha límite" type="date" value={form.fechaLimite} onChange={set('fechaLimite')} />
        <Select label="Prioridad" value={form.prioridad} onChange={set('prioridad')} options={PRIORIDAD_OPCIONES} />
        <Select label="Lote" value={form.loteId} onChange={set('loteId')} placeholder="Sin lote" options={(lotes.data || []).map((l) => ({ value: String(l.id), label: l.nombre }))} />
        <TextArea className="md:col-span-3" label="Notas para el equipo" rows={4} maxLength={2000} value={form.notas} onChange={set('notas')} />
      </div>
    </Card>
  );
}

export default function Produccion({ courseId, datos, setDatos, esAdmin }) {
  return (
    <div className="flex flex-col gap-6">
      <Asignaciones courseId={courseId} asignaciones={datos.asignaciones} puede={Boolean(datos.permisos?.asignar)} setDatos={setDatos} />
      <Plazos courseId={courseId} produccion={datos.produccion} esAdmin={esAdmin} setDatos={setDatos} />
    </div>
  );
}
