/**
 * ============================================================
 *  Prensa.jsx — /prensa
 *
 *  Para periodistas, docentes, estudiantes y organizaciones que quieren
 *  citar o enlazar a Edvanta: qué es, qué recursos se pueden citar, cómo
 *  enlazarlos, logos y a quién escribir.
 *
 *  Solo datos comprobables en el propio sitio: nada de cifras de alumnos,
 *  premios ni apariciones en medios. Los textos viven en
 *  data/edvanta/paginasInstitucionales.js (el HTML para buscadores dice
 *  lo mismo).
 * ============================================================
 */

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, FlaskConical, GraduationCap, Newspaper } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { Boton, Flecha, HeroeFoto } from '../../components/edvanta/instituciones';
import { DosTonos, Puntos } from '../../components/edvanta/piezasCatalogo';
import { AUTORA_PERFIL } from '../../data/edvanta/eeat';
import { EDVANTA_EMAIL, EDVANTA_WHATSAPP_URL } from '../../config/links';
import { updatePageSeo } from '../../utils/seo';
import { PRENSA } from '../../data/edvanta/paginasInstitucionales';

const ICONOS = { '/noticias': Newspaper, '/articulos': BookOpen, '/herramientas': FlaskConical, '/cursos': GraduationCap };

export default function Prensa() {
  useEffect(() => updatePageSeo({
    title: PRENSA.seoTitle,
    description: PRENSA.seoDescription,
    canonical: 'https://edvanta.co/prensa',
  }), []);

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main className="pg">
        <HeroeFoto
          angosto
          carpeta="/img/recursos"
          foto="webinars"
          alt="Profesional con bata blanca habla ante un micrófono, con un portátil al frente"
          icono={Newspaper}
          etiqueta="Prensa"
          titulo={<DosTonos texto={PRENSA.titulo} violeta="citas" />}
          talla="md"
          lead={PRENSA.lead}
          acciones={(
            <>
              <Boton href={`mailto:${EDVANTA_EMAIL}`}>Escribir a prensa</Boton>
              <Boton href="#como-citar" tono="s">Cómo citarnos</Boton>
            </>
          )}
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Sobre Edvanta', to: '/sobre-edvanta' }, { label: 'Prensa y citas' }]}
        />

        <section className="s2 dr7 cat-enl">
          <div className="wrap">
            <div className="s2h">
              <h2>Qué es Edvanta</h2>
              <p>{PRENSA.descripcionCorta}</p>
            </div>
            <ul>
              {PRENSA.recursos.map((r) => {
                const Icono = ICONOS[r.to] || BookOpen;
                return (
                  <li key={r.to}>
                    <Link to={r.to}>
                      <span className="ci"><Icono className="i" aria-hidden="true" /></span>
                      <b>{r.titulo}</b>
                      <em>{r.desc}</em>
                      <Flecha />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="s2 cat-citar" id="como-citar">
          <div className="wrap">
            <div className="s2h"><h2>Cómo citarnos</h2></div>
            <ol className="cat-pasos cat-pasos--dos">
              {PRENSA.comoCitar.map((t, i) => <li key={t}><i aria-hidden="true">{i + 1}</i><p>{t}</p></li>)}
            </ol>
            <h3 className="cat-h3">Logos</h3>
            <p className="cat-parrafo">{PRENSA.usoLogo}</p>
            <ul className="cat-logos">
              {PRENSA.logos.map((l) => (
                <li key={l.src}>
                  <div><img src={l.src} alt={l.titulo} loading="lazy" /></div>
                  <span><b>{l.titulo}</b><small>{l.medidas}</small></span>
                  <a href={l.src} download className="bt s" aria-label={`Descargar ${l.titulo}`}>Descargar</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="s2 pl">
          <div className="wrap in-dcol in-dcol--autora in-dcol--centro">
            <img src="/img/karla-real.jpg" alt={`Retrato de ${AUTORA_PERFIL.nombre}`} width="800" height="1000" loading="lazy" decoding="async" className="in-foto in-foto--alta cat-vocera" />
            <div>
              <div className="s2h">
                <h2>{AUTORA_PERFIL.nombre}</h2>
                <p>Vocera y autora. {AUTORA_PERFIL.profesion}, {AUTORA_PERFIL.universidad}. {AUTORA_PERFIL.ciudad}.</p>
              </div>
              <p className="cat-parrafo">{PRENSA.vocera}</p>
              <h3 className="cat-h3">Temas en los que podemos aportar contexto</h3>
              <Puntos items={AUTORA_PERFIL.areas} dos />
              <div className="act"><Boton to="/autores/karla-hernandez" tono="s">Ver perfil y criterios de revisión</Boton></div>
            </div>
          </div>
        </section>

        <section className="s2">
          <div className="wrap">
            <div className="s2h"><h2>Entrevistas, datos y correcciones</h2></div>
            <p className="cat-parrafo">{PRENSA.consultas}</p>
            <div className="act">
              <Boton href={`mailto:${EDVANTA_EMAIL}`}>{EDVANTA_EMAIL}</Boton>
              <Boton href={EDVANTA_WHATSAPP_URL} externo tono="s">WhatsApp</Boton>
              <Boton to="/alianzas" tono="s">Alianzas académicas y gremiales</Boton>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
