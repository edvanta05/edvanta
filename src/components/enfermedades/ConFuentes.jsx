import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { partesDeTexto } from '../../lib/enfermedades/texto';

/** Un texto con sus citas [n] como superíndices y sus enlaces internos. */
export default function ConFuentes({ texto }) {
  return partesDeTexto(texto).map((p, i) => {
    if (p.cita) return <sup key={i}><a href={`#fuente-${p.cita}`} aria-label={`Fuente ${p.cita}`}>[{p.cita}]</a></sup>;
    if (p.ruta) return <Link key={i} className="practi-enlace" to={p.ruta}>{p.texto}</Link>;
    return <Fragment key={i}>{p.texto}</Fragment>;
  });
}
