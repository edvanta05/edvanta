/**
 * El formulario de un bloque sale de su descripción (api/lib/estudio/bloques.js):
 * aquí no hay un formulario por tipo, sino un control por clase de campo.
 */
import { useId } from 'react';
import { ArrowDown, ArrowUp, Copy, Plus, Trash2 } from 'lucide-react';
import { enlaceSeguro, videoDe } from '../../../../api/lib/estudio/documento.js';
import { datosNuevos } from '../../../../api/lib/estudio/bloques.js';
import { Button, IconButton } from '../../../aula/ui/Button';
import { Checkbox, Select, TextArea, TextInput } from '../../../aula/ui/Form';
import { ErrorState } from '../../../aula/ui/States';
import { useStudioGet } from '../../api';
import CampoRico from '../CampoRico';
import CampoMedio from './CampoMedio';
import TablaEditable from './TablaEditable';

const mover = (l, a, b) => { const n = [...l]; const [x] = n.splice(a, 1); n.splice(b, 0, x); return n; };
/** Un elemento vacío de una lista, igual que en un bloque nuevo. */
const vacio = (campos) => Object.fromEntries(campos.map((c) => [c.campo, c.clase === 'lista' ? Array.from({ length: c.minimo || 1 }, () => vacio(c.de)) : c.clase === 'textos' ? Array.from({ length: c.minimo || 1 }, () => '') : c.clase === 'filas' ? [['', '']] : c.clase === 'si' ? false : c.clase === 'numero' ? null : c.defecto ?? '']));

function Textos({ c, valor, onChange, error, soloLectura }) {
  const id = useId();
  const v = valor?.length ? valor : [''];
  const foco = (i) => requestAnimationFrame(() => document.getElementById(`${id}-${i}`)?.focus());
  return (
    <div className="ed-campo" role="group" aria-label={c.etiqueta}>
      <div className="ed-etiqueta"><span>{c.etiqueta}{c.obligatorio && <span aria-hidden="true" className="text-[var(--aula-danger)]"> *</span>}</span><span className="ed-cuenta">{v.length}/{c.maximo}</span></div>
      <ul className="flex flex-col gap-1.5">
        {v.map((t, i) => (
          <li key={i} className="flex items-center gap-1">
            <input id={`${id}-${i}`} value={t} maxLength={c.max} readOnly={soloLectura} aria-label={`${c.etiqueta} ${i + 1}`} className="h-9 min-w-0 flex-1 rounded-lg border border-[var(--aula-border-strong)] bg-white px-3 text-sm"
              onChange={(e) => onChange(v.map((x, k) => (k === i ? e.target.value : x)))}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && v.length < c.maximo) { e.preventDefault(); onChange([...v.slice(0, i + 1), '', ...v.slice(i + 1)]); foco(i + 1); }
                if (e.key === 'Backspace' && !t && v.length > 1) { e.preventDefault(); onChange(v.filter((_, k) => k !== i)); foco(Math.max(0, i - 1)); }
              }} />
            {!soloLectura && v.length > 1 && <IconButton size="sm" icon={Trash2} label={`Quitar ${i + 1} de ${c.etiqueta.toLowerCase()}`} onClick={() => onChange(v.filter((_, k) => k !== i))} />}
          </li>
        ))}
      </ul>
      {!soloLectura && v.length < c.maximo && <button type="button" className="ed-boton self-start" onClick={() => { onChange([...v, '']); foco(v.length); }}><Plus className="h-3.5 w-3.5" aria-hidden="true" /> Agregar</button>}
      {error && <p role="alert" className="ed-error">{error}</p>}
    </div>
  );
}

function Lista({ c, valor, onChange, ruta, errores, soloLectura, contexto }) {
  const v = valor || [];
  const nombre = c.uno || 'elemento';
  const cambiar = (fn) => onChange((l) => fn(l || []));
  return (
    <div className="ed-campo" role="group" aria-label={c.etiqueta}>
      <div className="ed-etiqueta"><span>{c.etiqueta}</span><span className="ed-cuenta">{v.length}/{c.maximo}</span></div>
      <ol className="flex flex-col gap-2">
        {v.map((x, i) => (
          <li key={i} className="ed-lista-item">
            <div className="ed-item-cab">
              <span className="capitalize">{nombre} {i + 1}</span>
              {!soloLectura && (
                <span className="flex">
                  <IconButton size="sm" icon={ArrowUp} label={`Subir ${nombre} ${i + 1}`} disabled={i === 0} onClick={() => cambiar((l) => mover(l, i, i - 1))} />
                  <IconButton size="sm" icon={ArrowDown} label={`Bajar ${nombre} ${i + 1}`} disabled={i === v.length - 1} onClick={() => cambiar((l) => mover(l, i, i + 1))} />
                  <IconButton size="sm" icon={Copy} label={`Duplicar ${nombre} ${i + 1}`} disabled={v.length >= c.maximo} onClick={() => cambiar((l) => [...l.slice(0, i + 1), structuredClone(l[i]), ...l.slice(i + 1)])} />
                  <IconButton size="sm" icon={Trash2} label={`Quitar ${nombre} ${i + 1}`} onClick={() => cambiar((l) => l.filter((_, k) => k !== i))} />
                </span>
              )}
            </div>
            <Campos campos={c.de} datos={x} ruta={`${ruta}.${i}`} errores={errores} soloLectura={soloLectura} contexto={contexto} onDatos={(fn) => cambiar((l) => l.map((y, k) => (k === i ? fn(y) : y)))} />
          </li>
        ))}
      </ol>
      {!soloLectura && v.length < c.maximo && <Button size="sm" variant="ghost" icon={Plus} className="self-start" onClick={() => cambiar((l) => [...l, vacio(c.de)])}>Agregar {nombre}</Button>}
      {errores[ruta] && <p role="alert" className="ed-error">{errores[ruta]}</p>}
    </div>
  );
}

function ElegirComponente({ valor, onChange, error, soloLectura }) {
  const { data, error: fallo, reload } = useStudioGet('/plantillas?clase=componente');
  if (fallo) return <ErrorState error={fallo} onRetry={reload} />;
  const lista = data?.plantillas || [];
  return (
    <Select label="Componente" value={valor ?? ''} disabled={soloLectura} error={error} placeholder={data ? (lista.length ? 'Elige un componente' : 'Todavía no hay componentes') : 'Cargando…'}
      hint={lista.length ? lista.find((p) => p.id === valor)?.descripcion || 'Si cambia el componente, cambia en lo que se publique después.' : 'Se crean en Plantillas y componentes.'}
      options={lista.map((p) => ({ value: p.id, label: p.nombre }))} onChange={(e) => onChange(e.target.value ? Number(e.target.value) : null)} />
  );
}

/**
 * `onDatos` recibe una función (datos) => datos: dos campos que cambian a la vez no se pisan.
 * `errores`: { ruta: mensaje }. `contexto.claves`: los pasos de un diagrama de flujo.
 */
export default function Campos({ campos, datos, ruta, errores, onDatos, soloLectura, contexto = {} }) {
  const cortos = (c) => !c.componente && (['numero', 'opcion', 'si'].includes(c.clase) || (c.clase === 'texto' && (c.max || 500) <= 60));
  return (
    <div className="grid gap-3.5 sm:grid-cols-6">
      {campos.map((campo) => {
        // Aquí las citas se ponen con el botón, no escribiendo la marca.
        const c = campo.ayuda?.includes('[@id]') ? { ...campo, ayuda: campo.ayuda.replace('con [@id]', 'con el botón Citar') } : campo;
        const r = `${ruta}.${c.campo}`; const v = datos?.[c.campo]; const error = errores[r];
        const poner = (x) => onDatos((d) => ({ ...d, [c.campo]: typeof x === 'function' ? x(d[c.campo]) : x }));
        const comun = { label: c.etiqueta, hint: c.ayuda, error, required: c.obligatorio };
        let control;
        if (contexto.claves && (c.campo === 'de' || c.campo === 'a')) control = <Select {...comun} disabled={soloLectura} value={v || ''} placeholder="Elige un paso" options={contexto.claves.map((n) => ({ value: n.id, label: `${n.id} · ${n.texto || 'sin texto'}` }))} onChange={(e) => poner(e.target.value)} />;
        else if (c.componente) control = <ElegirComponente valor={v} onChange={poner} error={error} soloLectura={soloLectura} />;
        else if (c.clase === 'lista') control = <Lista c={c} valor={v} onChange={poner} ruta={r} errores={errores} soloLectura={soloLectura} contexto={contexto} />;
        else if (c.clase === 'textos') control = <Textos c={c} valor={v} onChange={poner} error={error} soloLectura={soloLectura} />;
        else if (c.clase === 'html') control = <CampoRico etiqueta={c.etiqueta} valor={v} onChange={poner} ayuda={c.ayuda} error={error} obligatorio={c.obligatorio} soloLectura={soloLectura} />;
        else if (c.clase === 'opcion') control = <Select {...comun} disabled={soloLectura} value={v ?? c.defecto} options={c.opciones.map(([value, label]) => ({ value, label }))} onChange={(e) => poner(e.target.value)} />;
        else if (c.clase === 'si') control = <Checkbox label={c.etiqueta} checked={Boolean(v)} disabled={soloLectura} onChange={(e) => poner(e.target.checked)} className="sm:mt-8" />;
        else if (c.clase === 'numero') control = <TextInput {...comun} type="number" inputMode="decimal" readOnly={soloLectura} min={c.min} max={c.max} step={c.entero ? 1 : 'any'} value={v ?? ''} onChange={(e) => poner(e.target.value === '' ? null : Number(e.target.value))} />;
        else if (c.clase === 'medio') control = <CampoMedio etiqueta={c.etiqueta} valor={v} clase={c.de} error={error} obligatorio={c.obligatorio} soloLectura={soloLectura} onChange={poner} onMedio={(m) => onDatos((d) => ({ ...d, [c.campo]: m.ref, ...('alt' in d && !d.alt && m.alt ? { alt: m.alt } : {}), ...('titulo' in d && !d.titulo && c.de !== 'imagen' ? { titulo: m.titulo } : {}) }))} />;
        else if (c.clase === 'enlace') {
          const malo = v && (c.video ? !videoDe(v) : !enlaceSeguro(v));
          control = <TextInput {...comun} readOnly={soloLectura} inputMode="url" value={v || ''} placeholder={c.video ? 'https://www.youtube.com/watch?v=…' : 'https://… o /ruta-del-sitio'} onChange={(e) => poner(e.target.value.trim())}
            error={malo ? (c.video ? 'Usa un enlace de YouTube o Vimeo.' : 'Escribe una dirección completa (https://…) o una ruta del sitio (/vademecum/…). Así no se guarda.') : error} />;
        } else if (c.codigo) control = <TextArea {...comun} rows={3} spellCheck={false} readOnly={soloLectura} maxLength={c.max} value={v || ''} onChange={(e) => poner(e.target.value)} className="font-mono" />;
        else if (c.interno || (c.clase === 'texto' && (c.max || 500) <= 60)) control = <TextInput {...comun} readOnly={soloLectura} maxLength={c.max} value={v || ''} onChange={(e) => poner(e.target.value)} />;
        else control = <CampoRico plano etiqueta={c.etiqueta} valor={v} max={c.max || (c.clase === 'largo' ? 4000 : 500)} filas={c.clase === 'largo' ? 3 : 1} onChange={poner} ayuda={c.ayuda} error={error} obligatorio={c.obligatorio} soloLectura={soloLectura} />;
        return <div key={c.campo} data-campo={r} className={cortos(c) ? 'sm:col-span-2' : 'sm:col-span-6'}>{control}</div>;
      })}
    </div>
  );
}

const letra = (n) => (n < 26 ? String.fromCharCode(65 + n) : `P${n + 1}`);
/** Diagrama de flujo: cada paso con su clave, y las conexiones la siguen si cambia. */
export function ajustar(tipo, antes, d) {
  if (tipo !== 'flujo') return d;
  const usadas = new Set(d.nodos.map((n) => n.id).filter(Boolean));
  const libre = () => { let n = 0; while (usadas.has(letra(n))) n += 1; usadas.add(letra(n)); return letra(n); };
  const nodos = d.nodos.map((n, i) => (n.id || antes?.nodos[i]?.id ? n : { ...n, id: libre() }));
  let conexiones = d.conexiones;
  if (antes?.nodos.length === nodos.length) {
    const cambio = nodos.map((n, i) => [antes.nodos[i].id, n.id]).filter(([a, b]) => a && b && a !== b);
    // Al reordenar también «cambian» las claves de lugar: solo cuenta si la vieja ya no existe.
    const mapa = new Map(cambio.filter(([a]) => !nodos.some((n) => n.id === a)));
    if (mapa.size) conexiones = conexiones.map((c) => ({ ...c, de: mapa.get(c.de) || c.de, a: mapa.get(c.a) || c.a }));
  }
  return { ...d, nodos, conexiones };
}
export function CamposDeBloque({ tipo, campos, datos, onDatos, ...resto }) {
  if (tipo === 'tabla') {
    const [titulo, columnas, , fuente] = campos;
    return (
      <div className="flex flex-col gap-3.5">
        <Campos campos={[titulo]} datos={datos} onDatos={onDatos} {...resto} />
        <TablaEditable datos={datos} onDatos={onDatos} soloLectura={resto.soloLectura} error={resto.errores[`${resto.ruta}.${columnas.campo}`] || resto.errores[`${resto.ruta}.filas`]} />
        <Campos campos={[fuente]} datos={datos} onDatos={onDatos} {...resto} />
      </div>
    );
  }
  return <Campos campos={campos} datos={datos} onDatos={onDatos} contexto={tipo === 'flujo' ? { claves: datos.nodos.filter((n) => n.id) } : undefined} {...resto} />;
}
export const nuevoDato = (tipo) => ajustar(tipo, null, datosNuevos(tipo));
