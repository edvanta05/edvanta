/**
 * Los tres públicos de Edvanta, cada uno con su entrada, su espacio
 * privado y su forma de registrarse.
 *
 * Es la tabla que usan la barra de arriba (SiteHeader), la página de
 * acceso (/cuenta) y las pruebas, para que un paciente no termine
 * creando un «perfil profesional» ni un visitador buscando su
 * capacitación en el aula abierta.
 *
 *   Profesionales  /escuelas      → /aula          se registra solo, gratis
 *   Pacientes      /contigo       → /mi-cuidado    se registra solo, gratis
 *   Instituciones  /instituciones → /campus        no hay registro abierto:
 *                                                  la empresa inscribe a su
 *                                                  equipo y pide propuesta
 *
 * Las dos aulas con dirección propia están en
 * docs/aula/PROFESIONALES-E-INSTITUCIONES.md.
 */

export const PUBLICOS = {
  profesionales: {
    id: 'profesionales',
    etiqueta: 'Profesionales',
    entrada: '/escuelas',
    // Su aula. /aula decide sola: si la cuenta es de una institución,
    // la lleva a su campus.
    panel: '/aula',
    panelTexto: 'Aula virtual',
    panelTextoConSesion: 'Mi aula',
    registro: '/cuenta?modo=registro',
    registroTexto: 'Crear cuenta gratis',
    acceso: {
      titulo: 'Crea tu perfil profesional',
      lema: 'La configuración inicial toma menos de tres minutos.',
      entrar: 'Entra a tu aula',
      beneficios: [
        'Guarda cursos y sigue tu avance',
        'Elige tu carrera objetivo',
        'Tus certificados en un solo lugar',
      ],
    },
  },
  pacientes: {
    id: 'pacientes',
    etiqueta: 'Pacientes',
    entrada: '/contigo',
    // «Mi cuidado» es la puerta que explica qué hay; el espacio privado,
    // con sus herramientas, es /mi-espacio. Quien no tiene sesión entra
    // por la puerta.
    panel: '/mi-cuidado',
    panelConSesion: '/mi-espacio',
    panelTexto: 'Mi cuidado',
    panelTextoConSesion: 'Mi espacio',
    // El paciente NO se registra en /cuenta: ahí el consentimiento es de
    // datos profesionales. El suyo se firma en su propio espacio, con
    // alcance de datos de salud (AuthContext, consentScope 'health').
    registro: '/mi-espacio',
    registroTexto: 'Crear cuenta gratis',
    acceso: {
      titulo: 'Crea tu cuenta de Edvanta Contigo',
      lema: 'Para organizar tu tratamiento y el de quien cuidas. Es gratis.',
      entrar: 'Entra a tu espacio',
      beneficios: [
        'Guarda tus guías y tus recordatorios',
        'Prepara tus preguntas para la consulta',
        'Tus datos son privados y puedes borrarlos',
      ],
    },
  },
  instituciones: {
    id: 'instituciones',
    etiqueta: 'Instituciones',
    entrada: '/instituciones',
    panel: '/campus',
    panelTexto: 'Campus',
    panelTextoConSesion: 'Mi campus',
    // Una institución no se registra sola: contrata la formación de su
    // equipo y Edvanta inscribe a su gente.
    registro: '/instituciones#solicitar-propuesta',
    registroTexto: 'Solicitar propuesta',
    sinRegistroAbierto: true,
    acceso: {
      titulo: 'Entra al campus de tu institución',
      lema: 'Tu empresa te inscribió: entra con el correo que ella registró.',
      entrar: 'Entra a tu campus',
      beneficios: [
        'La capacitación que tu empresa preparó',
        'Tu material de campo, siempre a la mano',
        'Tu certificado va incluido',
      ],
    },
  },
};

export const PUBLICO_POR_DEFECTO = 'profesionales';

/** El público de una dirección: la misma regla que marca la pestaña. */
export const publicoDe = (pathname = '') => {
  if (/^\/(pacientes|contigo|mi-cuidado|comunidades|medicamentos|salud)(\/|$)/.test(pathname)) return 'pacientes';
  if (/^\/(instituciones|empresas|alianzas|campus)(\/|$)/.test(pathname)) return 'instituciones';
  return PUBLICO_POR_DEFECTO;
};

/** A dónde lleva el botón grande de la barra, con sesión o sin ella. */
export const panelDe = (publico, conSesion) => (conSesion && publico.panelConSesion) || publico.panel;

/** El público pedido por la dirección (?publico=…), si existe. */
export const publicoValido = (valor) => (valor && PUBLICOS[valor] ? valor : null);

export const datosDelPublico = (id) => PUBLICOS[publicoValido(id) || PUBLICO_POR_DEFECTO];
