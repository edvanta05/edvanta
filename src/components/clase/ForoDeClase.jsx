/**
 * El cierre de la clase: un minicaso para responder en los comentarios.
 *
 * Va después de la clase: la tutora virtual del curso propone una situación
 * corta con una pregunta abierta, distinta en cada clase, e invita a
 * conversar con los compañeros. El texto llega de la API
 * (api/lib/aula/cierres.js); si no llega, queda la pregunta de siempre.
 *
 * Es el foro de siempre (Comentarios.jsx: responder, editar, reportar) con
 * el aspecto de la clase. Lo usan el aula y la clase abierta de quien está
 * inscrito.
 *
 * Quien no tiene cuenta puede escribir igual: su respuesta queda en este
 * navegador con la misma clave de borrador que usa el foro del aula, así
 * que al inscribirse la encuentra ahí, lista para publicar.
 */
import { useCallback, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Comentarios from '../opiniones/Comentarios';
import {
  borrarComentario, comentarEnClase, editarComentario, guardarBorrador, leerBorrador, participacionDeClase, reportar,
} from '../../lib/opiniones';

function Cierre({ cierre }) {
  if (!cierre) {
    return (
      <>
        <h2>¿Qué te quedó por resolver?</h2>
        <p className="c-pd">Escribe tu pregunta en el foro de la clase.</p>
      </>
    );
  }
  return (
    <>
      <h2>{cierre.saludo}</h2>
      <div className="c-mc">
        <p className="c-mc-s">{cierre.situacion}</p>
        <p className="c-mc-p">{cierre.pregunta}</p>
        {cierre.tutora && (
          <p className="c-mc-t">
            <img src={cierre.tutora.foto} width="44" height="44" alt="" loading="lazy" />
            <span><b>{cierre.tutora.nombre}</b>{cierre.tutora.rol}</span>
          </p>
        )}
      </div>
      <p className="c-pd">{cierre.invitacion}</p>
      <p className="c-mc-n">{cierre.privacidad} Si te quedó una duda de la clase, también puedes escribirla aquí.</p>
    </>
  );
}

const textoDelBoton = (cierre) => (cierre ? 'Publicar mi respuesta' : 'Publicar pregunta');
const etiquetaDelCampo = (cierre) => (cierre ? 'Tu respuesta al minicaso' : 'Tu pregunta sobre esta clase');
const guiaDelCampo = (cierre) => (cierre ? 'Yo creo que…' : 'Mi pregunta sobre esta clase');

const BotonPublicar = ({ enviando = false, texto = 'Publicar pregunta', ...props }) => (
  <span className="pg" style={{ background: 'none' }}>
    <button type="submit" className="bt s" {...props}>{enviando ? 'Publicando…' : texto}<i aria-hidden="true"><ArrowRight className="i" /></i></button>
  </span>
);

export const borradorDeClase = (cursoId, claseId) => `clase-${cursoId}-${claseId}`;

export default function ForoDeClase({ cursoId, claseId, puedo = { comentar: true, moderar: false }, cierre = null, yaRespondi = false, children }) {
  // Lo que la persona hizo en esta visita: su respuesta y si ya conversó con alguien.
  const [hice, setHice] = useState({ clase: claseId, respuesta: false, conversa: false });
  const aqui = hice.clase === claseId ? hice : { respuesta: false, conversa: false };
  const respondio = yaRespondi || aqui.respuesta;

  const cargar = useCallback(
    (p) => participacionDeClase(cursoId, claseId, { pagina: p }).then((r) => (r.ok ? { ok: true, datos: r.datos.comentarios } : r)),
    [cursoId, claseId],
  );
  const publicar = async (cuerpo, padreId) => {
    const r = await comentarEnClase(cursoId, claseId, { cuerpo, padreId });
    if (r.ok) setHice({ ...aqui, clase: claseId, [padreId ? 'conversa' : 'respuesta']: true });
    return r;
  };
  // Componentes estables: si cambiaran en cada pintura, el cuadro perdería el foco.
  const Titulo = useMemo(() => () => <Cierre cierre={cierre} />, [cierre]);
  const Boton = useMemo(() => (props) => <BotonPublicar texto={textoDelBoton(cierre)} {...props} />, [cierre]);

  const aviso = (datos) => {
    if (!cierre || !respondio) return null;
    const hayOtros = datos?.comentarios?.some((c) => !c.mio && !c.retirado);
    if (aqui.conversa) return 'Gracias por conversar con tus compañeros. Así aprenden los dos.';
    return hayOtros
      ? 'Tu respuesta ya está publicada. Ahora lee a tus compañeros y respóndele al menos a uno.'
      : 'Tu respuesta ya está publicada y abre la conversación. Te avisaremos en el aula cuando alguien te responda.';
  };

  return (
    <section className="c-pq" id="preguntas" aria-label="Minicaso y comentarios de la clase">
      <Comentarios
        key={claseId}
        donde="clase"
        // La clave del borrador lleva curso y clase: así lo que se
        // estaba escribiendo en una clase no reaparece en otra.
        sitio={borradorDeClase(cursoId, claseId)}
        titulo={etiquetaDelCampo(cierre)}
        Titulo={Titulo}
        placeholder={guiaDelCampo(cierre)}
        BotonEnviar={Boton}
        vacio={cierre ? 'Nadie ha respondido todavía. Tu respuesta puede abrir la conversación.' : 'Todavía no hay preguntas en esta clase.'}
        puedo={puedo}
        invitacion={cierre ? 'Entra con tu cuenta para responder y conversar con tus compañeros.' : 'Entra con tu cuenta para preguntar sobre esta clase.'}
        aviso={aviso}
        cargar={cargar}
        publicar={publicar}
        editar={(id, cuerpo) => editarComentario('clase', id, cuerpo)}
        borrar={(id) => borrarComentario('clase', id)}
        reportar={(id) => reportar('comentario_clase', id)}
      />
      {children}
    </section>
  );
}

/** Para quien todavía no tiene cuenta o no está inscrito. */
export function PreguntaSinCuenta({ cursoId, claseId, cierre = null, onPublicar }) {
  const sitio = borradorDeClase(cursoId, claseId);
  const [texto, setTexto] = useState(() => leerBorrador(sitio));
  const cambiar = (v) => { setTexto(v); guardarBorrador(sitio, v); };
  return (
    <section className="c-pq" id="preguntas" aria-label="Minicaso y comentarios de la clase">
      <Cierre cierre={cierre} />
      <form style={{ marginTop: 20 }} onSubmit={(e) => { e.preventDefault(); if (texto.trim()) onPublicar(); }}>
        <textarea aria-label={etiquetaDelCampo(cierre)} placeholder={guiaDelCampo(cierre)} rows="4" maxLength={4000} value={texto} onChange={(e) => cambiar(e.target.value)} />
        <div style={{ marginTop: 14 }}><BotonPublicar texto={textoDelBoton(cierre)} disabled={!texto.trim()} /></div>
      </form>
    </section>
  );
}
