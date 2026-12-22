/**
 * ============================================================
 *  /herramientas — Centro de herramientas
 *
 *  Una fila por herramienta, cada una con su propia página, y debajo
 *  todas las guías y herramientas de carrera, por tema.
 * ============================================================
 */

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BriefcaseBusiness, Building2, ClipboardList, Compass, FileText, Mail, Rocket, ScanSearch, Share2, Wrench,
} from 'lucide-react';
import { Boton, HeroeMarco } from '../components/edvanta/instituciones';
import { Dos, Filas, FOTOS_RECURSOS, Pagina, Pg, Plegables } from '../components/edvanta/biblioteca';
import { updatePageSeo } from '../utils/seo';
import { clasificacionHerramientas } from '../data/careerHub';
import { HERRAMIENTAS } from '../data/edvanta/herramientas';

const ICONOS = {
  file: FileText, scan: ScanSearch, mail: Mail, briefcase: BriefcaseBusiness,
  compass: Compass, linkedin: Share2, clipboard: ClipboardList, rocket: Rocket, building: Building2,
};

export default function HerramientasPage() {
  useEffect(() => updatePageSeo({
    title: 'Herramientas profesionales farmacéuticas | Edvanta',
    description: 'Guías, plantillas y herramientas clasificadas por tema: carrera, empleo, marca personal, emprendimiento y talento. Cada una con su propia página.',
    canonical: 'https://edvanta.co/herramientas',
    jsonLdId: 'herramientas',
    jsonLd: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Herramientas profesionales Edvanta', url: 'https://edvanta.co/herramientas' },
  }), []);

  return (
    <Pagina>
      <Pg>
        <HeroeMarco
          carpeta={FOTOS_RECURSOS}
          foto="hoja-de-vida"
          alt="Un hombre trabaja en su portátil en una oficina"
          ancho={960}
          alto={768}
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Recursos', to: '/recursos' }, { label: 'Herramientas' }]}
          icono={Wrench}
          etiqueta="Herramientas"
          titulo={<>Herramientas para tu <em>carrera farmacéutica</em></>}
          talla="md"
          lead="Prepara tu hoja de vida, escribe a una empresa, busca vacantes o define tu área. Entra y empieza."
          acciones={(
            <>
              <Boton to="/hoja-de-vida">Crear mi hoja de vida</Boton>
              <Boton href="#lista" tono="s">Ver las herramientas</Boton>
            </>
          )}
        />

        <section className="s2 dr7" id="lista">
          <div className="wrap">
            <div className="s2h"><h2>¿Qué quieres resolver?</h2></div>
            <Filas items={HERRAMIENTAS.map((h) => ({ to: `/herramientas/${h.slug}`, titulo: h.nav, desc: h.h1, icono: ICONOS[h.icon] || Wrench }))} />
          </div>
        </section>

        <section className="s2" id="temas">
          <Dos titulo="Herramientas y guías por tema" desc="Todo lo que tenemos para tu carrera, en un solo lugar.">
            <Plegables
              items={clasificacionHerramientas.map((g, i) => ({
                titulo: g.categoria,
                nota: `${g.items.length} ${g.items.length === 1 ? 'opción' : 'opciones'}`,
                abierto: i === 0,
                cuerpo: (
                  <ul className="bp-mat">
                    {g.items.map((it) => (
                      <li key={it.nombre}><h4><Link className="bp-enl" to={it.to}>{it.nombre}</Link></h4><p>{it.descripcion}</p></li>
                    ))}
                  </ul>
                ),
              }))}
            />
          </Dos>
        </section>
      </Pg>
    </Pagina>
  );
}
