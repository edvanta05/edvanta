/**
 * El perfil de quien estudia y, aparte, lo que ve un colega. Se arma como
 * el de una red profesional: portada y foto, presentación, «Acerca de»,
 * actividad, experiencia, educación, licencias, aptitudes e idiomas; al
 * lado, la visibilidad, el nivel del perfil y a quién más seguir.
 */
import { useEffect, useRef, useState } from 'react';
import { Link } from '../navegacion';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, BarChart3, Briefcase, ChevronDown, Eye, EyeOff, FileText, Lock, MessageCircle, Newspaper, Plus, ShieldCheck, Stethoscope,
  Target, UserCheck, UserPlus, UserRound, Users,
} from 'lucide-react';
import { del, fileUrl, get, patch, post, put } from '../api';
import {
  Avatar, Barra, Carga, CARRERAS, carreraDe, cx, Falla, inicialesDe, Interruptor, Opciones, Puntos, useAccion, Vacio,
} from '../comunidad/piezas';
import { useAsync } from '../hooks';
import { plural } from '../labels';
import { rutaEnAula } from '../rutas';
import { useAulaSession } from '../session';
import { ConfirmDialog } from '../ui/Dialog';
import { useToast } from '../ui/Toast';
import Publicacion from '../comunidad/Publicacion';
import { Reportar } from './Muro';
import { nivelDelPerfil, pasosDelPerfil } from '../perfil/datos';
import {
  EditarAcerca, EditarAptitudes, EditarEducacion, EditarExperiencia, EditarIdiomas, EditarIntro,
} from '../perfil/Editores';
import { useFotos } from '../perfil/Fotos';
import { tienePortada } from '../perfil/portadaDelPerfil';
import { esPortadaDeLaRed } from '../../data/edvanta/portadasDeLaRed';
import {
  AcercaDe, Actividad, Aptitudes, Cabecera, Educacion, Experiencia, Idiomas, Licencias, Tarjeta,
} from '../perfil/Secciones';
import '../aula-red.css';
import '../aula-perfil.css';

const TIPO_CONSTANCIA = { autoria: 'Constancia de autoría', revision: 'Constancia de revisión', participacion: 'Constancia de participación' };
const PORTADA_CURSO = '/img/fotos/profesionales-estudiando-con-laptop-800.webp';

/* ── Lo que solo ve la persona dueña ──────────────────────── */

/** «Análisis», como en una red profesional: las cifras de la semana, solo para ti. */
function MisEstadisticas() {
  const datos = useAsync(({ signal }) => get('/red/estadisticas/resumen', { signal }), []);
  if (!datos.data) return null;
  const d = datos.data;
  const filas = [
    {
      to: '/aula/muro/estadisticas?ver=visitas&dias=7', Icono: Users, cifra: plural(d.visitasPerfil, 'visualización del perfil', 'visualizaciones del perfil'),
      texto: d.perfilVisible ? 'Descubre quién llega a tu perfil y desde dónde.' : 'Tu trayectoria está oculta: hazla visible para que tus colegas vean tu foto y tu experiencia.',
    },
    { to: '/aula/muro/estadisticas?dias=7', Icono: BarChart3, cifra: plural(d.impresiones, 'impresión de publicaciones', 'impresiones de publicaciones'), texto: 'Mira cómo rinden tus publicaciones.' },
    {
      to: '/aula/muro/estadisticas?ver=seguidores&dias=7', Icono: UserPlus, cifra: plural(d.seguidores, 'seguidor', 'seguidores'),
      texto: d.seguidoresNuevos ? `${plural(d.seguidoresNuevos, 'nuevo', 'nuevos')} esta semana.` : 'Quién ve primero lo que publicas.',
    },
  ];
  return (
    <Tarjeta
      id="analisis" titulo="Análisis" className="pf-an"
      sub={<><Eye className="i" aria-hidden="true" />Solo para ti · últimos 7 días</>}
      pie={<Link className="pf-todo" to="/aula/muro/estadisticas">Mostrar todos los análisis<ArrowRight className="i" aria-hidden="true" /></Link>}
    >
      <ul className="pf-an-l">
        {filas.map(({ to, Icono, cifra, texto }) => (
          <li key={to}><Link to={to}><Icono className="i" aria-hidden="true" /><span><b>{cifra}</b><small>{texto}</small></span></Link></li>
        ))}
      </ul>
    </Tarjeta>
  );
}

/** Lo de los cursos (carrera objetivo, avance y competencias): privado, abajo del perfil. */
function TuAvance({ datos, cursos, alGuardar, alCambiarConstancia }) {
  const carrera = carreraDe(datos.perfil.carreraObjetivo);
  const { ocupado, error, correr } = useAccion();
  const constancia = useAccion();
  return (
    <Tarjeta id="avance" titulo="Tu avance en Edvanta" sub={<><Lock className="i" aria-hidden="true" />Solo para ti</>} className="pf-priv">
      <div className="pf-bloque">
        <h3>Carrera objetivo</h3>
        <Opciones etiqueta="Carrera objetivo" items={CARRERAS.map(([c, n]) => [c, n])} valor={datos.perfil.carreraObjetivo} disabled={ocupado} alCambiar={(c) => correr(() => alGuardar({ carreraObjetivo: c }))} />
        <Falla>{error}</Falla>
        {carrera && <Link className="lk" to={carrera[2]}>Ver la ruta de {carrera[1]}<ArrowRight className="i" aria-hidden="true" /></Link>}
      </div>
      <div className="pf-bloque">
        <h3>Mis cursos</h3>
        <Carga estado={cursos} etiqueta="Cargando tus cursos" filas={1}>
          {(lista) => (lista.length ? (
            <ul className="lc">
              {lista.map((c) => (
                <li key={c.enrollmentId}>
                  <img src={(c.coverFileId ? fileUrl(c.coverFileId) : c.coverUrl) || PORTADA_CURSO} onError={(e) => { if (!e.currentTarget.src.endsWith(PORTADA_CURSO)) e.currentTarget.src = PORTADA_CURSO; }} width="640" height="360" loading="lazy" alt="" />
                  <div>{c.open ? <Link to={rutaEnAula(c)}><b>{c.title}</b></Link> : <b>{c.title}</b>}<Barra valor={c.progressPct} etiqueta={`Avance en ${c.title}`} /><small>{c.lessons.required ? `${c.lessons.done} de ${plural(c.lessons.required, 'clase')}` : `${Math.round(c.progressPct || 0)} % de avance`}</small></div>
                </li>
              ))}
            </ul>
          ) : <p className="pf-vacio">Todavía no tienes cursos. <Link className="pf-enl" to="/aula">Elegir un curso</Link></p>)}
        </Carga>
      </div>
      <div className="pf-bloque">
        <h3>Competencias que estoy construyendo</h3>
        {datos.competencias.length ? (
          <ul className="cmp">
            {datos.competencias.map((c, i) => {
              const Icono = [Stethoscope, ShieldCheck, FileText][i % 3];
              return (
                <li key={c.courseId}><Icono className="i ic" aria-hidden="true" /><b>{c.nombre}</b><span>Desde {c.desde}</span>
                  <Puntos mini hechos={c.nivel} texto={`Nivel ${c.nivel} de 6`} /><span>{c.evidencias.join(' · ')}</span>
                </li>
              );
            })}
          </ul>
        ) : <p className="pf-vacio">Aparecen cuando terminas tu primera clase: salen de lo que haces en los cursos, no de lo que escribes aquí.</p>}
      </div>
      {datos.constancias.length > 0 && (
        <div className="pf-bloque">
          <h3>Constancias de proyectos</h3>
          <ul className="pjq">
            {datos.constancias.map((c) => (
              <li key={c.codigo}><div><b>{TIPO_CONSTANCIA[c.tipo] || 'Constancia'}: {c.proyecto}</b><a href={`/certificados/${c.codigo}`}>{c.codigo}</a></div>
                <button type="button" className={cx('ch', c.enPerfil && 'on')} aria-pressed={c.enPerfil} disabled={constancia.ocupado} onClick={() => constancia.correr(async () => { await patch(`/perfil/constancias/${c.codigo}`, { enPerfil: !c.enPerfil }); alCambiarConstancia({ ...c, enPerfil: !c.enPerfil }); })}>{c.enPerfil ? 'En mi perfil' : 'Mostrar en mi perfil'}</button>
              </li>
            ))}
          </ul>
          <Falla>{constancia.error}</Falla>
        </div>
      )}
    </Tarjeta>
  );
}

/* ── La columna lateral ───────────────────────────────────── */

function Visibilidad({ perfil, alGuardar }) {
  const { ocupado, error, correr } = useAccion();
  return (
    <section className="cd pf-side" aria-labelledby="pf-vis-t">
      <h2 id="pf-vis-t">Visibilidad del perfil</h2>
      <Interruptor
        activo={perfil.visible} disabled={ocupado}
        titulo={perfil.visible ? 'Visible para tus colegas' : 'Oculto'}
        detalle={perfil.visible
          ? 'Ven tu nombre completo, tu foto, tu portada y tu trayectoria'
          : 'En Colegas apareces con tu nombre, titular y ciudad, y te pueden seguir y escribir. Tu foto y tu trayectoria no se muestran'}
        alCambiar={(visible) => correr(() => alGuardar({ visible }))}
      />
      <Falla>{error}</Falla>
      <Link className="lk" to="/vitrina-de-talento-farmaceutico">Conocer la vitrina de talento<ArrowRight className="i" aria-hidden="true" /></Link>
    </section>
  );
}

function Nivel({ datos, alPaso }) {
  const pasos = pasosDelPerfil(datos);
  const n = nivelDelPerfil(pasos);
  return (
    <section className="cd pf-side" aria-labelledby="pf-niv-t">
      <h2 id="pf-niv-t">Nivel del perfil: {n.nombre}</h2>
      <div className="pf-nivel" role="img" aria-label={`${n.hechos} de ${n.total} pasos`}>
        {pasos.map((x) => <span key={x.clave} className={cx(x.hecho && 'on')} />)}
      </div>
      {n.siguiente ? (
        <>
          <p className="pf-sp">Siguiente paso: <b>{n.siguiente.texto}</b>. Los perfiles completos reciben más visitas y más seguidores.</p>
          <button type="button" className="rs-btn o pf-bs" onClick={() => alPaso(n.siguiente.clave)}><Plus className="i" aria-hidden="true" />{n.siguiente.texto}</button>
        </>
      ) : <p className="pf-sp">Tu perfil está completo. Mantenlo al día cuando cambies de cargo o termines un curso.</p>}
    </section>
  );
}

/** «Más perfiles para ti»: personas a quienes todavía no sigues. */
function MasPerfiles({ sin, titulo = 'Más perfiles para ti' }) {
  const lista = useAsync(({ signal }) => get('/red/sugerencias', { signal }), []);
  const [seguidos, setSeguidos] = useState({});
  const { correr } = useAccion();
  const items = (lista.data?.items || []).filter((p) => p.id !== sin).slice(0, 5);
  if (!items.length) return null;
  const seguir = (p) => correr(async () => {
    const activo = !seguidos[p.id];
    await put(`/red/seguir/${p.id}`, { activo });
    setSeguidos((s) => ({ ...s, [p.id]: activo }));
  });
  return (
    <section className="cd pf-side" aria-labelledby="pf-mas-t">
      <h2 id="pf-mas-t">{titulo}</h2>
      <ul className="pf-gente">
        {items.map((p) => (
          <li key={p.id}>
            <Avatar iniciales={p.iniciales} foto={p.foto} tam={48} />
            <div>
              <Link to={`/aula/perfil/${p.id}?origen=sugerencias`}><b>{p.nombre}</b></Link>
              <small>{p.titular || p.motivo}</small>
              <button type="button" className={cx('rs-btn o pf-bs', seguidos[p.id] && 'on')} onClick={() => seguir(p)} aria-pressed={Boolean(seguidos[p.id])}>
                {seguidos[p.id] ? <><UserCheck className="i" aria-hidden="true" />Siguiendo</> : <><Plus className="i" aria-hidden="true" />Seguir</>}
              </button>
            </div>
          </li>
        ))}
      </ul>
      <Link className="pf-todo" to="/aula/muro">Ver más en el muro<ArrowRight className="i" aria-hidden="true" /></Link>
    </section>
  );
}

/* ── «Agregar sección» ────────────────────────────────────── */

function AgregarSeccion({ alElegir }) {
  const [abierto, setAbierto] = useState(false);
  const caja = useRef(null);
  useEffect(() => {
    if (!abierto) return undefined;
    const fuera = (e) => { if (!caja.current?.contains(e.target)) setAbierto(false); };
    const esc = (e) => { if (e.key === 'Escape') setAbierto(false); };
    document.addEventListener('pointerdown', fuera);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', fuera); document.removeEventListener('keydown', esc); };
  }, [abierto]);
  const opciones = [['acerca', 'Acerca de'], ['experiencia', 'Experiencia'], ['educacion', 'Educación'], ['aptitudes', 'Aptitudes'], ['idiomas', 'Idiomas']];
  return (
    <div className="pf-menu" ref={caja}>
      <button type="button" className="rs-btn o" aria-expanded={abierto} aria-haspopup="true" onClick={() => setAbierto((v) => !v)}>Agregar sección<ChevronDown className="i" aria-hidden="true" /></button>
      {abierto && (
        <ul>
          {opciones.map(([k, n]) => <li key={k}><button type="button" onClick={() => { setAbierto(false); alElegir(k); }}>{n}</button></li>)}
        </ul>
      )}
    </div>
  );
}

/* ── Toda la actividad ────────────────────────────────────── */

function TodaLaActividad({ autor, propio, nombre, alVolver }) {
  const toast = useToast();
  const actividad = useAsync(({ signal }) => get(`/muro?autor=${propio ? 'yo' : autor}`, { signal }), [autor, propio]);
  const [reporte, setReporte] = useState(null);
  const [quitar, setQuitar] = useState(null);
  const cambiar = (p) => actividad.setData((a) => ({ ...a, items: a.items.map((x) => (x.id === p.id ? p : x)) }));
  return (
    <>
      <div className="pf-volver">
        <button type="button" className="pf-ib" onClick={alVolver} aria-label="Volver al perfil" title="Volver al perfil"><ArrowLeft className="i" aria-hidden="true" /></button>
        <div><h1>{propio ? 'Toda tu actividad' : `Actividad de ${nombre}`}</h1><p>Publicaciones, de la más reciente a la más antigua.</p></div>
      </div>
      <Carga estado={actividad} etiqueta="Cargando la actividad" filas={2}>
        {({ items }) => (items.length
          ? items.map((p) => <Publicacion key={p.id} pub={p} alCambiar={cambiar} alQuitar={setQuitar} alReportar={setReporte} />)
          : <Vacio icono={Newspaper} titulo="Todavía no hay publicaciones">Cuando comparta algo en el muro, aparecerá aquí.</Vacio>)}
      </Carga>
      <Reportar ruta={reporte} alCerrar={() => setReporte(null)} />
      <ConfirmDialog
        open={Boolean(quitar)} onClose={() => setQuitar(null)} tone="danger" title="Borrar la publicación" confirmLabel="Borrar"
        description="También dejan de verse sus respuestas. No se puede deshacer."
        onConfirm={async () => { await del(`/muro/${quitar.id}`); actividad.setData((a) => ({ ...a, items: a.items.filter((x) => x.id !== quitar.id) })); toast.success('Publicación borrada.'); }}
      />
    </>
  );
}

/* ── El perfil propio ─────────────────────────────────────── */

export default function Perfil() {
  const { user, refresh } = useAulaSession();
  const toast = useToast();
  const [q, setQ] = useSearchParams();
  const resumen = useAsync(({ signal }) => get('/perfil', { signal }), []);
  const cursos = useAsync(({ signal }) => get('/me/courses', { signal }), []);
  const [editor, setEditor] = useState(null);
  const disponibilidad = useAccion();
  const d0 = resumen.data;

  const poner = (cambio) => resumen.setData((d) => ({ ...d, ...cambio(d) }));
  const guardar = async (cambios) => {
    const perfil = await put('/perfil', cambios);
    poner(() => ({ perfil }));
    if (Object.prototype.hasOwnProperty.call(cambios, 'fotoId')) refresh();
    return perfil;
  };
  const fotos = useFotos({ perfil: d0?.perfil || {}, iniciales: inicialesDe(user), alGuardar: guardar });

  // Desde /red llega ?portada=<clave>: si todavía no tiene portada, se abre
  // «Elige tu portada» con esa marcada. Nada se guarda sin su confirmación.
  const sugerida = q.get('portada');
  useEffect(() => {
    if (!sugerida || !d0?.perfil) return;
    const siguiente = new URLSearchParams(q);
    siguiente.delete('portada');
    setQ(siguiente, { replace: true });
    if (esPortadaDeLaRed(sugerida) && !tienePortada(d0.perfil)) fotos.abrirPortada(sugerida);
  }, [sugerida, d0?.perfil]); // eslint-disable-line react-hooks/exhaustive-deps

  const guardarExperiencia = async (datos) => {
    const r = datos.id ? await put(`/perfil/experiencia/${datos.id}`, datos) : await post('/perfil/experiencia', datos);
    const { experiencia } = await get('/perfil');
    poner(() => ({ experiencia }));
    return r;
  };
  const quitarExperiencia = async (e) => { await del(`/perfil/experiencia/${e.id}`); poner((d) => ({ experiencia: d.experiencia.filter((x) => x.id !== e.id) })); };
  const guardarEducacion = async (datos) => {
    const r = datos.id ? await put(`/perfil/educacion/${datos.id}`, datos) : await post('/perfil/educacion', datos);
    const { educacion } = await get('/perfil');
    poner(() => ({ educacion }));
    return r;
  };
  const quitarEducacion = async (e) => { await del(`/perfil/educacion/${e.id}`); poner((d) => ({ educacion: d.educacion.filter((x) => x.id !== e.id) })); };
  const guardarAptitudes = async (lista) => { const { aptitudes } = await put('/perfil/aptitudes', { aptitudes: lista }); poner(() => ({ aptitudes })); };

  const abrir = (tipo, item = null) => {
    if (tipo === 'foto') { fotos.abrirFoto(); return; }
    if (tipo === 'portada') { fotos.abrirPortada(); return; }
    if (tipo === 'visible') { document.getElementById('pf-vis-t')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    setEditor({ tipo: tipo === 'titular' || tipo === 'ciudad' ? 'intro' : tipo, item });
  };

  if (q.get('ver') === 'actividad') {
    return <main className="bd pf-pag"><TodaLaActividad propio alVolver={() => setQ({})} /></main>;
  }

  return (
    <main className="bd pf-pag">
      <Carga estado={resumen} etiqueta="Cargando tu perfil" filas={5}>
        {(d) => {
          const cab = {
            ...d.perfil, nombre: d.perfil.nombre || user.fullName, iniciales: inicialesDe(user), red: d.red, experiencia: d.experiencia, educacion: d.educacion,
          };
          return (
            <div className="pf-grid">
              <div className="pf-main">
                <Cabecera
                  d={cab} propio alFoto={fotos.abrirFoto} alPortada={() => fotos.abrirPortada()} alEditar={() => abrir('intro')}
                  acciones={(
                    <>
                      {!d.perfil.disponible && (
                        <button type="button" className="rs-btn g" disabled={disponibilidad.ocupado} onClick={() => disponibilidad.correr(async () => { await guardar({ disponible: true }); toast.success('Tu perfil ahora dice que estás disponible para oportunidades.'); })}>
                          <Briefcase className="i" aria-hidden="true" />Disponible para oportunidades
                        </button>
                      )}
                      <AgregarSeccion alElegir={abrir} />
                      <Link className="rs-btn o" to="/hoja-de-vida"><FileText className="i" aria-hidden="true" />Crear mi hoja de vida</Link>
                    </>
                  )}
                  aviso={(
                    <>
                      {d.perfil.disponible && (
                        <div className="pf-caja">
                          <div><b>Disponible para oportunidades</b><span>{d.perfil.visible ? 'Lo ven tus colegas en tu perfil y en tu foto.' : 'Cuando hagas visible tu perfil, lo verán tus colegas.'}</span></div>
                          <button type="button" className="pf-enl" disabled={disponibilidad.ocupado} onClick={() => disponibilidad.correr(() => guardar({ disponible: false }))}>Quitar</button>
                        </div>
                      )}
                      {!d.perfil.visible && (
                        <div className="pf-caja pf-caja-o">
                          <EyeOff className="i" aria-hidden="true" />
                          <div><b>Tu perfil está oculto</b><span>Solo tú ves tu foto, tu portada y tu trayectoria. En Colegas apareces con tu nombre, titular y ciudad; en el muro, con tu nombre e inicial.</span></div>
                          <button type="button" className="rs-btn g pf-bs" disabled={disponibilidad.ocupado} onClick={() => disponibilidad.correr(async () => { await guardar({ visible: true }); toast.success('Tu perfil ya es visible para tus colegas.'); })}>Hacerlo visible</button>
                        </div>
                      )}
                      <Falla>{disponibilidad.error}</Falla>
                    </>
                  )}
                />
                <MisEstadisticas />
                <AcercaDe texto={d.perfil.sobreMi} propio alEditar={() => abrir('acerca')} />
                <Actividad propio autorId={user.id} seguidores={d.red.seguidores} nombre={cab.nombre} alVerTodo={() => setQ({ ver: 'actividad' })} />
                <Experiencia items={d.experiencia} propio alAgregar={() => abrir('experiencia')} alEditar={(e) => abrir('experiencia', e)} />
                <Educacion items={d.educacion} propio alAgregar={() => abrir('educacion')} alEditar={(e) => abrir('educacion', e)} />
                <Licencias certificados={d.certificados} constancias={d.constancias.filter((c) => c.enPerfil)} propio />
                <Aptitudes items={d.aptitudes} propio alEditar={() => abrir('aptitudes')} />
                <Idiomas items={d.perfil.idiomas} propio alEditar={() => abrir('idiomas')} />
                <TuAvance
                  datos={d} cursos={cursos} alGuardar={guardar}
                  alCambiarConstancia={(c) => poner((x) => ({ constancias: x.constancias.map((y) => (y.codigo === c.codigo ? c : y)) }))}
                />
              </div>
              <aside className="pf-lado" aria-label="Ajustes y sugerencias">
                <Visibilidad perfil={d.perfil} alGuardar={guardar} />
                <Nivel datos={d} alPaso={abrir} />
                <MasPerfiles titulo="Personas que quizá conozcas" />
                <section className="cd pf-side" aria-labelledby="pf-salas-t">
                  <h2 id="pf-salas-t">Mis salas</h2>
                  {d.salas.length
                    ? <ul className="mm sl2">{d.salas.map((s) => <li key={s.id}><img src={s.imagen} width="640" height="360" loading="lazy" alt="" /><Link to={`/aula/salas/${s.id}`}><b>{s.nombre}</b><span>Grupo de estudio</span></Link></li>)}</ul>
                    : <p className="pf-vacio">Todavía no estás en ninguna sala.</p>}
                  <Link className="lk" to="/aula/salas">Ver todas las salas<ArrowRight className="i" aria-hidden="true" /></Link>
                </section>
              </aside>
              {fotos.elementos}
              {editor?.tipo === 'intro' && <EditarIntro perfil={d.perfil} nombre={cab.nombre} alGuardar={guardar} alCerrar={() => setEditor(null)} />}
              {editor?.tipo === 'acerca' && <EditarAcerca perfil={d.perfil} alGuardar={guardar} alCerrar={() => setEditor(null)} />}
              {editor?.tipo === 'experiencia' && <EditarExperiencia item={editor.item} alGuardar={(x) => guardarExperiencia({ ...x, id: editor.item?.id })} alQuitar={quitarExperiencia} alCerrar={() => setEditor(null)} />}
              {editor?.tipo === 'educacion' && <EditarEducacion item={editor.item} alGuardar={(x) => guardarEducacion({ ...x, id: editor.item?.id })} alQuitar={quitarEducacion} alCerrar={() => setEditor(null)} />}
              {editor?.tipo === 'aptitudes' && <EditarAptitudes aptitudes={d.aptitudes} alGuardar={guardarAptitudes} alCerrar={() => setEditor(null)} />}
              {editor?.tipo === 'idiomas' && <EditarIdiomas idiomas={d.perfil.idiomas} alGuardar={(idiomas) => guardar({ idiomas })} alCerrar={() => setEditor(null)} />}
            </div>
          );
        }}
      </Carga>
    </main>
  );
}

/* ── El perfil de un colega ───────────────────────────────── */

/** El perfil de otra persona: completo si lo hizo visible; si no, lo básico para seguirla y escribirle. */
export function PerfilDeColega() {
  const { id } = useParams();
  const [q, setQ] = useSearchParams();
  // De dónde llegó la visita (una publicación, sugerencias, una sala): cuenta en las estadísticas de la otra persona, nunca con nombre.
  const deDonde = new URLSearchParams([['origen', q.get('origen')], ['desde', q.get('desde')]].filter(([, v]) => v)).toString();
  const colega = useAsync(({ signal }) => get(`/perfil/${id}${deDonde ? `?${deDonde}` : ''}`, { signal }), [id]);
  if (colega.error?.status === 404) {
    return <main className="bd pf-pag"><Vacio icono={UserRound} titulo="Este perfil no está disponible" accion={<Link className="btn o" to="/aula/muro">Volver al muro</Link>}>Puede que esa cuenta ya no esté en el aula.</Vacio></main>;
  }
  if (q.get('ver') === 'actividad' && colega.data) {
    return <main className="bd pf-pag"><TodaLaActividad autor={colega.data.id} nombre={colega.data.nombre} alVolver={() => setQ({})} /></main>;
  }
  return (
    <main className="bd pf-pag">
      <Carga estado={colega} etiqueta="Cargando el perfil">
        {(d) => <Colega d={d} alCambiar={colega.setData} alVerTodo={() => setQ({ ver: 'actividad' })} />}
      </Carga>
    </main>
  );
}

function Colega({ d, alCambiar, alVerTodo }) {
  const toast = useToast();
  const { ocupado, correr } = useAccion();
  const red = d.red || { seguidores: 0, siguiendo: 0, publicaciones: 0, loSigo: false, meSigue: false };
  const seguir = () => correr(async () => {
    const activo = !red.loSigo;
    await put(`/red/seguir/${d.id}`, { activo });
    alCambiar((x) => ({ ...x, red: { ...red, loSigo: activo, seguidores: red.seguidores + (activo ? 1 : -1) } }));
    if (activo) toast.success(`Ahora sigues a ${d.nombre}. Verás primero lo que publique.`);
  });
  const cambiarAptitud = (a) => alCambiar((x) => ({ ...x, aptitudes: x.aptitudes.map((y) => (y.id === a.id ? a : y)) }));
  return (
    <div className="pf-grid">
      <div className="pf-main">
        <Cabecera
          d={{ ...d, red }} propio={false}
          acciones={(
            <>
              <button type="button" className={cx('rs-btn', red.loSigo ? 'o' : 'g')} onClick={seguir} disabled={ocupado} aria-pressed={red.loSigo}>
                {red.loSigo ? <><UserCheck className="i" aria-hidden="true" />Siguiendo</> : <><Plus className="i" aria-hidden="true" />Seguir</>}
              </button>
              <Link className="rs-btn o" to={`/aula/mensajes/${d.id}`}><MessageCircle className="i" aria-hidden="true" />Mensaje</Link>
              {red.meSigue && <span className="pf-tesigue">Te sigue</span>}
            </>
          )}
          aviso={d.disponible && (
            <div className="pf-caja"><Target className="i" aria-hidden="true" /><div><b>Disponible para oportunidades</b><span>Recibe propuestas de trabajo o de práctica.</span></div></div>
          )}
        />
        {d.limitado ? (
          <section className="cd pf-limitado" aria-label="Trayectoria">
            <p><b>{d.nombre}</b> todavía no muestra su trayectoria: experiencia, estudios y certificados.</p>
            <p>Puedes seguirle y escribirle desde aquí.</p>
          </section>
        ) : (
          <>
            <AcercaDe texto={d.sobreMi} />
            <Actividad autorId={d.id} seguidores={red.seguidores} nombre={d.nombre} alVerTodo={alVerTodo} />
            <Experiencia items={d.experiencia || []} />
            <Educacion items={d.educacion || []} />
            <Licencias certificados={d.certificados} constancias={d.constancias} />
            <Aptitudes items={d.aptitudes || []} perfilId={d.id} alCambiar={cambiarAptitud} />
            <Idiomas items={d.idiomas || []} />
          </>
        )}
      </div>
      <aside className="pf-lado" aria-label="Más perfiles">
        <MasPerfiles sin={d.id} />
      </aside>
    </div>
  );
}
