/**
 * Dos tarjetas que acompañaban a Mi aula en su columna derecha:
 * «Próxima sesión de estudio» y «En el muro».
 *
 * Hoy no se muestran en ninguna página: el ancho de Mi aula es para
 * mostrar y vender los cursos y las guías. Sus datos siguen llegando en
 * `/perfil/semana` y `/muro`, así que volver a ponerlas es usarlas donde
 * se quiera.
 */
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { get } from '../api';
import { useAsync } from '../hooks';
import { Avatar, Carga, diaCorto, fechaCorta, hora } from './piezas';

export function ProximaSesion({ sesion }) {
  if (!sesion) {
    return (
      <section className="cd">
        <h2>Estudia en compañía</h2>
        <p>Entra a una sala: cada una tiene su chat, sus archivos y sus sesiones de estudio.</p>
        <Link className="lk" to="/aula/salas">Ver las salas<ArrowRight className="i" aria-hidden="true" /></Link>
      </section>
    );
  }
  const falta = new Date(sesion.iniciaEl) - Date.now();
  return (
    <section className="cd nx">
      <span className="fe"><b>{falta < 6 * 86_400_000 ? diaCorto(sesion.iniciaEl) : fechaCorta(sesion.iniciaEl)}</b>{hora(sesion.iniciaEl)}</span>
      <div><small>Próxima sesión de estudio · {sesion.sala}</small><h3>{sesion.titulo}</h3><Link className="lk" to={`/aula/salas/${sesion.salaId}`}>Ir a la sala<ArrowRight className="i" aria-hidden="true" /></Link></div>
    </section>
  );
}

export function EnElMuro() {
  const muro = useAsync(({ signal }) => get('/muro', { signal }), []);
  return (
    <section className="cd">
      <h2>En el muro</h2>
      <Carga estado={muro} etiqueta="Cargando el muro" filas={2}>
        {({ items }) => (items.length ? (
          <ul className="mm">
            {items.slice(0, 2).map((p) => (
              <li key={p.id}><Avatar iniciales={p.autor.iniciales} foto={p.autor.foto} tam={44} />
                <Link to={`/aula/muro?p=${p.id}`}><b>{p.autor.nombre}</b><span className="dos">{p.cuerpo}</span></Link>
              </li>
            ))}
          </ul>
        ) : <p>Todavía no hay publicaciones. Haz la primera pregunta a tus colegas.</p>)}
      </Carga>
      <Link className="lk" to="/aula/muro">Abrir el muro<ArrowRight className="i" aria-hidden="true" /></Link>
    </section>
  );
}
