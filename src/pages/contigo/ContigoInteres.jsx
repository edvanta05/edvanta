/**
 * ContigoInteres.jsx — /contigo/:ruta (antes /contigo/:ruta/interes)
 *
 * Lista de interés de una ruta todavía no abierta. No simula
 * herramientas, agenda, profesionales ni precios: recoge el permiso
 * de contacto por el canal real de solicitudes.
 */

import { useEffect } from 'react';
import { Navigate, useLocation, useParams } from 'react-router-dom';
import { Bell, Clock, HeartPulse, Info, ShieldCheck } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import {
  Boton, HeroTexto, Migas, Nota, Pg, SeccionFormulario,
} from '../../components/contigo/PacientesPg';
import FormularioSolicitud from '../../components/formularios/FormularioSolicitud';
import { rutaContigoAntigua, rutaContigoPorSlug } from '../../data/edvanta/contigo';
import { updatePageSeo } from '../../utils/seo';
import NotFound from '../NotFound';

/** Direcciones antiguas dentro de la app; desde fuera responde la 301 del servidor. */
export function ContigoInteresAntiguo() {
  const { ruta: valor } = useParams();
  const { search } = useLocation();
  const ruta = rutaContigoAntigua(valor);
  return ruta ? <Navigate to={`${ruta.to}${search}`} replace /> : <NotFound />;
}

export default function ContigoInteres() {
  const { ruta: slug } = useParams();
  const ruta = rutaContigoPorSlug(slug);

  useEffect(() => {
    if (!ruta || ruta.estado === 'disponible') return;
    updatePageSeo({
      title: `${ruta.condicion}: ruta en preparación | Edvanta Contigo`,
      description: `Conoce la propuesta de la ruta ${ruta.nombre} y deja tu interés. Todavía no tiene fecha, herramientas ni servicios habilitados.`,
      canonical: `https://edvanta.co/contigo/${ruta.slug}`,
      robots: 'noindex,follow',
    });
  }, [ruta]);

  if (!ruta) return <NotFound />;
  if (ruta.estado === 'disponible') return <Navigate to={`/contigo/${ruta.slug}`} replace />;

  return (
    <div className="contigo-page min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Pg>
          <Migas
            items={[
              { label: 'Inicio', to: '/' },
              { label: 'Edvanta Contigo', to: '/contigo' },
              { label: 'Rutas', to: '/contigo/rutas' },
              { label: ruta.nombre },
            ]}
          />
          <HeroTexto
            icono={Clock}
            antetitulo="En preparación"
            titulo={<>{ruta.nombre}: <em>una ruta en preparación</em></>}
            lead={ruta.texto}
          >
            <Nota icono={Info} caja>
              <strong>Todavía no está abierta.</strong> No hay fecha, herramientas, profesionales ni precios confirmados para esta ruta. Dejar tu interés no reserva un cupo ni genera un cobro.
            </Nota>
            <div className="act">
              <Boton href="#novedades" icono={Bell}>Recibir novedades</Boton>
              <Boton to="/contigo/rutas" tono="s">Ver las otras rutas</Boton>
            </div>
          </HeroTexto>
        </Pg>

        <SeccionFormulario
          id="novedades"
          texto={(
            <div className="s2h">
              <h2>Recibe novedades de esta ruta</h2>
              <p>Usaremos tu correo para avisarte cuando la ruta abra. No compartimos tus datos ni los usamos para diagnóstico.</p>
            </div>
          )}
        >
          <FormularioSolicitud
            key={ruta.slug}
            tipo="interes"
            referencia={ruta.id}
            roles={['paciente', 'cuidador', 'otro']}
            pacientes
            boton="Quiero recibir novedades"
            exito={`Te escribiremos cuando ${ruta.nombre} tenga novedades reales.`}
            resumenWa={`Me interesa la ruta ${ruta.nombre} de Edvanta Contigo.`}
          />
        </SeccionFormulario>

        <Pg>
          <section className="s2 mn pc-dos">
            <div className="wrap">
              <div className="s2h">
                <h2>Mientras la ruta se prepara</h2>
                <p>Puedes empezar con lo que ya existe.</p>
              </div>
              <ul>
                <li>
                  <h3>Salud tiroidea</h3>
                  <p>Guías, contenido educativo, comunidad y herramientas privadas de Feliz Sin Tiroides.</p>
                  <div className="act">
                    <Boton to="/contigo/tiroides" icono={HeartPulse}>Entrar a la ruta abierta</Boton>
                  </div>
                </li>
                <li>
                  <h3>Sin datos de salud aquí</h3>
                  <p>No escribas diagnósticos, medicamentos ni resultados en formularios públicos. La información clínica se comparte en el espacio privado cuando el servicio esté habilitado.</p>
                  <Nota icono={ShieldCheck}>Si tienes una urgencia, acude a un servicio de salud.</Nota>
                </li>
              </ul>
            </div>
          </section>
        </Pg>
      </main>
      <SiteFooter />
    </div>
  );
}
