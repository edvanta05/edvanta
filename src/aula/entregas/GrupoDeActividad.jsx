/**
 * La actividad con compañeros: la conversación y las entregas compartidas.
 *
 * La usan la página de la actividad y la vista del docente. Qué puede hacer
 * cada quien lo decide el servidor (api/lib/aula/actividad-grupo.js) y llega
 * en `puedo`; aquí solo se muestra.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Download, ExternalLink, Eye, MessageSquare, ThumbsUp } from 'lucide-react';
import { del, fileUrl, get, patch, post, put } from '../api';
import { useToast } from '../ui/Toast';
import { fmtBytes } from '../labels';
import Comentarios from '../../components/opiniones/Comentarios';
import { contar, fechaYHora } from './piezas';
import { DibujoArchivo } from './dibujos';
import './actividad.css';

export const rutaDelGrupo = (courseId, activityId) => `/me/courses/${courseId}/activities/${activityId}/grupo`;

const intentar = async (fn) => {
  try { return { ok: true, datos: await fn() }; } catch (err) { return { ok: false, error: err.message }; }
};

const BotonPublicar = ({ enviando = false, ...props }) => (
  <div className="ac-ir"><button type="submit" className="ac-b" {...props}>{enviando ? 'Publicando…' : 'Publicar'}</button></div>
);
const SinTitulo = () => null;

/** El hilo de la actividad (sin entregaId) o el de una entrega compartida. */
function Hilo({ base, entregaId = null, clave, puedo, placeholder, vacio, onCuenta }) {
  const toast = useToast();
  const cargar = useCallback(async (p) => {
    const r = await intentar(() => get(`${base}/comentarios?pagina=${p}${entregaId ? `&entrega=${entregaId}` : ''}`));
    if (r.ok) onCuenta?.(r.datos.total);
    return r;
  }, [base, entregaId, onCuenta]);
  return (
    <Comentarios
      donde={entregaId ? 'entrega' : 'actividad'}
      sitio={clave}
      titulo="Tu comentario"
      Titulo={SinTitulo}
      BotonEnviar={BotonPublicar}
      placeholder={placeholder}
      vacio={vacio}
      puedo={puedo}
      invitacion="Puedes leer la conversación, pero no publicar por ahora."
      cargar={cargar}
      publicar={(cuerpo, padreId) => intentar(() => post(`${base}/comentarios`, { cuerpo, padreId, entregaId }))}
      editar={(id, cuerpo) => intentar(() => patch(`${base}/comentarios/${id}`, { cuerpo }))}
      borrar={(id) => intentar(() => del(`${base}/comentarios/${id}`))}
      reportar={async (id) => {
        const r = await intentar(() => post(`${base}/comentarios/${id}/reportar`));
        if (r.ok) toast.success('Gracias. El equipo lo va a revisar.'); else toast.error(r.error);
        return r;
      }}
    />
  );
}

/** Un archivo en una línea: se abre aquí mismo (PDF e imágenes) o se descarga. */
export function Archivo({ archivo }) {
  const seVe = ['pdf', 'png', 'jpg', 'jpeg'].includes(archivo.extension);
  return (
    <div className="ac-ar">
      <DibujoArchivo extension={archivo.extension || /\.([a-z0-9]+)$/i.exec(archivo.nombre)?.[1]?.toLowerCase()} />
      <span>{archivo.nombre}{archivo.peso ? <small>{fmtBytes(archivo.peso)}</small> : null}</span>
      <div className="ac-ab">
        {seVe && <a href={fileUrl(archivo.id)} target="_blank" rel="noopener noreferrer"><Eye className="i" aria-hidden="true" />Ver</a>}
        <a href={fileUrl(archivo.id, { download: true })}><Download className="i" aria-hidden="true" />Descargar</a>
      </div>
    </div>
  );
}

function Entrega({ e, base, puedo, abierta, onCambio, onQuitar }) {
  const toast = useToast();
  const [ver, setVer] = useState(abierta);
  const [cuenta, setCuenta] = useState(e.comentarios);
  const [util, setUtil] = useState({ n: e.utiles, mia: e.meSirvio });
  const caja = useRef(null);
  useEffect(() => { if (abierta) { setVer(true); caja.current?.scrollIntoView({ block: 'start' }); } }, [abierta]);
  const largo = e.texto.length > 700;

  const hacer = async (fn, listo) => {
    const r = await intentar(fn);
    if (!r.ok) { toast.error(r.error); return null; }
    if (listo) toast.success(listo);
    return r.datos;
  };
  const marcar = async () => {
    const d = await hacer(() => put(`${base}/entregas/${e.id}/util`, { activo: !util.mia }));
    if (d) setUtil({ n: d.utiles, mia: d.meSirvio });
  };

  return (
    <article className="ac-en" id={`entrega-${e.id}`} ref={caja}>
      <header>
        <i aria-hidden="true">{e.autor.iniciales}</i>
        <span><b>{e.mia ? 'Tu trabajo' : e.autor.nombre}{e.autor.docente && <span className="c-doc">Docente</span>}</b><small>{fechaYHora(e.fecha)}</small></span>
      </header>
      {e.mensaje && <p>{e.mensaje}</p>}
      {e.texto && (largo ? (
        <details className="ac-d">
          <summary>Leer su respuesta</summary>
          <p style={{ whiteSpace: 'pre-wrap' }}>{e.texto}</p>
        </details>
      ) : <p>{e.texto}</p>)}
      {e.archivo && <Archivo archivo={e.archivo} />}
      {e.enlace && <a className="ac-x" href={e.enlace} target="_blank" rel="noopener noreferrer nofollow"><ExternalLink className="i" aria-hidden="true" />Abrir su enlace</a>}
      <footer>
        <button type="button" className="ac-x" aria-expanded={ver} onClick={() => setVer((v) => !v)}>
          <MessageSquare className="i" aria-hidden="true" />{cuenta ? contar(cuenta, 'comentario', 'comentarios') : e.mia ? 'Sin comentarios' : 'Comentar'}
        </button>
        {e.mia ? util.n > 0 && <span className="ac-x g">Le sirvió a {contar(util.n, 'persona', 'personas')}</span> : (
          <button type="button" className="ac-x" aria-pressed={util.mia} onClick={marcar} disabled={!puedo.comentar}>
            <ThumbsUp className="i" aria-hidden="true" />Me sirvió{util.n ? ` ${util.n}` : ''}
          </button>
        )}
        {e.mia ? <button type="button" className="ac-x g" onClick={onQuitar}>Dejar de compartir</button> : puedo.moderar ? (
          <button type="button" className="ac-x g" onClick={async () => { if (await hacer(() => post(`${base}/entregas/${e.id}/ocultar`), 'Entrega retirada del grupo.')) onCambio(); }}>Retirar</button>
        ) : (
          <button type="button" className="ac-x g" onClick={() => hacer(() => post(`${base}/entregas/${e.id}/reportar`), 'Gracias. El equipo la va a revisar.')}>Reportar</button>
        )}
      </footer>
      {ver && (
        <div className="ac-re">
          <Hilo
            base={base}
            entregaId={e.id}
            clave={`entrega-${e.id}`}
            puedo={puedo}
            onCuenta={setCuenta}
            placeholder={e.mia ? 'Responde a tu grupo' : 'Di qué funciona y qué cambiarías'}
            vacio={e.mia ? 'Cuando alguien comente, te avisamos.' : 'Sé la primera persona en comentar.'}
          />
        </div>
      )}
    </article>
  );
}

/**
 * `grupo` es la respuesta de /grupo (useAsync, para recargarla al compartir).
 * `onCompartir` lleva a compartir el trabajo; sin ella (docente) no se ofrece.
 */
export default function GrupoDeActividad({ courseId, activityId, grupo, onCompartir, docente = false }) {
  const base = rutaDelGrupo(courseId, activityId);
  const { hash } = useLocation();
  const deEnlace = /^#entrega-(\d+)$/.exec(hash)?.[1];
  const [parte, setParte] = useState(deEnlace ? 'entregas' : 'conversacion');
  const [mas, setMas] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [cuenta, setCuenta] = useState(null);
  const toast = useToast();
  const seccion = useRef(null);
  const d = grupo.data;
  const listo = Boolean(d);

  useEffect(() => { setMas([]); setPagina(1); }, [d]);
  useEffect(() => { if (deEnlace) setParte('entregas'); }, [deEnlace]);
  useEffect(() => {
    if (listo && hash === '#conversacion') { setParte('conversacion'); seccion.current?.scrollIntoView({ block: 'start' }); }
  }, [listo, hash]);

  const lista = useMemo(() => {
    const vistas = new Set();
    return [...(d?.entregas.lista || []), ...mas.flatMap((m) => m.lista)].filter((e) => !vistas.has(e.id) && vistas.add(e.id));
  }, [d, mas]);

  if (!d) {
    return grupo.error
      ? <p className="ac-va">No pudimos cargar los comentarios. <button type="button" className="ac-x" onClick={grupo.reload}>Reintentar</button></p>
      : null;
  }
  const hayMas = mas.length ? mas.at(-1).hayMas : d.entregas.hayMas;
  const traerMas = async () => {
    const r = await intentar(() => get(`${base}?pagina=${pagina + 1}`));
    if (!r.ok) { toast.error(r.error); return; }
    setPagina((p) => p + 1);
    setMas((m) => [...m, r.datos.entregas]);
  };
  const quitar = async () => {
    const r = await intentar(() => del(`${base}/mi-entrega`));
    if (r.ok) { grupo.setData(r.datos); toast.success('Tu entrega ya no se ve en el grupo.'); } else toast.error(r.error);
  };
  const total = d.entregas.total + (d.miEntrega ? 1 : 0);
  const PARTES = [['conversacion', 'Preguntas', cuenta], ['entregas', 'Trabajos', total]];
  const mover = (e, i) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    const n = PARTES[(i + 1) % 2][0];
    setParte(n);
    requestAnimationFrame(() => document.getElementById(`grupo-${n}`)?.focus());
  };

  return (
    <section className="ac-gr" id="conversacion" ref={seccion} aria-labelledby="t-grupo">
      <h2 id="t-grupo">{docente ? 'Trabajo del grupo' : 'Tu grupo'}</h2>
      <div className="ac-tb" role="tablist" aria-label="Tu grupo">
        {PARTES.map(([id, texto, n], i) => (
          <button key={id} id={`grupo-${id}`} type="button" role="tab" aria-selected={parte === id} aria-controls={`grupo-panel-${id}`}
            tabIndex={parte === id ? 0 : -1} onClick={() => setParte(id)} onKeyDown={(e) => mover(e, i)}>{texto}{n > 0 && <span>{n}</span>}</button>
        ))}
      </div>

      <div id="grupo-panel-conversacion" role="tabpanel" aria-labelledby="grupo-conversacion" hidden={parte !== 'conversacion'}>
        <Hilo
          base={base}
          clave={`actividad-${activityId}`}
          puedo={d.puedo}
          onCuenta={setCuenta}
          placeholder={docente ? 'Escribe una pista para el grupo' : 'Haz una pregunta al grupo'}
          vacio={docente ? 'Nadie ha escrito todavía.' : 'Nadie ha preguntado todavía. Tu docente recibe un aviso cuando escribes.'}
        />
      </div>

      <div id="grupo-panel-entregas" role="tabpanel" aria-labelledby="grupo-entregas" hidden={parte !== 'entregas'}>
        {d.miEntrega && <Entrega key={d.miEntrega.id} e={d.miEntrega} base={base} puedo={d.puedo} abierta={deEnlace === String(d.miEntrega.id)} onQuitar={quitar} />}
        {d.puedo.verEntregas && lista.map((e) => (
          <Entrega key={e.id} e={e} base={base} puedo={d.puedo} abierta={deEnlace === String(e.id)} onCambio={grupo.reload} />
        ))}
        {!d.miEntrega && onCompartir && d.puedo.compartir && (
          <div className="ac-va" style={{ marginTop: d.puedo.verEntregas && lista.length ? 28 : 0 }}>
            <p>{d.puedo.verEntregas ? 'Comparte tu trabajo para que el grupo lo comente.'
              : d.entregas.total ? `${contar(d.entregas.total, 'persona ya compartió', 'personas ya compartieron')} su trabajo. Comparte el tuyo para verlos.`
                : 'Nadie ha compartido todavía. Empieza tú.'}</p>
            <button type="button" className="ac-b" onClick={onCompartir}>Compartir mi trabajo</button>
          </div>
        )}
        {d.puedo.verEntregas && !lista.length && (docente || d.miEntrega) && <p className="ac-va" style={{ marginTop: 24 }}>Todavía no hay trabajos de otras personas.</p>}
        {hayMas && <button type="button" className="ac-x" onClick={traerMas}>Ver más trabajos</button>}
      </div>
    </section>
  );
}
