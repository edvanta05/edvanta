/**
 * ============================================================
 *  AcademiaIndex.jsx — /academia
 *  Los cursos de la Academia Feliz Sin Tiroides y el reto de la
 *  semana. Los cursos y los retos llegan de la API.
 * ============================================================
 */

import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Clock, GraduationCap, HeartPulse, ListVideo, Play } from 'lucide-react';
import FstHeader from '../components/fst/FstHeader';
import FstFooter from '../components/fst/FstFooter';
import AcademiaLoginModal from '../components/AcademiaLoginModal';
import { AvisoSalud, Boton, Cabeza, EstadoLista, Heroe, Icono, Pg, SinResultados } from '../components/programas/Piezas';
import { useAuth } from '../context/AuthContext';
import { dayLevelLabel } from '../lib/retos';
import { updatePageSeo } from '../utils/seo';

const CANAL = 'https://www.youtube.com/@felizsintiroides';

const leer = (url) => fetch(url).then((r) => {
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
});

function Datos({ curso }) {
  return (
    <ul className="mt">
      <li><Icono de={Clock} />{curso.duration || 'A tu ritmo'}</li>
      {curso.class_count > 0 && !/clases/.test(curso.duration || '') && <li><Icono de={ListVideo} />{curso.class_count} clases</li>}
    </ul>
  );
}

/** La portada del curso; si no carga, queda el fondo del marco. */
function Portada({ curso }) {
  return (
    <span className="pr-im">
      {curso.cover_image && (
        <img src={curso.cover_image} alt="" width="480" height="300" loading="lazy" decoding="async" onError={(e) => { e.currentTarget.hidden = true; }} />
      )}
    </span>
  );
}

export default function AcademiaIndex() {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [estado, setEstado] = useState('cargando');
  const [selectedCat, setSelectedCat] = useState('Todas');
  const [searchParams] = useSearchParams();
  const [loginOpen, setLoginOpen] = useState(false);
  const [reto, setReto] = useState(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => {
    if (user) setLoginOpen(false);
    else if (searchParams.get('login') === '1') setLoginOpen(true);
  }, [searchParams, user]);

  useEffect(() => {
    updatePageSeo({
      title: 'Academia Feliz Sin Tiroides | Cursos gratuitos de salud',
      description: 'Cursos gratuitos curados sobre tiroides, farmacología, nutrición, salud mental, enfermería y autocuidado. Aprende a tu ritmo con contenido basado en evidencia.',
      canonical: 'https://edvanta.co/academia',
    });
  }, []);

  const cargar = useCallback(() => {
    setEstado('cargando');
    leer('/api/academia/courses')
      .then((d) => { setCourses(d.courses || []); setEstado('listo'); })
      .catch(() => setEstado('error'));
  }, []);
  useEffect(cargar, [cargar]);

  useEffect(() => {
    leer('/api/academia/retos/weekly').then((d) => setReto(d.challenge || null)).catch(() => {});
  }, []);

  const categorias = [...new Set(courses.map((c) => c.category).filter(Boolean))];
  const visibles = selectedCat === 'Todas' ? courses : courses.filter((c) => c.category === selectedCat);
  const unico = visibles.length === 1 ? visibles[0] : null;

  return (
    <div className="min-h-screen bg-white">
      <FstHeader />
      <main>
        <Pg>
          <Heroe
            imagen={{
              src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp',
              srcSet: '/img/fotos/contigo-madre-e-hija-con-tableta-800.webp 800w, /img/fotos/contigo-madre-e-hija-con-tableta.webp 1440w',
              ancho: 1440, alto: 811, encuadre: '72% 20%',
              alt: 'Una mujer y su hija miran una clase en una tableta, con un cuaderno sobre la mesa',
            }}
            ficha={courses.length > 0 ? { icono: GraduationCap, linea: 'Con cuenta gratis', destacado: courses.length === 1 ? '1 curso abierto' : `${courses.length} cursos abiertos` } : undefined}
            migas={[{ to: '/', label: 'Inicio' }, { to: '/feliz-sin-tiroides', label: 'Feliz Sin Tiroides' }, { label: 'Academia' }]}
            icono={GraduationCap}
            etiqueta="Academia Feliz Sin Tiroides"
            titulo={<>Aprende a cuidar tu tiroides <em>con una ruta clara</em></>}
            lead="Clases en video, gratis y a tu ritmo, seleccionadas por Karla Hernández, química farmacéutica."
            acciones={(
              <>
                <Boton href="#cursos">Ver los cursos</Boton>
                {user
                  ? <Boton to="/academia/perfil" tono="s">Mi perfil</Boton>
                  : <Boton href={CANAL} externo tono="s">Canal de YouTube</Boton>}
              </>
            )}
          />

          <section id="cursos" className="s2">
            <div className="wrap">
              <Cabeza titulo="Cursos gratis">Entras con tu cuenta y tu avance queda guardado.</Cabeza>
              {categorias.length > 1 && (
                <div className="pr-fil pr-arriba" role="group" aria-label="Filtrar por tema">
                  {['Todas', ...categorias].map((cat) => (
                    <button key={cat} type="button" aria-pressed={selectedCat === cat} onClick={() => setSelectedCat(cat)}>{cat}</button>
                  ))}
                </div>
              )}
              <EstadoLista cargando={estado === 'cargando'} error={estado === 'error'} onReintentar={cargar} que="los cursos" />
              {estado === 'listo' && visibles.length === 0 && (
                <SinResultados
                  texto={courses.length ? 'No encontramos cursos de este tema.' : 'Todavía no hay cursos publicados.'}
                  onLimpiar={courses.length ? () => setSelectedCat('Todas') : undefined}
                />
              )}
              {unico && (
                <Link to={`/academia/curso/${unico.slug}`} className="pr-uno">
                  <Portada curso={unico} />
                  <div>
                    <small>{unico.category}</small>
                    <h3>{unico.title}</h3>
                    <p>{unico.description}</p>
                    <Datos curso={unico} />
                    <span className="bt p">Entrar al curso<i><Icono de={Play} /></i></span>
                  </div>
                </Link>
              )}
              {visibles.length > 1 && (
                <ul className="pr-gr pr-arriba">
                  {visibles.map((c) => (
                    <li key={c.id}>
                      <Link to={`/academia/curso/${c.slug}`}>
                        <Portada curso={c} />
                        <small>{c.category}</small>
                        <h3>{c.title}</h3>
                        <p>{c.description}</p>
                        <Datos curso={c} />
                        <span className="ul">Entrar al curso</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          {reto && (
            <section className="s2 pl">
              <div className="wrap pr-reto">
                {reto.cover_image && <img src={reto.cover_image} alt="" width="800" height="500" loading="lazy" decoding="async" />}
                <div>
                  <Cabeza titulo={`Reto de la semana: ${reto.title}`}>{reto.description || reto.tagline}</Cabeza>
                  <ul className="pf">
                    {['7 días', reto.average_duration, dayLevelLabel(reto.level), reto.equipment || 'Sin equipo'].filter(Boolean).map((t) => (
                      <li key={t}><Icono de={HeartPulse} />{t}</li>
                    ))}
                  </ul>
                  <div className="act">
                    <Boton to={`/academia/retos/${reto.slug}`}>Ver el reto</Boton>
                    <Boton to="/academia/retos" tono="s">Todos los retos</Boton>
                  </div>
                </div>
              </div>
            </section>
          )}

          <AvisoSalud titulo="Descargo educativo">
            los cursos de la Academia Feliz Sin Tiroides tienen fines educativos e informativos. No sustituyen la consulta, diagnóstico ni tratamiento médico. El contenido está curado por Karla Hernández, Química Farmacéutica, y puede incluir enlaces a plataformas externas.
          </AvisoSalud>
        </Pg>
      </main>
      <FstFooter />
      <AcademiaLoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
}
