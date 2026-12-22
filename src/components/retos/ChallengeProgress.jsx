/**
 * ============================================================
 *  retos/ChallengeProgress.jsx — Progreso de 7 días + racha
 *  Amable: sin mensajes de culpa. La racha se reinicia sola.
 * ============================================================
 */

import { challengeProgress, currentStreak } from '../../lib/retos';
import PasosDeSemana from './PasosDeSemana';

export default function ChallengeProgress({ days, checkins }) {
  const racha = currentStreak(checkins);
  const { completed } = challengeProgress(days, checkins);
  return (
    <PasosDeSemana days={days} checkins={checkins} sello={racha > 0 && `${racha} ${racha === 1 ? 'día' : 'días'} de racha`}>
      {racha === 0 && completed > 0 && <p>Hoy también puedes volver a empezar.</p>}
    </PasosDeSemana>
  );
}
