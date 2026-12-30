/**
 * Mi aula: el inicio de quien estudia. En orden: seguir donde quedó, sus
 * cursos, las guías de lo que estudia, su ruta y el catálogo.
 *
 * Quien acaba de crear su cuenta todavía no tiene cursos: ve el catálogo
 * entero apenas entra, en filas por área que se deslizan (30-dic-2026). Es
 * el destino del botón «Estudiar gratis» del inicio.
 *
 * A una sola columna, a propósito: el ancho es para mostrar y vender los
 * cursos y las guías. Lo que acompañaba (metas, repaso, próxima sesión y
 * lo último del muro) quedó guardado en comunidad/, listo para reusar.
 *
 * Esta misma página sirve a las dos aulas (docs/aula/PROFESIONALES-E-INSTITUCIONES.md),
 * cada una en su dirección:
 *   · El profesional que estudia por su cuenta ve su ruta de carrera, sus
 *     cursos y el catálogo, con el camino a su certificado.
 *   · Quien llega por su institución ve primero la capacitación que ella
 *     le asignó, con el certificado incluido. El catálogo queda abajo,
 *     «por tu cuenta», y no se mezcla con lo que pagó la institución.
 */
import { useMemo, useState } from 'react';
import { Link, useNavigate } from '../navegacion';
import {
  ArrowLeft, ArrowRight, Award, BadgeCheck, Bookmark, BookOpen, Building2, Check, ClipboardList, FolderOpen, Lock, Play, Target,
} from 'lucide-react';
import { del, get, patch, post, put } from '../api';
import {
  Barra, Carga, carreraDe, cx, Falla, fechaCorta, Pestanas, useAccion, Vacio,
} from '../comunidad/piezas';
import { useAsync } from '../hooks';
import { fmtDate, fmtMinutes, plural } from '../labels';
import { filasDelAula } from '../../data/edvanta/filasDeCursos';
import { marcaDeEmpresa } from '../../data/marcasDeEmpresa';
import { datosDeAfiliado } from '../../lib/afiliado';
import { useFilaDeslizable } from '../../lib/useFilaDeslizable';
import { rutaEnAula } from '../rutas';
import { useAulaSession } from '../session';
import GuiasParaTi from '../comunidad/GuiasParaTi';
import PortadaDeCurso from '../components/PortadaDeCurso';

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
      <PortadaDeCurso curso={curso} diferida={false} />
      <div>
        {(curso.companyName || curso.category) && <span className="lb">{curso.companyName ? 'Capacitación empresarial' : curso.category}</span>}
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
      <PortadaDeCurso curso={curso} />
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
      <PortadaDeCurso curso={curso} />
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

/** Los cursos de un área, en una fila que se desliza. */
function FilaDelAula({ fila, tarjeta }) {
  const { pista, puede, medir, mover } = useFilaDeslizable(fila.cursos.length);
  return (
    <div className="fda">
      <div className="h0">
        <h2>{fila.titulo}</h2>
        <div className="fda-a">
          <button type="button" aria-label={`Ver cursos anteriores: ${fila.titulo}`} disabled={!puede.atras} onClick={() => mover(-1)}><ArrowLeft className="i" aria-hidden="true" /></button>
          <button type="button" aria-label={`Ver más cursos: ${fila.titulo}`} disabled={!puede.adelante} onClick={() => mover(1)}><ArrowRight className="i" aria-hidden="true" /></button>
        </div>
      </div>
      <div className="fda-p" ref={pista} onScroll={medir}>{fila.cursos.map(tarjeta)}</div>
    </div>
  );
}

/** La capacitación que asignó la institución: cuánto lleva y qué sigue. */
function MiCapacitacion({ empresa, cursos }) {
  const hechos = cursos.filter((c) => c.status === 'completado').length;
  const pendientes = cursos.filter((c) => c.status !== 'completado');
  const proxima = pendientes.map((c) => c.dueAt).filter(Boolean).sort()[0] || null;
  const titulo = 'Capacitación empresarial';
  if (!cursos.length) {
    return (
      <Vacio icono={Building2} titulo={titulo}>
        Cuando {empresa || 'tu institución'} te asigne un curso, aparece aquí con su certificado incluido.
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

const VISTAS = [['curso', 'En curso'], ['guardados', 'Guardados'], ['terminados', 'Terminados']];

export default function MiAula() {
  const { user } = useAulaSession();
  const navigate = useNavigate();
  const cursos = useAsync(({ signal }) => get('/me/courses', { signal }), []);
  // Quien pertenece a una institución: su nombre para hablarle como equipo.
  const esEquipo = Boolean(user.companyId);
  const inst = useAsync(({ signal }) => (esEquipo ? get('/me/institucion', { signal }) : Promise.resolve(null)), [esEquipo]);
  const razonSocial = inst.data?.institucion?.nombre || user.companyName || null;
  const marca = esEquipo ? marcaDeEmpresa(razonSocial) : null;
  const empresa = marca?.nombre || razonSocial;
  const catalogo = useAsync(({ signal }) => get('/me/catalog', { signal }), []);
  const semana = useAsync(({ signal }) => get('/perfil/semana', { signal }), []);
  const perfil = useAsync(({ signal }) => get('/perfil', { signal }), []);
  const [vista, setVista] = useState('curso');
  const [abriendo, setAbriendo] = useState(null);
  const { error, setError } = useAccion();

  const todosMios = cursos.data || [];
  // Al equipo de una institución, su capacitación va aparte de lo suyo.
  const deLaInstitucion = esEquipo ? todosMios.filter((c) => c.institucional) : [];
  const mios = esEquipo ? todosMios.filter((c) => !c.institucional) : todosMios;
  const nuevos = catalogo.data || [];
  const filas = useMemo(() => filasDelAula(catalogo.data || []), [catalogo.data]);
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

  // Recién llegado por su cuenta: el catálogo va de primero.
  const estrena = !esEquipo && Boolean(cursos.data) && !mios.length;
  const elCatalogo = nuevos.length > 0 && (
    <section className="cat-aula" id="cursos">
      <div className="h0"><h2>{esEquipo ? 'Cursos de Edvanta por tu cuenta' : mios.length ? 'Más cursos para ti' : 'Elige tu primer curso'}</h2><Link className="lk" to="/cursos">Ver el catálogo completo<ArrowRight className="i" aria-hidden="true" /></Link></div>
      {esEquipo && <p className="cap-n">Son aparte de tu capacitación: te inscribes gratis y, si quieres su certificado, lo pagas tú.</p>}
      {filas.map((f) => <FilaDelAula key={f.id} fila={f} tarjeta={tarjetaNueva} />)}
    </section>
  );

  const saludo = esEquipo
    ? `Aquí está la capacitación que ${empresa || 'tu institución'} preparó para ti. Sigue las clases en orden y, si algo te frena, escríbenos.`
    : mios.length
      ? 'Qué bueno verte de nuevo. Sigue donde ibas y, si algo te frena, escríbeme.'
      : 'Te doy la bienvenida a Edvanta. Elige tu primer curso y, si no sabes por cuál empezar, escríbeme y te oriento.';

  return (
    <main className="bd mi-aula">
      <section className="hi"><div>{marca && <img className="hi-m" src={marca.logo} width={marca.ancho} height={marca.alto} alt={marca.nombre} />}<h1>Hola, <em>{user.firstName}</em></h1><p>{saludo}</p></div></section>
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
          {estrena && elCatalogo}
          {cursos.data && <GuiasParaTi cursos={mios} carrera={carrera} />}
          {/* La ruta de carrera es del profesional: al equipo lo guía el plan de su institución. */}
          {!esEquipo && perfil.data && cursos.data && (
            <MiRuta
              carrera={carrera} cursos={mios} certificados={perfil.data.certificados.length}
              practicas={(semana.data?.repaso.vistas.length || 0) + perfil.data.constancias.length}
            />
          )}
          {!estrena && elCatalogo}
      </div>
    </main>
  );
}
