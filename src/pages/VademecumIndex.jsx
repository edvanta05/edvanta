import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Bean, Brain, Bug, Droplet, Droplets, FlaskConical, HeartPulse, Pill, Ribbon, Scale, ShieldPlus, Soup, Wind, Zap } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import BuscadorVademecum from '../components/vademecum/BuscadorVademecum';
import { Encabezado } from '../components/estudio';
import { Tarjeta } from '../components/estudio/portada';
import { GRUPOS_VADEMECUM, META_VADEMECUM, MONOGRAFIAS, monografiasDelGrupo } from '../data/vademecum';
import { robotsDelVademecum } from '../lib/vademecum/indexable.js';
import { simplificar } from '../lib/vademecum/buscar.js';
import { updatePageSeo } from '../utils/seo';

const EJEMPLOS = ['metformina', 'losartan', 'amoxicilina', 'semaglutida']
  .map((n) => MONOGRAFIAS.find((m) => simplificar(m.nombre) === n)).filter(Boolean);

/** Los medicamentos de la A a la Z, agrupados por su primera letra. */
const ALFABETO = [...MONOGRAFIAS]
  .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
  .reduce((letras, m) => {
    const letra = simplificar(m.nombre)[0].toUpperCase();
    const ultima = letras.at(-1);
    if (ultima?.[0] === letra) ultima[1].push(m); else letras.push([letra, [m]]);
    return letras;
  }, []);

const ICONOS = {
  'medicamentos-para-la-obesidad': Scale,
  'medicamentos-para-la-hipertension-arterial': HeartPulse,
  'medicamentos-para-la-diabetes-tipo-2': Droplet,
  'medicamentos-oncologicos-de-alto-costo': Ribbon,
  'medicamentos-para-la-dislipidemia': Activity,
  'medicamentos-anticoagulantes': Droplets,
  'antibioticos-de-uso-ambulatorio': ShieldPlus,
  'medicamentos-para-el-dolor-y-la-inflamacion': Zap,
  'medicamentos-para-el-aparato-digestivo': Soup,
  'corticoides-sistemicos': FlaskConical,
  'alergia-y-vias-respiratorias': Wind,
  'salud-mental-y-sistema-nervioso': Brain,
  'antimicoticos-antivirales-y-antiparasitarios': Bug,
  'medicamentos-para-la-enfermedad-renal-cronica': Bean,
};

const corto = (nombre) => { const t = nombre.replace(/^Medicamentos (para (la|el) )?/, '').replace(' y la i', ' e i'); return t.charAt(0).toUpperCase() + t.slice(1); };

/** Portada del vademécum: buscar primero; después, por tratamiento o de la A a la Z. */
export default function VademecumIndex() {
  useEffect(() => {
    window.scrollTo(0, 0);
    return updatePageSeo({
      title: META_VADEMECUM.titulo,
      description: META_VADEMECUM.descripcion,
      canonical: 'https://edvanta.co/vademecum',
      robots: robotsDelVademecum(),
      jsonLdId: 'vademecum',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: META_VADEMECUM.h1,
        description: META_VADEMECUM.descripcion,
        url: 'https://edvanta.co/vademecum',
        inLanguage: 'es-CO',
      },
    });
  }, []);

  return (
    <div className="es min-h-screen">
      <SiteHeader />
      <main>
        <div className="es-cab--centro">
          <Encabezado
            migas={[['Inicio', '/'], ['Vademécum']]}
            titulo={META_VADEMECUM.h1}
            texto={`${MONOGRAFIAS.length} medicamentos con dosis, seguridad, evidencia y atención farmacéutica, con sus referencias.`}
          >
            <BuscadorVademecum />
            <p className="es-ejemplos">Prueba con {EJEMPLOS.map((m) => <Link key={m.slug} to={`/vademecum/${m.slug}`}>{m.nombre}</Link>)}</p>
          </Encabezado>
        </div>
        <div className="es-ancho es-cuerpo">
          <section>
            <h2 className="es-titulo">Por tratamiento</h2>
            <ul className="es-cartas">
              {GRUPOS_VADEMECUM.map((g) => {
                const n = monografiasDelGrupo(g.slug).length;
                return <Tarjeta key={g.slug} Icono={ICONOS[g.slug] || Pill} ruta={`/vademecum/${g.slug}`} antes={g.nombre.startsWith('Medicamentos') ? 'Medicamentos:' : ''} titulo={corto(g.nombre)} datos={[n === 1 ? '1 medicamento' : `${n} medicamentos`]} />;
              })}
            </ul>
          </section>

          <section className="es-seccion">
            <h2 className="es-titulo">De la A a la Z</h2>
            <div className="es-az">
              {ALFABETO.map(([letra, suyos]) => (
                <section key={letra} aria-label={`Letra ${letra}`}>
                  <h3>{letra}</h3>
                  <ul>
                    {suyos.map((m) => <li key={m.slug}><Link to={`/vademecum/${m.slug}`}>{m.nombre}<small>{m.clase}</small></Link></li>)}
                  </ul>
                </section>
              ))}
            </div>
          </section>

          <p className="es-seccion es-nota">
            Escrito para profesionales y estudiantes de la salud con las fichas técnicas vigentes, las etiquetas de la FDA, el Código Único de Medicamentos del INVIMA y la literatura indexada en PubMed. No reemplaza la ficha técnica ni el criterio clínico. <Link to="/metodologia" className="underline">Conoce la metodología</Link>.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
