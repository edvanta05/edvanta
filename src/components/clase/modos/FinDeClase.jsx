/** Cierre de «Escuchar» y «Ver»: una pregunta para recordar, el minicaso de los comentarios y el paso que sigue. */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageSquare } from 'lucide-react';
import { textoLimpio } from '../../../../api/lib/partes-de-clase.js';

export default function FinDeClase({ d, modo, marca, siguiente, onSalir }) {
  const [vista, setVista] = useState(false);
  const pregunta = d.comprueba?.[d.comprueba.length - 1];
  // El minicaso está al final de la clase. En la vista previa del panel no hay comentarios.
  const conMinicaso = typeof document !== 'undefined' && Boolean(document.getElementById('preguntas'));
  const irAlMinicaso = () => {
    onSalir();
    setTimeout(() => document.getElementById('preguntas')?.scrollIntoView?.({ block: 'start' }), 60);
  };
  return (
    <div className="m-fin">
      {pregunta && (
        <div className="m-rec">
          <small>Antes de irte, intenta recordar</small>
          <p>{textoLimpio(pregunta.pregunta)}</p>
          {vista
            ? <p className="m-res" role="status">{textoLimpio(pregunta.respuesta)}</p>
            : <button type="button" className="m-b2" onClick={() => setVista(true)}>Ver la respuesta</button>}
        </div>
      )}
      {conMinicaso && (
        <button type="button" className="m-b2" onClick={irAlMinicaso}>
          <MessageSquare className="i" aria-hidden="true" />Responder el minicaso y comentar
        </button>
      )}
      {marca && !marca.hecha && !marca.inactiva && (
        <button type="button" className="m-b1" disabled={marca.ocupada} onClick={() => { if (marca.abreVentana) onSalir(); marca.onClick?.(); }}>
          <Check className="i" aria-hidden="true" />Marcar como completada
        </button>
      )}
      {marca?.error && !marca.hecha && <p className="m-res" role="alert">{marca.error}</p>}
      {marca?.hecha && <p className="m-hecha" role="status"><Check className="i" aria-hidden="true" />Clase completada</p>}
      {siguiente && !siguiente.motivo && (
        <Link className="m-sig" to={`${siguiente.ruta}?modo=${modo}`}>
          <span><small>Clase siguiente</small>{siguiente.titulo}</span><ArrowRight className="i" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
