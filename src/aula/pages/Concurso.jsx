/** Concurso de artículos científicos: bases, plan, inscripción y entrega. */
import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, CalendarDays, Check, Lightbulb, PencilLine, ScrollText, Send, Settings, SquarePen, Trophy, UsersRound, Award } from 'lucide-react';
import { get, post } from '../api';
import { Campo, Carga, Casilla, cx, Falla, fechaLarga, haceCuanto, useAccion } from '../comunidad/piezas';
import { useAsync } from '../hooks';
import { plural } from '../labels';
import { basesDelConcurso } from '../salas/bases';
import { Copiar } from '../salas/Cuarto';
import { DE_BASES, DE_PLAN, DE_RUBRICA, Ficha, tono } from '../salas/iconos';
import { useAulaSession } from '../session';
import { ConfirmDialog } from '../ui/Dialog';
import { useToast } from '../ui/Toast';
import { TipoDeSala } from './Salas';

const pesos = (n) => `$${n.toLocaleString('es-CO')}`;

function Estado({ c }) {
  const dias = c.cierraEl ? Math.ceil((new Date(c.cierraEl) - Date.now()) / 86_400_000) : null;
  const texto = {
    preparacion: 'Estamos preparando la convocatoria. Mientras abre, escoge tu tema y empieza a leer.',
    abierto: `Recibimos artículos hasta el ${c.cierraEl ? fechaLarga(c.cierraEl) : ''}. ${dias === 1 ? 'Queda 1 día' : `Quedan ${dias} días`}.`,
    evaluacion: 'La convocatoria cerró y el jurado está leyendo los artículos.',
    premiado: 'El concurso terminó. Gracias a cada equipo que escribió.',
  }[c.estado];
  return (
    <header className="conc-h">
      <div><h1>{c.titulo}</h1><p>{texto}</p>
        {c.equipos > 0 && <small>{plural(c.equipos, 'equipo inscrito', 'equipos inscritos')}</small>}</div>
      {c.premio ? <div className="conc-p"><Trophy className="i" aria-hidden="true" /><span>Premio</span><b>{pesos(c.premio)}</b><small>pesos colombianos</small></div>
        : <div className="conc-p"><Trophy className="i" aria-hidden="true" /><b>Muy pronto</b><small>anunciamos el premio al abrir</small></div>}
    </header>
  );
}

function Inscripcion({ alTerminar }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [modo, setModo] = useState('nuevo');
  const [f, setF] = useState({ titulo: (params.get('titulo') || '').slice(0, 140), pregunta: (params.get('pregunta') || '').slice(0, 800), codigo: '' });
  const [acepta, setAcepta] = useState(false);
  const { ocupado, error, setError, correr } = useAccion();
  const pon = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const enviar = (e) => {
    e.preventDefault();
    if (!acepta) { setError('Lee y acepta las bases para participar.'); return; }
    correr(async () => {
      const r = modo === 'nuevo'
        ? await post('/concurso', { titulo: f.titulo.trim(), pregunta: f.pregunta.trim(), salaId: Number(params.get('sala')) || undefined, aceptaBases: true })
        : await post('/concurso/equipo', { codigo: f.codigo.trim(), aceptaBases: true });
      alTerminar(r); navigate(`/aula/proyectos/${r.mia.proyectoId}`);
    });
  };
  return (
    <section className="cd conc-f" id="participar"><h2 className="hic"><Ficha icono={SquarePen} />Participar</h2>
      <div className="chs" role="group" aria-label="Cómo participas">{[['nuevo', 'Empezar un artículo'], ['equipo', 'Tengo el código de un equipo']].map(([m, t]) => <button key={m} type="button" className={cx('ch', modo === m && 'on')} aria-pressed={modo === m} onClick={() => { setModo(m); setError(''); }}>{t}</button>)}</div>
      <form className="mini-f" onSubmit={enviar}>
        {modo === 'nuevo' ? (
          <>
            <Campo etiqueta="Título provisional" ayuda="Lo puedes cambiar después." required minLength={5} maxLength={140} value={f.titulo} onChange={pon('titulo')} />
            <Campo etiqueta="Tu pregunta de investigación" ayuda="Una frase: en quiénes, qué quieres saber y qué vas a medir o comparar." multilinea rows={3} required minLength={10} maxLength={800} value={f.pregunta} onChange={pon('pregunta')} />
          </>
        ) : <Campo etiqueta="Código del equipo" placeholder="ART-" required maxLength={20} value={f.codigo} onChange={pon('codigo')} />}
        <div className="rub"><Casilla marcada={acepta} alCambiar={setAcepta}>Soy mayor de edad, leí las bases del concurso y las acepto</Casilla></div>
        <Falla>{error}</Falla>
        <div className="act"><button className="btn g" disabled={ocupado}>{ocupado ? 'Inscribiendo…' : modo === 'nuevo' ? 'Inscribirme y empezar a escribir' : 'Unirme al equipo'}</button></div>
      </form>
    </section>
  );
}

function MiArticulo({ mia, c, alEntregar }) {
  const [confirmar, setConfirmar] = useState(false);
  const toast = useToast();
  const abierto = c.estado === 'abierto';
  return (
    <section className="cd conc-m"><div className="h0"><h2 className="hic"><Ficha icono={PencilLine} />Tu artículo</h2>{mia.entregadoEl && <span className="lb">Entregado {haceCuanto(mia.entregadoEl)}</span>}</div>
      <h3>{mia.titulo}</h3>
      <ul className="pjy">{mia.requisitos.map((r) => <li key={r.clave} className={r.ok ? 'ok' : undefined}><i><Check className="i" aria-hidden="true" /></i><span>{r.texto}<span className="sr-only">{r.ok ? ' (listo)' : ' (falta)'}</span></span></li>)}</ul>
      <div className="act"><Link className="btn g" to={`/aula/proyectos/${mia.proyectoId}?ver=documento`}><PencilLine className="i" aria-hidden="true" />Seguir escribiendo</Link>
        {abierto && mia.lidero && <button type="button" className="btn o" disabled={!mia.puedoEntregar} onClick={() => setConfirmar(true)}><Send className="i" aria-hidden="true" />{mia.entregadoEl ? 'Entregar otra versión' : 'Entregar el artículo'}</button>}</div>
      {abierto && !mia.lidero && <p>La entrega la hace quien lidera el equipo.</p>}
      {abierto && mia.equipo < c.bases.equipoMaximo && !mia.entregadoEl && <div className="conc-c"><UsersRound className="i" aria-hidden="true" /><p>Invita a tu equipo con el código <b>{mia.codigo}</b>. Van {mia.equipo} de {c.bases.equipoMaximo}.</p><Copiar texto={mia.codigo} aviso="Código copiado.">Copiar código</Copiar></div>}
      <ConfirmDialog open={confirmar} onClose={() => setConfirmar(false)} title="Entregar el artículo" confirmLabel="Entregar" description="El jurado leerá la versión que tienes ahora. Hasta el cierre puedes entregar otra y vale la última." onConfirm={async () => { alEntregar(await post('/concurso/entrega')); toast.success('Artículo entregado.'); }} />
    </section>
  );
}

export function Bases({ c, premio = c.premio }) {
  return <dl className="conc-b">{basesDelConcurso(c.bases, premio).map(([t, x], i) => <div key={t}><Ficha icono={DE_BASES[i]} tono={tono(i)} /><dt>{t}</dt><dd>{x}</dd></div>)}</dl>;
}

export default function Concurso() {
  const { user } = useAulaSession();
  const estado = useAsync(({ signal }) => get('/concurso', { signal }), []);
  return (
    <main className="bd rm">
      <TipoDeSala activa="concurso" />
      <Carga estado={estado} etiqueta="Abriendo el concurso" filas={5}>
        {({ concurso: c, mia }) => (!c ? <p>No hay concursos por ahora.</p> : (
          <>
            <Estado c={c} />
            {c.ganador && <section className="cd conc-g"><Trophy className="i" aria-hidden="true" /><div><h2>{c.ganador.titulo}</h2><p>Artículo ganador, de {c.ganador.autores}.</p></div></section>}
            <div className="r3">
              <div className="cl">
                {mia && <MiArticulo mia={mia} c={c} alEntregar={estado.setData} />}
                {!mia && c.estado === 'abierto' && user.role !== 'admin' && <Inscripcion alTerminar={estado.setData} />}
                {user.role === 'admin' && <section className="cd"><h2 className="hic"><Ficha icono={Settings} tono="azul" />Administración</h2><p>Abre la convocatoria y califica desde el panel. Quien administra no participa.</p><Link className="lk" to="/aula/admin/comunidad?ver=concurso">Ir al panel<ArrowRight className="i" aria-hidden="true" /></Link></section>}
                <section className="cd"><h2 className="hic"><Ficha icono={CalendarDays} tono="lila" />Doce semanas para escribirlo</h2><p>{c.estado === 'preparacion' ? 'Al inscribirte, este plan queda en tu espacio con fechas.' : 'Al inscribirte, este plan queda en tu espacio con fechas. Si entras tarde, se ajusta al tiempo que queda.'}</p>
                  <ol className="plan">{c.plan.map((t, i) => { const [semana, ...resto] = t.split('. '); return <li key={t}><Ficha icono={DE_PLAN[i]} tono={tono(i)} /><b>{semana}</b><span>{resto.join('. ')}</span></li>; })}</ol></section>
                {c.estado !== 'preparacion' && <section className="cd"><h2 className="hic"><Ficha icono={ScrollText} tono="azul" />Bases del concurso</h2><Bases c={c} /></section>}
              </div>
              <aside className="rl" aria-label="Cómo se califica">
                <section className="cd"><h2 className="hic"><Ficha icono={Award} tono="ambar" />Cómo se califica</h2><ul className="rubr">{c.rubrica.map((r, i) => <li key={r.clave}><Ficha icono={DE_RUBRICA[r.clave]} tono={tono(i)} /><span>{r.titulo}</span><b className="num">{r.max}</b></li>)}</ul></section>
                <section className="cd"><h2 className="hic"><Ficha icono={Lightbulb} tono="verde" />¿Sin tema todavía?</h2><p>Cada sala tiene cinco ideas con su primer paso y los artículos para empezar.</p><Link className="lk" to="/aula/salas">Buscar en las salas<ArrowRight className="i" aria-hidden="true" /></Link></section>
              </aside>
            </div>
          </>
        ))}
      </Carga>
    </main>
  );
}
