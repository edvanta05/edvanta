/**
 * ============================================================
 *  RetosIndex.jsx — /academia/retos
 *  Héroe → continúa tu reto (con sesión) → reto de la semana →
 *  todos los retos, con objetivo y filtros.
 * ============================================================
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Clock, Dumbbell, Gauge } from 'lucide-react';
import FstHeader from '../components/fst/FstHeader';
import FstFooter from '../components/fst/FstFooter';
import ChallengeCard from '../components/retos/ChallengeCard';
import ChallengeFilters from '../components/retos/ChallengeFilters';
import GoalSelector, { getStoredGoal, storeGoal } from '../components/retos/GoalSelector';
import { AvisoSalud, Boton, Cabeza, EstadoLista, Heroe, Icono, Pg, SinResultados } from '../components/programas/Piezas';
import { useAuth } from '../context/AuthContext';
import { RUTAS_PODADAS } from '../data/seo/podaPorRendimiento';
import { updatePageSeo } from '../utils/seo';
import { trackEvent } from '../utils/analytics';
import { enrichChallenge, filterChallenges, levelLabel } from '../lib/retos';

const SIN_FILTROS = { goal: '', bodyArea: '', type: '', duration: '', equipment: '', level: '' };

const FOTOS = [
  { src: '/img/comunidades/osteoporosis-y-menopausia.webp', alt: 'Una mujer estira la espalda con una banda elástica en su sala' },
  { src: '/img/comunidades/obesidad.webp', alt: 'Una mujer camina por un sendero de su barrio' },
  { src: '/img/comunidades/artrosis-y-dolor-cronico.webp', alt: 'Una mujer mayor hace estiramientos sobre una colchoneta' },
].map((f) => ({ ...f, ancho: 440, alto: 440 }));

const leer = (url) => fetch(url).then((r) => {
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
});

export default function RetosIndex() {
  const { user, academiaApi: api } = useAuth();
  const [challenges, setChallenges] = useState([]);
  const [weekly, setWeekly] = useState(null);
  const [mine, setMine] = useState([]);
  const [estado, setEstado] = useState('cargando');
  const [filters, setFilters] = useState(() => ({ ...SIN_FILTROS, goal: getStoredGoal() }));

  useEffect(() => {
    updatePageSeo({
      title: 'Retos FST | Retos semanales de movimiento | Feliz Sin Tiroides',
      description: 'Retos de 7 días de movimiento, fuerza, Pilates, caminatas y hábitos de alimentación para tu rutina. Elige tu objetivo y encuentra tu vibe.',
      canonical: 'https://edvanta.co/academia/retos',
      robots: RUTAS_PODADAS.has('/academia/retos') ? 'noindex,follow' : 'index,follow',
    });
  }, []);

  const cargar = useCallback(() => {
    setEstado('cargando');
    // El reto de la semana puede faltar sin que falle la lista.
    Promise.all([
      leer('/api/academia/retos'),
      leer('/api/academia/retos/weekly').catch(() => ({})),
    ])
      .then(([lista, semana]) => {
        setChallenges((lista.challenges || []).map(enrichChallenge));
        setWeekly(semana.challenge ? enrichChallenge(semana.challenge) : null);
        setEstado('listo');
      })
      .catch(() => setEstado('error'));
  }, []);
  useEffect(cargar, [cargar]);

  useEffect(() => {
    if (!user) { setMine([]); return; }
    let cancelled = false;
    api('/api/academia/retos/mine')
      .then(data => { if (!cancelled) setMine(data.challenges || []); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [user, api]);

  const cambiar = (nuevos, dato) => {
    setFilters(nuevos);
    trackEvent('challenge_filter_used', dato);
  };
  const elegirObjetivo = (goal) => cambiar({ ...filters, goal }, { filter: 'goal', value: goal });
  const limpiar = () => { storeGoal(''); setFilters(SIN_FILTROS); };
  const conFiltros = Object.values(filters).some(Boolean);

  const filtered = useMemo(() => filterChallenges(challenges, filters), [challenges, filters]);

  const activeChallenge = useMemo(() => {
    if (!user || mine.length === 0) return null;
    const active = mine.find(item => item.status === 'active');
    return active || null;
  }, [user, mine]);

  const activeProgress = useMemo(() => {
    if (!activeChallenge) return null;
    const total = activeChallenge.total_days || 7;
    const completed = activeChallenge.completed_days || 0;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, percent, nextDay: Math.min(completed + 1, total) };
  }, [activeChallenge]);

  return (
    <div className="min-h-screen bg-white">
      <FstHeader />
      <main>
        <Pg>
          <Heroe
            tipo="trio"
            imagenes={FOTOS}
            ficha={{ icono: CalendarCheck, linea: 'Empiezas cualquier día', destacado: 'Una semana por reto' }}
            migas={[{ to: '/feliz-sin-tiroides', label: 'Feliz Sin Tiroides' }, { to: '/academia', label: 'Academia' }, { label: 'Retos' }]}
            titulo={<>Siete días de movimiento, <em>a tu medida</em></>}
            lead="Elige tu objetivo y sigue un video por día: Pilates, caminata, fuerza o movilidad. Guardas tu avance con tu cuenta."
            acciones={(
              <>
                <Boton href="#elige-tu-objetivo">Encontrar mi reto</Boton>
                <Boton href="#todos-los-retos" tono="s">Ver todos</Boton>
              </>
            )}
          />

          {user && activeChallenge && activeProgress && (
            <section className="s2 dk pr-sigue" aria-labelledby="sigue-tu-reto">
              <div className="wrap">
                <div>
                  <h2 id="sigue-tu-reto">Continúa tu reto: {activeChallenge.title}</h2>
                  <p>Día {activeProgress.nextDay} de {activeProgress.total}</p>
                  <div className="pr-av" role="progressbar" aria-valuenow={activeProgress.completed} aria-valuemin={0} aria-valuemax={activeProgress.total} aria-label={`Progreso de ${activeChallenge.title}`}>
                    <i style={{ width: `${activeProgress.percent}%` }} />
                  </div>
                </div>
                <Boton to={`/academia/retos/${activeChallenge.slug}/dia/${activeProgress.nextDay}`} tono="w">Continuar el día {activeProgress.nextDay}</Boton>
              </div>
            </section>
          )}

          {weekly && (
            <section className="s2 pl">
              <div className="wrap pr-reto">
                {weekly.cover_image && <img src={weekly.cover_image} alt="" width="800" height="450" loading="lazy" decoding="async" />}
                <div>
                  <Cabeza titulo={`Reto de la semana: ${weekly.title}`}>{weekly.description || weekly.tagline}</Cabeza>
                  <ul className="pf">
                    {weekly.average_duration && <li><Icono de={Clock} />{weekly.average_duration} al día</li>}
                    <li><Icono de={Gauge} />{levelLabel(weekly.level)}</li>
                    <li><Icono de={Dumbbell} />{weekly.equipment || 'Sin equipo'}</li>
                  </ul>
                  {weekly.instructor && <p className="pr-pie">Videos de {weekly.instructor}</p>}
                  <div className="act"><Boton to={`/academia/retos/${weekly.slug}`}>Ver el reto</Boton></div>
                </div>
              </div>
            </section>
          )}

          <section id="todos-los-retos" className="s2">
            <div className="wrap">
              <div id="elige-tu-objetivo" className="pr-ancla">
                <Cabeza titulo="¿Qué quieres lograr esta semana?">Elige un objetivo y te mostramos los retos que encajan.</Cabeza>
                <GoalSelector valor={filters.goal} onSelect={elegirObjetivo} />
              </div>
              <EstadoLista cargando={estado === 'cargando'} error={estado === 'error'} onReintentar={cargar} que="los retos" />
              {estado === 'listo' && (
                <div className="pr-lado">
                  <aside aria-label="Filtros de retos">
                    <ChallengeFilters filters={filters} onChange={(n) => cambiar(n, { filters: n })} />
                  </aside>
                  <div>
                    <div className="pr-cuenta">
                      <p role="status">{filtered.length} {filtered.length === 1 ? 'reto' : 'retos'}{conFiltros && ` de ${challenges.length}`}</p>
                      {conFiltros && filtered.length > 0 && <button type="button" className="ul pr-enl" onClick={limpiar}>Quitar filtros</button>}
                    </div>
                    {filtered.length === 0 ? (
                      <SinResultados
                        texto={challenges.length ? 'No encontramos retos con esos filtros.' : 'Estamos preparando los próximos retos.'}
                        onLimpiar={challenges.length ? limpiar : undefined}
                      />
                    ) : (
                      <ul className="pr-gr pr-gr--lado">
                        {filtered.map((c) => <li key={c.id}><ChallengeCard challenge={c} /></li>)}
                      </ul>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>

          <AvisoSalud titulo="Descargo">
            los Retos FST tienen fines educativos y de bienestar general. No sustituyen valoración, diagnóstico ni tratamiento individual por profesionales de salud. Si estás en embarazo, te operaron hace poco, tienes una enfermedad del corazón, hipertiroidismo sin controlar o usas insulina, habla con tu médico antes de empezar. Detente si sientes mareo o palpitaciones. Con dolor en el pecho, desmayo o falta de aire que no pasa, llama a la línea 123.{' '}
            <Link to="/descargo-medico">Ver descargo médico</Link>
          </AvisoSalud>
        </Pg>
      </main>
      <FstFooter />
    </div>
  );
}
