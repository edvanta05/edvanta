/**
 * Mi aula: el inicio de quien estudia. En orden: seguir donde quedó, sus
 * cursos, su ruta; y al lado la semana, el repaso, la próxima sesión de
 * estudio y lo último del muro.
 *
 * Son dos aulas en una (docs/aula/PROFESIONALES-E-INSTITUCIONES.md):
 *   · El profesional que estudia por su cuenta ve su ruta de carrera, sus
 *     cursos y el catálogo, con el camino a su certificado.
 *   · Quien llega por su institución ve primero la capacitación que ella
 *     le asignó, con el certificado incluido. El catálogo queda abajo,
 *     «por tu cuenta», y no se mezcla con lo que pagó la institución.
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight, Award, BadgeCheck, Bookmark, BookOpen, Building2, Check, ClipboardList, FolderOpen, Lock, Play, Plus, Target, X,
} from 'lucide-react';
import { del, fileUrl, get, patch, post, put } from '../api';
import {
  Anillo, Avatar, Barra, Carga, carreraDe, cx, diaCorto, Falla, fechaCorta, hora, Pestanas, useAccion, Vacio,
} from '../comunidad/piezas';
import Repaso from '../comunidad/Repaso';
import { useAsync } from '../hooks';
import { fmtDate, fmtMinutes, plural } from '../labels';
import { datosDeAfiliado } from '../../lib/afiliado';
import { rutaEnAula } from '../rutas';
import { useAulaSession } from '../session';

const PORTADA = '/img/fotos/profesionales-estudiando-con-laptop-800.webp';
const portadaDe = (c) => (c.coverFileId ? fileUrl(c.coverFileId) : c.coverUrl) || PORTADA;
const aLaPortada = (e) => { if (!e.currentTarget.src.endsWith(PORTADA)) e.currentTarget.src = PORTADA; };
const clases = (c) => (c.lessons.required ? `${c.lessons.done} de ${plural(c.lessons.required, 'clase')}` : `${Math.round(c.progressPct || 0)} % de avance`);

/** El curso que sigue: el último que abrió y todavía puede abrir. */
export function cursoActual(cursos) {
  const abiertos = cursos.filter((c) => c.open && c.status !== 'completado');
  return abiertos.sort((a, b) => new Date(b.lastAccessAt || 0) - new Date(a.lastAccessAt || 0))[0] || null;
}

function Continuar({ curso }) {
  // La clase donde va la calcula el servidor (la última abierta o la siguiente).
  const detalle = useAsync(({ signal }) => get(`/me/courses/${curso.courseId}`, { signal }), [curso.courseId]);
  const lista = (detalle.data?.snapshot?.modules || []).flatMap((m) => m.lessons || []);
  const n = lista.findIndex((l) => l.id === detalle.data?.resumeLessonId);
  const empezo = curso.lessons.done > 0 || curso.lastAccessAt;
  return (
    <Link className="cn" to={rutaEnAula(curso)}>
      <img src={portadaDe(curso)} onError={aLaPortada} width="640" height="360" alt="" />
      <div>
        {(curso.companyName || curso.category) && <span className="lb">{curso.companyName || curso.category}</span>}
        <h2>{curso.title}</h2>
        <p>{n >= 0 ? `${empezo ? 'Sigue en' : 'Empieza por'} la clase ${n + 1}: ${lista[n].title}` : 'Entra y sigue donde quedaste.'}</p>
        <Barra valor={curso.progressPct} etiqueta={`Avance en ${curso.title}`} />
        <small>{clases(curso)}</small>
        <span className="btn w"><Play className="i" aria-hidden="true" />{empezo ? 'Continuar la clase' : 'Empezar el curso'}</span>
      </div>
    </Link>
  );
}

function MiCurso({ curso }) {
  const cuerpo = (
    <>
      <img src={portadaDe(curso)} onError={aLaPortada} width="640" height="360" loading="lazy" alt="" />
      <div>
        {curso.institucional && <span className="lb"><BadgeCheck className="i" aria-hidden="true" />Certificado incluido</span>}
        <h3>{curso.title}</h3>
        <span className="pr"><Barra valor={curso.progressPct} etiqueta={`Avance en ${curso.title}`} />
          <small>{clases(curso)}{curso.dueAt && curso.status !== 'completado' ? ` · hasta el ${fmtDate(curso.dueAt)}` : ''}</small>
        </span>
        {curso.open
          ? <span className="lk">{curso.status === 'completado' ? 'Repasar' : curso.lessons.done ? 'Continuar' : 'Empezar'}<ArrowRight className="i" aria-hidden="true" /></span>
          : <span className="cerrado"><Lock className="i" aria-hidden="true" />{curso.closedMessage}</span>}
      </div>
    </>
  );
  return curso.open ? <Link className="cd tl" to={rutaEnAula(curso)}>{cuerpo}</Link> : <article className="cd tl">{cuerpo}</article>;
}

function CursoNuevo({ curso, guardado, alGuardar, alEmpezar, ocupado }) {
  return (
    <article className="cd tl">
      <img src={portadaDe(curso)} onError={aLaPortada} width="640" height="360" loading="lazy" alt="" />
      <div>
        {curso.category && <span className="lb">{curso.category}</span>}
        <h3>{curso.title}</h3>
        <small className="pjg">{[plural(curso.lessons, 'clase'), curso.durationMinutes ? fmtMinutes(curso.durationMinutes) : ''].filter(Boolean).join(' · ')}</small>
        <div className="rf">
          <button type="button" className="btn o" disabled={ocupado} onClick={() => alEmpezar(curso)}>{ocupado ? 'Abriendo…' : 'Empezar'}</button>
          <button type="button" className={cx('bk', guardado && 'on')} aria-pressed={guardado} aria-label={`${guardado ? 'Quitar de guardados' : 'Guardar'}: ${curso.title}`} onClick={() => alGuardar(curso, !guardado)}>
            <Bookmark className="i" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

/** La capacitación que asignó la institución: cuánto lleva y qué sigue. */
function MiCapacitacion({ empresa, cursos }) {
  const hechos = cursos.filter((c) => c.status === 'completado').length;
  const pendientes = cursos.filter((c) => c.status !== 'completado');
  const proxima = pendientes.map((c) => c.dueAt).filter(Boolean).sort()[0] || null;
  const titulo = empresa ? `Tu capacitación en ${empresa}` : 'Tu capacitación';
  if (!cursos.length) {
    return (
      <Vacio icono={Building2} titulo={titulo}>
        Cuando tu institución te asigne un curso, aparece aquí con su certificado incluido.
      </Vacio>
    );
  }
  return (
    <section className="cap">
      <div className="h0"><h2>{titulo}</h2><Link className="lk" to="/aula/materiales"><FolderOpen className="i" aria-hidden="true" />Material de campo</Link></div>
      <ul className="cap-r" aria-label="Resumen de tu capacitación">
        <li><b>{hechos} de {cursos.length}</b><span>{cursos.length === 1 ? 'Curso completado' : 'Cursos completados'}</span></li>
        <li><b>{proxima ? fmtDate(proxima) : 'A tu ritmo'}</b><span>{proxima ? 'Próxima fecha límite' : 'Sin fecha límite'}</span></li>
        <li><b><BadgeCheck className="i" aria-hidden="true" />Incluido</b><span>Certificado de cada curso</span></li>
      </ul>
      <div className="g3">{cursos.map((c) => <MiCurso key={c.enrollmentId} curso={c} />)}</div>
    </section>
  );
}

const RUTA = [
  ['Competencias', Target], ['Formación', BookOpen], ['Práctica', ClipboardList], ['Evidencia', Award],
];

function MiRuta({ carrera, cursos, respondidas, certificados }) {
  const c = carreraDe(carrera);
  const hechos = [Boolean(c), cursos.some((x) => x.status === 'completado'), respondidas > 0, certificados > 0];
  const textos = [
    c ? 'Definidas' : 'Elige tu carrera',
    hechos[1] ? 'Curso terminado' : cursos.length ? 'En curso' : 'Empieza un curso',
    'Exámenes y casos',
    hechos[3] ? 'Certificado y perfil' : 'Tu primer certificado',
  ];
  const actual = hechos.indexOf(false);
  return (
    <section className="cd rt">
      <div className="h0"><h2>Mi ruta activa</h2><Link className="lk" to="/aula/perfil">{c ? 'Cambiar de ruta' : 'Elegir mi ruta'}<ArrowRight className="i" aria-hidden="true" /></Link></div>
      <p>{c ? <>Carrera objetivo: <Link className="enlace" to={c[2]}>{c[1].toLowerCase()}</Link></> : 'Elige una carrera objetivo y ordenamos los pasos.'}</p>
      <ol>
        {RUTA.map(([titulo, Icono], i) => {
          const Cual = hechos[i] ? Check : Icono;
          return <li key={titulo} className={cx(hechos[i] ? 'ok' : i === actual && 'ac')}><Cual className="i" aria-hidden="true" /><b>{titulo}</b><span>{textos[i]}</span></li>;
        })}
      </ol>
    </section>
  );
}

function MiSemana({ semana, alCambiar }) {
  const [texto, setTexto] = useState('');
  const [abierto, setAbierto] = useState(false);
  const { ocupado, error, correr } = useAccion();
  const cambiar = (fn) => correr(async () => { alCambiar(await fn()); });
  const agregar = (e) => {
    e.preventDefault();
    if (!texto.trim()) return;
    cambiar(async () => { const s = await post('/perfil/metas', { texto: texto.trim() }); setTexto(''); setAbierto(false); return s; });
  };
  return (
    <section className="cd">
      <div className="rg">
        <Anillo hechas={semana.hechas} total={semana.total} />
        <div><h2>Mi semana</h2><p>{semana.hechas} de {semana.total} metas cumplidas</p></div>
      </div>
      <ul className="tk">
        {semana.items.map((m) => (
          <li key={m.id}>
            {m.automatica ? (
              // Las de Edvanta se cumplen solas al hacer la actividad.
              m.enlace && !m.hecha
                ? (m.enlace.startsWith('#')
                  ? <a className="meta" href={m.enlace}><i /><span>{m.texto}</span></a>
                  : <Link className="meta" to={m.enlace}><i /><span>{m.texto}</span></Link>)
                : <span className={cx('meta', m.hecha && 'on')}><i>{m.hecha && <Check className="i" aria-hidden="true" />}</i><span>{m.texto}</span>{m.hecha && <span className="sr-only"> (cumplida)</span>}</span>
            ) : (
              <>
                <button type="button" role="checkbox" aria-checked={m.hecha} className={m.hecha ? 'on' : undefined} disabled={ocupado} onClick={() => cambiar(() => patch(`/perfil/metas/${m.id}`, { hecha: !m.hecha }))}>
                  <i><Check className="i" aria-hidden="true" /></i><span>{m.texto}</span>
                </button>
                <button type="button" className="quitar" aria-label={`Quitar la meta: ${m.texto}`} disabled={ocupado} onClick={() => cambiar(() => del(`/perfil/metas/${m.id}`))}><X className="i" aria-hidden="true" /></button>
              </>
            )}
          </li>
        ))}
      </ul>
      {semana.puedeAgregar && (abierto ? (
        <form className="fld corto" onSubmit={agregar}>
          <input autoFocus aria-label="Nueva meta de esta semana" placeholder="Por ejemplo, leer un artículo" maxLength={120} value={texto} onChange={(e) => setTexto(e.target.value)} />
          <button className="go" type="submit" aria-label="Agregar meta" disabled={ocupado}><Plus className="i" aria-hidden="true" /></button>
        </form>
      ) : <button type="button" className="lkb" onClick={() => setAbierto(true)}><Plus className="i" aria-hidden="true" />Agregar una meta</button>)}
      <Falla>{error}</Falla>
    </section>
  );
}

function EnElMuro() {
  const muro = useAsync(({ signal }) => get('/muro', { signal }), []);
  return (
    <section className="cd">
      <h2>En el muro</h2>
      <Carga estado={muro} etiqueta="Cargando el muro" filas={2}>
        {({ items }) => (items.length ? (
          <ul className="mm">
            {items.slice(0, 2).map((p) => (
              <li key={p.id}><Avatar iniciales={p.autor.iniciales} foto={p.autor.foto} tam={44} />
                <Link to={`/aula/muro?p=${p.id}`}><b>{p.autor.nombre}</b><span className="dos">{p.cuerpo}</span></Link>
              </li>
            ))}
          </ul>
        ) : <p>Todavía no hay publicaciones. Haz la primera pregunta a tus colegas.</p>)}
      </Carga>
      <Link className="lk" to="/aula/muro">Abrir el muro<ArrowRight className="i" aria-hidden="true" /></Link>
    </section>
  );
}

function ProximaSesion({ sesion }) {
  if (!sesion) {
    return (
      <section className="cd">
        <h2>Estudia en compañía</h2>
        <p>Entra a una sala: cada una tiene su chat, sus archivos y sus sesiones de estudio.</p>
        <Link className="lk" to="/aula/salas">Ver las salas<ArrowRight className="i" aria-hidden="true" /></Link>
      </section>
    );
  }
  const falta = new Date(sesion.iniciaEl) - Date.now();
  return (
    <section className="cd nx">
      <span className="fe"><b>{falta < 6 * 86_400_000 ? diaCorto(sesion.iniciaEl) : fechaCorta(sesion.iniciaEl)}</b>{hora(sesion.iniciaEl)}</span>
      <div><small>Próxima sesión de estudio · {sesion.sala}</small><h3>{sesion.titulo}</h3><Link className="lk" to={`/aula/salas/${sesion.salaId}`}>Ir a la sala<ArrowRight className="i" aria-hidden="true" /></Link></div>
    </section>
  );
}

const VISTAS = [['curso', 'En curso'], ['guardados', 'Guardados'], ['terminados', 'Terminados']];

export default function MiAula() {
  const { user } = useAulaSession();
  const navigate = useNavigate();
  const cursos = useAsync(({ signal }) => get('/me/courses', { signal }), []);
  // Quien pertenece a una institución: su nombre para hablarle como equipo.
  const esEquipo = Boolean(user.companyId);
  const inst = useAsync(({ signal }) => (esEquipo ? get('/me/institucion', { signal }) : Promise.resolve(null)), [esEquipo]);
  const empresa = inst.data?.institucion?.nombre || null;
  const catalogo = useAsync(({ signal }) => get('/me/catalog', { signal }), []);
  const semana = useAsync(({ signal }) => get('/perfil/semana', { signal }), []);
  const perfil = useAsync(({ signal }) => get('/perfil', { signal }), []);
  const [vista, setVista] = useState('curso');
  const [todos, setTodos] = useState(false);
  const [abriendo, setAbriendo] = useState(null);
  const { error, setError } = useAccion();

  const todosMios = cursos.data || [];
  // Al equipo de una institución, su capacitación va aparte de lo suyo.
  const deLaInstitucion = esEquipo ? todosMios.filter((c) => c.institucional) : [];
  const mios = esEquipo ? todosMios.filter((c) => !c.institucional) : todosMios;
  const nuevos = catalogo.data || [];
  const guardados = semana.data?.guardados || [];
  const actual = cursoActual(deLaInstitucion) || cursoActual(mios);
  const enCurso = mios.filter((c) => c.status !== 'completado');
  const terminados = mios.filter((c) => c.status === 'completado');
  const carrera = perfil.data?.perfil.carreraObjetivo || null;

  const empezar = async (c) => {
    setAbriendo(c.courseId); setError('');
    try {
      const r = await post(`/me/catalog/${c.courseId}/enroll`, datosDeAfiliado());
      navigate(rutaEnAula({ slug: r?.slug, courseId: c.courseId }));
    } catch (e) {
      setError(e.message || 'No fue posible inscribirte.');
      catalogo.reload(); setAbriendo(null);
    }
  };
  const guardar = async (c, guardado) => {
    const poner = (si) => semana.setData((s) => s && ({ ...s, guardados: si ? [c.courseId, ...s.guardados] : s.guardados.filter((x) => x !== c.courseId) }));
    poner(guardado); setError('');
    try { await put(`/perfil/guardados/${c.courseId}`, { guardado }); } catch (e) { poner(!guardado); setError(e.message); }
  };
  const tarjetaNueva = (c) => <CursoNuevo key={c.courseId} curso={c} guardado={guardados.includes(c.courseId)} alGuardar={guardar} alEmpezar={empezar} ocupado={abriendo === c.courseId} />;
  const deGuardados = guardados.map((id) => mios.find((c) => c.courseId === id) || nuevos.find((c) => c.courseId === id)).filter(Boolean);

  const saludo = esEquipo
    ? `Aquí está la capacitación que ${empresa || 'tu institución'} preparó para ti. Sigue las clases en orden y, si algo te frena, escríbenos.`
    : mios.length
      ? 'Qué bueno verte de nuevo. Sigue donde ibas y, si algo te frena, escríbeme.'
      : 'Te doy la bienvenida a Edvanta. Elige tu primer curso y, si no sabes por cuál empezar, escríbeme y te oriento.';

  return (
    <main className="bd">
      <section className="hi"><div><h1>Hola, <em>{user.firstName}</em></h1><p>{saludo}</p></div></section>
      <div className="c2">
        <div className="cl">
          <Falla>{error}</Falla>
          <Carga estado={cursos} etiqueta="Cargando tus cursos">
            {() => (
              <>
                {actual && <Continuar curso={actual} />}
                {esEquipo && <MiCapacitacion empresa={empresa} cursos={deLaInstitucion} />}
                {mios.length > 0 && (
                  <section>
                    <div className="h0"><h2>{esEquipo ? 'Mis cursos por mi cuenta' : 'Mis cursos'}</h2><Pestanas etiqueta="Estado de mis cursos" items={VISTAS} activa={vista} alCambiar={setVista} /></div>
                    {vista === 'curso' && (enCurso.length
                      ? <div className="g3">{enCurso.map((c) => <MiCurso key={c.enrollmentId} curso={c} />)}</div>
                      : <Vacio icono={BookOpen} titulo="Terminaste todo lo que empezaste">Elige abajo tu próximo curso.</Vacio>)}
                    {vista === 'guardados' && (deGuardados.length
                      ? <div className="g3">{deGuardados.map((c) => (c.enrollmentId ? <MiCurso key={c.courseId} curso={c} /> : tarjetaNueva(c)))}</div>
                      : <Vacio icono={Bookmark} titulo="No has guardado cursos">Toca el marcador de un curso para dejarlo aquí y empezarlo después.</Vacio>)}
                    {vista === 'terminados' && (terminados.length
                      ? <div className="g3">{terminados.map((c) => <MiCurso key={c.enrollmentId} curso={c} />)}</div>
                      : <Vacio icono={Award} titulo="Aún no terminas un curso">Cuando completes uno queda aquí, con su certificado.</Vacio>)}
                  </section>
                )}
              </>
            )}
          </Carga>
          {/* La ruta de carrera es del profesional: al equipo lo guía el plan de su institución. */}
          {!esEquipo && perfil.data && cursos.data && (
            <MiRuta carrera={carrera} cursos={mios} respondidas={semana.data?.repaso.vistas.length || 0} certificados={perfil.data.certificados.length} />
          )}
          {nuevos.length > 0 && (
            <section>
              <div className="h0"><h2>{esEquipo ? 'Cursos de Edvanta por tu cuenta' : mios.length ? 'Más cursos para ti' : 'Cursos para empezar'}</h2><Link className="lk" to="/cursos">Ver el catálogo completo<ArrowRight className="i" aria-hidden="true" /></Link></div>
              {esEquipo && <p className="cap-n">Son aparte de tu capacitación: te inscribes gratis y, si quieres su certificado, lo pagas tú.</p>}
              <div className="g3">{(todos ? nuevos : nuevos.slice(0, 6)).map(tarjetaNueva)}</div>
              {nuevos.length > 6 && !todos && <button type="button" className="btn o mas" onClick={() => setTodos(true)}>Ver los {nuevos.length} cursos</button>}
            </section>
          )}
        </div>
        <aside className="rl" aria-label="Tu semana y tu comunidad">
          <Carga estado={semana} etiqueta="Cargando tu semana">
            {(s) => (
              <>
                <MiSemana semana={s.semana} alCambiar={(n) => semana.setData((x) => ({ ...x, semana: n }))} />
                {(perfil.data || perfil.error) && <Repaso repaso={s.repaso} carrera={carrera} />}
                <ProximaSesion sesion={s.proximaSesion} />
              </>
            )}
          </Carga>
          <EnElMuro />
        </aside>
      </div>
    </main>
  );
}
