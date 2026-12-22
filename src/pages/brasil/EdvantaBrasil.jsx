/**
 * EdvantaBrasil.jsx — /br · Portada en portugués, con los tres catálogos
 * (artigos, cursos y guias) y todos sus títulos.
 */
import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, Library, ShieldCheck, Users } from 'lucide-react';
import BrasilLayout from '../../components/brasil/BrasilLayout';
import { Boton, Heroe, Icono, Pg } from '../../components/programas/Piezas';
import { BRASIL_ARTIGOS_SEMENTE, BRASIL_CURSOS, BRASIL_GUIAS } from '../../data/brasil';
import { useBrasilSeo } from '../../lib/brasil/seo';
import { trackEvent } from '../../utils/analytics';

const CATALOGOS = [
  { to: '/br/artigos', icono: BookOpen, title: 'Artigos', text: 'Saúde, medicamentos, qualidade e carreira farmacêutica em português.', itens: BRASIL_ARTIGOS_SEMENTE },
  { to: '/br/cursos', icono: GraduationCap, title: 'Cursos', text: 'Formação aplicada para a prática clínica, a indústria e a regulação.', itens: BRASIL_CURSOS },
  { to: '/br/guias', icono: Library, title: 'Guias', text: 'Materiais práticos para estudar, aplicar e revisar decisões profissionais.', itens: BRASIL_GUIAS },
];

export default function EdvantaBrasil() {
  useBrasilSeo({
    title: 'Edvanta Brasil | Educação farmacêutica em português',
    description: 'Artigos, cursos e guias em português para farmacêuticos, estudantes, pacientes e instituições no Brasil.',
    path: '/br',
    espanhol: '/',
    jsonLd: { '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: 'Edvanta Brasil', url: 'https://edvanta.co/br', parentOrganization: { '@type': 'Organization', name: 'Edvanta', url: 'https://edvanta.co' } },
  });

  return (
    <BrasilLayout>
      <main>
        <Pg>
          <Heroe
            tipo="foto"
            fondo="m"
            imagen={{
              src: '/img/inicio/rutas-de-aprendizaje.webp',
              srcSet: '/img/inicio/rutas-de-aprendizaje-1280.webp 1280w, /img/inicio/rutas-de-aprendizaje.webp 1920w',
              movil: '/img/inicio/rutas-de-aprendizaje-movil.webp',
              ancho: 1920, alto: 815, alt: 'Dois profissionais de saúde consultam uma tela na recepção de uma clínica',
            }}
            icono={GraduationCap}
            etiqueta="Edvanta Brasil"
            titulo={<>Educação farmacêutica para aprender, <em>aplicar e avançar.</em></>}
            lead="Conteúdo em português do Brasil para quem cuida de medicamentos, qualidade, pacientes e decisões regulatórias."
            acciones={(
              <>
                <Boton to="/br/cursos" onClick={() => trackEvent('brasil_cta', { destination: 'cursos' })}>Explorar cursos</Boton>
                <Boton to="/br/artigos" tono="s">Ler artigos</Boton>
              </>
            )}
            puntos={[{ icono: ShieldCheck, texto: 'Fontes verificáveis' }, { icono: Users, texto: 'Linguagem clara' }]}
          />
          <section className="s2">
            <div className="wrap">
              <ul className="pr-disc pr-disc--tres">
                {CATALOGOS.map(({ to, icono, title, text, itens }) => (
                  <li key={to}>
                    <h2><Icono de={icono} />{title}</h2>
                    <p>{text}</p>
                    <ul>
                      {itens.map((i) => <li key={i.slug}><Link to={`${to}/${i.slug}`}>{i.titulo}</Link></li>)}
                    </ul>
                    <Link className="lk" to={to} aria-label={`Ver catálogo: ${title}`}>Ver catálogo</Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </Pg>
      </main>
    </BrasilLayout>
  );
}
