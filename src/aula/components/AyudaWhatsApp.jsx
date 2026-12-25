/**
 * Hablar con Karla por WhatsApp desde el aula.
 *
 *   AyudaDeKarla     la invitación con su foto y el botón verde.
 *   AyudaFlotante    el botón redondo, siempre a mano en cada curso.
 *   mensajeDeAyuda   el mensaje ya escrito: quién es, qué curso y en qué
 *                    parte va, para que Karla responda sin preguntar.
 *
 * La invitación es para resolver dudas. La revisión de actividades y la
 * respuesta en 48 horas siguen siendo del certificado: aquí no se promete
 * un tiempo de respuesta.
 */
import { useLocation } from 'react-router-dom';
import { waLink } from '../../config/links';
import LogoWhatsApp from '../../components/edvanta/LogoWhatsApp';
import { trackEvent } from '../../utils/analytics';
import { useAulaSessionOptional } from '../session';
import './ayuda-whatsapp.css';

export function mensajeDeAyuda({ nombre, curso, lugar } = {}) {
  const donde = [curso && `en el curso «${curso}»`, lugar && `en «${lugar}»`].filter(Boolean).join(', ');
  return `Hola, Karla.${nombre ? ` Soy ${nombre}.` : ''}${donde ? ` Estoy ${donde}.` : ' Te escribo desde el aula de Edvanta.'} Tengo una duda: `;
}

/** El primer nombre de quien estudia, o '' sin sesión. */
export const useNombre = () => useAulaSessionOptional()?.user?.firstName?.trim() || '';

const AFUERA = { target: '_blank', rel: 'noopener noreferrer' };

/** Quien administra no se escribe a sí mismo. */
const useEsAdmin = () => useAulaSessionOptional()?.user?.role === 'admin';

export function BotonAyuda({ curso, lugar, origen, children = 'Escríbeme por WhatsApp' }) {
  const nombre = useNombre();
  const { pathname } = useLocation();
  return (
    <a className="ayk-b" href={waLink(mensajeDeAyuda({ nombre, curso, lugar }))} {...AFUERA}
      onClick={() => trackEvent('whatsapp_click', { origen: `aula-${origen}`, ruta: pathname })}>
      <LogoWhatsApp className="ayk-l" />{children}
    </a>
  );
}

/** `suelta`: sin fondo propio, para el encabezado de una página. */
export function AyudaDeKarla({ curso, lugar, origen, titulo = '¿Tienes una duda?', children = 'Escríbeme y te ayudo.', suelta = false }) {
  if (useEsAdmin()) return null;
  return (
    <div className={`ayk${suelta ? ' su' : ''}`}>
      <img src="/img/karla-avatar.webp" width="64" height="64" alt="Karla Hernández, química farmacéutica" loading="lazy" />
      <p><b>{titulo}</b>{children}</p>
      <BotonAyuda curso={curso} lugar={lugar} origen={origen} />
    </div>
  );
}

/** Las páginas cuyo título dice en qué va la persona: una clase, un quiz, una actividad o un foro. */
const CON_TITULO = /\/(clase|evaluacion)\/./;

export function AyudaFlotante({ curso }) {
  const nombre = useNombre();
  const { pathname } = useLocation();
  if (useEsAdmin()) return null;
  // El título se lee al tocar: es el de la clase o entrega que está abierta.
  const alTocar = (e) => {
    const lugar = CON_TITULO.test(pathname) ? document.querySelector('main h1')?.textContent.trim() : '';
    e.currentTarget.href = waLink(mensajeDeAyuda({ nombre, curso, lugar }));
    trackEvent('whatsapp_click', { origen: 'aula-flotante', ruta: pathname });
  };
  return (
    <a className="ayk-fl" href={waLink(mensajeDeAyuda({ nombre, curso }))} {...AFUERA} onClick={alTocar} aria-label="Escríbele a Karla por WhatsApp" title="Escríbele a Karla por WhatsApp">
      <LogoWhatsApp className="ayk-l" />
    </a>
  );
}
