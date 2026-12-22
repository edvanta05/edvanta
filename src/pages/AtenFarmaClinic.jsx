/**
 * ============================================================
 *  AtenFarmaClinic.jsx — /atenfarmaclinic
 *  Portada del programa para químicos farmacéuticos clínicos:
 *    · #herramientas   las que abren el espacio de trabajo
 *    · #metodologia    cómo se trabaja un caso
 *    · #casos          casos ficticios para practicar
 *    · #formacion      cursos y artículos · #biblioteca los kits
 *    · #instituciones  información para equipos
 *  Los textos están en data/atenfarma-clinic.js y data/atenfarma.js.
 * ============================================================
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calculator, ClipboardList, FileText, FlaskConical, HeartPulse, ListChecks, MessageSquareText, Scale, ShieldAlert,
  Stethoscope, TrendingUp,
} from 'lucide-react';
import AfcHeader from '../components/atenfarma/AfcHeader';
import AfcFooter from '../components/atenfarma/AfcFooter';
import { Boton, BotonMas, Cabeza, Casos, Flecha, Heroe, Herramientas, Pg, Preguntas, Proceso } from '../components/programas/Piezas';
import { productosAtenFarma } from '../data/atenfarma';
import { clinicalProcess, clinicalTools, demoCases, faqItems } from '../data/atenfarma-clinic';
import { KITS_PROFESIONALES } from '../data/edvanta/productos';
import { rutaDeGuia } from '../data/guiasVenta';
import { portadaChica } from '../data/portadas';
import { waLink } from '../config/links';
import { updatePageSeo } from '../utils/seo';

const ICONOS = {
  'historia-ft': ClipboardList,
  'conciliacion-med': ListChecks,
  'evaluacion-ft': Scale,
  'clasificacion-prm': ShieldAlert,
  'plan-cuidado': HeartPulse,
  'generador-intervenciones': MessageSquareText,
  'seguimiento-clinico': TrendingUp,
  calculadoras: Calculator,
  'simulador-casos': FlaskConical,
};

// Solo las que abren algo hoy. La biblioteca de protocolos aún no existe.
const HERRAMIENTAS = clinicalTools
  .filter((t) => t.status === 'available' && t.route.startsWith('/atenfarmaclinic/workspace'))
  .map((t) => ({ to: t.route, icono: ICONOS[t.id] || FileText, nombre: t.name, texto: t.activity }));

const KITS = KITS_PROFESIONALES.filter((k) => ['atencion-farmaceutica', 'calidad-farmaceutica', 'calidad-auditoria'].includes(k.kitId));

const CURSOS_EDUTIN = [
  { name: 'Farmacología clínica', url: 'https://edutin.com/sh-7429' },
  { name: 'Farmacología cardiovascular', url: 'https://edutin.com/sh-20799' },
  { name: 'Gestión de calidad', url: 'https://edutin.com/sh-9060' },
  { name: 'Auditoría', url: 'https://edutin.com/sh-9215' },
];

const CURSOS_A_LA_VISTA = 6;

function Curso({ curso, oculto }) {
  const pagina = rutaDeGuia(curso.id);
  const dentro = <><span>{curso.name}</span><Flecha /></>;
  return (
    <li hidden={oculto}>
      {pagina
        ? <Link to={pagina}>{dentro}</Link>
        : <a href={curso.hotmartUrl} target="_blank" rel="noopener noreferrer">{dentro}</a>}
    </li>
  );
}

export default function AtenFarmaClinic() {
  const [todos, setTodos] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  useEffect(() => {
    return updatePageSeo({
      title: 'AtenFarmaClinic | Herramientas de farmacia clínica y atención farmacéutica',
      description: 'Herramientas, casos y recursos para que químicos farmacéuticos evalúen la farmacoterapia, documenten intervenciones y construyan planes de cuidado.',
      canonical: 'https://edvanta.co/atenfarmaclinic',
      image: 'https://edvanta.co/img/port-logoatenfarmaclinic.jpg',
      keywords: [
        'atención farmacéutica', 'farmacia clínica', 'seguimiento farmacoterapéutico',
        'problemas relacionados con medicamentos', 'intervención farmacéutica',
        'plan de cuidado farmacéutico', 'conciliación de medicamentos',
        'herramientas para químicos farmacéuticos', 'casos clínicos de farmacia',
        'seguridad del paciente',
      ],
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'AtenFarmaClinic',
        url: 'https://edvanta.co/atenfarmaclinic',
        description: 'Herramientas clínicas para analizar, documentar y dar seguimiento a la farmacoterapia.',
        logo: 'https://edvanta.co/img/port-logoatenfarmaclinic.jpg',
        founder: { '@type': 'Person', name: 'Karla Hernández' },
      },
      jsonLdId: 'atenfarma-org',
    });
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <AfcHeader />
      <main>
        <Pg>
          <Heroe
            tipo="foto"
            imagen={{
              src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp',
              movil: '/img/fotos/farmacia-clinica-quimica-farmaceutica-800.webp',
              ancho: 1440, alto: 811, encuadre: 'center 30%', velo: true,
              alt: 'Una química farmacéutica le explica a un paciente cómo usar su pastillero',
            }}
            ficha={{ icono: FlaskConical, linea: 'Sin registro', destacado: `${demoCases.length} casos ficticios` }}
            migas={[{ to: '/', label: 'Inicio' }, { label: 'AtenFarmaClinic' }]}
            icono={Stethoscope}
            etiqueta="Para químicos farmacéuticos"
            titulo={<>Herramientas para tu <em>seguimiento farmacoterapéutico</em></>}
            lead="Registra un caso, clasifica los problemas, arma el plan de cuidado y redacta la intervención."
            acciones={(
              <>
                <Boton to="/atenfarmaclinic/workspace">Probar las herramientas</Boton>
                <Boton href="#casos" tono="s">Resolver un caso</Boton>
              </>
            )}
          />

          <section id="herramientas" className="s2">
            <div className="wrap">
              <Cabeza titulo="Qué puedes hacer">Cada herramienta abre el espacio de trabajo en ese paso. Hoy es un entorno de demostración: no guardes datos de pacientes reales.</Cabeza>
              <Herramientas items={HERRAMIENTAS} />
            </div>
          </section>

          <section id="metodologia" className="s2 pr-claro">
            <div className="wrap">
              <Cabeza titulo="Cómo se trabaja un caso">Eliges la metodología antes de clasificar: Minnesota/CMM, PCNE, Dáder/RNM o la de tu institución.</Cabeza>
              <Proceso pasos={clinicalProcess.map((p) => ({ titulo: p.title, texto: p.description }))} />
            </div>
          </section>

          <section id="casos" className="s2">
            <div className="wrap">
              <Cabeza titulo="Practica con casos ficticios">Ninguno corresponde a un paciente real. Son educativos.</Cabeza>
              <Casos
                items={demoCases.map((c) => ({
                  to: `/atenfarmaclinic/workspace?case=${c.id}`, titulo: c.title, texto: c.summary,
                  datos: `${c.setting} · ${c.level} · ${c.duration}`,
                }))}
              />
            </div>
          </section>

          <section id="formacion" className="s2 pr-lila">
            <div className="wrap pr-dos pr-dos--form">
              <div>
                <Cabeza titulo="Cursos para tu práctica">Los creó Karla Hernández y se pagan en Hotmart.</Cabeza>
                <ul className="pr-lin" id="afc-cursos">
                  {productosAtenFarma.map((c, i) => <Curso key={c.id} curso={c} oculto={!todos && i >= CURSOS_A_LA_VISTA} />)}
                </ul>
                {!todos && <BotonMas onClick={() => setTodos(true)} controla="afc-cursos">Mostrar los {productosAtenFarma.length} cursos</BotonMas>}
              </div>
              <div id="biblioteca" className="pr-ancla">
                <Cabeza titulo="Kits de plantillas">Formatos editables en Word, Excel y PDF.</Cabeza>
                <ul className="pr-kits">
                  {KITS.map((k) => (
                    <li key={k.slug}>
                      <Link to="/guias#lista">
                        <img src={portadaChica(k.portada)} alt="" width="400" height="600" loading="lazy" decoding="async" />
                        <span><b>{k.nombre}</b><small>{k.dirigidoA}</small></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="pr-pie pr-otros">
                También puedes estudiar en Edutin{' '}
                {CURSOS_EDUTIN.map((c, i) => (
                  <span key={c.url}>{i > 0 && (i === CURSOS_EDUTIN.length - 1 ? ' y ' : ', ')}<a href={c.url} target="_blank" rel="noopener noreferrer">{c.name.toLowerCase()}</a></span>
                ))}
                {' '}(<Link to="/afiliados">aviso de afiliados</Link>), o leer los <Link to="/articulos?publico=profesionales">artículos para profesionales</Link>.
              </p>
            </div>
          </section>

          <section id="instituciones" className="s2 dk pr-sigue">
            <div className="wrap">
              <div>
                <h2>Para instituciones</h2>
                <p>Estamos desarrollando funciones para equipos: roles, indicadores y gestión de casos. Cuéntanos qué necesita tu servicio.</p>
              </div>
              <div className="act">
                <Boton externo tono="w" href={waLink('Hola, soy de una institución y quiero información sobre AtenFarmaClinic para equipos.')}>Pedir información</Boton>
              </div>
            </div>
          </section>

          <section className="s2">
            <div className="wrap pr-dos">
              <Cabeza titulo="Preguntas frecuentes" />
              <Preguntas items={faqItems} />
            </div>
          </section>
        </Pg>
      </main>
      <AfcFooter />
    </div>
  );
}
