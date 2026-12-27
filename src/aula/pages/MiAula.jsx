/**
 * Mi aula: el inicio de quien estudia. En orden: seguir donde quedó, sus
 * cursos, su ruta; y al lado la semana, el repaso, la próxima sesión de
 * estudio y lo último del muro.
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight, Award, Bookmark, BookOpen, Check, ClipboardList, Lock, Play, Target,
} from 'lucide-react';
import { fileUrl, get, post, put } from '../api';
import {
  Avatar, Barra, Carga, carreraDe, cx, diaCorto, Falla, fechaCorta, hora, Pestanas, useAccion, Vacio,
} from '../comunidad/piezas';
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

const RUTA = [
  ['Competencias', Target], ['Formación', BookOpen], ['Práctica', ClipboardList], ['Evidencia', Award],
];

function MiRuta({ carrera, cursos, practicas, certificados }) {
  const c = carreraDe(carrera);
  // «Práctica» se marcaba solo con el repaso de un minuto. Como esa tarjeta
  // ya no está en el aula, la señal que el estudiante sí puede conseguir es
  // la constancia de un proyecto; un repaso anterior también cuenta.
  const hechos = [Boolean(c), cursos.some((x) => x.status === 'completado'), practicas > 0, certificados > 0];
  const textos = [
    c ? 'Definidas' : 'Elige tu carrera',
    hechos[1] ? 'Curso terminado' : cursos.length ? 'En curso' : 'Empieza un curso',
    hechos[2] ? 'Proyecto con constancia' : 'Entrega un proyecto',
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
  const catalogo = useAsync(({ signal }) => get('/me/catalog', { signal }), []);
  const semana = useAsync(({ signal }) => get('/perfil/semana', { signal }), []);
  const perfil = useAsync(({ signal }) => get('/perfil', { signal }), []);
  const [vista, setVista] = useState('curso');
  const [todos, setTodos] = useState(false);
  const [abriendo, setAbriendo] = useState(null);
  const { error, setError } = useAccion();

  const mios = cursos.data || [];
  const nuevos = catalogo.data || [];
  const guardados = semana.data?.guardados || [];
  const actual = cursoActual(mios);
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

  const saludo = mios.length
    ? 'Qué bueno verte de nuevo. Sigue donde ibas y, si algo te frena, escríbeme.'
    : 'Te doy la bienvenida a Edvanta. Elige tu primer curso y, si no sabes por cuál empezar, escríbeme y te oriento.';

  return (
    <main className="bd mi-aula">
      <section className="hi"><div><h1>Hola, <em>{user.firstName}</em></h1><p>{saludo}</p></div></section>
      <div className="c2">
        <div className="cl">
          <Falla>{error}</Falla>
          <Carga estado={cursos} etiqueta="Cargando tus cursos">
            {() => (
              <>
                {actual && <Continuar curso={actual} />}
                {mios.length > 0 && (
                  <section>
                    <div className="h0"><h2>Mis cursos</h2><Pestanas etiqueta="Estado de mis cursos" items={VISTAS} activa={vista} alCambiar={setVista} /></div>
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
          {perfil.data && cursos.data && (
            <MiRuta
              carrera={carrera} cursos={mios} certificados={perfil.data.certificados.length}
              practicas={(semana.data?.repaso.vistas.length || 0) + perfil.data.constancias.length}
            />
          )}
          {nuevos.length > 0 && (
            <section>
              <div className="h0"><h2>{mios.length ? 'Más cursos para ti' : 'Cursos para empezar'}</h2><Link className="lk" to="/cursos">Ver el catálogo completo<ArrowRight className="i" aria-hidden="true" /></Link></div>
              <div className="g3">{(todos ? nuevos : nuevos.slice(0, 6)).map(tarjetaNueva)}</div>
              {nuevos.length > 6 && !todos && <button type="button" className="btn o mas" onClick={() => setTodos(true)}>Ver los {nuevos.length} cursos</button>}
            </section>
          )}
        </div>
        <aside className="rl" aria-label="Tus salas y tu comunidad">
          <Carga estado={semana} etiqueta="Cargando tus salas">
            {(s) => <ProximaSesion sesion={s.proximaSesion} />}
          </Carga>
          <EnElMuro />
        </aside>
      </div>
    </main>
  );
}
