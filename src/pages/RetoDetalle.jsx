/**
 * ============================================================
 *  RetoDetalle.jsx — /academia/retos/:slug
 *  Portada, info, progreso, días 1–7, NutriFit y comunidad.
 * ============================================================
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import FstHeader from '../components/fst/FstHeader';
import FstFooter from '../components/fst/FstFooter';
import AcademiaLoginModal from '../components/AcademiaLoginModal';
import ChallengeProgress from '../components/retos/ChallengeProgress';
import ActivaQuemaProgress from '../components/retos/ActivaQuemaProgress';
import NutriFitCTA from '../components/retos/NutriFitCTA';
import { getStoredGoal } from '../components/retos/GoalSelector';
import { AvisoSalud, Boton, Cabeza, Flecha, Heroe, Icono, Pg } from '../components/programas/Piezas';
import { useAuth } from '../context/AuthContext';
import { apiUrl } from '../config/api';
import { RUTAS_PODADAS } from '../data/seo/podaPorRendimiento';
import { updatePageSeo } from '../utils/seo';
import { trackEvent } from '../utils/analytics';
import { FST_COMMUNITY_URL, waLink } from '../config/links';
import { isActivaQuema, ACTIVA_QUEMA_DAY_COVERS } from '../data/retos/activaQuema';
import {
  challengeProgress, goalLabel, levelLabel, buildShareMessage,
} from '../lib/retos';

export default function RetoDetalle() {
  const { slug } = useParams();
  const { user, academiaApi: api } = useAuth();
  const [challenge, setChallenge] = useState(null);
  const [days, setDays] = useState([]);
  const [membership, setMembership] = useState(null);
  const [checkins, setCheckins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(() => {
    let cancelled = false;
    setLoading(true);
    // Sin sesión el reto se ve igual (la API lo entrega sin datos de la
    // persona); la sesión solo hace falta para unirse. Antes, sin sesión,
    // la página devolvía a la lista de retos.
    const ruta = `/api/academia/retos/${slug}`;
    api(ruta)
      .catch(() => fetch(apiUrl(ruta)).then(r => (r.ok ? r.json() : Promise.reject(new Error('No encontrado')))))
      .then(data => {
        if (cancelled) return;
        setChallenge(data.challenge || null);
        setDays(data.days || []);
        setMembership(data.membership || null);
        setCheckins(data.checkins || []);
        setLoading(false);
      })
      .catch(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [slug, api]);

  useEffect(() => load(), [load]);

  useEffect(() => {
    if (!challenge) return undefined;
    trackEvent('challenge_viewed', { challenge: slug });
    return updatePageSeo({
      title: `${challenge.title} | Retos FST | Feliz Sin Tiroides`,
      description: challenge.description?.substring(0, 155) || `Reto de 7 días: ${challenge.title}`,
      canonical: `https://edvanta.co/academia/retos/${challenge.slug}`,
      image: challenge.cover_image,
      robots: RUTAS_PODADAS.has(`/academia/retos/${challenge.slug}`) ? 'noindex,follow' : 'index,follow',
    });
  }, [challenge]);

  const progress = useMemo(() => challengeProgress(days, checkins), [days, checkins]);
  const completedIds = useMemo(
    () => new Set(checkins.filter(checkin => checkin.exercise_completed).map(checkin => String(checkin.challenge_day_id))),
    [checkins]
  );
  const activaQuema = isActivaQuema(slug);

  const handleJoin = async () => {
    if (!user) { setLoginOpen(true); return; }
    setJoining(true);
    setError('');
    try {
      await api(`/api/academia/retos/${slug}/join`, {
        method: 'POST',
        body: JSON.stringify({ selected_goal: membership?.selected_goal || getStoredGoal() || 'maintain_wellbeing' }),
      });
      trackEvent('challenge_joined', { challenge: slug });
      trackEvent('challenge_started', { challenge: slug });
      load();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setJoining(false);
    }
  };

  const shareProgress = () => {
    const nextDay = Math.min(progress.completed + 1, progress.total);
    const url = waLink(buildShareMessage({ dayNumber: nextDay, challengeTitle: challenge.title }));
    trackEvent('challenge_shared', { challenge: slug });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (loading) {
    return <div className="min-h-screen bg-white"><FstHeader /><main><Pg><p className="pr-carga wrap" role="status">Cargando el reto…</p></Pg></main><FstFooter /></div>;
  }
  if (!challenge) return <Navigate to="/academia/retos" replace />;

  const continueDay = days.find((day) => !completedIds.has(String(day.id))) || days[0];
  // Una presentación larga no cabe en el héroe: va sobre la lista de días.
  const larga = (challenge.description || '').length > 260 && Boolean(challenge.tagline);
  const sinDia = (titulo) => String(titulo || '').replace(/^d[ií]a\s*\d+\s*[—–:-]\s*/i, '');
  const datos = [
    ['Objetivo', goalLabel(challenge.primary_goal)],
    ['Nivel', levelLabel(challenge.level)],
    ['Duración media', challenge.average_duration || 'A tu ritmo'],
    ['Equipamiento', challenge.equipment || 'Sin equipo'],
    ['Videos de', challenge.instructor || 'Creadoras externas'],
    ['Sesiones', `${days.length}`],
  ];

  return (
    <div className="min-h-screen bg-white">
      <FstHeader />
      <main>
        <Pg>
          <Heroe
            imagen={{ src: challenge.cover_image || '/img/comunidades/obesidad.webp', ancho: 1200, alto: 675, alt: '' }}
            migas={[{ to: '/academia', label: 'Academia' }, { to: '/academia/retos', label: 'Retos' }, { label: challenge.title }]}
            titulo={challenge.title}
            lead={larga ? challenge.tagline : challenge.description || challenge.tagline}
            acciones={(
              <>
                {membership ? continueDay && (
                  <Boton to={`/academia/retos/${challenge.slug}/dia/${continueDay.day_number}`}>
                    {progress.completed > 0 ? `Continuar el día ${continueDay.day_number}` : 'Empezar el día 1'}
                  </Boton>
                ) : (
                  <Boton onClick={handleJoin} disabled={joining}>{joining ? 'Uniéndote…' : 'Unirme al reto'}</Boton>
                )}
                {membership && progress.completed > 0 && <Boton tono="s" onClick={shareProgress}>Compartir mi avance</Boton>}
                <Boton href={FST_COMMUNITY_URL} externo tono="s">Ir a la comunidad</Boton>
              </>
            )}
          >
            {error && <p role="alert" className="pr-error">{error}</p>}
          </Heroe>

          <section className="s2 dr1">
            <div className="wrap">
              <aside>
                <Cabeza titulo="Tu semana">{!larga && challenge.description ? challenge.tagline : undefined}</Cabeza>
                <dl className="pr-dl">
                  {datos.map(([k, v]) => v && <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
              </aside>
              <div>
                {larga && <p className="pr-larga">{challenge.description}</p>}
                {user && membership && (activaQuema
                  ? <ActivaQuemaProgress days={days} checkins={checkins} />
                  : <ChallengeProgress days={days} checkins={checkins} />)}
                <ol className="pr-dias">
                  {days.map((day) => {
                    const hecho = completedIds.has(String(day.id));
                    const foto = activaQuema ? ACTIVA_QUEMA_DAY_COVERS[day.day_number] : null;
                    const detalle = [day.duration_minutes && `${day.duration_minutes} min`, day.body_area, day.equipment, day.instructor].filter(Boolean).join(' · ');
                    return (
                      <li key={day.id} className={hecho ? 'ya' : undefined}>
                        <Link to={`/academia/retos/${challenge.slug}/dia/${day.day_number}`}>
                          {foto
                            ? <img src={foto} alt="" width="96" height="54" loading="lazy" decoding="async" />
                            : <i aria-hidden="true">{hecho ? <Icono de={Check} /> : day.day_number}</i>}
                          <span>
                            <small>Día {day.day_number}{hecho && ' · Completado'}</small>
                            <b>{sinDia(day.title)}</b>
                            {detalle && <em>{detalle}</em>}
                          </span>
                          <Flecha />
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </section>
        </Pg>
        <div className="prf-caja"><NutriFitCTA goal={membership?.selected_goal || challenge.primary_goal} /></div>
        <Pg>
          <AvisoSalud titulo="Descargo">
            los Retos FST tienen fines educativos y de bienestar general. No sustituyen valoración, diagnóstico ni tratamiento individual por profesionales de salud. Si estás en embarazo, te operaron hace poco, tienes una enfermedad del corazón, hipertiroidismo sin controlar o usas insulina, habla con tu médico antes de empezar. Detente si sientes mareo o palpitaciones. Con dolor en el pecho, desmayo o falta de aire que no pasa, llama a la línea 123.{' '}
            <Link to="/descargo-medico">Ver descargo médico</Link>
          </AvisoSalud>
        </Pg>
      </main>
      <FstFooter />
      <AcademiaLoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
}
