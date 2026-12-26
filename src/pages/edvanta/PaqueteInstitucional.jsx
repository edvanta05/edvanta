import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookOpen, Building2, ClipboardList, HeartPulse, Layers, PackageCheck, Sparkles, Users } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { Boton } from '../../components/edvanta/instituciones';
import {
  DosTonos, Enlaces, Estado, HeroeImagen, Pasos, Preguntas, Puntos, Solicitud,
} from '../../components/edvanta/piezasCatalogo';
import FormularioCapacitacion from '../../components/formularios/FormularioCapacitacion';
import {
  ENTREGABLES_GENERALES, PROCESO_PROPUESTA, areaPorSlug,
} from '../../data/edvanta/capacitacion';
import { PAQUETES, paquetePorSlug, paqueteTo } from '../../data/edvanta/servicios';
import { waLink } from '../../config/links';
import { updatePageSeo } from '../../utils/seo';
import { metaDePaquete } from '../../lib/seo/titulos';
import NotFound from '../NotFound';

const ICONOS_PAQUETE = {
  'equipo-que-cuida': Users,
  'programa-a-pacientes': Sparkles,
  'biblioteca-contigo': BookOpen,
  'comunicacion-con-evidencia': PackageCheck,
};

export default function PaqueteInstitucional() {
  const { slug } = useParams();
  const paquete = paquetePorSlug(slug);

  useEffect(() => {
    if (!paquete) return;
    updatePageSeo({
      title: metaDePaquete(paquete).titulo,
      description: metaDePaquete(paquete).descripcion,
      canonical: `https://edvanta.co${paqueteTo(paquete.slug)}`,
      image: `https://edvanta.co${paquete.imagen}`,
      keywords: [paquete.nombre, 'capacitación para instituciones', 'Edvanta'],
    });
  }, [paquete]);

  if (!paquete) return <NotFound />;

  const Icono = ICONOS_PAQUETE[paquete.slug] || Layers;
  const relacionados = (paquete.areasRelacionadas || []).map(areaPorSlug).filter(Boolean);
  const otros = PAQUETES.filter((p) => p.slug !== paquete.slug);

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          <HeroeImagen
            imagen={paquete.imagen}
            alt={paquete.imagenAlt}
            ficha={{ icono: ClipboardList, linea: 'Bajo propuesta', destacado: 'Alcance según necesidades' }}
            icono={Icono}
            etiqueta={paquete.lema}
            titulo={<DosTonos texto={paquete.heroTitle || paquete.nombre} violeta={paquete.heroTitle?.includes(paquete.nombre) ? paquete.nombre : undefined} />}
            talla="sm"
            lead={paquete.heroLead || paquete.necesidad}
            acciones={(
              <>
                <Boton href="#solicitar-propuesta">Solicitar propuesta</Boton>
                <Boton href={waLink(`Hola, equipo Edvanta. Quiero conversar sobre ${paquete.nombre} para mi institución.`)} externo tono="s">Conversar por WhatsApp</Boton>
              </>
            )}
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Instituciones', to: '/instituciones' }, { label: 'Paquetes', to: '/instituciones#paquetes' }, { label: paquete.nombre }]}
          />

          <section className="s2">
            <div className="wrap cat-dosrec">
              <div>
                <div className="s2h">
                  <h2>La necesidad que atiende</h2>
                  <p>{paquete.necesidad}</p>
                </div>
                {paquete.intro && <p className="cat-parrafo">{paquete.intro}</p>}
                <p className="in-nota in-nota--lila"><strong>Resultado que busca habilitar.</strong> {paquete.resultado}</p>
              </div>
              <div id="destinatarios">
                <h2 className="cat-h3">A quién está dirigido</h2>
                <Puntos items={paquete.destinatarios} />
                <p className="cat-parrafo">{paquete.publico}</p>
              </div>
            </div>
          </section>

          <section className="s2 te" id="incluye">
            <div className="wrap">
              <div className="s2h">
                <h2>Qué puede recibir la institución</h2>
                <p>El alcance y el valor se definen en la propuesta. {paquete.alcance}</p>
              </div>
              <div className="cat-pares cat-pares--ancho">
                <div>
                  <h3 className="cat-h3">Qué incluye</h3>
                  <Puntos items={paquete.entregables} />
                  {paquete.aclaracion && <p className="in-nota">{paquete.aclaracion}</p>}
                </div>
                <div>
                  <h3 className="cat-h3">Modalidad</h3>
                  <p className="cat-parrafo">{paquete.modalidad}</p>
                  {!paquete.paraPacientes && (
                    <>
                      <h3 className="cat-h3 cat-h3--otra">Entregables generales que se pueden sumar</h3>
                      <Puntos items={ENTREGABLES_GENERALES} />
                      <p className="cat-parrafo">Se incluyen según el alcance acordado, no automáticamente.</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>

          {paquete.niveles && (
            <section className="s2" id="niveles">
              <div className="wrap">
                <div className="s2h">
                  <h2>Elige hasta dónde acompañar</h2>
                  <p>{paquete.notaNiveles}</p>
                </div>
                <ol className="cat-niveles">
                  {paquete.niveles.map((n) => (
                    <li key={n.nombre}>
                      <Estado de={n.estado} />
                      <h3 className="cat-h3">{n.nombre}</h3>
                      <p>{n.texto}</p>
                      <p><strong>{n.para}</strong></p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          )}

          {paquete.recorrido && <Pasos id="recorrido" titulo="Cómo funciona el programa" pasos={paquete.recorrido} />}

          {paquete.muestra && (
            <Enlaces
              id="muestra"
              titulo="Pruébalo como paciente"
              desc="Recorre una guía antes de pedir la propuesta."
              items={[{ ...paquete.muestra, icono: HeartPulse }]}
            />
          )}

          {paquete.limites && (
            <section className="s2 te" id="limites">
              <div className="wrap">
                <div className="s2h">
                  <h2>Lo que el programa no hace</h2>
                  <p>Estos límites protegen al paciente y a tu institución.</p>
                </div>
                <Puntos items={paquete.limites} dos />
              </div>
            </section>
          )}

          <Pasos
            titulo="De la conversación a la propuesta"
            desc="No hay compromiso hasta que la institución reciba y revise la propuesta escrita."
            pasos={PROCESO_PROPUESTA.map((p) => ({ titulo: p.titulo, texto: p.desc }))}
          />
        </div>

        <Preguntas titulo={`Dudas sobre ${paquete.nombre}`} items={paquete.faq} />

        <div className="pg">
          <Enlaces
            titulo="Áreas que pueden complementarlo"
            boton={<Boton to="/instituciones#catalogo" tono="s">Explorar áreas de capacitación</Boton>}
            items={relacionados.map((a) => ({ to: `/empresas/${a.slug}`, icono: Building2, titulo: a.nombre, desc: a.resumen }))}
          />
          <Enlaces
            tono="cat-liso"
            titulo="Otros paquetes"
            items={otros.map((p) => ({ to: paqueteTo(p.slug), icono: ICONOS_PAQUETE[p.slug] || Layers, titulo: p.nombre, desc: p.lema }))}
          />
        </div>

        <Solicitud
          titulo={`Cotiza ${paquete.nombre} para tu institución`}
          desc={paquete.paraPacientes
            ? 'Cuéntanos la condición, cuántos pacientes son y qué deberían entender mejor. No envíes datos de pacientes.'
            : 'El paquete ya está seleccionado. Puedes agregar áreas o perfiles para que la propuesta refleje la necesidad completa de tu organización.'}
          nota={<>Paquete de origen: <strong>{paquete.nombre}</strong>. ¿Necesitas conocer otra alternativa? <Link to="/instituciones#paquetes" className="in-enl">Compara los paquetes</Link>.</>}
          caja="Solicitar propuesta"
          formulario={<FormularioCapacitacion key={paquete.slug} paqueteInicial={paquete.slug} boton="Solicitar propuesta" />}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
