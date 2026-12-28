/** Mi cuenta: los datos con los que entras y el cambio de contraseña. */
import { useRef, useState } from 'react';
import { KeyRound, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../aula/ui/Button';
import {
  checkForm, errorsFrom, isBlank, passwordProblem, PasswordInput, useFocusFirstError,
} from '../../aula/ui/Form';
import { Card, PageHeader } from '../../aula/ui/Page';
import { Alert } from '../../aula/ui/States';
import { useToast } from '../../aula/ui/Toast';
import { cambiarContrasena } from '../api';
import { ruta } from '../base';
import { ROL } from '../lib/estados';
import { Avatar, useTitulo } from '../piezas';
import { useDocsSession } from '../session';

export default function Cuenta() {
  const toast = useToast();
  const navigate = useNavigate();
  const { user, logout } = useDocsSession();
  useTitulo('Mi cuenta');
  const [form, setForm] = useState({ current: '', next: '', repeat: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const ref = useRef(null);
  useFocusFirstError(error, ref);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const nombre = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || user?.email;

  const cambiar = async (e) => {
    e.preventDefault();
    const problemas = checkForm([
      ['current', isBlank(form.current), 'Escribe tu contraseña actual.'],
      ['next', passwordProblem(form.next), passwordProblem(form.next)],
      ['repeat', form.repeat !== form.next, 'Las dos contraseñas nuevas no coinciden.'],
    ]);
    if (problemas) { setError(problemas); return; }
    setBusy(true);
    setError(null);
    try {
      await cambiarContrasena({ current: form.current, next: form.next });
      setForm({ current: '', next: '', repeat: '' });
      toast.success('Contraseña cambiada.');
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  const { fields, general } = errorsFrom(error, ['current', 'next', 'repeat']);
  return (
    <>
      <PageHeader title="Mi cuenta" />
      <div className="grid max-w-4xl gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Card title="Tus datos">
          <div className="flex items-center gap-4">
            <Avatar persona={{ nombre }} size="lg" />
            <div className="min-w-0">
              <p className="truncate text-base font-bold">{nombre}</p>
              <p className="truncate text-sm text-[var(--aula-muted)]">{user?.email}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[var(--aula-secondary)]">{ROL[user?.role] || user?.role}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[var(--aula-muted)]">
            Para cambiar tu nombre o tu correo, escríbele a la administración del estudio.
          </p>
          <Button className="mt-4" variant="secondary" icon={LogOut} onClick={async () => { await logout(); navigate(ruta('/entrar'), { replace: true }); }}>Cerrar sesión</Button>
        </Card>
        <Card title="Cambiar la contraseña">
          <form ref={ref} onSubmit={cambiar} className="flex flex-col gap-4" noValidate>
            {general && <Alert tone="danger">{general}</Alert>}
            <PasswordInput label="Contraseña actual" autoComplete="current-password" value={form.current} error={fields.current} onChange={set('current')} />
            <PasswordInput label="Contraseña nueva" autoComplete="new-password" value={form.next} error={fields.next} onChange={set('next')} hint="Mínimo 10 caracteres, con letras y números." />
            <PasswordInput label="Repite la contraseña nueva" autoComplete="new-password" value={form.repeat} error={fields.repeat} onChange={set('repeat')} />
            <Button type="submit" icon={KeyRound} loading={busy} loadingLabel="Cambiando…" className="self-start">Cambiar la contraseña</Button>
          </form>
        </Card>
      </div>
    </>
  );
}
