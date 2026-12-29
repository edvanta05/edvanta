/** Un caso por momentos: cada decisión da puntos y lleva a otro momento. El que no tiene decisiones cierra el caso. */
import { Flag, Plus, Trash2 } from 'lucide-react';
import { mejorCamino, textoPlano } from '../../../api/lib/aula/tipos-de-pregunta.js';
import { Badge } from '../../aula/ui/Badge';
import { Button, IconButton } from '../../aula/ui/Button';
import { Select, TextArea } from '../../aula/ui/Form';
import { Decimal, Rico } from './comunes';

const clave = (p) => `${p}${Math.random().toString(36).slice(2, 9)}`;
const decision = () => ({ id: clave('d'), texto: '', retro: '', puntos: 0, siguiente: null });
export const casoVacio = () => { const a = clave('m'); const b = clave('m'); const c = clave('m'); return { inicio: a, nodos: [{ id: a, html: '', opciones: [{ ...decision(), puntos: 1, siguiente: b }, { ...decision(), siguiente: c }] }, { id: b, html: '', opciones: [] }, { id: c, html: '', opciones: [] }] }; };

export default function CasoRamificado({ caso, onChange, soloLectura }) {
  const { nodos } = caso;
  const poner = (id, cambio) => onChange({ ...caso, nodos: nodos.map((n) => (n.id === id ? { ...n, ...cambio } : n)) });
  const ponerOpcion = (n, id, cambio) => poner(n.id, { opciones: n.opciones.map((o) => (o.id === id ? { ...o, ...cambio } : o)) });
  const nombre = (n) => { const i = nodos.indexOf(n) + 1; const t = textoPlano(n.html); return `Momento ${i}${t ? `: ${t.slice(0, 50)}${t.length > 50 ? '…' : ''}` : ''}`; };
  const llevar = (n, o, valor) => {
    if (valor !== '+') { ponerOpcion(n, o.id, { siguiente: valor || null }); return; }
    const nuevo = { id: clave('m'), html: '', opciones: [] };
    onChange({ ...caso, nodos: [...nodos.map((x) => (x.id === n.id ? { ...x, opciones: x.opciones.map((y) => (y.id === o.id ? { ...y, siguiente: nuevo.id } : y)) } : x)), nuevo] });
  };
  const quitar = (id) => {
    const quedan = nodos.filter((n) => n.id !== id).map((n) => ({ ...n, opciones: n.opciones.map((o) => (o.siguiente === id ? { ...o, siguiente: null } : o)) }));
    onChange({ inicio: caso.inicio === id ? quedan[0]?.id || null : caso.inicio, nodos: quedan });
  };
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-[var(--aula-muted)]">Puntos del mejor recorrido: {String(mejorCamino(caso)).replace('.', ',')}. La nota es la parte que alcanzó el estudiante.</p>
      {nodos.map((n, i) => (
        <section key={n.id} id={`momento-${n.id}`} aria-label={`Momento ${i + 1}`} className="rounded-2xl border border-[var(--aula-border)] bg-white p-4">
          <header className="mb-3 flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-bold">Momento {i + 1}</h3>
            {caso.inicio === n.id && <Badge tone="info">Empieza aquí</Badge>}
            {!n.opciones.length && <Badge>Cierra el caso</Badge>}
            {!soloLectura && (
              <span className="ml-auto flex items-center gap-1">
                {caso.inicio !== n.id && n.opciones.length > 0 && <Button size="sm" variant="ghost" icon={Flag} onClick={() => onChange({ ...caso, inicio: n.id })}>Empezar aquí</Button>}
                <IconButton size="sm" icon={Trash2} label={`Quitar el momento ${i + 1}`} disabled={nodos.length <= 2} onClick={() => quitar(n.id)} />
              </span>
            )}
          </header>
          <Rico label="Qué pasa" headings={false} minHeight={80} value={n.html} soloLectura={soloLectura} onChange={(html) => poner(n.id, { html })} />
          <div className="mt-4 flex flex-col gap-3">
            {n.opciones.map((o, j) => (
              <fieldset key={o.id} className="rounded-xl bg-[var(--aula-surface-muted)] p-3">
                <legend className="sr-only">Decisión {j + 1} del momento {i + 1}</legend>
                <div className="flex items-start gap-2"><div className="flex-1"><TextArea label={`Decisión ${j + 1}`} rows={2} maxLength={1000} readOnly={soloLectura} value={o.texto} onChange={(e) => ponerOpcion(n, o.id, { texto: e.target.value })} /></div>
                  {!soloLectura && <IconButton size="sm" className="mt-7" icon={Trash2} label={`Quitar la decisión ${j + 1}`} onClick={() => poner(n.id, { opciones: n.opciones.filter((x) => x.id !== o.id) })} />}</div>
                <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_110px]">
                  <Select label="Lleva a" disabled={soloLectura} placeholder="Elige el momento" value={o.siguiente || ''} onChange={(e) => llevar(n, o, e.target.value)} options={[...nodos.filter((x) => x.id !== n.id).map((x) => ({ value: x.id, label: nombre(x) })), ...(nodos.length < 40 ? [{ value: '+', label: 'Un momento nuevo' }] : [])]} />
                  <Decimal label="Puntos" readOnly={soloLectura} value={o.puntos} onChange={(puntos) => ponerOpcion(n, o.id, { puntos })} />
                </div>
                <div className="mt-3"><TextArea label="Por qué es buena o mala decisión" rows={2} maxLength={2000} hint="Se muestra al terminar el intento." readOnly={soloLectura} value={o.retro} onChange={(e) => ponerOpcion(n, o.id, { retro: e.target.value })} /></div>
              </fieldset>
            ))}
            {!soloLectura && n.opciones.length < 8 && <Button size="sm" variant="secondary" icon={Plus} className="self-start" onClick={() => poner(n.id, { opciones: [...n.opciones, decision(), ...(n.opciones.length ? [] : [decision()])] })}>{n.opciones.length ? 'Agregar decisión' : 'Agregar decisiones'}</Button>}
          </div>
        </section>
      ))}
    </div>
  );
}
