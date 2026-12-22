/**
 * ============================================================
 *  retos/PasosDeSemana.jsx — Los siete días y el avance del reto
 *  Lo usan ChallengeProgress y ActivaQuemaProgress, dentro de .pg.pr.
 * ============================================================
 */

import { Check } from 'lucide-react';
import { challengeProgress } from '../../lib/retos';

export default function PasosDeSemana({ days, checkins, sello, children }) {
  const progress = challengeProgress(days, checkins);
  const hechos = new Set(
    (checkins || []).filter((c) => c.exercise_completed).map((c) => String(c.challenge_day_id)),
  );
  return (
    <section className="pr-prog" aria-labelledby="progress-title">
      <div className="pr-cab">
        <h2 id="progress-title">Tu progreso</h2>
        {sello && <span className="pr-sello">{sello}</span>}
      </div>
      <ol>
        {(days || []).map((day) => {
          const hecho = hechos.has(String(day.id));
          return (
            <li key={day.id} className={hecho ? 'ya' : undefined}>
              <i aria-hidden="true">{hecho ? <Check className="i" /> : day.day_number}</i>
              <span>Día {day.day_number}<span className="pr-fuera">{hecho ? ', completado' : ', pendiente'}</span></span>
            </li>
          );
        })}
      </ol>
      <div className="pr-av" role="progressbar" aria-valuenow={progress.completed} aria-valuemin={0} aria-valuemax={progress.total} aria-label="Progreso del reto">
        <i style={{ width: `${progress.percent}%` }} />
      </div>
      <p>{progress.completed} de {progress.total} días completados</p>
      {children}
    </section>
  );
}
