/**
 * ============================================================
 *  Escuela.jsx — /escuelas/:slug
 *
 *  Una sola plantilla para las cinco escuelas. Muestra, en este orden:
 *  los cursos, las áreas con su estado real, los productos y los
 *  programas vinculados.
 *
 *  En la Escuela de Salud, los dos recorridos —formación del talento
 *  humano y educación para pacientes— van separados y con su propio
 *  color: no comparten fichas, objetivos ni llamadas a la acción.
 *
 *  Una escuela sin cursos publicados no se rellena: lo dice y ofrece
 *  dejar el correo para el aviso.
 * ============================================================
 */

import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CalendarClock, MonitorPlay, Tag } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import ProductModal from '../../components/ProductModal';
import { Boton, CajaFormulario, Flecha, Titulo } from '../../components/edvanta/instituciones';
import {
  BotonMas, CargandoTarjetas, Estado, HeroeImagen, ListaAreas, NoCargo, TarjetaCurso, cuantos, useCursos,
} from '../../components/edvanta/piezasCatalogo';
import FormularioSolicitud from '../../components/formularios/FormularioSolicitud';
import { cursoEnEscuela, escuelaPorSlug } from '../../data/edvanta/escuelas';
import { PROGRAMAS } from '../../data/edvanta/programas';
import { formatoPrecio, productosDeEscuela } from '../../data/edvanta/productos';
import { updatePageSeo } from '../../utils/seo';
import { useFicha } from '../../lib/contenidoStudio';
import NotFound from '../NotFound';

const VISTA_INICIAL = 9;
const PUBLICO = { profesionales: 'Para profesionales', pacientes: 'Para pacientes y cuidadores' };

/** Un producto propio: curso en vivo, guía o kit. */
function Producto({ p, onVerKit }) {
  const datos = [
    p.modalidad && [MonitorPlay, p.modalidad],
    (p.tipo !== 'guia' || p.precio === 0) && [Tag, formatoPrecio(p.precio)],
    p.tipo === 'curso_en_vivo' && [CalendarClock, p.fechaInicio || 'Fecha de inicio por confirmar'],
  ].filter(Boolean);
  let accion;
  if (p.tipo === 'plantillas') accion = <Boton onClick={() => onVerKit(p.kit)} aria-label={`Ver el kit ${p.nombre}`}>Ver el kit</Boton>;
  else if (p.accion?.tipo === 'externo') accion = <Boton href={p.accion.href} externo>{p.accion.etiqueta}</Boton>;
  else accion = <Boton to={p.to || p.accion?.to}>{p.accion?.tipo === 'interes' ? 'Ver detalles' : (p.accion?.etiqueta || 'Ver')}</Boton>;
  return (
    <li>
      <Estado de={p.estado} />
      <div className="cat-tapa">
        <div>
          <small>{p.tipoTexto}</small>
          <h3>{p.nombre}</h3>
        </div>
        {p.portada && <img src={p.portada} alt={`Portada de «${p.nombre}»`} width="400" height="600" loading="lazy" decoding="async" />}
      </div>
      {p.dirigidoA && <p>{p.dirigidoA}</p>}
      <ul className="mt">
        {datos.map(([I, texto]) => <li key={texto}><I className="i" aria-hidden="true" />{texto}</li>)}
      </ul>
      {accion}
      {p.accion?.nota && <p className="cat-pie">{p.accion.nota}</p>}
    </li>
  );
}

export default function Escuela() {
  const { slug } = useParams();
  const escuela = useFicha('escuela', `escuelas/${slug}`, escuelaPorSlug(slug));
  const { cursos: publicados, cargando, error, recargar } = useCursos();
  const [kit, setKit] = useState(null);
  const [todos, setTodos] = useState(false);
  useEffect(() => setTodos(false), [slug]);

  const cursos = useMemo(() => {
    const deEsta = escuela ? publicados.filter((c) => cursoEnEscuela(c, escuela)) : [];
    return [...deEsta.filter((c) => c.coverUrl), ...deEsta.filter((c) => !c.coverUrl)];
  }, [publicados, escuela]);
  const productos = escuela ? productosDeEscuela(escuela.slug, 'profesionales') : [];

  useEffect(() => {
    if (!escuela) return;
    updatePageSeo({
      title: escuela.seo?.titulo || `${escuela.nombre} | Edvanta`,
      description: escuela.seo?.descripcion || escuela.resumen,
      canonical: `https://edvanta.co/escuelas/${escuela.slug}`,
    });
  }, [escuela]);

  if (!escuela) return <NotFound />;

  const programas = escuela.programas.map((p) => PROGRAMAS[p]).filter(Boolean);
  const sinCatalogo = !escuela.catalogo;
  const dosPublicos = escuela.recorridos.length > 1;

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          <HeroeImagen
            imagen={escuela.imagen}
            alt={escuela.imagenAlt}
            ficha={cursos.length > 0 ? { icono: MonitorPlay, linea: 'En el aula, a tu ritmo', destacado: cuantos(cursos.length, 'curso virtual', 'cursos virtuales') } : null}
            titulo={<>Escuela de <em>{escuela.nombre.replace(/^Escuela de /, '')}</em></>}
            talla="sm"
            lead={escuela.resumen}
            acciones={(
              <>
                {sinCatalogo ? <Boton href="#aviso">Avísame cuando abra</Boton> : <Boton href="#cursos">Ver los cursos</Boton>}
                <Boton to="/instituciones" tono="s">Para instituciones</Boton>
              </>
            )}
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Escuelas', to: '/escuelas' }, { label: escuela.corto }]}
          />

          {!sinCatalogo && (
            <section className="s2" id="cursos">
              <div className="wrap">
                <div className="s2h">
                  <h2>{escuela.tituloCursos || 'Cursos virtuales'}</h2>
                  <Boton to="/cursos" tono="s">Ver todo el catálogo</Boton>
                </div>
                <div style={{ marginTop: 40 }}>
                  {cargando ? <CargandoTarjetas /> : error ? <NoCargo que="los cursos" onReintentar={recargar} /> : cursos.length === 0 ? (
                    <div className="no0"><p>Esta escuela aún no tiene cursos virtuales publicados.</p></div>
                  ) : (
                    <>
                      <ul className="cat-gr">
                        {cursos.map((c, i) => <TarjetaCurso key={c.id} curso={c} etiqueta={c.category} hidden={!todos && i >= VISTA_INICIAL} />)}
                      </ul>
                      {!todos && cursos.length > VISTA_INICIAL && <BotonMas onClick={() => setTodos(true)}>Mostrar los {cursos.length} cursos</BotonMas>}
                    </>
                  )}
                </div>
              </div>
            </section>
          )}

          <section className="s2 te" id="areas">
            <div className="wrap">
              <div className="s2h">
                <h2>{dosPublicos ? 'Dos recorridos, dos públicos' : 'Qué abarca la escuela'}</h2>
                {!dosPublicos && escuela.recorridos[0].texto && <p>{escuela.recorridos[0].texto}</p>}
              </div>
              {dosPublicos ? (
                <div className="cat-dosrec" style={{ marginTop: 48 }}>
                  {escuela.recorridos.map((r) => (
                    <div key={r.id}>
                      <h3>{r.titulo}</h3>
                      {r.texto && <p>{r.texto}</p>}
                      <ListaAreas areas={r.areas} />
                      {r.to && <p style={{ marginTop: 24 }}><Link to={r.to} className="ul">Ir a Edvanta Contigo</Link></p>}
                    </div>
                  ))}
                </div>
              ) : <ListaAreas areas={escuela.recorridos[0].areas} />}
            </div>
          </section>

          {productos.length > 0 && (
            <section className="s2" id="productos">
              <div className="wrap">
                <div className="s2h"><h2>Cursos en vivo, guías y kits</h2></div>
                <ul className="cat-prod">
                  {productos.map((p) => <Producto key={p.slug} p={p} onVerKit={setKit} />)}
                </ul>
              </div>
            </section>
          )}

          {programas.length > 0 && (
            <section className="s2 pl" id="programas">
              <div className="wrap">
                <div className="s2h">
                  <h2>Programas de esta escuela</h2>
                  <p>Conservan su nombre y su comunidad, y forman parte de Edvanta.</p>
                </div>
                <div className="cat-prog">
                  {programas.map((p) => (
                    <Link key={p.slug} to={p.to}>
                      <img src={p.logo} alt="" width="64" height="64" loading="lazy" />
                      <div>
                        <small>{PUBLICO[p.publico]}</small>
                        <h3>{p.nombre}</h3>
                        <p>{p.texto}</p>
                      </div>
                      <Flecha />
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>

        {sinCatalogo && (
          <section id="aviso" className="in-sec in-sec--lila">
            <div className="in-wrap in-dcol in-dcol--par">
              <Titulo desc="Todavía no hay cursos publicados en esta escuela. Si te interesa, deja tu correo y te escribimos cuando abra el primero. Los servicios para empresas ya se pueden solicitar.">
                Avísame cuando abra la escuela
              </Titulo>
              <CajaFormulario>
                <FormularioSolicitud
                  tipo="interes"
                  referencia={`escuela-${escuela.slug}`}
                  roles={['quimico', 'otro_profesional', 'estudiante', 'otro']}
                  boton="Avisarme"
                  exito="Te escribiremos cuando la escuela publique su primer curso."
                  resumenWa={`Me interesa la ${escuela.nombre}.`}
                />
              </CajaFormulario>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
      {kit && <ProductModal product={kit} onClose={() => setKit(null)} />}
    </div>
  );
}
