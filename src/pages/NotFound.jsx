import { useEffect } from 'react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { Boton } from '../components/edvanta/instituciones';
import { HeroeTexto } from '../components/edvanta/piezasCatalogo';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Página no encontrada | Edvanta';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, follow';
    document.head.appendChild(meta);
    return () => {
      document.title = 'Edvanta';
      const el = document.head.querySelector('meta[name="robots"]');
      if (el) el.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans">
      <SiteHeader />
      <main className="pg">
        <HeroeTexto
          etiqueta="Error 404"
          titulo={<>Página <em>no encontrada</em></>}
          lead="La página que buscas no existe o fue movida. Revisa la dirección o busca en el sitio desde la parte de arriba."
          acciones={(
            <>
              <Boton to="/">Ir al inicio</Boton>
              <Boton to="/cursos" tono="s">Ver cursos</Boton>
              <Boton to="/articulos" tono="s">Ver artículos</Boton>
            </>
          )}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
