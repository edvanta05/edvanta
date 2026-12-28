/**
 * Entrar, crear la contraseña desde la invitación (#token=) y pedir un
 * enlace nuevo. Las cuentas son las del Aula: el servidor es el mismo
 * (/api/aula/auth/*), solo cambia la puerta.
 */
import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { LogIn, MailCheck } from 'lucide-react';
import { Button } from '../../aula/ui/Button';
import {
  checkForm, errorsFrom, isBadEmail, passwordProblem, PasswordInput, TextInput, useFocusFirstError,
} from '../../aula/ui/Form';
import { Alert, Spinner } from '../../aula/ui/States';
import { canjearEnlace, entrar, recuperar, revisarEnlace } from '../api';
import { DOCS_BASE, ruta } from '../base';
import { destinoSeguro, urlDelSitio } from '../lib/estructura';
import { Cargando, PantallaDeAcceso } from '../marco/Guardia';
import { useTitulo } from '../piezas';
import { useDocsSession } from '../session';

const CORREO_MAL = 'El correo no parece válido. Revisa que tenga la forma nombre@dominio.com.';
const enlace = 'text-sm font-semibold text-[var(--aula-primary)] hover:underline';

export function Entrar() {
  const { status, refresh } = useDocsSession();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const formRef = useRef(null);
  useFocusFirstError(error, formRef);
  useTitulo('Entrar');
  const destino = destinoSeguro(params.get('volver'));

  if (status === 'cargando') return <Cargando />;
  if (status === 'lista' && !busy) return <Navigate to={destino} replace />;

  const enviar = async (e) => {
    e.preventDefault();
    const problemas = checkForm([['email', isBadEmail(form.email), CORREO_MAL]]);
    if (problemas) { setError(problemas); return; }
    setBusy(true);
    setError(null);
    try {
      await entrar({ email: form.email.trim(), password: form.password });
      await refresh();
      navigate(destino, { replace: true });
    } catch (err) {
      setError(err);
      setBusy(false);
    }
  };

  const { fields, general } = errorsFrom(error);
  // Quien entra a Edvanta con Google lo hace en edvanta.co; desde ahí vuelve a Docs.
  const conGoogle = urlDelSitio(`/cuenta?next=${encodeURIComponent('/docs')}`);
  return (
    <PantallaDeAcceso>
      <h1 className="text-2xl font-extrabold text-[var(--aula-primary)]">Entra a Edvanta Docs</h1>
      <p className="mt-1 text-sm text-[var(--aula-muted)]">Usa el correo al que te llegó la invitación del equipo.</p>
      <form ref={formRef} onSubmit={enviar} className="mt-6 flex flex-col gap-4" noValidate>
        {general && <Alert tone="danger">{general}</Alert>}
        {params.get('sesion') === 'vencida' && !error && (
          <Alert tone="info">Tu sesión terminó. Vuelve a entrar para seguir donde ibas.</Alert>
        )}
        <TextInput label="Correo" type="email" autoComplete="email" required value={form.email} error={fields.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <PasswordInput label="Contraseña" autoComplete="current-password" required value={form.password} error={fields.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <Button type="submit" size="lg" icon={LogIn} loading={busy} loadingLabel="Entrando…" disabled={!form.email || !form.password}>
          Entrar
        </Button>
        <Link to={ruta('/recuperar')} className={`text-center ${enlace}`}>¿Primera vez u olvidaste tu contraseña?</Link>
      </form>
      <p className="mt-6 border-t border-[var(--aula-border)] pt-4 text-center text-xs leading-relaxed text-[var(--aula-muted)]">
        ¿Entras a Edvanta con Google? <a href={conGoogle} className="font-semibold text-[var(--aula-primary)] hover:underline">Inicia sesión en edvanta.co</a>
        {DOCS_BASE ? ' y vuelve aquí.' : '; Docs se abrirá allí con tu cuenta.'}
      </p>
    </PantallaDeAcceso>
  );
}

export function Recuperar() {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [enviado, setEnviado] = useState(null);
  const formRef = useRef(null);
  useFocusFirstError(error, formRef);
  useTitulo('Crear o restablecer la contraseña');

  const enviar = async (e) => {
    e.preventDefault();
    const problemas = checkForm([['email', isBadEmail(email), CORREO_MAL]]);
    if (problemas) { setError(problemas); return; }
    setBusy(true);
    setError(null);
    try {
      const res = await recuperar(email.trim());
      setEnviado(res?.message || 'Si ese correo tiene una cuenta, te enviamos un enlace. Revisa también la carpeta de spam.');
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  const { fields, general } = errorsFrom(error);
  return (
    <PantallaDeAcceso>
      <h1 className="text-2xl font-extrabold text-[var(--aula-primary)]">Crear o restablecer tu contraseña</h1>
      {enviado ? (
        <div className="mt-6 flex flex-col items-center gap-4 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--aula-success-soft)] text-[var(--aula-success)]">
            <MailCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="text-sm leading-relaxed" role="status">{enviado}</p>
          <p className="text-xs text-[var(--aula-muted)]">Si es tu primer ingreso, el enlace dura 7 días; si ya tenías contraseña, 2 horas.</p>
          <Button variant="secondary" to={ruta('/entrar')}>Volver a entrar</Button>
        </div>
      ) : (
        <>
          <p className="mt-1 text-sm text-[var(--aula-muted)]">
            Escribe tu correo y te enviaremos un enlace para crear tu contraseña. Sirve para tu primer ingreso y si olvidaste la anterior.
          </p>
          <form ref={formRef} onSubmit={enviar} className="mt-6 flex flex-col gap-4" noValidate>
            {general && <Alert tone="danger">{general}</Alert>}
            <TextInput label="Correo" type="email" autoComplete="email" required value={email} error={fields.email} onChange={(e) => setEmail(e.target.value)} />
            <Button type="submit" size="lg" loading={busy} loadingLabel="Enviando…" disabled={!email}>Enviar enlace</Button>
            <Link to={ruta('/entrar')} className={`text-center ${enlace}`}>Volver a entrar</Link>
          </form>
        </>
      )}
    </PantallaDeAcceso>
  );
}

/** La página del enlace de invitación o recuperación: /acceso#token=… */
export function Acceso() {
  const location = useLocation();
  const navigate = useNavigate();
  const { refresh } = useDocsSession();
  const [token] = useState(() => new URLSearchParams(location.hash.replace(/^#/, '')).get('token') || '');
  const [info, setInfo] = useState({ loading: true, data: null, error: null });
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const formRef = useRef(null);
  useFocusFirstError(error, formRef);
  useTitulo('Crear tu contraseña');

  useEffect(() => {
    let vivo = true;
    if (!token) {
      setInfo({ loading: false, data: null, error: { message: 'Este enlace está incompleto. Ábrelo directamente desde el correo.' } });
      return undefined;
    }
    revisarEnlace(token)
      .then((data) => { if (vivo) setInfo({ loading: false, data, error: null }); })
      .catch((err) => { if (vivo) setInfo({ loading: false, data: null, error: err }); });
    return () => { vivo = false; };
  }, [token]);

  const distintas = confirm && password !== confirm;
  const enviar = async (e) => {
    e.preventDefault();
    if (password !== confirm) return;
    const problema = passwordProblem(password);
    if (problema) { setError(checkForm([['password', true, problema]])); return; }
    setBusy(true);
    setError(null);
    try {
      await canjearEnlace({ token, password });
      // Quita el token de la barra de direcciones y del historial.
      window.history.replaceState(null, '', ruta('/acceso'));
      await refresh();
      navigate(ruta('/'), { replace: true });
    } catch (err) {
      setError(err);
      setBusy(false);
    }
  };

  if (info.loading) {
    return <PantallaDeAcceso><div className="py-8 text-center"><Spinner label="Revisando el enlace…" /></div></PantallaDeAcceso>;
  }
  if (info.error) {
    return (
      <PantallaDeAcceso>
        <h1 className="text-2xl font-extrabold text-[var(--aula-primary)]">No pudimos usar este enlace</h1>
        <Alert tone="danger" className="mt-5">{info.error.message}</Alert>
        <p className="mt-4 text-sm text-[var(--aula-muted)]">Los enlaces vencen y sirven una sola vez. Pide uno nuevo con el mismo correo.</p>
        <div className="mt-5 flex flex-col gap-2">
          <Button to={ruta('/recuperar')}>Pedir un enlace nuevo</Button>
          <Button variant="ghost" to={ruta('/entrar')}>Ir a entrar</Button>
        </div>
      </PantallaDeAcceso>
    );
  }

  const invitacion = info.data?.purpose === 'invite';
  const { fields, general } = errorsFrom(error);
  return (
    <PantallaDeAcceso>
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--aula-secondary)]">{invitacion ? 'Invitación al equipo' : 'Contraseña nueva'}</p>
      <h1 className="mt-1 text-2xl font-extrabold text-[var(--aula-primary)]">
        {invitacion ? `Te damos la bienvenida, ${info.data.firstName || ''}`.trim() : 'Crea una contraseña nueva'}
      </h1>
      <p className="mt-1 text-sm text-[var(--aula-muted)]">
        {invitacion ? 'Crea tu contraseña para entrar a Edvanta Docs con ' : 'Será la nueva contraseña de '}
        <strong className="text-[var(--aula-text)]">{info.data?.email}</strong>.
      </p>
      <form ref={formRef} onSubmit={enviar} className="mt-6 flex flex-col gap-4" noValidate>
        {general && <Alert tone="danger">{general}</Alert>}
        <PasswordInput label="Contraseña" autoComplete="new-password" required hint="Mínimo 10 caracteres, con letras y números."
          value={password} error={fields.password} onChange={(e) => setPassword(e.target.value)} />
        <PasswordInput label="Repite la contraseña" autoComplete="new-password" required value={confirm}
          error={distintas ? 'Las contraseñas no coinciden.' : undefined} onChange={(e) => setConfirm(e.target.value)} />
        <Button type="submit" size="lg" loading={busy} loadingLabel="Guardando…" disabled={!password || !confirm || distintas}>
          {invitacion ? 'Crear contraseña y entrar' : 'Guardar y entrar'}
        </Button>
      </form>
    </PantallaDeAcceso>
  );
}
