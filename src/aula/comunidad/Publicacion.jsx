/**
 * Una publicación del muro: quién la escribió y por qué la ves, el texto,
 * las fotos o el PDF, lo compartido, las reacciones, las respuestas en
 * hilo y, para quien la escribió, sus cifras.
 */
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, BarChart3, Bookmark, Check, ChevronDown, ChevronLeft, ChevronRight, CircleCheck, Copy, Download, Eye, EyeOff,
  FileText, Flag, Link2, MessageCircle, MoreHorizontal, Pencil, Repeat2, Send, Trash2, UserCheck, UserPlus,
} from 'lucide-react';
import { del, fileUrl, get, patch, post, put } from '../api';
import { fmtBytes, plural } from '../labels';
import { useAulaSession } from '../session';
import { Modal } from '../ui/Dialog';
import { useToast } from '../ui/Toast';
import { Avatar, Carga, ConEnlaces, cx, Falla, haceCuanto, inicialesDe, useAccion } from './piezas';
import { anotarApertura, compacto, REACCIONES, reaccionDe, textoDelMotivo } from './red';

const PdfViewer = lazy(() => import('../blocks/PdfViewer'));

const NOMBRE_TIPO = { publicacion: null, pregunta: 'Pregunta', caso: 'Caso', recurso: 'Recurso', encuesta: 'Encuesta' };
const LARGO = 420;

const Persona = ({ autor, children }) => (autor.id && !autor.yo ? <Link to={`/aula/perfil/${autor.id}`}>{children}</Link> : children);

/* ── Texto con «ver más» ──────────────────────────────────── */

function Texto({ pub }) {
  const [entero, setEntero] = useState(false);
  if (!pub.cuerpo) return null;
  if (pub.fondo) return <p className={cx('rs-fondo', pub.fondo)}>{pub.cuerpo}</p>;
  const largo = pub.cuerpo.length > LARGO || pub.cuerpo.split('\n').length > 7;
  const visible = !largo || entero ? pub.cuerpo : `${pub.cuerpo.slice(0, LARGO).replace(/\s+\S*$/, '')}…`;
  return (
    <p className="px rs-px">
      <ConEnlaces texto={visible} />
      {largo && !entero && <> <button type="button" className="rs-mas" onClick={() => { setEntero(true); anotarApertura(pub); }}>ver más</button></>}
    </p>
  );
}

/* ── Fotos ────────────────────────────────────────────────── */

function Visor({ fotos, inicio, alCerrar }) {
  const [i, setI] = useState(inicio);
  const f = fotos[i];
  useEffect(() => {
    const tecla = (e) => {
      if (e.key === 'ArrowRight') setI((x) => Math.min(fotos.length - 1, x + 1));
      if (e.key === 'ArrowLeft') setI((x) => Math.max(0, x - 1));
    };
    document.addEventListener('keydown', tecla);
    return () => document.removeEventListener('keydown', tecla);
  }, [fotos.length]);
  return (
    <Modal open onClose={alCerrar} size="xl" title={fotos.length > 1 ? `Foto ${i + 1} de ${fotos.length}` : 'Foto'} description={f.alt || undefined}>
      <div className="rs-visor">
        <img src={fileUrl(f.fileId)} alt={f.alt || ''} />
        {fotos.length > 1 && (
          <>
            <button type="button" className="ant" aria-label="Foto anterior" disabled={i === 0} onClick={() => setI(i - 1)}><ChevronLeft aria-hidden="true" /></button>
            <button type="button" className="sig" aria-label="Foto siguiente" disabled={i === fotos.length - 1} onClick={() => setI(i + 1)}><ChevronRight aria-hidden="true" /></button>
          </>
        )}
      </div>
    </Modal>
  );
}

function Fotos({ pub, fotos }) {
  const [abierta, setAbierta] = useState(null);
  const n = fotos.length;
  const vistas = fotos.slice(0, 4);
  return (
    <>
      <div className={cx('rs-fotos', `n${Math.min(n, 4)}`)}>
        {vistas.map((f, k) => (
          <button key={f.id} type="button" onClick={() => { setAbierta(k); anotarApertura(pub); }} aria-label={f.alt ? `Ver foto: ${f.alt}` : `Ver foto ${k + 1} de ${n}`}>
            <img src={fileUrl(f.fileId)} alt={f.alt || ''} loading="lazy" decoding="async" />
            {k === 3 && n > 4 && <span className="rs-masfotos">+{n - 4}</span>}
          </button>
        ))}
      </div>
      {abierta !== null && <Visor fotos={fotos} inicio={abierta} alCerrar={() => setAbierta(null)} />}
    </>
  );
}

/* ── PDF ──────────────────────────────────────────────────── */

function Documento({ pub, doc }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <div className="rs-doc">
      <div className="rs-doch">
        <FileText className="i" aria-hidden="true" />
        <span><b>{doc.nombre}</b><small>PDF · {fmtBytes(doc.tamano)}</small></span>
        <a className="rs-ib" href={fileUrl(doc.fileId, { download: true })} onClick={() => anotarApertura(pub)} aria-label={`Descargar ${doc.nombre}`}><Download className="i" aria-hidden="true" /></a>
        <button type="button" className="btn o" aria-expanded={abierto} onClick={() => { setAbierto((v) => !v); if (!abierto) anotarApertura(pub); }}>
          {abierto ? 'Cerrar' : 'Ver el documento'}
        </button>
      </div>
      {abierto && (
        <div className="rs-docv">
          <Suspense fallback={<div className="espera" role="status"><span className="sr-only">Abriendo el documento</span><span /></div>}>
            <PdfViewer fileId={doc.fileId} title={doc.nombre} canDownload mode="presentacion" />
          </Suspense>
        </div>
      )}
    </div>
  );
}

function Adjuntos({ pub }) {
  const fotos = pub.adjuntos.filter((a) => a.clase === 'imagen');
  const doc = pub.adjuntos.find((a) => a.clase === 'pdf');
  return (
    <>
      {fotos.length > 0 && <Fotos pub={pub} fotos={fotos} />}
      {doc && <Documento pub={pub} doc={doc} />}
    </>
  );
}

/* ── Lo compartido ────────────────────────────────────────── */

function Compartida({ pub }) {
  if (pub.retirada) return <div className="rs-comp-orig vacio">La publicación original ya no está disponible.</div>;
  return (
    <div className="rs-comp-orig">
      <header>
        <Avatar iniciales={pub.autor.iniciales} tam={36} />
        <div><b><Persona autor={pub.autor}>{pub.autor.nombre}</Persona></b><small>{[pub.autor.detalle, haceCuanto(pub.creadaEl)].filter(Boolean).join(' · ')}</small></div>
      </header>
      <Texto pub={pub} />
      {pub.adjuntos.length > 0 && <Adjuntos pub={pub} />}
      <Link className="lk" to={`/aula/muro?p=${pub.id}`}>Ver la publicación original<ArrowRight className="i" aria-hidden="true" /></Link>
    </div>
  );
}

/* ── Reacciones ───────────────────────────────────────────── */

function Reaccionar({ pub, alReaccionar }) {
  const [abierto, setAbierto] = useState(false);
  const espera = useRef(null);
  const mia = pub.reacciones.mia ? reaccionDe(pub.reacciones.mia) : null;
  const Icono = mia ? mia.Icono : REACCIONES[0].Icono;
  const elegir = (clave) => { setAbierto(false); alReaccionar(clave, !(pub.reacciones.mia === clave)); };
  const abrirLuego = () => { clearTimeout(espera.current); espera.current = setTimeout(() => setAbierto(true), 450); };
  const cerrarLuego = () => { clearTimeout(espera.current); espera.current = setTimeout(() => setAbierto(false), 300); };
  useEffect(() => () => clearTimeout(espera.current), []);
  return (
    <div className="rs-reac" onMouseEnter={abrirLuego} onMouseLeave={cerrarLuego}>
      <button type="button" className={cx('re', mia && 'on')} style={mia ? { color: mia.tinta } : undefined} aria-pressed={Boolean(mia)}
        onClick={() => elegir(pub.reacciones.mia || 'sirve')}
        onTouchStart={abrirLuego} onTouchEnd={() => clearTimeout(espera.current)}>
        <Icono className="i" aria-hidden="true" />{mia ? mia.texto : 'Me sirve'}
      </button>
      <button type="button" className="re rs-elegir" aria-label="Elegir otra reacción" aria-expanded={abierto} onClick={() => setAbierto((v) => !v)}><ChevronDown className="i" aria-hidden="true" /></button>
      {abierto && (
        <div className="rs-picker" role="menu" aria-label="Reacciones">
          {REACCIONES.map((r) => (
            <button key={r.clave} type="button" role="menuitemradio" aria-checked={pub.reacciones.mia === r.clave} title={r.texto}
              className={cx(pub.reacciones.mia === r.clave && 'on')} style={{ '--c': r.color }} onClick={() => elegir(r.clave)}>
              <r.Icono aria-hidden="true" /><span>{r.texto}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ResumenReacciones({ pub }) {
  const top = REACCIONES.filter((r) => pub.reacciones.tipos[r.clave] > 0)
    .sort((a, b) => pub.reacciones.tipos[b.clave] - pub.reacciones.tipos[a.clave]).slice(0, 3);
  if (!pub.reacciones.total && !pub.respuestas && !pub.compartidos && pub.alcance === null) return null;
  const detalle = REACCIONES.filter((r) => pub.reacciones.tipos[r.clave]).map((r) => `${r.texto}: ${pub.reacciones.tipos[r.clave]}`).join(', ');
  return (
    <div className="rs-resumen">
      {pub.reacciones.total > 0 && (
        <span className="rs-ic" title={detalle} aria-label={`${plural(pub.reacciones.total, 'reacción', 'reacciones')}: ${detalle}`}>
          {top.map((r) => <i key={r.clave} style={{ background: r.color }}><r.Icono aria-hidden="true" /></i>)}
          <b>{compacto(pub.reacciones.total)}</b>
        </span>
      )}
      <span className="rs-cifras">
        {pub.respuestas > 0 && <span>{plural(pub.respuestas, 'respuesta')}</span>}
        {pub.compartidos > 0 && <span>{plural(pub.compartidos, 'vez compartida', 'veces compartida')}</span>}
      </span>
    </div>
  );
}

/* ── Respuestas en hilo ───────────────────────────────────── */

function Respuesta({ r, pub, hijas = [], alSirve, alResponder, alQuitar, alReportar, alResolver, ocupado }) {
  const { user } = useAulaSession();
  const puedeResolver = pub.autor.yo && (pub.tipo === 'pregunta' || pub.tipo === 'caso') && !r.autor.yo && !r.respuestaA;
  return (
    <div className={cx('rs-r', r.laQueResolvio && 'resolvio')}>
      <div className="c1"><Avatar iniciales={r.autor.iniciales} tam={r.respuestaA ? 32 : 38} />
        <div className="gl">
          {r.laQueResolvio && <span className="rs-sello"><CircleCheck className="i" aria-hidden="true" />Resolvió la pregunta</span>}
          <p><b><Persona autor={r.autor}>{r.autor.nombre}</Persona>{r.autor.detalle && <small> · {r.autor.detalle}</small>}</b><ConEnlaces texto={r.cuerpo} /></p>
          <small className="rs-racc">
            {haceCuanto(r.creadaEl)}
            <button type="button" className={cx(r.meSirve && 'on')} aria-pressed={r.meSirve} onClick={() => alSirve(r)} disabled={ocupado}>Me sirve{r.sirve > 0 && ` · ${r.sirve}`}</button>
            <button type="button" onClick={() => alResponder(r)}>Responder</button>
            {puedeResolver && <button type="button" onClick={() => alResolver(r.laQueResolvio ? null : r)} disabled={ocupado}>{r.laQueResolvio ? 'Quitar la marca' : 'Marcar como la respuesta'}</button>}
            {r.autor.yo || user.role === 'admin'
              ? <button type="button" onClick={() => alQuitar(r)} disabled={ocupado}>Borrar</button>
              : <button type="button" onClick={() => alReportar(`/muro/respuestas/${r.id}/reporte`)}>Reportar</button>}
          </small>
        </div>
      </div>
      {hijas.length > 0 && (
        <div className="rs-hilo">
          {hijas.map((h) => <Respuesta key={h.id} r={h} pub={pub} alSirve={alSirve} alResponder={alResponder} alQuitar={alQuitar} alReportar={alReportar} alResolver={alResolver} ocupado={ocupado} />)}
        </div>
      )}
    </div>
  );
}

function Respuestas({ pub, alContar, alReportar, alCambiar }) {
  const { user } = useAulaSession();
  const lista = useRespuestas(pub.id);
  const [texto, setTexto] = useState('');
  const [a, setA] = useState(null);
  const caja = useRef(null);
  const { ocupado, error, correr } = useAccion();
  const poner = (items) => { lista.setData({ items }); alContar(items.length); };
  const responder = (e) => {
    e.preventDefault();
    if (!texto.trim()) return;
    correr(async () => {
      const r = await post(`/muro/${pub.id}/respuestas`, { cuerpo: texto.trim(), ...(a ? { respuestaA: a.id } : {}) });
      setTexto(''); setA(null); poner(r.items);
    });
  };
  const sirve = (r) => correr(async () => { poner((await put(`/muro/respuestas/${r.id}/sirve`, { activo: !r.meSirve })).items); });
  const quitar = (r) => correr(async () => { await del(`/muro/respuestas/${r.id}`); poner(lista.data.items.filter((x) => x.id !== r.id && x.respuestaA !== r.id)); });
  const resolver = (r) => correr(async () => {
    alCambiar(await put(`/muro/${pub.id}/resuelta`, { respuestaId: r ? r.id : null }));
    poner(lista.data.items.map((x) => ({ ...x, laQueResolvio: Boolean(r) && x.id === r.id })));
  });
  const contestar = (r) => { setA(r.respuestaA ? lista.data.items.find((x) => x.id === r.respuestaA) || r : r); setTimeout(() => caja.current?.focus(), 0); };

  return (
    <div className="cs rs-cs">
      <Carga estado={lista} etiqueta="Cargando las respuestas" filas={1}>
        {({ items }) => {
          const arriba = items.filter((r) => !r.respuestaA);
          // La que resolvió va primero.
          arriba.sort((x, y) => Number(y.laQueResolvio) - Number(x.laQueResolvio) || x.id - y.id);
          return arriba.map((r) => (
            <Respuesta key={r.id} r={r} pub={pub} hijas={items.filter((h) => h.respuestaA === r.id)} ocupado={ocupado}
              alSirve={sirve} alResponder={contestar} alQuitar={quitar} alReportar={alReportar} alResolver={resolver} />
          ));
        }}
      </Carga>
      <form className="c1" onSubmit={responder}><Avatar iniciales={inicialesDe(user)} tam={38} />
        <div className="rs-escribe">
          {a && <small className="rs-a">Respondes a {a.autor.nombre} <button type="button" onClick={() => setA(null)}>Cancelar</button></small>}
          <div className="fld"><input ref={caja} aria-label={a ? `Responder a ${a.autor.nombre}` : 'Escribe una respuesta'} placeholder={a ? `Responder a ${a.autor.nombre}` : 'Escribe una respuesta'} maxLength={1000} value={texto} onChange={(e) => setTexto(e.target.value)} /><button className="go" type="submit" aria-label="Enviar respuesta" disabled={ocupado}><Send className="i" aria-hidden="true" /></button></div>
        </div>
      </form>
      <Falla>{error}</Falla>
    </div>
  );
}

/** Las respuestas de una publicación; se vuelven a pedir si cambia la publicación. */
function useRespuestas(id) {
  const [estado, setEstado] = useState({ data: undefined, error: null });
  const [vuelta, setVuelta] = useState(0);
  useEffect(() => {
    const ctl = new AbortController();
    setEstado({ data: undefined, error: null });
    get(`/muro/${id}/respuestas`, { signal: ctl.signal }).then((data) => setEstado({ data, error: null })).catch((error) => { if (error?.name !== 'AbortError') setEstado({ data: undefined, error }); });
    return () => ctl.abort();
  }, [id, vuelta]);
  return { ...estado, reload: () => setVuelta((v) => v + 1), setData: (data) => setEstado({ data, error: null }) };
}

/* ── Cifras para quien publicó ────────────────────────────── */

function Cifras({ pub }) {
  const [datos, setDatos] = useState({ data: undefined, error: null });
  useEffect(() => {
    get(`/muro/${pub.id}/estadisticas`).then((data) => setDatos({ data, error: null })).catch((error) => setDatos({ data: undefined, error }));
  }, [pub.id, pub.reacciones.total, pub.respuestas]);
  return (
    <div className="rs-cifr">
      <Carga estado={{ ...datos, reload: () => {} }} etiqueta="Cargando las cifras" filas={1}>
        {(s) => (
          <>
            <dl>
              <div><dt>Personas alcanzadas</dt><dd>{compacto(s.alcance)}</dd></div>
              <div><dt>Impresiones</dt><dd>{compacto(s.impresiones)}</dd></div>
              <div><dt>Interacciones</dt><dd>{compacto(s.interacciones)}</dd></div>
              <div><dt>Tasa de interacción</dt><dd>{s.tasa === null ? '—' : `${String(s.tasa).replace('.', ',')} %`}</dd></div>
              <div><dt>Abrieron fotos o PDF</dt><dd>{compacto(s.abrieron)}</dd></div>
              <div><dt>Seguidores ganados</dt><dd>{compacto(s.seguidoresGanados)}</dd></div>
            </dl>
            {s.audiencia && <p className="rs-aud"><b>Quién la vio:</b> {s.audiencia.map((g) => `${g.nombre} ${String(g.pct).replace('.', ',')} %`).join(' · ')}</p>}
            <Link className="lk" to={`/aula/muro/estadisticas?p=${pub.id}`}>Ver todas mis estadísticas<ArrowRight className="i" aria-hidden="true" /></Link>
          </>
        )}
      </Carga>
    </div>
  );
}

/* ── Compartir ────────────────────────────────────────────── */

function Compartir({ pub, alCerrar, alCompartir }) {
  const toast = useToast();
  const [texto, setTexto] = useState('');
  const { ocupado, error, correr } = useAccion();
  const original = pub.compartida && !pub.compartida.retirada ? pub.compartida : pub;
  const enlace = `${window.location.origin}/aula/muro?p=${original.id}`;
  const copiar = async () => {
    try { await navigator.clipboard.writeText(enlace); toast.success('Enlace copiado. Solo lo abre quien tiene cuenta en el aula.'); } catch { toast.error('No pudimos copiar el enlace.'); }
  };
  const compartir = () => correr(async () => {
    const nueva = await post('/muro', { compartir: original.id, ...(texto.trim() ? { cuerpo: texto.trim() } : {}) });
    toast.success('Compartido en tu muro.');
    alCompartir(nueva);
    alCerrar();
  });
  return (
    <Modal open onClose={alCerrar} title="Compartir" description="Tus seguidores lo verán con tu comentario."
      footer={(
        <>
          <button type="button" className="rs-btn o" onClick={copiar}><Copy className="i" aria-hidden="true" />Copiar enlace</button>
          <button type="button" className="rs-btn g" onClick={compartir} disabled={ocupado}><Repeat2 className="i" aria-hidden="true" />{ocupado ? 'Compartiendo…' : 'Compartir ahora'}</button>
        </>
      )}>
      <label className="rs-lbl" htmlFor={`com-${pub.id}`}>Agrega un comentario (opcional)</label>
      <textarea id={`com-${pub.id}`} className="rs-ta" rows={3} maxLength={3000} placeholder="¿Por qué le sirve esto a tus colegas?" value={texto} onChange={(e) => setTexto(e.target.value)} data-autofocus />
      <div className="rs-prev"><b>{original.autor.nombre}</b><p>{(original.cuerpo || (original.adjuntos.length ? 'Fotos o documento' : '')).slice(0, 220)}</p></div>
      {error && <p className="rs-errm" role="alert">{error}</p>}
    </Modal>
  );
}

/* ── La publicación ───────────────────────────────────────── */

export default function Publicacion({
  pub, abierta = false, alCambiar, alQuitar, alReportar, alOcultar, alCompartir, alSeguir, refVista,
}) {
  const { user } = useAulaSession();
  const toast = useToast();
  const [respondiendo, setRespondiendo] = useState(abierta);
  const [menu, setMenu] = useState(false);
  const [cifras, setCifras] = useState(false);
  const [compartiendo, setCompartiendo] = useState(false);
  const [editando, setEditando] = useState(null);
  const { error, setError, correr, ocupado } = useAccion();
  const poner = (cambios) => alCambiar({ ...pub, ...cambios });
  const motivo = textoDelMotivo(pub);

  // Se ve al instante; si el servidor no lo acepta, vuelve como estaba.
  const optimista = async (cambios, pedir) => {
    const antes = pub; setError(''); poner(cambios);
    try { alCambiar(await pedir()); } catch (e) { alCambiar(antes); setError(e.message); }
  };
  const reaccionar = (tipo, activo) => {
    const tipos = { ...pub.reacciones.tipos };
    if (pub.reacciones.mia) tipos[pub.reacciones.mia] -= 1;
    if (activo) tipos[tipo] += 1;
    const total = Object.values(tipos).reduce((s, n) => s + n, 0);
    optimista(
      { reacciones: { total, tipos, mia: activo ? tipo : null }, sirve: tipos.sirve, meSirve: activo && tipo === 'sirve' },
      () => put(`/muro/${pub.id}/reaccion`, { tipo, activo }),
    );
  };
  const guardar = () => optimista({ guardado: !pub.guardado }, () => put(`/muro/${pub.id}/guardar`, { activo: !pub.guardado }));
  const votar = async (opcion) => { setError(''); try { alCambiar(await put(`/muro/${pub.id}/voto`, { opcion })); } catch (e) { setError(e.message); } };
  const editar = (e) => {
    e.preventDefault();
    correr(async () => { alCambiar(await patch(`/muro/${pub.id}`, { cuerpo: editando })); setEditando(null); toast.success('Publicación actualizada.'); });
  };
  const ocultar = () => correr(async () => { await put(`/muro/${pub.id}/ocultar`, { activo: true }); alOcultar?.(pub); });
  const copiar = async () => {
    setMenu(false);
    try { await navigator.clipboard.writeText(`${window.location.origin}/aula/muro?p=${pub.id}`); toast.success('Enlace copiado.'); } catch { toast.error('No pudimos copiar el enlace.'); }
  };
  const e = pub.encuesta;
  const c = pub.curso;
  const etiqueta = c && pub.tipo === 'recurso' ? 'Curso' : NOMBRE_TIPO[pub.tipo];
  const puedeSeguir = pub.autor.id && !pub.autor.yo && !pub.sigoAutor && alSeguir;

  return (
    <article className="cd po rs-po" data-pub={pub.id} ref={refVista} aria-labelledby={`pub-${pub.id}`}>
      {motivo && <p className="rs-motivo">{motivo}</p>}
      <header>
        <Avatar iniciales={pub.autor.iniciales} tam={50} />
        <div>
          <b id={`pub-${pub.id}`}><Persona autor={pub.autor}>{pub.autor.nombre}</Persona>
            {puedeSeguir && <button type="button" className="rs-seguir" onClick={() => alSeguir(pub.autor, true)}><UserPlus className="i" aria-hidden="true" />Seguir</button>}
            {pub.sigoAutor && !pub.autor.yo && <span className="rs-sigo"><UserCheck className="i" aria-hidden="true" />Siguiendo</span>}
          </b>
          <small>{[pub.autor.detalle, pub.area !== 'general' && pub.areaNombre, haceCuanto(pub.creadaEl), pub.editadaEl && 'editada'].filter(Boolean).join(' · ')}</small>
        </div>
        {etiqueta && <span className="lb">{etiqueta}</span>}
        {pub.resuelta && <span className="lb rs-ok"><Check className="i" aria-hidden="true" />Resuelta</span>}
        <div className="nt mas-op"><button type="button" className="re" aria-label="Más opciones" aria-expanded={menu} onClick={() => setMenu((v) => !v)} onBlur={(ev) => { if (!ev.currentTarget.parentNode.contains(ev.relatedTarget)) setMenu(false); }}><MoreHorizontal className="i" aria-hidden="true" /></button>
          {menu && (
            <div className="sug np menu-per">
              {pub.autor.yo && <button type="button" onClick={() => { setMenu(false); setCifras(true); }}><BarChart3 className="i" aria-hidden="true" />Ver las cifras</button>}
              {pub.autor.yo && pub.tipo !== 'encuesta' && <button type="button" onClick={() => { setMenu(false); setEditando(pub.cuerpo); }}><Pencil className="i" aria-hidden="true" />Editar el texto</button>}
              <button type="button" onClick={copiar}><Link2 className="i" aria-hidden="true" />Copiar el enlace</button>
              {!pub.autor.yo && alOcultar && <button type="button" onClick={() => { setMenu(false); ocultar(); }}><EyeOff className="i" aria-hidden="true" />No me interesa</button>}
              {(pub.autor.yo || user.role === 'admin') && <button type="button" onClick={() => { setMenu(false); alQuitar(pub); }}><Trash2 className="i" aria-hidden="true" />Borrar la publicación</button>}
              {!pub.autor.yo && <button type="button" onClick={() => { setMenu(false); alReportar(`/muro/${pub.id}/reporte`); }}><Flag className="i" aria-hidden="true" />Reportar</button>}
            </div>
          )}
        </div>
      </header>

      {editando !== null ? (
        <form className="rs-editar" onSubmit={editar}>
          <textarea className="rs-ta" rows={4} aria-label="Edita tu publicación" maxLength={pub.fondo ? 200 : 3000} value={editando} onChange={(ev) => setEditando(ev.target.value)} />
          <div className="rs-acc"><button type="button" className="btn o" onClick={() => setEditando(null)}>Cancelar</button><button className="btn g" disabled={ocupado}>{ocupado ? 'Guardando…' : 'Guardar'}</button></div>
        </form>
      ) : <Texto pub={pub} />}

      {pub.enlace && <p className="recurso"><Link2 className="i" aria-hidden="true" /><a className="enlace" href={pub.enlace} target="_blank" rel="noopener noreferrer nofollow" onClick={() => anotarApertura(pub)}>{pub.enlace.replace(/^https:\/\/(www\.)?/, '').slice(0, 90)}</a></p>}
      {pub.adjuntos.length > 0 && <Adjuntos pub={pub} />}
      {pub.compartida && <Compartida pub={pub.compartida} />}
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

      <ResumenReacciones pub={pub} />
      {pub.autor.yo && pub.alcance !== null && (
        <button type="button" className="rs-alcance" aria-expanded={cifras} onClick={() => setCifras((v) => !v)}>
          <Eye className="i" aria-hidden="true" />{pub.alcance ? `${plural(pub.alcance, 'colega')} la vieron` : 'Todavía nadie la ha visto'} · {cifras ? 'Ocultar cifras' : 'Ver cifras'}
        </button>
      )}
      {cifras && <Cifras pub={pub} />}

      <footer className="rs-pie">
        <Reaccionar pub={pub} alReaccionar={reaccionar} />
        <button type="button" className="re" aria-expanded={respondiendo} onClick={() => setRespondiendo((v) => !v)}><MessageCircle className="i" aria-hidden="true" />Responder</button>
        <button type="button" className="re" onClick={() => setCompartiendo(true)}><Repeat2 className="i" aria-hidden="true" />Compartir</button>
        <button type="button" className={cx('re', pub.guardado && 'on')} aria-pressed={pub.guardado} onClick={guardar}><Bookmark className="i" aria-hidden="true" />{pub.guardado ? 'Guardado' : 'Guardar'}</button>
      </footer>
      <Falla>{error}</Falla>
      {respondiendo && <Respuestas pub={pub} alContar={(respuestas) => poner({ respuestas })} alReportar={alReportar} alCambiar={alCambiar} />}
      {compartiendo && <Compartir pub={pub} alCerrar={() => setCompartiendo(false)} alCompartir={(n) => alCompartir?.(n)} />}
    </article>
  );
}
