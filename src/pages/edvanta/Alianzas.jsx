/**
 * ============================================================
 *  Alianzas.jsx — /alianzas (diseño de diciembre de 2026)
 *
 *  Para facultades, semilleros, oficinas de egresados, colegios
 *  profesionales y fundaciones de pacientes: qué ofrece Edvanta hoy y
 *  cómo empezar una alianza. Es la página a la que apuntan las
 *  propuestas que se envían a universidades y gremios.
 *
 *  No menciona alianzas firmadas: no hay ninguna documentada. Los textos
 *  viven en data/edvanta/paginasInstitucionales.js (el HTML para
 *  buscadores dice lo mismo).
 * ============================================================
 */

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen, BriefcaseBusiness, Check, GraduationCap, Handshake, Newspaper, NotebookText, Users,
} from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import {
  Boton, Flecha, HeroeFoto, Tarjetas, Titulo,
} from '../../components/edvanta/instituciones';
import { EDVANTA_EMAIL, EDVANTA_WHATSAPP_URL, waLink } from '../../config/links';
import { updatePageSeo } from '../../utils/seo';
import { ALIANZAS } from '../../data/edvanta/paginasInstitucionales';

const PROPONER = `mailto:${EDVANTA_EMAIL}?subject=${encodeURIComponent('Alianza con Edvanta')}`;
const ICONOS_DISPONIBLE = [GraduationCap, BookOpen, Newspaper, NotebookText, BriefcaseBusiness];

export default function Alianzas() {
  useEffect(() => updatePageSeo({
    title: ALIANZAS.seoTitle,
    description: ALIANZAS.seoDescription,
    canonical: 'https://edvanta.co/alianzas',
  }), []);

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          <HeroeFoto
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Sobre Edvanta', to: '/sobre-edvanta' }, { label: 'Alianzas' }]}
            angosto
            foto="alianza-academica"
            alt="Un directivo y una profesional de la salud conversan en el claustro de una universidad"
            icono={Handshake}
            etiqueta="Alianzas"
            titulo={<>Alianzas académicas <em>y gremiales</em></>}
            lead={ALIANZAS.lead}
            acciones={(
              <>
                <Boton href={PROPONER}>Proponer una alianza</Boton>
                <Boton href="#formas" tono="s">Ver qué ofrecemos</Boton>
              </>
            )}
            puntos={[
              { icono: GraduationCap, texto: 'Facultades' },
              { icono: Users, texto: 'Gremios' },
              { icono: BookOpen, texto: 'Cursos gratuitos' },
            ]}
          />

          <section className="s2 ed te" id="formas">
            <div className="wrap">
              <div className="edh">
                <div className="s2h">
                  <h2>Lo que podemos construir juntos</h2>
                  <Boton href={PROPONER}>Proponer una alianza</Boton>
                </div>
              </div>
              <ul>
                {ALIANZAS.formas.map((f) => {
                  const Fila = f.to ? Link : 'div';
                  return (
                    <li key={f.t}>
                      <Fila {...(f.to ? { to: f.to } : {})}>
                        <h3>{f.t}</h3>
                        <p>{f.d}</p>
                        {f.to && <Flecha />}
                      </Fila>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        </div>

        <section className="in-sec" id="disponible">
          <div className="in-wrap">
            <Titulo>Lo que su comunidad puede usar desde ya</Titulo>
            <Tarjetas items={ALIANZAS.disponible.map((r, i) => ({ ...r, icono: ICONOS_DISPONIBLE[i], cta: 'Abrir' }))} />
          </div>
        </section>

        <section className="in-sec in-sec--lila">
          <div className="in-wrap in-dcol">
            <Titulo>Organizaciones que forman o acompañan</Titulo>
            <div>
              <ul className="in-lista" style={{ marginTop: 0 }}>
                {ALIANZAS.paraQuien.map((p) => <li key={p}><Check aria-hidden="true" />{p}</li>)}
              </ul>
              <p className="in-nota">{ALIANZAS.condiciones}</p>
            </div>
          </div>
        </section>

        <div className="pg">
          <section className="s2 te in-cie">
            <div className="wrap">
              <div className="s2h">
                <h2>Escríbenos</h2>
                <p>{ALIANZAS.comoEmpezar}</p>
              </div>
              <div className="act">
                <Boton href={PROPONER}>{EDVANTA_EMAIL}</Boton>
                <Boton href={waLink('Hola, equipo Edvanta. Quiero conversar sobre una alianza para mi institución.') || EDVANTA_WHATSAPP_URL} externo tono="s">WhatsApp</Boton>
                <Boton to="/prensa" tono="s">Prensa y citas</Boton>
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
