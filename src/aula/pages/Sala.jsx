/** Una sala de estudio: ruta, artículos, investigación, chat, sesiones y archivos. */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from '../navegacion';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft, CalendarPlus, Check, CircleHelp, ClipboardList, FileImage, FileText, MessagesSquare, Plus, Send, Trash2, Upload, Video, X, Zap,
} from 'lucide-react';
import { del, fileUrl, get, patch, post, put, uploadFile } from '../api';
import {
  Avatar, Campo, Carga, ConEnlaces, cx, diaCorto, Falla, fechaCorta, haceCuanto, hora, Pestanas, Puntos, useAccion, Vacio,
} from '../comunidad/piezas';
import { useAsync } from '../hooks';
import { fmtBytes, plural } from '../labels';
import { useAulaSession } from '../session';
import { ConfirmDialog } from '../ui/Dialog';
import { useToast } from '../ui/Toast';
import { contenidoDe } from '../salas/contenido';
import { Articulos, Investigar, Ruta } from '../salas/Cuarto';
import { colorDeSala, DE_PESTANA, Dibujo, dibujoDeSala, Ficha } from '../salas/iconos';
import Foco from '../salas/Foco';
import { Reportar } from './Muro';

const CANALES = [['general', 'General', MessagesSquare], ['casos', 'Casos', ClipboardList], ['dudas', 'Dudas del quiz', CircleHelp]];
const CADA = 6000;

/* ── Conversación ─────────────────────────────────────────── */

function Pregunta({ mensaje, alResponder }) {
  const { pregunta: q } = mensaje;
  const vista = q.miRespuesta !== null || mensaje.autor.yo;
  return (
    <div className="qzm">
      <p className="mqq">{mensaje.cuerpo}</p>
      <div className="mqs">
        {q.opciones.map((o, i) => (
          <button key={o.texto} type="button" aria-pressed={q.miRespuesta === i} disabled={vista} className={cx(vista && (i === q.correcta ? 'bi' : i === q.miRespuesta ? 'ma' : 'apg'))} onClick={() => alResponder(mensaje, i)}>
            {o.texto}{vista && o.n !== null && <em> · {o.n}</em>}
          </button>
        ))}
      </div>
      {vista && <p className="mqw" role="status">{q.miRespuesta === null ? 'Tu pregunta' : q.miRespuesta === q.correcta ? 'Correcto' : 'Todavía no'}. {plural(q.respuestas, 'respuesta')} en la sala.</p>}
    </div>
  );
}

function NuevaPregunta({ alEnviar, alCerrar, ocupado }) {
  const [texto, setTexto] = useState('');
  const [opciones, setOpciones] = useState(['', '', '']);
  const [correcta, setCorrecta] = useState(null);
  const [error, setError] = useState('');
  const lanzar = (e) => {
    e.preventDefault();
    const limpias = opciones.map((o) => o.trim());
    if (!texto.trim() || limpias.some((o) => !o)) { setError('Escribe la pregunta y todas las opciones.'); return; }
    if (correcta === null) { setError('Marca cuál es la respuesta correcta.'); return; }
    alEnviar({ cuerpo: texto.trim(), opciones: limpias, correcta });
  };
  return (
    <form className="lanza" onSubmit={lanzar}>
      <div className="h0"><b>Lanzar una pregunta a la sala</b><button type="button" className="clr" aria-label="Cerrar" onClick={alCerrar}><X className="i" aria-hidden="true" /></button></div>
      <div className="fld corto"><input autoFocus aria-label="Pregunta" placeholder="¿Qué quieres preguntar?" maxLength={300} value={texto} onChange={(e) => setTexto(e.target.value)} /></div>
      {opciones.map((o, i) => (
        <div key={i} className="opc"><input type="radio" name="correcta" aria-label={`La opción ${i + 1} es la correcta`} checked={correcta === i} onChange={() => setCorrecta(i)} />
          <div className="fld corto"><input aria-label={`Opción ${i + 1}`} placeholder={`Opción ${i + 1}`} maxLength={120} value={o} onChange={(e) => setOpciones(opciones.map((x, j) => (j === i ? e.target.value : x)))} /></div></div>
      ))}
      <div className="act">{opciones.length < 4 && <button type="button" className="lkb" onClick={() => setOpciones([...opciones, ''])}><Plus className="i" aria-hidden="true" />Otra opción</button>}<button className="btn g" disabled={ocupado}>Lanzar</button></div>
      <Falla>{error}</Falla>
    </form>
  );
}

function Conversacion({ salaId, alAportar, borrador }) {
  const { user } = useAulaSession();
  // Los correos de la sala abren un canal con ?canal=casos o ?canal=dudas.
  const pedido = useSearchParams()[0].get('canal');
  const [canal, setCanal] = useState(CANALES.some(([c]) => c === pedido) ? pedido : 'general');
  const [chat, setChat] = useState({ data: undefined, error: null });
  const [texto, setTexto] = useState(borrador);
  const [preguntando, setPreguntando] = useState(false);
  const [reporte, setReporte] = useState(null);
  const { ocupado, error, setError, correr } = useAccion();
  const caja = useRef(null);
  const ultimo = useRef(0);
  const actual = useRef('');
  const base = `/salas/${salaId}/mensajes`;

  const abajo = () => requestAnimationFrame(() => { const el = caja.current; if (el) el.scrollTop = el.scrollHeight; });
  const sumar = useCallback((nuevos) => {
    if (!nuevos.length) return;
    const el = caja.current;
    const cerca = !el || el.scrollHeight - el.scrollTop - el.clientHeight < 140;
    ultimo.current = Math.max(ultimo.current, ...nuevos.map((m) => m.id));
    setChat((c) => {
      const ya = new Set((c.data?.items || []).map((m) => m.id));
      return { data: { ...c.data, items: [...(c.data?.items || []), ...nuevos.filter((m) => !ya.has(m.id))] }, error: null };
    });
    if (cerca) abajo();
  }, []);

  const abrir = useCallback(async () => {
    actual.current = canal; ultimo.current = 0;
    setChat({ data: undefined, error: null });
    try {
      const r = await get(`${base}?canal=${canal}`);
      if (actual.current !== canal) return;
      ultimo.current = r.items.at(-1)?.id || 0;
      setChat({ data: r, error: null }); abajo();
    } catch (e) { if (actual.current === canal) setChat({ data: undefined, error: e }); }
  }, [base, canal]);
  useEffect(() => { abrir(); return () => { actual.current = ''; }; }, [abrir]);

  // Mensajes nuevos cada pocos segundos, solo con la pestaña a la vista.
  useEffect(() => {
    const id = setInterval(() => {
      if (document.hidden) return;
      get(`${base}?canal=${canal}&despues=${ultimo.current}`).then((r) => { if (actual.current === canal) sumar(r.items); }).catch(() => {});
    }, CADA);
    return () => clearInterval(id);
  }, [base, canal, sumar]);

  const anteriores = () => correr(async () => {
    const el = caja.current; const alto = el.scrollHeight;
    const r = await get(`${base}?canal=${canal}&antes=${chat.data.items[0].id}`);
    setChat((c) => ({ data: { items: [...r.items, ...c.data.items], hayMas: r.hayMas }, error: null }));
    requestAnimationFrame(() => { el.scrollTop = el.scrollHeight - alto; });
  });
  const mandar = (datos) => correr(async () => {
    const m = await post(base, { canal, ...datos });
    sumar([m]); abajo(); alAportar(); setTexto(''); setPreguntando(false);
  });
  const cambia = (m) => setChat((c) => ({ ...c, data: { ...c.data, items: c.data.items.map((x) => (x.id === m.id ? m : x)) } }));
  const responder = (m, opcion) => correr(async () => { cambia(await post(`${base}/${m.id}/respuesta`, { opcion })); });
  const borrar = (m) => correr(async () => { await del(`${base}/${m.id}`); setChat((c) => ({ ...c, data: { ...c.data, items: c.data.items.filter((x) => x.id !== m.id) } })); });

  return (
    <section className="cd ch0" aria-label="Conversación de la sala">
      <nav className="cnl" aria-label="Canales">
        {CANALES.map(([c, n, Icono]) => <button key={c} type="button" className={canal === c ? 'tt on' : 'tt'} aria-pressed={canal === c} onClick={() => { setCanal(c); setError(''); }}><Icono className="i" aria-hidden="true" />{n}</button>)}
      </nav>
      <div className="ms" role="log" aria-label="Mensajes" ref={caja} tabIndex={0}>
        <Carga estado={{ ...chat, reload: abrir }} etiqueta="Cargando los mensajes">
          {({ items, hayMas }) => (items.length ? (
            <>
              {hayMas && <button type="button" className="lkb centro" disabled={ocupado} onClick={anteriores}>Ver mensajes anteriores</button>}
              {items.map((m) => (
                <div key={m.id} className={cx('m1', m.autor.yo && 'yo1')}><Avatar iniciales={m.autor.iniciales} foto={m.autor.foto} tam={42} />
                  <div><small><b>{m.autor.yo ? 'Tú' : m.autor.nombre}</b>{haceCuanto(m.creadoEl)}{' · '}
                    {m.autor.yo || user.role === 'admin' ? <button type="button" onClick={() => borrar(m)}>Borrar</button> : <button type="button" onClick={() => setReporte(`${base}/${m.id}/reporte`)}>Reportar</button>}</small>
                    {m.pregunta ? <Pregunta mensaje={m} alResponder={responder} /> : <p><ConEnlaces texto={m.cuerpo} /></p>}
                  </div>
                </div>
              ))}
            </>
          ) : <div className="vacio-chat"><MessagesSquare className="i" aria-hidden="true" /><b>Nadie ha escrito en este canal</b><p>Saluda y cuenta qué estás estudiando. Tus colegas de la sala lo verán al entrar.</p></div>)}
        </Carga>
      </div>
      <div className="sn">
        {preguntando ? <NuevaPregunta ocupado={ocupado} alCerrar={() => setPreguntando(false)} alEnviar={mandar} /> : (
          <form className="snr" onSubmit={(e) => { e.preventDefault(); if (texto.trim()) mandar({ cuerpo: texto.trim() }); }}>
            <button className="lz" type="button" aria-label="Lanzar una pregunta a la sala" title="Lanzar una pregunta" onClick={() => setPreguntando(true)}><Zap className="i" aria-hidden="true" /></button>
            <div className="fld"><input aria-label="Escribe un mensaje" placeholder="Escribe un mensaje a la sala" maxLength={1500} value={texto} onChange={(e) => setTexto(e.target.value)} /><button className="go" type="submit" aria-label="Enviar mensaje" disabled={ocupado}><Send className="i" aria-hidden="true" /></button></div>
          </form>
        )}
        <Falla>{error}</Falla>
        <small>No compartas datos de pacientes.</small>
      </div>
      <Reportar ruta={reporte} alCerrar={() => setReporte(null)} />
    </section>
  );
}

/* ── Sesiones ─────────────────────────────────────────────── */

function NuevaSesion({ salaId, alCrear, alCerrar }) {
  const [f, setF] = useState({ titulo: '', cuando: '', minutos: 60, enlace: '' });
  const { ocupado, error, correr } = useAccion();
  const pon = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const crear = (e) => {
    e.preventDefault();
    correr(async () => {
      // La hora que se escribe es la del reloj de quien programa.
      await post(`/salas/${salaId}/sesiones`, { titulo: f.titulo.trim(), iniciaEl: f.cuando ? new Date(f.cuando).toISOString() : '', minutos: Number(f.minutos), enlace: f.enlace.trim() });
      alCrear(); alCerrar();
    });
  };
  return (
    <form className="mini-f" onSubmit={crear}>
      <Campo etiqueta="Tema" placeholder="Por ejemplo, caso 2" maxLength={120} required value={f.titulo} onChange={pon('titulo')} />
      <Campo etiqueta="Fecha y hora" type="datetime-local" required value={f.cuando} onChange={pon('cuando')} />
      <label className="sel1">Duración<select className="pji" value={f.minutos} onChange={pon('minutos')}>{[30, 45, 60, 90, 120].map((m) => <option key={m} value={m}>{m} minutos</option>)}</select></label>
      <Campo etiqueta="Enlace de la videollamada (opcional)" ayuda="Google Meet, Zoom, Teams o Jitsi." type="url" placeholder="https://" value={f.enlace} onChange={pon('enlace')} />
      <Falla>{error}</Falla>
      <div className="act"><button className="btn g" disabled={ocupado}>{ocupado ? 'Guardando…' : 'Programar'}</button><button type="button" className="lkb" onClick={alCerrar}>Cancelar</button></div>
    </form>
  );
}

function Sesiones({ sala, recargar }) {
  const [creando, setCreando] = useState(false);
  const [cancelar, setCancelar] = useState(null);
  const { ocupado, error, correr } = useAccion();
  return (
    <section className="cd">
      <h2 className="hic"><Ficha icono="calendar-date" />Sesiones de estudio</h2>
      {sala.sesiones.map((s) => {
        const falta = new Date(s.iniciaEl) - Date.now();
        return (
          <div key={s.id} className="ses">
            <span className="fe"><b>{falta < 6 * 86_400_000 ? diaCorto(s.iniciaEl) : fechaCorta(s.iniciaEl)}</b>{hora(s.iniciaEl)}</span>
            <div><h3>{s.titulo}</h3><small>{s.minutos} min · {s.confirmados ? plural(s.confirmados, 'persona va', 'personas van') : 'nadie ha confirmado'}</small>
              <div className="ses-a">
                <button type="button" className={cx('ch', s.voy && 'on')} aria-pressed={s.voy} disabled={ocupado} onClick={() => correr(async () => { await put(`/salas/${sala.id}/sesiones/${s.id}/voy`, { voy: !s.voy }); recargar(); })}>{s.voy && <Check className="i" aria-hidden="true" />}{s.voy ? 'Voy' : 'Asistiré'}</button>
                {s.enlace && <a className="lk" href={s.enlace} target="_blank" rel="noopener noreferrer"><Video className="i" aria-hidden="true" />Entrar</a>}
                {s.puedoCancelar && <button type="button" className="clr" aria-label={`Cancelar la sesión ${s.titulo}`} onClick={() => setCancelar(s)}><Trash2 className="i" aria-hidden="true" /></button>}
              </div>
            </div>
          </div>
        );
      })}
      {!sala.sesiones.length && !creando && <p>No hay sesiones programadas. Propón una y avisamos a la sala.</p>}
      <Falla>{error}</Falla>
      {creando ? <NuevaSesion salaId={sala.id} alCrear={recargar} alCerrar={() => setCreando(false)} /> : <button type="button" className="lkb" onClick={() => setCreando(true)}><CalendarPlus className="i" aria-hidden="true" />Programar una sesión</button>}
      <ConfirmDialog open={Boolean(cancelar)} onClose={() => setCancelar(null)} title="Cancelar la sesión" confirmLabel="Cancelar la sesión" tone="danger" description="Avisamos a quienes confirmaron." onConfirm={async () => { await del(`/salas/${sala.id}/sesiones/${cancelar.id}`); recargar(); }} />
    </section>
  );
}

function Meta({ sala, recargar }) {
  const [editando, setEditando] = useState(false);
  const [meta, setMeta] = useState(sala.meta);
  const { ocupado, error, correr } = useAccion();
  return (
    <section className="cd"><h2 className="hic"><Ficha icono="business-team-goal" tono="ambar" />Meta del grupo</h2>
      {editando ? (
        <form className="mini-f" onSubmit={(e) => { e.preventDefault(); correr(async () => { await patch(`/salas/${sala.id}`, { meta: meta.trim() }); setEditando(false); recargar(); }); }}>
          <Campo etiqueta="Meta de esta semana" placeholder="Por ejemplo, terminar la unidad 1" maxLength={160} value={meta} onChange={(e) => setMeta(e.target.value)} />
          <div className="act"><button className="btn g" disabled={ocupado}>Guardar</button><button type="button" className="lkb" onClick={() => setEditando(false)}>Cancelar</button></div>
        </form>
      ) : <><p>{sala.meta || 'El grupo todavía no tiene una meta.'}</p>{sala.puedoOrganizar && <button type="button" className="lkb" onClick={() => { setMeta(sala.meta); setEditando(true); }}>{sala.meta ? 'Cambiar la meta' : 'Poner una meta'}</button>}</>}
      <Falla>{error}</Falla>
      <div className="rto"><Puntos hechos={Math.min(sala.reto, sala.misAportes)} total={sala.reto} />Tu reto: {Math.min(sala.reto, sala.misAportes)} de {sala.reto} aportes esta semana</div>
    </section>
  );
}

function Archivos({ sala, recargar }) {
  const entrada = useRef(null);
  const [avance, setAvance] = useState(null);
  const { ocupado, error, correr } = useAccion();
  const subir = (e) => {
    const file = e.target.files?.[0]; e.target.value = '';
    if (!file) return;
    correr(async () => {
      try {
        setAvance(0);
        const f = await uploadFile(file, { purpose: 'sala', context: { salaId: sala.id }, onProgress: setAvance });
        await post(`/salas/${sala.id}/archivos`, { fileId: f.id ?? f.fileId ?? f.file?.id });
        recargar();
      } finally { setAvance(null); }
    });
  };
  return (
    <section className="cd"><h2 className="hic"><Ficha icono="folder-share" tono="lila" />Archivos</h2>
      {sala.archivos.length ? (
        <ul className="fi">
          {sala.archivos.map((a) => {
            const Icono = /^(png|jpe?g|webp|gif)$/.test(a.extension) ? FileImage : FileText;
            return <li key={a.id}><Icono className="i ic" aria-hidden="true" /><a href={fileUrl(a.fileId, { download: true })}><b>{a.nombre}</b><small>{a.extension.toUpperCase()} · {fmtBytes(a.peso)}</small></a>
              {a.puedoQuitar && <button type="button" className="clr" aria-label={`Quitar ${a.nombre}`} disabled={ocupado} onClick={() => correr(async () => { await del(`/salas/${sala.id}/archivos/${a.id}`); recargar(); })}><X className="i" aria-hidden="true" /></button>}</li>;
          })}
        </ul>
      ) : <p>Comparte aquí la guía de lectura o el resumen del grupo.</p>}
      <input ref={entrada} type="file" hidden onChange={subir} accept=".pdf,.docx,.xlsx,.pptx,.png,.jpg,.jpeg,.webp" />
      <button type="button" className="lkb" disabled={ocupado} onClick={() => entrada.current.click()}><Upload className="i" aria-hidden="true" />{avance === null ? 'Subir un archivo' : `Subiendo… ${Math.round(avance * 100)} %`}</button>
      <Falla>{error}</Falla>
    </section>
  );
}

/* ── La sala ──────────────────────────────────────────────── */

/** El cuarto de estudio: qué leer, en qué pensar y con quién hablarlo. */
function Cuarto({ s, recargar, alAportar, alCerrar }) {
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const [borrador, setBorrador] = useState('');
  const contenido = useAsync(() => contenidoDe(s.clave), [s.clave]);
  const estudio = useAsync(({ signal }) => get(`/salas/${s.id}/estudio`, { signal }), [s.id]);
  const { hechos: lista = [], leidos = {}, minutos = { sala: 0, mios: 0 } } = estudio.data || {};
  const hechos = new Set(lista);
  const c = contenido.data;
  const partes = useMemo(() => [...(s.clave ? [['ruta', 'Ruta'], ['articulos', 'Artículos']] : []), ['investigar', 'Investigar'], ['conversacion', 'Conversación']].map(([p, t]) => [p, t, DE_PESTANA[p]]), [s.clave]);
  const pedida = params.get('ver');
  const parte = partes.some(([p]) => p === pedida) ? pedida : s.clave ? 'ruta' : 'conversacion';
  const ir = (p) => { setBorrador(''); setParams({ ver: p }); };
  const conversar = (texto) => { setBorrador(texto); setParams({ ver: 'conversacion' }); };
  const cambiar = estudio.setData;
  const marcar = async (clave, hecho) => {
    try { cambiar(await put(`/salas/${s.id}/avance`, { clave, hecho })); } catch (e) { toast.error(e.message); }
  };
  const sumarFoco = useCallback((min) => { post(`/salas/${s.id}/foco`, { minutos: min }).then(cambiar).catch((e) => toast.error(e.message)); }, [s.id, cambiar, toast]);
  const deContenido = ['ruta', 'articulos'].includes(parte);
  return (
    <>
      <header className="port" style={{ '--k': colorDeSala(s) }}>
        <div className="port-t">
          <Link className="port-v" to="/aula/salas"><ArrowLeft className="i" aria-hidden="true" />Salas de estudio</Link>
          <h1>{s.nombre}</h1>
          {(c?.lema || s.descripcion) && <p>{c?.lema || s.descripcion}</p>}
          <small>{[s.areaNombre, plural(s.integrantes, 'integrante'), c && `${c.temas.filter((t) => hechos.has(`tema:${t.id}`)).length} de ${c.temas.length} temas`].filter(Boolean).join(' · ')}</small>
          {s.puedoOrganizar && !s.esDeEdvanta && <button type="button" className="btn o" onClick={alCerrar}>Cerrar la sala</button>}
        </div>
        <div className="port-f"><img src={s.imagen} width="640" height="360" alt="" /><Dibujo id={dibujoDeSala(s)} /></div>
      </header>
      <Foco salaId={s.id} minutos={minutos} alTerminar={sumarFoco} />
      <Pestanas className="pjt" etiqueta="Partes de la sala" items={partes} activa={parte} alCambiar={ir} />
      <div className={parte === 'conversacion' ? 'r3' : 'r3 estudio'}>
        <div className="cl">
          {deContenido && <Carga estado={contenido} etiqueta="Abriendo el material de estudio" filas={4}>{(x) => (parte === 'ruta'
            ? <Ruta c={x} hechos={hechos} marcar={marcar} conversar={conversar} />
            : <Articulos c={x} hechos={hechos} leidos={leidos} marcar={marcar} conversar={conversar} />)}</Carga>}
          {parte === 'investigar' && <Investigar c={c} salaId={s.id} />}
          {parte === 'conversacion' && <Conversacion salaId={s.id} borrador={borrador} alAportar={alAportar} />}
        </div>
        <aside className="rl" aria-label="Datos de la sala">
          <Sesiones sala={s} recargar={recargar} />
          <Meta sala={s} recargar={recargar} />
          <Archivos sala={s} recargar={recargar} />
          <section className="cd"><h2 className="hic"><Ficha icono="multiple-users-1" tono="azul" />Integrantes</h2>
            <ul className="mm gente">{s.miembros.map((m, i) => <li key={m.id || i}><Avatar iniciales={m.iniciales} foto={m.foto} tam={40} /><span><b>{m.yo ? 'Tú' : m.id ? <Link to={`/aula/perfil/${m.id}?origen=sala`}>{m.nombre}</Link> : m.nombre}</b>{(m.anfitrion || m.detalle) && <small>{m.anfitrion ? 'Abrió la sala' : m.detalle}</small>}</span></li>)}</ul>
          </section>
        </aside>
      </div>
    </>
  );
}

export default function Sala() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const sala = useAsync(({ signal }) => get(`/salas/${id}`, { signal }), [id]);
  const [archivando, setArchivando] = useState(false);

  if (sala.error && [403, 404].includes(sala.error.status) && !sala.data) {
    return <main className="bd"><Vacio icono={MessagesSquare} titulo={sala.error.status === 403 ? 'Únete para entrar a esta sala' : 'Esta sala ya no existe'} accion={<Link className="btn g" to="/aula/salas">Ver las salas</Link>}>{sala.error.status === 403 ? 'Solo las personas de la sala ven sus mensajes y sus archivos.' : 'Puede que quien la abrió la haya cerrado.'}</Vacio></main>;
  }
  return (
    <main className="bd rm">
      <Carga estado={sala} etiqueta="Abriendo la sala" filas={5}>
        {(s) => (
          <>
            <Cuarto s={s} alCerrar={() => setArchivando(true)} recargar={sala.reload} alAportar={() => sala.setData((x) => ({ ...x, misAportes: x.misAportes + 1 }))} />
          </>
        )}
      </Carga>
      <ConfirmDialog open={archivando} onClose={() => setArchivando(false)} title="Cerrar la sala" confirmLabel="Cerrar la sala" tone="danger" description="Nadie podrá volver a entrar ni leer sus mensajes." onConfirm={async () => { await patch(`/salas/${id}`, { archivar: true }); toast.success('Sala cerrada.'); navigate('/aula/salas'); }} />
    </main>
  );
}
