/** Muro: preguntas, casos, recursos y encuestas entre colegas. */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight, BarChart3, Bookmark, Check, CircleHelp, ClipboardList, Flag, Link2, MessageCircle, MoreHorizontal, Plus, Send, ShieldCheck, ThumbsUp, Trash2, X,
} from 'lucide-react';
import { del, fileUrl, get, post, put } from '../api';
import {
  AREAS, Avatar, Carga, ConEnlaces, cx, Falla, haceCuanto, inicialesDe, Opciones, useAccion, Vacio,
} from '../comunidad/piezas';
import Repaso from '../comunidad/Repaso';
import { useAsync } from '../hooks';
import { plural } from '../labels';
import { useAulaSession } from '../session';
import { ConfirmDialog } from '../ui/Dialog';
import { useToast } from '../ui/Toast';

const TIPOS = [
  ['pregunta', 'Pregunta', CircleHelp, '¿Qué estás estudiando o resolviendo hoy?'],
  ['caso', 'Caso', ClipboardList, 'Cuenta el caso sin nombres, documentos ni datos que identifiquen a la persona.'],
  ['recurso', 'Recurso', Link2, '¿Qué te sirvió y para qué?'],
  ['encuesta', 'Encuesta', BarChart3, '¿Qué quieres preguntarles a tus colegas?'],
];
const NOMBRE_TIPO = Object.fromEntries(TIPOS.map(([c, n]) => [c, n]));

const Persona = ({ autor, children }) => (autor.id && !autor.yo ? <Link to={`/aula/perfil/${autor.id}`}>{children}</Link> : children);

/* ── Publicar ─────────────────────────────────────────────── */

function Publicar({ alPublicar, areaInicial }) {
  const { user } = useAulaSession();
  const toast = useToast();
  const [tipo, setTipo] = useState('pregunta');
  const [texto, setTexto] = useState('');
  const [area, setArea] = useState(areaInicial || '');
  const [enlace, setEnlace] = useState('');
  const [curso, setCurso] = useState('');
  const [opciones, setOpciones] = useState(['', '']);
  const [cursos, setCursos] = useState(null);
  const { ocupado, error, setError, correr } = useAccion();
  const abierto = texto.trim().length > 0 || tipo !== 'pregunta';

  // Los cursos solo hacen falta para enlazar uno.
  useEffect(() => {
    if (tipo !== 'recurso' || cursos) return;
    get('/me/courses').then((c) => setCursos(c.filter((x) => x.kind === 'edvanta'))).catch(() => setCursos([]));
  }, [tipo, cursos]);

  const publicar = (e) => {
    e.preventDefault();
    if (texto.trim().length < 3) { setError('Escribe algo antes de publicar.'); return; }
    if (!area) { setError('Elige el área, para que la vean las personas indicadas.'); return; }
    const limpias = opciones.map((o) => o.trim()).filter(Boolean);
    if (tipo === 'encuesta' && limpias.length < 2) { setError('Una encuesta necesita al menos dos opciones.'); return; }
    correr(async () => {
      const nueva = await post('/muro', {
        tipo, area, cuerpo: texto.trim(),
        ...(tipo === 'recurso' && enlace.trim() ? { enlace: enlace.trim() } : {}),
        ...(tipo === 'recurso' && curso ? { courseId: Number(curso) } : {}),
        ...(tipo === 'encuesta' ? { opciones: limpias } : {}),
      });
      setTexto(''); setEnlace(''); setCurso(''); setOpciones(['', '']); setTipo('pregunta');
      toast.success('Publicado en el muro.');
      alPublicar(nueva);
    });
  };

  return (
    <form className="cd co" onSubmit={publicar}>
      <div className="cr"><Avatar iniciales={inicialesDe(user)} />
        <textarea rows={abierto ? 4 : 2} aria-label="Escribe una publicación" placeholder={TIPOS.find(([c]) => c === tipo)[3]} maxLength={2000} value={texto} onChange={(e) => { setTexto(e.target.value); if (error) setError(''); }} />
      </div>
      {tipo === 'recurso' && (
        <div className="extra">
          <div className="fld corto"><Link2 className="i" aria-hidden="true" /><input type="url" aria-label="Enlace del recurso" placeholder="https:// (opcional)" value={enlace} onChange={(e) => setEnlace(e.target.value)} /></div>
          {cursos?.length > 0 && (
            <label>Enlazar uno de mis cursos
              <select className="pji" value={curso} onChange={(e) => setCurso(e.target.value)}><option value="">Ninguno</option>{cursos.map((c) => <option key={c.courseId} value={c.courseId}>{c.title}</option>)}</select>
            </label>
          )}
        </div>
      )}
      {tipo === 'encuesta' && (
        <div className="extra">
          {opciones.map((o, i) => (
            <div key={i} className="fld corto"><input aria-label={`Opción ${i + 1}`} placeholder={`Opción ${i + 1}`} maxLength={80} value={o} onChange={(e) => setOpciones(opciones.map((x, j) => (j === i ? e.target.value : x)))} />
              {opciones.length > 2 && <button type="button" className="clr" aria-label={`Quitar la opción ${i + 1}`} onClick={() => setOpciones(opciones.filter((_, j) => j !== i))}><X className="i" aria-hidden="true" /></button>}
            </div>
          ))}
          {opciones.length < 5 && <button type="button" className="lkb" onClick={() => setOpciones([...opciones, ''])}><Plus className="i" aria-hidden="true" />Agregar opción</button>}
        </div>
      )}
      {abierto && <div className="extra"><Opciones etiqueta="Área de la publicación" items={AREAS} valor={area} alCambiar={(a) => { setArea(a); setError(''); }} /></div>}
      <div className="cb">
        <div className="kn" role="group" aria-label="Tipo de publicación">
          {TIPOS.map(([clave, nombre, Icono]) => <button key={clave} type="button" className={tipo === clave ? 'on' : undefined} aria-pressed={tipo === clave} onClick={() => { setTipo(clave); setError(''); }}><Icono className="i" aria-hidden="true" />{nombre}</button>)}
        </div>
        <button className="btn g" disabled={ocupado}>{ocupado ? 'Publicando…' : 'Publicar'}</button>
      </div>
      <Falla>{error}</Falla>
    </form>
  );
}

/* ── Respuestas ───────────────────────────────────────────── */

function Respuestas({ pub, alContar, alReportar }) {
  const { user } = useAulaSession();
  const lista = useAsync(({ signal }) => get(`/muro/${pub.id}/respuestas`, { signal }), [pub.id]);
  const [texto, setTexto] = useState('');
  const { ocupado, error, correr } = useAccion();
  const responder = (e) => {
    e.preventDefault();
    if (!texto.trim()) return;
    correr(async () => { const r = await post(`/muro/${pub.id}/respuestas`, { cuerpo: texto.trim() }); setTexto(''); lista.setData(r); alContar(r.items.length); });
  };
  const quitar = (id) => correr(async () => {
    await del(`/muro/respuestas/${id}`);
    const items = lista.data.items.filter((r) => r.id !== id);
    lista.setData({ items }); alContar(items.length);
  });
  return (
    <div className="cs">
      <Carga estado={lista} etiqueta="Cargando las respuestas" filas={1}>
        {({ items }) => items.map((r) => (
          <div key={r.id} className="c1"><Avatar iniciales={r.autor.iniciales} tam={38} />
            <div className="gl"><p><b><Persona autor={r.autor}>{r.autor.nombre}</Persona></b><ConEnlaces texto={r.cuerpo} /></p>
              <small>{haceCuanto(r.creadaEl || r.creadoEl)} · {r.autor.yo || user.role === 'admin'
                ? <button type="button" onClick={() => quitar(r.id)} disabled={ocupado}>Borrar</button>
                : <button type="button" onClick={() => alReportar(`/muro/respuestas/${r.id}/reporte`)}>Reportar</button>}</small>
            </div>
          </div>
        ))}
      </Carga>
      <form className="c1" onSubmit={responder}><Avatar iniciales={inicialesDe(user)} tam={38} />
        <div className="fld"><input aria-label="Escribe una respuesta" placeholder="Escribe una respuesta" maxLength={1000} value={texto} onChange={(e) => setTexto(e.target.value)} /><button className="go" type="submit" aria-label="Enviar respuesta" disabled={ocupado}><Send className="i" aria-hidden="true" /></button></div>
      </form>
      <Falla>{error}</Falla>
    </div>
  );
}

/* ── Una publicación ──────────────────────────────────────── */

export function Publicacion({ pub, abierta = false, alCambiar, alQuitar, alReportar }) {
  const { user } = useAulaSession();
  const [respondiendo, setRespondiendo] = useState(abierta);
  const [menu, setMenu] = useState(false);
  const { error, setError } = useAccion();
  const poner = (cambios) => alCambiar({ ...pub, ...cambios });

  // Se ve al instante; si el servidor no lo acepta, vuelve como estaba.
  const alternar = async (ruta, cambios) => {
    const antes = pub; setError(''); poner(cambios);
    try { await put(`/muro/${pub.id}/${ruta}`, { activo: ruta === 'sirve' ? !antes.meSirve : !antes.guardado }); } catch (e) { alCambiar(antes); setError(e.message); }
  };
  const votar = async (opcion) => {
    setError('');
    try { alCambiar(await put(`/muro/${pub.id}/voto`, { opcion })); } catch (e) { setError(e.message); }
  };
  const e = pub.encuesta;
  const c = pub.curso;

  return (
    <article className="cd po">
      <header><Avatar iniciales={pub.autor.iniciales} tam={50} />
        <div><b><Persona autor={pub.autor}>{pub.autor.nombre}</Persona></b><small>{[pub.autor.detalle, pub.areaNombre, haceCuanto(pub.creadaEl)].filter(Boolean).join(' · ')}</small></div>
        <span className="lb">{c && pub.tipo === 'recurso' ? 'Curso' : NOMBRE_TIPO[pub.tipo]}</span>
        <div className="nt mas-op"><button type="button" className="re" aria-label="Más opciones" aria-expanded={menu} onClick={() => setMenu((v) => !v)} onBlur={(ev) => { if (!ev.currentTarget.parentNode.contains(ev.relatedTarget)) setMenu(false); }}><MoreHorizontal className="i" aria-hidden="true" /></button>
          {menu && (
            <div className="sug np menu-per">
              {(pub.autor.yo || user.role === 'admin') && <button type="button" onClick={() => { setMenu(false); alQuitar(pub); }}><Trash2 className="i" aria-hidden="true" />Borrar la publicación</button>}
              {!pub.autor.yo && <button type="button" onClick={() => { setMenu(false); alReportar(`/muro/${pub.id}/reporte`); }}><Flag className="i" aria-hidden="true" />Reportar</button>}
            </div>
          )}
        </div>
      </header>
      <p className="px"><ConEnlaces texto={pub.cuerpo} /></p>
      {pub.enlace && <p className="recurso"><Link2 className="i" aria-hidden="true" /><a className="enlace" href={pub.enlace} target="_blank" rel="noopener noreferrer nofollow">{pub.enlace.replace(/^https:\/\/(www\.)?/, '').slice(0, 90)}</a></p>}
      {c && (
        <Link className="pc" to={c.slug ? `/${c.slug}` : '/cursos'}>
          <img src={(c.archivo ? fileUrl(c.archivo) : c.portada) || '/img/fotos/profesionales-estudiando-con-laptop-800.webp'} width="640" height="360" loading="lazy" alt="" />
          <span><b>{c.titulo}</b><span className="lk">Ver el curso<ArrowRight className="i" aria-hidden="true" /></span></span>
        </Link>
      )}
      {e && (
        <div className="pl" role="group" aria-label="Opciones de la encuesta">
          {e.opciones.map((o, i) => (
            <button key={o.texto} type="button" className={e.miVoto === i ? 'on' : undefined} aria-pressed={e.miVoto === i} onClick={() => votar(i)}>
              <i><Check className="i" aria-hidden="true" /></i><span>{o.texto}</span>{o.votos !== null && <em>{e.total ? Math.round((o.votos / e.total) * 100) : 0} %</em>}
            </button>
          ))}
          <small>{e.miVoto === null ? 'Elige una opción para ver los resultados' : plural(e.total, 'respuesta')}</small>
        </div>
      )}
      <footer>
        <button type="button" className={cx('re', pub.meSirve && 'on')} aria-pressed={pub.meSirve} onClick={() => alternar('sirve', { meSirve: !pub.meSirve, sirve: pub.sirve + (pub.meSirve ? -1 : 1) })}><ThumbsUp className="i" aria-hidden="true" />Me sirve <b>{pub.sirve}</b></button>
        <button type="button" className="re" aria-expanded={respondiendo} onClick={() => setRespondiendo((v) => !v)}><MessageCircle className="i" aria-hidden="true" />Responder <b>{pub.respuestas}</b></button>
        <button type="button" className={cx('re', pub.guardado && 'on')} aria-pressed={pub.guardado} onClick={() => alternar('guardar', { guardado: !pub.guardado })}><Bookmark className="i" aria-hidden="true" />{pub.guardado ? 'Guardado' : 'Guardar'}</button>
      </footer>
      <Falla>{error}</Falla>
      {respondiendo && <Respuestas pub={pub} alContar={(respuestas) => poner({ respuestas })} alReportar={alReportar} />}
    </article>
  );
}

/* ── La página ────────────────────────────────────────────── */

const FILTROS = [['', 'Todo'], ...AREAS, ['guardados', 'Guardados']];

export default function Muro() {
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const una = /^\d+$/.test(params.get('p') || '') ? params.get('p') : null;
  const pedido = params.get('area') || '';
  const filtro = FILTROS.some(([c]) => c === pedido) ? pedido : '';
  const [muro, setMuro] = useState({ data: undefined, error: null });
  const [cargandoMas, setCargandoMas] = useState(false);
  const [quitar, setQuitar] = useState(null);
  const [reporte, setReporte] = useState(null);
  const semana = useAsync(({ signal }) => get('/perfil/semana', { signal }), []);
  const perfil = useAsync(({ signal }) => get('/perfil', { signal }), []);
  const salas = useAsync(({ signal }) => get('/salas', { signal }), []);
  const turno = useRef(0);

  const pedir = useCallback(async (antes) => {
    const mio = ++turno.current;
    const q = new URLSearchParams();
    if (filtro === 'guardados') q.set('filtro', 'guardados'); else if (filtro) q.set('area', filtro);
    if (antes) q.set('antes', antes);
    if (!antes) setMuro({ data: undefined, error: null });
    try {
      const r = una && !antes ? { items: [await get(`/muro/${una}`)], siguiente: null } : await get(`/muro?${q}`);
      if (mio !== turno.current) return;
      setMuro((m) => ({ data: antes ? { items: [...m.data.items, ...r.items], siguiente: r.siguiente } : r, error: null }));
    } catch (error) {
      if (mio !== turno.current) return;
      if (antes) toast.error(error.message); else setMuro({ data: undefined, error });
    }
    setCargandoMas(false);
  }, [filtro, una, toast]);
  useEffect(() => { pedir(); }, [pedir]);

  const conItems = (fn) => setMuro((m) => (m.data ? { ...m, data: { ...m.data, items: fn(m.data.items) } } : m));
  const cambiar = (p) => conItems((items) => items.map((x) => (x.id === p.id ? p : x)));
  const publicada = (nueva) => {
    if (una || (filtro && filtro !== nueva.area)) setParams({}); else conItems((items) => [nueva, ...items]);
  };
  const paraTi = (salas.data?.items || []).slice().sort((a, b) => b.soyMiembro - a.soyMiembro).slice(0, 3);

  return (
    <main className="bd">
      <section className="hi"><div><h1>Muro</h1><p>Colegas que entienden tu trabajo. Pregunta, comparte y responde.</p></div></section>
      <div className="c2">
        <div className="cl">
          {una ? <Link className="lk" to="/aula/muro">Ver todo el muro<ArrowRight className="i" aria-hidden="true" /></Link> : (
            <>
              <Publicar alPublicar={publicada} areaInicial={AREAS.some(([a]) => a === filtro) ? filtro : ''} />
              <Opciones etiqueta="Filtrar por área" items={FILTROS} valor={filtro} alCambiar={(a) => setParams(a ? { area: a } : {})} />
            </>
          )}
          <Carga estado={{ ...muro, reload: () => pedir() }} etiqueta="Cargando el muro" filas={4}>
            {({ items, siguiente }) => (
              <>
                {items.map((p) => <Publicacion key={p.id} pub={p} abierta={Boolean(una)} alCambiar={cambiar} alQuitar={setQuitar} alReportar={setReporte} />)}
                {!items.length && (filtro === 'guardados'
                  ? <Vacio icono={Bookmark} titulo="No has guardado publicaciones">Toca «Guardar» en una publicación para encontrarla aquí.</Vacio>
                  : <Vacio icono={MessageCircle} titulo="Aquí empieza la conversación">Todavía nadie ha publicado{filtro ? ' en esta área' : ''}. Haz la primera pregunta: casi siempre alguien más tiene la misma duda.</Vacio>)}
                {siguiente && <button type="button" className="btn o" disabled={cargandoMas} onClick={() => { setCargandoMas(true); pedir(siguiente); }}>{cargandoMas ? 'Cargando…' : 'Ver publicaciones anteriores'}</button>}
              </>
            )}
          </Carga>
        </div>
        <aside className="rl" aria-label="Para participar">
          {semana.data && (perfil.data || perfil.error) && <Repaso repaso={semana.data.repaso} carrera={perfil.data?.perfil.carreraObjetivo} />}
          <section className="cd rg2"><h2>Reglas claras</h2>
            <ul className="ck">{['Sin datos de pacientes', 'Sin ventas agresivas', 'Sin consejos que reemplacen al equipo de salud'].map((t) => <li key={t} className="ok"><ShieldCheck className="i" aria-hidden="true" />{t}</li>)}</ul>
          </section>
          {paraTi.length > 0 && (
            <section className="cd"><h2>Salas para ti</h2>
              <ul className="mm sl2">{paraTi.map((s) => <li key={s.id}><img src={s.imagen} width="640" height="360" loading="lazy" alt="" /><Link to={s.soyMiembro ? `/aula/salas/${s.id}` : '/aula/salas'}><b>{s.nombre}</b><span>{s.areaNombre}</span></Link></li>)}</ul>
              <Link className="lk" to="/aula/salas">Ver todas las salas<ArrowRight className="i" aria-hidden="true" /></Link>
            </section>
          )}
        </aside>
      </div>
      <ConfirmDialog
        open={Boolean(quitar)} onClose={() => setQuitar(null)} tone="danger" title="Borrar la publicación" confirmLabel="Borrar"
        description="También dejan de verse sus respuestas. No se puede deshacer."
        onConfirm={async () => { await del(`/muro/${quitar.id}`); conItems((items) => items.filter((x) => x.id !== quitar.id)); toast.success('Publicación borrada.'); }}
      />
      <Reportar ruta={reporte} alCerrar={() => setReporte(null)} />
    </main>
  );
}

/** Reportar algo que incumple las reglas: lo revisa el equipo de Edvanta. */
export function Reportar({ ruta, alCerrar }) {
  const toast = useToast();
  return (
    <ConfirmDialog
      open={Boolean(ruta)} onClose={alCerrar} title="Reportar" confirmLabel="Enviar el reporte" requireReason reasonLabel="¿Qué está mal?"
      description="Lo revisa una persona del equipo de Edvanta. Quien lo escribió no sabe que fuiste tú."
      onConfirm={async (motivo) => { await post(ruta, { motivo }); toast.success('Gracias. Lo vamos a revisar.'); }}
    />
  );
}
