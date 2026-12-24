import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BriefcaseBusiness, FlaskConical, MonitorCog, Target, UsersRound } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Boton, HeroeMarco } from '../components/edvanta/instituciones';
import {
  BotonMas, CargandoTarjetas, NoCargo, Pestanas, SinResultados, contiene, cuantos,
} from '../components/edvanta/piezasCatalogo';
import { apiUrl } from '../config/api';
import { updatePageSeo } from '../utils/seo';

const TYPE_LABELS = {
  technical: 'Técnicas',
  digital: 'Digitales',
  business: 'Negocio y gestión',
  human: 'Humanas',
};

const ICONOS = { technical: FlaskConical, digital: MonitorCog, business: BriefcaseBusiness, human: UsersRound };
const VISTA_INICIAL = 18;

export default function CompetenciesIndex() {
  const [skills, setSkills] = useState([]);
  const [query, setQuery] = useState('');
  const [type, setType] = useState('all');
  const [todas, setTodas] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    return updatePageSeo({
      title: 'Competencias para la industria farmacéutica | Edvanta',
      description: 'Explora competencias técnicas, digitales, de negocio y humanas conectadas con carreras, rutas y cursos profesionales.',
      canonical: 'https://edvanta.co/competencias',
      jsonLdId: 'skills-index',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Competencias profesionales Edvanta',
        url: 'https://edvanta.co/competencias',
      },
    });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(apiUrl('/api/skills'), { signal: controller.signal });
        if (!response.ok) throw new Error('No fue posible consultar las competencias.');
        const payload = await response.json();
        setSkills(Array.isArray(payload.data) ? payload.data : []);
      } catch (requestError) {
        if (requestError.name !== 'AbortError') setError(requestError.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    load();
    return () => controller.abort();
  }, [reloadKey]);

  const buscadas = useMemo(
    () => skills.filter((s) => contiene(`${s.name} ${s.description || ''}`, query)),
    [skills, query],
  );
  const tipos = [
    { id: 'all', nombre: 'Todas', n: buscadas.length },
    ...Object.entries(TYPE_LABELS)
      .filter(([id]) => skills.some((s) => s.skill_type === id))
      .map(([id, nombre]) => ({ id, nombre, n: buscadas.filter((s) => s.skill_type === id).length })),
  ];
  const { total, visibles } = useMemo(() => {
    const pasan = buscadas.filter((s) => type === 'all' || s.skill_type === type);
    return { total: pasan.length, visibles: new Set(pasan.slice(0, todas || query.trim() ? undefined : VISTA_INICIAL).map((s) => s.slug)) };
  }, [buscadas, type, todas, query]);

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main className="pg">
        <HeroeMarco
          carpeta="/img/recursos"
          foto="area-habilidades"
          ancho={960}
          alto={768}
          alt="Un profesional con bata conversa con dos colegas en una sala de trabajo"
          icono={Target}
          etiqueta="Competencias"
          titulo={<>Competencias farmacéuticas: <em>qué aprender y dónde usarlo</em></>}
          talla="sm"
          lead="Busca una competencia y mira qué carreras la piden, qué rutas la practican y qué cursos la enseñan."
          buscador={{ etiqueta: 'Buscar competencia', ejemplo: 'GMP, Power BI, auditorías', valor: query, onCambio: setQuery, destino: 'lista' }}
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Competencias' }]}
        />

        <section className="s2 dr4" id="lista">
          <div className="wrap">
            <div className="s2h">
              <h2>Explora por habilidad</h2>
              <Boton to="/carreras" tono="s">Ver por carrera</Boton>
            </div>
            {loading ? <div style={{ marginTop: 40 }}><CargandoTarjetas texto="Cargando las competencias" /></div> : error ? (
              <div style={{ marginTop: 40 }}><NoCargo que="las competencias" onReintentar={() => setReloadKey((v) => v + 1)} /></div>
            ) : (
              <>
                <Pestanas etiqueta="Filtrar por tipo" opciones={tipos} activa={type} onCambio={(id) => { setType(id); setTodas(false); }} />
                <p className={query.trim() ? 'cat-cta' : 'cat-cta cat-oculto'} role="status">{cuantos(total, 'competencia', 'competencias')}{query.trim() && ` con «${query.trim()}»`}</p>
                {total === 0 && <SinResultados que="competencias" busqueda={query.trim()} todo="Ver todas las competencias" onTodo={() => { setQuery(''); setType('all'); }} />}
                <ul className="cat-comps">
                  {skills.map((s) => {
                    const Icono = ICONOS[s.skill_type] || Target;
                    return (
                      <li key={s.slug} hidden={!visibles.has(s.slug)}>
                        <Link to={`/competencias/${s.slug}`}>
                          <span className="ci"><Icono className="i" aria-hidden="true" /></span>
                          <b>{s.name}</b>
                          <em>{s.description}</em>
                          <small>
                            {cuantos(Number(s.career_count) || 0, 'carrera', 'carreras')}
                            {Number(s.verified_course_count) > 0 && `, ${cuantos(Number(s.verified_course_count), 'curso', 'cursos')}`}
                          </small>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                {visibles.size < total && <BotonMas onClick={() => setTodas(true)}>Mostrar las {total} competencias</BotonMas>}
              </>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
