/**
 * ============================================================
 *  PreguntasDelCurso.jsx — Preguntar en público desde la ficha
 *
 *  El hilo público del curso (/api/aula/opiniones/curso/:ref/comentarios):
 *  cualquiera lo lee; para publicar hace falta cuenta. Quien no ha
 *  entrado puede escribir igual: el texto se guarda en su navegador, va a
 *  la cuenta y al volver lo encuentra listo para publicar.
 *
 *  Quién puede escribir, borrar o moderar lo decide el servidor.
 * ============================================================
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  borrarComentario, comentarEnCurso, comentariosDeCurso, editarComentario,
  guardarBorrador, leerBorrador, olvidarBorrador, reportar,
} from '../../../lib/opiniones';
import { BotonAccion, fechaLarga } from './piezas';

function Escribir({ sitio, etiqueta, boton = 'Publicar', inicial = '', onEnviar, onCancelar, foco = false }) {
  const [texto, setTexto] = useState(() => leerBorrador(sitio) || inicial);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');
  const campo = useRef(null);
  useEffect(() => { if (foco) campo.current?.focus(); }, [foco]);

  const enviar = async (e) => {
    e.preventDefault();
    if (!texto.trim()) { setError('Escribe tu pregunta o comentario.'); campo.current?.focus(); return; }
    setEnviando(true);
    setError('');
    const r = await onEnviar(texto.trim());
    setEnviando(false);
    // El borrador solo se olvida cuando el servidor confirmó.
    if (r?.ok) { olvidarBorrador(sitio); setTexto(''); onCancelar?.(); } else if (r?.error) setError(r.error);
  };

  return (
    <form onSubmit={enviar}>
      <textarea ref={campo} rows="3" maxLength={4000} aria-label={etiqueta} placeholder={etiqueta} value={texto} onChange={(e) => { setTexto(e.target.value); setError(''); guardarBorrador(sitio, e.target.value); }} />
      {error && <p className="u-av er" role="alert">{error}</p>}
      <div className="u-be">
        <BotonAccion type="submit" tono="s" cargando={enviando} espera="Publicando…">{boton}</BotonAccion>
        {onCancelar && <button type="button" className="u-x" onClick={onCancelar}>Cancelar</button>}
      </div>
    </form>
  );
}

function Comentario({ c, puedo, hacer, anidado = false }) {
  const [modo, setModo] = useState(null); // responder | editar
  const [aviso, setAviso] = useState('');
  if (c.retirado) return <li className="ret">Este comentario se retiró.</li>;
  const correr = async (accion, bien) => {
    const r = await accion;
    setAviso(r?.ok ? bien : (r?.error || 'No se pudo completar. Intenta de nuevo.'));
    return r;
  };
  return (
    <li>
      <b>{c.autor.nombre}</b> <small>{fechaLarga(c.fecha)}{c.editado ? ', editado' : ''}</small>
      {modo === 'editar'
        ? <Escribir sitio={`editar-curso-${c.id}`} etiqueta="Corrige tu comentario" boton="Guardar" inicial={c.cuerpo} foco onEnviar={(t) => hacer.editar(c.id, t)} onCancelar={() => setModo(null)} />
        : <p>{c.cuerpo}</p>}
      {!modo && (
        <div className="u-ac">
          {puedo.comentar && !anidado && <button type="button" onClick={() => setModo('responder')}>Responder</button>}
          {c.mio && <button type="button" onClick={() => setModo('editar')}>Editar</button>}
          {c.mio && <button type="button" onClick={() => correr(hacer.borrar(c.id), 'Lo borramos.')}>Borrar</button>}
          {!c.mio && puedo.comentar && <button type="button" onClick={() => correr(hacer.reportar(c.id), 'Gracias, lo vamos a revisar.')}>Reportar</button>}
          {puedo.moderar && !c.mio && <button type="button" onClick={() => correr(hacer.borrar(c.id), 'Lo retiramos.')}>Retirar</button>}
        </div>
      )}
      {aviso && <p className="u-av" role="status">{aviso}</p>}
      {modo === 'responder' && <Escribir sitio={`responder-curso-${c.id}`} etiqueta="Escribe tu respuesta" foco onEnviar={(t) => hacer.publicar(t, c.id)} onCancelar={() => setModo(null)} />}
      {c.respuestas?.length > 0 && <ul>{c.respuestas.map((r) => <Comentario key={r.id} c={r} puedo={puedo} hacer={hacer} anidado />)}</ul>}
    </li>
  );
}

export default function PreguntasDelCurso({ refCurso, urlVolver, puedo }) {
  const navigate = useNavigate();
  const [datos, setDatos] = useState(null);
  const [fallo, setFallo] = useState('');
  const [aviso, setAviso] = useState('');
  const [pagina, setPagina] = useState(1);
  const sitio = `curso-${refCurso}`;

  const traer = useCallback(async (p) => {
    const r = await comentariosDeCurso(refCurso, { pagina: p });
    if (!r.ok) { setFallo(r.error); return; }
    setFallo('');
    setPagina(p);
    setDatos((prev) => (p === 1 || !prev ? r.datos : { ...r.datos, comentarios: [...prev.comentarios, ...r.datos.comentarios] }));
  }, [refCurso]);
  useEffect(() => { setDatos(null); traer(1); }, [traer]);

  const tras = async (promesa) => {
    const r = await promesa;
    if (r?.ok) await traer(1);
    return r;
  };
  const publicar = async (cuerpo, padreId = null) => {
    const irACuenta = () => {
      guardarBorrador(padreId ? `responder-curso-${padreId}` : sitio, cuerpo);
      navigate(`/cuenta?next=${encodeURIComponent(`${urlVolver}#preguntas`)}`);
      return null;
    };
    if (!puedo.comentar) return irACuenta();
    const r = await tras(comentarEnCurso(refCurso, { cuerpo, padreId }));
    if (r?.codigo === 'sin_sesion') return irACuenta();
    if (r?.ok && !padreId) setAviso('Publicamos tu pregunta.');
    return r;
  };
  const hacer = {
    publicar,
    editar: (id, t) => tras(editarComentario('curso', id, t)),
    borrar: (id) => tras(borrarComentario('curso', id)),
    reportar: (id) => reportar('comentario_curso', id),
  };

  return (
    <div className="u-pr">
      <Escribir sitio={sitio} etiqueta="Tu pregunta o comentario" onEnviar={(t) => { setAviso(''); return publicar(t); }} />
      {!puedo.comentar && <p className="u-ch2">Para publicar necesitas tu cuenta. Guardamos lo que escribas mientras entras.</p>}
      {aviso && <p className="u-av" role="status">{aviso}</p>}
      {fallo && (
        <p className="u-av er" role="alert">No pudimos cargar las preguntas. <button type="button" className="u-x" onClick={() => traer(pagina)}>Reintentar</button></p>
      )}
      {datos?.comentarios?.length > 0 && (
        <ul className="u-dp" aria-label="Preguntas y comentarios del curso">
          {datos.comentarios.map((c) => <Comentario key={c.id} c={c} puedo={puedo} hacer={hacer} />)}
        </ul>
      )}
      {datos?.hayMas && <button type="button" className="u-x" onClick={() => traer(pagina + 1)}>Ver más comentarios</button>}
    </div>
  );
}
