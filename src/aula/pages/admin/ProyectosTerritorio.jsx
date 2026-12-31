/**
 * Los seis proyectos de Edvanta en territorio dentro del aula.
 *
 * Cada tarjeta muestra la fase y las cifras que salen de las jornadas de
 * su línea (nada se estima). «Ver proyecto» abre el acta, el plan, la
 * jornada piloto, la estrategia de marketing y las referencias en
 * Vancouver; «Crear la jornada piloto» llena el formulario de iniciativa,
 * que se guarda en preparación: nadie recibe nada hasta convocarla.
 *
 * El contenido vive en api/lib/aula/territorio (lo mismo que los
 * documentos de docs/proyectos/edvanta-en-territorio).
 */
import { useMemo, useState } from 'react';
import { Button } from '../../ui/Button';
import { entero } from '../../formato';
import { partirCitas } from '../../../../api/lib/citas-vancouver.js';
import {
  PORTAFOLIO, PROYECTOS, avanceDelProyecto, documento, documentoDelPortafolio,
} from '../../../../api/lib/aula/territorio/index.js';

const TARJETA = 'rounded-[var(--aula-radius)] border border-[var(--aula-border)] bg-white p-4 sm:p-5';
const TONO = {
  inicio: 'bg-slate-100 text-slate-700',
  planeacion: 'bg-amber-50 text-amber-800',
  ejecucion: 'bg-sky-50 text-sky-800',
  evaluacion: 'bg-emerald-50 text-emerald-800',
};

/** Texto con sus citas [n] como superíndice enlazado a la referencia. */
export function ConCitas({ texto, id }) {
  return partirCitas(texto).map((p, i) => (p.cita
    ? <sup key={i}><a href={`#${id}-ref-${p.numeros[0]}`} className="text-[var(--aula-primary)]">[{p.cita}]</a></sup>
    : <span key={i}>{p.texto}</span>));
}

function Bloque({ b, id }) {
  if (b.tipo === 'subtitulo') return <h4 className="mt-4 font-semibold">{b.texto}</h4>;
  if (b.tipo === 'parrafo') return <p className="text-sm leading-relaxed"><ConCitas texto={b.texto} id={id} /></p>;
  if (b.tipo === 'lista') {
    const L = b.ordenada ? 'ol' : 'ul';
    return <L className={`${b.ordenada ? 'list-decimal' : 'list-disc'} grid gap-1 pl-5 text-sm`}>{b.items.map((x, i) => <li key={i}><ConCitas texto={x} id={id} /></li>)}</L>;
  }
  if (b.tipo === 'ficha') {
    return (
      <dl className="grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[12rem_1fr]">
        {b.filas.map(([k, v]) => [<dt key={`${k}-k`} className="font-semibold text-[var(--aula-muted)]">{k}</dt>, <dd key={`${k}-v`}><ConCitas texto={v} id={id} /></dd>])}
      </dl>
    );
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[36rem] text-left text-sm">
        <thead className="text-xs uppercase tracking-wide text-[var(--aula-muted)]"><tr>{b.columnas.map((c) => <th key={c} className="px-2 py-2">{c}</th>)}</tr></thead>
        <tbody className="divide-y divide-[var(--aula-border)] align-top">{b.filas.map((f, i) => <tr key={i}>{f.map((c, j) => <td key={j} className="px-2 py-2"><ConCitas texto={c} id={id} /></td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

/** Un documento del portafolio (proyecto o gobierno común), con sus referencias. */
export function Documento({ doc, alCerrar }) {
  const id = doc.codigo.toLowerCase();
  return (
    <article className={`${TARJETA} grid gap-3`} aria-label={doc.titulo}>
      <header className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold">{doc.titulo}</h3>
          {doc.lema && <p className="text-sm italic text-[var(--aula-muted)]">{doc.lema}</p>}
        </div>
        {alCerrar && <Button variant="secondary" onClick={alCerrar}>Cerrar</Button>}
      </header>
      {doc.secciones.map((s) => (
        <section key={s.id} className="grid gap-2">
          <h3 className="mt-2 border-b border-[var(--aula-border)] pb-1 text-base font-bold">{s.titulo}</h3>
          {s.bloques.map((b, i) => <Bloque key={i} b={b} id={id} />)}
        </section>
      ))}
      <section className="grid gap-2">
        <h3 className="mt-2 border-b border-[var(--aula-border)] pb-1 text-base font-bold">Referencias</h3>
        <ol className="grid gap-1 pl-5 text-xs leading-relaxed">
          {doc.referencias.map((r) => (
            <li key={r.n} id={`${id}-ref-${r.n}`} value={r.n}>
              {r.texto}{r.url && !r.texto.includes(r.url) && <> <a className="underline" href={r.url} target="_blank" rel="noreferrer">Ver fuente</a></>}
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}

function Tarjeta({ p, avance, abrir, crearPiloto, ocupado }) {
  const tienePiloto = avance.jornadas.preparacion + avance.jornadas.convocatoria + avance.jornadas.cerrada + avance.jornadas.realizada > 0;
  return (
    <li className={`${TARJETA} grid content-start gap-2`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-[var(--aula-muted)]">{p.codigo}</span>
        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${TONO[avance.fase]}`}>{avance.fase === 'inicio' ? 'Inicio · acta por aprobar' : avance.nombreDeFase}</span>
      </div>
      <h3 className="font-bold leading-snug">{p.nombre}</h3>
      <p className="text-sm text-[var(--aula-muted)]">{p.lema}</p>
      <p className="text-xs text-[var(--aula-muted)]">
        {entero(avance.jornadas.realizada)} realizadas · {entero(avance.beneficiados)} beneficiados · {entero(avance.horasVoluntarias)} horas de voluntariado
      </p>
      <div className="mt-1 flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => abrir(p.codigo)}>Ver proyecto</Button>
        {!tienePiloto && <Button disabled={ocupado} onClick={() => crearPiloto(p)}>Crear la jornada piloto</Button>}
      </div>
    </li>
  );
}

/**
 * La sección «Proyectos» de En territorio. `iniciativas` son las del aula;
 * `alCrearPiloto(proyecto)` abre el formulario de iniciativa ya lleno.
 */
export default function ProyectosTerritorio({ iniciativas, alCrearPiloto, ocupado }) {
  const [abierto, setAbierto] = useState(null);
  const avances = useMemo(() => Object.fromEntries(PROYECTOS.map((p) => [p.codigo, avanceDelProyecto(p, iniciativas)])), [iniciativas]);
  const doc = useMemo(() => {
    if (!abierto) return null;
    if (abierto === PORTAFOLIO.codigo) return documentoDelPortafolio();
    return documento(PROYECTOS.find((p) => p.codigo === abierto));
  }, [abierto]);
  return (
    <section className="grid gap-3" aria-labelledby="proyectos-territorio">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 id="proyectos-territorio" className="text-lg font-bold">Proyectos</h2>
          <p className="text-sm text-[var(--aula-muted)]">{PORTAFOLIO.nombre} · versión {PORTAFOLIO.version} · {PORTAFOLIO.estado.toLowerCase()}. La fase y las cifras salen de las jornadas de cada línea.</p>
        </div>
        <Button variant="secondary" onClick={() => setAbierto(PORTAFOLIO.codigo)}>Gobierno del portafolio</Button>
      </div>
      {doc && <Documento doc={doc} alCerrar={() => setAbierto(null)} />}
      <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {PROYECTOS.map((p) => <Tarjeta key={p.codigo} p={p} avance={avances[p.codigo]} abrir={setAbierto} crearPiloto={alCrearPiloto} ocupado={ocupado} />)}
      </ul>
    </section>
  );
}
