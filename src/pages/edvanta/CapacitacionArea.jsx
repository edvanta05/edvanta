import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { BookOpen, Building2, Layers, MonitorPlay, Sparkles } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import { Boton } from '../../components/edvanta/instituciones';
import {
  DosTonos, Enlaces, HeroeImagen, Pasos, Preguntas, Puntos, Solicitud,
} from '../../components/edvanta/piezasCatalogo';
import FormularioCapacitacion from '../../components/formularios/FormularioCapacitacion';
import {
  CATEGORIAS_CAPACITACION, ENTREGABLES_GENERALES, MODALIDADES, PROCESO_PROPUESTA,
  areaPorSlug, areasRelacionadas,
} from '../../data/edvanta/capacitacion';
import { updatePageSeo } from '../../utils/seo';
import { metaDeArea } from '../../lib/seo/titulos';
import NotFound from '../NotFound';

const ICONOS_MODALIDAD = { live: MonitorPlay, aula: BookOpen, mix: Layers, design: Sparkles };

export default function CapacitacionArea() {
  const { slug } = useParams();
  const area = areaPorSlug(slug);

  useEffect(() => {
    if (!area) return;
    updatePageSeo({
      title: metaDeArea(area).titulo,
      description: metaDeArea(area).descripcion,
      canonical: `https://edvanta.co/empresas/${area.slug}`,
      image: `https://edvanta.co${area.imagen}`,
      keywords: ['capacitación farmacéutica', area.nombre, 'formación para empresas'],
    });
  }, [area]);

  if (!area) return <NotFound />;

  const categoria = CATEGORIAS_CAPACITACION[area.categoria];
  const relacionadas = areasRelacionadas(area);
  const highlight = area.heroTitle.includes(area.nombre) ? area.nombre : undefined;

  const enfocarAreas = () => {
    document.getElementById('solicitar-propuesta')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start',
    });
    window.setTimeout(() => document.getElementById('areas-capacitacion')?.focus(), 450);
  };

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          <HeroeImagen
            // Las portadas de ruta llevan texto: esas no se recortan.
            forma={area.imagen.startsWith('/img/rutas/') ? 'portada' : ''}
            imagen={area.imagen}
            alt={area.imagenAlt}
            icono={Building2}
            etiqueta={categoria.etiqueta}
            titulo={<DosTonos texto={area.heroTitle} violeta={highlight} />}
            talla="sm"
            lead={area.heroLead}
            acciones={(
              <>
                <Boton href="#solicitar-propuesta">Solicitar capacitación</Boton>
                <button type="button" className="bt s" onClick={enfocarAreas}>Agregar otra área<i aria-hidden="true"><Layers className="i" /></i></button>
              </>
            )}
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Instituciones', to: '/instituciones' }, { label: area.nombre }]}
          />

          <section className="s2">
            <div className="wrap cat-dosrec">
              <div>
                <div className="s2h">
                  <h2>Qué puede resolver {area.nombre} en tu equipo</h2>
                  <p>{area.intro}</p>
                </div>
              </div>
              <div>
                <Puntos items={area.retos || []} />
                <p className="in-nota in-nota--lila">No es un curso con fecha y cupo publicados. Es una propuesta que se diseña contigo y se detalla antes de empezar.</p>
              </div>
            </div>
          </section>

          <section className="s2 te" id="organizaciones">
            <div className="wrap">
              <div className="s2h">
                <h2>A quién sirve</h2>
                <p>La formación se adapta al nivel de responsabilidad de cada grupo y al tipo de operación.</p>
              </div>
              <div className="cat-pares cat-pares--ancho">
                <div><h3 className="cat-h3">Organizaciones</h3><Puntos items={area.organizaciones} /></div>
                <div id="perfiles"><h3 className="cat-h3">Perfiles</h3><Puntos items={area.dirigidoA} /></div>
              </div>
            </div>
          </section>

          <section className="s2 cat-temas">
            <div className="wrap">
              <div className="s2h">
                <h2>Temas que se pueden trabajar</h2>
                <p>Estos ejes son orientativos. En la propuesta se seleccionan, profundizan y ordenan según la necesidad de {area.nombre}.</p>
              </div>
              <ul>{area.ejes.map((e) => <li key={e.titulo}><h3>{e.titulo}</h3><p>{e.desc}</p></li>)}</ul>
            </div>
          </section>

          <section className="s2 pl">
            <div className="wrap cat-dosrec">
              <div className="s2h">
                <h2>Qué busca fortalecer</h2>
                <p>Son capacidades que la formación puede ayudar a desarrollar. El nivel alcanzado depende del punto de partida, la práctica y el alcance acordado; no se garantiza un resultado individual.</p>
              </div>
              <Puntos items={area.competencias} />
            </div>
          </section>

          <Pasos
            id="ruta"
            titulo="Una secuencia posible"
            desc="Así podría organizarse el trabajo con un equipo. La propuesta adaptable define el número de encuentros, los temas y las actividades según el tiempo disponible."
            pasos={area.ruta.map((p) => ({ titulo: p.titulo, texto: p.desc }))}
            pie="Ruta orientativa y adaptable. No implica una duración, un número de sesiones ni una fecha confirmada."
          />

          <section className="s2 te">
            <div className="wrap">
              <div className="s2h">
                <h2>Cómo puede desarrollarse</h2>
                <p>La modalidad se elige con la organización. Los entregables se detallan en la propuesta escrita.</p>
              </div>
              <ul className="cat-mod">
                {MODALIDADES.map((m) => {
                  const Icono = ICONOS_MODALIDAD[m.icono] || MonitorPlay;
                  return <li key={m.titulo}><span className="ci"><Icono className="i" aria-hidden="true" /></span><h3>{m.titulo}</h3><p>{m.desc}</p></li>;
                })}
              </ul>
              <h3 className="cat-h3">Entregables que se pueden incluir</h3>
              <Puntos items={ENTREGABLES_GENERALES} dos />
            </div>
          </section>

          <Pasos
            titulo="Cómo se define el alcance"
            desc="La propuesta se construye con información concreta. No hay compromiso hasta que la organización decida."
            pasos={PROCESO_PROPUESTA.map((p) => ({ titulo: p.titulo, texto: p.desc }))}
          />
        </div>

        <Preguntas titulo={`Dudas sobre ${area.nombre}`} items={area.faq} />

        {relacionadas.length > 0 && (
          <div className="pg">
            <Enlaces
              titulo="Otras áreas que pueden complementar la propuesta"
              items={relacionadas.map((r) => ({ to: `/empresas/${r.slug}`, icono: Building2, titulo: r.nombre, desc: r.resumen }))}
            />
          </div>
        )}

        <Solicitud
          titulo="Hablemos de tu equipo"
          desc="El área ya está preseleccionada. Puedes agregar otras áreas, perfiles y la información que ayude a preparar una propuesta útil."
          nota={<>Área de origen: <strong>{area.nombre}</strong>. Si tu organización necesita formación en varios frentes, no hace falta enviar solicitudes separadas.</>}
          caja="Solicitar capacitación en esta área"
          formulario={<FormularioCapacitacion key={area.slug} areaInicial={area.slug} boton="Solicitar capacitación en esta área" />}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
