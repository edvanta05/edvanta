/**
 * ============================================================
 *  /empleo — Centro de empleo (el mapa del proceso)
 *
 *  Cuatro pasos, cada uno con su herramienta en su propia página, y
 *  abajo el banco de vacantes de la comunidad: consultarlo, publicar
 *  una vacante y las bolsas oficiales.
 *
 *   · /hoja-de-vida    → crear y analizar la hoja de vida
 *   · /empleo/plantillas-de-correo-para-recursos-humanos
 *   · /empleo/ofertas-para-quimicos-farmaceuticos
 *   · /vitrina-de-talento-farmaceutico
 * ============================================================
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, Briefcase, Gauge, Mail } from 'lucide-react';
import PublicarVacanteForm from '../components/edvanta/vacantes';
import { Boton, CajaFormulario, HeroeFoto, Titulo } from '../components/edvanta/instituciones';
import { Cargando, Dos, Filas, Pagina, Pestanas, Pg, Recorrido, Vacio } from '../components/edvanta/carrera';
import { apiUrl } from '../config/api';
import { bolsasEmpleoOficiales, empresasEmpleadoras } from '../data/careerHub';
import { updatePageSeo } from '../utils/seo';

const OFERTAS = '/empleo/ofertas-para-quimicos-farmaceuticos';
const FORMATO_FECHA = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const formatearFecha = (iso) => {
  try { return FORMATO_FECHA.format(new Date(iso)); } catch { return iso; }
};

const PASOS = [
  { titulo: 'Ordena tu hoja de vida', desc: 'Con formato ATS y logros medibles. Es lo primero que filtran.', cta: 'Empezar', to: '/hoja-de-vida' },
  { titulo: 'Prepara el correo', desc: 'Un mensaje claro, con el cargo exacto y el archivo bien nombrado.', cta: 'Ver plantillas', to: '/empleo/plantillas-de-correo-para-recursos-humanos' },
  { titulo: 'Postúlate donde hay', desc: 'Vacantes verificadas, bolsas oficiales y portales de las empresas.', cta: 'Ver ofertas', to: OFERTAS },
  { titulo: 'Hazte visible', desc: 'Publica tu perfil para que las empresas te busquen a ti.', cta: 'Publicar perfil', to: '/vitrina-de-talento-farmaceutico' },
];

const MODALIDAD = { onsite: 'Presencial', hybrid: 'Híbrido', remote: 'Remoto' };

/** El contacto puede ser un enlace, un correo o un WhatsApp. */
function contactoHref(contacto = '') {
  const c = String(contacto).trim();
  if (/^https?:\/\//i.test(c)) return c;
  if (/@/.test(c)) return `mailto:${c}`;
  const numero = c.replace(/[^0-9]/g, '');
  return numero.length >= 7 ? `https://wa.me/${numero.length === 10 ? `57${numero}` : numero}` : null;
}

function guardadasAqui() {
  try {
    const raw = JSON.parse(localStorage.getItem('edvanta_vacantes_comunidad') || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch { return []; }
}

function Comunidad({ vacantes, estado }) {
  if (estado === 'cargando') return <Cargando filas={3} texto="Consultando el banco de vacantes" />;
  return (
    <>
      {estado === 'error' && (
        <Vacio accion="Ver las ofertas verificadas" to={OFERTAS}>
          El banco de la comunidad no respondió. Mientras tanto puedes ver las ofertas verificadas.
        </Vacio>
      )}
      {estado === 'listo' && vacantes.length === 0 && (
        <Vacio accion="Ver las ofertas verificadas" to={OFERTAS}>
          Ahora no hay vacantes publicadas por la comunidad.
        </Vacio>
      )}
      {vacantes.length > 0 && (
        <Filas
          items={vacantes.map((v) => {
            const href = contactoHref(v.contacto);
            return {
              id: v.id,
              href,
              titulo: v.cargo,
              sub: v.empresa,
              desc: href ? v.requisitos : [v.requisitos, v.contacto && `Contacto: ${v.contacto}`].filter(Boolean).join(' '),
              meta: [v.ciudad, v.modalidad, v.fecha && formatearFecha(v.fecha), `Fuente: ${v.fuente}`].filter(Boolean).join(' · '),
            };
          })}
        />
      )}
    </>
  );
}

export default function EmpleoPage() {
  const [vacantes, setVacantes] = useState([]);
  const [estado, setEstado] = useState('cargando');
  const [donde, setDonde] = useState('bolsas');

  useEffect(() => {
    updatePageSeo({
      title: 'Empleo farmacéutico en Colombia | Edvanta',
      description: 'El proceso completo para conseguir empleo en el sector farmacéutico: hoja de vida ATS, correos a recursos humanos, vacantes verificadas y vitrina de talento.',
      canonical: 'https://edvanta.co/empleo',
      keywords: ['empleo farmacéutico', 'vacantes químico farmacéutico', 'hoja de vida farmacia', 'bolsas de empleo Colombia'],
      jsonLdId: 'empleo',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Centro de empleo farmacéutico',
        url: 'https://edvanta.co/empleo',
      },
    });
  }, []);

  // Banco de vacantes de la comunidad.
  useEffect(() => {
    const controller = new AbortController();
    fetch(apiUrl('/api/community/jobs'), { signal: controller.signal })
      .then((r) => { if (!r.ok) throw new Error('sin respuesta'); return r.json(); })
      .then((payload) => {
        setVacantes(Array.isArray(payload.data) ? payload.data.map((j) => ({
          id: j.id || j.slug,
          cargo: j.cargo,
          empresa: j.empresa || 'Empresa de la comunidad',
          ciudad: j.ciudad || 'Colombia',
          modalidad: MODALIDAD[j.modalidad] || j.modalidad,
          requisitos: j.requisitos,
          contacto: j.contacto,
          fuente: j.fuente || 'Comunidad Edvanta',
          fecha: j.published_at ? j.published_at.slice(0, 10) : '',
        })) : []);
        setEstado('listo');
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setVacantes(guardadasAqui());
        setEstado('error');
      });
    return () => controller.abort();
  }, []);

  return (
    <Pagina>
      <Pg>
        <HeroeFoto
          carpeta="/img/recursos"
          foto="empleo"
          alt="Profesional sonriente con una carpeta de cuero en las manos, junto a un escritorio con un portátil"
          icono={Briefcase}
          etiqueta="Centro de empleo"
          titulo={<Dos a="De tu hoja de vida" b="a tu próxima vacante" />}
          lead="Cada paso del proceso tiene su herramienta. Empieza por donde estás: armar la hoja de vida, escribir el correo, buscar la vacante o hacerte visible para las empresas."
          acciones={(
            <>
              <Boton to="/hoja-de-vida">Crear mi hoja de vida</Boton>
              <Boton tono="s" to={OFERTAS}>Ver ofertas abiertas</Boton>
            </>
          )}
          puntos={[
            { icono: Gauge, texto: 'Puntaje ATS en vivo' },
            { icono: Mail, texto: 'Plantillas de correo' },
            { icono: BadgeCheck, texto: 'Vacantes verificadas' },
          ]}
        />
        <Recorrido titulo="Cuatro pasos, cada uno con su herramienta" pasos={PASOS} />

        <section className="s2 ca-corta">
          <div className="wrap">
            <div className="s2h">
              <h2>Dónde más buscar</h2>
              <p>La postulación siempre se hace en la fuente original.</p>
            </div>
            <Pestanas
              etiqueta="Dónde buscar vacantes"
              valor={donde}
              onCambio={setDonde}
              opciones={[
                { id: 'bolsas', label: 'Bolsas oficiales', n: bolsasEmpleoOficiales.length },
                { id: 'empresas', label: 'Portales de empresas', n: empresasEmpleadoras.length },
                { id: 'comunidad', label: 'Publicadas por la comunidad', n: estado === 'listo' ? vacantes.length : undefined },
              ]}
            />
            <div hidden={donde !== 'bolsas'}>
              <Filas items={bolsasEmpleoOficiales.map((b) => ({ href: b.url, titulo: b.nombre, desc: b.nota }))} />
            </div>
            <div hidden={donde !== 'empresas'}>
              <Filas items={empresasEmpleadoras.map((e) => ({ id: e.nombre, href: e.portal, titulo: e.nombre, meta: `${e.sector} · ${e.ciudad}` }))} />
            </div>
            <div hidden={donde !== 'comunidad'}><Comunidad vacantes={vacantes} estado={estado} /></div>
          </div>
        </section>
      </Pg>

      <section id="publicar-vacante" className="in-sec in-sec--teal">
        <div className="in-wrap in-dcol">
          <div>
            <Titulo desc="Queda en el banco de la comunidad, a la vista de los químicos farmacéuticos que buscan trabajo.">¿Tienes una vacante? Publícala gratis</Titulo>
            <p className="in-nota">
              ¿Buscas varios perfiles? En <Link className="in-enl" to="/empresas/recluta-talento-farmaceutico">Recluta talento</Link> puedes
              ver el directorio por área y escribirles directamente. Si necesitas capacitar al equipo que ya tienes, revisa
              la <Link className="in-enl" to="/instituciones/paquetes/equipo-que-cuida">formación para equipos</Link>.
            </p>
            <p className="in-nota">
              ¿Estás empezando? Mira la guía de <Link className="in-enl" to="/practicas-profesionales-farmaceuticas">prácticas profesionales</Link> y
              la de <Link className="in-enl" to="/linkedin-farmaceutico">LinkedIn para farmacéuticos</Link>.
            </p>
          </div>
          <CajaFormulario titulo="Datos de la vacante" desc="El cargo y el contacto son obligatorios.">
            <PublicarVacanteForm
              compacto
              onPublicada={(nueva) => { setVacantes((prev) => [nueva, ...prev]); setDonde('comunidad'); }}
            />
          </CajaFormulario>
        </div>
      </section>
    </Pagina>
  );
}
