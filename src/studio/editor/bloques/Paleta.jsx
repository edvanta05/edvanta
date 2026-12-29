/** Paleta de bloques: por grupos, con búsqueda y teclado. */
import { useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { BLOQUES, GRUPOS_DE_BLOQUES } from '../../../../api/lib/estudio/bloques.js';
import { Modal } from '../../../aula/ui/Dialog';
import { ICONOS } from './iconos';

const llano = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function Paleta({ onElegir, onCerrar, excluir = [] }) {
  const [q, setQ] = useState('');
  const [activo, setActivo] = useState(0);
  const lista = useRef(null);
  const visibles = useMemo(() => GRUPOS_DE_BLOQUES.flatMap((g) => Object.entries(BLOQUES)
    .filter(([tipo, b]) => b.grupo === g && !excluir.includes(tipo) && llano(`${b.etiqueta} ${b.descripcion} ${g}`).includes(llano(q.trim()))).map(([tipo, b]) => ({ tipo, ...b }))), [q, excluir]);
  const mover = (n) => { const i = (n + visibles.length) % visibles.length; setActivo(i); lista.current?.querySelector(`[data-i="${i}"]`)?.scrollIntoView({ block: 'nearest' }); };
  const teclas = (e) => {
    if (!visibles.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); mover(activo + 1); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); mover(activo - 1); }
    if (e.key === 'Enter') { e.preventDefault(); onElegir(visibles[Math.min(activo, visibles.length - 1)].tipo); }
  };
  return (
    <Modal open onClose={onCerrar} title="Agregar un bloque" size="lg">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--aula-subtle)]" aria-hidden="true" />
        <input data-autofocus type="search" value={q} onChange={(e) => { setQ(e.target.value); setActivo(0); }} onKeyDown={teclas} className="studio-buscador" placeholder="Buscar: tabla, diagrama, caso…"
          role="combobox" aria-expanded="true" aria-controls="ed-paleta" aria-activedescendant={visibles.length ? `ed-p-${visibles[Math.min(activo, visibles.length - 1)].tipo}` : undefined} aria-label="Buscar un bloque" />
      </div>
      <div id="ed-paleta" ref={lista} role="listbox" aria-label="Bloques" className="mt-3">
        {!visibles.length && <p className="py-6 text-center text-sm text-[var(--aula-muted)]">Ningún bloque coincide con «{q}».</p>}
        {GRUPOS_DE_BLOQUES.map((g) => {
          const de = visibles.filter((b) => b.grupo === g);
          return de.length > 0 && (
            <div key={g} role="group" aria-label={g} className="mb-3">
              <p className="mb-1 text-xs font-bold text-[var(--aula-muted)]">{g}</p>
              <div className="grid gap-1 sm:grid-cols-2">
                {de.map((b) => {
                  const i = visibles.indexOf(b); const Icono = ICONOS[b.tipo];
                  return (
                    <button type="button" key={b.tipo} id={`ed-p-${b.tipo}`} data-i={i} role="option" aria-selected={i === activo} tabIndex={-1} onMouseEnter={() => setActivo(i)} onClick={() => onElegir(b.tipo)}
                      className={`flex items-center gap-3 rounded-xl px-2.5 py-2 text-left ${i === activo ? 'bg-[#F3F0FC]' : ''}`}>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--aula-border)] bg-white text-[#5E51A8]"><Icono className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                      <span className="min-w-0"><span className="block text-sm font-semibold">{b.etiqueta}</span><span className="block text-xs leading-snug text-[var(--aula-muted)]">{b.descripcion}</span></span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
