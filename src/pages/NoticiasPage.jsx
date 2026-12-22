/**
 * ============================================================
 *  NoticiasPage.jsx — /noticias
 *
 *  Las noticias del sector con su fuente oficial, filtradas por la
 *  entidad que las publicó, y las fuentes para seguirlas de primera
 *  mano. Los conteos salen de los datos.
 * ============================================================
 */

import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, FileCheck2, Newspaper } from 'lucide-react';
import { Boton, HeroeFoto } from '../components/edvanta/instituciones';
import {
  BotonMas, coincide, Filas, FOTOS_RECURSOS, Lista, Pagina, Pestanas, Pg, SinResultados,
} from '../components/edvanta/biblioteca';
import { waLink } from '../config/links';
import { updatePageSeo } from '../utils/seo';
import { META_NOTICIAS } from '../lib/seo/titulos';
import { fuentesNoticias } from '../data/careerHub';
// Las noticias del paquete con la versión reescrita donde la hay.
import { NOTICIAS as NOTICIAS_FARMACEUTICAS } from '../data/noticiasReescritas';

const POR_PAGINA = 16;
const ENTIDADES = [...NOTICIAS_FARMACEUTICAS.reduce((m, n) => m.set(n.sourceEntity, (m.get(n.sourceEntity) || 0) + 1), new Map())];

const fechaNoticia = (fecha) => new Intl.DateTimeFormat('es-CO', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(new Date(`${fecha}T12:00:00Z`));

export default function NoticiasPage() {
  const [q, setQ] = useState('');
  const [entidad, setEntidad] = useState('todas');
  const [visibles, setVisibles] = useState(POR_PAGINA);

  useEffect(() => updatePageSeo({
    title: META_NOTICIAS.titulo,
    description: META_NOTICIAS.descripcion,
    canonical: 'https://edvanta.co/noticias',
    jsonLdId: 'noticias',
    jsonLd: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Noticias del sector farmacéutico', url: 'https://edvanta.co/noticias' },
  }), []);

  useEffect(() => { setVisibles(POR_PAGINA); }, [q, entidad]);

  const encontradas = useMemo(
    () => NOTICIAS_FARMACEUTICAS.filter((n) => coincide(`${n.title} ${n.description} ${n.newsTopic} ${n.sourceEntity}`, q)),
    [q],
  );
  const lista = encontradas.filter((n) => entidad === 'todas' || n.sourceEntity === entidad);

  return (
    <Pagina>
      <Pg>
        <div className="bp-corto">
          <HeroeFoto
            carpeta={FOTOS_RECURSOS}
            foto="articulos"
            alt="Una profesional de la salud lee una revista junto a la ventana"
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Recursos', to: '/recursos' }, { label: 'Noticias' }]}
            icono={Newspaper}
            etiqueta="Noticias del sector"
            titulo={<>Mantente al día con el <em>sector farmacéutico</em></>}
            talla="md"
            lead="Alertas, aprobaciones y cambios de norma, explicados y con enlace a la fuente oficial."
            buscador={{ etiqueta: 'Busca una noticia', ejemplo: 'Busca por tema', valor: q, onCambio: setQ, nombre: 'q' }}
          />
        </div>

        <section className="s2 dr3" id="lista">
          <div className="wrap">
            <div className="s2h">
              <h2>{NOTICIAS_FARMACEUTICAS.length} noticias con su fuente</h2>
            </div>
            <Pestanas
              etiqueta="Entidad que publicó la noticia"
              activa={entidad}
              onCambio={setEntidad}
              items={[
                { id: 'todas', label: 'Todas', total: encontradas.length },
                ...ENTIDADES.map(([id]) => ({ id, label: id, total: encontradas.filter((n) => n.sourceEntity === id).length })),
              ]}
            />
            {lista.length === 0 && (
              <SinResultados
                titulo="No encontramos noticias con esa búsqueda"
                texto="Prueba con otra palabra o mira todas las entidades."
                cta="Ver todas las noticias"
                onClick={() => { setQ(''); setEntidad('todas'); }}
              />
            )}
            <Lista
              visibles={visibles}
              items={lista.map((n) => ({
                clave: n.slug,
                to: `/articulos/${n.slug}`,
                titulo: n.title,
                dato: `${n.sourceEntity} · ${n.newsTopic} · ${fechaNoticia(n.date)}`,
                desc: n.description,
                pie: (
                  <a className="bp-fuente" href={n.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`Fuente oficial de ${n.sourceEntity}: ${n.title}`}>
                    Fuente oficial<ExternalLink className="i" aria-hidden="true" />
                  </a>
                ),
              }))}
            />
            {lista.length > visibles && (
              <BotonMas onClick={() => setVisibles((v) => v + POR_PAGINA)} faltan={lista.length - visibles}>Mostrar más noticias</BotonMas>
            )}
          </div>
        </section>

        <section className="s2 dr7" id="fuentes">
          <div className="wrap">
            <div className="s2h">
              <h2>Fuentes para seguir de cerca</h2>
              <p>Normativa, convocatorias y agenda, en los sitios oficiales.</p>
            </div>
            <Filas items={fuentesNoticias.map((f) => ({ href: f.url, titulo: f.fuente, desc: f.resumen, icono: FileCheck2 }))} />
            <div className="bp-franja">
              <div>
                <h3>¿Quieres el resumen mensual?</h3>
                <p>Escríbenos por WhatsApp y te enviamos el resumen mensual del sector.</p>
              </div>
              <Boton externo href={waLink('Hola, quiero recibir el resumen mensual de noticias del sector farmacéutico')}>Pedir el resumen</Boton>
            </div>
          </div>
        </section>
      </Pg>
    </Pagina>
  );
}
