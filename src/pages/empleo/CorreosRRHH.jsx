/**
 * ============================================================
 *  /empleo/plantillas-de-correo-para-recursos-humanos
 *
 *  Herramienta: la persona llena sus datos una vez y las cinco
 *  plantillas quedan listas para copiar o abrir en su correo.
 * ============================================================
 */

import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Mail, MonitorSmartphone, Send } from 'lucide-react';
import { Boton, CajaFormulario, Titulo } from '../../components/edvanta/instituciones';
import { Cierre, Dos, Encabezado, HeroeSimple, Lista, Pagina, Pg } from '../../components/edvanta/carrera';
import { CAMPOS_CORREO, PLANTILLAS_CORREO } from '../../data/empleo/correos';
import { updatePageSeo } from '../../utils/seo';

const REGLAS = [
  'Escribe el nombre del cargo exactamente como está en la publicación.',
  'Adjunta la hoja de vida en PDF, nombrada Nombre-Apellido-Cargo.pdf.',
  'Envía en horario laboral, de martes a jueves si puedes elegir.',
  'Haz un solo seguimiento por vacante.',
];

const GUARDADO = 'edvanta_datos_correo';

/** Reemplaza {CAMPO} por lo escrito; si está vacío deja la marca visible. */
const aplicar = (texto, datos) =>
  texto.replace(/\{([A-Z_]+)\}/g, (marca, clave) => (datos[clave]?.trim() ? datos[clave].trim() : marca));

function Plantilla({ plantilla, datos }) {
  const [copiado, setCopiado] = useState(false);
  const asunto = useMemo(() => aplicar(plantilla.asunto, datos), [plantilla, datos]);
  const cuerpo = useMemo(() => aplicar(plantilla.cuerpo, datos), [plantilla, datos]);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(`Asunto: ${asunto}\n\n${cuerpo}`);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch { /* portapapeles no disponible */ }
  };

  const mailto = `mailto:?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

  return (
    <article className="ca-cop">
      <h3>{plantilla.titulo}</h3>
      <p>{plantilla.cuando}</p>
      <p className="ca-asunto"><b>Asunto:</b> {asunto}</p>
      <pre>{cuerpo}</pre>
      <div className="ca-bcs">
        <button type="button" className="ca-bc" onClick={copiar} aria-label={`Copiar: ${plantilla.titulo}`}>
          {copiado ? <><Check className="i" aria-hidden="true" />Copiado</> : <><Copy className="i" aria-hidden="true" />Copiar</>}
        </button>
        <a className="ca-bc" href={mailto} aria-label={`Abrir en mi correo: ${plantilla.titulo}`}><Send className="i" aria-hidden="true" />Abrir en mi correo</a>
      </div>
    </article>
  );
}

export default function CorreosRRHH() {
  const [datos, setDatos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(GUARDADO) || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    updatePageSeo({
      title: 'Plantillas de correo para recursos humanos | Edvanta',
      description: 'Cinco correos listos para postular, insistir con elegancia, agradecer una entrevista y pedir un referido en el sector farmacéutico.',
      canonical: 'https://edvanta.co/empleo/plantillas-de-correo-para-recursos-humanos',
      jsonLdId: 'empleo-correos',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Plantillas de correo para recursos humanos',
        url: 'https://edvanta.co/empleo/plantillas-de-correo-para-recursos-humanos',
      },
    });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(GUARDADO, JSON.stringify(datos));
    } catch { /* almacenamiento no disponible */ }
  }, [datos]);

  const set = (k) => (e) => setDatos((prev) => ({ ...prev, [k]: e.target.value }));
  const completos = CAMPOS_CORREO.filter((c) => datos[c.key]?.trim()).length;

  return (
    <Pagina>
      <Pg>
        <HeroeSimple
          migas={[{ label: 'Empleo', to: '/empleo' }, { label: 'Plantillas de correo' }]}
          src="/img/empleo/escribiendo-correo-postulacion.webp"
          ancho={1440}
          alto={1080}
          alt="Química farmacéutica escribe en su portátil un correo de postulación"
          icono={Mail}
          etiqueta="Plantillas de correo"
          talla="sm"
          titulo={<Dos a="El correo que acompaña" b="tu hoja de vida" />}
          lead="Llena tus datos una vez y las cinco plantillas quedan listas: postulación, postulación espontánea, seguimiento, agradecimiento y referido."
          acciones={(
            <>
              <Boton href="#datos">Completar mis datos</Boton>
              <Boton tono="s" href="#plantillas">Ver las plantillas</Boton>
            </>
          )}
          puntos={[
            { icono: Copy, texto: `${PLANTILLAS_CORREO.length} correos para copiar` },
            { icono: MonitorSmartphone, texto: 'Tus datos se quedan en este navegador' },
          ]}
        />
      </Pg>

      <section id="datos" className="in-sec in-sec--teal">
        <div className="in-wrap in-dcol">
          <div>
            <Titulo desc="Se guardan solo en este navegador y se aplican a todas las plantillas de abajo.">Escríbelos una vez</Titulo>
            <p className="in-nota" role="status">{completos} de {CAMPOS_CORREO.length} campos completos.</p>
          </div>
          <CajaFormulario titulo="Tus datos">
            <div className="ca-campos">
              {CAMPOS_CORREO.map((c) => (
                <label key={c.key}>
                  {c.label}
                  <input value={datos[c.key] || ''} onChange={set(c.key)} placeholder={c.placeholder} />
                </label>
              ))}
            </div>
            {completos > 0 && <button type="button" className="ca-borrar" onClick={() => setDatos({})}>Borrar mis datos</button>}
          </CajaFormulario>
        </div>
      </section>

      <Pg>
        <section id="plantillas" className="s2 ca-corta">
          <div className="wrap">
            <Encabezado titulo="Cinco correos para todo el proceso" desc="Revisa el texto antes de enviarlo y ajústalo a tu forma de hablar." />
            <div className="ca-copg">
              {PLANTILLAS_CORREO.map((p) => <Plantilla key={p.id} plantilla={p} datos={datos} />)}
            </div>
          </div>
        </section>
        <section className="s2 ca-corta pl">
          <div className="wrap ca-dos ca-dos--centro">
            <div>
              <h2>Antes de enviar</h2>
              <Lista items={REGLAS} />
            </div>
            <img
              className="ca-foto-sup"
              src="/img/empleo/ejemplo-correo-postulacion.webp"
              width="1440"
              height="810"
              loading="lazy"
              alt="Correo de postulación en pantalla: asunto con el cargo, mensaje breve y la hoja de vida adjunta en PDF"
            />
          </div>
        </section>
        <Cierre titulo="¿Ya tienes la hoja de vida?" desc="Ármala con formato ATS, mira tu puntaje y descárgala en PDF.">
          <Boton to="/hoja-de-vida">Crear mi hoja de vida</Boton>
          <Boton tono="s" to="/empleo/ofertas-para-quimicos-farmaceuticos">Ver vacantes</Boton>
        </Cierre>
      </Pg>
    </Pagina>
  );
}
