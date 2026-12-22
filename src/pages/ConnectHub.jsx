/**
 * ============================================================
 *  /conecta — Grupos y proyectos profesionales verificados
 *
 *  Los datos vienen de /api/groups y /api/projects. El objetivo se
 *  guarda en la dirección: /conecta?tipo=study.
 * ============================================================
 */

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { UsersRound } from 'lucide-react';
import { Boton } from '../components/edvanta/instituciones';
import { Cargando, Chips, Cierre, Dos, Encabezado, Filas, HeroeSimple, Pagina, Pg, Vacio } from '../components/edvanta/carrera';
import { apiUrl } from '../config/api';
import { updatePageSeo } from '../utils/seo';

/** Objetivos del filtro. `proyectos`: los tipos de proyecto que entran en cada uno. */
const OBJETIVOS = [
  { id: 'todos', label: 'Todos', desc: 'Grupos y proyectos con responsables, alcance y reglas de participación.' },
  { id: 'study', label: 'Grupos de estudio', desc: 'Aprende con un objetivo y una carrera compartidos.' },
  { id: 'career', label: 'Gremios y asociaciones', desc: 'Organizaciones profesionales del sector farmacéutico.' },
  { id: 'project', label: 'Proyectos', desc: 'Practica habilidades con un alcance claro.', proyectos: ['practice', 'industry', 'challenge', 'innovation', 'research', 'startup'] },
  { id: 'research', label: 'Investigación', desc: 'Colaboraciones que declaran metodología y responsables.', proyectos: ['research'] },
  { id: 'entrepreneurship', label: 'Emprendimiento', desc: 'Ideas que buscan perfiles técnicos y de negocio.', proyectos: ['startup'] },
  { id: 'mentoring', label: 'Mentoría', desc: 'Espacios de acompañamiento profesional.' },
  { id: 'product_testing', label: 'Pruebas de producto', desc: 'Validaciones no clínicas de productos y herramientas.' },
];
const NOMBRES = Object.fromEntries(OBJETIVOS.map((o) => [o.id, o.label]));
const PROYECTOS = {
  practice: 'Proyecto de práctica', research: 'Proyecto de investigación', startup: 'Emprendimiento',
  industry: 'Proyecto con la industria', challenge: 'Reto', innovation: 'Proyecto de innovación',
};

export default function ConnectHub() {
  const [params, setParams] = useSearchParams();
  const pedido = params.get('tipo');
  const objetivo = OBJETIVOS.find((o) => o.id === pedido) || OBJETIVOS[0];
  const [groups, setGroups] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);

  useEffect(() => updatePageSeo({
    title: 'Conecta con objetivos profesionales | Edvanta',
    description: 'Explora grupos, proyectos, investigación, mentoría y retos organizados alrededor de metas profesionales farmacéuticas.',
    canonical: 'https://edvanta.co/conecta',
    jsonLdId: 'connect-hub',
    jsonLd: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Conecta en Edvanta', url: 'https://edvanta.co/conecta' },
  }), []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setError('');
    Promise.all([
      fetch(apiUrl('/api/groups'), { signal: controller.signal }),
      fetch(apiUrl('/api/projects'), { signal: controller.signal }),
    ]).then(async ([groupResponse, projectResponse]) => {
      if (!groupResponse.ok || !projectResponse.ok) throw new Error('No fue posible consultar los espacios verificados.');
      const [groupPayload, projectPayload] = await Promise.all([groupResponse.json(), projectResponse.json()]);
      setGroups(Array.isArray(groupPayload.data) ? groupPayload.data : []);
      setProjects(Array.isArray(projectPayload.data) ? projectPayload.data : []);
    }).catch(requestError => { if (requestError.name !== 'AbortError') setError(requestError instanceof TypeError ? 'No pudimos consultar los espacios. Revisa tu conexión e intenta de nuevo.' : requestError.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [reload]);

  const elegir = (id) => setParams(id === 'todos' ? {} : { tipo: id }, { replace: true, preventScrollReset: true });

  const espacios = useMemo(() => {
    const todos = objetivo.id === 'todos';
    return [
      ...groups.filter((g) => todos || g.group_type === objetivo.id).map((g) => ({
        id: `grupo-${g.id}`,
        href: g.join_url || undefined,
        titulo: g.name,
        desc: g.description,
        meta: [NOMBRES[g.group_type] || 'Grupo', g.country?.name].filter(Boolean).join(' · '),
      })),
      ...projects.filter((p) => todos || objetivo.proyectos?.includes(p.project_type)).map((p) => ({
        id: `proyecto-${p.id}`,
        to: '/proyectos',
        titulo: p.title,
        desc: p.description,
        meta: [PROYECTOS[p.project_type] || 'Proyecto', p.company_name].filter(Boolean).join(' · '),
      })),
    ];
  }, [groups, projects, objetivo]);

  const hayAlgo = groups.length + projects.length > 0;

  return (
    <Pagina>
      <Pg>
        <HeroeSimple
          src="/img/fotos/profesionales-estudiando-con-laptop.webp"
          ancho={1440}
          alto={811}
          foco="82% center"
          alt="Dos profesionales estudian juntos frente a un portátil en una biblioteca"
          icono={UsersRound}
          etiqueta="Conecta en Edvanta"
          talla="sm"
          titulo={<Dos a="Conecta con colegas" b="alrededor de una meta" />}
          lead="Encuentra grupos y proyectos para estudiar, practicar o investigar con otras personas del sector."
          acciones={(
            <>
              <Boton href="#espacios">Ver los espacios</Boton>
              <Boton tono="s" to="/comunidad">Ir a la comunidad</Boton>
            </>
          )}
        />

        <section id="espacios" className="s2 ca-corta">
          <div className="wrap">
            <Encabezado titulo="Grupos y proyectos abiertos" desc={objetivo.desc}>
              <Boton tono="s" to="/proyectos">Ver proyectos</Boton>
            </Encabezado>
            <Chips etiqueta="Filtrar por objetivo" opciones={OBJETIVOS} valor={objetivo.id} onCambio={elegir} />
            {loading && <Cargando texto="Cargando grupos y proyectos" />}
            {!loading && error && <Vacio accion="Reintentar" onAccion={() => setReload((v) => v + 1)}>{error}</Vacio>}
            {!loading && !error && espacios.length > 0 && <Filas items={espacios} />}
            {!loading && !error && !espacios.length && (hayAlgo
              ? <Vacio accion="Ver todos los espacios" onAccion={() => elegir('todos')}>Todavía no hay espacios abiertos con ese objetivo.</Vacio>
              : <Vacio accion="Crear mi perfil" to="/cuenta?modo=registro">Todavía no hay espacios abiertos. Puedes preparar tu perfil mientras tanto.</Vacio>)}
          </div>
        </section>

        <Cierre titulo="¿Prefieres conversar por WhatsApp?" desc="En la comunidad de químicos farmacéuticos compartes dudas, vacantes y experiencias.">
          <Boton to="/comunidad">Conocer la comunidad</Boton>
        </Cierre>
      </Pg>
    </Pagina>
  );
}
