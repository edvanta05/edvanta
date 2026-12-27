/**
 * «Mi semana»: las metas de la semana del estudiante.
 *
 * Hoy no se muestra en ninguna página. Estaba en la columna derecha de
 * Mi aula y se retiró para dejarle el ancho al contenido. La API
 * (`/perfil/semana`, `/perfil/metas`) y los datos de cada estudiante
 * siguen ahí, así que volver a mostrarla es ponerla donde se quiera:
 *
 *   <MiSemana semana={s.semana} alCambiar={(n) => ...} />
 */
import { useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { del, patch, post } from '../api';
import { Anillo, cx, Falla, useAccion } from './piezas';

export default function MiSemana({ semana, alCambiar }) {
  const [texto, setTexto] = useState('');
  const [abierto, setAbierto] = useState(false);
  const { ocupado, error, correr } = useAccion();
  const cambiar = (fn) => correr(async () => { alCambiar(await fn()); });
  const agregar = (e) => {
    e.preventDefault();
    if (!texto.trim()) return;
    cambiar(async () => { const s = await post('/perfil/metas', { texto: texto.trim() }); setTexto(''); setAbierto(false); return s; });
  };
  return (
    <section className="cd">
      <div className="rg">
        <Anillo hechas={semana.hechas} total={semana.total} />
        <div><h2>Mi semana</h2><p>{semana.hechas} de {semana.total} metas cumplidas</p></div>
      </div>
      <ul className="tk">
        {semana.items.map((m) => (
          <li key={m.id}>
            {m.automatica ? (
              // Las de Edvanta se cumplen solas al hacer la actividad.
              m.enlace && !m.hecha
                ? (m.enlace.startsWith('#')
                  ? <a className="meta" href={m.enlace}><i /><span>{m.texto}</span></a>
                  : <Link className="meta" to={m.enlace}><i /><span>{m.texto}</span></Link>)
                : <span className={cx('meta', m.hecha && 'on')}><i>{m.hecha && <Check className="i" aria-hidden="true" />}</i><span>{m.texto}</span>{m.hecha && <span className="sr-only"> (cumplida)</span>}</span>
            ) : (
              <>
                <button type="button" role="checkbox" aria-checked={m.hecha} className={m.hecha ? 'on' : undefined} disabled={ocupado} onClick={() => cambiar(() => patch(`/perfil/metas/${m.id}`, { hecha: !m.hecha }))}>
                  <i><Check className="i" aria-hidden="true" /></i><span>{m.texto}</span>
                </button>
                <button type="button" className="quitar" aria-label={`Quitar la meta: ${m.texto}`} disabled={ocupado} onClick={() => cambiar(() => del(`/perfil/metas/${m.id}`))}><X className="i" aria-hidden="true" /></button>
              </>
            )}
          </li>
        ))}
      </ul>
      {semana.puedeAgregar && (abierto ? (
        <form className="fld corto" onSubmit={agregar}>
          <input autoFocus aria-label="Nueva meta de esta semana" placeholder="Por ejemplo, leer un artículo" maxLength={120} value={texto} onChange={(e) => setTexto(e.target.value)} />
          <button className="go" type="submit" aria-label="Agregar meta" disabled={ocupado}><Plus className="i" aria-hidden="true" /></button>
        </form>
      ) : <button type="button" className="lkb" onClick={() => setAbierto(true)}><Plus className="i" aria-hidden="true" />Agregar una meta</button>)}
      <Falla>{error}</Falla>
    </section>
  );
}
