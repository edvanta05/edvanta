/**
 * ============================================================
 *  /practicas-profesionales-farmaceuticas — Guía de prácticas
 * ============================================================
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, FileText, FlaskConical, Mail } from 'lucide-react';
import { Boton, CajaFormulario, Titulo } from '../components/edvanta/instituciones';
import { Cierre, Dos, Encabezado, Filas, HeroeSimple, Lista, Numerada, Pagina, Pg } from '../components/edvanta/carrera';
import { updatePageSeo } from '../utils/seo';
import { guiaPracticas, pasantiasOficiales } from '../data/careerHub';

const HOJA_DE_PRACTICA = [
  'Resumen de 2 líneas: programa, semestre y área de interés',
  'Laboratorios, talleres y proyectos de la universidad',
  'Habilidades de herramientas (Excel, Power BI, paquete Office)',
  'Disponibilidad: horario, días y duración de la práctica',
  'Idiomas y certificaciones vigentes',
];

const CORREO_PRACTICAS = `Asunto: Solicitud de práctica profesional — {NOMBRE}

Estimado(a) equipo de {EMPRESA}:

Mi nombre es {NOMBRE}, soy estudiante de {PROGRAMA} en {UNIVERSIDAD}. Estoy interesado(a) en realizar mi práctica profesional en el área de {AREA}, porque quiero aportar mis competencias en {HABILIDADES} y aprender de un equipo como el de {EMPRESA}.

Adjunto mi hoja de vida con mi formación, laboratorios cursados y disponibilidad de horario.

Quedo atento(a) a una oportunidad de conversar sobre cómo puedo contribuir.

Cordialmente,
{NOMBRE}
{TELEFONO} | {CORREO}`;

const PERFILES_PRACTICAS = [
  {
    titulo: 'Práctica en laboratorio de control de calidad',
    ideal: 'Si te gusta el análisis, los métodos y la precisión.',
    areas: 'QC físico-química, microbiología, estabilidad',
    empresas: 'Laboratorios farmacéuticos y cosméticos',
  },
  {
    titulo: 'Práctica en farmacia hospitalaria',
    ideal: 'Si te motiva el paciente y el equipo clínico.',
    areas: 'Dispensación, conciliación, farmacovigilancia',
    empresas: 'Hospitales y clínicas con servicio farmacéutico',
  },
  {
    titulo: 'Práctica en producción y planta',
    ideal: 'Si te atrae la operación, el equipo y los procesos.',
    areas: 'Fabricación, envasado, empaque, BPM',
    empresas: 'Plantas de medicamentos y cosméticos',
  },
  {
    titulo: 'Práctica en regulatorio y documentación',
    ideal: 'Si eres ordenado con papeles y normas.',
    areas: 'Expedientes, etiquetados, seguimiento regulatorio',
    empresas: 'Industria y consultoras regulatorias',
  },
];

export default function PracticasPage() {
  const [correo, setCorreo] = useState(CORREO_PRACTICAS);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => updatePageSeo({
    title: 'Prácticas profesionales farmacéuticas | Edvanta',
    description: 'Guía para prepararte, elegir el perfil y aplicar a prácticas profesionales con hoja de vida adaptada y correos listos.',
    canonical: 'https://edvanta.co/practicas-profesionales-farmaceuticas',
    jsonLdId: 'practicas',
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Prácticas profesionales farmacéuticas', url: 'https://edvanta.co/practicas-profesionales-farmaceuticas' },
  }), []);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(correo);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch { /* ignore */ }
  };

  return (
    <Pagina>
      <Pg>
        <HeroeSimple
          migas={[{ label: 'Carreras', to: '/carreras' }, { label: 'Prácticas profesionales' }]}
          src="/img/carrera/practicas-laboratorio-acompanamiento.webp"
          ancho={1440}
          alto={810}
          alt="Practicante tomando notas en el laboratorio mientras una química farmacéutica la acompaña con una tableta"
          icono={FlaskConical}
          etiqueta="Prácticas profesionales"
          talla="sm"
          titulo={<Dos a="¿Cómo prepararte" b="para tus prácticas?" />}
          lead="Elige el perfil que va contigo, arma tu hoja de vida de práctica y escribe el correo para pedirla."
          acciones={(
            <>
              <Boton href="#guia">Ver la guía</Boton>
              <Boton tono="s" href="#correo">Escribir mi correo</Boton>
            </>
          )}
          puntos={[
            { icono: FileText, texto: `${guiaPracticas.length} pasos` },
            { icono: Mail, texto: 'Correo listo para copiar' },
          ]}
        />

        <section id="guia" className="s2 ca-corta">
          <div className="wrap">
            <Encabezado titulo="Guía paso a paso" />
            <div className="ca-tres">
              {guiaPracticas.map((g) => (
                <div key={g.titulo}>
                  <h3>{g.titulo}</h3>
                  <Lista items={g.pasos} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="s2 ca-corta pl">
          <div className="wrap">
            <Encabezado titulo="Qué perfiles elegir para desarrollar tu carrera farmacéutica" />
            <div className="ca-perf">
              {PERFILES_PRACTICAS.map((p) => (
                <article key={p.titulo}>
                  <h3>{p.titulo}</h3>
                  <p>{p.ideal}</p>
                  <dl>
                    <div><dt>En qué trabajarás</dt><dd>{p.areas}</dd></div>
                    <div><dt>Dónde</dt><dd>{p.empresas}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="s2 ca-corta">
          <div className="wrap ca-dos">
            <div>
              <h2>La hoja de vida para aplicar a prácticas</h2>
              <p>Una hoja de vida de práctica se centra en lo que estudiaste y en lo que puedes aprender. Incluye:</p>
              <div className="act">
                <Boton to="/hoja-de-vida">Crear mi hoja de vida</Boton>
              </div>
            </div>
            <Numerada items={HOJA_DE_PRACTICA} />
          </div>
        </section>
      </Pg>

      <section id="correo" className="in-sec in-sec--teal">
        <div className="in-wrap in-dcol">
          <div>
            <Titulo desc="Reemplaza los campos entre llaves y agrega una línea sobre el laboratorio o proyecto que más te gustó.">El correo para solicitar tu práctica</Titulo>
            <p className="in-nota">
              Para vacantes, seguimiento y entrevistas hay más textos en{' '}
              <Link className="ca-enl" to="/empleo/plantillas-de-correo-para-recursos-humanos">plantillas de correo</Link>.
            </p>
          </div>
          <CajaFormulario titulo="Tu correo">
            <div className="ca-campos">
              <label className="ca-ancho">
                Texto del correo
                <textarea value={correo} onChange={(e) => setCorreo(e.target.value)} rows={16} />
              </label>
            </div>
            <button type="button" onClick={copiar} className="ca-copiar" aria-live="polite">
              {copiado ? <><Check aria-hidden="true" />Copiado</> : <><Copy aria-hidden="true" />Copiar correo</>}
            </button>
          </CajaFormulario>
        </div>
      </section>

      <Pg>
        <section className="s2 ca-corta">
          <div className="wrap">
            <Encabezado titulo="Pasantías y becas oficiales" desc="Cada una abre la página de la entidad, con sus fechas y requisitos." />
            <Filas items={pasantiasOficiales.map((p) => ({ id: p.nombre, href: p.url, titulo: p.nombre, desc: p.resumen, meta: p.tipo }))} />
          </div>
        </section>
        <Cierre titulo="¿Aún no sabes qué área elegir?" desc="Responde tres preguntas y mira qué carreras se parecen a lo que te gusta.">
          <Boton to="/orientacion-vocacional">Hacer la orientación</Boton>
          <Boton tono="s" to="/empleo">Ir al centro de empleo</Boton>
        </Cierre>
      </Pg>
    </Pagina>
  );
}
