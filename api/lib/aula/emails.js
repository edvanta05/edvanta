/**
 * Correos del aula (invitación y recuperación de contraseña).
 * El envío real lo hace el `mailer` inyectado; en producción es Resend.
 */

/**
 * El token de invitación/recuperación va en el fragmento (#) del enlace:
 * el navegador nunca lo envía al servidor, así que no queda en los
 * registros de acceso. La página lo lee y lo manda en el cuerpo.
 */
export function accessLink(siteUrl, token) {
  return `${String(siteUrl).replace(/\/+$/, '')}/aula/acceso#token=${encodeURIComponent(token)}`;
}

export const DEFAULT_DOCS_URL = 'https://docs.edvanta.co';

/** Enlace de Edvanta Docs (docs.edvanta.co/acceso) para las cuentas del equipo de redacción. */
export function docsAccessLink(docsUrl, token) {
  return `${String(docsUrl || DEFAULT_DOCS_URL).replace(/\/+$/, '')}/acceso#token=${encodeURIComponent(token)}`;
}

/** El enlace que corresponde a la cuenta: un redactor entra por Edvanta Docs; los demás, por el Aula. */
export function linkForRole(role, { siteUrl, docsUrl }, token) {
  return role === 'redactor' ? docsAccessLink(docsUrl, token) : accessLink(siteUrl, token);
}

/** Correo de invitación o de restablecer contraseña según el propósito del enlace y el rol. */
export function accessEmail({ purpose, user, siteUrl, docsUrl, token }) {
  const link = linkForRole(user.role, { siteUrl, docsUrl }, token);
  const firstName = user.firstName ?? user.first_name;
  const redactor = user.role === 'redactor';
  return {
    link,
    message: purpose === 'invite'
      ? inviteEmail({ firstName, link, admin: user.role === 'admin', docente: user.role === 'docente', redactor })
      : resetEmail({ firstName, link, redactor }),
  };
}

const escape = (value) => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

function layout({ heading, intro, buttonLabel, link, note, brand = 'Aula Edvanta' }) {
  return `<!doctype html>
<html lang="es"><body style="margin:0;background:#F6F8FC;font-family:Arial,Helvetica,sans-serif;color:#17223B">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 12px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #E3E9F2;border-radius:14px">
        <tr><td style="padding:28px 32px 8px;font-size:13px;font-weight:bold;color:#082E86;letter-spacing:.08em;text-transform:uppercase">${escape(brand)}</td></tr>
        <tr><td style="padding:4px 32px 0;font-size:22px;font-weight:bold;color:#082E86">${escape(heading)}</td></tr>
        <tr><td style="padding:14px 32px 0;font-size:15px;line-height:1.6">${intro}</td></tr>
        <tr><td style="padding:24px 32px">
          <a href="${escape(link)}" style="display:inline-block;background:#082E86;color:#ffffff;text-decoration:none;font-weight:bold;font-size:15px;padding:13px 24px;border-radius:10px">${escape(buttonLabel)}</a>
        </td></tr>
        <tr><td style="padding:0 32px 8px;font-size:12px;line-height:1.6;color:#65718A">Si el botón no funciona, copia este enlace en tu navegador:<br><span style="word-break:break-all">${escape(link)}</span></td></tr>
        <tr><td style="padding:8px 32px 28px;font-size:12px;line-height:1.6;color:#65718A">${escape(note)}</td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

export function inviteEmail({ firstName, link, invitedBy, admin = false, docente = false, redactor = false }) {
  const who = invitedBy ? ` ${escape(invitedBy)} te dio acceso` : ' Edvanta te dio acceso';
  if (redactor) {
    return {
      subject: 'Tu acceso a Edvanta Docs, el estudio de redacción de Edvanta',
      html: layout({
        brand: 'Edvanta Docs',
        heading: `Hola, ${firstName}`,
        intro: 'Ya eres parte del equipo de redacción de Edvanta. En Edvanta Docs vas a escribir las clases de los cursos '
          + 'que te asignen, con texto, imágenes, videos y actividades, y a enviarlas a revisión cuando estén listas. '
          + 'Para entrar, crea tu contraseña.',
        buttonLabel: 'Crear mi contraseña',
        link,
        note: 'El enlace vence en 7 días y solo se puede usar una vez. Después entras siempre por docs.edvanta.co. '
          + 'Si no esperabas este correo, puedes ignorarlo.',
      }),
    };
  }
  return {
    subject: 'Tu acceso al Aula Edvanta',
    html: layout({
      heading: `Hola, ${firstName}`,
      intro: admin
        ? 'Tienes acceso de administración al Aula Edvanta: cursos, participantes, empresas y reportes. Para entrar, crea tu contraseña.'
        : docente
          ? 'Tienes acceso de docencia al Aula Edvanta: podrás revisar y calificar los cursos que te asignen. Para entrar, crea tu contraseña.'
          : `${who} al Aula Edvanta, donde encontrarás las capacitaciones que te asignaron. Para entrar, crea tu contraseña.`,
      buttonLabel: 'Crear mi contraseña',
      link,
      note: 'El enlace vence en 7 días y solo se puede usar una vez. Si no esperabas este correo, puedes ignorarlo.',
    }),
  };
}

export function resetEmail({ firstName, link, redactor = false }) {
  if (redactor) {
    return {
      subject: 'Restablece tu contraseña de Edvanta Docs',
      html: layout({
        brand: 'Edvanta Docs',
        heading: `Hola, ${firstName}`,
        intro: 'Recibimos una solicitud para restablecer tu contraseña de Edvanta Docs, el estudio de redacción de Edvanta.',
        buttonLabel: 'Restablecer contraseña',
        link,
        note: 'El enlace vence en 2 horas y solo se puede usar una vez. Si no lo pediste tú, ignora este correo: tu contraseña no cambiará.',
      }),
    };
  }
  return {
    subject: 'Restablece tu contraseña del Aula Edvanta',
    html: layout({
      heading: `Hola, ${firstName}`,
      intro: 'Recibimos una solicitud para restablecer tu contraseña del Aula Edvanta.',
      buttonLabel: 'Restablecer contraseña',
      link,
      note: 'El enlace vence en 2 horas y solo se puede usar una vez. Si no lo pediste tú, ignora este correo: tu contraseña no cambiará.',
    }),
  };
}
