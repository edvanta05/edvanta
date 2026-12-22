/**
 * /medicamentos — Fichas de medicamentos para pacientes, de la A a la Z
 * (diseño de diciembre de 2026). Buscar mira en todas las letras.
 */

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pill, ShieldCheck } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { HeroeFoto } from '../components/edvanta/instituciones';
import { Aviso, FichasPorLetra, Vacio } from '../components/estudio/piezas';
import { FICHAS, META_FICHAS } from '../data/medicamentos/fichas.js';
import { simplificar } from '../lib/vademecum/buscar.js';
import { updatePageSeo } from '../utils/seo';

const LISTA = FICHAS.map((f) => ({ slug: f.slug, ruta: `/medicamentos/${f.slug}`, nombre: f.nombre, clase: f.clase, texto: f.para }));

export default function MedicamentosIndex() {
  const [q, setQ] = useState('');
  useEffect(() => updatePageSeo({
    title: META_FICHAS.titulo,
    description: META_FICHAS.descripcion,
    canonical: 'https://edvanta.co/medicamentos',
    jsonLdId: 'medicamentos',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: META_FICHAS.h1,
      description: META_FICHAS.descripcion,
      url: 'https://edvanta.co/medicamentos',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: FICHAS.map((f, i) => ({ '@type': 'ListItem', position: i + 1, name: f.nombre, url: `https://edvanta.co/medicamentos/${f.slug}` })),
      },
    },
  }), []);

  const encontradas = useMemo(() => {
    const t = simplificar(q);
    return t ? new Set(FICHAS.filter((f) => simplificar(`${f.nombre} ${f.clase} ${f.para}`).includes(t)).map((f) => f.slug)) : null;
  }, [q]);
  const nada = encontradas?.size === 0;

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg practi">
          <HeroeFoto
            fondo="m"
            carpeta="/img/recursos"
            foto="medicamentos"
            alt="Químico farmacéutico revisa la caja de un medicamento"
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Medicamentos' }]}
            icono={Pill}
            etiqueta={`${FICHAS.length} fichas`}
            titulo={<>Fichas de medicamentos, <em>explicadas con claridad</em></>}
            talla="md"
            lead="Para qué sirve cada medicamento, cuidados importantes, efectos secundarios y cuándo consultar. Información educativa, sin dosis personalizadas."
            buscador={{ etiqueta: 'Buscar un medicamento', valor: q, onCambio: setQ, sugerencias: ['Dolor', 'Aspirina', 'Artritis'] }}
            ficha={{ icono: ShieldCheck, linea: 'Información educativa', destacado: 'Sin dosis personalizadas' }}
          />

          <section className="s2 dr3" id="lista">
            <div className="wrap">
              <div className="s2h"><h2>Consulta una ficha</h2></div>
              {nada && <Vacio titulo="No encontramos ese medicamento" onVerTodo={() => setQ('')}>Prueba con el nombre genérico o con la molestia que trata.</Vacio>}
              <div hidden={nada}>
                <FichasPorLetra fichas={LISTA} encontradas={encontradas} onLetra={() => setQ('')} />
              </div>
              <Aviso>
                Información educativa. No es consejo médico ni una ficha técnica. La prescripción, la dosis y el seguimiento corresponden a un profesional de la salud.{' '}
                <Link to="/descargo-medico">Aviso sanitario</Link>
              </Aviso>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
