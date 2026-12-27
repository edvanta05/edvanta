/**
 * ============================================================
 *  portafolio.js — Gobierno del portafolio Edvanta en territorio
 *
 *  Lo que comparten los seis proyectos: quién decide, por qué fases pasa
 *  cada uno, cada cuánto se revisa, las reglas que no se negocian, cómo se
 *  prioriza y el marco común de marketing. Cada proyecto (proyectos.js)
 *  se apoya en esto y solo dice lo suyo.
 *
 *  Las citas van como [[clave]] y apuntan a fuentes.js; documento() las
 *  numera en orden de aparición (Vancouver).
 * ============================================================
 */

export const PORTAFOLIO = Object.freeze({
  codigo: 'EET',
  nombre: 'Portafolio Edvanta en territorio',
  version: '1.0',
  fecha: '27 de diciembre de 2026',
  estado: 'Acta por aprobar',
  proposito: 'Reunir en un solo portafolio los seis proyectos sociales de Edvanta, con el mismo método de gestión, las mismas reglas y la misma forma de medir, para que crezcan la comunidad, la reputación y los ingresos de Edvanta sin poner en riesgo a nadie.',
  contexto: [
    'En Colombia la salud es un derecho fundamental, autónomo e irrenunciable en lo individual y en lo colectivo [[ley1751]], y el Plan Decenal de Salud Pública 2022-2031 es el marco de las acciones de salud pública en el territorio [[res1035]].',
    'El químico farmacéutico ejerce una profesión del área de la salud cuyo fin es proteger el derecho de la población a medicamentos de calidad y seguros [[ley212]]. Las directrices conjuntas FIP/OMS de buenas prácticas de farmacia describen cómo el farmacéutico puede mejorar el acceso a la atención, la promoción de la salud y el uso de los medicamentos de las personas a las que sirve [[gpp2011]].',
    'Edvanta ya tiene la comunidad (salas de estudio y grupos de proyecto), una lista de interés por línea con autorización firmada y un registro de jornadas con sus cifras. Este portafolio convierte esa base en proyectos con acta, plan, responsables, riesgos e indicadores.',
  ],
  gobierno: [
    { rol: 'Patrocinadora del portafolio', quien: 'Karla Hernández, dirección de Edvanta', hace: 'Aprueba actas, aliados, presupuesto, convocatorias y toda pieza pública. Decide seguir, ajustar o cerrar en cada compuerta.' },
    { rol: 'Gestión de proyectos (PMO)', quien: 'Gestión de proyectos de Edvanta, con el agente de comunidad e impacto', hace: 'Mantiene el plan, los riesgos y los indicadores; prepara el informe mensual con las cifras del aula y lleva las lecciones aprendidas.' },
    { rol: 'Líder de proyecto', quien: 'Un químico farmacéutico con tarjeta profesional por proyecto', hace: 'Responde por el contenido técnico, el protocolo y cada jornada. Nadie más firma como responsable [[ley212]].' },
    { rol: 'Aliado institucional', quien: 'Hospital, IPS, secretaría de salud, hogar, fundación, universidad u organización social', hace: 'Firma la autorización escrita, aporta lugar y población y, cuando la jornada es atención en salud, su servicio habilitado [[res3100]].' },
    { rol: 'Coordinación de voluntariado', quien: 'Persona de la comunidad designada por proyecto', hace: 'Convoca, prepara, acompaña y reconoce a los voluntarios, según la ley de voluntariado [[ley720]].' },
    { rol: 'Comunicaciones y marketing', quien: 'Equipo de contenidos de Edvanta', hace: 'Ejecuta el plan de cada proyecto con las reglas de este portafolio. No publica nada sin aprobación.' },
    { rol: 'Responsable de datos personales', quien: 'Dirección de Edvanta', hace: 'Vigila las autorizaciones y que nada identifique a pacientes ni a beneficiarios [[ley1581]].' },
  ],
  fases: [
    { clave: 'inicio', nombre: 'Inicio', que: 'Acta del proyecto, interesados y riesgos principales.', compuerta: 'La patrocinadora aprueba el acta: vale la pena y es seguro.' },
    { clave: 'planeacion', nombre: 'Planeación', que: 'Aliado con autorización escrita, protocolo, equipo, presupuesto, piezas y lista de verificación. La jornada piloto se crea en el aula «en preparación».', compuerta: 'Lista de verificación completa y aprobación de la convocatoria.' },
    { clave: 'ejecucion', nombre: 'Ejecución', que: 'Convocatoria, preparación de voluntarios y jornada piloto.', compuerta: 'La jornada se realizó y sus cifras quedaron en el aula en 72 horas.' },
    { clave: 'evaluacion', nombre: 'Evaluación', que: 'Cifras, encuesta a voluntarios y aliado, lecciones aprendidas.', compuerta: 'Seguir, ajustar o cerrar, por escrito.' },
    { clave: 'escalamiento', nombre: 'Escalamiento', que: 'Calendario trimestral, nuevos aliados y patrocinio declarado.', compuerta: 'Revisión trimestral del portafolio.' },
    { clave: 'cierre', nombre: 'Cierre', que: 'Informe de impacto, constancias y archivo.', compuerta: 'Informe aprobado y entregado al aliado.' },
  ],
  cadencia: [
    { cuando: 'Cada semana (30 minutos)', que: 'Avance por proyecto, bloqueos, riesgos nuevos y próximas decisiones.' },
    { cuando: 'Cada mes', que: 'Informe a la patrocinadora con las cifras del aula: lista de interés por línea, jornadas, participantes, beneficiados y horas de voluntariado.' },
    { cuando: 'Cada trimestre', que: 'Revisión del portafolio: qué se prioriza, qué se cierra y qué se abre. Se revisan las normas por si alguna cambió.' },
  ],
  reglas: [
    { titulo: 'Edvanta organiza, forma y acompaña', texto: 'Edvanta no presta servicios de salud por sí misma. Las jornadas de salud son una modalidad extramural y las hace un prestador inscrito y habilitado; si la jornada es en una entidad territorial distinta a la de su inscripción, ese prestador pide antes la autorización de la secretaría de salud correspondiente [[res3100]]. El servicio farmacéutico sigue su modelo de gestión y su manual de condiciones esenciales [[res1403]] y la reglamentación compilada del sector [[dec780]].' },
    { titulo: 'Sin datos de pacientes', texto: 'Los datos de salud son datos sensibles y su tratamiento exige autorización previa, expresa e informada [[ley1581]] [[dec1377]]. En el aula, en los correos y en el repositorio solo quedan cifras: participantes, beneficiados, horas. Las notas y consentimientos de una jornada se quedan con la persona o con el aliado.' },
    { titulo: 'No se cambian tratamientos', texto: 'El equipo identifica problemas, educa y orienta. La decisión clínica es del médico tratante. No se dispensan ni se donan medicamentos en nombre de Edvanta.' },
    { titulo: 'Investigar es otra cosa', texto: 'Si una jornada quiere recoger datos para publicar, necesita protocolo, consentimiento informado y aval de un comité de ética [[res8430]]. La autoría de lo que se publique sigue los criterios del ICMJE [[icmje2026]] y las referencias, la norma Vancouver de la NLM [[patrias2007]].' },
    { titulo: 'Menores de edad', texto: 'Con niños, niñas y adolescentes solo se trabaja dentro de la institución que los tiene a cargo, con sus reglas y prevaleciendo su interés superior [[ley1098]].' },
    { titulo: 'Voluntariado reconocido', texto: 'Quien participa lo hace como voluntario, con funciones claras, preparación previa y constancia [[ley720]]. Nadie viaja sin seguro ni a zonas con alertas de seguridad vigentes.' },
    { titulo: 'Comunicación honesta', texto: 'Las piezas no promocionan medicamentos ni marcas [[res1896]], dicen la verdad sobre lo que se hace y lo que no [[ley1480]], y los mensajes comerciales respetan los canales, horarios y frecuencia de ley [[ley2300]]. Si la industria aporta, se declara y, cuando aplique, se reporta al registro de transferencias de valor [[res2881]].' },
  ],
  prioridad: [
    { cuando: 'Trimestre 1', proyectos: ['EET-05', 'EET-02', 'EET-06'], porque: 'Los encuentros son virtuales y arman los equipos; la revisión de medicamentos tiene aliados cercanos (hogares y asociaciones de pacientes) y un método claro; reducción de daños arranca por la formación virtual del personal de farmacia, que no necesita jornada en calle.' },
    { cuando: 'Trimestre 2', proyectos: ['EET-04', 'EET-03'], porque: 'Con los equipos formados se abren los talleres comunitarios y el acompañamiento en línea a servicios farmacéuticos apartados.' },
    { cuando: 'Trimestre 3', proyectos: ['EET-01'], porque: 'Las brigadas presenciales son las de mayor riesgo y costo: se hacen cuando ya hay un prestador habilitado aliado, voluntarios con experiencia y patrocinio.' },
  ],
  indicadores: [
    { nombre: 'Personas en la lista de interés', formula: 'Personas activas que pidieron las convocatorias, por línea', fuente: 'Aula › Comunidad › En territorio', frecuencia: 'Mensual' },
    { nombre: 'Jornadas realizadas', formula: 'Jornadas en estado «realizada», por proyecto', fuente: 'Aula', frecuencia: 'Mensual' },
    { nombre: 'Participantes y beneficiados', formula: 'Suma de lo registrado al cerrar cada jornada', fuente: 'Aula', frecuencia: 'Mensual' },
    { nombre: 'Horas de voluntariado', formula: 'Horas de cada jornada por sus participantes', fuente: 'Aula', frecuencia: 'Mensual' },
    { nombre: 'Aliados activos', formula: 'Aliados con autorización escrita vigente', fuente: 'Archivo del proyecto', frecuencia: 'Trimestral' },
    { nombre: 'Conversión a formación', formula: 'Participantes que compran un curso, ebook o kit en los 60 días siguientes / participantes', fuente: 'Finanzas y ventas', frecuencia: 'Trimestral' },
    { nombre: 'Patrocinios', formula: 'Aportes recibidos y declarados, por proyecto', fuente: 'Finanzas', frecuencia: 'Trimestral' },
  ],
  plantillas: [
    { nombre: 'Acta del proyecto', para: 'La sección «Acta» de cada proyecto en este portafolio.' },
    { nombre: 'Autorización del aliado', para: 'Qué se hará, dónde, con quién, quién responde y qué datos no se recogen. La firma el aliado antes de convocar.' },
    { nombre: 'Lista de verificación de la jornada', para: 'Responsable QF, permisos, seguro, transporte, materiales, primeros auxilios, plan si llueve o se cancela.' },
    { nombre: 'Informe de la jornada', para: 'Solo cifras y lecciones: participantes, beneficiados, horas, qué funcionó y qué cambiar.' },
    { nombre: 'Lecciones aprendidas', para: 'Una página por jornada, revisada en la reunión semanal.' },
  ],
  marketing: {
    enfoque: 'Cada proyecto se comunica con marketing social: usar el marketing para diseñar y llevar a cabo programas que promueven un cambio de comportamiento beneficioso para la sociedad [[grier2005]]. El beneficio para Edvanta llega después y por consecuencia: comunidad que confía, aliados que vuelven y profesionales que se forman.',
    principios: [
      'Dignidad: no se publican rostros de pacientes ni de beneficiarios, ni fotos con medicamentos, fórmulas o documentos. Las fotos son del equipo y de lugares, con permiso.',
      'Cifras reales: lo que se cuenta sale del aula (participantes, beneficiados, horas). Nada se redondea hacia arriba.',
      'El correo sigue apagado: las convocatorias por correo solo salen cuando la patrocinadora lo encienda, y solo a quien pidió esa línea [[ley1581]]. Mientras tanto se comunica en el aula, en redes, con los aliados y en los grupos de WhatsApp a los que la persona se unió.',
      'Horarios de ley para todo mensaje comercial (correo, SMS, aplicaciones de mensajería y llamadas): de lunes a viernes de 7:00 a. m. a 7:00 p. m. y sábados de 8:00 a. m. a 3:00 p. m., nunca domingos ni festivos [[ley2300]].',
      'Sin medicamentos ni marcas en las piezas [[res1896]]; patrocinio declarado [[res2881]]; promesas que se cumplen [[ley1480]].',
      'Solo se ofrece un producto de Edvanta que se pueda comprar y entregar hoy (curso con certificado, ebook con su PDF en la tienda, kit con descarga).',
    ],
    embudo: [
      { etapa: 'Conocer', que: 'Contenido útil del proyecto (qué hacemos, qué no, cómo prepararse).', donde: 'LinkedIn, Instagram, salas del aula, aliados.' },
      { etapa: 'Levantar la mano', que: 'La persona pide las convocatorias de la línea con su autorización.', donde: 'Página de interés del aula.' },
      { etapa: 'Participar', que: 'Preparación previa gratuita y jornada.', donde: 'Aula y territorio.' },
      { etapa: 'Reconocer', que: 'Constancia de voluntariado y mención en el informe (si la persona quiere).', donde: 'Aula.' },
      { etapa: 'Formarse', que: 'Curso, ebook o kit relacionado con lo que vivió en la jornada.', donde: 'Aula y tienda de Edvanta.' },
      { etapa: 'Volver y traer', que: 'Liderar una jornada, recomendar o entrar al programa de afiliados.', donde: 'Aula.' },
      { etapa: 'Aliarse', que: 'Instituciones y empresas que contratan formación para su personal o patrocinan una jornada.', donde: 'Propuesta escrita aprobada por la patrocinadora.' },
    ],
  },
});
