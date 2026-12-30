/**
 * ============================================================
 *  SiteFooter.jsx — Pie de página único de edvanta.co
 *
 *  Diseño de dic-2026: el logo y tres columnas cortas. Debajo queda el
 *  mapa completo del sitio en letra pequeña (escuelas, aprender,
 *  pacientes, instituciones, carrera, Edvanta y transparencia) y los
 *  textos legales. Todo sale de config/navEdvanta.js, igual que el
 *  encabezado. Clases: styles/edvanta-sitio.css y edvanta-encabezado.css.
 * ============================================================
 */

import { Link } from 'react-router-dom';
import { Mail, MessageCircle } from 'lucide-react';
import {
  EDVANTA_BRAND_FULL, EDVANTA_EMAIL, EDVANTA_LINKEDIN_URL, EDVANTA_WHATSAPP_URL,
} from '../../config/links';
import { FOOTER_COLUMNS, FOOTER_LEGAL, FOOTER_PRINCIPAL } from '../../config/navEdvanta';
import { BotonWhatsAppFlotante, CierreDeVenta } from './embudo';
import TextoDePortada from './TextoDePortada';
import AvisoDeSalud from '../salud/AvisoDeSalud';

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <>
      {/* El texto editorial de las portadas que llegaban casi vacías a Google. */}
      <TextoDePortada />
      {/* En las páginas para pacientes: educación, urgencias y quién responde. */}
      <AvisoDeSalud />
      {/* Solo en artículos y fichas: las portadas ya traen su acción en el héroe. */}
      <CierreDeVenta />
      <BotonWhatsAppFlotante />
      <div className="pg pie">
        <footer id="contacto" className="ft">
          <div className="wrap">
            <div>
              <Link className="logo" to="/" aria-label="Edvanta, ir al inicio">
                <img src="/img/logo-edvanta.svg" width="124" height="67" alt="Edvanta" loading="lazy" />
              </Link>
              <p>© {year} {EDVANTA_BRAND_FULL}</p>
              <a className="con" href={EDVANTA_WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle className="i" aria-hidden="true" />WhatsApp</a>
              {EDVANTA_EMAIL && <a className="con" href={`mailto:${EDVANTA_EMAIL}`}><Mail className="i" aria-hidden="true" />Escríbenos</a>}
              {EDVANTA_LINKEDIN_URL && <a href={EDVANTA_LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
            </div>
            {FOOTER_PRINCIPAL.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <b>{col.title}</b>
                {col.links.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
              </nav>
            ))}
          </div>

          <div className="mapa">
            {FOOTER_COLUMNS.map((col) => (
              <nav key={col.title} aria-label={`Mapa del sitio: ${col.title}`}>
                <b>{col.title}</b>
                {col.links.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
              </nav>
            ))}
          </div>

          <div className="legal">
            <nav aria-label="Legal">
              {FOOTER_LEGAL.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
            </nav>
            <p>
              Algunos enlaces pueden corresponder a cursos afiliados de plataformas educativas. La disponibilidad,
              las condiciones del certificado y los precios pueden variar según la plataforma. Edvanta no dicta ni
              certifica esos cursos.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
