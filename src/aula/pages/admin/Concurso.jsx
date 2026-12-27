/** El concurso visto por quien administra: abrir, leer, calificar y premiar. */
import { useState } from 'react';
import { get, post, put } from '../../api';
import { fechaLarga } from '../../comunidad/piezas';
import { useAsync } from '../../hooks';
import { Button } from '../../ui/Button';
import { ConfirmDialog } from '../../ui/Dialog';
import { useToast } from '../../ui/Toast';
import { Bases } from '../Concurso';

const TARJETA = 'rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white p-4 sm:p-5';
const CAJA = 'min-h-[44px] rounded-lg border border-[var(--aula-border)] bg-white px-3 text-sm';
const ESTADO = { preparacion: 'En preparación', abierto: 'Abierto', evaluacion: 'En evaluación', premiado: 'Premiado' };
const BASE = '/admin/comunidad/concurso';

function Abrir({ c, hacer, ocupado }) {
  const [premio, setPremio] = useState(String(c.premio || ''));
  const [confirmo, setConfirmo] = useState(false);
  const [seguro, setSeguro] = useState(false);
  const valor = Number(premio) || 0;
  return (
    <section className={`${TARJETA} grid gap-4 text-sm`}>
      <h2 className="text-lg font-bold">Abrir la convocatoria</h2>
      <p>Nadie ve el premio ni puede inscribirse hasta que la abras. Desde ese momento corren {c.bases.meses} meses y las bases ya no deberían cambiar.</p>
      <label className="grid max-w-xs gap-1 font-bold">Premio en pesos colombianos<input className={CAJA} inputMode="numeric" value={premio} onChange={(e) => setPremio(e.target.value.replace(/\D/g, ''))} /></label>
      <details open className="rounded-xl border border-[var(--aula-border)] p-4"><summary className="cursor-pointer font-bold">Bases que verán los participantes</summary><div className="pa pt-3"><Bases c={c} premio={valor} /></div></details>
      <label className="flex min-h-[44px] items-center gap-3"><input type="checkbox" className="h-5 w-5" checked={confirmo} onChange={(e) => setConfirmo(e.target.checked)} />Revisé las bases. Edvanta entregará el premio y las cumplirá.</label>
      <div><Button disabled={ocupado || !confirmo || valor < 1000} onClick={() => setSeguro(true)}>Abrir el concurso</Button></div>
      <ConfirmDialog open={seguro} onClose={() => setSeguro(false)} title="Abrir el concurso" confirmLabel="Abrir ahora" description={`Se publica un premio de $${valor.toLocaleString('es-CO')} y empieza a correr el plazo. No se puede volver a la preparación.`} onConfirm={() => hacer(() => post(`${BASE}/abrir`, { premio: valor, confirmo: true }), 'El concurso está abierto.')} />
    </section>
  );
}

function Articulo({ x, c, hacer, ocupado }) {
  const [abierto, setAbierto] = useState(false);
  const [puntajes, setPuntajes] = useState(x.puntajes || {});
  const [nota, setNota] = useState(x.nota);
  const [premiando, setPremiando] = useState(false);
  const evalua = c.estado === 'evaluacion';
  const total = c.rubrica.reduce((n, r) => n + (Number(puntajes[r.clave]) || 0), 0);
  const completo = c.rubrica.every((r) => puntajes[r.clave] !== undefined && puntajes[r.clave] !== '');
  const calificar = (e) => {
    e.preventDefault();
    hacer(() => put(`${BASE}/${x.id}/puntaje`, { puntajes: Object.fromEntries(c.rubrica.map((r) => [r.clave, Number(puntajes[r.clave])])), nota: nota.trim() }), 'Calificación guardada.');
  };
  return (
    <li className={`${TARJETA} text-sm`}>
      <button type="button" className="flex min-h-[44px] w-full flex-wrap items-center justify-between gap-2 text-left" aria-expanded={abierto} disabled={!x.entrega} onClick={() => setAbierto(!abierto)}>
        <span><b className="block">{x.titulo}</b><span>{x.codigo} · {x.equipo} {x.equipo === 1 ? 'autor' : 'autores'}{x.sala && ` · ${x.sala}`}{x.autores && ` · ${x.autores}`}</span></span>
        <span className="font-bold">{x.ganador ? 'Ganador · ' : ''}{x.total !== null ? `${x.total} de 100` : x.entregadoEl ? 'Entregado' : `${x.listas} de 6 secciones listas`}</span>
      </button>
      {abierto && x.entrega && (
        <div className="mt-3 grid gap-4 border-t border-[var(--aula-border)] pt-4">
          {x.entrega.secciones.map((s) => <section key={s.titulo}><h3 className="font-bold">{s.titulo}</h3><p className="whitespace-pre-wrap break-words">{s.texto}</p></section>)}
          <section><h3 className="font-bold">Referencias</h3><ol className="list-decimal pl-5">{x.entrega.fuentes.map((f) => <li key={f.doi} className="break-words">{f.titulo} <a className="underline" href={`https://doi.org/${f.doi}`} target="_blank" rel="noopener noreferrer">{f.doi}</a></li>)}</ol></section>
          <p><b>Uso de IA declarado:</b> {x.entrega.usoIa}</p>
          {evalua ? (
            <form className="grid gap-3" onSubmit={calificar}>
              {c.rubrica.map((r) => <label key={r.clave} className="flex flex-wrap items-center justify-between gap-2"><span>{r.titulo} (0 a {r.max})</span><input type="number" min={0} max={r.max} step={1} required className={`${CAJA} w-24`} value={puntajes[r.clave] ?? ''} onChange={(e) => setPuntajes({ ...puntajes, [r.clave]: e.target.value })} /></label>)}
              <label className="grid gap-1">Comentario interno<textarea rows={3} maxLength={1500} className={`${CAJA} py-2`} value={nota} onChange={(e) => setNota(e.target.value)} /></label>
              <div className="flex flex-wrap items-center gap-3"><b>Total: {total} de 100</b><Button type="submit" disabled={ocupado || !completo}>Guardar calificación</Button>{x.total !== null && <Button variant="secondary" disabled={ocupado} onClick={() => setPremiando(true)}>Premiar este artículo</Button>}</div>
            </form>
          ) : c.estado === 'abierto' && <p>Podrás calificarlo después del cierre: hasta ese día el equipo puede entregar otra versión.</p>}
        </div>
      )}
      <ConfirmDialog open={premiando} onClose={() => setPremiando(false)} title="Premiar este artículo" confirmLabel="Premiar" description="Se publica el resultado y se avisa a todos los participantes. No se puede deshacer." onConfirm={() => hacer(() => post(`${BASE}/${x.id}/premiar`), 'Resultado publicado.')} />
    </li>
  );
}

export default function AdminConcurso() {
  const estado = useAsync(({ signal }) => get(BASE, { signal }), []);
  const toast = useToast();
  const [ocupado, setOcupado] = useState(false);
  const hacer = async (fn, aviso) => {
    setOcupado(true);
    try { estado.setData(await fn()); toast.success(aviso); } catch (e) { toast.error(e.message); } finally { setOcupado(false); }
  };
  if (estado.error && !estado.data) return <p role="alert" className={TARJETA}>{estado.error.message} <button type="button" className="underline" onClick={estado.reload}>Volver a intentar</button></p>;
  if (!estado.data) return <p role="status" className={TARJETA}>Cargando…</p>;
  const { concurso: c, participaciones } = estado.data;
  if (!c) return <p className={TARJETA}>No hay concursos.</p>;
  if (c.estado === 'preparacion') return <Abrir c={c} hacer={hacer} ocupado={ocupado} />;
  const entregados = participaciones.filter((x) => x.entregadoEl).length;
  return (
    <div className="grid gap-4">
      <p className={TARJETA}><b>{ESTADO[c.estado]}</b> · premio de ${c.premio.toLocaleString('es-CO')} · cierra el {fechaLarga(c.cierraEl)} · {participaciones.length} inscritos y {entregados} entregados</p>
      {participaciones.length ? <ul className="grid gap-3">{participaciones.map((x) => <Articulo key={x.id} x={x} c={c} hacer={hacer} ocupado={ocupado} />)}</ul> : <p className={TARJETA}>Todavía no hay equipos inscritos.</p>}
    </div>
  );
}
