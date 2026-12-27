/**
 * /programa-de-afiliados — Qué es, cómo funciona y con qué condiciones.
 * El botón lleva al panel (/aula/afiliados): si no hay sesión, pasa por el
 * acceso de Edvanta y vuelve. Los textos viven en
 * data/edvanta/programaAfiliados.js (el HTML para buscadores dice lo mismo).
 */
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BadgePercent, Link2, MousePointerClick } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { Boton, HeroeFoto, Titulo } from '../../components/edvanta/instituciones';
import { PORCENTAJE, PROGRAMA_AFILIADOS as P, RUTA_PANEL, RUTA_PROGRAMA } from '../../data/edvanta/programaAfiliados';
import { updatePageSeo } from '../../utils/seo';

export default function ProgramaAfiliados() {
  useEffect(() => updatePageSeo({ title: P.seoTitle, description: P.seoDescription, canonical: `https://edvanta.co${RUTA_PROGRAMA}` }), []);
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          <HeroeFoto
            migas={[{ label: 'Inicio', to: '/' }, { label: P.titulo }]}
            angosto
            foto="atencion-por-whatsapp"
            alt="Una persona escribe un mensaje en su celular"
            titulo={<>Gana el {PORCENTAJE} % <em>recomendando Edvanta</em></>}
            lead={P.lead}
            acciones={(
              <>
                <Boton to={RUTA_PANEL}>Inscribirme como afiliado</Boton>
                <Boton href="#condiciones" tono="s">Ver condiciones</Boton>
              </>
            )}
            puntos={[
              { icono: BadgePercent, texto: `${PORCENTAJE} % por venta` },
              { icono: Link2, texto: 'Enlaces propios' },
              { icono: MousePointerClick, texto: 'Clics en tu panel' },
            ]}
          />
          <section className="s2 ed te" id="como-funciona">
            <div className="wrap">
              <div className="edh"><div className="s2h"><h2>Cómo funciona</h2><Boton to={RUTA_PANEL}>Entrar a mi panel</Boton></div></div>
              <ul>{P.pasos.map((p) => <li key={p.t}><div><h3>{p.t}</h3><p>{p.d}</p></div></li>)}</ul>
            </div>
          </section>
        </div>
        <section className="in-sec" id="condiciones">
          <div className="in-wrap">
            <Titulo>Condiciones del programa</Titulo>
            <dl className="grid gap-x-14 gap-y-8 md:grid-cols-2">
              {P.condiciones.map((c) => (
                <div key={c.t}><dt className="text-lg font-bold">{c.t}</dt><dd className="mt-1.5 leading-relaxed text-[#1a1a1a]">{c.d}</dd></div>
              ))}
            </dl>
            <p className="in-nota">{P.datos} Más en el <Link to="/tratamiento-de-datos" className="font-semibold underline">tratamiento de datos</Link>.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
