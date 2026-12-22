/** El perfil de quien estudia y, aparte, lo que ve un colega. */
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight, Award, Check, FileText, Newspaper, PencilLine, ShieldCheck, Stethoscope, Target, UserRound,
} from 'lucide-react';
import { fileUrl, get, patch, put } from '../api';
import {
  Avatar, Barra, Campo, Carga, CARRERAS, carreraDe, cx, Falla, fechaLarga, haceCuanto, inicialesDe, Interruptor, Opciones, Pestanas, Puntos, useAccion, Vacio,
} from '../comunidad/piezas';
import { useAsync } from '../hooks';
import { plural } from '../labels';
import { rutaEnAula } from '../rutas';
import { useAulaSession } from '../session';

const TIPO_CONSTANCIA = { autoria: 'Constancia de autoría', revision: 'Constancia de revisión', participacion: 'Constancia de participación' };
const PORTADA = '/img/fotos/profesionales-estudiando-con-laptop-800.webp';

function Editar({ perfil, alGuardar, alCerrar }) {
  const [f, setF] = useState({ titular: perfil.titular, ciudad: perfil.ciudad, sobreMi: perfil.sobreMi });
  const { ocupado, error, correr } = useAccion();
  const pon = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const guardar = (e) => { e.preventDefault(); correr(async () => { await alGuardar(f); alCerrar(); }); };
  return (
    <form className="cd nw" onSubmit={guardar}>
      <h2>Editar mi perfil</h2>
      <Campo etiqueta="Titular" ayuda="Lo que haces o estudias, en una línea." placeholder="Por ejemplo, químico farmacéutico en formación" maxLength={120} value={f.titular} onChange={pon('titular')} />
      <Campo etiqueta="Ciudad" placeholder="Por ejemplo, Barranquilla" maxLength={80} value={f.ciudad} onChange={pon('ciudad')} />
      <Campo etiqueta="Sobre mí" ayuda="Sin teléfono, correo ni documento: esto lo pueden leer tus colegas si activas tu perfil." multilinea rows={4} maxLength={600} value={f.sobreMi} onChange={pon('sobreMi')} />
      <Falla>{error}</Falla>
      <div className="act"><button className="btn g" disabled={ocupado}>{ocupado ? 'Guardando…' : 'Guardar'}</button><button type="button" className="btn o" onClick={alCerrar}>Cancelar</button></div>
    </form>
  );
}

function Avance({ datos, cursos, alGuardar }) {
  const carrera = carreraDe(datos.perfil.carreraObjetivo);
  const { ocupado, error, correr } = useAccion();
  return (
    <>
      <section className="cd ob">
        <h2>Define una carrera objetivo</h2>
        <p>Elige hacia dónde quieres avanzar y ordenamos tu ruta.</p>
        <Opciones etiqueta="Carrera objetivo" items={CARRERAS} valor={datos.perfil.carreraObjetivo} disabled={ocupado} alCambiar={(c) => correr(() => alGuardar({ carreraObjetivo: c }))} />
        <Falla>{error}</Falla>
        {carrera && <div className="su"><span><small>Tu meta</small><b className="num">{carrera[1]}</b></span><Link className="lk" to={carrera[2]}>Ver la ruta<ArrowRight className="i" aria-hidden="true" /></Link></div>}
      </section>
      <section className="cd">
        <h2>Mis cursos</h2>
        <Carga estado={cursos} etiqueta="Cargando tus cursos">
          {(lista) => (lista.length ? (
            <ul className="lc">
              {lista.map((c) => (
                <li key={c.enrollmentId}>
                  <img src={(c.coverFileId ? fileUrl(c.coverFileId) : c.coverUrl) || PORTADA} onError={(e) => { if (!e.currentTarget.src.endsWith(PORTADA)) e.currentTarget.src = PORTADA; }} width="640" height="360" loading="lazy" alt="" />
                  <div>{c.open ? <Link to={rutaEnAula(c)}><b>{c.title}</b></Link> : <b>{c.title}</b>}<Barra valor={c.progressPct} etiqueta={`Avance en ${c.title}`} /><small>{c.lessons.required ? `${c.lessons.done} de ${plural(c.lessons.required, 'clase')}` : `${Math.round(c.progressPct || 0)} % de avance`}</small></div>
                </li>
              ))}
            </ul>
          ) : <><p>Todavía no tienes cursos.</p><Link className="lk" to="/aula">Elegir un curso<ArrowRight className="i" aria-hidden="true" /></Link></>)}
        </Carga>
      </section>
      <section className="cd">
        <h2>Competencias que estoy construyendo</h2>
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
        ) : <p>Aparecen cuando terminas tu primera clase: salen de lo que haces en los cursos, no de lo que escribes aquí.</p>}
      </section>
    </>
  );
}

function Certificados({ datos, alCambiar }) {
  const { ocupado, error, correr } = useAccion();
  if (!datos.certificados.length && !datos.constancias.length) {
    return <Vacio icono={Award} titulo="Aún no tienes certificados" accion={<Link className="btn o" to="/aula">Ir a mis cursos</Link>}>Al completar un curso y pedir su certificado, queda aquí con su código de verificación.</Vacio>;
  }
  return (
    <>
      {datos.certificados.length > 0 && (
        <section className="cd"><h2>Certificados</h2>
          <div className="pjco">
            {datos.certificados.map((c) => (
              <article key={c.codigo}><img src="/img/logo-edvanta.png" width="104" height="56" alt="" /><small>Certificado{c.horas ? ` de ${c.horas} horas` : ''}</small><b>{c.curso}</b><small>{fechaLarga(c.emitidoEl)}</small><em>{c.codigo}</em></article>
            ))}
          </div>
        </section>
      )}
      {datos.constancias.length > 0 && (
        <section className="cd"><h2>Constancias de proyectos</h2>
          <ul className="pjq">
            {datos.constancias.map((c) => (
              <li key={c.codigo}><div><b>{TIPO_CONSTANCIA[c.tipo] || 'Constancia'}: {c.proyecto}</b><a href={`/certificados/${c.codigo}`}>{c.codigo}</a></div>
                <button type="button" className={cx('ch', c.enPerfil && 'on')} aria-pressed={c.enPerfil} disabled={ocupado} onClick={() => correr(async () => { await patch(`/perfil/constancias/${c.codigo}`, { enPerfil: !c.enPerfil }); alCambiar({ ...c, enPerfil: !c.enPerfil }); })}>{c.enPerfil ? 'En mi perfil' : 'Mostrar en mi perfil'}</button>
              </li>
            ))}
          </ul>
          <Falla>{error}</Falla>
        </section>
      )}
    </>
  );
}

function Publicaciones() {
  const muro = useAsync(({ signal }) => get('/muro?autor=yo', { signal }), []);
  return (
    <Carga estado={muro} etiqueta="Cargando tus publicaciones">
      {({ items }) => (items.length ? items.map((p) => (
        <Link key={p.id} className="cd po" to={`/aula/muro?p=${p.id}`}>
          <small>{p.areaNombre} · {haceCuanto(p.creadaEl)}</small><p className="px">{p.cuerpo}</p>
          <small>{plural(p.sirve, 'persona dice', 'personas dicen')} que le sirve · {plural(p.respuestas, 'respuesta')}</small>
        </Link>
      )) : <Vacio icono={Newspaper} titulo="Todavía no has publicado" accion={<Link className="btn o" to="/aula/muro">Ir al muro</Link>}>Una pregunta de tu práctica o un recurso útil es un buen comienzo.</Vacio>)}
    </Carga>
  );
}

const PARTES = [['avance', 'Mi avance'], ['certificados', 'Certificados'], ['publicaciones', 'Publicaciones']];

export default function Perfil() {
  const { user } = useAulaSession();
  const resumen = useAsync(({ signal }) => get('/perfil', { signal }), []);
  const cursos = useAsync(({ signal }) => get('/me/courses', { signal }), []);
  const [parte, setParte] = useState('avance');
  const [editando, setEditando] = useState(false);
  const privacidad = useAccion();
  const guardar = async (cambios) => {
    const perfil = await put('/perfil', cambios);
    resumen.setData((d) => ({ ...d, perfil }));
  };

  return (
    <main className="bd">
      <Carga estado={resumen} etiqueta="Cargando tu perfil" filas={5}>
        {(d) => {
          const pasos = [
            [true, 'Cuenta creada', Check],
            [Boolean(d.perfil.carreraObjetivo), 'Carrera objetivo', Target],
            [Boolean(d.perfil.titular), 'Titular y ciudad', UserRound],
            [Boolean(d.perfil.sobreMi), 'Sobre mí', PencilLine],
            [d.certificados.length > 0, 'Primer certificado', Award],
          ];
          return (
            <>
              <section className="pfh"><div className="bgp" aria-hidden="true" />
                <div className="pfi"><Avatar iniciales={inicialesDe(user)} tam={132} />
                  <div className="pfn"><h1>{d.perfil.nombre || user.fullName}</h1><p>{[d.perfil.titular, d.perfil.ciudad].filter(Boolean).join(', ') || 'Agrega tu titular y tu ciudad'}</p></div>
                  <div className="act">
                    <button type="button" className="btn o" aria-expanded={editando} onClick={() => setEditando((v) => !v)}><PencilLine className="i" aria-hidden="true" />Editar</button>
                    <Link className="btn g" to="/hoja-de-vida"><FileText className="i" aria-hidden="true" />Crear mi hoja de vida</Link>
                  </div>
                </div>
                {d.perfil.sobreMi && !editando && <p className="sobre">{d.perfil.sobreMi}</p>}
              </section>
              {editando && <Editar perfil={d.perfil} alGuardar={guardar} alCerrar={() => setEditando(false)} />}
              <div className="c2">
                <div className="cl">
                  <div className="h0"><Pestanas etiqueta="Secciones del perfil" items={PARTES} activa={parte} alCambiar={setParte} /></div>
                  {parte === 'avance' && <Avance datos={d} cursos={cursos} alGuardar={guardar} />}
                  {parte === 'certificados' && <Certificados datos={d} alCambiar={(c) => resumen.setData((x) => ({ ...x, constancias: x.constancias.map((y) => (y.codigo === c.codigo ? c : y)) }))} />}
                  {parte === 'publicaciones' && <Publicaciones />}
                </div>
                <aside className="rl" aria-label="Ajustes del perfil">
                  <section className="cd pv"><h2>Privacidad</h2>
                    <Interruptor
                      activo={d.perfil.visible} disabled={privacidad.ocupado}
                      titulo={d.perfil.visible ? 'Perfil visible para colegas' : 'Perfil privado'}
                      detalle={d.perfil.visible ? 'Ven tu nombre, titular y constancias' : 'Solo tú ves tus datos'}
                      alCambiar={(visible) => privacidad.correr(() => guardar({ visible }))}
                    />
                    <Falla>{privacidad.error}</Falla>
                    <Link className="lk" to="/vitrina-de-talento-farmaceutico">Conocer la vitrina de talento<ArrowRight className="i" aria-hidden="true" /></Link>
                  </section>
                  <section className="cd"><h2>Completa tu perfil</h2>
                    <ul className="ck">{pasos.map(([ok, texto, Icono]) => { const Cual = ok ? Check : Icono; return <li key={texto} className={ok ? 'ok' : undefined}><Cual className="i" aria-hidden="true" />{texto}{ok && <span className="sr-only"> (listo)</span>}</li>; })}</ul>
                  </section>
                  <section className="cd"><h2>Mis salas</h2>
                    {d.salas.length
                      ? <ul className="mm sl2">{d.salas.map((s) => <li key={s.id}><img src={s.imagen} width="640" height="360" loading="lazy" alt="" /><Link to={`/aula/salas/${s.id}`}><b>{s.nombre}</b><span>Grupo de estudio</span></Link></li>)}</ul>
                      : <p>Todavía no estás en ninguna sala.</p>}
                    <Link className="lk" to="/aula/salas">Ver todas las salas<ArrowRight className="i" aria-hidden="true" /></Link>
                  </section>
                </aside>
              </div>
            </>
          );
        }}
      </Carga>
    </main>
  );
}

/** El perfil de otra persona, solo si lo activó. */
export function PerfilDeColega() {
  const { id } = useParams();
  const colega = useAsync(({ signal }) => get(`/perfil/${id}`, { signal }), [id]);
  if (colega.error?.status === 404) {
    return <main className="bd"><Vacio icono={UserRound} titulo="Este perfil no está disponible" accion={<Link className="btn o" to="/aula/muro">Volver al muro</Link>}>La persona lo tiene privado o ya no está en el aula.</Vacio></main>;
  }
  return (
    <main className="bd">
      <Carga estado={colega} etiqueta="Cargando el perfil">
        {(d) => (
          <>
            <section className="pfh"><div className="bgp" aria-hidden="true" />
              <div className="pfi"><Avatar iniciales={d.nombre.split(' ').map((x) => x[0]).slice(0, 2).join('').toUpperCase()} tam={132} /><div className="pfn"><h1>{d.nombre}</h1><p>{[d.titular, d.ciudad].filter(Boolean).join(', ') || 'Colega de Edvanta'}</p></div></div>
              {d.sobreMi && <p className="sobre">{d.sobreMi}</p>}
            </section>
            <section className="cd"><h2>Formación en Edvanta</h2>
              {d.certificados.length + d.constancias.length ? (
                <ul className="pjl">
                  {d.certificados.map((c) => <li key={c.curso}>Certificado: {c.curso}, {fechaLarga(c.emitidoEl)}</li>)}
                  {d.constancias.map((c) => <li key={`${c.slug}${c.tipo}`}>{TIPO_CONSTANCIA[c.tipo] || 'Constancia'}: <a className="enlace" href={`/publicaciones/${c.slug}`}>{c.proyecto}</a></li>)}
                </ul>
              ) : <p>Todavía no hay certificados ni constancias en este perfil.</p>}
            </section>
          </>
        )}
      </Carga>
    </main>
  );
}
