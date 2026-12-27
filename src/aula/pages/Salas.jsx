/** Salas de estudio: encontrar una, unirse o abrir la propia. */
import { useNombre } from '../components/AyudaWhatsApp';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, BookOpen, LayoutGrid, MessagesSquare, Plus, Trophy, UsersRound } from 'lucide-react';
import { get, post } from '../api';
import { AREAS, Campo, Carga, Falla, haceCuanto, Opciones, Puntos, useAccion, Vacio } from '../comunidad/piezas';
import { useAsync } from '../hooks';
import { DE_AREA, DE_SALA_CLAVE, Ficha, TONO_DE_AREA } from '../salas/iconos';
import { plural } from '../labels';
import { ConfirmDialog } from '../ui/Dialog';

// Empleabilidad vive en el muro: no tiene salas propias.
const DE_SALA = AREAS.filter(([a]) => a !== 'empleabilidad').map(([a, t]) => [a, t, DE_AREA[a]]);

export function TipoDeSala({ activa }) {
  const fila = useRef(null);
  // En el celular la fila se desliza: la sección abierta siempre queda a la vista.
  useEffect(() => { const el = fila.current?.querySelector('.on'); if (el) fila.current.scrollLeft = el.offsetLeft - 20; }, [activa]);
  return (
    <nav ref={fila} className="tbs pjt" aria-label="Tipo de sala">
      {[['estudio', '/aula/salas', 'Salas de estudio', BookOpen], ['proyectos', '/aula/proyectos', 'Salas de proyectos', UsersRound], ['concurso', '/aula/concurso', 'Concurso', Trophy]].map(([c, to, t, Icono]) => (
        <Link key={c} className={activa === c ? 'tt on' : 'tt'} to={to} aria-current={activa === c ? 'page' : undefined}><Icono className="i" aria-hidden="true" />{t}</Link>
      ))}
    </nav>
  );
}

function NuevaSala({ alCerrar }) {
  const navigate = useNavigate();
  const [f, setF] = useState({ nombre: '', area: '', descripcion: '' });
  const { ocupado, error, setError, correr } = useAccion();
  const crear = (e) => {
    e.preventDefault();
    if (f.nombre.trim().length < 3) { setError('Ponle un nombre a la sala.'); return; }
    if (!f.area) { setError('Elige el área de la sala.'); return; }
    correr(async () => { const { id } = await post('/salas', { ...f, nombre: f.nombre.trim() }); navigate(`/aula/salas/${id}`); });
  };
  return (
    <form className="cd nw" onSubmit={crear}>
      <h2>Nueva sala</h2>
      <Campo etiqueta="Nombre de la sala" placeholder="Por ejemplo, Farmacología renal" maxLength={80} value={f.nombre} onChange={(e) => setF({ ...f, nombre: e.target.value })} />
      <fieldset><legend>Área</legend><Opciones etiqueta="Área" items={DE_SALA} valor={f.area} alCambiar={(area) => setF({ ...f, area })} /></fieldset>
      <Campo etiqueta="¿Qué van a estudiar? (opcional)" placeholder="Una frase para quien está pensando en unirse" maxLength={240} value={f.descripcion} onChange={(e) => setF({ ...f, descripcion: e.target.value })} />
      <Falla>{error}</Falla>
      <div className="act"><button className="btn g" disabled={ocupado}>{ocupado ? 'Creando…' : 'Crear sala'}</button><button type="button" className="btn o" onClick={alCerrar}>Cancelar</button></div>
    </form>
  );
}

function TarjetaDeSala({ sala, alUnirme, alSalir, ocupado }) {
  return (
    <article className="cd tl">
      <img src={sala.imagen} width="640" height="360" loading="lazy" alt="" />
      <div>
        <Ficha icono={DE_SALA_CLAVE[sala.clave] || DE_AREA[sala.area] || MessagesSquare} tono={TONO_DE_AREA[sala.area]} className="llena enfoto" />
        <span className="lb">{sala.areaNombre}</span><h3>{sala.nombre}</h3><p>{sala.descripcion || 'Sala abierta por la comunidad.'}</p>
        {(sala.mensajes7 > 0 || sala.ultimoMensaje) && (
          <small className="rs-act"><Activity className="i" aria-hidden="true" />{sala.mensajes7 > 0 ? `${plural(sala.mensajes7, 'mensaje')} esta semana` : `Último mensaje ${haceCuanto(sala.ultimoMensaje)}`}</small>
        )}
        {sala.soyMiembro
          ? <div className="rto"><Puntos hechos={Math.min(sala.reto, sala.misAportes)} total={sala.reto} />Reto: {Math.min(sala.reto, sala.misAportes)} de {sala.reto} aportes esta semana</div>
          : <small className="pjg">{sala.integrantes ? plural(sala.integrantes, 'integrante') : 'Puedes ser la primera persona en entrar'}</small>}
        <div className="rf">
          {sala.soyMiembro ? (
            <><Link className="btn g" to={`/aula/salas/${sala.id}`}><MessagesSquare className="i" aria-hidden="true" />Entrar</Link>
              <button type="button" className="btn sal" onClick={() => alSalir(sala)} aria-label={`Salir de ${sala.nombre}`}>Salir</button></>
          ) : <button type="button" className="btn o" disabled={ocupado} onClick={() => alUnirme(sala)} aria-label={`Unirme a ${sala.nombre}`}>{ocupado ? 'Entrando…' : 'Unirme'}</button>}
        </div>
      </div>
    </article>
  );
}

export default function Salas() {
  const nombre = useNombre();
  const navigate = useNavigate();
  const [area, setArea] = useState('');
  const [creando, setCreando] = useState(false);
  const [saliendo, setSaliendo] = useState(null);
  const [entrando, setEntrando] = useState(null);
  const { error, correr } = useAccion();
  const salas = useAsync(({ signal }) => get('/salas', { signal }), []);
  const unirme = (s) => {
    setEntrando(s.id);
    correr(async () => { await post(`/salas/${s.id}/unirme`); navigate(`/aula/salas/${s.id}`); }).finally(() => setEntrando(null));
  };
  return (
    <main className="bd">
      <TipoDeSala activa="estudio" />
      <section className="sh">
        <div><h1>Salas de estudio</h1><p>{nombre ? `${nombre}, estudiar` : 'Estudiar'} en compañía es más fácil. En cada sala de Edvanta hay una ruta de temas, artículos para leer, ideas para investigar y colegas con quienes hablarlo.</p>
          <button type="button" className="btn g" aria-expanded={creando} onClick={() => setCreando((v) => !v)}><Plus className="i" aria-hidden="true" />Crear una sala</button></div>
        <img src="/img/aula/salas-de-estudio.webp" width="1100" height="467" alt="" />
      </section>
      {creando && <NuevaSala alCerrar={() => setCreando(false)} />}
      <Opciones etiqueta="Filtrar por área" items={[['', 'Todas', LayoutGrid], ...DE_SALA]} valor={area} alCambiar={setArea} />
      <Falla>{error}</Falla>
      <Carga estado={salas} etiqueta="Cargando las salas" filas={4}>
        {({ items }) => {
          const lista = items.filter((s) => !area || s.area === area);
          return lista.length
            ? <div className="g3 ro">{lista.map((s) => <TarjetaDeSala key={s.id} sala={s} alUnirme={unirme} alSalir={setSaliendo} ocupado={entrando === s.id} />)}</div>
            : <Vacio icono={MessagesSquare} titulo="Todavía no hay salas en esta área" accion={<button type="button" className="btn o" onClick={() => { setCreando(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Crear la primera</button>}>Abre una y tus colegas la verán aquí.</Vacio>;
        }}
      </Carga>
      <ConfirmDialog
        open={Boolean(saliendo)} onClose={() => setSaliendo(null)} title={`Salir de ${saliendo?.nombre || 'la sala'}`} confirmLabel="Salir de la sala"
        description="Dejas de ver sus mensajes y sus sesiones. Puedes volver cuando quieras."
        onConfirm={async () => { await post(`/salas/${saliendo.id}/salir`); salas.reload(); }}
      />
    </main>
  );
}
