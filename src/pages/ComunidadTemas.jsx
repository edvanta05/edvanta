/**
 * ============================================================
 *  /comunidad/temas — Las guías de la comunidad, por área
 * ============================================================
 */

import { useEffect, useMemo, useState } from 'react';
import { BookOpenText, Layers, MessagesSquare } from 'lucide-react';
import { Boton } from '../components/edvanta/instituciones';
import { Chips, Dos, Encabezado, Filas, HeroeSimple, Pagina, Pg, Vacio } from '../components/edvanta/carrera';
import { CierreDePublico, filaDeTema } from '../components/edvanta/comunidadWebinars';
import { CLUSTERS, TEMAS, rutaCluster } from '../data/edvanta/comunidadWebinars';
import { ARTICULOS_COMUNIDAD_WEBINARS } from '../data/articulosComunidadWebinars';
import { TITULO_ARTICULOS_COMUNIDAD_QF } from '../lib/articulosRelacionados';
import { updatePageSeo } from '../utils/seo';

const SITIO = 'https://edvanta.co';
const AREAS = [{ id: 'todos', label: 'Todas' }, ...CLUSTERS.map((c) => ({ id: c.slug, label: c.corto }))];
const DESTINATARIOS = [
  { id: 'todos', label: 'Todos' },
  { id: 'profesional', label: 'Profesionales' },
  { id: 'institucion', label: 'Instituciones' },
  { id: 'paciente', label: 'Pacientes' },
];

export default function ComunidadTemas() {
  const [area, setArea] = useState('todos');
  const [publico, setPublico] = useState('todos');

  useEffect(() => updatePageSeo({
    title: 'Temas de la comunidad farmacéutica | Edvanta',
    description: 'Guías de farmacia clínica, calidad, regulatorio, carrera y comunicación para químicos farmacéuticos, instituciones y pacientes. Método, errores y preguntas frecuentes.',
    canonical: `${SITIO}/comunidad/temas`,
    image: `${SITIO}/img/og-edvanta.png`,
    jsonLdId: 'comunidad-temas',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Temas de la comunidad farmacéutica',
      url: `${SITIO}/comunidad/temas`,
      inLanguage: 'es-CO',
      isPartOf: { '@type': 'WebSite', name: 'Edvanta', url: SITIO },
    },
  }), []);

  const visible = (t) => (area === 'todos' || t.cluster === area) && (publico === 'todos' || t.publico === publico);
  const cuenta = useMemo(() => TEMAS.filter(visible).length, [area, publico]);

  return (
    <Pagina>
      <Pg>
        <HeroeSimple
          migas={[{ label: 'Inicio', to: '/' }, { label: 'Comunidad', to: '/comunidad' }, { label: 'Temas' }]}
          src="/img/comunidad/encuentro-comunidad-farmaceutica.webp"
          ancho={1440}
          alto={810}
          alt="Siete profesionales farmacéuticos conversan alrededor de una mesa con libros, cuadernos y una tableta"
          icono={MessagesSquare}
          etiqueta="Guías de la comunidad"
          talla="sm"
          titulo={<Dos a="Temas de la" b="comunidad farmacéutica" />}
          lead="Guías para resolver una tarea concreta del trabajo farmacéutico. Elige por área o por público."
          acciones={(
            <>
              <Boton href="#guias">Ver las guías</Boton>
              <Boton tono="s" to="/comunidad">Ir a la comunidad</Boton>
            </>
          )}
          puntos={[
            { icono: BookOpenText, texto: `${TEMAS.length} guías` },
            { icono: Layers, texto: `${CLUSTERS.length} áreas` },
          ]}
        />

        <section id="guias" className="s2 ca-corta">
          <div className="wrap">
            <div className="ca-fila"><b>Área</b><Chips etiqueta="Filtrar por área" opciones={AREAS} valor={area} onCambio={setArea} /></div>
            <div className="ca-fila"><b>Público</b><Chips etiqueta="Filtrar por público" opciones={DESTINATARIOS} valor={publico} onCambio={setPublico} /></div>
            <p className="ca-cuenta" role="status">{cuenta} de {TEMAS.length} guías</p>

            {CLUSTERS.map((c) => {
              const temas = TEMAS.filter((t) => t.cluster === c.slug);
              return (
                <section key={c.slug} className="ca-sub" aria-labelledby={`cluster-${c.slug}`} hidden={!temas.some(visible)}>
                  <Encabezado id={`cluster-${c.slug}`} titulo={c.nombre} desc={c.descripcion}>
                    <Boton tono="s" to={rutaCluster(c)}>Ver el área</Boton>
                  </Encabezado>
                  <Filas items={temas.map((t) => ({ ...filaDeTema(t), oculto: !visible(t) }))} />
                </section>
              );
            })}

            {cuenta === 0 && (
              <Vacio accion="Ver todas las guías" onAccion={() => { setArea('todos'); setPublico('todos'); }}>
                No hay guías con esa combinación.
              </Vacio>
            )}
          </div>
        </section>

        <section className="s2 ca-corta pl">
          <div className="wrap">
            <Encabezado titulo={TITULO_ARTICULOS_COMUNIDAD_QF} />
            <Filas items={ARTICULOS_COMUNIDAD_WEBINARS.map((a) => ({ id: a.slug, to: `/articulos/${a.slug}`, titulo: a.title, meta: `${a.category} · ${a.readingTime} de lectura` }))} />
          </div>
        </section>

        <CierreDePublico publico="profesional" origen="comunidad_temas" />
      </Pg>
    </Pagina>
  );
}
