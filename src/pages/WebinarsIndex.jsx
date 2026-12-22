/**
 * ============================================================
 *  /webinars — Ciclo de webinars
 *
 *  Héroe y agenda. Mientras una sesión no tenga fecha, dice «Fecha
 *  por confirmar»; si la fecha ya pasó, deja de estar en la agenda de
 *  próximos temas (la ficha de la sesión sigue en su dirección).
 * ============================================================
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, UserCheck, Video } from 'lucide-react';
import { Boton, Flecha, HeroeFoto } from '../components/edvanta/instituciones';
import { Chips, Dos, Pagina, Pg } from '../components/edvanta/carrera';
import { WEBINARS, CLUSTERS, clusterPorSlug, rutaWebinar } from '../data/edvanta/comunidadWebinars';
import { fechaDeSesion, partirTitulo } from '../lib/agendaWebinars';
import { updatePageSeo } from '../utils/seo';

const SITIO = 'https://edvanta.co';
const AVISO = '/unete/profesionales?area=webinars';
const A_LA_VISTA = 4;

const AREAS = CLUSTERS.filter((c) => WEBINARS.some((w) => w.cluster === c.slug));

export default function WebinarsIndex() {
  const [area, setArea] = useState('todas');
  const [todos, setTodos] = useState(false);

  useEffect(() => updatePageSeo({
    title: 'Webinars de Edvanta: ciclo y próximas sesiones | Edvanta',
    description: 'Ciclo de webinars de Edvanta: farmacia clínica, calidad, regulatorio, carrera e instituciones. Fechas por confirmar e inscripción previa.',
    canonical: `${SITIO}/webinars`,
    image: `${SITIO}/img/og-edvanta.png`,
    jsonLdId: 'webinars',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'CollectionPage', name: 'Webinars de Edvanta', url: `${SITIO}/webinars`, inLanguage: 'es-CO' },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: SITIO }, { '@type': 'ListItem', position: 2, name: 'Webinars', item: `${SITIO}/webinars` }] },
      ],
    },
  }), []);

  const proximos = WEBINARS.map((w) => ({ ...w, sesion: fechaDeSesion(w.fecha) })).filter((w) => !w.sesion.pasada);
  const abierto = todos || area !== 'todas';
  const visible = (w, i) => (area === 'todas' ? todos || i < A_LA_VISTA : w.cluster === area);

  return (
    <Pagina>
      <Pg>
        <HeroeFoto
          carpeta="/img/recursos"
          foto="webinars"
          alt="Profesional con bata blanca habla ante un micrófono, con un portátil al frente"
          icono={Video}
          etiqueta="Ciclo Edvanta"
          talla="sm"
          titulo={<Dos a="Webinars para químicos farmacéuticos" b="y equipos de salud" />}
          lead="Sesiones en vivo para resolver un problema concreto de farmacia clínica, calidad, regulatorio, carrera o formación de equipos."
          acciones={(
            <>
              <Boton to={AVISO}>Recibir el aviso</Boton>
              <Boton tono="s" to="/comunidad">Unirme a la comunidad</Boton>
            </>
          )}
          puntos={[
            { icono: CalendarClock, texto: 'Fecha por confirmar' },
            { icono: UserCheck, texto: 'Inscripción previa' },
          ]}
        />

        <section id="agenda" className="s2 ag">
          <div className="wrap">
            <div className="s2h">
              <h2>Próximos temas</h2>
              <p>No publicamos fechas hasta que estén confirmadas.</p>
            </div>
            {abierto && (
              <Chips
                etiqueta="Filtrar por área"
                valor={area}
                onCambio={(id) => { setArea(id); setTodos(true); }}
                opciones={[{ id: 'todas', label: 'Todas las áreas' }, ...AREAS.map((c) => ({ id: c.slug, label: c.corto }))]}
              />
            )}
            <ul>
              {proximos.map((w, i) => {
                const [titulo, detalle] = partirTitulo(w.titulo);
                const cluster = clusterPorSlug(w.cluster);
                return (
                  <li key={w.slug} hidden={!visible(w, i)}>
                    <Link to={rutaWebinar(w)}>
                      <small>{cluster.corto}</small>
                      <span><b>{titulo}</b><em>{detalle || `${cluster.nombre}.`}</em></span>
                      <i>{w.sesion.texto}</i>
                      <Flecha />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="act">
              <Boton to={AVISO}>Avisarme cuando haya fecha</Boton>
              {!abierto && proximos.length > A_LA_VISTA && (
                <Boton tono="s" onClick={() => setTodos(true)}>Ver más temas</Boton>
              )}
            </div>
            <p className="ca-pie">
              ¿Quieres una sesión cerrada para tu equipo? <Link className="ca-ul" to="/unete/instituciones">Pídela aquí</Link>.
            </p>
          </div>
        </section>
      </Pg>
    </Pagina>
  );
}
