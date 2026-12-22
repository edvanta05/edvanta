/**
 * ============================================================
 *  retos/GoalSelector.jsx — Elige tu objetivo
 *  Guarda selected_goal en localStorage y lo persiste al
 *  unirse a un reto (backend). Tocar otra vez el objetivo elegido
 *  lo quita.
 * ============================================================
 */

import { Activity, HeartPulse, TrendingUp } from 'lucide-react';
import { GOALS } from '../../lib/retos';

const STORAGE_KEY = 'fst_retos_selected_goal';
const ICONOS = { reduce_body_fat: Activity, muscle_gain: TrendingUp, maintain_wellbeing: HeartPulse };

export function getStoredGoal() {
  try { return localStorage.getItem(STORAGE_KEY) || ''; } catch { return ''; }
}

export function storeGoal(goalId) {
  try {
    if (goalId) localStorage.setItem(STORAGE_KEY, goalId);
    else localStorage.removeItem(STORAGE_KEY);
  } catch { /* almacenamiento no disponible */ }
}

export default function GoalSelector({ valor, onSelect }) {
  const elegir = (id) => {
    const nuevo = valor === id ? '' : id;
    storeGoal(nuevo);
    onSelect(nuevo);
  };
  return (
    <div className="pr-metas" role="group" aria-label="Elige tu objetivo">
      {GOALS.map((meta) => {
        const Icono = ICONOS[meta.id];
        return (
          <button key={meta.id} type="button" aria-pressed={valor === meta.id} onClick={() => elegir(meta.id)}>
            <span className="ci"><Icono className="i" aria-hidden="true" /></span>
            <b>{meta.label}</b>
            <span>{meta.description}</span>
          </button>
        );
      })}
    </div>
  );
}
