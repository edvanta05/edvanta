/**
 * Los textos de una página con diseño propio. Se editan sobre el original:
 * las guías también permiten elegir una portada pública.
 */
import { memo, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Lock, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { leerRuta, ponerRuta } from '../../../api/lib/estudio/rutas.js';
import CampoMedio from './bloques/CampoMedio';
import { portadaDe, portadaVisible } from '../../data/portadas';
import { plural } from '../../aula/labels';
import { Button, IconButton } from '../../aula/ui/Button';
import { Checkbox } from '../../aula/ui/Form';
import { Alert } from '../../aula/ui/States';
import { SearchInput } from '../../aula/ui/Table';
import { useStudio } from '../contexto';
import { camposDeFicha, igual, nombreDe, reparo } from './ficha/campos';

const caja = 'w-full rounded-lg border bg-white px-3 py-2 text-sm leading-relaxed [field-sizing:content] focus:border-[var(--studio-morado)] focus:outline-none focus:ring-[3px] focus:ring-[var(--studio-suave)] read-only:bg-[var(--aula-surface-muted)]';
const filasDe = (t) => Math.min(12, Math.max(1, String(t || '').split('\n').reduce((n, l) => n + Math.ceil((l.length || 1) / 62), 0)));
const normal = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function Uno({ campo, valor, original, poner, bloqueado, id, describe, etiqueta }) {
  // Lo que no se puede guardar se queda aquí con su aviso; no llega al borrador.
  const [pendiente, setPendiente] = useState(null);
  useEffect(() => setPendiente(null), [valor]);
  const error = pendiente === null ? null : reparo(campo, pendiente, original);
  const cambiar = (v) => { if (reparo(campo, v, original)) setPendiente(v); else { setPendiente(null); poner(campo.ruta, campo.forma === 'numero' ? Number(v) : v); } };
  const visto = pendiente ?? valor ?? '';
  const comun = { id, value: visto, readOnly: bloqueado, 'aria-label': etiqueta, 'aria-describedby': error ? `${id}-e` : describe, 'aria-invalid': error ? true : undefined, onChange: (e) => cambiar(e.target.value), className: `${caja} ${error ? 'border-[var(--aula-danger)]' : 'border-[var(--aula-border-strong)]'}` };
  return (
    <>
      {campo.forma === 'numero' ? <input {...comun} inputMode="decimal" /> : campo.clase === 'enlace' ? <input {...comun} inputMode="url" /> : <textarea {...comun} rows={filasDe(visto)} maxLength={20000} />}
      {error && <p id={`${id}-e`} role="alert" className="ed-error">{error} Este cambio todavía no se guarda.</p>}
    </>
  );
}

function Lista({ campo, valor, original, poner, bloqueado, id }) {
  const v = valor || [];
  const caja1 = useRef(null);
  const foco = (i) => requestAnimationFrame(() => caja1.current?.querySelectorAll('textarea')[i]?.focus());
  const cambiar = (l) => poner(campo.ruta, l);
  const mover = (i, j) => { const l = [...v]; [l[i], l[j]] = [l[j], l[i]]; cambiar(l); };
  const plantilla = original?.[0] || '';
  return (
    <div ref={caja1} role="group" aria-label={campo.etiqueta} id={id} className="flex flex-col gap-1.5">
      {v.map((t, i) => {
        const error = t.trim() ? reparo(campo, t, original?.[i] ?? plantilla) : null;
        return (
          <div key={i}>
            <div className="flex items-start gap-1">
              <textarea aria-label={`${campo.etiqueta} ${i + 1}`} aria-invalid={error ? true : undefined} rows={filasDe(t)} value={t} readOnly={bloqueado} maxLength={8000} onChange={(e) => cambiar(v.map((x, k) => (k === i ? e.target.value : x)))} className={`${caja} ${error ? 'border-[var(--aula-danger)]' : 'border-[var(--aula-border-strong)]'}`} />
              {!bloqueado && (
                <span className="flex shrink-0">
                  <IconButton size="sm" icon={ArrowUp} label={`Subir ${i + 1}`} disabled={i === 0} onClick={() => mover(i, i - 1)} />
                  <IconButton size="sm" icon={ArrowDown} label={`Bajar ${i + 1}`} disabled={i === v.length - 1} onClick={() => mover(i, i + 1)} />
                  <IconButton size="sm" icon={Trash2} label={`Quitar ${i + 1}`} onClick={() => cambiar(v.filter((_, k) => k !== i))} />
                </span>
              )}
            </div>
            {error && <p role="alert" className="ed-error">{error}</p>}
          </div>
        );
      })}
      {!bloqueado && v.length < 80 && <Button size="sm" variant="ghost" icon={Plus} className="self-start" onClick={() => { cambiar([...v, '']); foco(v.length); }}>Agregar</Button>}
    </div>
  );
}

const Original = ({ valor }) => (Array.isArray(valor) ? <ul className="list-disc pl-4">{valor.map((x, i) => <li key={i}>{x}</li>)}</ul> : <span className="whitespace-pre-line">{String(valor) || 'Vacío'}</span>);

const Campo = memo(({ campo, valor, original, poner, bloqueado, motivo, conContexto }) => {
  const id = useId();
  const cambio = !igual(valor, original);
  const etiqueta = campo.dentroDe && conContexto ? `${campo.dentroDe}: ${campo.etiqueta}` : campo.etiqueta;
  return (
    <div data-ruta={campo.ruta} className="grid gap-x-6 gap-y-1.5 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          {campo.forma === 'lista' ? <span className="text-[13px] font-semibold">{etiqueta}</span> : <label htmlFor={id} className="text-[13px] font-semibold">{etiqueta}</label>}
          {motivo && <span className="inline-flex items-center gap-1 text-xs text-[var(--aula-muted)]"><Lock className="h-3 w-3" aria-hidden="true" />{motivo}</span>}
        </div>
        {campo.forma === 'lista' ? <Lista {...{ campo, valor, original, poner, bloqueado, id }} /> : <Uno {...{ campo, valor, original, poner, bloqueado, id }} />}
      </div>
      <div className={`min-w-0 self-start text-[13px] leading-relaxed text-[var(--aula-muted)] md:pt-6 ${cambio ? '' : 'hidden md:block'}`}>
        {cambio ? (
          <div className="border-l-2 border-[var(--studio-morado)] pl-3">
            <p className="font-semibold text-[var(--aula-text)]">Original</p>
            <div className="break-words"><Original valor={original} /></div>
            {!bloqueado && <Button size="sm" variant="ghost" icon={RotateCcw} className="-ml-2 mt-1" onClick={() => poner(campo.ruta, original)}>Volver al original</Button>}
          </div>
        ) : <span className="pl-3">Igual al original</span>}
      </div>
    </div>
  );
});

export default function CuerpoFicha({ datos, onChange, soloLectura = false, contenido }) {
  const { puede } = useStudio();
  const base = contenido?.base || datos;
  const [q, setQ] = useState('');
  const [soloCambios, setSoloCambios] = useState(false);
  const campos = useMemo(() => camposDeFicha(base), [base]);
  const poner = useCallback((ruta, v) => onChange((d) => ponerRuta(d, ruta, v)), [onChange]);
  const comercial = puede('contenido.comercial');
  const cambiados = campos.filter((c) => !igual(leerRuta(datos, c.ruta), leerRuta(base, c.ruta))).length;
  const buscar = normal(q);
  const visibles = campos.filter((c) => {
    const v = leerRuta(datos, c.ruta);
    if (soloCambios && igual(v, leerRuta(base, c.ruta))) return false;
    return !buscar || normal(`${c.etiqueta} ${c.dentroDe} ${Array.isArray(v) ? v.join(' ') : v}`).includes(buscar);
  });
  const grupos = [];
  for (const c of visibles) { let g = grupos.find((x) => x.clave === c.grupo); if (!g) { g = { clave: c.grupo, campos: [] }; grupos.push(g); } g.campos.push(c); }
  const abrirTodo = Boolean(buscar) || soloCambios || grupos.length <= 3;
  const clave = contenido?.tipo === 'guia' && contenido.ruta?.startsWith('/guia/') ? contenido.ruta.slice(6) : '';
  const ebook = contenido?.tipo === 'guia' && /^\/ebooks\/[a-z0-9-]+$/.test(contenido.ruta);
  const tapa = ebook ? '/img' + contenido.ruta + '.webp' : portadaVisible(portadaDe(clave));
  const hayVenta = !comercial && campos.some((c) => c.clase === 'comercial');

  return (
    <div className="flex flex-col gap-5">
      {tapa && <section className="space-y-2">
        <CampoMedio clase="imagen" etiqueta={ebook ? 'Portada del ebook' : 'Portada de la guía'} soloBiblioteca soloLectura={soloLectura}
          valor={datos.portada || tapa} onChange={(ref) => onChange((d) => ({ ...d, portada: ref }))} />
        <p className="text-sm">Usa una imagen vertical de {ebook ? '640 × 904' : '800 × 1200'} px. Márcala como pública. La portada cambia en la página y el catálogo al publicar.</p>
        {!soloLectura && datos.portada && <Button size="sm" variant="ghost" onClick={() => onChange((d) => {
          const copia = { ...d };
          delete copia.portada;
          return copia;
        })}>Restaurar portada original</Button>}
      </section>}
      <p className="max-w-prose text-sm leading-relaxed text-[var(--aula-muted)]">Aquí cambias los textos de la página. Se conservan el diseño y los datos técnicos.{hayVenta ? ' Los precios y condiciones de venta los cambia quien tiene ese permiso.' : ''}</p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <SearchInput value={q} onChange={setQ} label="Buscar en los textos" placeholder="Buscar en los textos" className="min-w-56 flex-1" />
        <Checkbox label={`Solo lo cambiado (${cambiados})`} checked={soloCambios} onChange={(e) => setSoloCambios(e.target.checked)} />
      </div>
      {!campos.length && <Alert tone="info">Esta página no tiene textos que se puedan editar desde Studio.</Alert>}
      {campos.length > 0 && !visibles.length && <p className="text-sm text-[var(--aula-muted)]">{soloCambios && !buscar ? 'Todavía no has cambiado ningún texto.' : 'Ningún texto coincide.'}</p>}
      {grupos.map((g, i) => {
        let antes = null;
        return (
          <details key={`${g.clave}${abrirTodo}`} open={abrirTodo || i === 0} className="rounded-2xl border border-[var(--aula-border)] bg-white">
            <summary className="flex cursor-pointer items-baseline justify-between gap-3 px-4 py-3 text-sm font-bold">{g.clave ? nombreDe(g.clave) : 'Presentación'}<span className="text-xs font-normal text-[var(--aula-muted)]">{plural(g.campos.length, 'texto')}</span></summary>
            <div className="flex flex-col gap-4 border-t border-[var(--aula-border)] p-4">
              {g.campos.map((c) => {
                const titulo = c.dentroDe !== antes && c.dentroDe;
                antes = c.dentroDe;
                const deVenta = c.clase === 'comercial' && !comercial;
                return (
                  <div key={c.ruta} className="flex flex-col gap-3">
                    {titulo && <h3 className="mt-1 text-xs font-bold text-[var(--studio-morado)]">{titulo}</h3>}
                    <Campo campo={c} valor={leerRuta(datos, c.ruta)} original={leerRuta(base, c.ruta)} poner={poner} bloqueado={soloLectura || deVenta} motivo={deVenta ? 'Dato de venta' : null} conContexto={false} />
                  </div>
                );
              })}
            </div>
          </details>
        );
      })}
    </div>
  );
}
