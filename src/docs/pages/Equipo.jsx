/**
 * El equipo de asistentes: crear una cuenta o muchas desde un CSV
 * (primero se simula y se ve qué pasará con cada fila), reenviar la
 * invitación, suspender o reactivar y ver la carga y el ritmo de cada
 * persona. Cada cuenta es `redactor`: solo ve los cursos que se le asignan.
 */
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Papa from 'papaparse';
import {
  Download, FileSpreadsheet, Mail, MoreHorizontal, Pause, Pencil, Play, Upload, UserPlus, Users,
} from 'lucide-react';
import { useAsync } from '../../aula/hooks';
import { Link } from '../../aula/navegacion';
import { Badge } from '../../aula/ui/Badge';
import { Button } from '../../aula/ui/Button';
import { ConfirmDialog, Modal } from '../../aula/ui/Dialog';
import {
  checkForm, errorsFrom, isBadEmail, isBlank, TextInput,
} from '../../aula/ui/Form';
import { ActionMenu } from '../../aula/ui/Menu';
import { PageHeader } from '../../aula/ui/Page';
import { Alert, EmptyState } from '../../aula/ui/States';
import { DataTable, FilterSelect, SearchInput } from '../../aula/ui/Table';
import { useToast } from '../../aula/ui/Toast';
import {
  actualizarPersona, crearPersona, importarEquipo, invitarPersona, listarEquipo,
} from '../api';
import { ruta } from '../base';
import { ESTADO_DE_PERSONA, hace, numero } from '../lib/estados';
import {
  descargarTexto, leerFilasDeEquipo, leerTextoDeArchivo, plantillaDeEquipo,
} from '../lib/importacion';
import { Avatar, useTitulo } from '../piezas';

function CrearPersona({ open, onClose, onLista, persona }) {
  const toast = useToast();
  const editar = Boolean(persona);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (!open) return;
    setForm({ firstName: persona?.firstName || '', lastName: persona?.lastName || '', email: persona?.email || '' });
    setError(null);
  }, [open, persona]);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const enviar = async (e) => {
    e.preventDefault();
    const problemas = checkForm([
      ['firstName', isBlank(form.firstName), 'Escribe el nombre.'],
      ['email', !editar && (isBlank(form.email) || isBadEmail(form.email)), 'Escribe un correo válido.'],
    ]);
    if (problemas) { setError(problemas); return; }
    setBusy(true);
    setError(null);
    try {
      if (editar) {
        await actualizarPersona(persona.id, { firstName: form.firstName.trim(), lastName: form.lastName.trim() });
        toast.success('Datos guardados.');
      } else {
        await crearPersona({ firstName: form.firstName.trim(), lastName: form.lastName.trim(), email: form.email.trim().toLowerCase() });
        toast.success(`Cuenta creada. Enviamos la invitación a ${form.email.trim()}.`);
      }
      onLista();
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  const { fields, general } = errorsFrom(error, ['firstName', 'lastName', 'email']);
  return (
    <Modal
      open={open}
      onClose={busy ? undefined : onClose}
      dismissable={!busy}
      size="sm"
      title={editar ? 'Editar persona' : 'Crear una cuenta del equipo'}
      description={editar ? persona.email : 'La persona recibe un correo para crear su contraseña y entrar a Edvanta Docs. Solo verá los cursos que le asignes.'}
      footer={(
        <>
          <Button variant="ghost" onClick={onClose} disabled={busy}>Cancelar</Button>
          <Button type="submit" form="crear-persona" loading={busy} loadingLabel={editar ? 'Guardando…' : 'Creando…'}>{editar ? 'Guardar' : 'Crear y enviar invitación'}</Button>
        </>
      )}
    >
      <form id="crear-persona" onSubmit={enviar} className="flex flex-col gap-4" noValidate>
        {general && <Alert tone="danger">{general}</Alert>}
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="Nombre" required maxLength={80} value={form.firstName} error={fields.firstName} onChange={set('firstName')} data-autofocus autoComplete="off" />
          <TextInput label="Apellido" maxLength={80} value={form.lastName} error={fields.lastName} onChange={set('lastName')} autoComplete="off" />
        </div>
        {!editar && <TextInput label="Correo" type="email" required value={form.email} error={fields.email} onChange={set('email')} autoComplete="off" />}
      </form>
    </Modal>
  );
}

/** Las filas que el navegador no marcó con errores: solo esas van al servidor. */
const sinErrores = ({ filas = [], errores = [] }) => filas.filter((f) => !errores.some((e) => e.fila === f.fila));

const ESTADO_FILA = {
  nuevo: { tone: 'success', label: 'Se crea' },
  existente: { tone: 'info', label: 'Ya existe' },
  omitida: { tone: 'danger', label: 'Se omite' },
};

function ImportarPersonas({ open, onClose, onListo }) {
  const toast = useToast();
  const [archivo, setArchivo] = useState(null);
  const [leido, setLeido] = useState(null);
  const [simulado, setSimulado] = useState(null);
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState(null);

  const reiniciar = () => { setArchivo(null); setLeido(null); setSimulado(null); setError(null); };
  const cerrar = () => { reiniciar(); onClose(); };

  const leer = async (file) => {
    reiniciar();
    if (!file) return;
    setArchivo(file);
    try {
      const texto = await leerTextoDeArchivo(file);
      const r = Papa.parse(texto, { header: true, skipEmptyLines: false });
      const res = leerFilasDeEquipo(r.data, r.meta.fields);
      setLeido(res);
      if (!res.faltantes.length && sinErrores(res).length && !res.errores.some((e) => e.fila === null)) {
        setBusy('simular');
        const sim = await importarEquipo({ filas: sinErrores(res).map(({ fila, ...f }) => f), simular: true });
        setSimulado(sim);
      }
    } catch (err) {
      setError(err);
    } finally {
      setBusy(null);
    }
  };

  const crear = async () => {
    setBusy('crear');
    setError(null);
    try {
      const filas = sinErrores(leido).map(({ fila, ...f }) => f);
      const res = await importarEquipo({ filas, simular: false });
      toast.success(`${numero(res?.creadas)} ${res?.creadas === 1 ? 'cuenta creada' : 'cuentas creadas'} y ${numero(res?.invitaciones)} ${res?.invitaciones === 1 ? 'invitación enviada' : 'invitaciones enviadas'}.`);
      reiniciar();
      onListo();
    } catch (err) {
      setError(err);
    } finally {
      setBusy(null);
    }
  };

  const filasSim = simulado?.filas || [];
  const nuevas = filasSim.filter((f) => f.estado === 'nuevo').length;
  return (
    <Modal
      open={open}
      onClose={busy ? undefined : cerrar}
      dismissable={!busy}
      size="lg"
      title="Crear cuentas desde un CSV"
      description="Un archivo con nombre, apellido y correo, una persona por fila (hasta 500). Primero verás qué pasará con cada una."
      footer={(
        <>
          <Button variant="ghost" onClick={cerrar} disabled={Boolean(busy)}>Cancelar</Button>
          <Button icon={UserPlus} onClick={crear} loading={busy === 'crear'} loadingLabel="Creando cuentas…" disabled={!simulado || !nuevas || Boolean(busy)}>
            {nuevas ? `Crear ${numero(nuevas)} ${nuevas === 1 ? 'cuenta' : 'cuentas'} y enviar invitaciones` : 'Crear cuentas'}
          </Button>
        </>
      )}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[var(--aula-border-strong)] bg-white px-5 text-sm font-semibold text-[var(--aula-primary)] hover:bg-[#F0FAF9] focus-within:ring-2 focus-within:ring-[#0F7480] focus-within:ring-offset-2">
            <Upload className="h-4 w-4" aria-hidden="true" />
            {archivo ? 'Elegir otro archivo' : 'Elegir el archivo CSV'}
            <input type="file" accept=".csv,text/csv" className="sr-only" onChange={(e) => { leer(e.target.files?.[0]); e.target.value = ''; }} />
          </label>
          <Button variant="ghost" icon={Download} onClick={() => descargarTexto('plantilla-equipo-edvanta-docs.csv', plantillaDeEquipo())}>Descargar la plantilla</Button>
          {archivo && <span className="text-sm text-[var(--aula-muted)]">{archivo.name}</span>}
        </div>
        {error && <Alert tone="danger">{error.message}</Alert>}
        {leido?.faltantes?.length > 0 && (
          <Alert tone="danger" title="Faltan columnas">El archivo necesita las columnas «nombre» y «correo» (y, si quieres, «apellido»).</Alert>
        )}
        {leido && !leido.faltantes.length && !leido.filas.length && <Alert tone="warning">El archivo no tiene filas con datos.</Alert>}
        {leido?.errores?.length > 0 && (
          <Alert tone="warning" title={`${leido.errores.length === 1 ? 'Una fila tiene' : `${leido.errores.length} filas tienen`} problemas y no se crearán`}>
            <ul className="mt-1 list-disc pl-5">
              {leido.errores.slice(0, 8).map((e, i) => <li key={`${e.fila}-${i}`}>{e.fila ? `Fila ${e.fila}: ` : ''}{e.mensaje}</li>)}
            </ul>
          </Alert>
        )}
        {busy === 'simular' && <p className="text-sm text-[var(--aula-muted)]" role="status">Revisando el archivo con el servidor…</p>}
        {simulado && (
          <>
            <p className="text-sm" role="status">
              <strong>{numero(nuevas)}</strong> {nuevas === 1 ? 'cuenta nueva' : 'cuentas nuevas'} · {numero(filasSim.filter((f) => f.estado === 'existente').length)} ya existen · {numero(filasSim.filter((f) => f.estado === 'omitida').length)} se omiten
            </p>
            <div className="max-h-72 overflow-y-auto rounded-[var(--aula-radius)] border border-[var(--aula-border)]">
              <table className="w-full text-sm">
                <caption className="sr-only">Resultado de la simulación</caption>
                <thead className="sticky top-0 bg-[var(--aula-surface-muted)]">
                  <tr className="text-left text-xs font-semibold uppercase tracking-wide text-[var(--aula-muted)]">
                    <th scope="col" className="px-3 py-2">Correo</th>
                    <th scope="col" className="px-3 py-2">Qué pasará</th>
                    <th scope="col" className="px-3 py-2">Detalle</th>
                  </tr>
                </thead>
                <tbody>
                  {filasSim.map((f) => (
                    <tr key={f.email} className="border-t border-[var(--aula-border)]">
                      <td className="px-3 py-2">{f.email}</td>
                      <td className="px-3 py-2"><Badge tone={ESTADO_FILA[f.estado]?.tone}>{ESTADO_FILA[f.estado]?.label || f.estado}</Badge></td>
                      <td className="px-3 py-2 text-[var(--aula-muted)]">{(f.errores || []).map((e) => (typeof e === 'string' ? e : e.mensaje || e.message)).join(' ') || (f.estado === 'existente' ? 'Ya tiene cuenta: no se le envía otra invitación.' : '')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}

export default function Equipo() {
  const toast = useToast();
  const navigate = useNavigate();
  useTitulo('Equipo');
  const [q, setQ] = useState('');
  const [estado, setEstado] = useState('');
  const { data, error, loading, reload } = useAsync(() => listarEquipo({ q, estado }), [q, estado]);
  const [creando, setCreando] = useState(false);
  const [editando, setEditando] = useState(null);
  const [importando, setImportando] = useState(false);
  const [suspendiendo, setSuspendiendo] = useState(null);
  const personas = useMemo(() => (Array.isArray(data) ? data : data?.items || []), [data]);

  const invitar = async (p) => {
    try {
      await invitarPersona(p.id);
      toast.success(`Invitación reenviada a ${p.email}.`);
    } catch (err) {
      toast.error(err.message);
    }
  };
  const reactivar = async (p) => {
    try {
      await actualizarPersona(p.id, { status: 'active' });
      toast.success(`${p.nombre} puede volver a entrar.`);
      reload();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const columns = [
    {
      key: 'nombre',
      header: 'Persona',
      render: (p) => (
        <span className="flex min-w-[14rem] items-center gap-3">
          <Avatar persona={p} />
          <span className="min-w-0">
            <span className="block truncate font-semibold">{p.nombre}</span>
            <span className="block truncate text-xs text-[var(--aula-muted)]">{p.email}</span>
          </span>
        </span>
      ),
    },
    { key: 'status', header: 'Cuenta', render: (p) => <Badge tone={ESTADO_DE_PERSONA[p.status]?.tone}>{ESTADO_DE_PERSONA[p.status]?.label || p.status}</Badge> },
    {
      key: 'cursos',
      header: 'Carga',
      render: (p) => (
        <Link to={`${ruta('/cursos')}?redactor=${p.id}`} className="whitespace-nowrap hover:text-[var(--aula-primary)] hover:underline">
          {numero(p.cursos)} {p.cursos === 1 ? 'curso' : 'cursos'}{p.revisa ? ` · revisa ${numero(p.revisa)}` : ''}
        </Link>
      ),
    },
    { key: 'clasesSemana', header: 'Clases (7 días)', align: 'right', render: (p) => <span className="tabular-nums">{numero(p.clasesSemana)}</span> },
    { key: 'palabrasSemana', header: 'Palabras (7 días)', align: 'right', render: (p) => <span className="tabular-nums">{numero(p.palabrasSemana)}</span> },
    { key: 'ultimoAcceso', header: 'Último acceso', render: (p) => <span className="whitespace-nowrap text-[var(--aula-muted)]">{p.ultimoAcceso ? hace(p.ultimoAcceso) : 'Nunca'}</span> },
    {
      key: 'acciones',
      header: <span className="sr-only">Acciones</span>,
      align: 'right',
      render: (p) => (
        <ActionMenu
          icon={MoreHorizontal}
          label={`Acciones para ${p.nombre}`}
          items={[
            { label: 'Ver sus cursos', icon: Users, onSelect: () => navigate(`${ruta('/cursos')}?redactor=${p.id}`) },
            { label: 'Editar nombre', icon: Pencil, onSelect: () => setEditando(p) },
            p.status === 'invited' && { label: 'Reenviar invitación', icon: Mail, onSelect: () => invitar(p) },
            'separator',
            p.status === 'suspended'
              ? { label: 'Reactivar la cuenta', icon: Play, onSelect: () => reactivar(p) }
              : { label: 'Suspender la cuenta', icon: Pause, tone: 'danger', onSelect: () => setSuspendiendo(p), hint: 'No podrá entrar; su trabajo se conserva' },
          ].filter(Boolean)}
        />
      ),
    },
  ];

  const activas = personas.filter((p) => p.status === 'active').length;
  const invitadas = personas.filter((p) => p.status === 'invited').length;
  return (
    <>
      <PageHeader
        title="Equipo"
        description="Las cuentas de quienes escriben y revisan los cursos. Cada persona solo ve los cursos que le asignas."
        actions={(
          <>
            <Button variant="secondary" icon={FileSpreadsheet} onClick={() => setImportando(true)}>Crear muchas por CSV</Button>
            <Button icon={UserPlus} onClick={() => setCreando(true)}>Crear una cuenta</Button>
          </>
        )}
      />
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <SearchInput value={q} onChange={setQ} placeholder="Buscar por nombre o correo" label="Buscar en el equipo" className="min-w-[14rem] flex-1 basis-64" />
        <FilterSelect label="Cuenta" value={estado} onChange={setEstado} options={Object.entries(ESTADO_DE_PERSONA).map(([value, e]) => ({ value, label: e.label }))} allLabel="Todas" />
        {data && (
          <p className="ml-auto pb-3 text-sm text-[var(--aula-muted)]" role="status">
            {numero(personas.length)} {personas.length === 1 ? 'persona' : 'personas'} · {numero(activas)} {activas === 1 ? 'activa' : 'activas'} · {numero(invitadas)} con invitación pendiente
          </p>
        )}
      </div>
      <DataTable
        caption="Equipo de Edvanta Docs"
        columns={columns}
        rows={personas}
        loading={loading}
        error={error}
        onRetry={reload}
        empty={(
          <EmptyState
            icon={Users}
            title={q || estado ? 'Nadie coincide con la búsqueda' : 'Todavía no hay nadie en el equipo'}
            description={q || estado ? 'Prueba con otro nombre o quita el filtro.' : 'Crea la primera cuenta o súbelas todas desde un CSV con nombre, apellido y correo.'}
            action={!q && !estado ? <Button icon={UserPlus} onClick={() => setCreando(true)}>Crear una cuenta</Button> : null}
          />
        )}
      />

      <CrearPersona open={creando || Boolean(editando)} persona={editando} onClose={() => { setCreando(false); setEditando(null); }}
        onLista={() => { setCreando(false); setEditando(null); reload(); }} />
      <ImportarPersonas open={importando} onClose={() => setImportando(false)} onListo={() => { setImportando(false); reload(); }} />
      <ConfirmDialog
        open={Boolean(suspendiendo)}
        onClose={() => setSuspendiendo(null)}
        onConfirm={async () => {
          await actualizarPersona(suspendiendo.id, { status: 'suspended' });
          toast.success(`${suspendiendo.nombre} ya no puede entrar. Su trabajo se conserva.`);
          reload();
        }}
        tone="danger"
        title="Suspender la cuenta"
        description={suspendiendo ? `${suspendiendo.nombre} · ${suspendiendo.email}` : undefined}
        confirmLabel="Suspender"
      >
        <p className="text-sm leading-relaxed text-[var(--aula-muted)]">
          No podrá entrar a Edvanta Docs. Lo que escribió y sus asignaciones se conservan; puedes reactivarla cuando quieras.
          Si tenía cursos, conviene reasignarlos.
        </p>
      </ConfirmDialog>
    </>
  );
}
