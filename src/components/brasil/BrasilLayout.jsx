/**
 * Encabezado y pie de Edvanta Brasil (/br), en portugués. Es el mismo
 * dibujo del sitio en claro: logotipo, una línea de navegación y el
 * enlace a Edvanta en español. Estilos: .prb- en edvanta-programas.css.
 */
import { Link, useLocation } from 'react-router-dom';
import { Globe2, Mail } from 'lucide-react';
import { BRASIL_NAV } from '../../data/brasil';
import '../../styles/edvanta-programas.css';

export default function BrasilLayout({ children }) {
  const { pathname } = useLocation();
  const atual = (to) => (pathname === to ? 'page' : pathname.startsWith(`${to}/`) ? 'true' : undefined);

  return (
    <div className="min-h-screen bg-white">
      <header className="prb-cab">
        <div className="prb-cab__in">
          <span className="prb-marca">
            <Link to="/" aria-label="Edvanta, ir para a página inicial"><img src="/img/logo-edvanta.png" alt="" width="931" height="512" /></Link>
            <Link to="/br" className="prb-marca__pais" aria-label="Edvanta Brasil, início">Brasil</Link>
          </span>
          <nav aria-label="Edvanta Brasil">
            {BRASIL_NAV.map((item) => <Link key={item.to} to={item.to} aria-current={atual(item.to)}>{item.label}</Link>)}
          </nav>
          <Link to="/" className="prb-es" lang="es" hrefLang="es-CO"><Globe2 aria-hidden="true" />Español</Link>
        </div>
      </header>
      {children}
      <footer className="prb-pie">
        <div>
          <div>
            <span className="prb-marca">
              <Link to="/" aria-label="Edvanta, ir para a página inicial"><img src="/img/logo-edvanta.png" alt="" width="931" height="512" loading="lazy" /></Link>
              <Link to="/br" className="prb-marca__pais" aria-label="Edvanta Brasil, início">Brasil</Link>
            </span>
            <p>Educação farmacêutica em português para profissionais, estudantes, pacientes e instituições. Conteúdo educacional; não substitui avaliação clínica ou orientação regulatória oficial.</p>
          </div>
          <ul>
            {BRASIL_NAV.map((item) => <li key={item.to}><Link to={item.to}>{item.label}</Link></li>)}
            <li><a href="mailto:contacto@edvanta.co"><Mail aria-hidden="true" />Contato</a></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
