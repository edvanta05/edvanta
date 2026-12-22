/**
 * «¿Qué te quedó por resolver?» — las preguntas de UNA clase.
 *
 * Va después de la clase: se pregunta cuando ya se leyó o se vio el video.
 * Es el foro de siempre (Comentarios.jsx: responder, editar, reportar) con
 * el aspecto de la clase. Lo usan el aula y la clase abierta de quien está
 * inscrito.
 *
 * Quien no tiene cuenta puede escribir igual: su pregunta queda en este
 * navegador con la misma clave de borrador que usa el foro del aula, así
 * que al inscribirse la encuentra ahí, lista para publicar.
 */
import { useCallback, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Comentarios from '../opiniones/Comentarios';
import {
  borrarComentario, comentarEnClase, editarComentario, guardarBorrador, leerBorrador, participacionDeClase, reportar,
} from '../../lib/opiniones';

const Titulo = () => (
  <>
    <h2>¿Qué te quedó por resolver?</h2>
    <p className="c-pd">Escribe tu pregunta en el foro de la clase.</p>
  </>
);

const BotonPublicar = ({ enviando = false, ...props }) => (
  <span className="pg" style={{ background: 'none' }}>
    <button type="submit" className="bt s" {...props}>{enviando ? 'Publicando…' : 'Publicar pregunta'}<i aria-hidden="true"><ArrowRight className="i" /></i></button>
  </span>
);

export const borradorDeClase = (cursoId, claseId) => `clase-${cursoId}-${claseId}`;

export default function ForoDeClase({ cursoId, claseId, puedo = { comentar: true, moderar: false }, children }) {
  const cargar = useCallback(
    (p) => participacionDeClase(cursoId, claseId, { pagina: p }).then((r) => (r.ok ? { ok: true, datos: r.datos.comentarios } : r)),
    [cursoId, claseId],
  );
  return (
    <section className="c-pq" id="preguntas" aria-label="Preguntas de la clase">
      <Comentarios
        key={claseId}
        donde="clase"
        // La clave del borrador lleva curso y clase: así lo que se
        // estaba escribiendo en una clase no reaparece en otra.
        sitio={borradorDeClase(cursoId, claseId)}
        titulo="Tu pregunta sobre esta clase"
        Titulo={Titulo}
        placeholder="Mi pregunta sobre esta clase"
        BotonEnviar={BotonPublicar}
        vacio="Todavía no hay preguntas en esta clase."
        puedo={puedo}
        invitacion="Entra con tu cuenta para preguntar sobre esta clase."
        cargar={cargar}
        publicar={(cuerpo, padreId) => comentarEnClase(cursoId, claseId, { cuerpo, padreId })}
        editar={(id, cuerpo) => editarComentario('clase', id, cuerpo)}
        borrar={(id) => borrarComentario('clase', id)}
        reportar={(id) => reportar('comentario_clase', id)}
      />
      {children}
    </section>
  );
}

/** Para quien todavía no tiene cuenta o no está inscrito. */
export function PreguntaSinCuenta({ cursoId, claseId, onPublicar }) {
  const sitio = borradorDeClase(cursoId, claseId);
  const [texto, setTexto] = useState(() => leerBorrador(sitio));
  const cambiar = (v) => { setTexto(v); guardarBorrador(sitio, v); };
  return (
    <section className="c-pq" id="preguntas" aria-label="Preguntas de la clase">
      <Titulo />
      <form style={{ marginTop: 20 }} onSubmit={(e) => { e.preventDefault(); if (texto.trim()) onPublicar(); }}>
        <textarea aria-label="Tu pregunta sobre esta clase" placeholder="Mi pregunta sobre esta clase" rows="4" maxLength={4000} value={texto} onChange={(e) => cambiar(e.target.value)} />
        <div style={{ marginTop: 14 }}><BotonPublicar disabled={!texto.trim()} /></div>
      </form>
    </section>
  );
}
