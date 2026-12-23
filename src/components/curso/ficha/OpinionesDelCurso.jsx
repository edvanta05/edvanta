/**
 * ============================================================
 *  OpinionesDelCurso.jsx — Lo que opinan los estudiantes
 *
 *  Cifras y opiniones reales de /api/aula/opiniones. Sin ninguna, no hay
 *  números ni estrellas: se invita a calificar a quien ya lo estudió.
 *
 *  Una opinión por persona: calificar otra vez cambia la que tenía. En
 *  los cursos de Edvanta hay que estar inscrito; en los de otras
 *  plataformas la persona declara que lo hizo. Lo decide el servidor.
 *
 *  El formulario está siempre a la vista (Karla, 22-dic-2026). Quien no ha
 *  entrado también puede escribir: al enviar se guarda el borrador en su
 *  navegador, entra a su cuenta y lo encuentra como lo dejó.
 * ============================================================
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowDown, Check, Star } from 'lucide-react';
import { borrarMiOpinion, guardarBorrador, guardarMiOpinion, leerBorrador, listaDeOpiniones, olvidarBorrador } from '../../../lib/opiniones';
import { BotonAccion, Estrella, Estrellas, conComa, fechaLarga, plural } from './piezas';

const PALABRAS = ['Muy malo', 'Malo', 'Regular', 'Bueno', 'Excelente'];

const sitioDelBorrador = (refCurso) => `opinion-${refCurso}`;

/** Lo que escribió antes de entrar a su cuenta, o null. */
function borradorDeOpinion(refCurso) {
  try {
    const b = JSON.parse(leerBorrador(sitioDelBorrador(refCurso)) || 'null');
    return b && typeof b === 'object' ? b : null;
  } catch { return null; }
}

/** Sin `onCerrar`, el formulario está fijo en la página: ni roba el foco ni se cancela. */
function Formulario({ refCurso, exigeMatricula, mia, urlEntrar, onGuardado, onCerrar }) {
  const navigate = useNavigate();
  const [borrador] = useState(() => (mia ? null : borradorDeOpinion(refCurso)));
  const [nota, setNota] = useState(mia?.puntuacion || Number(borrador?.nota) || 0);
  const [texto, setTexto] = useState(mia?.texto || borrador?.texto || '');
  const [declaro, setDeclaro] = useState(Boolean(borrador?.declaro));
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);
  const grupo = useRef(null);

  useEffect(() => { if (onCerrar) grupo.current?.querySelector('[tabindex="0"]')?.focus(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Llega desde el correo «¿Cómo te fue?» con su estrella elegida.
  useEffect(() => {
    const n = Number(new URLSearchParams(window.location.search).get('estrellas'));
    if (Number.isInteger(n) && n >= 1 && n <= 5) setNota((actual) => actual || n);
  }, []);

  const elegir = (n) => { setNota(n); setError(''); };
  // Flechas para moverse entre estrellas, como en cualquier grupo de opciones.
  const teclas = (e) => {
    const paso = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!paso) return;
    e.preventDefault();
    const n = Math.min(5, Math.max(1, (nota || (paso > 0 ? 0 : 2)) + paso));
    elegir(n);
    grupo.current.children[n - 1].focus();
  };

  const enviar = async (e) => {
    e.preventDefault();
    if (!nota) { setError('Elige de una a cinco estrellas.'); return; }
    if (!exigeMatricula && !declaro) { setError('Confirma que hiciste el curso antes de calificarlo.'); return; }
    if (urlEntrar) {
      guardarBorrador(sitioDelBorrador(refCurso), JSON.stringify({ nota, texto: texto.trim(), declaro }));
      navigate(urlEntrar);
      return;
    }
    setGuardando(true);
    const r = await guardarMiOpinion(refCurso, { puntuacion: nota, texto: texto.trim(), declaro });
    setGuardando(false);
    if (!r.ok) {
      setError(r.codigo === 'sin_permiso' ? 'Para calificar este curso tienes que estar inscrito en él.' : r.error);
      return;
    }
    olvidarBorrador(sitioDelBorrador(refCurso));
    onGuardado(r.datos, 'Gracias. Tu opinión quedó publicada.');
  };

  return (
    <form className="u-cf" onSubmit={enviar}>
      <b>¿Cómo te fue con el curso?</b>
      <div role="radiogroup" aria-label="Calificación" ref={grupo} onKeyDown={teclas}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" role="radio" aria-label={n === 1 ? '1 estrella' : `${n} estrellas`} aria-checked={n === nota} tabIndex={n === (nota || 1) ? 0 : -1} className={n <= nota ? 'on' : undefined} onClick={() => elegir(n)}>
            <Estrella />
          </button>
        ))}
      </div>
      <small role="status">{nota ? PALABRAS[nota - 1] : 'Elige de una a cinco estrellas'}</small>
      <textarea rows="3" maxLength={4000} aria-label="Tu opinión" placeholder="Qué aprendiste y cómo lo usas en tu trabajo" value={texto} onChange={(e) => setTexto(e.target.value)} />
      {!exigeMatricula && (
        <div className="u-dc">
          <button type="button" role="checkbox" aria-checked={declaro} aria-label="Confirmo que hice este curso" className={declaro ? 'on' : undefined} onClick={() => { setDeclaro((v) => !v); setError(''); }}>
            <Check className="i" aria-hidden="true" />
          </button>
          <span>Confirmo que hice este curso. Quedará marcado como declarado: Edvanta no puede comprobar lo que ocurre en otra plataforma.</span>
        </div>
      )}
      {error && <small className="er" role="alert">{error}</small>}
      <div>
        <BotonAccion type="submit" cargando={guardando} espera="Guardando…">{mia ? 'Guardar cambios' : 'Enviar opinión'}</BotonAccion>
        {onCerrar && <button className="u-x" type="button" onClick={onCerrar}>Cancelar</button>}
        {urlEntrar && <span className="u-ent">Al enviar entras con tu cuenta. Lo que escribas queda guardado.</span>}
      </div>
    </form>
  );
}

export default function OpinionesDelCurso({ refCurso, urlVolver, datos, fallo, onReintentar, onResumen }) {
  const [resumen, setResumen] = useState(datos?.resumen || null);
  const [opiniones, setOpiniones] = useState(datos?.opiniones || []);
  const [hayMas, setHayMas] = useState(Boolean(datos?.hayMas));
  const [mia, setMia] = useState(datos?.miOpinion || null);
  const [filtro, setFiltro] = useState(null);
  const [orden, setOrden] = useState('recientes');
  const [pagina, setPagina] = useState(1);
  const [abierto, setAbierto] = useState(false);
  const [aviso, setAviso] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    setResumen(datos?.resumen || null);
    setOpiniones(datos?.opiniones || []);
    setHayMas(Boolean(datos?.hayMas));
    setMia(datos?.miOpinion || null);
    setFiltro(null);
    setOrden('recientes');
    setPagina(1);
  }, [datos]);

  const traer = useCallback(async (p, estrellas, o) => {
    setCargando(true);
    const r = await listaDeOpiniones(refCurso, { pagina: p, estrellas, orden: o });
    setCargando(false);
    if (!r.ok) { setError(r.error); return; }
    setError('');
    setPagina(p);
    setOpiniones((prev) => (p === 1 ? r.datos.opiniones : [...prev, ...r.datos.opiniones]));
    setHayMas(r.datos.hayMas);
  }, [refCurso]);

  const filtrar = (n) => { const f = filtro === n ? null : n; setFiltro(f); traer(1, f, orden); };
  const ordenar = (o) => { setOrden(o); traer(1, filtro, o); };

  const trasCambio = (d, mensaje) => {
    setResumen(d.resumen);
    onResumen?.(d.resumen);
    setMia(d.miOpinion || null);
    setAbierto(false);
    setAviso(mensaje);
    setFiltro(null);
    traer(1, null, orden);
  };
  const quitar = async () => {
    setCargando(true);
    const r = await borrarMiOpinion(refCurso);
    setCargando(false);
    if (r.ok) trasCambio(r.datos, 'Quitamos tu opinión.');
    else setError(r.error);
  };

  const total = resumen?.total || 0;
  const puede = Boolean(datos?.puedo?.opinar);

  return (
    <section className={`u-s u-o${total ? '' : ' u-sin'}`} id="opiniones">
      <span id="valoraciones" className="u-anc" />
      <div className="wrap">
        <div className="u-ol">
          <h2>{total ? 'Lo que opinan los estudiantes' : 'Opiniones del curso'}</h2>
          {total > 0 && (
            <>
              <div className="u-on">
                <b>{conComa(resumen.promedio)}</b>
                <div><Estrellas valor={resumen.promedio} /><p>{plural(total, 'opinión', 'opiniones')}</p></div>
              </div>
              <ul className="u-di" aria-label="Opiniones por número de estrellas">
                {[5, 4, 3, 2, 1].map((n) => {
                  const cuantas = Number(resumen.distribucion?.[n]) || 0;
                  const pct = Math.round((cuantas / total) * 100);
                  return (
                    <li key={n}>
                      <button type="button" aria-pressed={filtro === n} disabled={!cuantas} onClick={() => filtrar(n)} aria-label={`${n === 1 ? '1 estrella' : `${n} estrellas`}: ${pct} %. Ver solo estas`}>
                        <span>{n}</span><i><b style={{ width: `${pct}%` }} /></i><small>{pct} %</small>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
          {!total && !fallo && datos && <p className="u-nv">Este curso aún no tiene opiniones. Si ya lo hiciste, cuéntale a quien viene detrás si le va a servir.</p>}
          {!datos && !fallo && <p className="u-nv" role="status">Cargando las opiniones…</p>}
          {fallo && (
            <p className="u-nv" role="alert">No pudimos cargar las opiniones. <button type="button" className="u-x" onClick={onReintentar}>Reintentar</button></p>
          )}

          {datos && !mia && (
            <Formulario
              key={puede ? 'con-cuenta' : 'sin-cuenta'}
              refCurso={refCurso}
              exigeMatricula={datos.exigeMatricula}
              urlEntrar={puede ? null : `/cuenta?next=${encodeURIComponent(`${urlVolver}#opiniones`)}`}
              onGuardado={trasCambio}
            />
          )}
          {puede && mia && !abierto && (
            <>
              <BotonAccion tono="s" icono={Star} onClick={() => { setAviso(''); setAbierto(true); }}>Cambiar mi opinión</BotonAccion>
              <button type="button" className="u-x u-qt" onClick={quitar} disabled={cargando}>Quitar mi opinión</button>
            </>
          )}
          {puede && mia && abierto && <Formulario refCurso={refCurso} exigeMatricula={datos.exigeMatricula} mia={mia} onGuardado={trasCambio} onCerrar={() => setAbierto(false)} />}
          {aviso && <p className="u-av" role="status">{aviso}</p>}
          {error && <p className="u-av er" role="alert">{error}</p>}
        </div>

        {total > 0 && (
          <div className="u-or">
            {(total > 3 || filtro) && (
              <div className="u-fo">
                {filtro
                  ? <button type="button" className="u-x" onClick={() => filtrar(filtro)}>Ver todas las opiniones</button>
                  : <span>Todas las opiniones</span>}
                <div role="group" aria-label="Orden">
                  <button type="button" aria-pressed={orden === 'recientes'} onClick={() => ordenar('recientes')}>Recientes</button>
                  <button type="button" aria-pressed={orden === 'utiles'} onClick={() => ordenar('utiles')}>Más detalladas</button>
                </div>
              </div>
            )}
            <ul aria-busy={cargando || undefined}>
              {opiniones.map((o) => (
                <li key={o.id}>
                  <span role="img" aria-label={`${o.puntuacion} de 5 estrellas`}><Estrellas valor={o.puntuacion} /></span>
                  <p>{o.texto || PALABRAS[o.puntuacion - 1]}</p>
                  <div>
                    <b>{o.autor.nombre}</b>
                    <small>{fechaLarga(o.fecha)}{o.editada ? ', editada' : ''}{o.vinculo === 'declarado' ? ', declara haber hecho el curso' : ''}</small>
                  </div>
                </li>
              ))}
            </ul>
            {!opiniones.length && !cargando && <p>No hay opiniones con ese filtro.</p>}
            {hayMas && <BotonAccion tono="s" icono={ArrowDown} cargando={cargando} espera="Cargando…" onClick={() => traer(pagina + 1, filtro, orden)}>Ver más opiniones</BotonAccion>}
          </div>
        )}
      </div>
    </section>
  );
}
