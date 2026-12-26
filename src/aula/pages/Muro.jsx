/**
 * El muro: la red profesional de la comunidad.
 *
 * «Para ti» lo ordena el algoritmo del servidor (lib/aula/feed.js) y cada
 * publicación dice por qué aparece; «Siguiendo» y «Recientes» van en
 * orden de llegada. Al lado, lo que invita a participar: tus cifras de la
 * semana, la idea de la semana, preguntas que esperan respuesta, colegas
 * para seguir y salas.
 */
import { useNombre } from '../components/AyudaWhatsApp';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight, ArrowUp, BarChart3, Bookmark, CircleHelp, Compass, Flame, MessageCircle, ShieldCheck, Sparkles, UserPlus, Users,
} from 'lucide-react';
import { del, fileUrl, get, post, put } from '../api';
import Compositor from '../comunidad/Compositor';
import PublicacionBase from '../comunidad/Publicacion';
import { Avatar, Carga, cx, haceCuanto, Opciones, Pestanas, Vacio } from '../comunidad/piezas';
import { AREAS_MURO, compacto, useVistas } from '../comunidad/red';
import Repaso from '../comunidad/Repaso';
import { useAsync } from '../hooks';
import { plural } from '../labels';
import { ConfirmDialog } from '../ui/Dialog';
import { useToast } from '../ui/Toast';
import '../aula-red.css';

export const Publicacion = PublicacionBase;

const ORDENES = [['para-ti', 'Para ti'], ['siguiendo', 'Siguiendo'], ['recientes', 'Recientes']];
const FILTROS = [['', 'Todas las áreas'], ...AREAS_MURO];
const CADA = 60_000;

/* ── Columna lateral ──────────────────────────────────────── */

function TarjetaYo({ yo, racha }) {
  return (
    <section className="cd rs-yo" aria-label="Tu actividad">
      <div className={cx('rs-yoc', !yo.portada && 'v')} aria-hidden="true">{yo.portada && <img src={fileUrl(yo.portada)} alt="" width="1584" height="396" />}</div>
      <Link className="rs-yoh" to="/aula/perfil">
        <Avatar iniciales={yo.iniciales} foto={yo.foto} tam={72} />
        <div><b>{yo.nombre}</b><small>{yo.titular || 'Agrega tu titular en tu perfil'}</small></div>
      </Link>
      <dl className="rs-yod">
        <div><dt>Seguidores</dt><dd>{compacto(yo.seguidores)}</dd></div>
        <div><dt>Siguiendo</dt><dd>{compacto(yo.siguiendo)}</dd></div>
        <div><dt>Publicaciones</dt><dd>{compacto(yo.publicaciones)}</dd></div>
      </dl>
      <ul className="rs-yon" aria-label="Tus estadísticas de los últimos 7 días">
        <li><Link to="/aula/muro/estadisticas?ver=visitas&dias=7"><span>Visitas a tu perfil</span><b>{compacto(yo.visitas7)}</b></Link></li>
        <li><Link to="/aula/muro/estadisticas?dias=7"><span>Impresiones de tus publicaciones</span><b>{compacto(yo.impresiones7)}</b></Link></li>
      </ul>
      <Link className="rs-yoa" to="/aula/muro/estadisticas"><BarChart3 className="i" aria-hidden="true" />Ver todas tus estadísticas<ArrowRight className="i" aria-hidden="true" /></Link>
      {racha.semanas > 0 && (
        <p className={cx('rs-racha', !racha.estaSemana && 'riesgo')}>
          <Flame className="i" aria-hidden="true" />
          {racha.estaSemana && racha.semanas === 1
            ? 'Publicaste esta semana. Vuelve la próxima y empiezas una racha.'
            : racha.estaSemana
              ? `Racha de ${racha.semanas} semanas publicando.`
              : `Tu racha de ${plural(racha.semanas, 'semana')} sigue si publicas esta semana.`}
        </p>
      )}
      {!yo.perfilVisible && <Link className="lk" to="/aula/perfil">Activa tu perfil para que te encuentren<ArrowRight className="i" aria-hidden="true" /></Link>}
    </section>
  );
}

function IdeaDeLaSemana({ tema, alUsar }) {
  return (
    <section className="cd rs-idea-c">
      <span className="lb"><Sparkles className="i" aria-hidden="true" />Idea de la semana · {tema.areaNombre}</span>
      <p>{tema.texto}</p>
      <button type="button" className="btn o" onClick={alUsar}>Publicar sobre esto</button>
    </section>
  );
}

function PreguntasAbiertas({ preguntas }) {
  if (!preguntas.length) return null;
  return (
    <section className="cd">
      <h2>Ayuda a un colega</h2>
      <ul className="rs-pq">
        {preguntas.map((q) => (
          <li key={q.id}>
            <Link to={`/aula/muro?p=${q.id}`}><CircleHelp className="i" aria-hidden="true" /><span><b>{q.cuerpo}</b>
              <small>{[q.area !== 'general' && q.areaNombre, q.respuestas ? plural(q.respuestas, 'respuesta') : 'Sin respuestas', haceCuanto(q.creadaEl)].filter(Boolean).join(' · ')}</small></span></Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Sugerencias({ personas, alSeguir }) {
  if (!personas.length) return null;
  return (
    <section className="cd">
      <h2>Colegas que podrías seguir</h2>
      <ul className="rs-sug">
        {personas.map((p) => (
          <li key={p.id}>
            <Avatar iniciales={p.iniciales} foto={p.foto} tam={44} />
            <Link to={`/aula/perfil/${p.id}?origen=sugerencias`}><b>{p.nombre}</b><small>{p.titular || p.motivo}</small>{p.titular && <small className="rs-mot">{p.motivo}</small>}</Link>
            <button type="button" className="rs-seguir b" onClick={() => alSeguir(p)} aria-label={`Seguir a ${p.nombre}`}><UserPlus className="i" aria-hidden="true" />Seguir</button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SalasParaTi({ salas }) {
  if (!salas.length) return null;
  return (
    <section className="cd"><h2>Salas para ti</h2>
      <ul className="mm sl2">{salas.map((s) => (
        <li key={s.id}><img src={s.imagen || '/img/aula/salas-de-estudio.webp'} width="640" height="360" loading="lazy" alt="" />
          <Link to={s.soyMiembro ? `/aula/salas/${s.id}` : '/aula/salas'}><b>{s.nombre}</b><span>{[s.areaNombre, s.mensajes7 ? plural(s.mensajes7, 'mensaje') + ' esta semana' : null].filter(Boolean).join(' · ')}</span></Link></li>
      ))}</ul>
      <Link className="lk" to="/aula/salas">Ver todas las salas<ArrowRight className="i" aria-hidden="true" /></Link>
    </section>
  );
}

/* ── La página ────────────────────────────────────────────── */

export default function Muro() {
  const nombre = useNombre();
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const una = /^\d+$/.test(params.get('p') || '') ? params.get('p') : null;
  const pedidoArea = params.get('area') || '';
  const guardados = params.get('ver') === 'guardados' || pedidoArea === 'guardados';
  const area = AREAS_MURO.some(([c]) => c === pedidoArea) ? pedidoArea : '';
  const orden = ORDENES.some(([c]) => c === params.get('orden')) ? params.get('orden') : 'para-ti';
  const [muro, setMuro] = useState({ data: undefined, error: null });
  const [cargandoMas, setCargandoMas] = useState(false);
  const [quitar, setQuitar] = useState(null);
  const [reporte, setReporte] = useState(null);
  const [nuevas, setNuevas] = useState(0);
  // «Crear una publicación» desde el perfil llega con ?publicar=1 y abre el compositor.
  const [abrirCon, setAbrirCon] = useState(() => (params.get('publicar') === '1' ? { tipo: 'publicacion' } : null));
  const inicio = useAsync(({ signal }) => get('/red/inicio', { signal }), []);
  const semana = useAsync(({ signal }) => get('/perfil/semana', { signal }), []);
  const perfil = useAsync(({ signal }) => get('/perfil', { signal }), []);
  const turno = useRef(0);
  const arriba = useRef(null);
  const refVista = useVistas(una ? 'enlace' : orden);

  const cambiarParams = (cambios) => {
    const q = new URLSearchParams(params);
    q.delete('p');
    Object.entries(cambios).forEach(([k, v]) => (v ? q.set(k, v) : q.delete(k)));
    if (q.get('area') === 'guardados') q.delete('area');
    setParams(q);
  };

  const pedir = useCallback(async (cursor) => {
    const mio = ++turno.current;
    const q = new URLSearchParams();
    if (guardados) q.set('filtro', 'guardados');
    else { q.set('orden', orden); if (area) q.set('area', area); }
    if (cursor) q.set('cursor', cursor);
    if (!cursor) { setMuro({ data: undefined, error: null }); setNuevas(0); }
    try {
      const r = una && !cursor ? { items: [await get(`/muro/${una}`)], siguiente: null } : await get(`/muro?${q}`);
      if (mio !== turno.current) return;
      setMuro((m) => {
        if (!cursor) return { data: r, error: null };
        // «Para ti» puede repetir alguna al cambiar el orden entre páginas: se descarta.
        const ya = new Set(m.data.items.map((x) => x.id));
        return { data: { items: [...m.data.items, ...r.items.filter((x) => !ya.has(x.id))], siguiente: r.siguiente }, error: null };
      });
    } catch (error) {
      if (mio !== turno.current) return;
      if (cursor) toast.error(error.message); else setMuro({ data: undefined, error });
    }
    setCargandoMas(false);
  }, [area, guardados, orden, una, toast]);
  useEffect(() => { pedir(); }, [pedir]);

  // Publicaciones nuevas mientras lees: se avisa, no se mueve la pantalla.
  const masNueva = muro.data?.items.reduce((max, x) => Math.max(max, x.id), 0) || 0;
  useEffect(() => {
    if (una || guardados || !masNueva) return undefined;
    const id = setInterval(() => {
      if (document.hidden) return;
      get(`/muro/nuevas?despues=${masNueva}`).then((r) => setNuevas(r.nuevas)).catch(() => {});
    }, CADA);
    return () => clearInterval(id);
  }, [masNueva, una, guardados]);

  const conItems = (fn) => setMuro((m) => (m.data ? { ...m, data: { ...m.data, items: fn(m.data.items) } } : m));
  const cambiar = (p) => conItems((items) => items.map((x) => (x.id === p.id ? p : x)));
  const publicada = (nueva) => {
    if (una || guardados || (area && area !== nueva.area) || orden === 'siguiendo') { cambiarParams({ orden: 'recientes', area: '', ver: '' }); return; }
    conItems((items) => [nueva, ...items]);
    inicio.reload();
  };
  const seguir = async (autor) => {
    try {
      await put(`/red/seguir/${autor.id}`, { activo: true });
      conItems((items) => items.map((x) => (x.autor.id === autor.id ? { ...x, sigoAutor: true } : x)));
      inicio.setData((d) => (d ? { ...d, sugerencias: d.sugerencias.filter((s) => s.id !== autor.id), yo: { ...d.yo, siguiendo: d.yo.siguiendo + 1 } } : d));
      toast.success(`Ahora sigues a ${autor.nombre}. Verás primero lo que publique.`);
    } catch (e) { toast.error(e.message); }
  };
  const ocultada = (pub) => {
    conItems((items) => items.filter((x) => x.id !== pub.id));
    toast.success('Listo. Verás menos publicaciones como esta.');
  };
  const verNuevas = () => { arriba.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); pedir(); };
  const usarIdea = () => {
    setAbrirCon({ tipo: 'publicacion', texto: `${datos.tema.texto}\n\n`, vez: Date.now() });
    arriba.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const datos = inicio.data;

  return (
    <main className="bd rs-muro">
      <section className="hi" ref={arriba}><div><h1>Muro</h1><p>{nombre ? `Hola, ${nombre}. ` : ''}Cuéntales a tus colegas qué estás aprendiendo o pregúntales lo que necesites.</p></div></section>
      <div className="c2">
        <div className="cl">
          {una ? <Link className="lk" to="/aula/muro">Ver todo el muro<ArrowRight className="i" aria-hidden="true" /></Link> : (
            <>
              <Compositor alPublicar={publicada} areaInicial={area} idea={datos?.tema.texto || ''} abrirCon={abrirCon} />
              <div className="rs-orden">
                <Pestanas etiqueta="Orden del muro" items={ORDENES} activa={orden} alCambiar={(o) => cambiarParams({ orden: o === 'para-ti' ? '' : o, ver: '' })} />
                <button type="button" className={cx('rs-guard', guardados && 'on')} aria-pressed={guardados} onClick={() => cambiarParams({ ver: guardados ? '' : 'guardados', area: '' })}><Bookmark className="i" aria-hidden="true" />Guardados</button>
              </div>
              {!guardados && <Opciones etiqueta="Filtrar por área" items={FILTROS} valor={area} alCambiar={(a) => cambiarParams({ area: a })} />}
              {orden === 'para-ti' && !guardados && <p className="rs-expl"><Compass className="i" aria-hidden="true" />Ordenado por lo que te sirve: a quién sigues, tus áreas, preguntas que esperan respuesta y lo que más ayuda a tus colegas. Cada publicación dice por qué la ves.</p>}
            </>
          )}
          {nuevas > 0 && <button type="button" className="rs-nuevas" onClick={verNuevas}><ArrowUp className="i" aria-hidden="true" />{nuevas === 1 ? 'Hay 1 publicación nueva' : `Hay ${nuevas} publicaciones nuevas`}</button>}
          <Carga estado={{ ...muro, reload: () => pedir() }} etiqueta="Cargando el muro" filas={4}>
            {({ items, siguiente }) => (
              <>
                {items.map((p) => (
                  <Publicacion
                    key={p.id} pub={p} abierta={Boolean(una)} refVista={refVista}
                    alCambiar={cambiar} alQuitar={setQuitar} alReportar={setReporte} alOcultar={ocultada}
                    alCompartir={(n) => conItems((l) => [n, ...l])} alSeguir={seguir}
                  />
                ))}
                {!items.length && (guardados
                  ? <Vacio icono={Bookmark} titulo="No has guardado publicaciones">Toca «Guardar» en una publicación para encontrarla aquí.</Vacio>
                  : orden === 'siguiendo'
                    ? <Vacio icono={Users} titulo="Todavía no sigues a nadie" accion={<button type="button" className="btn o" onClick={() => cambiarParams({ orden: '' })}>Ver «Para ti»</button>}>Sigue a colegas desde sus publicaciones o desde la columna de la derecha, y aquí verás lo que compartan.</Vacio>
                    : <Vacio icono={MessageCircle} titulo="Aquí empieza la conversación">Todavía nadie ha publicado{area ? ' en esta área' : ''}. Haz la primera pregunta o comparte una foto de lo que estás estudiando.</Vacio>)}
                {siguiente && <button type="button" className="btn o" disabled={cargandoMas} onClick={() => { setCargandoMas(true); pedir(siguiente); }}>{cargandoMas ? 'Cargando…' : 'Ver más publicaciones'}</button>}
              </>
            )}
          </Carga>
        </div>
        <aside className="rl" aria-label="Tu red">
          {datos && <TarjetaYo yo={datos.yo} racha={datos.racha} />}
          {datos && !una && <IdeaDeLaSemana tema={datos.tema} alUsar={usarIdea} />}
          {datos && <PreguntasAbiertas preguntas={datos.preguntas} />}
          {datos && <Sugerencias personas={datos.sugerencias} alSeguir={seguir} />}
          {semana.data && (perfil.data || perfil.error) && <Repaso repaso={semana.data.repaso} carrera={perfil.data?.perfil.carreraObjetivo} />}
          {datos && <SalasParaTi salas={datos.salas} />}
          <section className="cd rg2"><h2>Reglas claras</h2>
            <ul className="ck">{['Sin datos ni fotos de pacientes', 'Sin ventas agresivas', 'Sin consejos que reemplacen al equipo de salud'].map((t) => <li key={t} className="ok"><ShieldCheck className="i" aria-hidden="true" />{t}</li>)}</ul>
          </section>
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
