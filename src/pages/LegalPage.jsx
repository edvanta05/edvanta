/**
 * Documentos legales de la plataforma (privacidad, términos, reembolsos…).
 * Son de Edvanta, que opera también Feliz Sin Tiroides y AtenFarmaClinic,
 * así que van con el encabezado y el diseño de Edvanta.
 */
import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { HeroeTexto, MenuDocumentos } from '../components/edvanta/piezasCatalogo';
import { FOOTER_LEGAL } from '../config/navEdvanta';
import { legalDocs } from '../data/legal';
import { updatePageSeo } from '../utils/seo';

export default function LegalPage({ doc }) {
  const data = legalDocs[doc];

  useEffect(() => {
    if (!data) return;
    updatePageSeo({
      title: `${data.title} | Edvanta`,
      description: data.sections[0]?.p?.substring(0, 155) || data.title,
      canonical: `https://edvanta.co/${doc}`,
    });
  }, [data, doc]);

  if (!data) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          <HeroeTexto
            titulo={data.title}
            lead={data.updated}
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Información legal' }]}
          />
        </div>
        <div className="in-sec">
          <div className="in-wrap cat-doc">
            <div className="cat-prosa">
              {data.sections.map((s) => (
                <section key={s.h}>
                  <h2>{s.h}</h2>
                  <p>{s.p}</p>
                </section>
              ))}
              {doc === 'privacidad' && (
                <p>
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new CustomEvent('edvanta:preferencias-analitica'))}
                    className="min-h-11 rounded-full border border-[#c5c0dc] px-4 text-sm font-semibold text-[#152d60] hover:bg-[#f5f4fb]"
                  >
                    Cambiar mis preferencias de analítica
                  </button>
                </p>
              )}
            </div>
            <aside><MenuDocumentos titulo="Otros documentos" items={FOOTER_LEGAL} actual={`/${doc}`} /></aside>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
