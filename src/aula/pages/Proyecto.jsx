/**
 * La sala de un proyecto: resumen, tareas, documento, fuentes, revisión y
 * equipo. Lo que cada quien puede hacer lo decide el servidor (`puedo`).
 */
import { useEffect, useRef, useState } from 'react';
import { Link } from '../navegacion';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Award, Check, FlaskConical, Newspaper, PencilLine, Plus, Send, ShieldCheck, Stethoscope, Trash2, UsersRound, X,
} from 'lucide-react';
import { del, get, patch, post, put } from '../api';
import {
  Avatar, Barra, Campo, Carga, Casilla, ConEnlaces, cx, Falla, fechaCorta, haceCuanto, Interruptor, Opciones, Pestanas, Puntos, useAccion, Vacio,
} from '../comunidad/piezas';
import { useAsync } from '../hooks';
import { useToast } from '../ui/Toast';

const PARTES = [['resumen', 'Resumen'], ['tareas', 'Tareas'], ['documento', 'Documento'], ['fuentes', 'Fuentes'], ['revision', 'Revisión'], ['equipo', 'Equipo']];
const ETAPAS = [['En borrador', PencilLine], ['Revisión de pares', UsersRound], ['Revisión clínica', Stethoscope], ['Publicado', Newspaper]];
const ROL = { lider: 'Líder del equipo', autor: 'Autoría', par: 'Par revisor', clinica: 'Revisión clínica' };
/** Los cuatro criterios del ICMJE, en el orden que guarda el servidor. */
export const APORTES = [
  'Diseñé el trabajo, o busqué, analicé o interpreté la información',
  'Escribí el documento o lo revisé a fondo en su contenido',
  'Aprobé la versión final que se va a publicar',
  'Respondo por la exactitud de todo el trabajo',
];
const TIPO_CONSTANCIA = { autoria: 'Constancia de autoría', revision: 'Constancia de revisión', participacion: 'Constancia de participación' };
const palabras = (t) => (t.trim() ? t.trim().split(/\s+/).length : 0);
const nombreDe = (a) => (a.yo ? 'Tú' : a.nombre);

/* ── Resumen ──────────────────────────────────────────────── */

function Resumen({ p, ir, hacer, ocupado }) {
  const hechas = p.tareas.filter((t) => t.estado === 2).length;
  const listas = p.secciones.filter((s) => s.estado === 2).length;
  const verificadas = p.fuentes.filter((f) => f.verificada).length;
  const cuentas = [['tareas', `${hechas} de ${p.tareas.length}`, 'tareas terminadas'], ['documento', `${listas} de ${p.secciones.length}`, 'secciones listas'], ['fuentes', `${verificadas} de ${Math.max(p.delConcurso ? 10 : 3, p.fuentes.length)}`, 'fuentes verificadas']];
  return (
    <>
      <section className="cd"><h2>Qué vamos a lograr</h2><p>{p.objetivo}</p>
        <dl className="pjd">
          <div><dt>Producto final</dt><dd>{p.producto || 'Por definir'}</dd></div><div><dt>Quién convoca</dt><dd>{p.convoca || 'Comunidad Edvanta'}</dd></div>
          <div><dt>Fecha de cierre</dt><dd>{p.puedo.organizar && p.puedo.escribir ? <input type="date" aria-label="Fecha de cierre" value={p.cierre || ''} disabled={ocupado} onChange={(e) => hacer(() => patch(`/proyectos/${p.id}`, { cierre: e.target.value || null }))} /> : p.cierre ? fechaCorta(p.cierre) : 'Sin fecha'}</dd></div>
        </dl>
      </section>
      <section className="cd"><div className="h0"><h2>Avance</h2><b className="num">{p.avance} %</b></div><Barra valor={p.avance} etiqueta="Avance del proyecto" />
        <ul className="pja">{cuentas.map(([a, n, t]) => <li key={a}><button type="button" onClick={() => ir(a)}><b>{n}</b><em>{t}</em><ArrowRight className="i" aria-hidden="true" /></button></li>)}</ul>
      </section>
      <section className="cd"><h2>Lo último en la sala</h2>
        {p.actividad.length ? <ul className="pjl">{p.actividad.map((a) => <li key={a.id}>{a.autor && <b>{nombreDe(a.autor)}: </b>}{a.texto} <small>{haceCuanto(a.creadaEl)}</small></li>)}</ul> : <p>Todavía no hay movimientos.</p>}
      </section>
    </>
  );
}

/* ── Tareas ───────────────────────────────────────────────── */

const COLUMNAS = [['Por hacer', 'Empezar'], ['En curso', 'Terminar'], ['Lista', '']];

function Tareas({ p, hacer, ocupado }) {
  const [mias, setMias] = useState(false);
  const [f, setF] = useState({ texto: '', responsableId: '', fecha: '' });
  const quienes = p.equipo.filter((e) => ['lider', 'autor'].includes(e.rol));
  const agregar = (e) => {
    e.preventDefault();
    if (f.texto.trim().length < 2) return;
    hacer(async () => { await post(`/proyectos/${p.id}/tareas`, { texto: f.texto.trim(), responsableId: f.responsableId ? Number(f.responsableId) : null, fecha: f.fecha || null }); setF({ texto: '', responsableId: '', fecha: '' }); });
  };
  const visibles = p.tareas.filter((t) => !mias || t.responsable?.yo);
  return (
    <>
      <section className="cd"><div className="h0"><h2>Tareas</h2><div className="chs"><button type="button" className={cx('ch', mias && 'on')} aria-pressed={mias} onClick={() => setMias(!mias)}>Solo las mías</button></div></div>
        {p.puedo.escribir ? (
          <form className="pjn" onSubmit={agregar}>
            <div className="fld"><input aria-label="Nueva tarea" placeholder="¿Qué falta por hacer?" maxLength={300} value={f.texto} onChange={(e) => setF({ ...f, texto: e.target.value })} /><button className="go" type="submit" aria-label="Agregar tarea" disabled={ocupado}><Plus className="i" aria-hidden="true" /></button></div>
            <label>Responsable<select value={f.responsableId} onChange={(e) => setF({ ...f, responsableId: e.target.value })}><option value="">Sin asignar</option>{quienes.map((q) => <option key={q.id} value={q.id}>{nombreDe(q)}</option>)}</select></label>
            <label>Fecha<input type="date" value={f.fecha} onChange={(e) => setF({ ...f, fecha: e.target.value })} /></label>
          </form>
        ) : <p>Las tareas se mueven mientras el documento está en borrador.</p>}
      </section>
      <div className="pjk">
        {COLUMNAS.map(([titulo, sigue], n) => {
          const suyas = visibles.filter((t) => t.estado === n);
          return (
            <section key={titulo}><h3>{titulo} <b>{suyas.length}</b></h3>
              {suyas.map((t) => (
                <article key={t.id} className="pjtk"><p>{t.texto}</p>
                  <small>{t.esCambio && <>Cambio pedido en la revisión<br /></>}{t.responsable ? (t.responsable.yo ? 'Tú' : t.responsable.nombre) : 'Sin asignar'}{t.fecha && <><br />Para el {fechaCorta(t.fecha)}</>}</small>
                  {p.puedo.escribir && (
                    <div>
                      {n > 0 && <button type="button" className="bb" aria-label={`Devolver: ${t.texto}`} disabled={ocupado} onClick={() => hacer(() => patch(`/proyectos/${p.id}/tareas/${t.id}`, { estado: n - 1 }))}><ArrowLeft className="i" aria-hidden="true" /></button>}
                      {n < 2 && <button type="button" className="nn" aria-label={`${sigue}: ${t.texto}`} disabled={ocupado} onClick={() => hacer(() => patch(`/proyectos/${p.id}/tareas/${t.id}`, { estado: n + 1 }))}>{sigue}<ArrowRight className="i" aria-hidden="true" /></button>}
                      {!t.esCambio && <button type="button" className="bb" aria-label={`Borrar: ${t.texto}`} disabled={ocupado} onClick={() => hacer(() => del(`/proyectos/${p.id}/tareas/${t.id}`))}><Trash2 className="i" aria-hidden="true" /></button>}
                    </div>
                  )}
                </article>
              ))}
              {!suyas.length && <small className="nada">Nada por aquí</small>}
            </section>
          );
        })}
      </div>
    </>
  );
}

/* ── Documento ────────────────────────────────────────────── */

/**
 * Una sección se guarda sola al dejar de escribir. Si otra persona guardó
 * entre tanto, el servidor responde 409: se conserva el texto en pantalla
 * y se explica cómo unirlo, en vez de pisar el trabajo de nadie.
 */
function Seccion({ p, s, alGuardar, recargar }) {
  const [texto, setTexto] = useState(s.texto);
  const [aviso, setAviso] = useState('');
  const [choque, setChoque] = useState(false);
  const [error, setError] = useState('');
  const [nota, setNota] = useState('');
  const comentar = useAccion();
  const version = useRef(s.version);
  const guardado = useRef(s.texto);
  const estado = useRef(s.estado);
  const cola = useRef(Promise.resolve());
  const vivo = useRef(true);
  const pendiente = useRef(s.texto);
  const puede = p.puedo.escribir;

  const guardar = (nuevoTexto, nuevoEstado) => {
    // Uno tras otro: cada guardado necesita la versión que deja el anterior.
    cola.current = cola.current.then(async () => {
      if (nuevoTexto === guardado.current && nuevoEstado === estado.current) return;
      if (vivo.current) { setAviso('Guardando…'); setError(''); }
      try {
        const r = await put(`/proyectos/${p.id}/secciones/${s.clave}`, { texto: nuevoTexto, estado: nuevoEstado, version: version.current });
        const mia = r.secciones.find((x) => x.clave === s.clave);
        version.current = mia.version; guardado.current = nuevoTexto; estado.current = mia.estado;
        alGuardar(r);
        if (vivo.current) setAviso('Guardado');
      } catch (e) {
        if (!vivo.current) return;
        setAviso(''); setError(e.message); setChoque(e.code === 'version_vieja');
      }
    });
    return cola.current;
  };
  const guardarRef = useRef(guardar);
  guardarRef.current = guardar;

  useEffect(() => {
    if (!puede || choque || texto === guardado.current) return undefined;
    const id = setTimeout(() => guardarRef.current(texto, estado.current), 1200);
    return () => clearTimeout(id);
  }, [texto, puede, choque]);
  // Al cambiar de sección o de página se guarda lo que faltaba.
  useEffect(() => {
    vivo.current = true;
    return () => { vivo.current = false; if (puede && pendiente.current !== guardado.current) guardarRef.current(pendiente.current, estado.current); };
  }, [puede]);

  const enviar = (e) => {
    e.preventDefault();
    if (!nota.trim()) return;
    comentar.correr(async () => { await post(`/proyectos/${p.id}/secciones/${s.clave}/comentarios`, { cuerpo: nota.trim() }); setNota(''); await recargar(); });
  };
  return (
    <div className="pjw">
      <h2>{s.titulo}</h2><p>{s.ayuda}</p>
      {puede
        ? <textarea className="xt" rows={12} aria-label={s.titulo} placeholder="Escribe aquí esta sección" maxLength={40000} value={texto} onChange={(e) => { setTexto(e.target.value); pendiente.current = e.target.value; setAviso('Sin guardar'); }} />
        : <div className="leer">{s.texto || 'Esta sección todavía no se ha escrito.'}</div>}
      <div className="pjx"><em>{palabras(puede ? texto : s.texto)} palabras</em><em role="status">{puede ? aviso || 'Se guarda mientras escribes' : s.editadaPor ? `Última edición de ${s.editadaPor}` : ''}</em></div>
      {error && <><Falla>{error}</Falla>{choque && <button type="button" className="lkb" onClick={async () => { await navigator.clipboard?.writeText(texto).catch(() => {}); pendiente.current = guardado.current; recargar(true); }}>Copiar mi texto y cargar la versión nueva</button>}</>}
      {puede && <Opciones etiqueta="Estado de la sección" items={[[0, 'Por escribir'], [1, 'En borrador'], [2, 'Lista']]} valor={s.estado} alCambiar={(n) => guardar(texto, n)} />}
      <h3>Comentarios del equipo</h3>
      <ul className="pjc">{s.comentarios.map((c) => <li key={c.id}><b>{nombreDe(c.autor)} <small>{haceCuanto(c.creadoEl)}</small></b><ConEnlaces texto={c.cuerpo} /></li>)}{!s.comentarios.length && <li>Sin comentarios en esta sección.</li>}</ul>
      {p.puedo.comentar && p.estado !== 'publicado' && <form className="fld" onSubmit={enviar}><input aria-label="Escribe un comentario" placeholder="Comenta esta sección" maxLength={1000} value={nota} onChange={(e) => setNota(e.target.value)} /><button className="go" type="submit" aria-label="Enviar comentario" disabled={comentar.ocupado}><Send className="i" aria-hidden="true" /></button></form>}
      <Falla>{comentar.error}</Falla>
    </div>
  );
}

function Documento({ p, alGuardar, recargar }) {
  const [clave, setClave] = useState(p.secciones[0].clave);
  const [vuelta, setVuelta] = useState(0);
  const s = p.secciones.find((x) => x.clave === clave);
  return (
    <section className="cd pje">
      <nav aria-label="Secciones del documento">{p.secciones.map((x) => <button key={x.clave} type="button" className={x.clave === clave ? 'on' : undefined} aria-pressed={x.clave === clave} onClick={() => setClave(x.clave)}><i className={`d${x.estado}`} />{x.titulo}<span className="sr-only"> ({['por escribir', 'en borrador', 'lista'][x.estado]})</span></button>)}</nav>
      <Seccion key={`${clave}-${vuelta}`} p={p} s={s} alGuardar={alGuardar} recargar={async (deNuevo) => { await recargar(); if (deNuevo) setVuelta((v) => v + 1); }} />
    </section>
  );
}

/* ── Fuentes ──────────────────────────────────────────────── */

function Fuentes({ p, hacer, ocupado }) {
  const [f, setF] = useState({ titulo: '', doi: '' });
  const verificadas = p.fuentes.filter((x) => x.verificada).length;
  const agregar = (e) => { e.preventDefault(); hacer(async () => { await post(`/proyectos/${p.id}/fuentes`, f); setF({ titulo: '', doi: '' }); }); };
  return (
    <>
      {p.puedo.escribir && (
        <form className="cd" onSubmit={agregar}><h2>Agregar una fuente</h2><p>Registra el DOI para que cualquiera pueda abrirla y verificarla.</p>
          <div className="pjn pj2"><label>Título<input className="pji" required minLength={3} maxLength={400} placeholder="Título del artículo o guía" value={f.titulo} onChange={(e) => setF({ ...f, titulo: e.target.value })} /></label><label>DOI<input className="pji" required maxLength={300} placeholder="10.0000/ejemplo" value={f.doi} onChange={(e) => setF({ ...f, doi: e.target.value })} /></label></div>
          <div className="act"><button className="btn g" disabled={ocupado}><Plus className="i" aria-hidden="true" />Agregar fuente</button></div>
        </form>
      )}
      <section className="cd"><div className="h0"><h2>Fuentes del proyecto</h2><b className="num">{verificadas} de {p.fuentes.length}</b></div><p>Otra persona del equipo la abre, confirma que dice lo que citamos y la marca.</p>
        <ul className="pjq">
          {p.fuentes.map((x) => (
            <li key={x.id}><div><b>{x.titulo}</b><a href={`https://doi.org/${encodeURI(x.doi)}`} target="_blank" rel="noopener noreferrer">doi.org/{x.doi}</a><small>{x.verificada ? `Verificada por ${x.verificadaPor || 'el equipo'}` : `Agregada por ${x.laAgregueYo ? 'ti: la verifica otra persona' : x.agregadaPor || 'el equipo'}`}</small></div>
              {p.puedo.escribir && <button type="button" className={cx('ch', x.verificada && 'on')} aria-pressed={x.verificada} disabled={ocupado || (x.laAgregueYo && !x.verificada)} onClick={() => hacer(() => put(`/proyectos/${p.id}/fuentes/${x.id}/verificada`, { verificada: !x.verificada }))}>{x.verificada ? 'Verificada' : 'Marcar como verificada'}</button>}
              {p.puedo.escribir && (x.laAgregueYo || p.puedo.organizar) && <button type="button" className="clr" aria-label={`Quitar ${x.titulo}`} disabled={ocupado} onClick={() => hacer(() => del(`/proyectos/${p.id}/fuentes/${x.id}`))}><X className="i" aria-hidden="true" /></button>}</li>
          ))}
        </ul>
        {!p.fuentes.length && <p>Todavía no hay fuentes. Se necesitan al menos tres verificadas para enviar el documento a revisión.</p>}
      </section>
    </>
  );
}

/* ── Revisión y publicación ───────────────────────────────── */

function Lista({ p, ir, hacer, ocupado }) {
  const [ia, setIa] = useState(p.usoIa || '');
  const faltan = p.requisitos.filter((r) => !r.ok).length;
  return (
    <section className="cd"><h2>{p.delConcurso ? 'Antes de entregar' : p.conCambios ? 'Resolver y volver a enviar' : 'Enviar a revisión'}</h2><p>{p.delConcurso ? 'Completa la lista. La entrega se hace en la página del concurso.' : p.conCambios ? 'Quien revisó pidió cambios. Están en las tareas.' : 'Cuando la lista esté completa, dos pares revisan el documento.'}</p>
      <ul className="pjy">{p.requisitos.map((r) => <li key={r.clave} className={r.ok ? 'ok' : undefined}><i><Check className="i" aria-hidden="true" /></i><span>{r.texto}<span className="sr-only">{r.ok ? ' (listo)' : ' (falta)'}</span></span>{!r.ok && r.ir && <button type="button" className="lkb" onClick={() => ir(r.ir)}>Completar</button>}</li>)}</ul>
      {p.puedo.escribir && (
        <>
          <form className="mini-f" onSubmit={(e) => { e.preventDefault(); hacer(() => patch(`/proyectos/${p.id}`, { usoIa: ia.trim() || null })); }}>
            <Campo etiqueta="Uso de inteligencia artificial" ayuda="Se publica con el artículo. Por ejemplo: «No usamos IA» o «La usamos para corregir el estilo y revisamos el resultado»." multilinea rows={2} maxLength={500} value={ia} onChange={(e) => setIa(e.target.value)} />
            <button className="btn o" disabled={ocupado || ia.trim() === (p.usoIa || '')}>Guardar la declaración</button>
          </form>
          <div className="rub"><Casilla marcada={p.sinPacientes} disabled={ocupado} alCambiar={(v) => hacer(() => patch(`/proyectos/${p.id}`, { sinPacientes: v }))}>Confirmamos que no hay datos de pacientes ni dosis individuales</Casilla></div>
          <div className="act">{p.delConcurso ? <Link className="btn g" to="/aula/concurso">Ver requisitos y entregar</Link> : <button type="button" className="btn g" disabled={ocupado || faltan > 0} onClick={() => hacer(() => post(`/proyectos/${p.id}/enviar`), 'El documento está en revisión.')}><Send className="i" aria-hidden="true" />{faltan ? `Faltan ${faltan} ${faltan === 1 ? 'punto' : 'puntos'}` : 'Enviar a revisión'}</button>}</div>
        </>
      )}
    </section>
  );
}

function Revisar({ p, hacer, ocupado, ir }) {
  const [marcas, setMarcas] = useState([]);
  const [comentarios, setComentarios] = useState('');
  const clinica = p.estado === 'revision_clinica';
  const tipo = clinica ? 'clinica' : 'par';
  const quienes = p.equipo.filter((e) => e.rol === tipo);
  const decidir = (decision) => hacer(() => post(`/proyectos/${p.id}/revisiones`, { decision, comentarios: comentarios.trim() || undefined, lista: marcas }), decision === 'aprobar' ? 'Aprobado. Gracias por revisar.' : 'Enviamos tus cambios al equipo.');
  return (
    <section className="cd"><h2>{clinica ? 'Revisión clínica' : 'Revisión de pares'}</h2><p>{clinica ? 'Una persona del equipo docente de Edvanta revisa y firma antes de publicar.' : 'Dos químicos farmacéuticos de la comunidad revisan con la misma lista.'}</p>
      <div className="pjz">{quienes.map((q) => { const r = p.revisiones.find((x) => x.tipo === tipo && x.autor.id === q.id); return <div key={q.id} className={r?.decision === 'aprobar' ? 'ok' : undefined}><b>{nombreDe(q)}</b><em>{!r ? 'Pendiente' : r.decision === 'aprobar' ? 'Aprobó' : 'Pidió cambios'}</em></div>; })}{!quienes.length && <div><b>Por asignar</b><em>Edvanta asigna a quien revisa</em></div>}</div>
      {p.puedo.revisar && (
        <>
          <button type="button" className="lkb" onClick={() => ir('documento')}>Leer el documento<ArrowRight className="i" aria-hidden="true" /></button>
          <div className="rub">{p.listaDeRevision.map((t, i) => <Casilla key={t} marcada={marcas.includes(i)} alCambiar={(v) => setMarcas(v ? [...marcas, i] : marcas.filter((x) => x !== i))}>{t}</Casilla>)}</div>
          <Campo etiqueta="Comentarios para el equipo" multilinea placeholder="Qué cambiarías y por qué" maxLength={3000} value={comentarios} onChange={(e) => setComentarios(e.target.value)} />
          <p>Tu nombre aparece en la publicación como quien hizo esta revisión.</p>
          <div className="act"><button type="button" className="btn g" disabled={ocupado || marcas.length < p.listaDeRevision.length} onClick={() => decidir('aprobar')}><Check className="i" aria-hidden="true" />{clinica ? 'Firmar y publicar' : 'Aprobar'}</button><button type="button" className="btn o" disabled={ocupado || !comentarios.trim()} onClick={() => decidir('cambios')}>Pedir cambios</button></div>
          <small className="nota">Para aprobar, marca los cinco puntos. Para pedir cambios, escribe qué falta.</small>
        </>
      )}
    </section>
  );
}

function Publicado({ p, hacer, ocupado }) {
  return (
    <section className="cd pjfin"><h2>Publicado</h2><p>El artículo aparece en Edvanta con autores, revisión, fecha y fuentes. Cada participante recibe su constancia.</p>
      <div className="pjco">{p.constancias.map((c) => <article key={c.codigo}><img src="/img/logo-edvanta.png" width="104" height="56" alt="" /><small>{TIPO_CONSTANCIA[c.tipo]}</small><b>{c.titular}</b><em>{c.codigo}</em></article>)}</div>
      <div className="act">{p.constancias.filter((c) => c.mia).map((c) => <button key={c.codigo} type="button" className="btn g" aria-pressed={c.enPerfil} disabled={ocupado} onClick={() => hacer(() => patch(`/perfil/constancias/${c.codigo}`, { enPerfil: !c.enPerfil }))}><Award className="i" aria-hidden="true" />{c.enPerfil ? 'Está en mi perfil' : 'Agregar a mi perfil'}</button>)}<a className="btn o" href={`/publicaciones/${p.slug}`}><Newspaper className="i" aria-hidden="true" />Ver la publicación</a></div>
    </section>
  );
}

function Revision(props) {
  const { p } = props;
  const recibidos = p.revisiones.filter((r) => r.comentarios);
  return (
    <>
      {['convocatoria', 'borrador'].includes(p.estado) && <Lista {...props} />}
      {['revision_pares', 'revision_clinica'].includes(p.estado) && <Revisar key={p.estado} {...props} />}
      {p.estado === 'publicado' && <Publicado {...props} />}
      {recibidos.length > 0 && <section className="cd"><h2>Comentarios de la revisión</h2><ul className="pjc">{recibidos.map((r) => <li key={r.id}><b>{nombreDe(r.autor)}, {r.decision === 'aprobar' ? 'aprobó' : 'pidió cambios'} <small>{haceCuanto(r.creadaEl)}</small></b><ConEnlaces texto={r.comentarios} /></li>)}</ul></section>}
    </>
  );
}

/* ── Equipo ───────────────────────────────────────────────── */

function Equipo({ p, hacer, ocupado }) {
  const yo = p.equipo.find((e) => e.yo);
  const escribo = yo && ['lider', 'autor'].includes(yo.rol);
  const aportes = APORTES.map((_, i) => Boolean(yo?.aportes?.[i]));
  const guardar = (nuevos, acepta) => hacer(() => put(`/proyectos/${p.id}/mi-aporte`, { aportes: nuevos, acepta }));
  return (
    <>
      <section className="cd"><h2>Equipo</h2><p>Firma como autor quien cumple los cuatro criterios del ICMJE. Quien no los cumple va en agradecimientos.</p>
        <ul className="pju">
          {p.equipo.map((e) => {
            const escribe = ['lider', 'autor'].includes(e.rol);
            const n = (e.aportes || []).filter(Boolean).length;
            const firma = n === 4 && e.acepto;
            return <li key={e.id}><Avatar iniciales={e.iniciales} foto={e.foto} tam={52} /><div><b>{nombreDe(e)}</b><em>{ROL[e.rol]}</em></div>{escribe && <strong className={firma ? 'si' : undefined}>{firma ? 'Firma como autor' : `${n} de 4 criterios${e.acepto ? '' : ', sin aceptar el acuerdo'}`}</strong>}</li>;
          })}
        </ul>
        {!p.equipo.length && <p>Edvanta está armando el equipo.</p>}
      </section>
      {escribo && (
        <section className="cd"><h2>Mi aporte</h2><p>Marca lo que ya hiciste en este proyecto.</p>
          <div className="rub">{APORTES.map((t, i) => <Casilla key={t} marcada={aportes[i]} disabled={ocupado || !p.puedo.escribir} alCambiar={(v) => guardar(aportes.map((x, j) => (j === i ? v : x)), yo.acepto)}>{t}</Casilla>)}</div>
          <Interruptor activo={yo.acepto} disabled={ocupado || !p.puedo.escribir} titulo="Acepto el acuerdo de autoría y licencia" detalle="El texto es propio, cito mis fuentes y Edvanta puede publicarlo con mi nombre. Se guarda con fecha y versión." alCambiar={(v) => guardar(aportes, v)} />
        </section>
      )}
    </>
  );
}

/* ── La sala ──────────────────────────────────────────────── */

/** El siguiente paso de quien mira, en una frase y un botón. */
export function queSigue(p) {
  if (p.delConcurso && !p.tareas.some((t) => t.estado < 2 && t.responsable?.yo)) return ['Terminaste tus tareas. Comprueba los requisitos en la página del concurso.', 'Ver mis tareas', 'tareas'];
  if (p.estado === 'publicado') return ['El proyecto está publicado. Puedes llevar tu constancia al perfil.', 'Ver mi constancia', 'revision'];
  if (p.puedo.revisar) return ['Te toca revisar el documento.', 'Empezar la revisión', 'revision'];
  if (p.etapa > 0) return ['El documento está en revisión. Te avisamos cuando haya respuesta.', 'Ver la revisión', 'revision'];
  const mia = p.tareas.find((t) => t.estado < 2 && t.responsable?.yo);
  if (mia) return [`Tu próxima tarea: ${mia.texto}.${mia.fecha ? ` Para el ${fechaCorta(mia.fecha)}.` : ''}`, 'Ver mis tareas', 'tareas'];
  const yo = p.equipo.find((e) => e.yo);
  if (yo && ['lider', 'autor'].includes(yo.rol) && !yo.acepto) return ['Lee y acepta el acuerdo de autoría.', 'Ir al acuerdo', 'equipo'];
  const falta = p.requisitos.find((r) => !r.ok && r.ir);
  if (falta) return [`Para enviar a revisión: ${falta.texto.toLowerCase()}.`, 'Completar', falta.ir];
  return ['Todo está listo para enviar el documento.', 'Ir a la revisión', 'revision'];
}

function Sala({ p, estado }) {
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const pedida = params.get('ver');
  const parte = PARTES.some(([c]) => c === pedida) ? pedida : 'resumen';
  const { ocupado, error, setError, correr } = useAccion();
  const recargar = async () => { estado.setData(await get(`/proyectos/${p.id}`)); };
  const hacer = (fn, aviso) => correr(async () => { await fn(); await recargar(); if (aviso) toast.success(aviso); });
  const ir = (a) => { setError(''); setParams(a === 'resumen' ? {} : { ver: a }); };
  const [texto, boton, destino] = queSigue(p);
  const comunes = { p, ir, hacer, ocupado, recargar };
  return (
    <>
      <header className="rh pjr"><Link className="bk" to="/aula/proyectos" aria-label="Volver a los proyectos"><ArrowLeft className="i" aria-hidden="true" /></Link><div><h1>{p.titulo}</h1><p>{p.tipoNombre} en equipo</p></div></header>
      {p.delConcurso && <p className="dcc"><Award className="i" aria-hidden="true" /><span>Este artículo participa en el concurso. Solo lo ve tu equipo.</span><Link className="lk" to="/aula/concurso">Requisitos y entrega<ArrowRight className="i" aria-hidden="true" /></Link></p>}
      {!p.delConcurso && <ol className="pjs" aria-label="Etapa del proyecto">{ETAPAS.map(([t, Icono], i) => { const ok = i < p.etapa || p.estado === 'publicado'; const Cual = ok ? Check : Icono; return <li key={t} className={ok ? 'ok' : i === p.etapa ? 'ac' : undefined} aria-current={i === p.etapa ? 'step' : undefined}><i><Cual className="i" aria-hidden="true" /></i><b>{t}</b></li>; })}</ol>}
      <Pestanas className="pjt" etiqueta="Partes de la sala" items={PARTES} activa={parte} alCambiar={ir} />
      <Falla>{error}</Falla>
      <div className="r3">
        <div className="cl">
          {parte === 'resumen' && <Resumen {...comunes} />}
          {parte === 'tareas' && <Tareas {...comunes} />}
          {parte === 'documento' && <Documento p={p} recargar={recargar} alGuardar={(r) => estado.setData(r)} />}
          {parte === 'fuentes' && <Fuentes {...comunes} />}
          {parte === 'revision' && <Revision {...comunes} />}
          {parte === 'equipo' && <Equipo {...comunes} />}
        </div>
        <aside className="rl" aria-label="Estado del proyecto">
          <section className="cd"><h2>Qué sigue</h2><p>{texto}</p>{destino !== parte && <button type="button" className="btn g" onClick={() => ir(destino)}>{boton}</button>}</section>
          <section className="cd"><h2>Ritmo del equipo</h2><Puntos hechos={Math.min(p.ritmo.meta, p.ritmo.hechas)} total={p.ritmo.meta} /><p className="mt0">{p.ritmo.hechas >= p.ritmo.meta ? 'Semana cumplida entre todos.' : `${p.ritmo.hechas} de ${p.ritmo.meta} avances esta semana. Cada tarea terminada suma.`}</p></section>
          <section className="cd"><h2>Reglas</h2><ul className="ck">{['Sin datos de pacientes', 'Sin dosis individuales', 'Uso de IA declarado y revisado'].map((t) => <li key={t} className="ok"><ShieldCheck className="i" aria-hidden="true" />{t}</li>)}</ul></section>
        </aside>
      </div>
    </>
  );
}

export default function Proyecto() {
  const { id } = useParams();
  const estado = useAsync(({ signal }) => get(`/proyectos/${id}`, { signal }), [id]);
  if (!estado.data && [403, 404].includes(estado.error?.status)) {
    return <main className="bd"><Vacio icono={FlaskConical} titulo={estado.error.status === 403 ? 'Esta sala es del equipo del proyecto' : 'No encontramos este proyecto'} accion={<Link className="btn g" to="/aula/proyectos">Ver los proyectos</Link>}>{estado.error.status === 403 ? 'Si la convocatoria está abierta puedes inscribirte.' : 'Puede que se haya cerrado.'}</Vacio></main>;
  }
  return <main className="bd rm"><Carga estado={estado} etiqueta="Abriendo la sala del proyecto" filas={5}>{(p) => <Sala p={p} estado={estado} />}</Carga></main>;
}
