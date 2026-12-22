/**
 * ============================================================
 *  Vida360Pro.jsx — /vida-360-pro
 *  Portada del espacio multidisciplinario en salud tiroidea:
 *    · #v360p-herramientas  por disciplina
 *    · #v360p-plataforma    cómo se trabaja un caso
 *    · #v360p-casos         casos ficticios
 *    · #v360p-planes        lo que se puede usar hoy y lo que viene
 *  Los textos están en data/vida360-pro-demo.js.
 * ============================================================
 */

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Brain, FlaskConical, Pill, Salad, Users } from 'lucide-react';
import { EncabezadoDePrograma, PieDePrograma } from '../components/edvanta/programa';
import { AvisoSalud, Boton, Cabeza, Casos, Heroe, Icono, Pg, Preguntas, Proceso } from '../components/programas/Piezas';
import { PROGRAMA_V360PRO } from '../config/navProgramas';
import {
  CALCULATORS_V360, CLINICAL_PROCESS_V360, DEMO_CASES_V360, DISCIPLINES, FAQS_V360, PROFESSIONAL_TOOLS,
} from '../data/vida360-pro-demo';
import { waLink } from '../config/links';
import { updatePageSeo } from '../utils/seo';

const WORKSPACE = '/vida-360-pro/workspace';
const ICONOS = { nutricion: Salad, psicologia: Brain, farmacia: Pill, endocrinologia: Activity };
const nombreCorto = (id) => DISCIPLINES.find((d) => d.id === id)?.shortName || id;

const PLANES = [
  {
    nombre: 'Exploración',
    precio: 'Gratis',
    texto: `Los ${DEMO_CASES_V360.length} casos ficticios, las herramientas en modo de demostración, ${CALCULATORS_V360.length} calculadoras e informes en PDF. No guarda datos reales.`,
    accion: { to: WORKSPACE, etiqueta: 'Probar gratis' },
  },
  {
    nombre: 'Profesional',
    precio: 'Próximamente',
    texto: 'Para farmacéuticos, nutricionistas y psicólogos que quieran registrar sus propios casos.',
    accion: { href: waLink('Hola, quiero que me avisen cuando esté disponible el plan Profesional de Vida 360 Pro.'), externo: true, etiqueta: 'Avísame cuando esté' },
  },
  {
    nombre: 'Institucional',
    precio: 'A la medida',
    texto: 'Para IPS, hospitales, clínicas, servicios farmacéuticos y universidades. Definimos contigo el alcance.',
    accion: { href: waLink('Hola, soy de una institución y quiero información sobre Vida 360 Pro para equipos.'), externo: true, etiqueta: 'Pedir información' },
  },
];

export default function Vida360Pro() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  useEffect(() => {
    return updatePageSeo({
      title: 'Vida 360 Pro | Plataforma profesional multidisciplinaria en salud tiroidea',
      description: 'Plataforma profesional para la atención integral de la salud tiroidea. Herramientas para endocrinólogos, farmacéuticos, nutricionistas y psicólogos. Workspace clínico, calculadoras, casos y formación.',
      canonical: 'https://edvanta.co/vida-360-pro',
      image: 'https://edvanta.co/img/feliz-sin-tiroides-hero-v2.webp',
      keywords: ['salud tiroidea', 'plataforma profesional', 'endocrinología', 'farmacia clínica', 'nutrición tiroidea', 'psicología de la salud', 'workspace clínico', 'herramientas profesionales', 'Feliz Sin Tiroides'],
    });
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <EncabezadoDePrograma programa={PROGRAMA_V360PRO} />
      <main>
        <Pg>
          <Heroe
            imagen={{
              src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800,
              alt: 'Una profesional de la salud explica una guía ilustrada a cuatro personas alrededor de una mesa',
            }}
            ficha={{ icono: FlaskConical, linea: 'Sin registro', destacado: `${DEMO_CASES_V360.length} casos ficticios` }}
            migas={[{ to: '/', label: 'Inicio' }, { label: 'Vida 360 Pro' }]}
            icono={Users}
            etiqueta="Para equipos de salud"
            titulo={<>Practica la atención tiroidea <em>en equipo</em></>}
            lead="Un espacio de práctica donde endocrinología, farmacia, nutrición y psicología trabajan sobre el mismo caso ficticio."
            acciones={(
              <>
                <Boton to={WORKSPACE}>Entrar al espacio</Boton>
                <Boton href="#v360p-casos" tono="s">Ver los casos</Boton>
              </>
            )}
          />

          <section id="v360p-herramientas" className="s2">
            <div className="wrap">
              <span id="v360p-disciplinas" className="pr-ancla" />
              <Cabeza titulo="Qué puedes hacer">{PROFESSIONAL_TOOLS.length} herramientas de demostración, repartidas en cuatro disciplinas.</Cabeza>
              <ul className="pr-disc">
                {DISCIPLINES.map((d) => (
                  <li key={d.id}>
                    <h3><Icono de={ICONOS[d.id]} />{d.name}</h3>
                    <ul>
                      {PROFESSIONAL_TOOLS.filter((t) => t.discipline === d.id).map((t) => <li key={t.id}>{t.name}</li>)}
                    </ul>
                  </li>
                ))}
              </ul>
              <p className="pr-pie">
                También tiene {CALCULATORS_V360.length} calculadoras: {CALCULATORS_V360.map((c) => c.name).join(', ')}. No sustituyen tu criterio clínico.
              </p>
            </div>
          </section>

          <section id="v360p-plataforma" className="s2 pr-claro">
            <div className="wrap">
              <Cabeza titulo="Cómo se trabaja un caso">Cada disciplina aporta su valoración y el plan queda en un solo lugar.</Cabeza>
              <Proceso pasos={CLINICAL_PROCESS_V360.map((p) => ({ titulo: p.name, texto: p.description }))} />
            </div>
          </section>

          <section id="v360p-casos" className="s2">
            <div className="wrap">
              <Cabeza titulo="Casos para practicar">Son ficticios y educativos.</Cabeza>
              <Casos
                items={DEMO_CASES_V360.map((c) => ({
                  to: `${WORKSPACE}?case=${c.id}`, titulo: c.title, texto: c.objective,
                  datos: `${c.level} · ${c.duration} · ${(c.disciplines || []).map(nombreCorto).join(', ')}`,
                }))}
              />
            </div>
          </section>

          <section id="v360p-planes" className="s2 pr-lila">
            <div className="wrap">
              <Cabeza titulo="Planes">Hoy puedes usar el gratuito.</Cabeza>
              <ul className="pr-plan">
                {PLANES.map(({ nombre, precio, texto, accion: { etiqueta, ...destino } }, i) => (
                  <li key={nombre}>
                    <h3>{nombre}</h3>
                    <b>{precio}</b>
                    <p>{texto}</p>
                    <Boton tono={i === 0 ? 'p' : 's'} {...destino}>{etiqueta}</Boton>
                  </li>
                ))}
              </ul>
              <p className="pr-pie">¿Vives con una condición tiroidea? Tu espacio es <Link to="/vida-360">Vida 360 para pacientes</Link>.</p>
            </div>
          </section>

          <section className="s2">
            <div className="wrap pr-dos">
              <Cabeza titulo="Preguntas frecuentes" />
              <Preguntas items={FAQS_V360} />
            </div>
          </section>

          <AvisoSalud titulo="Uso profesional">
            Vida 360 Pro es una plataforma educativa y de apoyo a la documentación. No sustituye el juicio clínico, los protocolos institucionales ni la responsabilidad del profesional.
          </AvisoSalud>
        </Pg>
      </main>
      <PieDePrograma programa={PROGRAMA_V360PRO} id="v360p-contacto" />
    </div>
  );
}
