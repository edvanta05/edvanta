/** Las relaciones publicadas en Studio al pie de una página con diseño propio. Sin nada publicado, no pinta nada. */
import { useRelaciones } from '../../lib/contenidoStudio';
import Relacionado from './Relacionado';
import '../../styles/edvanta-biblioteca.css';

export default function RelacionadoDeFicha({ tipo, slug }) {
  const grupos = useRelaciones(tipo, slug);
  if (!grupos.length) return null;
  return <div className="bp-lee" style={{ paddingTop: 0 }}><Relacionado grupos={grupos} className="bp-cuadro" listaClase="bp-enl2" /></div>;
}
