/**
 * ============================================================
 *  retos/NutriFitCTA.jsx — Conexión con NutriFit (NutriFST IA)
 *  NutriFit sigue siendo la fuente de la estrategia nutricional.
 *  Solo pasa el objetivo como contexto (no rompe NutriFit).
 * ============================================================
 */

import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { trackEvent } from '../../utils/analytics';
import { trackFstClick } from '../../lib/fstClicks';
import '../../styles/edvanta-programas.css';

export default function NutriFitCTA({ goal }) {
  const query = goal ? `?goal=${encodeURIComponent(goal)}` : '';
  return (
    <section className="prf-nutri" aria-labelledby="nutrifit-title">
      <div>
        <h2 id="nutrifit-title">Complementa tu reto con NutriFit</h2>
        <p>Adapta tu alimentación según tu objetivo y tus datos actuales.</p>
      </div>
      <Link
        to={`/nutrifst${query}`}
        onClick={() => { trackEvent('nutrifit_opened_from_challenge', { goal: goal || null }); trackFstClick({ section: 'retos', element: 'cta_nutrifit', label: 'Abrir mi NutriFit', destination: `/nutrifst${query}` }); }}
      >
        Abrir mi NutriFit <ArrowRight aria-hidden="true" />
      </Link>
    </section>
  );
}
