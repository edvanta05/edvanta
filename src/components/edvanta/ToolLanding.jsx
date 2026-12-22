/**
 * Página de una herramienta: qué resuelve, cómo se usa y el botón que
 * lleva a la herramienta de verdad (`tool.cta.to`). Los textos salen de
 * data/edvanta/herramientas.js.
 */

import { useEffect, useMemo } from 'react';
import {
  BriefcaseBusiness, Building2, Check, ClipboardList, Compass, FileText, Mail, Rocket, ScanSearch, Share2,
} from 'lucide-react';
import { Boton, HeroeMarco } from './instituciones';
import { FOTOS_RECURSOS, Lista, Pagina, Pg } from './biblioteca';
import { getRelatedByMeta } from '../../lib/edvanta/related';
import { updatePageSeo } from '../../utils/seo';
import { KIND_LABEL } from '../../data/edvanta/herramientas';

const ICONOS = {
  file: FileText, scan: ScanSearch, mail: Mail, briefcase: BriefcaseBusiness,
  compass: Compass, linkedin: Share2, clipboard: ClipboardList, rocket: Rocket, building: Building2,
};

/** La foto del héroe, según de qué trata la herramienta. */
const HOJA = ['hoja-de-vida', 'Un hombre trabaja en su portátil en una oficina'];
const EMPLEO = ['regulacion', 'Una mujer con blazer revisa un expediente en su escritorio'];
const FOTO = {
  file: HOJA,
  scan: HOJA,
  mail: EMPLEO,
  briefcase: EMPLEO,
  compass: ['carreras', 'Una profesional de brazos cruzados frente a un edificio'],
  linkedin: ['area-habilidades', 'Un profesional conversa con dos personas'],
  clipboard: ['area-calidad', 'Un analista con gafas y guantes observa un vial en el laboratorio'],
  rocket: ['investigacion', 'Una joven consulta una tableta en una biblioteca'],
  building: ['vitrina-de-talento', 'Un profesional con bata y corbata sonríe a la cámara'],
};

export default function ToolLanding({ tool }) {
  const [foto, alt] = FOTO[tool.icon] || HOJA;

  useEffect(() => {
    if (tool.seo) {
      updatePageSeo({
        ...tool.seo,
        canonical: `https://edvanta.co/herramientas/${tool.slug}`,
        jsonLdId: `herramienta-${tool.slug}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: tool.h1,
          applicationCategory: 'BusinessApplication',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          url: `https://edvanta.co/herramientas/${tool.slug}`,
        },
      });
    }
  }, [tool]);

  const relacionados = useMemo(() => getRelatedByMeta({ ...tool.relatedMeta, limit: 6 }), [tool]);
  const accion = tool.cta.to.startsWith('#') ? { href: tool.cta.to } : { to: tool.cta.to };

  return (
    <Pagina>
      <Pg>
        <HeroeMarco
          carpeta={FOTOS_RECURSOS}
          foto={foto}
          alt={alt}
          ancho={960}
          alto={768}
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Herramientas', to: '/herramientas' }, { label: tool.nav }]}
          icono={ICONOS[tool.icon] || FileText}
          etiqueta={KIND_LABEL[tool.kind] ? `${tool.nav} · Gratis` : tool.nav}
          titulo={tool.h1}
          talla="sm"
          lead={tool.tagline}
          acciones={(
            <>
              <Boton {...accion}>{tool.cta.label}</Boton>
              <Boton to="/herramientas" tono="s">Ver todas las herramientas</Boton>
            </>
          )}
        />

        <section className="s2">
          <div className="wrap bp-dos bp-dos--par">
            <div>
              <div className="s2h"><h2>Qué puedes hacer</h2></div>
              <ul className="bp-log">
                {tool.canDo.map((x) => <li key={x}><Check className="i" aria-hidden="true" />{x}</li>)}
              </ul>
            </div>
            <div className="bp-quien bp-quien--lila">
              <h3>Para quién es</h3>
              <ul className="bp-pun">{tool.audience.map((a) => <li key={a}>{a}</li>)}</ul>
              <h3>Con qué terminas</h3>
              <p>{tool.outcome}</p>
            </div>
          </div>
        </section>

        <section className="s2 pt">
          <div className="wrap">
            <div className="s2h"><h2>Cómo funciona</h2></div>
            <ol style={{ '--n': tool.steps.length }}>
              {tool.steps.map((s, i) => (
                <li key={s.title}><div><i aria-hidden="true">{i + 1}</i><h3>{s.title}</h3><p>{s.text}</p></div></li>
              ))}
            </ol>
          </div>
        </section>

        {relacionados.length > 0 && (
          <section className="s2 dr3">
            <div className="wrap">
              <div className="s2h"><h2>Sigue con esto</h2></div>
              <Lista
                items={relacionados.map((n) => ({
                  clave: n.id,
                  ...(n.externalUrl ? { href: n.externalUrl, afiliado: true } : { to: n.route || '/' }),
                  titulo: n.title,
                  dato: n.typeLabel,
                  desc: n.description,
                }))}
              />
            </div>
          </section>
        )}
      </Pg>
    </Pagina>
  );
}
