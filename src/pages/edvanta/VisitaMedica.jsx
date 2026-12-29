/**
 * ============================================================
 *  VisitaMedica.jsx — /instituciones/visitadores-medicos
 *
 *  El aula empresarial para laboratorios y distribuidoras: formación
 *  por producto para la fuerza de visita, material de campo clasificado
 *  por canal y seguimiento del equipo.
 *
 *  Es la puerta de entrada, no el contenido. Los cursos y el material
 *  son privados de cada empresa: quien no está inscrito no ve nada
 *  aquí; su equipo entra por «Entrar al aula» con la cuenta que el
 *  laboratorio le creó.
 *
 *  Usa las piezas del diseño de Edvanta (instituciones.jsx y
 *  piezasCatalogo.jsx): héroe con foto, tarjetas, pasos, preguntas y
 *  solicitud. Ninguna clase nueva.
 * ============================================================
 */
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheck, BarChart3, BookOpen, Building2, ClipboardList, Factory, FolderOpen,
  GraduationCap, Layers, ShieldCheck, Truck, Users,
} from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { Boton, HeroeFoto, Tarjetas, Titulo } from '../../components/edvanta/instituciones';
import {
  Enlaces, Pasos, Preguntas, Puntos, Solicitud,
} from '../../components/edvanta/piezasCatalogo';
import FormularioCapacitacion from '../../components/formularios/FormularioCapacitacion';
import { waLink } from '../../config/links';
import { updatePageSeo } from '../../utils/seo';
import { useFicha } from '../../lib/contenidoStudio';
import { META_VISITA_MEDICA } from '../../lib/seo/titulos';
import { VISITA_MEDICA } from '../../data/edvanta/visitaMedica';

const URL = 'https://edvanta.co/instituciones/visitadores-medicos';
const WHATSAPP = waLink('Hola, equipo Edvanta. Quiero conocer el aula empresarial para mi fuerza de visita médica.');

const ICONOS = { GraduationCap, FolderOpen, ShieldCheck, ClipboardList, BarChart3, BadgeCheck };
const queIncluye = (v) => v.incluye.map((x) => ({ to: x.ancla, icono: ICONOS[x.icono], titulo: x.titulo, desc: x.desc, cta: x.cta }));

export default function VisitaMedica() {
  const v = useFicha('institucion', 'instituciones/visitadores-medicos', VISITA_MEDICA);
  const { formacion: UNIDADES, material: MATERIAL, canales: CANALES, seguimiento: SEGUIMIENTO, pasos: PASOS, preguntas: PREGUNTAS } = v;
  useEffect(() => {
    updatePageSeo({
      title: META_VISITA_MEDICA.titulo,
      description: META_VISITA_MEDICA.descripcion,
      canonical: URL,
      image: 'https://edvanta.co/img/instituciones/equipo-edvanta-salud.webp',
      keywords: [
        'capacitación para visitadores médicos',
        'aula virtual para laboratorios farmacéuticos',
        'material de visita médica',
        'formación fuerza de ventas farmacéutica',
        'Edvanta',
      ],
      jsonLdId: 'visita-medica',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Aula empresarial para fuerza de visita médica',
          serviceType: 'Capacitación para visitadores médicos',
          description: META_VISITA_MEDICA.descripcion,
          url: URL,
          areaServed: 'CO',
          audience: { '@type': 'BusinessAudience', name: 'Laboratorios farmacéuticos y distribuidoras' },
          provider: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co' },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://edvanta.co/' },
            { '@type': 'ListItem', position: 2, name: 'Instituciones', item: 'https://edvanta.co/instituciones' },
            { '@type': 'ListItem', position: 3, name: 'Visitadores médicos', item: URL },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: PREGUNTAS.map(({ q, a }) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a },
          })),
        },
      ],
    });
  }, [PREGUNTAS]);

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          <HeroeFoto
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Instituciones', to: '/instituciones' }, { label: 'Visitadores médicos' }]}
            foto="equipo-edvanta-salud"
            alt="Equipo de profesionales de la salud reunido alrededor de una mesa de trabajo"
            titulo={<>Capacitación para <em>visitadores médicos</em></>}
            talla="md"
            lead={v.lead}
            acciones={(
              <>
                <Boton href="#solicitar-propuesta">Solicitar propuesta</Boton>
                <Boton to="/aula" tono="s">Entrar al aula</Boton>
              </>
            )}
            puntos={[
              { icono: Factory, texto: 'Laboratorios' },
              { icono: Truck, texto: 'Distribuidoras' },
              { icono: Users, texto: 'Fuerza de visita' },
              { icono: ShieldCheck, texto: 'Material con norma' },
            ]}
          />
        </div>

        <section className="in-sec">
          <div className="in-wrap">
            <Titulo desc="Lo que un visitador necesita para estudiar su producto y salir a la calle con material vigente.">
              Qué recibe el equipo
            </Titulo>
            <Tarjetas items={queIncluye(v)} />
          </div>
        </section>

        <div className="pg">
          <section className="s2" id="formacion">
            <div className="wrap cat-dosrec">
              <div>
                <div className="s2h">
                  <h2>Un curso por producto, no una charla</h2>
                  <p>
                    Doce clases con caso inicial, lectura citada, figuras de artículos de acceso
                    abierto, práctica y evaluación. El visitador estudia a su ritmo y la empresa ve el avance.
                  </p>
                </div>
                <Puntos items={UNIDADES} />
                <p className="cat-parrafo">
                  Cada cifra lleva su fuente y cada afirmación se puede rastrear hasta la ficha técnica o el artículo.
                  Cuando la evidencia no alcanza, la clase lo dice.
                </p>
              </div>
              <div id="seguimiento">
                <h2 className="cat-h3">El seguimiento que pide la dirección</h2>
                <Puntos items={SEGUIMIENTO} />
                <p className="in-nota in-nota--lila">
                  <strong>Sin hojas de cálculo paralelas.</strong> El avance sale del aula, no de lo que cada quien reporte.
                </p>
              </div>
            </div>
          </section>

          <section className="s2 te" id="material">
            <div className="wrap cat-dosrec">
              <div>
                <div className="s2h">
                  <h2>El material de visita, ordenado y vigente</h2>
                  <p>Las piezas del titular viven en el aula de su empresa, no en un grupo de WhatsApp ni en una carpeta compartida.</p>
                </div>
                <Puntos items={MATERIAL} />
              </div>
              <div id="canales">
                <h2 className="cat-h3">Cada pieza dice por dónde puede circular</h2>
                <Puntos items={CANALES} />
                <p className="in-nota">
                  La publicidad de un medicamento de venta con fórmula solo va en publicaciones de distribución
                  restringida a profesionales facultados para prescribir, y está prohibida en medios masivos,
                  plataformas digitales, mensajería instantánea y redes sociales (Decreto 334 de 2022, artículo 11).
                  La interpretación de cada caso la define el área regulatoria del titular.
                </p>
              </div>
            </div>
          </section>

          <section className="s2" id="para-quien">
            <div className="wrap cat-dosrec">
              <div>
                <h2 className="cat-h3">Para quién es</h2>
                <Puntos items={v.paraQuien} />
              </div>
              <div>
                <h2 className="cat-h3">Lo que decide tu laboratorio</h2>
                <Puntos items={v.decideElTitular} />
              </div>
            </div>
          </section>

          <Pasos
            id="como-se-monta"
            titulo="Cómo se monta"
            desc="De la primera conversación al equipo estudiando, con la revisión del titular en el medio."
            pasos={PASOS}
            pie="Los tiempos dependen de cuántos productos entren en el alcance. La propuesta los deja por escrito."
          />
        </div>

        <Preguntas
          titulo="Preguntas frecuentes"
          desc="Lo que primero pregunta un área médica o comercial antes de montar el aula."
          items={PREGUNTAS}
        >
          <p className="cat-parrafo">
            ¿Te falta algo por resolver? <a className="in-enl" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> y
            lo conversamos antes de la propuesta.
          </p>
        </Preguntas>

        <div className="pg">
          <Enlaces
            titulo="Otras formas de trabajar con Edvanta"
            items={[
              { to: '/instituciones/paquetes/equipo-que-cuida', icono: Users, titulo: 'Equipo que Cuida', desc: 'Formación del talento humano en servicio farmacéutico, calidad y regulatorio.' },
              { to: '/instituciones/paquetes/comunicacion-con-evidencia', icono: Layers, titulo: 'Comunicación con Evidencia', desc: 'Materiales y campañas con respaldo científico verificable.' },
              { to: '/instituciones', icono: Building2, titulo: 'Capacitación institucional', desc: 'Áreas, modalidades y paquetes para equipos de salud.' },
              { to: '/cursos', icono: BookOpen, titulo: 'Catálogo abierto', desc: 'Los cursos públicos de Edvanta para profesionales de la salud.' },
            ]}
          />
        </div>

        <Solicitud
          titulo="Monta el aula de tu fuerza de visita"
          desc="Cuéntanos qué productos maneja tu equipo y cuántas personas son. Respondemos con el alcance, los tiempos y el valor por escrito."
          nota={<>¿Prefieres conversarlo primero? <a className="in-enl" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> o mira <Link className="in-enl" to="/instituciones">todo lo que hacemos con instituciones</Link>.</>}
          caja="Solicitar propuesta"
          formulario={<FormularioCapacitacion boton="Solicitar propuesta" />}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
