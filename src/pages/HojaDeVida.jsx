/**
 * ============================================================
 *  /hoja-de-vida — Landing de la herramienta de hoja de vida
 *
 *  Qué hace, los tres pasos y los diez diseños. La herramienta vive
 *  sola en /hoja-de-vida/crear; cada botón lleva allí (con el diseño
 *  elegido, si la persona tocó uno).
 * ============================================================
 */

import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, FileUser, Gauge, LayoutTemplate, UserX } from 'lucide-react';
import { MuestraPlantillas } from '../components/empleo/plantillasUi';
import { Boton, HeroeMarco } from '../components/edvanta/instituciones';
import { Dos, Pagina, PasosConEjemplo, Pg, Preguntas } from '../components/edvanta/carrera';
import { PLANTILLAS } from '../lib/cv/catalogo';
import { ejemploCv } from '../lib/cv/ejemplo';
import { revisionDelEditor } from '../lib/cv/revision';
import { updatePageSeo } from '../utils/seo';

const CREAR = '/hoja-de-vida/crear';
const IDS = PLANTILLAS.map((p) => p.id);

const PASOS = [
  { titulo: 'Sube la que tienes o empieza', desc: 'PDF o Word. La leemos y ordenamos tus datos; si prefieres, la armas desde cero.' },
  { titulo: 'Corrige con ayuda', desc: 'Cinco pasos cortos, ejemplos de logros para tu cargo y el puntaje ATS mientras escribes.' },
  { titulo: 'Elige el diseño y descarga', desc: 'Diez diseños tamaño carta. El PDF sale con texto real, listo para postular.' },
];

/** Cómo se lee el puntaje del ejemplo, según su nivel en la herramienta. */
const LECTURA = { alto: 'lista para postular', medio: 'con ajustes por hacer', bajo: 'por mejorar' };

const FAQS = [
  { q: '¿Puedo usar la hoja de vida que ya tengo?', a: 'Sí. Súbela en PDF o en Word (.docx): leemos tus datos, los ponemos en el editor con un diseño nuevo y te mostramos su puntaje. Solo revisas, corriges y descargas.' },
  { q: '¿Qué es un ATS y por qué importa?', a: 'Es el sistema que usan las empresas para recibir y filtrar hojas de vida. Si el archivo no se puede leer bien o no tiene las palabras del cargo, no llega a una persona. Por eso el formato importa tanto como el contenido.' },
  { q: '¿Mis datos se guardan?', a: 'Mientras editas, la hoja de vida se guarda en tu navegador. Si inicias sesión, también en tu cuenta, para retomarla desde otro dispositivo. Para la revisión con IA enviamos solo el texto y no lo guardamos.' },
  { q: '¿Qué diseño elijo?', a: 'Para portales con filtros estrictos, Tradicional ATS o cualquiera de una sola columna (Clásico, Funcional, Línea de tiempo, Ejecutivo). Los de dos columnas también salen con texto real y en orden de lectura.' },
  { q: '¿Cuántas páginas debe tener?', a: 'Una página si tienes menos de diez años de experiencia; dos como máximo. Si el contenido no cabe, el diseño continúa en otra página sin cortar nada.' },
  { q: '¿Tiene costo?', a: 'No. Crear, revisar y descargar tu hoja de vida es gratis.' },
];

export default function HojaDeVida() {
  const navegar = useNavigate();
  // El puntaje del ejemplo sale del mismo analizador de la herramienta.
  const ejemplo = useMemo(() => revisionDelEditor(ejemploCv(), 'Analista de control de calidad'), []);

  useEffect(() => {
    updatePageSeo({
      title: 'Hoja de vida ATS para el sector salud y farmacéutico | Edvanta',
      description: 'Sube tu hoja de vida en PDF o Word y pásala a un diseño nuevo, o créala desde cero. Diez diseños, puntaje ATS, palabras clave del cargo y descarga en PDF.',
      canonical: 'https://edvanta.co/hoja-de-vida',
      keywords: ['hoja de vida ATS', 'crear hoja de vida', 'plantillas de hoja de vida', 'hoja de vida químico farmacéutico', 'mejorar hoja de vida'],
      jsonLdId: 'hoja-de-vida',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Hoja de vida ATS de Edvanta',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: 'https://edvanta.co/hoja-de-vida/crear',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'COP' },
      },
    });
  }, []);

  return (
    <Pagina>
      <Pg>
        <HeroeMarco
          carpeta="/img/recursos"
          foto="hoja-de-vida"
          ancho={960}
          alto={768}
          alt="Profesional sonriente frente a su portátil, en un escritorio junto a una ventana"
          icono={FileUser}
          etiqueta="Hoja de vida ATS · gratis"
          titulo={<Dos a="Tu hoja de vida, lista para" b="pasar los filtros" />}
          lead="Sube la que ya tienes en PDF o Word y la pasamos a un diseño nuevo en segundos, o créala desde cero con ayuda en cada paso."
          acciones={(
            <>
              <Boton to={CREAR}>Crear mi hoja de vida</Boton>
              <Boton tono="s" href="#disenos">Elige cómo se ve</Boton>
            </>
          )}
          puntos={[
            { icono: UserX, texto: 'Sin crear cuenta' },
            { icono: LayoutTemplate, texto: `${PLANTILLAS.length} diseños tamaño carta` },
            { icono: FileText, texto: 'PDF con texto real' },
          ]}
          ficha={{ icono: Gauge, linea: 'Puntaje ATS del ejemplo', destacado: `${ejemplo.puntaje}, ${LECTURA[ejemplo.nivel] || LECTURA.medio}` }}
        />

        <PasosConEjemplo
          titulo="Tres pasos y la tienes lista"
          pasos={PASOS}
          acciones={(
            <>
              <Boton to={CREAR}>Crear mi hoja de vida</Boton>
              <Boton tono="s" href="#disenos">Ver los diseños</Boton>
            </>
          )}
        >
          <div className="cv" role="group" aria-label="Ejemplo de hoja de vida">
            <em className="ej">Ejemplo</em>
            <header><b>Nombre Apellido</b><span>Química farmacéutica · Aseguramiento de calidad</span></header>
            <h4>Perfil</h4>
            <p>Dos o tres líneas con tu experiencia y lo que buscas.</p>
            <h4>Experiencia</h4>
            <p><strong>Cargo exacto, empresa</strong></p>
            <ul><li>Qué hiciste, con un verbo</li><li>Qué cambió, con un número</li></ul>
            <h4>Formación</h4>
            <p>Título, universidad y año</p>
            <h4>Habilidades</h4>
            <p>Las mismas palabras de la vacante</p>
          </div>
          <div className="ats"><span>Puntaje ATS</span><b>Sube mientras escribes</b><i aria-hidden="true" /></div>
        </PasosConEjemplo>
      </Pg>

      {/* La galería usa piezas de la herramienta: va fuera de .pg. */}
      <section id="disenos" className="in-sec">
        <div className="in-wrap">
          <Pg className="in-pg">
            <div className="s2h">
              <h2>Elige cómo se ve</h2>
              <p>Todos son tamaño carta y salen con texto real, así los filtros automáticos los leen completos. Toca uno para empezar con ese diseño.</p>
            </div>
          </Pg>
          <MuestraPlantillas
            className="ca-disenos"
            ids={IDS}
            ancho={260}
            rejilla="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
            escalonar={false}
            conDescripcion
            onElegir={(id) => navegar(`${CREAR}?diseno=${id}`)}
          />
          <Pg className="in-pg ca-dudas">
            <h2>Dudas sobre la hoja de vida</h2>
            <Preguntas items={FAQS} />
          </Pg>
        </div>
      </section>
    </Pagina>
  );
}
