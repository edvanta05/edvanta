/**
 * ContigoEnPreparacion.jsx — espacios profesionales y operación
 *
 * Rutas reservadas para fases posteriores. No simulan agendas,
 * pacientes, pagos ni permisos: explican el estado real.
 */

import { useEffect } from 'react';
import { Clock, LockKeyhole } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import {
  Boton, EnPreparacion, HeroTexto, Migas, Pg,
} from '../../components/contigo/PacientesPg';
import { updatePageSeo } from '../../utils/seo';

export default function ContigoEnPreparacion({
  titulo = 'Espacio en preparación',
  descripcion = 'Este espacio forma parte de una fase posterior y todavía no tiene datos ni funciones activas.',
  breadcrumb = [],
}) {
  useEffect(() => {
    updatePageSeo({
      title: `${titulo} | Edvanta Contigo`,
      description: descripcion,
      canonical: 'https://edvanta.co/contigo',
      robots: 'noindex,follow',
    });
  }, [titulo, descripcion]);

  return (
    <div className="contigo-page min-h-screen bg-white">
      <SiteHeader />
      <main>
        <Pg>
          <Migas items={[{ label: 'Inicio', to: '/' }, { label: 'Edvanta Contigo', to: '/contigo' }, ...breadcrumb]} />
          <HeroTexto icono={Clock} antetitulo="Fase posterior" titulo={titulo} lead={descripcion} />
          <EnPreparacion
            icono={LockKeyhole}
            titulo="Sin datos de demostración en este espacio"
            acciones={(
              <>
                <Boton to="/contigo" tono="s">Volver a Edvanta Contigo</Boton>
                <Boton to="/contigo/red-profesional" tono="s">Ver vinculación profesional</Boton>
              </>
            )}
          >
            No mostramos pacientes, citas, notas clínicas ni métricas inventadas. Este acceso se habilitará cuando existan los permisos, la verificación profesional y la operación correspondiente.
          </EnPreparacion>
        </Pg>
      </main>
      <SiteFooter />
    </div>
  );
}
