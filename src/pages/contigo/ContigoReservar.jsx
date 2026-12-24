/**
 * ContigoReservar.jsx — /contigo/servicios/:slug/reservar
 *
 * La reserva de la consulta propuesta no está habilitada. La página
 * explica el servicio y recoge interés; no simula horarios, pagos ni
 * confirmaciones.
 */

import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Bell, CalendarClock, Clock, Info, ShieldCheck } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import {
  Boton, HeroTexto, Icono, ListaSi, Migas, Nota, Pg, SeccionFormulario,
} from '../../components/contigo/PacientesPg';
import FormularioSolicitud from '../../components/formularios/FormularioSolicitud';
import { servicioContigoPorSlug } from '../../data/edvanta/contigo';
import { updatePageSeo } from '../../utils/seo';
import NotFound from '../NotFound';

export default function ContigoReservar() {
  const { slug } = useParams();
  const servicio = servicioContigoPorSlug(slug);

  useEffect(() => {
    if (!servicio) return;
    updatePageSeo({
      title: `${servicio.nombre} | Reservas en preparación | Edvanta Contigo`,
      description: 'La consulta farmacéutica individual es una propuesta en preparación. No hay agenda ni pagos habilitados todavía.',
      canonical: `https://edvanta.co/contigo/servicios/${servicio.slug}/reservar`,
      robots: 'noindex,follow',
    });
  }, [servicio]);

  if (!servicio) return <NotFound />;

  return (
    <div className="contigo-page min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Pg>
          <Migas
            items={[
              { label: 'Inicio', to: '/' },
              { label: 'Edvanta Contigo', to: '/contigo' },
              { label: 'Profesionales', to: '/contigo/profesionales' },
              { label: servicio.nombre },
            ]}
          />
          <HeroTexto
            icono={Clock}
            antetitulo="En preparación"
            titulo={servicio.nombre}
            lead={servicio.descripcion}
            lado={(
              <div className="pc-caja">
                <span className="ci"><Icono de={CalendarClock} /></span>
                <h2>Qué incluiría</h2>
                <ListaSi items={servicio.incluye} />
                <p className="pc-pre">No incluye</p>
                <ul className="pc-no">
                  {servicio.noIncluye.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </div>
            )}
          >
            <Nota icono={Info} caja>
              <strong>Reservas no habilitadas.</strong> No hay profesionales verificados ni agenda publicada. {servicio.precio} es un precio de ejemplo, no un cobro activo.
            </Nota>
            <div className="act">
              <Boton href="#interes" icono={Bell}>Quiero recibir novedades</Boton>
              <Boton to="/contigo/planes" tono="s">Ver planes</Boton>
            </div>
          </HeroTexto>
        </Pg>

        <SeccionFormulario
          id="interes"
          texto={(
            <>
              <div className="s2h">
                <h2>Avísame cuando haya agenda</h2>
                <p>Déjanos tu correo si quieres conocer cuándo se habilite el acompañamiento. No reserva un cupo ni genera un cobro.</p>
              </div>
              <Nota icono={ShieldCheck}>No escribas diagnósticos, medicamentos ni resultados en este formulario público.</Nota>
            </>
          )}
        >
          <FormularioSolicitud
            tipo="interes"
            referencia={servicio.slug}
            roles={['paciente', 'cuidador', 'otro']}
            pacientes
            boton="Quiero recibir novedades"
            exito="Te escribiremos cuando la agenda esté habilitada. No se reservó ningún cupo."
            resumenWa={`Me interesa ${servicio.nombre} de Edvanta Contigo.`}
          />
        </SeccionFormulario>
      </main>
      <SiteFooter />
    </div>
  );
}
