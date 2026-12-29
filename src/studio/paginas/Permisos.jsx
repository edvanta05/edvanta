/** Quién entra a Studio, con qué roles y sobre qué cursos. */
import { useState } from 'react';
import { Check, UserPlus } from 'lucide-react';
import { fmtDate, plural } from '../../aula/labels';
import { Button } from '../../aula/ui/Button';
import { ConfirmDialog, Modal } from '../../aula/ui/Dialog';
import { Checkbox, errorsFrom, TextInput } from '../../aula/ui/Form';
import { PageHeader } from '../../aula/ui/Page';
import { Alert, ErrorState, LoadingBlock } from '../../aula/ui/States';
import { DataTable } from '../../aula/ui/Table';
import { useToast } from '../../aula/ui/Toast';
import { put, useStudioGet } from '../api';

function Persona({ persona, roles, cursos, onCerrar, onListo }) {
  const toast = useToast();
  const [email, setEmail] = useState(persona?.email || '');
  const [elegidos, setElegidos] = useState(persona?.roles || []);
  const [deCursos, setDeCursos] = useState((persona?.cursos || []).map(Number));
  const [q, setQ] = useState('');
  const [error, setError] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const [quitar, setQuitar] = useState(false);
  const alternar = (l, set, v) => set(l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);
  const { fields, general } = errorsFrom(error, ['email']);
  const guardar = async (e) => {
    e.preventDefault();
    if (!elegidos.length) { setError({ message: 'Elige al menos un rol. Para quitarle el acceso usa «Quitar el acceso».' }); return; }
    setOcupado(true); setError(null);
    try { await put('/permisos', { email, roles: elegidos, cursos: deCursos }); toast.success('Permisos guardados.'); onListo(); } catch (err) { setError(err); setOcupado(false); }
  };
  const vistos = cursos.filter((c) => deCursos.includes(Number(c.id)) || c.titulo.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <Modal open onClose={onCerrar} size="lg" title={persona ? persona.nombre || persona.email : 'Dar acceso a Studio'} description={persona ? persona.email : 'La persona ya debe tener cuenta en el aula.'}
      footer={<>{persona && <Button variant="danger-soft" className="mr-auto" onClick={() => setQuitar(true)}>Quitar el acceso</Button>}<Button variant="ghost" onClick={onCerrar}>Cancelar</Button><Button type="submit" form="pm-persona" loading={ocupado}>Guardar</Button></>}>
      <form id="pm-persona" onSubmit={guardar} className="flex flex-col gap-5" noValidate>
        {!persona && <TextInput label="Correo" type="email" required value={email} error={fields.email} onChange={(e) => setEmail(e.target.value)} data-autofocus />}
        <fieldset><legend className="mb-2 text-sm font-bold">Roles</legend><div className="grid gap-2.5 sm:grid-cols-2">{roles.filter((r) => r.asignable).map((r) => <Checkbox key={r.rol} label={r.nombre} description={plural(r.permisos.length, 'permiso')} checked={elegidos.includes(r.rol)} onChange={() => alternar(elegidos, setElegidos, r.rol)} />)}</div></fieldset>
        <fieldset>
          <legend className="text-sm font-bold">Cursos</legend>
          <p className="mb-2 mt-1 text-sm text-[var(--aula-muted)]">Sin cursos elegidos: todo el sitio. Con cursos: solo sus clases, sin artículos, vademécum ni páginas, y sin crear contenido nuevo.</p>
          {cursos.length > 8 && <input type="search" aria-label="Buscar un curso" placeholder="Buscar un curso" value={q} onChange={(e) => setQ(e.target.value)} className="mb-2 h-10 w-full rounded-xl border border-[var(--aula-border-strong)] px-3 text-sm" />}
          <div className="max-h-56 overflow-y-auto rounded-xl border border-[var(--aula-border)] p-3"><div className="flex flex-col gap-2">{vistos.length ? vistos.map((c) => <Checkbox key={c.id} label={c.titulo} checked={deCursos.includes(Number(c.id))} onChange={() => alternar(deCursos, setDeCursos, Number(c.id))} />) : <p className="text-sm text-[var(--aula-muted)]">Ningún curso coincide.</p>}</div></div>
          <p role="status" className="mt-1.5 text-sm font-semibold">{deCursos.length ? `Solo las clases de ${plural(deCursos.length, 'curso')}.` : 'Todo el sitio.'}{deCursos.length > 0 && <button type="button" className="ml-2 font-semibold text-[#5E51A8] underline" onClick={() => setDeCursos([])}>Quitar todos</button>}</p>
        </fieldset>
        {general && <Alert tone="danger">{general}</Alert>}
      </form>
      {persona && <ConfirmDialog open={quitar} onClose={() => setQuitar(false)} tone="danger" title={`¿Quitar el acceso de ${persona.nombre || persona.email}?`} description="Deja de entrar a Studio de inmediato. Su cuenta del aula y lo que escribió no cambian." confirmLabel="Quitar el acceso" onConfirm={async () => { await put('/permisos', { email: persona.email, roles: [] }); toast.success('Ya no tiene acceso a Studio.'); onListo(); }} />}
    </Modal>
  );
}

export default function Permisos() {
  const { data, error, loading, reload } = useStudioGet('/permisos');
  const cursos = useStudioGet('/cursos');
  const [abierto, setAbierto] = useState(null);
  if (error || cursos.error) return <ErrorState error={error || cursos.error} onRetry={() => { reload(); cursos.reload(); }} />;
  if ((loading && !data) || !cursos.data) return <LoadingBlock rows={5} />;
  const nombreDeRol = Object.fromEntries(data.roles.map((r) => [r.rol, r.nombre]));
  const curso = new Map(cursos.data.cursos.map((c) => [Number(c.id), c.titulo]));
  return (
    <>
      <PageHeader title="Usuarios y permisos" description="Cada persona ve y hace solo lo que su rol permite. Quien administra el aula tiene todos los permisos de Studio." actions={<Button icon={UserPlus} onClick={() => setAbierto('nueva')}>Dar acceso</Button>} />
      <DataTable caption="Personas con acceso a Studio" rows={data.personas} columns={[
        { key: 'nombre', header: 'Persona', render: (p) => <><span className="block font-semibold">{p.nombre || p.email}</span>{p.nombre && <span className="text-xs text-[var(--aula-muted)]">{p.email}</span>}</> },
        { key: 'roles', header: 'Roles', render: (p) => (p.rolAula === 'admin' ? nombreDeRol.superadministrador : (p.roles || []).map((r) => nombreDeRol[r]).join(', ')) },
        { key: 'cursos', header: 'Alcance', render: (p) => (p.rolAula === 'admin' || !p.cursos?.length ? 'Todo el sitio' : <span title={p.cursos.map((c) => curso.get(Number(c))).filter(Boolean).join('\n')}>Solo clases de {p.cursos.length === 1 ? curso.get(Number(p.cursos[0])) || '1 curso' : `${p.cursos.length} cursos`}</span>) },
        { key: 'actualizadoEn', header: 'Desde', render: (p) => (p.rolAula === 'admin' ? '—' : fmtDate(p.actualizadoEn)) },
        { key: 'accion', header: 'Acceso', align: 'right', render: (p) => (p.rolAula === 'admin' ? <span className="text-xs text-[var(--aula-muted)]">Se administra en el aula</span> : <Button size="sm" variant="secondary" aria-label={`Cambiar permisos de ${p.nombre || p.email}`} onClick={() => setAbierto(p)}>Cambiar</Button>) }]} />
      <h2 className="mb-3 mt-10 text-lg font-bold">Qué puede hacer cada rol</h2>
      <div className="relative overflow-x-auto rounded-2xl border border-[var(--aula-border)]" tabIndex={0} role="region" aria-label="Matriz de permisos">
        <table className="w-full border-collapse text-sm">
          <thead><tr className="bg-[var(--aula-surface-muted)]"><th scope="col" className="sticky left-0 z-10 min-w-56 bg-[var(--aula-surface-muted)] px-4 py-3 text-left font-bold max-sm:min-w-40">Permiso</th>{data.roles.map((r) => <th key={r.rol} scope="col" className="min-w-24 px-2 py-3 text-center text-xs font-bold leading-tight">{r.nombre}</th>)}</tr></thead>
          <tbody>{Object.entries(data.permisos).map(([clave, texto]) => <tr key={clave} className="border-t border-[var(--aula-border)]"><th scope="row" className="sticky left-0 z-10 bg-white px-4 py-2.5 text-left font-medium">{texto}</th>{data.roles.map((r) => <td key={r.rol} className="px-2 py-2.5 text-center">{r.permisos.includes(clave) ? <><Check className="mx-auto h-4 w-4 text-[var(--studio-verde)]" aria-hidden="true" /><span className="sr-only">Sí</span></> : <span className="sr-only">No</span>}</td>)}</tr>)}</tbody>
        </table>
      </div>
      {abierto && <Persona key={abierto.id || 'nueva'} persona={abierto === 'nueva' ? null : abierto} roles={data.roles} cursos={cursos.data.cursos} onCerrar={() => setAbierto(null)} onListo={() => { setAbierto(null); reload(); }} />}
    </>
  );
}
