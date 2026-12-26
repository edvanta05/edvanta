/** Salas de proyectos: convocatorias, propuestas e inscripción. */
import { useNombre } from '../components/AyudaWhatsApp';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Check, DoorOpen, FlaskConical, MessageSquare, Plus, UsersRound } from 'lucide-react';
import { del, get, post, put } from '../api';
import { Campo, Carga, Casilla, cx, Falla, Opciones, useAccion, Vacio } from '../comunidad/piezas';
import { useAsync } from '../hooks';
import { ConfirmDialog } from '../ui/Dialog';
import { TipoDeSala } from './Salas';

const ESTADO = {
  propuesto: 'En revisión de Edvanta', rechazado: 'No se abrirá por ahora', proxima: 'Próxima convocatoria', convocatoria: 'Convocatoria abierta',
  borrador: 'En borrador', revision_pares: 'Revisión de pares', revision_clinica: 'Revisión clínica', publicado: 'Publicado',
};

function Propuesta({ tipos, alEnviar, alCerrar }) {
  const [f, setF] = useState({ tipo: '', titulo: '', objetivo: '' });
  const { ocupado, error, setError, correr } = useAccion();
  const enviar = (e) => {
    e.preventDefault();
    if (!f.tipo) { setError('Elige el tipo de proyecto.'); return; }
    if (f.titulo.trim().length < 5 || f.objetivo.trim().length < 10) { setError('Escribe el nombre y el objetivo.'); return; }
    correr(async () => { await post('/proyectos', f); alEnviar(); });
  };
  return (
    <form className="cd nw" onSubmit={enviar}><h2>Nuevo proyecto</h2>
      <fieldset><legend>Tipo de proyecto</legend><Opciones etiqueta="Tipo de proyecto" items={tipos.map((t) => [t.clave, t.nombre])} valor={f.tipo} alCambiar={(tipo) => setF({ ...f, tipo })} /></fieldset>
      <Campo etiqueta="Nombre del proyecto" placeholder="Por ejemplo, Guía de almacenamiento en frío" maxLength={140} value={f.titulo} onChange={(e) => setF({ ...f, titulo: e.target.value })} />
      <Campo etiqueta="¿Qué quieren lograr?" multilinea placeholder="El objetivo en una o dos frases" maxLength={800} value={f.objetivo} onChange={(e) => setF({ ...f, objetivo: e.target.value })} />
      <Falla>{error}</Falla>
      <div className="act"><button className="btn g" disabled={ocupado}>{ocupado ? 'Enviando…' : 'Enviar propuesta'}</button><button type="button" className="btn o" onClick={alCerrar}>Cancelar</button></div>
    </form>
  );
}

function Inscripcion({ proyecto, alEnviar, alCerrar }) {
  const [f, setF] = useState({ interes: 'autoria', area: '', orcid: '', autoriza: false });
  const { ocupado, error, setError, correr } = useAccion();
  const enviar = (e) => {
    e.preventDefault();
    if (f.area.trim().length < 2) { setError('Escribe tu área.'); return; }
    if (!f.autoriza) { setError('Necesitamos tu autorización para organizar el equipo.'); return; }
    correr(async () => { await post(`/proyectos/${proyecto.id}/inscripcion`, { ...f, orcid: f.orcid.trim() || undefined }); alEnviar(); });
  };
  return (
    <form className="cd nw" onSubmit={enviar}><h2>Quiero participar en {proyecto.titulo}</h2>
      <fieldset><legend>¿Qué rol te interesa?</legend><Opciones etiqueta="Rol" items={[['autoria', 'Escribir'], ['revision', 'Revisar como par'], ['lider', 'Liderar el equipo']]} valor={f.interes} alCambiar={(interes) => setF({ ...f, interes })} /></fieldset>
      <Campo etiqueta="Tu área" placeholder="Por ejemplo, farmacia clínica" maxLength={120} value={f.area} onChange={(e) => setF({ ...f, area: e.target.value })} />
      <Campo etiqueta="ORCID, si tienes" placeholder="0000-0000-0000-0000" maxLength={40} value={f.orcid} onChange={(e) => setF({ ...f, orcid: e.target.value })} />
      <div className="rub"><Casilla marcada={f.autoriza} alCambiar={(autoriza) => setF({ ...f, autoriza })}>Autorizo usar estos datos para organizar este proyecto</Casilla></div>
      <Falla>{error}</Falla>
      <div className="act"><button className="btn g" disabled={ocupado}>{ocupado ? 'Enviando…' : 'Enviar inscripción'}</button><button type="button" className="btn o" onClick={alCerrar}>Cancelar</button></div>
    </form>
  );
}

const Listo = ({ titulo, children }) => <div className="okb pjo" role="status"><Check className="i" aria-hidden="true" /><div><b>{titulo}</b><p>{children}</p></div></div>;

/** Lo que cada persona puede hacer con un proyecto según su estado. */
function Acciones({ p, alInscribirme, alAvisar, alRetirar, ocupado, abierto }) {
  if (p.estado === 'publicado') return <a className="btn o" href={`/publicaciones/${p.slug}`}>Leer</a>;
  if (p.miRol) return <Link className="btn g" to={`/aula/proyectos/${p.id}`}><DoorOpen className="i" aria-hidden="true" />Entrar a la sala</Link>;
  if (p.estado === 'proxima') return <button type="button" className={cx('btn o', p.meAvisan && 'on')} aria-pressed={p.meAvisan} disabled={ocupado} onClick={() => alAvisar(p)}><Bell className="i" aria-hidden="true" />{p.meAvisan ? 'Te avisaremos' : 'Avisarme'}</button>;
  if (p.estado === 'convocatoria') {
    if (p.miInscripcion === 'pendiente') return <span className="estado"><Check className="i" aria-hidden="true" />Inscripción enviada</span>;
    if (p.miInscripcion === 'rechazada') return <span className="estado">El equipo ya está completo</span>;
    return <button type="button" className="btn g" aria-expanded={abierto} onClick={() => alInscribirme(p)}><MessageSquare className="i" aria-hidden="true" />Quiero participar</button>;
  }
  if (p.esMia && p.estado === 'propuesto') return <button type="button" className="btn o" onClick={() => alRetirar(p)}>Retirar la propuesta</button>;
  return <span className="estado">El equipo está trabajando</span>;
}

const FILTROS = [['', 'Todos'], ['proxima', 'Próximas convocatorias'], ['mias', 'Mis propuestas'], ['publicado', 'Publicados']];

export default function Proyectos() {
  const nombre = useNombre();
  const lista = useAsync(({ signal }) => get('/proyectos', { signal }), []);
  const [filtro, setFiltro] = useState('');
  const [proponiendo, setProponiendo] = useState(false);
  const [inscribo, setInscribo] = useState(null);
  const [hecho, setHecho] = useState('');
  const [retirar, setRetirar] = useState(null);
  const { ocupado, error, correr } = useAccion();
  const avisar = (p) => correr(async () => { await put(`/proyectos/${p.id}/avisarme`, { activo: !p.meAvisan }); lista.setData((d) => ({ ...d, items: d.items.map((x) => (x.id === p.id ? { ...x, meAvisan: !p.meAvisan } : x)) })); });
  const comunes = { alInscribirme: (p) => { setHecho(''); setInscribo(inscribo?.id === p.id ? null : p); }, alAvisar: avisar, alRetirar: setRetirar, ocupado };
  const formulario = inscribo && <Inscripcion proyecto={inscribo} alCerrar={() => setInscribo(null)} alEnviar={() => { setInscribo(null); setHecho('inscripcion'); lista.reload(); }} />;

  return (
    <main className="bd">
      <TipoDeSala activa="proyectos" />
      <section className="sh"><div><h1>Salas de proyectos</h1><p>{nombre ? `${nombre}, aquí` : 'Aquí'} puedes investigar y escribir con otros colegas. Cada proyecto termina en algo publicado en Edvanta.</p>
        <button type="button" className="btn g" aria-expanded={proponiendo} onClick={() => { setHecho(''); setProponiendo((v) => !v); }}><Plus className="i" aria-hidden="true" />Proponer un proyecto</button></div>
        <img src="/img/aula/salas-de-proyectos.webp" width="960" height="768" alt="" /></section>
      {hecho === 'propuesta' && <Listo titulo="Propuesta enviada">Edvanta la revisa y te avisa en las notificaciones. La ves en «Mis propuestas».</Listo>}
      {hecho === 'inscripcion' && <Listo titulo="Inscripción enviada">Edvanta arma el equipo y te avisa. Para firmar como autor se acepta el acuerdo de autoría y licencia dentro de la sala.</Listo>}
      <Carga estado={lista} etiqueta="Cargando los proyectos" filas={4}>
        {({ items, tipos }) => {
          const destacado = items.find((p) => p.miRol && p.estado !== 'publicado') || items.find((p) => p.estado === 'convocatoria');
          const resto = items.filter((p) => p.id !== destacado?.id && (filtro === '' ? !(p.esMia && ['propuesto', 'rechazado'].includes(p.estado)) : filtro === 'mias' ? p.esMia : p.estado === filtro));
          return (
            <>
              {proponiendo && <Propuesta tipos={tipos} alCerrar={() => setProponiendo(false)} alEnviar={() => { setProponiendo(false); setHecho('propuesta'); setFiltro('mias'); lista.reload(); }} />}
              {destacado && (
                <section className="cd pjf"><img src={destacado.imagen} width="935" height="815" alt="" /><div><span className="pjb e2">{ESTADO[destacado.estado]}</span><h2>{destacado.titulo}</h2>
                  <p>{destacado.objetivo}{destacado.producto && ` Producto final: ${destacado.producto.toLowerCase()}.`}</p>
                  <ul className="pjm"><li><UsersRound className="i" aria-hidden="true" />{destacado.minAutores} a {destacado.maxAutores} autores</li>{destacado.convoca && <li><MessageSquare className="i" aria-hidden="true" />{destacado.convoca}</li>}</ul>
                  <div className="act"><Acciones p={destacado} {...comunes} abierto={inscribo?.id === destacado.id} /></div></div></section>
              )}
              {inscribo && inscribo.id === destacado?.id && formulario}
              <Falla>{error}</Falla>
              <h2 className="pjh">Más proyectos</h2>
              <Opciones etiqueta="Filtrar proyectos" items={FILTROS} valor={filtro} alCambiar={setFiltro} />
              {inscribo && inscribo.id !== destacado?.id && formulario}
              {resto.length ? (
                <div className="g3 ro">
                  {resto.map((p) => (
                    <article key={p.id} className="cd tl"><img src={p.imagen} width="640" height="360" loading="lazy" alt="" /><div><span className="lb">{ESTADO[p.estado]}</span><h3>{p.titulo}</h3><p>{p.producto ? `Producto final: ${p.producto.toLowerCase()}.` : p.objetivo}</p>{p.convoca && <small className="pjg">{p.convoca}</small>}<div className="rf"><Acciones p={p} {...comunes} abierto={inscribo?.id === p.id} /></div></div></article>
                  ))}
                </div>
              ) : <Vacio icono={FlaskConical} titulo={filtro === 'mias' ? 'Todavía no has propuesto un proyecto' : 'No hay proyectos aquí por ahora'}>{filtro === 'mias' ? 'Cuéntanos qué quieres investigar o escribir en equipo.' : 'Mira los demás filtros o propón uno.'}</Vacio>}
            </>
          );
        }}
      </Carga>
      <ConfirmDialog open={Boolean(retirar)} onClose={() => setRetirar(null)} title="Retirar la propuesta" confirmLabel="Retirar" description={retirar?.titulo} onConfirm={async () => { await del(`/proyectos/${retirar.id}`); lista.reload(); }} />
    </main>
  );
}
