/** Lo que una página publicada en Studio enlaza, y lo que la enlaza a ella. */
import { Link } from 'react-router-dom';

const Enlace = ({ a, children }) => (/^\/(?!\/)/.test(a) ? <Link to={a}>{children}</Link> : <a href={a} target="_blank" rel="noopener noreferrer">{children}</a>);

/** grupos: [{ titulo, items: [{ etiqueta, destino }] }] · lista: [{ titulo, url }] escrita en el contenido. */
export default function Relacionado({ grupos = [], lista = [], className = '', listaClase = '' }) {
  const propios = lista.filter((x) => x?.titulo && x.url);
  if (!grupos.length && !propios.length) return null;
  return (
    <section id="relacionado" className={className}>
      <h2>Contenido relacionado</h2>
      {propios.length > 0 && <ul className={listaClase}>{propios.map((x) => <li key={x.url}><Enlace a={x.url}>{x.titulo}</Enlace></li>)}</ul>}
      {grupos.map((g) => (
        <div key={g.titulo}>
          <h3>{g.titulo}</h3>
          <ul className={listaClase}>{g.items.map((x) => <li key={x.destino}><Enlace a={x.destino}>{x.etiqueta}</Enlace></li>)}</ul>
        </div>
      ))}
    </section>
  );
}
