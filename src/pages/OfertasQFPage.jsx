/**
 * ============================================================
 *  /empleo/ofertas-para-quimicos-farmaceuticos
 *
 *  Las vacantes de src/data/empleo/ofertasQF.js, con buscador y
 *  filtro por área. Cada una abre su publicación original.
 * ============================================================
 */

import { useEffect, useMemo, useState } from 'react';
import { BadgeCheck, Briefcase, CalendarDays, MapPin } from 'lucide-react';
import { Boton } from '../components/edvanta/instituciones';
import { Chips, Cierre, Dos, Encabezado, Filas, HeroeSimple, Lista, Pagina, Pg, Vacio } from '../components/edvanta/carrera';
import { updatePageSeo } from '../utils/seo';
import { ofertasQF } from '../data/empleo/ofertasQF';

/** El día en que se revisó la lista (ver ofertasQF.js). */
const REVISION = '22 de septiembre de 2026';
const FORMATO_FECHA = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });

/**
 * La lista guarda textos como «hace 1 hora», que solo valían el día de
 * la revisión: se muestra la fecha, o esa revisión como referencia.
 */
function publicacion({ fecha, publicada }) {
  if (fecha) return `Publicada hacia el ${FORMATO_FECHA.format(new Date(`${fecha}T12:00:00`))}`;
  if (/hace|última semana/i.test(publicada || '')) return `Vista el ${REVISION}`;
  return publicada || '';
}

const plano = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const AREAS_TODAS = ['Todas', ...Array.from(new Set([
  'Prácticas', 'Farmacia asistencial', 'Calidad y laboratorio', 'Dirección técnica',
  'Producción', 'Asuntos regulatorios', 'Cosméticos', 'Otras áreas afines',
]))];

const ORDEN_SECCIONES = [
  'Prácticas, últimos semestres y recién egresados',
  'Bogotá y alrededores',
  'Medellín y área metropolitana',
  'Cali y Yumbo',
  'Barranquilla, Galapa y Soledad',
  'Oportunidades compatibles: verificar perfil profesional',
];

const RECOMENDACIONES = [
  'Revisa la descripción completa y la ciudad antes de postularte.',
  'Confirma salario, contrato y horario durante el proceso.',
  'Mantén actualizados la hoja de vida, LinkedIn, tarjeta profesional y RETHUS, cuando corresponda.',
  'No realices pagos por inscripciones, exámenes, entrevistas o contratación.',
  'En LinkedIn puede ser necesario iniciar sesión para completar la postulación.',
];

export default function OfertasQFPage() {
  const [area, setArea] = useState('Todas');
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    updatePageSeo({
      title: 'Ofertas para Químicos Farmacéuticos | Edvanta',
      description: 'Vacantes para químicos farmacéuticos en Bogotá, Medellín, Cali y Barranquilla, actualizadas el 22 de septiembre de 2026. Postúlate directo en la fuente original.',
      canonical: 'https://edvanta.co/empleo/ofertas-para-quimicos-farmaceuticos',
      keywords: ['ofertas químico farmacéutico', 'vacantes farmacia Colombia', 'empleo QF', 'vacantes farmacéuticas septiembre 2026'],
      jsonLdId: 'ofertas-qf',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Ofertas laborales para Químicos Farmacéuticos',
        url: 'https://edvanta.co/empleo/ofertas-para-quimicos-farmaceuticos',
        description: 'Vacantes verificadas para químicos farmacéuticos en Colombia, actualizadas el 22 de septiembre de 2026.',
      },
    });
  }, []);

  const filtradas = useMemo(() => {
    const q = plano(busqueda.trim());
    return ofertasQF.filter((o) => (area === 'Todas' || o.area === area)
      && (!q || plano(`${o.cargo} ${o.empresa} ${o.ciudad} ${o.requisitos}`).includes(q)));
  }, [area, busqueda]);

  const porSeccion = ORDEN_SECCIONES
    .map((seccion) => ({ seccion, ofertas: filtradas.filter((o) => o.seccion === seccion) }))
    .filter((b) => b.ofertas.length);

  const ciudades = useMemo(() => new Set(ofertasQF.map((o) => o.ciudad.split(',')[0].trim())).size, []);

  return (
    <Pagina>
      <Pg>
        <HeroeSimple
          migas={[{ label: 'Empleo', to: '/empleo' }, { label: 'Ofertas para químicos farmacéuticos' }]}
          src="/img/empleo/entrevista-quimica-farmaceutica.webp"
          ancho={1440}
          alto={1080}
          foco="center 40%"
          alt="Química farmacéutica en una entrevista de trabajo con dos personas del equipo de selección"
          icono={Briefcase}
          etiqueta="Vacantes en Colombia"
          talla="sm"
          titulo={<Dos a="Ofertas para" b="químicos farmacéuticos" />}
          lead="Vacantes en Bogotá, Medellín, Cali y Barranquilla. Cada una abre la publicación original y te postulas allí, sin intermediarios."
          buscador={{
            etiqueta: 'Busca por cargo, empresa o ciudad',
            valor: busqueda,
            onCambio: setBusqueda,
            destino: 'ofertas',
          }}
          puntos={[
            { icono: BadgeCheck, texto: `${ofertasQF.length} vacantes` },
            { icono: MapPin, texto: `${ciudades} ciudades` },
            { icono: CalendarDays, texto: `Revisadas el ${REVISION}` },
          ]}
        />

        <section id="ofertas" className="s2 ca-corta">
          <div className="wrap">
            <Encabezado titulo="Vacantes por ciudad" desc="Pueden cerrar o cambiar sin aviso: confirma en la publicación original que sigan abiertas." />
            <Chips
              etiqueta="Filtrar por área"
              valor={area}
              onCambio={setArea}
              opciones={AREAS_TODAS.map((a) => ({ id: a, label: a }))}
            />
            <p className="ca-cuenta" role="status">{filtradas.length} de {ofertasQF.length} vacantes</p>
            {porSeccion.map(({ seccion, ofertas }) => (
              <div key={seccion} className="ca-sub">
                <h3>{seccion}</h3>
                <Filas
                  nivel="h4"
                  items={ofertas.map((o) => ({
                    id: o.id,
                    href: o.contacto,
                    titulo: o.cargo,
                    sub: `${o.empresa} · ${o.ciudad}`,
                    desc: o.requisitos,
                    nota: o.nota,
                    meta: [o.area, o.modalidad, publicacion(o), o.fuente].filter(Boolean).join(' · '),
                  }))}
                />
              </div>
            ))}
            {!porSeccion.length && (
              <Vacio accion="Ver todas las ofertas" onAccion={() => { setArea('Todas'); setBusqueda(''); }}>
                No encontramos vacantes con ese filtro.
              </Vacio>
            )}
          </div>
        </section>

        <section className="s2 ca-corta pl">
          <div className="wrap ca-dos">
            <div>
              <h2>Antes de postularte</h2>
              <Lista items={RECOMENDACIONES} />
            </div>
            <div>
              <h2>Cómo revisamos estas vacantes</h2>
              <p>
                Cada oferta se verifica en su publicación original (LinkedIn, Magneto365 o el portal de la empresa) antes de
                entrar al banco, y el enlace lleva allí para que te postules directo. Verifica siempre que siga abierta.
              </p>
              <p className="ca-parr">
                <strong>Fitoterapéuticos:</strong> en la revisión del 22 de septiembre no encontramos una vacante reciente,
                verificable y activa que solicitara expresamente un químico farmacéutico para productos fitoterapéuticos en las
                cuatro ciudades. La oportunidad de Nutramerican Pharma aparece arriba como vacante compatible, no como
                específica del área.
              </p>
            </div>
          </div>
        </section>

        <Cierre titulo="Ten lista tu hoja de vida" desc="Ármala o sube la que ya tienes y mira su puntaje antes de enviarla.">
          <Boton to="/hoja-de-vida">Crear mi hoja de vida</Boton>
          <Boton tono="s" to="/empleo/plantillas-de-correo-para-recursos-humanos">Ver plantillas de correo</Boton>
        </Cierre>
      </Pg>
    </Pagina>
  );
}
