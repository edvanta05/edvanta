/**
 * ============================================================
 *  retos/ChallengeFilters.jsx — Filtros de /academia/retos
 *  Una columna junto a la lista; en el celular se abren con un botón.
 *  El objetivo no está aquí: se elige arriba, en GoalSelector.
 * ============================================================
 */

import { useState } from 'react';
import { ListFilter } from 'lucide-react';
import { BODY_AREAS, TRAINING_TYPES, DURATION_RANGES, EQUIPMENT_OPTIONS, LEVELS } from '../../lib/retos';

const GRUPOS = [
  { clave: 'level', nombre: 'Nivel', opciones: LEVELS },
  { clave: 'duration', nombre: 'Duración diaria', opciones: DURATION_RANGES },
  { clave: 'equipment', nombre: 'Equipamiento', opciones: EQUIPMENT_OPTIONS },
  { clave: 'bodyArea', nombre: 'Zona corporal', opciones: BODY_AREAS },
  { clave: 'type', nombre: 'Tipo', opciones: TRAINING_TYPES },
];

export default function ChallengeFilters({ filters, onChange }) {
  const [abierto, setAbierto] = useState(false);
  const activos = GRUPOS.filter((g) => filters[g.clave]).length;

  return (
    <>
      <button type="button" className="pr-abre" aria-expanded={abierto} aria-controls="filtros-de-retos" onClick={() => setAbierto((v) => !v)}>
        <ListFilter className="i" aria-hidden="true" /> Más filtros{activos > 0 && ` (${activos})`}
      </button>
      <div id="filtros-de-retos" className={`pr-filtros${abierto ? ' on' : ''}`}>
        {GRUPOS.map((g) => (
          <fieldset key={g.clave} className="pr-gfil">
            <legend>{g.nombre}</legend>
            <div className="pr-fil">
              {g.opciones.map((o) => {
                const id = o.id || o;
                const activo = filters[g.clave] === id;
                return (
                  <button key={id} type="button" aria-pressed={activo} onClick={() => onChange({ ...filters, [g.clave]: activo ? '' : id })}>
                    {o.label || o}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
    </>
  );
}
