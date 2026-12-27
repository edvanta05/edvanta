/**
 * ============================================================
 *  /aula/mensajes y /aula/mensajes/:id — Mensajes 1:1 entre colegas
 *
 *  Diseño «Edvanta, rediseño de landings - Red de Químicos
 *  Farmacéuticos» (dic-2026), página 11: a la izquierda las
 *  conversaciones y «Escríbele a alguien más»; a la derecha el hilo y el
 *  campo «Escribe un mensaje». En el celular se ve una cosa a la vez.
 *
 *  El :id es la persona, no la conversación: /aula/mensajes/15 abre la
 *  conversación con quien tiene el id 15, o la empieza. Las reglas (quién
 *  puede escribir, bloqueos, límites) viven en api/lib/aula/mensajes.js.
 *  El hilo pregunta por lo nuevo cada pocos segundos mientras está a la
 *  vista; cada lectura avisa al número de «Mensajes» de la barra.
 * ============================================================
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, Ban, Flag, MessageSquareText, MoreHorizontal, Send, Trash2, UserRound, Users } from 'lucide-react';
import { del, get, post, put } from '../api';
import { Avatar, Carga, ConEnlaces, cx, fechaCorta, hora, useAccion, Vacio } from '../comunidad/piezas';
import { useAsync } from '../hooks';
import { Link, useNavigate } from '../navegacion';
import { ConfirmDialog } from '../ui/Dialog';
import { useToast } from '../ui/Toast';
import { Reportar } from './Muro';
import '../aula-red.css';

const CADA_HILO = 8_000;
const CADA_BANDEJA = 30_000;
const LARGO = 2000;

/** Avisa a la barra del aula que cambió lo sin leer. */
export const avisarMensajes = () => window.dispatchEvent(new Event('aula:mensajes'));

const DIA_BOGOTA = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' });
const SEMANA = new Intl.DateTimeFormat('es-CO', { timeZone: 'America/Bogota', weekday: 'long' });
const diasDesde = (v, ahora = new Date()) => Math.round((Date.parse(DIA_BOGOTA.format(ahora)) - Date.parse(DIA_BOGOTA.format(new Date(v)))) / 86_400_000);
const mayuscula = (t) => t[0].toUpperCase() + t.slice(1);

/** «9:12 a. m.», «Ayer», «Lunes» o «12 dic»: como en la bandeja del diseño. */
export function cuando(v, ahora = new Date()) {
  const d = diasDesde(v, ahora);
  if (d <= 0) return hora(v);
  if (d === 1) return 'Ayer';
  if (d < 7) return mayuscula(SEMANA.format(new Date(v)));
  return fechaCorta(v);
}
const diaDelHilo = (v) => (diasDesde(v) <= 0 ? 'Hoy' : cuando(v));
const nombreCorto = (n) => { const [a, b] = String(n).split(' '); return b ? `${a} ${b[0]}.` : a; };

function Bandeja({ datos, activo }) {
  const { items, sugeridos } = datos;
  return (
    <div className="ms-ban">
      {items.length ? (
        <ul className="ms-convs" aria-label="Conversaciones">
          {items.map((c) => {
            const vista = c.ultimo.retirado ? 'Mensaje eliminado' : `${c.ultimo.mio ? 'Tú: ' : ''}${c.ultimo.texto}`;
            return (
              <li key={c.id}>
                <Link to={`/aula/mensajes/${c.persona.id}`} className={cx('ms-conv', c.sinLeer > 0 && 'nuevo', activo === c.persona.id && 'on')} aria-current={activo === c.persona.id ? 'page' : undefined}>
                  <Avatar iniciales={c.persona.iniciales} foto={c.persona.foto} tam={44} />
                  <span className="ms-cn">
                    <span className="ms-cl"><b>{c.persona.nombre}</b><time dateTime={c.ultimo.at}>{cuando(c.ultimo.at)}</time></span>
                    <span className={cx('ms-cv', c.ultimo.retirado && 'ret')}>{c.bloqueada ? 'Bloqueaste a esta persona' : vista}</span>
                  </span>
                  {c.sinLeer > 0 && <span className="sr-only">, {c.sinLeer} sin leer</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="ms-nada">Todavía no tienes conversaciones. Escríbele a un colega desde su perfil o desde <Link to="/aula/colegas">Colegas</Link>.</p>
      )}
      {sugeridos.length > 0 && (
        <section className="ms-sug" aria-labelledby="ms-sug-t">
          <h2 id="ms-sug-t">Escríbele a alguien más</h2>
          <ul>
            {sugeridos.map((p) => (
              <li key={p.id}>
                <Link to={`/aula/mensajes/${p.id}`} aria-label={`Escribirle a ${p.nombre}`}>
                  <Avatar iniciales={p.iniciales} foto={p.foto} tam={48} />
                  <span>{nombreCorto(p.nombre)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="ms-priv">Los mensajes son privados entre los dos. Si reportas uno, solo ese mensaje lo revisa el equipo de Edvanta.</p>
      <Link to="/aula/colegas" className="ms-mas"><Users className="i" aria-hidden="true" />Buscar colegas</Link>
    </div>
  );
}

function Burbuja({ m, conHora, alBorrar, alReportar }) {
  return (
    <li className={cx('ms-m', m.mio ? 'mio' : 'suyo')}>
      <div className="ms-fila">
        <p className={cx('ms-b', m.retirado && 'ret')}>{m.retirado ? 'Mensaje eliminado' : <ConEnlaces texto={m.texto} />}</p>
        {!m.retirado && (
          m.mio
            ? <button type="button" className="ms-acc" onClick={() => alBorrar(m)} aria-label="Borrar este mensaje" title="Borrar"><Trash2 className="i" aria-hidden="true" /></button>
            : <button type="button" className="ms-acc" onClick={() => alReportar(m)} aria-label="Reportar este mensaje" title="Reportar"><Flag className="i" aria-hidden="true" /></button>
        )}
      </div>
      {conHora && <time dateTime={m.at}>{hora(m.at)}</time>}
    </li>
  );
}

function Hilo({ otroId, alCambiar }) {
  const toast = useToast();
  const navigate = useNavigate();
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState(null);
  const [texto, setTexto] = useState('');
  const [menu, setMenu] = useState(false);
  const [borrar, setBorrar] = useState(null);
  const [reportar, setReportar] = useState(null);
  const [bloquear, setBloquear] = useState(false);
  const envio = useAccion();
  const anteriores = useAccion();
  const lista = useRef(null);
  const campo = useRef(null);
  const alFondo = useRef(true);

  const cargar = useCallback(async () => {
    try {
      const d = await get(`/mensajes/con/${otroId}`);
      setDatos(d); setError(null); alFondo.current = true;
      avisarMensajes(); alCambiar();
    } catch (e) { setError(e); }
  }, [otroId, alCambiar]);
  useEffect(() => { setDatos(null); setTexto(''); setMenu(false); cargar(); }, [cargar]);

  // Lo nuevo, cada pocos segundos y solo con la pestaña a la vista.
  useEffect(() => {
    if (!datos?.conversacion) return undefined;
    const id = setInterval(async () => {
      if (document.hidden) return;
      const ultimo = datos.items.at(-1)?.id || 0;
      try {
        const d = await get(`/mensajes/con/${otroId}?despues=${ultimo}`);
        if (d.items.length) {
          const caja = lista.current;
          alFondo.current = !caja || caja.scrollHeight - caja.scrollTop - caja.clientHeight < 80;
          setDatos((x) => ({ ...d, items: [...x.items, ...d.items.filter((n) => !x.items.some((m) => m.id === n.id))], hayMas: x.hayMas }));
          avisarMensajes(); alCambiar();
        } else if (d.puedeEscribir !== datos.puedeEscribir) setDatos((x) => ({ ...x, puedeEscribir: d.puedeEscribir, motivo: d.motivo }));
      } catch { /* la próxima vuelta lo intenta de nuevo */ }
    }, CADA_HILO);
    return () => clearInterval(id);
  }, [datos, otroId, alCambiar]);

  useEffect(() => {
    if (alFondo.current && lista.current) lista.current.scrollTop = lista.current.scrollHeight;
  }, [datos?.items]);

  // El campo crece con el texto, hasta unas cinco líneas.
  useEffect(() => {
    const t = campo.current;
    if (!t) return;
    t.style.height = 'auto';
    t.style.height = `${Math.min(t.scrollHeight, 140)}px`;
  }, [texto]);

  const enviar = (e) => {
    e?.preventDefault();
    const limpio = texto.trim();
    if (!limpio) return;
    envio.correr(async () => {
      const r = await post(`/mensajes/con/${otroId}`, { texto: limpio });
      setTexto('');
      alFondo.current = true;
      setDatos((x) => ({ ...x, conversacion: r.conversacion, items: [...x.items, r.mensaje] }));
      alCambiar();
      // Puede que ya no se pueda seguir (tres mensajes sin respuesta).
      get(`/mensajes/con/${otroId}?despues=${r.mensaje.id}`).then((d) => setDatos((x) => ({ ...x, puedeEscribir: d.puedeEscribir, motivo: d.motivo }))).catch(() => {});
      campo.current?.focus();
    });
  };
  const alTeclear = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) enviar(e);
  };
  const verAnteriores = () => anteriores.correr(async () => {
    const caja = lista.current;
    const alto = caja?.scrollHeight || 0;
    const d = await get(`/mensajes/con/${otroId}?antes=${datos.items[0].id}`);
    alFondo.current = false;
    setDatos((x) => ({ ...x, items: [...d.items, ...x.items], hayMas: d.hayMas }));
    requestAnimationFrame(() => { if (caja) caja.scrollTop = caja.scrollHeight - alto; });
  });
  const cambiarBloqueo = async (activo) => {
    await put(`/mensajes/bloqueos/${otroId}`, { activo });
    toast.success(activo ? 'Bloqueaste a esta persona. Ya no te puede escribir.' : 'Desbloqueada. Ya pueden volver a escribirse.');
    setMenu(false);
    await cargar();
  };

  if (error) {
    return (
      <div className="ms-hilo">
        <Vacio icono={MessageSquareText} titulo="No pudimos abrir esta conversación" accion={<Link className="btn o" to="/aula/mensajes">Volver a mensajes</Link>}>
          {error.status === 404 ? 'Puede que la persona tenga el perfil oculto o ya no esté en Edvanta.' : error.message}
        </Vacio>
      </div>
    );
  }
  if (!datos) return <div className="ms-hilo"><div className="espera" role="status"><span className="sr-only">Cargando la conversación</span><span /><span /><span /></div></div>;

  const p = datos.persona;
  const perfil = `/aula/perfil/${p.id}`;
  let diaAnterior = null;
  return (
    <section className="ms-hilo" aria-label={`Conversación con ${p.nombre}`}>
      <header className="ms-cab">
        <button type="button" className="ms-volver" onClick={() => navigate('/aula/mensajes')} aria-label="Volver a las conversaciones"><ArrowLeft className="i" aria-hidden="true" /></button>
        {p.cerrada ? <Avatar iniciales={p.iniciales} tam={40} /> : <Link to={perfil} tabIndex={-1} aria-hidden="true"><Avatar iniciales={p.iniciales} foto={p.foto} tam={40} /></Link>}
        <div className="ms-quien">
          {p.cerrada ? <b>{p.nombre}</b> : <Link to={perfil}><b>{p.nombre}</b></Link>}
          {p.titular && <small>{p.titular}</small>}
        </div>
        {!p.cerrada && (
          <div className="ms-opc">
            <button type="button" className="ms-kebab" aria-expanded={menu} aria-label="Más opciones" onClick={() => setMenu((x) => !x)}><MoreHorizontal className="i" aria-hidden="true" /></button>
            {menu && (
              <div className="ms-menu" role="menu">
                <Link role="menuitem" to={perfil}><UserRound className="i" aria-hidden="true" />Ver perfil</Link>
                {datos.bloqueada
                  ? <button type="button" role="menuitem" onClick={() => cambiarBloqueo(false)}><Ban className="i" aria-hidden="true" />Desbloquear</button>
                  : <button type="button" role="menuitem" onClick={() => { setMenu(false); setBloquear(true); }}><Ban className="i" aria-hidden="true" />Bloquear</button>}
              </div>
            )}
          </div>
        )}
      </header>

      <div className="ms-lista" ref={lista} aria-live="polite">
        {datos.hayMas && (
          <div className="ms-ant"><button type="button" className="lkb" onClick={verAnteriores} disabled={anteriores.ocupado}>{anteriores.ocupado ? 'Cargando…' : 'Ver mensajes anteriores'}</button></div>
        )}
        {datos.items.length ? (
          <ol className="ms-ms">
            {datos.items.map((m, i) => {
              const dia = diaDelHilo(m.at);
              const sep = dia !== diaAnterior;
              diaAnterior = dia;
              const sig = datos.items[i + 1];
              const conHora = !sig || sig.mio !== m.mio || new Date(sig.at) - new Date(m.at) > 10 * 60_000;
              return (
                <li key={m.id} className="ms-g">
                  {sep && <p className="ms-dia"><span>{dia}</span></p>}
                  <ol><Burbuja m={m} conHora={conHora} alBorrar={setBorrar} alReportar={setReportar} /></ol>
                </li>
              );
            })}
          </ol>
        ) : (
          <div className="ms-empieza">
            <Avatar iniciales={p.iniciales} foto={p.foto} tam={72} />
            <b>Escríbele a {nombreCorto(p.nombre)}</b>
            <p>Preséntate y cuéntale por qué le escribes. Hasta que te responda puedes dejarle tres mensajes.</p>
          </div>
        )}
      </div>

      {datos.puedeEscribir ? (
        <form className="ms-esc" onSubmit={enviar}>
          <label className="sr-only" htmlFor="ms-texto">Escribe un mensaje para {p.nombre}</label>
          <textarea
            id="ms-texto" ref={campo} rows={1} value={texto} maxLength={LARGO} placeholder="Escribe un mensaje"
            onChange={(e) => setTexto(e.target.value)} onKeyDown={alTeclear}
          />
          {texto.length > LARGO - 200 && <span className="ms-cont" aria-live="polite">{LARGO - texto.length}</span>}
          <button type="submit" className="ms-env" disabled={!texto.trim() || envio.ocupado} aria-label="Enviar"><Send className="i" aria-hidden="true" /></button>
        </form>
      ) : (
        <p className="ms-no">
          {datos.motivo}
          {datos.bloqueada && <button type="button" className="lkb" onClick={() => cambiarBloqueo(false)}>Desbloquear</button>}
        </p>
      )}
      {envio.error && <p className="rs-errm ms-err" role="alert">{envio.error}</p>}

      <ConfirmDialog
        open={Boolean(borrar)} onClose={() => setBorrar(null)} title="¿Borrar este mensaje?" confirmLabel="Borrar" tone="danger"
        description="Se borra para los dos. En su lugar queda «Mensaje eliminado»."
        onConfirm={async () => {
          await del(`/mensajes/mensaje/${borrar.id}`);
          setDatos((x) => ({ ...x, items: x.items.map((m) => (m.id === borrar.id ? { ...m, texto: null, retirado: true } : m)) }));
          alCambiar();
        }}
      />
      <ConfirmDialog
        open={bloquear} onClose={() => setBloquear(false)} title={`¿Bloquear a ${p.nombre}?`} confirmLabel="Bloquear" tone="danger"
        description="No te podrá escribir y tú tampoco a esta persona. No le avisamos. Puedes desbloquearla cuando quieras."
        onConfirm={() => cambiarBloqueo(true)}
      />
      <Reportar ruta={reportar ? `/mensajes/mensaje/${reportar.id}/reportar` : null} alCerrar={() => setReportar(null)} />
    </section>
  );
}

export default function Mensajes() {
  const { id } = useParams();
  const otroId = /^\d+$/.test(String(id || '')) ? Number(id) : null;
  const bandeja = useAsync(({ signal }) => get('/mensajes', { signal }), []);
  const { reload } = bandeja;

  useEffect(() => { document.title = 'Mensajes | Aula Edvanta'; }, []);
  useEffect(() => {
    const t = setInterval(() => { if (!document.hidden) reload(); }, CADA_BANDEJA);
    return () => clearInterval(t);
  }, [reload]);

  return (
    <main className={cx('bd msj-p', otroId && 'con-hilo')}>
      <h1>Mensajes</h1>
      <div className="ms-caja">
        <nav className="ms-izq" aria-label="Tus conversaciones">
          <Carga estado={bandeja} etiqueta="Cargando tus conversaciones" filas={3}>
            {(datos) => <Bandeja datos={datos} activo={otroId} />}
          </Carga>
        </nav>
        {otroId ? <Hilo otroId={otroId} alCambiar={reload} /> : (
          <div className="ms-hilo ms-elige">
            <MessageSquareText className="i" aria-hidden="true" />
            <b>Elige una conversación</b>
            <p>O busca a alguien en <Link to="/aula/colegas">Colegas</Link> y escríbele desde su tarjeta.</p>
          </div>
        )}
      </div>
    </main>
  );
}
