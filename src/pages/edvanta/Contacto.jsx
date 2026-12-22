/**
 * ============================================================
 *  Contacto.jsx — /contacto
 *
 *  Los canales reales (WhatsApp, correo y el formulario, que se
 *  guarda y se atiende desde el panel) y atajos para lo que más se
 *  pregunta. Una consulta sobre la salud de alguien no se responde
 *  por aquí, y se dice antes de que la escriba.
 * ============================================================
 */

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import SiteHeader from '../../components/edvanta/SiteHeader';
import SiteFooter from '../../components/edvanta/SiteFooter';
import {
  Boton, CajaFormulario, Flecha, HeroeFoto, Titulo,
} from '../../components/edvanta/instituciones';
import FormularioSolicitud from '../../components/formularios/FormularioSolicitud';
import { EDVANTA_EMAIL, EDVANTA_WHATSAPP_URL, WHATSAPP_NUMBER } from '../../config/links';
import { updatePageSeo } from '../../utils/seo';
// Los textos viven en datos: el HTML para buscadores (prerender) dice lo mismo.
import { CONTACTO } from '../../data/edvanta/paginasInstitucionales';

// 573006332244 se lee «300 633 2244»: sin el indicativo del país.
const WHATSAPP_VISIBLE = WHATSAPP_NUMBER.replace(/^57/, '').replace(/^(\d{3})(\d{3})(\d{4})$/, '$1 $2 $3');

export default function Contacto() {
  useEffect(() => updatePageSeo({
    title: 'Contacto | Edvanta',
    description: 'Escríbele a Edvanta por WhatsApp, por correo o con el formulario.',
    canonical: 'https://edvanta.co/contacto',
  }), []);

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <div className="pg">
          <HeroeFoto
            fondo="m"
            migas={[{ label: 'Inicio', to: '/' }, { label: 'Contacto' }]}
            foto="atencion-por-whatsapp"
            alt="Una mujer sonríe en su escritorio con el celular en la mano y un portátil abierto"
            icono={MessageCircle}
            etiqueta="Contacto"
            titulo={CONTACTO.titulo}
            lead={CONTACTO.intro}
            acciones={(
              <>
                <Boton href={EDVANTA_WHATSAPP_URL} externo>Escribir por WhatsApp</Boton>
                <Boton href={`mailto:${EDVANTA_EMAIL}`} tono="s">{EDVANTA_EMAIL}</Boton>
              </>
            )}
          />

          <section className="s2 ct2" id="atajos">
            <div className="wrap">
              <div className="ctb">
                <h2>Escríbenos directo</h2>
                <a href={EDVANTA_WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><small>WhatsApp</small><b>{WHATSAPP_VISIBLE}</b></a>
                <a href={`mailto:${EDVANTA_EMAIL}`}><small>Correo</small><b>{EDVANTA_EMAIL}</b></a>
                <a href="#formulario"><small>Formulario</small><b>Déjanos tu mensaje</b></a>
              </div>
              <div>
                <div className="s2h">
                  <h2>¿Qué necesitas?</h2>
                  <p>Atajos para llegar más rápido.</p>
                </div>
                <ul>
                  {CONTACTO.atajos.map((a) => (
                    <li key={a.to}>
                      <Link to={a.to}>
                        <span><small>{a.rotulo}</small><b>{a.corto || a.t}</b><em>{a.d}</em></span>
                        <Flecha />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        <section id="formulario" className="in-sec in-sec--lila">
          <div className="in-wrap in-dcol">
            <Titulo desc="Te respondemos al correo que dejes.">Déjanos tu mensaje</Titulo>
            <CajaFormulario>
              <FormularioSolicitud
                tipo="contacto"
                referencia="contacto-general"
                roles={['quimico', 'regente', 'auxiliar', 'otro_profesional', 'estudiante', 'paciente', 'cuidador', 'otro']}
                boton="Enviar mensaje"
                exito="Te responderemos pronto."
                resumenWa="Quiero hacerles una consulta."
              />
            </CajaFormulario>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
