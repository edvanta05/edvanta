/**
 * /presentacion?p=<clave>&n=<diapositiva>: una presentación de la clase en
 * su propia pestaña, más grande. La deja lista el botón «Abrir» de la
 * clase (Presentacion.jsx) en localStorage; esta página no pide nada al
 * servidor y no se indexa.
 */
import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Presentacion, { leerParaAbrir } from '../components/experiencia/Presentacion';
import { prepararVoz, soltarVoz } from '../components/clase/modos/voz';
import { setMeta } from '../utils/seo';
import '../styles/edvanta-sitio.css';

export default function PresentacionAparte() {
  const [params] = useSearchParams();
  const clave = params.get('p');
  const paquete = useMemo(() => leerParaAbrir(clave), [clave]);
  const inicio = Math.max(0, (Number.parseInt(params.get('n'), 10) || 1) - 1);

  useEffect(() => {
    document.title = paquete ? `${paquete.titulo.replaceAll('**', '')} · Edvanta` : 'Presentación · Edvanta';
    setMeta('name', 'robots', 'noindex,nofollow');
  }, [paquete]);

  // Con el audio de la clase, las láminas también siguen la voz aquí.
  useEffect(() => {
    const a = paquete?.audio;
    if (!a?.clave || !a.pista?.url) return undefined;
    prepararVoz(a.clave, a.pista);
    return soltarVoz;
  }, [paquete]);

  return (
    <main className="pg c-dk-pagina" style={{ minHeight: '100dvh', background: '#152d60', padding: '16px' }}>
      {paquete ? (
        <Presentacion presentacion={paquete} imagenes={paquete.imagenes || {}} figuras={paquete.figuras || []} mapa={paquete.mapa || null} referencias={paquete.referencias || {}} aparte inicio={inicio} />
      ) : (
        <div style={{ maxWidth: 560, margin: '12vh auto 0', background: '#fff', borderRadius: 24, padding: '28px 30px' }}>
          <h1 style={{ font: '700 24px/1.25 Manrope,sans-serif', margin: 0 }}>Esta presentación ya no está en este navegador</h1>
          <p style={{ marginTop: 12 }}>Vuelve a la clase y pulsa «Abrir» en la presentación. Se guarda en este navegador durante una semana.</p>
        </div>
      )}
    </main>
  );
}
