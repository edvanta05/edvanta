/**
 * ============================================================
 *  BibliotecaHome.jsx — Inicio de edvanta.co (profesionales)
 *
 *  Diseño aprobado por la dueña el 20-dic-2026 (Edvanta_Landing.html):
 *
 *   1. Encabezado con «Explorar», el buscador y el Aula virtual.
 *   2. Héroe «Impulsa tu carrera farmacéutica» (o el inicio del
 *      estudiante, con sus cursos, si ya entró).
 *   3. Beneficios: primera unidad gratis, 100 % online, casos
 *      prácticos y certificado verificable con QR.
 *   4. Cursos destacados con la portada de siempre de cada curso.
 *   5. Escuelas, preguntas frecuentes y pie.
 *
 *  Las guías, los artículos y las rutas siguen en sus páginas y en el
 *  menú «Explorar». El HTML estático para los buscadores lo arma
 *  scripts/lib/enlaces-del-inicio.mjs con el mismo título y textos.
 * ============================================================
 */

import { useEffect, useState } from 'react';
import EncabezadoInicio from '../components/inicio/EncabezadoInicio';
import {
  Beneficios, ComoFunciona, CursosDestacados, EscuelasInicio, HeroInicio, PieInicio, PreguntasFrecuentes,
} from '../components/inicio/PiezasInicio';
import '../components/inicio/inicio.css';
import InicioEstudiante from '../components/InicioEstudiante';
import { BotonWhatsAppFlotante } from '../components/edvanta/embudo';
import { useCursosConPortada } from '../components/edvanta/catalogo';
import { useAuth } from '../context/AuthContext';
import { PREGUNTAS_INICIO, respuestaEnTexto } from '../data/edvanta/inicio';
import { trackEvent } from '../utils/analytics';
import { updatePageSeo } from '../utils/seo';

export const SEO_DEL_INICIO = {
  title: 'Edvanta | Cursos de farmacia online con certificado',
  description: 'Cursos online para químicos farmacéuticos, regentes y auxiliares de farmacia: BPM, INVIMA, farmacoterapia. Primera unidad gratis y certificado verificable.',
};

const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: PREGUNTAS_INICIO.map((q) => ({
    '@type': 'Question',
    name: q.pregunta,
    acceptedAnswer: { '@type': 'Answer', text: respuestaEnTexto(q.partes) },
  })),
};

export default function BibliotecaHome() {
  const { user, profile: cuenta } = useAuth();
  // El nombre de pila basta para saludar; el completo ocupa dos renglones.
  const nombreCorto = String(cuenta?.full_name || user?.user_metadata?.full_name || '')
    .trim().split(/\s+/)[0] || null;

  const { cargando, cursos } = useCursosConPortada('profesionales');
  const [guia, setGuia] = useState(false);

  useEffect(() => updatePageSeo({
    ...SEO_DEL_INICIO,
    canonical: 'https://edvanta.co/',
    jsonLd: FAQ_JSON_LD,
    jsonLdId: 'inicio-faq',
  }), []);

  const verComoFunciona = () => { setGuia(true); trackEvent('como_funciona_abierto', { origen: 'inicio' }); };

  return (
    <div className="inicio min-h-screen">
      <a href="#principal" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:rounded focus:bg-white focus:p-3">Ir al contenido</a>
      <EncabezadoInicio cursos={cursos} />
      <main id="principal">
        {/* Quien ya entró abre el inicio con sus cursos. */}
        {user ? <InicioEstudiante nombre={nombreCorto} /> : <HeroInicio alVerComoFunciona={verComoFunciona} />}
        <Beneficios />
        <CursosDestacados cursos={cursos} cargando={cargando} />
        <EscuelasInicio />
        <PreguntasFrecuentes />
      </main>
      <PieInicio />
      <BotonWhatsAppFlotante />
      <ComoFunciona abierto={guia} alCerrar={() => setGuia(false)} />
    </div>
  );
}
