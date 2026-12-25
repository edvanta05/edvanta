/**
 * ContigoInteres.jsx — /contigo/:ruta/interes (dirección antigua)
 *
 * La página de cada condición vive ahora en /contigo/:ruta
 * (ContigoCondicion.jsx), con su lista de interés. Aquí solo queda la
 * redirección dentro de la app; desde fuera responde la 301 del servidor.
 */

import { Navigate, useLocation, useParams } from 'react-router-dom';
import { rutaContigoAntigua } from '../../data/edvanta/contigo';
import NotFound from '../NotFound';

export default function ContigoInteresAntiguo() {
  const { ruta: valor } = useParams();
  const { search } = useLocation();
  const ruta = rutaContigoAntigua(valor);
  return ruta ? <Navigate to={`${ruta.to}${search}`} replace /> : <NotFound />;
}
