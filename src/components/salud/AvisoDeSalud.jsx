/**
 * AvisoDeSalud.jsx — El aviso de toda página para pacientes: que es
 * educación, qué hacer en una urgencia y quién responde. El texto sale de
 * src/lib/salud/normasPacientes.js, igual que en el HTML estático.
 *
 * El pie de página lo pone solo en las rutas de salud. Las páginas de
 * producto (guías, ebooks) lo ponen ellas cuando son para pacientes, con
 * `siempre`.
 */
import { Link, useLocation } from 'react-router-dom';
import { Siren } from 'lucide-react';
import { AVISO } from '../../lib/salud/normasPacientes';
import { llevaAvisoEnElPie } from '../../lib/salud/paginasDeSalud';
import '../../styles/edvanta-aviso-salud.css';

export default function AvisoDeSalud({ siempre = false }) {
  const { pathname } = useLocation();
  if (!siempre && !llevaAvisoEnElPie(pathname)) return null;
  return (
    <aside className="aviso-salud" aria-labelledby="aviso-salud">
      <div className="aviso-salud__in">
        <div>
          <h2 id="aviso-salud">{AVISO.titulo}</h2>
          <p>{AVISO.educativo}</p>
          <p className="aviso-salud__quien">
            {AVISO.responsable}
            {AVISO.enlaces.map(([t, u]) => <Link key={u} to={u}>{t}</Link>)}
          </p>
        </div>
        <div className="aviso-salud__ya">
          <h3><Siren aria-hidden="true" />{AVISO.tituloUrgencia}</h3>
          <p>{AVISO.urgencia}</p>
        </div>
      </div>
    </aside>
  );
}
