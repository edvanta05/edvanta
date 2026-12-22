/**
 * ============================================================
 *  retos/ActivaQuemaProgress.jsx — Progreso del reto
 *  Activa & Quema (solo este reto).
 *  Barra de 7 días, mensaje según avance, XP acumulado e
 *  insignias desbloqueadas.
 * ============================================================
 */

import { Award } from 'lucide-react';
import { challengeProgress, challengeXp, unlockedBadges, progressMessage } from '../../lib/retos';
import {
  ACTIVA_QUEMA_XP, ACTIVA_QUEMA_BADGES, ACTIVA_QUEMA_PROGRESS_MESSAGES,
} from '../../data/retos/activaQuema';
import PasosDeSemana from './PasosDeSemana';

export default function ActivaQuemaProgress({ days, checkins }) {
  const xp = challengeXp({ days, checkins, xpConfig: ACTIVA_QUEMA_XP });
  const badges = unlockedBadges({ days, checkins, badges: ACTIVA_QUEMA_BADGES });
  const mensaje = progressMessage(challengeProgress(days, checkins).completed, ACTIVA_QUEMA_PROGRESS_MESSAGES);
  return (
    <PasosDeSemana days={days} checkins={checkins} sello={`${xp} XP`}>
      {mensaje && <p>{mensaje}</p>}
      {badges.length > 0 && (
        <ul className="pr-ins" aria-label="Insignias">
          {badges.map((b) => (
            <li key={b.id} title={b.description}><Award className="i" aria-hidden="true" />{b.title}</li>
          ))}
        </ul>
      )}
    </PasosDeSemana>
  );
}
