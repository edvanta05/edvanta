import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import { setMeta } from '../utils/seo';

/**
 * Amplify Gen 3 no puede responder 404 en un sitio de una sola página: una
 * dirección que no existe recibe index.html con estado 200 (un «soft 404»
 * para Google). La página lo dice con una sola etiqueta robots en noindex
 * y sin el canonical al inicio que trae index.html.
 */
export default function NotFound() {
  useEffect(() => {
    const robots = document.head.querySelector('meta[name="robots"]');
    const robotsAntes = robots?.getAttribute('content') ?? null;
    const canonical = document.head.querySelector('link[rel="canonical"]');
    const tituloAntes = document.title;

    document.title = 'Página no encontrada | Edvanta';
    setMeta('name', 'robots', 'noindex, follow');
    canonical?.remove();

    return () => {
      document.title = tituloAntes;
      if (robotsAntes === null) document.head.querySelector('meta[name="robots"]')?.remove();
      else setMeta('name', 'robots', robotsAntes);
      if (canonical && !document.head.querySelector('link[rel="canonical"]')) document.head.appendChild(canonical);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans">
      <SiteHeader />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <p className="text-7xl font-bold text-navy-200 mb-4">404</p>
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-navy-950 mb-4">
          Página no encontrada
        </h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          La página que buscas no existe o fue movida. Revisa la URL o vuelve al inicio para explorar cursos, rutas profesionales y artículos.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="btn-teal text-sm px-6 py-2.5">
            Ir al inicio
          </Link>
          <Link to="/articulos" className="btn-secondary text-sm px-6 py-2.5">
            Ver artículos
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
