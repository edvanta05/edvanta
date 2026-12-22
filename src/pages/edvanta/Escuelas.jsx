/**
 * ============================================================
 *  Escuelas.jsx — /escuelas
 *
 *  Las cinco escuelas de Edvanta, cada una con lo que hoy tiene
 *  publicado. El número de cursos sale de la base de datos, no de un
 *  texto escrito a mano.
 * ============================================================
 */

import { useEffect, useMemo } from 'react';
import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { Boton, Flecha } from '../../components/edvanta/instituciones';
import { Estado, HeroeFondo, cuantos, useCursos } from '../../components/edvanta/piezasCatalogo';
import { ESCUELAS, cursoEnEscuela, escuelaEnDesarrollo } from '../../data/edvanta/escuelas';
import { updatePageSeo } from '../../utils/seo';

export default function Escuelas() {
  const { cursos } = useCursos();
  const porEscuela = useMemo(
    () => Object.fromEntries(ESCUELAS.map((e) => [e.slug, cursos.filter((c) => cursoEnEscuela(c, e)).length])),
    [cursos],
  );

  useEffect(() => updatePageSeo({
    title: 'Escuelas de Edvanta | Formación farmacéutica y habilidades',
    description: 'Cinco escuelas: Salud y Farmacia Clínica, Calidad y Producción, Asuntos Regulatorios, Habilidades Blandas, y Marketing y Comunicación.',
    canonical: 'https://edvanta.co/escuelas',
  }), []);

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main className="pg">
        <HeroeFondo
          base="/img/fotos/equipo-carrera-farmaceutica"
          ancho={1920}
          alto={768}
          alt="Tres profesionales de la salud, dos con uniforme y bata y uno de traje"
          icono={GraduationCap}
          etiqueta="Escuelas de Edvanta"
          titulo={<>Cinco escuelas, <em>una sola Edvanta</em></>}
          lead="Cada escuela reúne los cursos, guías y servicios de un campo del trabajo farmacéutico. Elige la tuya."
          acciones={(
            <>
              <Boton href="#escuelas">Ver las escuelas</Boton>
              <Boton to="/cursos" tono="s">Ir al catálogo de cursos</Boton>
            </>
          )}
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Escuelas' }]}
        />

        <section className="s2" id="escuelas">
          <div className="wrap">
            <div className="s2h"><h2>Elige tu escuela</h2></div>
            <ul className="cat-esc">
              {ESCUELAS.map((e) => {
                const n = porEscuela[e.slug];
                const areas = e.recorridos.flatMap((r) => r.areas);
                return (
                  <li key={e.slug}>
                    <Link to={`/escuelas/${e.slug}`}>
                      <img src={e.imagen} alt="" width="1200" height="800" loading="lazy" decoding="async" />
                      <div>
                        {escuelaEnDesarrollo(e)
                          ? <Estado de="en_desarrollo" />
                          : <small>{n > 0 ? cuantos(n, 'curso virtual', 'cursos virtuales') : `${areas.filter((a) => a.estado === 'disponible').length} de ${areas.length} áreas disponibles`}</small>}
                        <h3>{e.nombre}</h3>
                        <p>{e.resumen}</p>
                      </div>
                      <Flecha />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
