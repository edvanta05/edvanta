/**
 * La actividad con compañeros: la conversación y las entregas compartidas.
 *
 * La usan la página de la actividad y la vista del docente. Qué puede hacer
 * cada quien lo decide el servidor (api/lib/aula/actividad-grupo.js) y llega
 * en `puedo`; aquí solo se muestra.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Download, ExternalLink, Eye, FileText, Flag, Lock, MessageSquare, Share2, ThumbsUp } from 'lucide-react';
import { del, fileUrl, get, patch, post, put } from '../api';
import { useToast } from '../ui/Toast';
import { fmtBytes } from '../labels';
import Comentarios from '../../components/opiniones/Comentarios';
import { Acciones, Aviso, Boton, Pildora, contar, fechaYHora } from './piezas';

export const rutaDelGrupo = (courseId, activityId) => `/me/courses/${courseId}/activities/${activityId}/grupo`;

const intentar = async (fn) => {
  try { return { ok: true, datos: await fn() }; } catch (err) { return { ok: false, error: err.message }; }
};

const BotonPublicar = ({ enviando = false, ...props }) => (
  <Acciones><Boton type="submit" {...props}>{enviando ? 'Publicando…' : 'Publicar'}</Boton></Acciones>
);
const SinTitulo = () => null;

/** El hilo de la actividad (sin entregaId) o el de una entrega compartida. */
function Hilo({ base, entregaId = null, clave, puedo, placeholder, sugerencias, vacio, onCuenta }) {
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
      sugerencias={sugerencias}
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

/** Un archivo con sus dos usos: verlo aquí mismo (PDF e imágenes) o descargarlo. */
export function Archivo({ archivo }) {
  const seVe = ['pdf', 'png', 'jpg', 'jpeg'].includes(archivo.extension);
  return (
    <div className="e-fi">
      <i aria-hidden="true"><FileText className="i" /></i>
      <span><b>{archivo.nombre}</b><small>{archivo.extension?.toUpperCase()}{archivo.peso ? `, ${fmtBytes(archivo.peso)}` : ''}</small></span>
      <div>
        {seVe && <a className="e-lk" href={fileUrl(archivo.id)} target="_blank" rel="noopener noreferrer"><Eye className="i" aria-hidden="true" />Ver</a>}
        <a className="e-lk" href={fileUrl(archivo.id, { download: true })}><Download className="i" aria-hidden="true" />Descargar</a>
      </div>
    </div>
  );
}

function Entrega({ e, base, puedo, abierta, onCambio }) {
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
    <article className={`e-po${e.mia ? ' mio' : ''}`} id={`entrega-${e.id}`} ref={caja}>
      <header>
        <span className="e-ini" aria-hidden="true">{e.autor.iniciales}</span>
        <span><b>{e.mia ? 'Tu entrega' : e.autor.nombre}</b><small>{fechaYHora(e.fecha)}{e.editada ? ', actualizada' : ''}</small></span>
        {e.autor.docente ? <Pildora tono="nv">Docente</Pildora> : <span />}
      </header>
      {e.mensaje && <p className="e-ms">{e.mensaje}</p>}
      {e.texto && (largo ? (
        <details className="e-lg">
          <summary><span>{e.texto.slice(0, 320).trim()}…</span><em className="e-lk">Leer la entrega completa</em></summary>
          <p>{e.texto}</p>
        </details>
      ) : <p className="e-ct">{e.texto}</p>)}
      {e.archivo && <Archivo archivo={e.archivo} />}
      {e.enlace && <p><a className="e-lk" href={e.enlace} target="_blank" rel="noopener noreferrer nofollow"><ExternalLink className="i" aria-hidden="true" />Abrir su trabajo</a></p>}
      <footer>
        <button type="button" className="e-bn" aria-expanded={ver} onClick={() => setVer((v) => !v)}>
          <MessageSquare className="i" aria-hidden="true" />{cuenta ? contar(cuenta, 'comentario', 'comentarios') : e.mia ? 'Sin comentarios' : 'Comentar'}
        </button>
        {e.mia ? util.n > 0 && <span className="e-mu">Le sirvió a {contar(util.n, 'persona', 'personas')}</span> : (
          <button type="button" className="e-bn" aria-pressed={util.mia} onClick={marcar} disabled={!puedo.comentar}>
            <ThumbsUp className="i" aria-hidden="true" />Me sirvió{util.n ? ` (${util.n})` : ''}
          </button>
        )}
        {!e.mia && (puedo.moderar ? (
          <button type="button" className="e-lk" onClick={async () => { if (await hacer(() => post(`${base}/entregas/${e.id}/ocultar`), 'Entrega retirada del grupo.')) onCambio(); }}>Retirar</button>
        ) : (
          <button type="button" className="e-lk" onClick={() => hacer(() => post(`${base}/entregas/${e.id}/reportar`), 'Gracias. El equipo la va a revisar.')}><Flag className="i" aria-hidden="true" />Reportar</button>
        ))}
      </footer>
      {ver && (
        <div className="e-rd">
          <Hilo
            base={base}
            entregaId={e.id}
            clave={`entrega-${e.id}`}
            puedo={puedo}
            onCuenta={setCuenta}
            placeholder={e.mia ? 'Responde o pide una precisión.' : 'Di qué funciona, qué cambiarías y por qué.'}
            sugerencias={e.mia ? undefined : ['Lo que mejor funciona es ', 'Yo revisaría ', 'Una pregunta: ']}
            vacio={e.mia ? 'Cuando alguien comente, te llega un aviso.' : 'Nadie la ha comentado todavía.'}
          />
        </div>
      )}
    </article>
  );
}

/**
 * `grupo` es la respuesta de /grupo (useAsync, para recargarla al compartir).
 * `onCompartir` abre la ventana de compartir; sin ella (docente) no se ofrece.
 */
export default function GrupoDeActividad({ courseId, activityId, grupo, onCompartir, puedeCompartir = false, docente = false }) {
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
      ? <Aviso tono="ml" titulo="No pudimos cargar lo del grupo"><p>{grupo.error.message}</p><button type="button" className="e-lk" onClick={grupo.reload}>Reintentar</button></Aviso>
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
  const PARTES = [
    ['conversacion', `Conversación${cuenta ? ` (${cuenta})` : ''}`],
    ['entregas', `Entregas del grupo${total ? ` (${total})` : ''}`],
  ];
  const mover = (e, i) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    e.preventDefault();
    const n = PARTES[(i + 1) % 2][0];
    setParte(n);
    requestAnimationFrame(() => document.getElementById(`grupo-${n}`)?.focus());
  };

  return (
    <section className="e-gr" id="conversacion" ref={seccion} aria-labelledby="t-grupo">
      <h2 id="t-grupo">{docente ? 'Trabajo del grupo' : 'Resuélvela con tu grupo'}</h2>
      <div className="e-fm" role="tablist" aria-label="Trabajo en grupo" style={{ '--n': 2 }}>
        {PARTES.map(([id, texto], i) => (
          <button key={id} id={`grupo-${id}`} type="button" role="tab" aria-selected={parte === id} aria-controls={`grupo-panel-${id}`}
            tabIndex={parte === id ? 0 : -1} onClick={() => setParte(id)} onKeyDown={(e) => mover(e, i)}>{texto}</button>
        ))}
      </div>

      <div id="grupo-panel-conversacion" role="tabpanel" aria-labelledby="grupo-conversacion" hidden={parte !== 'conversacion'}>
        <Hilo
          base={base}
          clave={`actividad-${activityId}`}
          puedo={d.puedo}
          onCuenta={setCuenta}
          placeholder={docente ? 'Escribe una pista o una aclaración para el grupo.' : 'Pregunta algo del caso o cuenta cómo lo estás resolviendo.'}
          sugerencias={docente ? undefined : ['Mi duda es ', 'Yo lo resolvería así: ', '¿Alguien sabe por qué ']}
          vacio={docente ? 'Nadie ha escrito todavía.' : 'Nadie ha escrito todavía. Tu pregunta le llega al docente del curso.'}
        />
      </div>

      <div id="grupo-panel-entregas" role="tabpanel" aria-labelledby="grupo-entregas" hidden={parte !== 'entregas'}>
        <div className="e-st">
          {d.miEntrega ? (
            <>
              <Entrega key={d.miEntrega.id} e={d.miEntrega} base={base} puedo={d.puedo} abierta={deEnlace === String(d.miEntrega.id)} />
              <Acciones>
                {onCompartir && puedeCompartir && <Boton tipo="s" icono={Share2} onClick={onCompartir}>Actualizar mi copia</Boton>}
                <button type="button" className="e-lk" onClick={quitar}>Dejar de compartir</button>
              </Acciones>
            </>
          ) : onCompartir && d.puedo.compartir && (
            <div className="e-cd lv">
              <h3>{d.puedo.verEntregas ? 'Comparte tu trabajo' : `${d.entregas.total ? `${contar(d.entregas.total, 'compañero ya compartió', 'compañeros ya compartieron')} su trabajo` : 'Sé la primera persona en compartir'}`}</h3>
              <p>{d.puedo.verEntregas
                ? 'Muéstrale una copia al grupo para que la comenten. No cambia tu nota.'
                : 'Comparte el tuyo para ver los demás y recibir comentarios.'}</p>
              <Acciones className="e-fo-up">
                <Boton icono={Share2} onClick={onCompartir} disabled={!puedeCompartir}>Compartir mi trabajo</Boton>
              </Acciones>
              {!puedeCompartir && <p className="e-mu"><Lock className="i" aria-hidden="true" /> Primero sube tu PDF o escribe tu respuesta.</p>}
            </div>
          )}
          {d.puedo.verEntregas && lista.map((e) => (
            <Entrega key={e.id} e={e} base={base} puedo={d.puedo} abierta={deEnlace === String(e.id)} onCambio={grupo.reload} />
          ))}
          {d.puedo.verEntregas && !lista.length && <p className="e-mu">Todavía no hay entregas de otras personas.</p>}
          {hayMas && <Acciones><Boton tipo="s" onClick={traerMas}>Ver más entregas</Boton></Acciones>}
        </div>
      </div>
    </section>
  );
}
