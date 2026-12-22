/**
 * ============================================================
 *  SobreEdvanta.jsx — /sobre-edvanta
 *
 *  Qué es Edvanta, cómo se organiza, quién está detrás y con qué
 *  criterio trabaja. Los principios son compromisos que el sitio
 *  cumple y se pueden comprobar en él, no adjetivos.
 *
 *  Nada de «la plataforma más grande», cifras de alumnos, sellos de
 *  acreditación ni alianzas: no hay ninguno documentado.
 * ============================================================
 */

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, GraduationCap, HeartHandshake, Landmark } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import {
  Boton, HeroeFoto, Tarjetas, Titulo,
} from '../../components/edvanta/instituciones';
import { ICONOS_ESCUELA } from '../../components/edvanta/oferta';
import { ESCUELAS } from '../../data/edvanta/escuelas';
import { AUTORA } from '../../data/edvanta/productos';
import { LINKEDIN_URL } from '../../config/links';
import { updatePageSeo } from '../../utils/seo';
// Los textos viven en datos: el HTML para buscadores (prerender) dice lo mismo.
import { SOBRE_EDVANTA } from '../../data/edvanta/paginasInstitucionales';

const FOTOS_PUERTA = {
  '/contigo': { src: '/img/publicos/pacientes.webp', alt: 'Química farmacéutica explica la tiroides a pacientes y familiares con una tableta' },
  '/instituciones': { src: '/img/publicos/instituciones.webp', alt: 'Presentación de resultados de formación ante el equipo directivo de una institución' },
};

export default function SobreEdvanta() {
  useEffect(() => updatePageSeo({
    title: 'Sobre Edvanta | Educación farmacéutica',
    description: 'Edvanta es una empresa de educación farmacéutica: cinco escuelas, Edvanta Contigo para pacientes y servicios para instituciones.',
    canonical: 'https://edvanta.co/sobre-edvanta',
  }), []);

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          <HeroeFoto
            fondo="m"
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Sobre Edvanta' }]}
            foto="equipo-edvanta-salud"
            alt="Cuatro profesionales de la salud y la industria en el pasillo de un edificio de vidrio"
            icono={Landmark}
            etiqueta="Sobre Edvanta"
            titulo={<>Una empresa de <em>educación farmacéutica</em></>}
            lead={SOBRE_EDVANTA.lead}
            acciones={(
              <>
                <Boton to="/escuelas">Ver las escuelas</Boton>
                <Boton to="/contacto" tono="s">Contactar a Edvanta</Boton>
              </>
            )}
            puntos={[
              { icono: GraduationCap, texto: 'Cinco escuelas' },
              { icono: HeartHandshake, texto: 'Edvanta Contigo' },
              { icono: Building2, texto: 'Instituciones' },
            ]}
          />

          <section className="s2 mn" id="asi-trabajamos">
            <div className="wrap">
              <div className="s2h">
                <h2>Así trabajamos</h2>
                <p>Compromisos que se pueden comprobar en el propio sitio.</p>
              </div>
              <ul>
                {SOBRE_EDVANTA.principios.map((p) => <li key={p.t}><h3>{p.t}</h3><p>{p.d}</p></li>)}
              </ul>
            </div>
          </section>
        </div>

        <section className="in-sec">
          <div className="in-wrap">
            <Titulo>Cinco escuelas y dos puertas</Titulo>
            <Tarjetas
              items={ESCUELAS.map((e) => ({ to: `/escuelas/${e.slug}`, titulo: e.nombre, desc: e.resumen, icono: ICONOS_ESCUELA[e.icono], cta: 'Ver la escuela' }))}
            />
            <ul className="in-tar in-tar--foto" style={{ marginTop: 20 }}>
              {SOBRE_EDVANTA.puertas.map((p) => (
                <li key={p.to}>
                  <Link to={p.to}>
                    <img {...FOTOS_PUERTA[p.to]} width="1000" height="667" loading="lazy" decoding="async" />
                    <div className="in-cu">
                      <h3>{p.titulo}</h3>
                      <p>{p.desc}</p>
                      <span className="in-ver">{p.cta}<ArrowRight aria-hidden="true" /></span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="in-sec in-sec--lila">
          <div className="in-wrap in-dcol in-dcol--autora in-dcol--centro">
            <img className="in-foto" src="/img/karla-real.jpg" alt={AUTORA.nombre} width="800" height="1000" loading="lazy" decoding="async" />
            <div>
              <div className="in-tit in-tit--sin">
                <h2>{AUTORA.nombre}</h2>
                <p>{`${AUTORA.profesion}. ${AUTORA.ciudad}.`}</p>
                <p>{SOBRE_EDVANTA.autoraTexto}</p>
              </div>
              <div className="pg in-pg">
                <div className="act">
                  <Boton to="/autores/karla-hernandez">Ver perfil y criterios de revisión</Boton>
                  <Boton to="/curso-de-operacion-segura-del-servicio-farmaceutico" tono="s">Ver el curso en vivo</Boton>
                  {LINKEDIN_URL && <Boton href={LINKEDIN_URL} externo tono="s">LinkedIn</Boton>}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
