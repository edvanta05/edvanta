/**
 * Las partes del perfil, en el orden de una red profesional: la cabecera
 * con portada y foto, «Acerca de», actividad, experiencia, educación,
 * licencias y certificaciones, aptitudes e idiomas. Cada parte sirve para
 * el perfil propio (con lápiz y «+») y para el de un colega.
 */
import { useState } from 'react';
import { Link } from '../navegacion';
import {
  ArrowRight, Award, BadgeCheck, Briefcase, Camera, Check, GraduationCap, Languages, MapPin, MessageSquare, PencilLine, Plus, ThumbsUp, Users,
} from 'lucide-react';
import { fileUrl, get, put } from '../api';
import { Avatar, Carga, cx, fechaLarga, haceCuanto, useAccion } from '../comunidad/piezas';
import { fotoDePortada, tienePortada } from './portadaDelPerfil';
import { compacto } from '../comunidad/red';
import { useAsync } from '../hooks';
import { plural } from '../labels';
import {
  NIVELES_IDIOMA, TIPOS_EXPERIENCIA, rangoDeEducacion, rangoDeExperiencia,
} from './datos';

export function BotonIcono({ Icono, etiqueta, onClick, to, className }) {
  if (to) return <Link className={cx('pf-ib', className)} to={to} aria-label={etiqueta} title={etiqueta}><Icono className="i" aria-hidden="true" /></Link>;
  return <button type="button" className={cx('pf-ib', className)} onClick={onClick} aria-label={etiqueta} title={etiqueta}><Icono className="i" aria-hidden="true" /></button>;
}

/** Una tarjeta del perfil: título, sus botones y, abajo, «Mostrar todo». */
export function Tarjeta({ id, titulo, sub, acciones, children, pie, className }) {
  return (
    <section className={cx('cd pf-card', className)} aria-labelledby={`${id}-t`}>
      <header className="pf-ch">
        <div><h2 id={`${id}-t`}>{titulo}</h2>{sub && <p className="pf-sub">{sub}</p>}</div>
        {acciones && <div className="pf-acc">{acciones}</div>}
      </header>
      <div className="pf-cb">{children}</div>
      {pie && <div className="pf-pie">{pie}</div>}
    </section>
  );
}

/** Texto largo que se corta a unas líneas, con «…ver más». */
export function Plegable({ texto, lineas = 3, className }) {
  const [abierto, setAbierto] = useState(false);
  const largo = texto.length > 260 || texto.split('\n').length > lineas;
  return (
    <div className={cx('pf-pl', className)}>
      <p className={cx('pf-txt', !abierto && largo && 'pf-corto')} style={{ '--lineas': lineas }}>{texto}</p>
      {largo && <button type="button" className="pf-mas" onClick={() => setAbierto((v) => !v)} aria-expanded={abierto}>{abierto ? 'ver menos' : '…ver más'}</button>}
    </div>
  );
}

/** La inicial de la organización en un cuadro, a falta de su logo. */
function Logo({ nombre, Icono }) {
  return <span className="pf-logo" aria-hidden="true">{Icono ? <Icono className="i" /> : (nombre?.trim()?.[0] || '·').toUpperCase()}</span>;
}

// ─── Cabecera ───────────────────────────────────────────────

export function Cabecera({ d, propio, alFoto, alPortada, alEditar, acciones, aviso }) {
  const actual = d.experiencia?.find((e) => e.actual) || d.experiencia?.[0];
  const estudio = d.educacion?.[0];
  return (
    <section className="cd pf-top" aria-label={`Perfil de ${d.nombre}`}>
      <div className={cx('pf-portada', !tienePortada(d) && 'pf-portada-v')}>
        {tienePortada(d) && <img src={fotoDePortada(d.portadaId, d.portadaLista)} alt="" width="1600" height="400" />}
        {propio && <button type="button" className="pf-cam pf-cam-p" onClick={alPortada} aria-label="Elegir portada" title="Elegir portada"><Camera className="i" aria-hidden="true" /></button>}
      </div>
      <div className="pf-cuerpo">
        <div className="pf-foto">
          {propio ? (
            <button type="button" className="pf-fbtn" onClick={alFoto} aria-label={d.fotoId ? 'Cambiar foto de perfil' : 'Agregar foto de perfil'}>
              <Avatar iniciales={d.iniciales} foto={d.fotoId} tam={152} disponible={d.disponible} />
              {!d.fotoId && <span className="pf-cam pf-cam-f" aria-hidden="true"><Camera className="i" /></span>}
            </button>
          ) : <Avatar iniciales={d.iniciales} foto={d.fotoId} tam={152} disponible={d.disponible} />}
          {d.disponible && <span className="pf-disp">Disponible</span>}
        </div>
        {propio && <BotonIcono Icono={PencilLine} etiqueta="Editar presentación" onClick={alEditar} className="pf-lapiz" />}
        <div className="pf-datos">
          <div className="pf-quien">
            <h1>{d.nombre}</h1>
            <p className="pf-tit">{d.titular || (propio ? 'Agrega un titular: lo que haces y lo que sabes, en una línea.' : 'Colega de Edvanta')}</p>
            {d.ciudad && <p className="pf-lugar"><MapPin className="i" aria-hidden="true" />{d.ciudad}</p>}
            <p className="pf-red">
              <Link to={propio ? '/aula/muro/estadisticas?ver=seguidores' : '#actividad-t'}>{plural(d.red?.seguidores || 0, 'seguidor', 'seguidores')}</Link>
              <span aria-hidden="true">·</span>
              <span>{plural(d.red?.siguiendo || 0, 'persona seguida', 'personas seguidas')}</span>
            </p>
          </div>
          {(actual || estudio) && (
            <ul className="pf-hoy" aria-label="Dónde está ahora">
              {actual && <li><Logo nombre={actual.organizacion} /><span>{actual.organizacion}</span></li>}
              {estudio && <li><Logo Icono={GraduationCap} /><span>{estudio.institucion}</span></li>}
            </ul>
          )}
        </div>
        {acciones && <div className="pf-botones">{acciones}</div>}
        {aviso}
      </div>
    </section>
  );
}

// ─── Acerca de ──────────────────────────────────────────────

export function AcercaDe({ texto, propio, alEditar }) {
  if (!texto && !propio) return null;
  return (
    <Tarjeta id="acerca" titulo="Acerca de" acciones={propio && <BotonIcono Icono={PencilLine} etiqueta="Editar «Acerca de»" onClick={alEditar} />}>
      {texto ? <Plegable texto={texto} lineas={4} /> : (
        <p className="pf-vacio">Cuéntales a tus colegas en qué te has formado, qué te apasiona de tu profesión y qué buscas. <button type="button" className="pf-enl" onClick={alEditar}>Escribir mi presentación</button></p>
      )}
    </Tarjeta>
  );
}

// ─── Actividad ──────────────────────────────────────────────

const resumenDe = (p) => p.cuerpo || p.compartida?.cuerpo || (p.adjuntos?.some((a) => a.clase === 'pdf') ? 'Compartió un documento PDF.' : p.adjuntos?.length ? plural(p.adjuntos.length, 'foto') : 'Compartió una publicación.');

export function Actividad({ autorId, propio, seguidores, nombre, alVerTodo }) {
  const muro = useAsync(({ signal }) => get(`/muro?autor=${propio ? 'yo' : autorId}`, { signal }), [autorId, propio]);
  return (
    <Tarjeta
      id="actividad" titulo="Actividad" sub={plural(seguidores || 0, 'seguidor', 'seguidores')}
      acciones={propio && <Link className="rs-btn o pf-bs" to="/aula/muro?publicar=1">Crear una publicación</Link>}
      pie={muro.data?.items?.length > 0 && (
        <button type="button" className="pf-todo" onClick={alVerTodo}>Mostrar todas las publicaciones<ArrowRight className="i" aria-hidden="true" /></button>
      )}
    >
      <Carga estado={muro} etiqueta="Cargando la actividad" filas={1}>
        {({ items }) => (items.length ? (
          <ul className="pf-act">
            {items.slice(0, 3).map((p) => {
              const foto = p.adjuntos?.find((a) => a.clase === 'imagen');
              return (
                <li key={p.id}>
                  <Link to={`/aula/muro?p=${p.id}`}>
                    <small>{propio ? 'Publicaste esto' : `${nombre.split(' ')[0]} publicó esto`} · {haceCuanto(p.creadaEl)}</small>
                    <div className="pf-actc">
                      {foto && <img src={fileUrl(foto.fileId)} alt={foto.alt || ''} loading="lazy" width="96" height="96" />}
                      <p className={cx(p.fondo && 'pf-actf')}>{resumenDe(p).slice(0, 220)}</p>
                    </div>
                    <span className="pf-actn">
                      <span><ThumbsUp className="i" aria-hidden="true" />{compacto(p.reacciones?.total ?? p.sirve ?? 0)}</span>
                      <span><MessageSquare className="i" aria-hidden="true" />{plural(p.respuestas || 0, 'comentario')}</span>
                      {propio && p.impresiones != null && <span>{plural(p.impresiones, 'impresión', 'impresiones')}</span>}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="pf-vacio">{propio ? 'Todavía no has publicado. Las publicaciones que compartas se verán aquí.' : 'Todavía no ha publicado nada.'}</p>
        ))}
      </Carga>
    </Tarjeta>
  );
}

// ─── Experiencia y educación ────────────────────────────────

function Lista({ items, limite = 5, render, mas }) {
  const [todo, setTodo] = useState(false);
  const vistos = todo ? items : items.slice(0, limite);
  return (
    <>
      <ul className="pf-lista">{vistos.map(render)}</ul>
      {items.length > limite && (
        <button type="button" className="pf-todo pf-todo-i" onClick={() => setTodo((v) => !v)} aria-expanded={todo}>
          {todo ? 'Mostrar menos' : `Mostrar ${mas(items.length)}`}<ArrowRight className="i" aria-hidden="true" />
        </button>
      )}
    </>
  );
}

export function Experiencia({ items, propio, alAgregar, alEditar }) {
  if (!items.length && !propio) return null;
  return (
    <Tarjeta id="experiencia" titulo="Experiencia" acciones={propio && <BotonIcono Icono={Plus} etiqueta="Agregar experiencia" onClick={alAgregar} />}>
      {items.length ? (
        <Lista
          items={items} mas={(n) => `las ${n} experiencias`}
          render={(e) => (
            <li key={e.id} className="pf-item">
              <Logo nombre={e.organizacion} />
              <div>
                <b>{e.cargo}</b>
                <span>{e.organizacion} · {TIPOS_EXPERIENCIA[e.tipo] || ''}</span>
                <small>{rangoDeExperiencia(e)}</small>
                {e.ciudad && <small>{e.ciudad}</small>}
                {e.descripcion && <Plegable texto={e.descripcion} lineas={3} className="pf-desc" />}
              </div>
              {propio && <BotonIcono Icono={PencilLine} etiqueta={`Editar ${e.cargo}`} onClick={() => alEditar(e)} />}
            </li>
          )}
        />
      ) : (
        <div className="pf-vacio pf-vacio-i"><Logo Icono={Briefcase} /><p>Agrega tus cargos, prácticas o tu servicio social: muestran lo que ya sabes hacer. <button type="button" className="pf-enl" onClick={alAgregar}>Agregar experiencia</button></p></div>
      )}
    </Tarjeta>
  );
}

export function Educacion({ items, propio, alAgregar, alEditar }) {
  if (!items.length && !propio) return null;
  return (
    <Tarjeta id="educacion" titulo="Educación" acciones={propio && <BotonIcono Icono={Plus} etiqueta="Agregar educación" onClick={alAgregar} />}>
      {items.length ? (
        <Lista
          items={items} mas={(n) => `los ${n} estudios`}
          render={(e) => (
            <li key={e.id} className="pf-item">
              <Logo Icono={GraduationCap} />
              <div>
                <b>{e.institucion}</b>
                {e.titulo && <span>{e.titulo}</span>}
                {(e.desde || e.hasta) && <small>{rangoDeEducacion(e)}</small>}
                {e.descripcion && <Plegable texto={e.descripcion} lineas={2} className="pf-desc" />}
              </div>
              {propio && <BotonIcono Icono={PencilLine} etiqueta={`Editar ${e.institucion}`} onClick={() => alEditar(e)} />}
            </li>
          )}
        />
      ) : (
        <div className="pf-vacio pf-vacio-i"><Logo Icono={GraduationCap} /><p>¿Dónde estudiaste o estudias? <button type="button" className="pf-enl" onClick={alAgregar}>Agregar educación</button></p></div>
      )}
    </Tarjeta>
  );
}

// ─── Licencias y certificaciones ────────────────────────────

const TIPO_CONSTANCIA = { autoria: 'Constancia de autoría', revision: 'Constancia de revisión', participacion: 'Constancia de participación' };

export function Licencias({ certificados, constancias, propio }) {
  if (!certificados.length && !constancias.length) {
    if (!propio) return null;
    return (
      <Tarjeta id="licencias" titulo="Licencias y certificaciones">
        <div className="pf-vacio pf-vacio-i"><Logo Icono={Award} /><p>Al terminar un curso de Edvanta y pedir su certificado, aparece aquí con su código de verificación. <Link className="pf-enl" to="/aula">Ir a mis cursos</Link></p></div>
      </Tarjeta>
    );
  }
  return (
    <Tarjeta id="licencias" titulo="Licencias y certificaciones">
      <Lista
        items={[...certificados.map((c) => ({ ...c, clase: 'cert' })), ...constancias.map((c) => ({ ...c, clase: 'const' }))]}
        mas={(n) => `las ${n} licencias y certificaciones`}
        render={(c) => (
          <li key={c.codigo || `${c.clase}-${c.curso || c.proyecto}-${c.tipo || ''}`} className="pf-item">
            <span className="pf-logo pf-logo-e" aria-hidden="true"><img src="/img/logo-edvanta.png" alt="" width="40" height="22" /></span>
            <div>
              <b>{c.clase === 'cert' ? c.curso : `${TIPO_CONSTANCIA[c.tipo] || 'Constancia'}: ${c.proyecto}`}</b>
              <span>Edvanta{c.horas ? ` · ${c.horas} horas` : ''}</span>
              {c.emitidoEl && <small>Expedición: {fechaLarga(c.emitidoEl)}</small>}
              {c.clase === 'cert' && propio && c.codigo && <small>ID de la credencial: {c.codigo}</small>}
              {c.clase === 'cert' && propio && c.codigo && <a className="rs-btn o pf-bs pf-cred" href={`/certificados/${c.codigo}`} target="_blank" rel="noreferrer">Mostrar credencial<ArrowRight className="i" aria-hidden="true" /></a>}
              {c.clase === 'const' && c.slug && <a className="pf-enl" href={`/publicaciones/${c.slug}`}>Ver el proyecto</a>}
            </div>
          </li>
        )}
      />
    </Tarjeta>
  );
}

// ─── Aptitudes ──────────────────────────────────────────────

function Validar({ perfilId, aptitud, alCambiar }) {
  const { ocupado, error, correr } = useAccion();
  const cambiar = () => correr(async () => {
    const r = await put(`/perfil/${perfilId}/aptitudes/${aptitud.id}/validacion`, { activo: !aptitud.yoValide });
    alCambiar(r);
  });
  return (
    <>
      <button type="button" className={cx('rs-btn o pf-bs pf-val', aptitud.yoValide && 'on')} onClick={cambiar} disabled={ocupado} aria-pressed={aptitud.yoValide}>
        {aptitud.yoValide ? <><Check className="i" aria-hidden="true" />Validada</> : 'Validar'}
      </button>
      {error && <p className="rs-errm" role="alert">{error}</p>}
    </>
  );
}

export function Aptitudes({ items, propio, perfilId, alEditar, alCambiar }) {
  if (!items.length && !propio) return null;
  return (
    <Tarjeta
      id="aptitudes" titulo="Aptitudes"
      acciones={propio && <><BotonIcono Icono={Plus} etiqueta="Agregar aptitudes" onClick={alEditar} />{items.length > 0 && <BotonIcono Icono={PencilLine} etiqueta="Editar aptitudes" onClick={alEditar} />}</>}
    >
      {items.length ? (
        <Lista
          items={items} limite={3} mas={(n) => `las ${n} aptitudes`}
          render={(a) => (
            <li key={a.id} className="pf-apt">
              <div>
                <b>{a.nombre}</b>
                {a.validaciones > 0 && <small><Users className="i" aria-hidden="true" />{plural(a.validaciones, 'validación de un colega', 'validaciones de colegas')}</small>}
              </div>
              {!propio && <Validar perfilId={perfilId} aptitud={a} alCambiar={(r) => alCambiar(r)} />}
            </li>
          )}
        />
      ) : (
        <div className="pf-vacio pf-vacio-i"><Logo Icono={BadgeCheck} /><p>Agrega lo que sabes hacer. Tus colegas pueden validarlo. <button type="button" className="pf-enl" onClick={alEditar}>Agregar aptitudes</button></p></div>
      )}
    </Tarjeta>
  );
}

// ─── Idiomas ────────────────────────────────────────────────

export function Idiomas({ items, propio, alEditar }) {
  if (!items.length && !propio) return null;
  return (
    <Tarjeta id="idiomas" titulo="Idiomas" acciones={propio && <BotonIcono Icono={items.length ? PencilLine : Plus} etiqueta="Editar idiomas" onClick={alEditar} />}>
      {items.length ? (
        <ul className="pf-lista">
          {items.map((x) => <li key={x.idioma} className="pf-item pf-item-s"><div><b>{x.idioma}</b><small>{NIVELES_IDIOMA[x.nivel] || x.nivel}</small></div></li>)}
        </ul>
      ) : (
        <div className="pf-vacio pf-vacio-i"><Logo Icono={Languages} /><p>¿Lees artículos en inglés o atiendes en otro idioma? <button type="button" className="pf-enl" onClick={alEditar}>Agregar idiomas</button></p></div>
      )}
    </Tarjeta>
  );
}
