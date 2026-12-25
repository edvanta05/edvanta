/**
 * ============================================================
 *  VentanaCuenta.jsx — «Crea tu cuenta gratis» sin salir de la ficha
 *
 *  Es el mismo registro de /cuenta (AuthContext.register): los mismos
 *  datos, validaciones, aceptación de términos y mensajes de error. Al
 *  terminar lleva a `destino`. Si la cuenta pide confirmar el correo, la
 *  ventana se queda en ese paso y sigue sola cuando la persona confirma.
 *
 *  Google es lo que se ve al abrir (Karla, 22-dic-2026): un botón grande.
 *  El formulario del correo sale solo si la persona lo pide.
 *
 *  Se monta solo al abrirla: la ficha no depende de que haya sesión.
 * ============================================================
 */
import { waLink } from '../../../config/links';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { trackEvent } from '../../../utils/analytics';
import { friendlyAuthError } from '../../../pages/ProfessionalAccount';
import IconoGoogle from '../../IconoGoogle';
import { BotonAccion } from './piezas';

const ESPERA_MS = 25000;
const conLimite = (promesa) => {
  let reloj;
  const limite = new Promise((_, rechazar) => { reloj = setTimeout(() => rechazar(new Error('La respuesta tardó demasiado.')), ESPERA_MS); });
  return Promise.race([promesa, limite]).finally(() => clearTimeout(reloj));
};

export default function VentanaCuenta({ destino, onCerrar }) {
  const navigate = useNavigate();
  const { user, register, login, loginWithGoogle, resendConfirmationEmail, supabaseConfigured, setAuthError } = useAuth();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [clave, setClave] = useState('');
  const [acepta, setAcepta] = useState(false);
  const [error, setError] = useState('');
  const [aviso, setAviso] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const [yendo, setYendo] = useState(false); // camino a Google
  const [conCorreo, setConCorreo] = useState(false); // pidió el formulario
  const [porConfirmar, setPorConfirmar] = useState('');
  const [reenvioEn, setReenvioEn] = useState(0);
  const caja = useRef(null);
  const campoNombre = useRef(null);
  const ultimo = useRef(0);

  const regreso = `/app?next=${encodeURIComponent(destino)}`;
  const entrar = `/cuenta?next=${encodeURIComponent(destino)}`;

  useEffect(() => { if (user) navigate(destino); }, [user, destino, navigate]);
  useEffect(() => { if (conCorreo) campoNombre.current?.focus(); }, [conCorreo]);

  // El foco entra a la ventana, no sale de ella y vuelve a donde estaba.
  useEffect(() => {
    const antes = document.activeElement;
    const desborde = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    caja.current?.querySelector('.dl-g:not([disabled]),.dl-m')?.focus();
    return () => { document.body.style.overflow = desborde; antes?.focus?.(); };
  }, []);
  const teclas = (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); onCerrar(); return; }
    if (e.key !== 'Tab') return;
    const focos = [...caja.current.querySelectorAll('a[href],button:not([disabled]),input')];
    const primero = focos[0];
    const final = focos.at(-1);
    if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); final.focus(); }
    else if (!e.shiftKey && document.activeElement === final) { e.preventDefault(); primero.focus(); }
  };

  useEffect(() => {
    if (reenvioEn <= 0) return undefined;
    const reloj = setTimeout(() => setReenvioEn((n) => n - 1), 1000);
    return () => clearTimeout(reloj);
  }, [reenvioEn]);

  const crear = async (e) => {
    e.preventDefault();
    setError('');
    if (!nombre.trim()) return setError('Escribe tu nombre.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo.trim())) return setError('Escribe un correo válido.');
    if (clave.length < 8) return setError('La contraseña debe tener al menos 8 caracteres.');
    if (!acepta) return setError('Acepta los términos y la política de privacidad para continuar.');
    setOcupado(true);
    try {
      const r = await conLimite(register({
        name: nombre.trim(),
        email: correo.trim(),
        password: clave,
        privacyAccepted: acepta,
        redirectPath: regreso,
        consentScope: 'professional',
      }));
      if (r?.yaExiste) {
        setAuthError?.('');
        setError('Este correo ya tiene una cuenta. Toca «Ya tengo cuenta» para entrar.');
        trackEvent('signup_existing_account', { origen: 'ficha_curso' });
        return undefined;
      }
      if (r?.error) throw new Error(r.error);
      trackEvent('signup_completed', { method: 'email', account_scope: 'professional', origen: 'ficha_curso' });
      if (!r?.session) { setPorConfirmar(correo.trim()); setReenvioEn(60); }
    } catch (err) {
      setAuthError?.('');
      setError(friendlyAuthError(err.message));
      trackEvent('signup_error', { modo: 'register', origen: 'ficha_curso', motivo: String(err.message || '').slice(0, 80) });
    } finally {
      setOcupado(false);
    }
    return undefined;
  };

  const conGoogle = async () => {
    setError('');
    setYendo(true);
    setOcupado(true);
    try {
      const r = await conLimite(loginWithGoogle({ redirectPath: '/app', next: destino }));
      if (r?.error) setError(friendlyAuthError(r.error));
    } catch (err) {
      setError(friendlyAuthError(err.message));
    } finally {
      setYendo(false);
      setOcupado(false);
    }
  };

  const comprobar = useCallback(async (silencioso) => {
    if (!porConfirmar || (silencioso && Date.now() - ultimo.current < 8000)) return;
    ultimo.current = Date.now();
    if (!silencioso) { setOcupado(true); setError(''); setAviso(''); }
    try {
      const r = await conLimite(login(porConfirmar, clave));
      if (r?.error && !silencioso) {
        setError(/not confirmed/i.test(r.error)
          ? 'Todavía no vemos la confirmación. Abre el correo que te enviamos y toca el enlace.'
          : friendlyAuthError(r.error));
      }
      if (silencioso) setAuthError?.('');
    } catch (err) {
      if (!silencioso) setError(friendlyAuthError(err.message));
    } finally {
      if (!silencioso) setOcupado(false);
    }
  }, [porConfirmar, clave, login, setAuthError]);

  useEffect(() => {
    if (!porConfirmar) return undefined;
    const alVolver = () => { if (document.visibilityState === 'visible') comprobar(true); };
    document.addEventListener('visibilitychange', alVolver);
    window.addEventListener('focus', alVolver);
    return () => { document.removeEventListener('visibilitychange', alVolver); window.removeEventListener('focus', alVolver); };
  }, [porConfirmar, comprobar]);

  const reenviar = async () => {
    setError(''); setAviso(''); setOcupado(true);
    try {
      const r = await conLimite(resendConfirmationEmail(porConfirmar, regreso));
      if (r?.error) throw new Error(r.error);
      setAviso('Te enviamos el correo otra vez. Puede tardar un minuto.');
      setReenvioEn(60);
    } catch (err) {
      setError(friendlyAuthError(err.message));
    } finally {
      setOcupado(false);
    }
  };

  return (
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div className="dl" onKeyDown={teclas}>
      <button className="dl-v" type="button" tabIndex={-1} aria-label="Cerrar" onClick={onCerrar} />
      <div className="dl-c" role="dialog" aria-modal="true" aria-labelledby="dl-t" ref={caja}>
        <button className="dl-x" type="button" aria-label="Cerrar" onClick={onCerrar}><X className="i" aria-hidden="true" /></button>
        {porConfirmar ? (
          <>
            <h2 id="dl-t">Confirma tu correo</h2>
            <p>Te enviamos un enlace a <strong>{porConfirmar}</strong>. Ábrelo y vuelve aquí: entras directo al curso. Si no lo ves, mira en spam y en promociones.</p>
            {error && <p className="dl-e" role="alert">{error}</p>}
            {aviso && <p className="dl-a" role="status">{aviso}</p>}
            <BotonAccion cargando={ocupado} onClick={() => comprobar(false)}>Ya confirmé: entrar</BotonAccion>
            <button className="dl-y" type="button" onClick={reenviar} disabled={ocupado || reenvioEn > 0}>
              {reenvioEn > 0 ? `Reenviar el correo en ${reenvioEn} s` : 'Reenviar el correo'}
            </button>
          </>
        ) : (
          <form onSubmit={crear} noValidate>
            <h2 id="dl-t">Crea tu cuenta gratis</h2>
            <p>Abres la primera unidad completa y guardas tu avance. No te pedimos datos de pago.</p>
            <button className="bt p dl-g" type="button" onClick={conGoogle} disabled={ocupado || !supabaseConfigured} aria-busy={yendo || undefined}>
              <i aria-hidden="true"><IconoGoogle className="i" /></i>
              <span>{yendo ? 'Abriendo Google…' : 'Inscribirme con Google'}</span>
            </button>
            <p className="dl-r">Un solo toque: sin contraseña y sin confirmar el correo.</p>
            <small className="dl-n">Al continuar aceptas los <Link to="/terminos" target="_blank">términos de uso</Link> y la <Link to="/privacidad" target="_blank">política de privacidad</Link>.</small>
            {!conCorreo && error && <p className="dl-e" role="alert">{error}</p>}
            {!conCorreo && <button className="dl-m" type="button" onClick={() => { setConCorreo(true); setError(''); }}>Prefiero usar mi correo</button>}
            {conCorreo && (
            <>
            <div className="dl-o"><span>o con tu correo</span></div>
            <label>Nombre<input ref={campoNombre} type="text" name="name" autoComplete="name" value={nombre} onChange={(e) => { setNombre(e.target.value); setError(''); }} /></label>
            <label>Correo<input type="email" name="email" inputMode="email" autoComplete="email" autoCapitalize="none" placeholder="tunombre@correo.com" value={correo} onChange={(e) => { setCorreo(e.target.value); setError(''); }} /></label>
            <label>Contraseña<input type="password" name="password" autoComplete="new-password" placeholder="Mínimo 8 caracteres" value={clave} onChange={(e) => { setClave(e.target.value); setError(''); }} /></label>
            <div className="dl-k">
              <button type="button" role="checkbox" aria-checked={acepta} aria-label="Acepto los términos y la política de privacidad" className={acepta ? 'on' : undefined} onClick={() => { setAcepta((v) => !v); setError(''); }}>
                <Check className="i" aria-hidden="true" />
              </button>
              <span>Acepto los <Link to="/terminos" target="_blank">términos de uso</Link> y la <Link to="/privacidad" target="_blank">política de privacidad</Link></span>
            </div>
            {error && <p className="dl-e" role="alert">{error}</p>}
            <BotonAccion type="submit" tono="s" cargando={ocupado && !yendo} disabled={ocupado} espera="Creando tu cuenta…">Crear cuenta con mi correo</BotonAccion>
            </>
            )}
            {!supabaseConfigured && <p className="dl-e" role="alert">El registro no está disponible en este momento. <a href={waLink('Hola, Karla. Quiero crear mi cuenta en Edvanta y no pude. ')} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>.</p>}
            <Link className="dl-y" to={entrar}>Ya tengo cuenta</Link>
          </form>
        )}
      </div>
    </div>
  );
}
