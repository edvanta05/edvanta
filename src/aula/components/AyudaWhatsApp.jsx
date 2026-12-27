/**
 * Hablar con Karla por WhatsApp desde el aula. Un solo acceso por
 * pantalla: donde ya está la línea de ayuda, el botón redondo se esconde.
 *
 *   AyudaDeKarla     la invitación con un avatar ilustrado y el botón verde.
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

export function BotonAyuda({ curso, lugar, origen, mensaje, children = 'Escríbeme por WhatsApp' }) {
  const nombre = useNombre();
  const { pathname } = useLocation();
  return (
    <a className="ayk-b" href={waLink(mensaje || mensajeDeAyuda({ nombre, curso, lugar }))} {...AFUERA}
      onClick={() => trackEvent('whatsapp_click', { origen: `aula-${origen}`, ruta: pathname })}>
      <LogoWhatsApp className="ayk-l" />{children}
    </a>
  );
}

/** Una línea discreta: el avatar, la frase y el botón. */
export function AyudaDeKarla({ curso, lugar, origen, children = '¿Alguna duda?' }) {
  if (useEsAdmin()) return null;
  return (
    <div className="ayk">
      <img src="/img/avatar-asesora.svg" width="40" height="40" alt="" />
      <p>{children}</p>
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
  // Dentro de una conversación de Mensajes ese rincón es del botón de enviar.
  if (/^\/(?:aula|campus)\/mensajes\/\d+/.test(pathname)) return null;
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
