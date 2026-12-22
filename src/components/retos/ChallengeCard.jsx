/**
 * ============================================================
 *  retos/ChallengeCard.jsx — Un reto en la lista de /academia/retos
 *  Va dentro de .pg.pr (styles/edvanta-programas.css).
 * ============================================================
 */

import { Link } from 'react-router-dom';
import { levelLabel } from '../../lib/retos';

export default function ChallengeCard({ challenge }) {
  const datos = [challenge.average_duration, levelLabel(challenge.level), challenge.equipment || 'Sin equipo'].filter(Boolean);
  return (
    <Link to={`/academia/retos/${challenge.slug}`}>
      <span className="pr-im pr-im--reto">
        {challenge.cover_image && <img src={challenge.cover_image} alt="" width="480" height="270" loading="lazy" decoding="async" />}
      </span>
      <h3>{challenge.title}</h3>
      {challenge.tagline && <p>{challenge.tagline}</p>}
      <small>{datos.join(' · ')}</small>
      <span className="ul">Ver el reto</span>
    </Link>
  );
}
