/**
 * ============================================================
 *  proyectos.js — Los seis proyectos de Edvanta en territorio
 *
 *  Uno por línea (iniciativas.js): la línea es el proyecto y cada
 *  jornada del aula es una actividad de su plan. Cada proyecto trae:
 *
 *    acta        justificación, objetivos, alcance, población, marco
 *    plan        entregables (EDT), cronograma por semanas, equipo,
 *                interesados, riesgos, recursos, indicadores, cierre
 *    jornada     la jornada piloto, lista para crearla en el aula
 *                «en preparación» (nadie recibe nada hasta convocarla)
 *    marketing   la estrategia social y empresarial del proyecto
 *
 *  Las semanas cuentan desde que la patrocinadora aprueba el acta. Las
 *  metas son propuestas: se aprueban con el acta y se ajustan con lo que
 *  enseñe el piloto. Los recursos no llevan cifras: se cotizan en la
 *  planeación.
 *
 *  Citas: [[clave]] → fuentes.js, numeradas por documento().
 * ============================================================
 */

const PROB = { baja: 'Baja', media: 'Media', alta: 'Alta' };
export const NIVELES = PROB;

export const PROYECTOS = Object.freeze([
  /* ── EET-01 ─────────────────────────────────────────────── */
  {
    codigo: 'EET-01',
    linea: 'salidas-de-campo',
    nombre: 'Brigadas de atención farmacéutica en territorio',
    lema: 'El medicamento bien usado también llega a la vereda.',
    resumen: 'Jornadas presenciales con comunidades rurales o periféricas, siempre junto a un prestador de salud habilitado: educación sobre el uso de los medicamentos, revisión orientada de lo que cada persona trae y remisión a su servicio de salud, con un químico farmacéutico al frente y estudiantes acompañados.',
    justificacion: [
      'El Plan Nacional de Salud Rural, adoptado en 2025, incluye entre sus líneas estratégicas un modelo especial de salud pública para la ruralidad y la garantía de la calidad en salud [[dec351]]. En Sumapaz, zona rural de Bogotá, un modelo de innovación social construido con participación de la comunidad mejoró el acceso a servicios de salud de calidad [[bautista2022]].',
      'Las buenas prácticas de farmacia describen el papel del farmacéutico en el acceso a la atención, la promoción de la salud y el uso de los medicamentos [[gpp2011]], y la profesión existe para proteger el derecho de la población a medicamentos seguros y de calidad [[ley212]].',
      'Una brigada es una jornada de salud extramural: la hace un prestador inscrito y habilitado, que pide la autorización de la secretaría de salud cuando la jornada es fuera de la entidad territorial donde está inscrito [[res3100]]. Edvanta aporta lo que sabe hacer: un equipo farmacéutico formado, supervisado y con materiales revisados.',
    ],
    objetivoGeneral: 'Llevar educación y orientación sobre medicamentos a comunidades con acceso limitado, mediante brigadas con un prestador habilitado, y convertir cada brigada en una experiencia de formación práctica para la comunidad Edvanta.',
    objetivos: [
      'Firmar, antes de la semana 8, una alianza escrita con al menos un prestador habilitado o una secretaría de salud que incluya la brigada en su oferta extramural.',
      'Realizar una brigada piloto de 6 horas con un químico farmacéutico responsable y un máximo de 4 voluntarios por cada profesional (propuesta).',
      'Registrar en el aula participantes, beneficiados y horas dentro de las 72 horas siguientes a la brigada.',
      'Evaluar el piloto con el aliado en la semana 13 y decidir el calendario del semestre.',
    ],
    incluye: [
      'Educación grupal e individual sobre uso, conservación y adherencia a los medicamentos.',
      'Revisión orientada de los medicamentos que la persona trae, sin cambiar tratamientos, con remisión al prestador cuando haya una alerta.',
      'Charla sobre botiquín del hogar y disposición segura de medicamentos vencidos.',
      'Orientación para que el prestador aliado reporte las sospechas de reacciones adversas que aparezcan.',
    ],
    excluye: [
      'Dispensar, donar o vender medicamentos en nombre de Edvanta.',
      'Prescribir, suspender o ajustar tratamientos.',
      'Brigadas sin prestador habilitado cuando haya atención en salud [[res3100]].',
      'Recoger datos que identifiquen a las personas atendidas o tomarles fotos.',
      'Viajar a zonas con alertas de seguridad vigentes o de noche.',
    ],
    poblacion: [
      'Comunidades rurales y periurbanas que priorice el aliado.',
      'Voluntarios: químicos farmacéuticos, regentes de farmacia y estudiantes de los últimos semestres, acompañados.',
    ],
    entregables: [
      { codigo: '1.1', nombre: 'Acta aprobada', criterio: 'Firmada por la patrocinadora.' },
      { codigo: '1.2', nombre: 'Autorización escrita del aliado', criterio: 'Dice qué se hará, dónde, quién responde y qué datos no se recogen.' },
      { codigo: '1.3', nombre: 'Protocolo de la brigada', criterio: 'Flujo de atención, roles, criterios de remisión y plan de emergencias, aprobado por el líder QF.' },
      { codigo: '1.4', nombre: 'Kit educativo', criterio: 'Afiches y guías revisados por un químico farmacéutico, sin marcas.' },
      { codigo: '1.5', nombre: 'Lista de verificación logística', criterio: 'Transporte, seguro de los voluntarios, hidratación, primeros auxilios y fecha alterna.' },
      { codigo: '1.6', nombre: 'Brigada piloto realizada', criterio: 'Registrada en el aula con sus cifras.' },
      { codigo: '1.7', nombre: 'Informe y lecciones aprendidas', criterio: 'Entregado a la patrocinadora y al aliado.' },
    ],
    cronograma: [
      { semanas: '1–2', fase: 'Inicio', actividades: 'Acta, interesados, riesgos.', hito: 'Acta aprobada.' },
      { semanas: '3–8', fase: 'Planeación', actividades: 'Búsqueda del aliado, visita previa al lugar, protocolo, kit educativo y lista de verificación. Jornada creada en el aula en preparación.', hito: 'Autorización del aliado firmada.' },
      { semanas: '9–10', fase: 'Ejecución', actividades: 'Convocatoria (con aprobación) y preparación virtual de 2 horas para los voluntarios.', hito: 'Equipo completo y preparado.' },
      { semanas: '11', fase: 'Ejecución', actividades: 'Brigada piloto.', hito: 'Cifras en el aula en 72 horas.' },
      { semanas: '12–13', fase: 'Evaluación', actividades: 'Encuesta a voluntarios y aliado, lecciones aprendidas, decisión.', hito: 'Seguir, ajustar o cerrar, por escrito.' },
    ],
    equipo: [
      { rol: 'Líder QF del proyecto', hace: 'Protocolo, kit, preparación del equipo y responsabilidad técnica en la brigada.' },
      { rol: 'Coordinación del aliado', hace: 'Población, lugar, habilitación, autorización ante la secretaría y remisiones.' },
      { rol: 'Coordinación de voluntariado', hace: 'Convocatoria, confirmación, seguro y transporte.' },
      { rol: 'Gestión de proyectos', hace: 'Cronograma, riesgos, lista de verificación e informe.' },
    ],
    interesados: [
      { quien: 'Comunidad atendida', espera: 'Respuestas claras y respeto.', como: 'A través del aliado, antes y durante la brigada.' },
      { quien: 'Prestador o secretaría aliada', espera: 'Ampliar cobertura con un equipo confiable.', como: 'Reunión de planeación, protocolo compartido e informe final.' },
      { quien: 'Voluntarios', espera: 'Práctica real, supervisión y constancia.', como: 'Preparación previa y reconocimiento.' },
      { quien: 'Universidades', espera: 'Escenarios de práctica supervisada.', como: 'Carta de presentación y convenio si aplica.' },
      { quien: 'Patrocinadores', espera: 'Impacto medible y bien comunicado.', como: 'Propuesta escrita con cifras reales.' },
    ],
    riesgos: [
      { riesgo: 'Que la brigada se entienda como prestación de servicios sin habilitación.', prob: 'media', impacto: 'alta', respuesta: 'Solo con prestador inscrito y su autorización escrita; el protocolo lo dice.', dueno: 'Líder QF' },
      { riesgo: 'Incidente de seguridad en el desplazamiento.', prob: 'baja', impacto: 'alta', respuesta: 'Información del aliado, visita previa, viajes de día, seguro y plan de evacuación.', dueno: 'Coordinación de voluntariado' },
      { riesgo: 'La comunidad espera que se entreguen medicamentos.', prob: 'alta', impacto: 'media', respuesta: 'Decirlo desde la convocatoria del aliado y al inicio de la brigada.', dueno: 'Coordinación del aliado' },
      { riesgo: 'Una orientación equivocada.', prob: 'baja', impacto: 'alta', respuesta: 'Guion, supervisión del QF en cada caso y remisión ante la duda.', dueno: 'Líder QF' },
      { riesgo: 'Fotos o datos de pacientes en celulares.', prob: 'media', impacto: 'alta', respuesta: 'Prohibido fotografiar personas atendidas; formatos sin datos.', dueno: 'Gestión de proyectos' },
      { riesgo: 'Cancelación por clima u orden público.', prob: 'media', impacto: 'media', respuesta: 'Fecha alterna acordada y aviso por el aliado.', dueno: 'Coordinación del aliado' },
    ],
    recursos: [
      { rubro: 'Transporte del equipo', quien: 'Aliado o patrocinio declarado' },
      { rubro: 'Seguro de accidentes para voluntarios', quien: 'Edvanta o patrocinio' },
      { rubro: 'Material educativo impreso', quien: 'Edvanta' },
      { rubro: 'Alimentación e hidratación', quien: 'Aliado o patrocinio' },
      { rubro: 'Botiquín de primeros auxilios e identificación del equipo', quien: 'Edvanta' },
    ],
    indicadores: [
      { nombre: 'Brigadas realizadas', formula: 'Jornadas realizadas de la línea', meta: '1 piloto; luego 1 por trimestre (propuesta)', fuente: 'Aula' },
      { nombre: 'Personas beneficiadas', formula: 'Beneficiados registrados al cerrar la brigada', meta: 'Lo que el aliado estime para 6 horas', fuente: 'Aula' },
      { nombre: 'Horas de voluntariado', formula: 'Horas × participantes', meta: 'Se reporta, no se fija meta', fuente: 'Aula' },
      { nombre: 'Remisiones', formula: 'Personas remitidas al prestador / personas atendidas', meta: 'Se reporta (cifra del aliado, sin datos)', fuente: 'Aliado' },
      { nombre: 'Satisfacción del aliado', formula: 'Promedio de 1 a 5 en la encuesta final', meta: '≥ 4', fuente: 'Encuesta' },
      { nombre: 'Voluntarios que repiten', formula: 'Voluntarios del piloto que se inscriben a la siguiente / voluntarios del piloto', meta: '≥ 50 %', fuente: 'Aula' },
    ],
    cierre: [
      'Informe con cifras y lecciones entregado a la patrocinadora y al aliado.',
      'Constancias de voluntariado emitidas.',
      'Decisión escrita sobre el calendario del semestre.',
    ],
    jornada: {
      titulo: 'Brigada piloto de atención farmacéutica',
      descripcion: 'Jornada con un prestador de salud habilitado: educación sobre el uso de los medicamentos, revisión orientada de lo que cada persona trae y remisión a su servicio de salud cuando haga falta. No se entregan ni se cambian medicamentos. Un químico farmacéutico responde por la jornada.',
      modalidad: 'presencial',
      horas: 6,
      cupos: 12,
      requisitos: 'Asistir a la preparación virtual de 2 horas. Estudiantes, acompañados por un químico farmacéutico. Seguro de accidentes vigente.',
    },
    marketing: {
      objetivos: {
        social: 'Reunir los voluntarios y el aliado que necesita el piloto, y que la comunidad atendida entienda qué se hace y qué no.',
        empresarial: 'Posicionar a Edvanta como la comunidad que forma químicos farmacéuticos con práctica en territorio: más inscripciones a la ruta de atención farmacéutica, convenios con universidades y patrocinadores que vuelven.',
      },
      publicos: [
        { quien: 'Voluntarios (QF, regentes, estudiantes)', necesita: 'Experiencia real, supervisión y constancia.', mensaje: 'Tu conocimiento sirve donde más falta.' },
        { quien: 'Prestadores y secretarías de salud', necesita: 'Más cobertura en sus jornadas extramurales sin costo de personal.', mensaje: 'Un equipo farmacéutico formado y supervisado para su jornada.' },
        { quien: 'Universidades', necesita: 'Escenarios de práctica supervisada.', mensaje: 'Práctica con protocolo, responsable y constancia.' },
        { quien: 'Patrocinadores', necesita: 'Responsabilidad social medible.', mensaje: 'Cada brigada deja cifras verificables.' },
      ],
      propuesta: 'Brigadas seguras y bien hechas: químico farmacéutico responsable, prestador habilitado, materiales revisados y cifras reales.',
      mensajes: [
        'Qué hace un químico farmacéutico en una brigada (y qué no hace).',
        'Cómo prepararte para tu primera salida de campo.',
        'Lo que dejó la brigada, en cifras.',
      ],
      canales: [
        { canal: 'Aula (salas y grupos)', uso: 'Aviso de la línea y botón para levantar la mano.' },
        { canal: 'LinkedIn', uso: 'Historia del piloto con cifras, voz del líder QF y agradecimiento al aliado.' },
        { canal: 'Instagram', uso: 'Detrás de cámaras del equipo y del lugar, sin rostros de personas atendidas.' },
        { canal: 'Universidades y asociaciones profesionales', uso: 'Carta de presentación y charla de 20 minutos.' },
        { canal: 'Correo', uso: 'Apagado. Cuando la patrocinadora lo encienda, solo a la lista de interés de la línea.' },
      ],
      calendario: [
        { semanas: '1–2', accion: 'Carta a prestadores y secretarías; pieza «Así trabajamos».' },
        { semanas: '3–6', accion: 'Tres contenidos educativos: qué hace un QF en una brigada, qué no hacemos, cómo prepararte.' },
        { semanas: '7–8', accion: 'Aviso en las salas para levantar la mano en la línea.' },
        { semanas: '9–10', accion: 'Convocatoria aprobada y preparación de voluntarios.' },
        { semanas: '11', accion: 'Cobertura del día, sin rostros de personas atendidas.' },
        { semanas: '12–13', accion: 'Informe con cifras, agradecimiento al aliado e invitación a la ruta de atención farmacéutica.' },
      ],
      embudo: [
        { etapa: 'Levantar la mano', accion: 'Lista de interés de la línea.', producto: 'Gratis' },
        { etapa: 'Prepararse', accion: 'Preparación virtual de 2 horas.', producto: 'Gratis' },
        { etapa: 'Participar', accion: 'Brigada y constancia.', producto: 'Gratis' },
        { etapa: 'Formarse', accion: 'Profundizar en lo que vio en la brigada.', producto: 'Ebook «Fundamentos de la atención farmacéutica» y Kit de Atención Farmacéutica Pro, si están a la venta' },
        { etapa: 'Liderar', accion: 'Ser QF líder de una próxima brigada.', producto: 'Reconocimiento' },
      ],
      indicadores: [
        { nombre: 'Personas nuevas en la lista de la línea', meta: 'Se mide desde la semana 7' },
        { nombre: 'Voluntarios confirmados / cupos', meta: '100 % antes de la semana 10' },
        { nombre: 'Voluntarios que compran formación en 60 días', meta: 'Se reporta' },
        { nombre: 'Aliados nuevos tras el informe', meta: '1 (propuesta)' },
      ],
      noSeHace: [
        'Fotos de pacientes, «antes y después» o imágenes de pobreza.',
        'Marcas o nombres comerciales de medicamentos.',
        'Prometer atención médica o entrega de medicamentos.',
      ],
    },
  },

  /* ── EET-02 ─────────────────────────────────────────────── */
  {
    codigo: 'EET-02',
    linea: 'revision-de-medicamentos',
    nombre: 'Bolsa de medicamentos: jornadas de revisión de la medicación',
    lema: 'Trae todos tus medicamentos: los revisamos contigo.',
    resumen: 'Las personas mayores y polimedicadas de una institución aliada traen todos sus medicamentos; un químico farmacéutico los revisa con un método estandarizado, orienta a la persona y le entrega una nota para su médico tratante, sin cambiar tratamientos.',
    justificacion: [
      'La Red Europea de Atención Farmacéutica (PCNE) define la atención farmacéutica como la contribución del farmacéutico al cuidado de las personas para optimizar el uso de los medicamentos y mejorar los resultados en salud [[allemann2014]], y acordó una definición internacional de revisión de la medicación para que se haga con método [[griese2018]].',
      'En Bogotá, de 2000 personas mayores, el 27,4 % usaba cinco medicamentos o más y el 6,9 % de los medicamentos era potencialmente inapropiado según los criterios de Beers [[cano2016]]. En otro estudio con personas mayores que viven en comunidad, mantener una medicación potencialmente inapropiada se asoció con peor autopercepción de salud, más fragilidad, más caídas recurrentes y más hospitalizaciones [[fernandez2021]].',
      'En un programa de revisión con «bolsa de medicamentos», cada persona mayor tuvo en promedio 4,3 problemas relacionados con los medicamentos y, a los tres meses, había puesto en práctica el 63 % de las recomendaciones [[oconnell2015]]. Las intervenciones lideradas por farmacéuticos mejoran la adherencia en personas mayores [[marcum2021]].',
      'La evidencia también pide prudencia: la desprescripción liderada por farmacéuticos reduce el uso inapropiado en contextos específicos, pero su efecto en desenlaces clínicos duros es incierto [[tesfaye2026]], y las intervenciones multidisciplinarias mejoran la adecuación de la medicación sin beneficios clínicos claros [[roncal2024]]. Por eso este proyecto mide problemas detectados y recomendaciones aceptadas, y no promete resultados clínicos.',
      'En hogares geriátricos las intervenciones para optimizar la prescripción tienen evidencia de baja certeza [[alldred2016]], y los servicios de farmacéuticos en ese entorno redujeron el número de caídas [[lee2019]]. La OMS hizo de la medicación sin daño su tercer reto mundial de seguridad del paciente [[donaldson2017]].',
    ],
    objetivoGeneral: 'Detectar y orientar problemas relacionados con los medicamentos en personas mayores y polimedicadas de instituciones aliadas, con un método estandarizado y una nota escrita para su médico tratante.',
    objetivos: [
      'Tener, en la semana 6, un protocolo y un formato de revisión aprobados por el líder QF, basados en criterios explícitos: Beers 2023 [[beers2023]], STOPP/START versión 3 [[omahony2023]] en su versión en español [[delgado2023]] y los criterios de desprescripción de consenso con expertos de Colombia, Argentina y España [[delas2023]].',
      'Realizar en la semana 8 una jornada piloto de 4 horas en un hogar o una asociación de pacientes con autorización escrita: hasta 20 personas con 2 químicos farmacéuticos y estudiantes de apoyo (propuesta).',
      'Que el 100 % de las personas revisadas salga con orientación verbal y nota para su médico, y que ningún tratamiento lo cambie el equipo.',
      'Conocer, a los 30 días y por medio del aliado, qué proporción de las notas respondió el médico tratante.',
    ],
    incluye: [
      'Revisión de lo que la persona trae: formulados, de venta libre y productos naturales.',
      'Detección de duplicidades, vencidos, problemas de almacenamiento y de uso, posibles interacciones y medicamentos potencialmente inapropiados.',
      'Nota escrita para el médico tratante y educación a la persona y su cuidador.',
      'Orientación sobre la disposición segura de los vencidos.',
    ],
    excluye: [
      'Suspender, cambiar o ajustar dosis: la decisión es del médico tratante.',
      'Dispensar medicamentos o quedarse con copias de fórmulas e historias.',
      'Revisar sin el consentimiento de la persona, que guarda el aliado.',
      'Publicar casos sin protocolo y aval de un comité de ética [[res8430]].',
    ],
    poblacion: [
      'Personas mayores y polimedicadas de hogares geriátricos, centros día y asociaciones de pacientes, en instituciones que cumplen sus condiciones de funcionamiento [[ley1315]].',
      'Voluntarios: químicos farmacéuticos con tarjeta profesional; estudiantes como apoyo, siempre supervisados.',
    ],
    entregables: [
      { codigo: '2.1', nombre: 'Acta aprobada', criterio: 'Firmada por la patrocinadora.' },
      { codigo: '2.2', nombre: 'Protocolo y formato de revisión', criterio: 'Con criterios explícitos y aprobado por el líder QF.' },
      { codigo: '2.3', nombre: 'Modelo de nota para el médico', criterio: 'Respetuosa, breve y sin decisiones terapéuticas.' },
      { codigo: '2.4', nombre: 'Preparación del equipo', criterio: 'Sesión de 2 horas sobre el protocolo y la comunicación con la persona mayor.' },
      { codigo: '2.5', nombre: 'Autorización del aliado y consentimiento', criterio: 'Firmados antes de la jornada; el consentimiento queda con el aliado.' },
      { codigo: '2.6', nombre: 'Jornada piloto realizada', criterio: 'Registrada en el aula con sus cifras.' },
      { codigo: '2.7', nombre: 'Informe de resultados agregados', criterio: 'Problemas por tipo y respuesta de los médicos, sin datos personales.' },
    ],
    cronograma: [
      { semanas: '1–2', fase: 'Inicio', actividades: 'Acta e identificación de instituciones candidatas.', hito: 'Acta aprobada.' },
      { semanas: '3–6', fase: 'Planeación', actividades: 'Protocolo, formato y nota; autorización del aliado; preparación del equipo; jornada creada en el aula en preparación.', hito: 'Protocolo aprobado.' },
      { semanas: '7–8', fase: 'Ejecución', actividades: 'Convocatoria (con aprobación) y jornada piloto en bloques de 20 minutos por persona.', hito: 'Cifras en el aula en 72 horas.' },
      { semanas: '9–12', fase: 'Evaluación', actividades: 'Respuesta de los médicos a 30 días (por el aliado), encuesta y lecciones.', hito: 'Decisión escrita y calendario.' },
    ],
    equipo: [
      { rol: 'Líder QF del proyecto', hace: 'Protocolo, criterios, supervisión y doble revisión de cada nota.' },
      { rol: 'Químicos farmacéuticos voluntarios', hace: 'Revisión y orientación, uno por persona.' },
      { rol: 'Estudiantes de apoyo', hace: 'Recepción, organización de los medicamentos y registro sin datos.' },
      { rol: 'Coordinación del aliado', hace: 'Consentimientos, horarios, cuidadores y entrega de las notas al médico.' },
    ],
    interesados: [
      { quien: 'Personas mayores y cuidadores', espera: 'Entender sus medicamentos y sentirse escuchados.', como: 'Orientación personal y nota escrita.' },
      { quien: 'Hogares y asociaciones', espera: 'Menos problemas con la medicación de sus residentes.', como: 'Informe agregado y recomendaciones generales.' },
      { quien: 'Médicos tratantes', espera: 'Información útil y respeto por su criterio.', como: 'Nota breve, con fuente y sin órdenes.' },
      { quien: 'Voluntarios QF', espera: 'Practicar la revisión con método.', como: 'Preparación y constancia.' },
    ],
    riesgos: [
      { riesgo: 'Una recomendación equivocada.', prob: 'baja', impacto: 'alta', respuesta: 'Criterios explícitos y doble revisión por el líder QF.', dueno: 'Líder QF' },
      { riesgo: 'La persona suspende un medicamento por su cuenta.', prob: 'media', impacto: 'alta', respuesta: 'Mensaje oral y escrito: «no suspenda nada sin hablar con su médico».', dueno: 'Químicos farmacéuticos' },
      { riesgo: 'Molestia del médico tratante.', prob: 'media', impacto: 'media', respuesta: 'Nota respetuosa, con fuente y entregada por el aliado.', dueno: 'Líder QF' },
      { riesgo: 'Datos sensibles fuera de control.', prob: 'media', impacto: 'alta', respuesta: 'El formato se queda con la persona o el aliado; Edvanta solo registra cifras.', dueno: 'Gestión de proyectos' },
      { riesgo: 'Cansancio de la persona mayor.', prob: 'media', impacto: 'baja', respuesta: 'Citas de 20 minutos, sillas y acompañante.', dueno: 'Coordinación del aliado' },
    ],
    recursos: [
      { rubro: 'Formatos impresos y bolsas para organizar medicamentos', quien: 'Edvanta' },
      { rubro: 'Acceso a fuentes de información de medicamentos', quien: 'Edvanta (fuentes abiertas del vademécum)' },
      { rubro: 'Transporte del equipo', quien: 'Edvanta o patrocinio declarado' },
      { rubro: 'Espacio y logística', quien: 'Aliado' },
    ],
    indicadores: [
      { nombre: 'Personas revisadas', formula: 'Beneficiados registrados al cerrar la jornada', meta: 'Hasta 20 en el piloto (propuesta)', fuente: 'Aula' },
      { nombre: 'Problemas por persona', formula: 'Problemas detectados / personas revisadas', meta: 'Se reporta', fuente: 'Informe agregado' },
      { nombre: 'Notas entregadas', formula: 'Personas con nota / personas revisadas', meta: '100 %', fuente: 'Informe agregado' },
      { nombre: 'Respuesta del médico', formula: 'Notas respondidas a 30 días / notas entregadas', meta: 'Se reporta', fuente: 'Aliado' },
      { nombre: 'Satisfacción', formula: 'Promedio de 1 a 5 de personas y aliado', meta: '≥ 4', fuente: 'Encuesta' },
    ],
    cierre: [
      'Informe agregado entregado al aliado y a la patrocinadora.',
      'Constancias para el equipo.',
      'Calendario trimestral con la misma institución u otra.',
    ],
    jornada: {
      titulo: 'Jornada piloto de revisión de medicamentos',
      descripcion: 'Las personas mayores y polimedicadas de la institución aliada traen todos sus medicamentos. Un químico farmacéutico los revisa con un método estandarizado, orienta a la persona y le entrega una nota para su médico tratante. No se cambian tratamientos.',
      modalidad: 'presencial',
      horas: 4,
      cupos: 8,
      requisitos: 'Químicos farmacéuticos con tarjeta profesional; estudiantes como apoyo, supervisados. Asistir a la preparación de 2 horas sobre el protocolo.',
    },
    marketing: {
      objetivos: {
        social: 'Conseguir las primeras instituciones aliadas y químicos farmacéuticos que quieran revisar con método.',
        empresarial: 'Mostrar el valor de la atención farmacéutica bien hecha y abrir, más adelante y con aprobación, un programa pagado de revisión periódica para instituciones.',
      },
      publicos: [
        { quien: 'Hogares geriátricos y centros día', necesita: 'Apoyo con la medicación de sus residentes.', mensaje: 'Una revisión con químico farmacéutico y un informe para el médico, sin costo en el piloto.' },
        { quien: 'Asociaciones de pacientes', necesita: 'Resolver dudas de medicamentos con alguien que sabe.', mensaje: 'Trae todos tus medicamentos: los revisamos contigo.' },
        { quien: 'Químicos farmacéuticos', necesita: 'Practicar la revisión de la medicación con criterios.', mensaje: 'Revisa con método, aprende con casos reales y supervisión.' },
        { quien: 'Familias y cuidadores', necesita: 'Saber qué toma su familiar y por qué.', mensaje: 'Una nota clara para llevar al médico.' },
      ],
      propuesta: 'Revisión de la medicación con método, por químicos farmacéuticos, que respeta al médico tratante y no deja datos en ninguna parte.',
      mensajes: [
        'Cinco señales de que conviene revisar los medicamentos de una persona mayor.',
        'Por qué no hay que suspender nada sin hablar con el médico.',
        'Qué encontramos en la jornada, en cifras.',
      ],
      canales: [
        { canal: 'Contacto directo con instituciones', uso: 'Carta y visita del líder QF.' },
        { canal: 'Comunidad Feliz Sin Tiroides y otras de pacientes', uso: 'Invitación a una jornada para la asociación, si la patrocinadora lo aprueba.' },
        { canal: 'LinkedIn', uso: 'Contenidos sobre polimedicación con sus fuentes y el informe del piloto.' },
        { canal: 'Aula', uso: 'Aviso en las salas de atención farmacéutica y botón de la línea.' },
        { canal: 'Correo', uso: 'Apagado.' },
      ],
      calendario: [
        { semanas: '1–3', accion: 'Lista de instituciones candidatas y carta de presentación.' },
        { semanas: '3–6', accion: 'Dos contenidos educativos sobre polimedicación y uno sobre el método de revisión.' },
        { semanas: '6–7', accion: 'Convocatoria aprobada de químicos farmacéuticos voluntarios.' },
        { semanas: '8', accion: 'Jornada piloto; cobertura del equipo, nunca de residentes.' },
        { semanas: '10–12', accion: 'Informe en cifras y propuesta de calendario a la institución.' },
      ],
      embudo: [
        { etapa: 'Levantar la mano', accion: 'Lista de interés de la línea.', producto: 'Gratis' },
        { etapa: 'Prepararse', accion: 'Sesión de 2 horas sobre el protocolo.', producto: 'Gratis' },
        { etapa: 'Participar', accion: 'Jornada y constancia.', producto: 'Gratis' },
        { etapa: 'Formarse', accion: 'Seguimiento farmacoterapéutico y seguridad del paciente.', producto: 'Ebooks «Seguridad del paciente y del medicamento» y «Atención farmacéutica en enfermedades crónicas»; Kit de Atención Farmacéutica Pro, si están a la venta' },
        { etapa: 'Institución', accion: 'Programa de revisión periódica.', producto: 'Por diseñar; requiere aprobación de precio y alcance' },
      ],
      indicadores: [
        { nombre: 'Instituciones contactadas / aliadas', meta: '1 aliada en la semana 6' },
        { nombre: 'QF voluntarios confirmados', meta: '2 por jornada' },
        { nombre: 'Instituciones que piden una segunda jornada', meta: 'Se reporta' },
      ],
      noSeHace: [
        'Fotos de residentes, de sus medicamentos o de sus fórmulas.',
        'Casos publicados con detalles que permitan reconocer a alguien.',
        'Recomendaciones de marcas o productos.',
      ],
    },
  },

  /* ── EET-03 ─────────────────────────────────────────────── */
  {
    codigo: 'EET-03',
    linea: 'instituciones-de-dificil-acceso',
    nombre: 'Servicio farmacéutico acompañado: apoyo a instituciones de difícil acceso',
    lema: 'Su servicio farmacéutico no está solo.',
    resumen: 'Acompañamiento, sobre todo en línea, a hospitales, puestos de salud y servicios farmacéuticos rurales o apartados: capacitación del personal, almacenamiento, cadena de frío, farmacovigilancia y procedimientos, con lo que la institución pide y autoriza.',
    justificacion: [
      'El servicio farmacéutico en Colombia se rige por un modelo de gestión y un manual de condiciones esenciales y procedimientos que aplica a toda persona que realice actividades o procesos del servicio [[res1403]], dentro de la reglamentación compilada del sector salud [[dec780]].',
      'El Plan Nacional de Salud Rural ordena líneas de gobernanza, de salud pública para la ruralidad y de garantía de la calidad [[dec351]]; acompañar a los servicios farmacéuticos apartados es una forma concreta de aportar a esa calidad. Las buenas prácticas de farmacia piden estándares de calidad en todos los servicios, no solo en las ciudades [[gpp2011]].',
      'Los errores y daños con medicamentos son un problema mundial que la OMS se propuso reducir [[donaldson2017]]; capacitar al personal en almacenamiento, cadena de frío y reporte de eventos ataca causas conocidas sin necesidad de viajar siempre.',
    ],
    objetivoGeneral: 'Fortalecer el servicio farmacéutico de instituciones apartadas con capacitación y acompañamiento técnico gratuito, medible y autorizado por la institución.',
    objetivos: [
      'Aplicar, antes de la semana 6, un autodiagnóstico basado en el manual de condiciones esenciales en 2 instituciones piloto [[res1403]].',
      'Acompañar a cada institución durante 8 semanas: 4 sesiones virtuales en vivo, grabadas, y plantillas descargables.',
      'Hacer una visita presencial solo si la institución la pide y es segura.',
      'Medir a los 90 días el porcentaje de acciones del plan de mejora que la institución reporta como cerradas.',
    ],
    incluye: [
      'Capacitación del personal en almacenamiento, cadena de frío, farmacovigilancia, gestión de vencidos y procedimientos.',
      'Revisión de los documentos que la institución decide compartir.',
      'Plantillas y material autoformativo para el personal que rota.',
    ],
    excluye: [
      'Auditorías con efecto regulatorio o certificaciones de cumplimiento: Edvanta no es autoridad.',
      'Acceso a datos de pacientes o a los sistemas de la institución.',
      'Reemplazar a la dirección técnica del servicio.',
      'Asesoría pagada disfrazada de voluntariado.',
    ],
    poblacion: [
      'Hospitales de baja complejidad, puestos de salud, ESE y servicios farmacéuticos rurales o apartados.',
      'Voluntarios: profesionales de calidad, servicio farmacéutico, farmacovigilancia y asuntos regulatorios.',
    ],
    entregables: [
      { codigo: '3.1', nombre: 'Acta aprobada', criterio: 'Firmada por la patrocinadora.' },
      { codigo: '3.2', nombre: 'Acuerdo de alcance y confidencialidad', criterio: 'Firmado con cada institución.' },
      { codigo: '3.3', nombre: 'Autodiagnóstico', criterio: 'Lista de chequeo basada en el manual, diligenciada por la institución.' },
      { codigo: '3.4', nombre: 'Plan de mejora', criterio: 'Acciones priorizadas con responsable de la institución.' },
      { codigo: '3.5', nombre: 'Cuatro sesiones y plantillas', criterio: 'Grabadas y disponibles para el personal.' },
      { codigo: '3.6', nombre: 'Seguimiento a 90 días', criterio: 'Acciones cerradas reportadas por la institución.' },
    ],
    cronograma: [
      { semanas: '1–2', fase: 'Inicio', actividades: 'Acta y lista de instituciones candidatas.', hito: 'Acta aprobada.' },
      { semanas: '3–5', fase: 'Planeación', actividades: 'Acuerdos, autodiagnóstico y equipo de voluntarios expertos; sesiones creadas en el aula como iniciativas virtuales.', hito: 'Dos acuerdos firmados.' },
      { semanas: '6–13', fase: 'Ejecución', actividades: 'Cuatro sesiones en vivo y acompañamiento por mensajes.', hito: 'Plan de mejora en marcha.' },
      { semanas: '14–26', fase: 'Evaluación', actividades: 'Seguimiento a 90 días y lecciones.', hito: 'Informe y decisión.' },
    ],
    equipo: [
      { rol: 'Líder QF del proyecto', hace: 'Diseño del acompañamiento y calidad técnica de las sesiones.' },
      { rol: 'Voluntarios expertos', hace: 'Una sesión cada uno, en su especialidad.' },
      { rol: 'Contacto de la institución', hace: 'Convoca a su personal y reporta el avance del plan.' },
      { rol: 'Gestión de proyectos', hace: 'Acuerdos, calendario y seguimiento.' },
    ],
    interesados: [
      { quien: 'Directores y gerentes de la institución', espera: 'Mejorar sin costo y sin exponerse.', como: 'Acuerdo de alcance y confidencialidad.' },
      { quien: 'Personal del servicio farmacéutico', espera: 'Herramientas prácticas.', como: 'Sesiones cortas y plantillas.' },
      { quien: 'Secretarías departamentales de salud', espera: 'Instituciones mejor preparadas.', como: 'Informe general si la institución lo autoriza.' },
      { quien: 'Voluntarios expertos', espera: 'Aportar su experiencia y ser reconocidos.', como: 'Constancia y mención.' },
    ],
    riesgos: [
      { riesgo: 'Mala conectividad.', prob: 'alta', impacto: 'media', respuesta: 'Sesiones grabadas, materiales livianos y envío por mensajería.', dueno: 'Gestión de proyectos' },
      { riesgo: 'La institución lo vive como una auditoría.', prob: 'media', impacto: 'media', respuesta: 'Acuerdo de alcance: acompañamos, no evaluamos ni reportamos.', dueno: 'Líder QF' },
      { riesgo: 'Rotación del personal.', prob: 'alta', impacto: 'media', respuesta: 'Material autoformativo que queda en la institución.', dueno: 'Líder QF' },
      { riesgo: 'Filtración de documentos de la institución.', prob: 'baja', impacto: 'alta', respuesta: 'Acuerdo de confidencialidad y documentos fuera del aula.', dueno: 'Gestión de proyectos' },
      { riesgo: 'Conflicto de interés con la venta.', prob: 'media', impacto: 'media', respuesta: 'Ningún producto se ofrece durante el acompañamiento.', dueno: 'Patrocinadora' },
    ],
    recursos: [
      { rubro: 'Plataforma de videollamada y grabación', quien: 'Edvanta' },
      { rubro: 'Plantillas y material autoformativo', quien: 'Edvanta y voluntarios' },
      { rubro: 'Visita presencial opcional', quien: 'Institución, aliado o patrocinio declarado' },
    ],
    indicadores: [
      { nombre: 'Instituciones acompañadas', formula: 'Instituciones con acuerdo y al menos 2 sesiones', meta: '2 en el piloto (propuesta)', fuente: 'Archivo del proyecto' },
      { nombre: 'Personal capacitado', formula: 'Beneficiados registrados en las sesiones', meta: 'Se reporta', fuente: 'Aula' },
      { nombre: 'Acciones cerradas a 90 días', formula: 'Acciones cerradas / acciones del plan', meta: '≥ 50 % (propuesta)', fuente: 'Institución' },
      { nombre: 'Satisfacción', formula: 'Promedio de 1 a 5', meta: '≥ 4', fuente: 'Encuesta' },
    ],
    cierre: [
      'Informe por institución, entregado solo a ella.',
      'Informe agregado para la patrocinadora, sin nombres si la institución no lo autoriza.',
      'Constancias para los voluntarios expertos.',
    ],
    jornada: {
      titulo: 'Sesión de acompañamiento al servicio farmacéutico',
      descripcion: 'Sesión virtual en vivo para el personal del servicio farmacéutico de una institución aliada de difícil acceso: almacenamiento, cadena de frío, farmacovigilancia o procedimientos, según su autodiagnóstico. Queda grabada para el personal de la institución.',
      modalidad: 'virtual',
      horas: 2,
      cupos: 4,
      requisitos: 'Profesionales con experiencia en servicio farmacéutico, calidad, farmacovigilancia o asuntos regulatorios. Firmar el acuerdo de confidencialidad.',
    },
    marketing: {
      objetivos: {
        social: 'Que dos instituciones apartadas acepten el acompañamiento y lo terminen.',
        empresarial: 'Construir reputación ante redes de IPS y secretarías, y abrir con aprobación programas pagados de formación para redes que sí pueden pagarlos.',
      },
      publicos: [
        { quien: 'Gerentes de ESE y hospitales rurales', necesita: 'Cumplir y mejorar con poco personal.', mensaje: 'Acompañamiento gratuito, a su ritmo y sin auditorías.' },
        { quien: 'Regentes y QF de esos servicios', necesita: 'Herramientas y alguien a quien preguntar.', mensaje: 'Su servicio farmacéutico no está solo.' },
        { quien: 'Profesionales expertos de la comunidad', necesita: 'Aportar lo que saben.', mensaje: 'Una sesión tuya mejora un servicio entero.' },
        { quien: 'Redes de IPS (comercial)', necesita: 'Formar a su personal de forma continua.', mensaje: 'El mismo método, a escala y con certificado.' },
      ],
      propuesta: 'Acompañamiento técnico gratuito, en línea, confidencial y a la medida de lo que la institución pide.',
      mensajes: [
        'Tres cosas que se pueden mejorar en almacenamiento esta semana.',
        'Cadena de frío sin miedo: lo que hay que registrar.',
        'Cómo fue acompañar a un servicio farmacéutico apartado (con permiso de la institución).',
      ],
      canales: [
        { canal: 'Contacto directo y secretarías de salud', uso: 'Carta de presentación y llamada.' },
        { canal: 'LinkedIn', uso: 'Contenido técnico y llamado a voluntarios expertos.' },
        { canal: 'Aula', uso: 'Botón de la línea en las salas de calidad, farmacovigilancia y regulatorio.' },
        { canal: 'Correo', uso: 'Apagado.' },
      ],
      calendario: [
        { semanas: '1–3', accion: 'Llamado a voluntarios expertos y carta a instituciones candidatas.' },
        { semanas: '4–6', accion: 'Contenido técnico breve en LinkedIn.' },
        { semanas: '6–13', accion: 'Sesiones; nada se publica sobre la institución sin su permiso.' },
        { semanas: '14–26', accion: 'Caso de éxito autorizado y propuesta para redes de IPS.' },
      ],
      embudo: [
        { etapa: 'Levantar la mano', accion: 'Voluntarios expertos en la lista de la línea.', producto: 'Gratis' },
        { etapa: 'Participar', accion: 'Dar una sesión y recibir constancia.', producto: 'Gratis' },
        { etapa: 'Formarse', accion: 'Profundizar en calidad y farmacovigilancia.', producto: 'Cursos del aula de farmacovigilancia y gestión de calidad, con certificado' },
        { etapa: 'Institución', accion: 'Programa de formación para redes.', producto: 'Por diseñar; requiere aprobación' },
      ],
      indicadores: [
        { nombre: 'Voluntarios expertos confirmados', meta: '4 antes de la semana 5' },
        { nombre: 'Instituciones que terminan el acompañamiento', meta: '2 de 2' },
        { nombre: 'Propuestas comerciales a redes, aprobadas', meta: 'Se reporta' },
      ],
      noSeHace: [
        'Publicar el nombre o los problemas de una institución sin su permiso escrito.',
        'Vender durante el acompañamiento.',
        'Presentarse como auditor o autoridad.',
      ],
    },
  },

  /* ── EET-04 ─────────────────────────────────────────────── */
  {
    codigo: 'EET-04',
    linea: 'educacion-en-salud',
    nombre: 'Entender mis medicamentos: educación en salud en la comunidad',
    lema: 'Saber usar un medicamento también es salud.',
    resumen: 'Talleres de 60 minutos en juntas de acción comunal, bibliotecas, empresas, colegios y comunidades de pacientes: uso prudente de antibióticos, automedicación, botiquín del hogar, cómo leer una fórmula y disposición de vencidos, con materiales revisados por un químico farmacéutico.',
    justificacion: [
      'La alfabetización en salud reúne el conocimiento, la motivación y las competencias para acceder, entender, valorar y aplicar información de salud en la atención, la prevención y la promoción [[sorensen2012]]. Un taller sobre medicamentos trabaja justamente esas competencias.',
      'La Ruta Integral de Atención para la Promoción y Mantenimiento de la Salud integra intervenciones individuales, colectivas y poblacionales de promoción y prevención [[res3280]], dentro del Plan Decenal de Salud Pública [[res1035]]. Las buenas prácticas de farmacia incluyen la promoción de la salud entre las tareas del farmacéutico [[gpp2011]].',
      'La educación no es publicidad: la información no publicitaria, la promoción y la publicidad de medicamentos tienen reglas propias [[res1896]], así que los talleres no nombran marcas ni recomiendan productos.',
    ],
    objetivoGeneral: 'Mejorar lo que las personas saben y hacen con sus medicamentos mediante talleres comunitarios breves, gratuitos y basados en evidencia.',
    objetivos: [
      'Tener, en la semana 8, un banco de 4 talleres de 60 minutos con guion, presentación y material imprimible, escrito por un grupo de proyecto del aula (tipo «Guías de la comunidad») y revisado por un químico farmacéutico.',
      'Dar 3 talleres piloto con aliados distintos antes de la semana 14.',
      'Medir antes y después con 3 preguntas anónimas por taller, sin datos personales.',
      'Publicar una versión virtual para comunidades de pacientes, si la patrocinadora lo aprueba.',
    ],
    incluye: [
      'Talleres sobre uso prudente de antibióticos, automedicación, botiquín del hogar, lectura de la fórmula y disposición de vencidos.',
      'Material imprimible que se queda con el aliado.',
      'Respuesta posterior, por medio del aliado, a las preguntas que no se resuelvan en el taller.',
    ],
    excluye: [
      'Nombrar marcas, recomendar productos o dar dosis individuales [[res1896]].',
      'Talleres con menores de edad fuera de su institución educativa y sus reglas [[ley1098]].',
      'Recoger datos de salud de los asistentes.',
    ],
    poblacion: [
      'Juntas de acción comunal, bibliotecas, cajas de compensación, empresas, colegios y comunidades de pacientes.',
      'Voluntarios: toda la comunidad Edvanta, con un químico farmacéutico que revisa los materiales.',
    ],
    entregables: [
      { codigo: '4.1', nombre: 'Acta aprobada', criterio: 'Firmada por la patrocinadora.' },
      { codigo: '4.2', nombre: 'Grupo de proyecto en el aula', criterio: 'Abierto como «Guías de la comunidad», con autores y pares.' },
      { codigo: '4.3', nombre: 'Banco de 4 talleres', criterio: 'Guion, presentación e imprimible revisados por un QF, con sus fuentes en Vancouver.' },
      { codigo: '4.4', nombre: 'Medición antes y después', criterio: '3 preguntas anónimas por taller.' },
      { codigo: '4.5', nombre: 'Tres talleres piloto', criterio: 'Registrados en el aula con sus cifras.' },
      { codigo: '4.6', nombre: 'Versión virtual para pacientes', criterio: 'Solo con aprobación.' },
    ],
    cronograma: [
      { semanas: '1–2', fase: 'Inicio', actividades: 'Acta y apertura del grupo de proyecto.', hito: 'Acta aprobada.' },
      { semanas: '3–8', fase: 'Planeación', actividades: 'Escritura, revisión de pares y revisión del QF; aliados para los pilotos.', hito: 'Banco de talleres aprobado.' },
      { semanas: '9–14', fase: 'Ejecución', actividades: 'Tres talleres piloto.', hito: 'Cifras en el aula.' },
      { semanas: '15–16', fase: 'Evaluación', actividades: 'Resultados antes y después y ajustes al material.', hito: 'Versión 2 del banco.' },
    ],
    equipo: [
      { rol: 'Líder QF del proyecto', hace: 'Revisión técnica final de cada taller.' },
      { rol: 'Grupo de proyecto del aula', hace: 'Escribir, verificar fuentes y revisar entre pares.' },
      { rol: 'Talleristas voluntarios', hace: 'Dar el taller con el guion.' },
      { rol: 'Aliado', hace: 'Lugar, público y entrega de respuestas pendientes.' },
    ],
    interesados: [
      { quien: 'Asistentes', espera: 'Información clara y útil.', como: 'Taller corto y material para llevar.' },
      { quien: 'Aliados comunitarios', espera: 'Actividades de valor para su gente.', como: 'Calendario acordado.' },
      { quien: 'Empresas', espera: 'Bienestar para sus trabajadores.', como: 'Taller dentro de su plan de bienestar.' },
      { quien: 'Comunidades de pacientes', espera: 'Respuestas de alguien confiable.', como: 'Versión virtual.' },
    ],
    riesgos: [
      { riesgo: 'Que un taller parezca publicidad.', prob: 'baja', impacto: 'alta', respuesta: 'Sin marcas, sin productos y con revisión del QF.', dueno: 'Líder QF' },
      { riesgo: 'Preguntas de casos personales.', prob: 'alta', impacto: 'media', respuesta: 'Orientar a su médico o farmacéutico; no se dan dosis individuales.', dueno: 'Talleristas' },
      { riesgo: 'Poco público.', prob: 'media', impacto: 'media', respuesta: 'El aliado convoca a su propia gente.', dueno: 'Aliado' },
      { riesgo: 'Material desactualizado.', prob: 'media', impacto: 'media', respuesta: 'Revisión anual con fecha en cada pieza.', dueno: 'Líder QF' },
    ],
    recursos: [
      { rubro: 'Impresión del material', quien: 'Aliado o Edvanta' },
      { rubro: 'Diseño de las piezas', quien: 'Edvanta' },
      { rubro: 'Transporte de talleristas', quien: 'Voluntarios o patrocinio declarado' },
    ],
    indicadores: [
      { nombre: 'Talleres realizados', formula: 'Jornadas realizadas de la línea', meta: '3 en el piloto (propuesta)', fuente: 'Aula' },
      { nombre: 'Asistentes', formula: 'Beneficiados registrados', meta: 'Se reporta', fuente: 'Aula' },
      { nombre: 'Mejora en las respuestas', formula: 'Respuestas correctas después − antes, en puntos porcentuales', meta: 'Se reporta', fuente: 'Medición anónima' },
      { nombre: 'Aliados que piden otro taller', formula: 'Aliados que repiten / aliados', meta: '≥ 2 de 3', fuente: 'Archivo del proyecto' },
    ],
    cierre: [
      'Banco de talleres versión 2 publicado para la comunidad.',
      'Constancias de autoría y de tallerista.',
      'Calendario del semestre con aliados.',
    ],
    jornada: {
      titulo: 'Taller piloto «Entender mis medicamentos»',
      descripcion: 'Taller comunitario de 60 minutos sobre el uso correcto de los medicamentos: automedicación, antibióticos, botiquín del hogar y disposición de vencidos. Sin marcas ni recomendaciones de productos. Material revisado por un químico farmacéutico.',
      modalidad: 'presencial',
      horas: 2,
      cupos: 3,
      requisitos: 'Haber leído el guion del taller. Un químico farmacéutico revisa el material antes de cada jornada.',
    },
    marketing: {
      objetivos: {
        social: 'Que la comunidad entienda mejor sus medicamentos y que los aliados pidan más talleres.',
        empresarial: 'Ganar visibilidad de marca entre el público general y abrir, con aprobación, talleres pagados de bienestar para empresas.',
      },
      publicos: [
        { quien: 'Juntas de acción comunal, bibliotecas y cajas de compensación', necesita: 'Actividades útiles y gratuitas.', mensaje: 'Un taller corto que la gente aplica al llegar a casa.' },
        { quien: 'Empresas (bienestar laboral)', necesita: 'Actividades de salud para su personal.', mensaje: 'Bienestar con evidencia, sin publicidad.' },
        { quien: 'Comunidades de pacientes', necesita: 'Respuestas confiables.', mensaje: 'Saber usar un medicamento también es salud.' },
        { quien: 'Voluntarios y autores del aula', necesita: 'Publicar y enseñar.', mensaje: 'Escribe un taller que se dé en todo el país.' },
      ],
      propuesta: 'Talleres de 60 minutos, gratuitos para la comunidad, con material revisado por químicos farmacéuticos y sin publicidad.',
      mensajes: [
        'Antibióticos: cuándo sí, cuándo no y por qué no guardar los que sobran.',
        'Tu botiquín del hogar en cinco pasos.',
        'Qué hacer con los medicamentos vencidos.',
      ],
      canales: [
        { canal: 'Aliados comunitarios', uso: 'Ellos convocan a su gente con nuestra pieza.' },
        { canal: 'Instagram y Facebook', uso: 'Piezas educativas cortas con la fuente.' },
        { canal: 'Comunidad Feliz Sin Tiroides', uso: 'Versión virtual para pacientes, con aprobación.' },
        { canal: 'LinkedIn', uso: 'Oferta de bienestar para empresas (comercial, con aprobación).' },
        { canal: 'Correo', uso: 'Apagado.' },
      ],
      calendario: [
        { semanas: '1–8', accion: 'Mientras se escriben los talleres: una pieza educativa por semana.' },
        { semanas: '9–14', accion: 'Pieza de convocatoria para cada aliado y cobertura del equipo.' },
        { semanas: '15–16', accion: 'Resultados antes y después en una pieza y propuesta a empresas.' },
      ],
      embudo: [
        { etapa: 'Conocer', accion: 'Piezas educativas.', producto: 'Gratis' },
        { etapa: 'Asistir', accion: 'Taller comunitario.', producto: 'Gratis' },
        { etapa: 'Profundizar', accion: 'Contenido para pacientes de Edvanta.', producto: 'Artículos y guías gratuitas' },
        { etapa: 'Empresa', accion: 'Talleres de bienestar.', producto: 'Por diseñar; requiere aprobación de precio' },
        { etapa: 'Autor', accion: 'Escribir un taller en un grupo de proyecto.', producto: 'Constancia de autoría' },
      ],
      indicadores: [
        { nombre: 'Aliados con taller agendado', meta: '3 antes de la semana 9' },
        { nombre: 'Guardados y compartidos de las piezas', meta: 'Se reporta' },
        { nombre: 'Empresas interesadas', meta: 'Se reporta' },
      ],
      noSeHace: [
        'Marcas, productos o descuentos en el material.',
        'Fotos de asistentes sin su permiso escrito; nunca de menores.',
        'Consejos de dosis o de tratamiento individual.',
      ],
    },
  },

  /* ── EET-05 ─────────────────────────────────────────────── */
  {
    codigo: 'EET-05',
    linea: 'encuentros',
    nombre: 'Encuentros Edvanta: comunidad de práctica farmacéutica',
    lema: 'Lo que aprendemos en territorio, lo compartimos aquí.',
    resumen: 'Encuentros virtuales cada trimestre y uno presencial al año para conocerse, presentar lo que dejaron las jornadas, mostrar los grupos de proyecto y armar los equipos de lo que sigue.',
    justificacion: [
      'Las comunidades de práctica en salud pasaron de ser espacios para aprender e intercambiar conocimiento a herramientas para mejorar la práctica clínica y llevar la evidencia a la práctica; su efecto es difícil de atribuir porque las intervenciones son complejas [[ranmuthugala2011]]. Por eso aquí se mide lo que sí se puede contar: quién vuelve y quién se suma a algo.',
      'La acción voluntaria es una forma de participación ciudadana que la ley reconoce y promueve [[ley720]]; reconocerla en público hace que la gente vuelva.',
      'Lo que se presenta en los encuentros puede convertirse en publicación: los grupos de proyecto del aula ya firman la autoría según los criterios del ICMJE [[icmje2026]], y las referencias se escriben en norma Vancouver [[patrias2007]].',
    ],
    objetivoGeneral: 'Hacer de los encuentros el lugar donde la comunidad se reconoce, aprende de las jornadas y se compromete con la siguiente.',
    objetivos: [
      'Un encuentro virtual de 90 minutos cada trimestre: cifras de las jornadas, un caso de aprendizaje, grupos de proyecto y apertura de equipos.',
      'Un encuentro presencial al año, con patrocinio declarado y sin costo para quien participa en las salas y los grupos.',
      'Que al menos el 20 % de los asistentes se sume a una sala, un grupo o una jornada en los 30 días siguientes (propuesta).',
    ],
    incluye: [
      'Presentación de resultados de los proyectos con las cifras del aula.',
      'Reconocimiento público a voluntarios y autores que lo acepten.',
      'Mesa de armado de equipos para las próximas jornadas.',
    ],
    excluye: [
      'Cobrar a los miembros de salas y grupos.',
      'Charlas que promocionen medicamentos o productos de la industria [[res1896]].',
      'Grabar sin avisar al inicio.',
    ],
    poblacion: [
      'Toda la comunidad de Edvanta: miembros de salas y grupos, voluntarios, aliados e invitados.',
    ],
    entregables: [
      { codigo: '5.1', nombre: 'Acta aprobada', criterio: 'Firmada por la patrocinadora.' },
      { codigo: '5.2', nombre: 'Formato del encuentro', criterio: 'Agenda de 90 minutos y roles.' },
      { codigo: '5.3', nombre: 'Primer encuentro virtual', criterio: 'Registrado en el aula como iniciativa virtual.' },
      { codigo: '5.4', nombre: 'Equipos armados', criterio: 'Inscritos en las jornadas abiertas.' },
      { codigo: '5.5', nombre: 'Plan del encuentro presencial anual', criterio: 'Con sede, patrocinio y presupuesto aprobados.' },
    ],
    cronograma: [
      { semanas: '1–2', fase: 'Inicio', actividades: 'Acta y formato.', hito: 'Acta aprobada.' },
      { semanas: '3–5', fase: 'Planeación', actividades: 'Agenda, invitados, encuentro creado en el aula.', hito: 'Agenda cerrada.' },
      { semanas: '6', fase: 'Ejecución', actividades: 'Primer encuentro virtual.', hito: 'Cifras en el aula.' },
      { semanas: '7–10', fase: 'Evaluación', actividades: 'Seguimiento a quién se sumó a algo en 30 días.', hito: 'Decisión y fecha del siguiente.' },
    ],
    equipo: [
      { rol: 'Anfitriona', hace: 'Karla Hernández o quien ella designe.' },
      { rol: 'Gestión de proyectos', hace: 'Agenda, cifras y seguimiento.' },
      { rol: 'Líderes de proyecto', hace: 'Cinco minutos cada uno con sus resultados.' },
      { rol: 'Moderación', hace: 'Chat, preguntas y tiempos.' },
    ],
    interesados: [
      { quien: 'Comunidad', espera: 'Conocerse y ver resultados.', como: 'Encuentro breve y bien moderado.' },
      { quien: 'Aliados', espera: 'Reconocimiento.', como: 'Espacio en la agenda.' },
      { quien: 'Patrocinadores', espera: 'Visibilidad honesta.', como: 'Mención declarada.' },
      { quien: 'Empleadores', espera: 'Conocer talento.', como: 'Invitación a encuentros abiertos.' },
    ],
    riesgos: [
      { riesgo: 'Baja asistencia.', prob: 'media', impacto: 'media', respuesta: 'Horario votado en las salas y recordatorio en el aula.', dueno: 'Gestión de proyectos' },
      { riesgo: 'Que se vuelva una vitrina comercial.', prob: 'media', impacto: 'media', respuesta: 'Máximo 5 minutos de anuncios de Edvanta al final.', dueno: 'Patrocinadora' },
      { riesgo: 'Datos o fotos de beneficiarios en las presentaciones.', prob: 'baja', impacto: 'alta', respuesta: 'Revisión previa de cada presentación.', dueno: 'Gestión de proyectos' },
    ],
    recursos: [
      { rubro: 'Plataforma de videollamada', quien: 'Edvanta' },
      { rubro: 'Sede, alimentación y logística del encuentro presencial', quien: 'Patrocinio declarado' },
    ],
    indicadores: [
      { nombre: 'Asistentes', formula: 'Participantes registrados en el aula', meta: 'Se reporta', fuente: 'Aula' },
      { nombre: 'Se suman a algo en 30 días', formula: 'Asistentes que entran a una sala, grupo o jornada / asistentes', meta: '≥ 20 % (propuesta)', fuente: 'Aula' },
      { nombre: 'Satisfacción', formula: 'Promedio de 1 a 5', meta: '≥ 4', fuente: 'Encuesta' },
    ],
    cierre: [
      'Resumen del encuentro con cifras en el aula.',
      'Equipos de las próximas jornadas armados.',
    ],
    jornada: {
      titulo: 'Primer encuentro de Edvanta en territorio',
      descripcion: 'Encuentro virtual de 90 minutos: lo que dejaron las jornadas, un caso de aprendizaje, los grupos de proyecto del aula y la mesa para armar los equipos de las próximas jornadas. Sin costo para quien participa en las salas y los grupos.',
      modalidad: 'virtual',
      horas: 1.5,
      cupos: 100,
      requisitos: 'Ninguno. Se graba y se avisa al inicio.',
    },
    marketing: {
      objetivos: {
        social: 'Que la comunidad se conozca, se reconozca y se comprometa con la siguiente jornada.',
        empresarial: 'Ser la vitrina honesta de Edvanta: lanzamientos de cursos, programa de afiliados y patrocinadores, en un espacio que la gente quiere volver a visitar.',
      },
      publicos: [
        { quien: 'Miembros de salas y grupos', necesita: 'Sentido de pertenencia.', mensaje: 'Lo que aprendemos en territorio, lo compartimos aquí.' },
        { quien: 'Voluntarios y autores', necesita: 'Reconocimiento.', mensaje: 'Tu trabajo, en voz alta.' },
        { quien: 'Estudiantes y egresados', necesita: 'Comunidad y empleo.', mensaje: 'Conoce a quienes ya están haciendo.' },
        { quien: 'Patrocinadores y empleadores', necesita: 'Llegar a talento farmacéutico comprometido.', mensaje: 'Una comunidad que actúa.' },
      ],
      propuesta: 'Noventa minutos para ver resultados reales, conocer gente y elegir dónde aportar después.',
      mensajes: [
        'Lo que hicimos este trimestre, en cifras.',
        'Conoce a quien lideró la última jornada.',
        'Elige tu próxima jornada.',
      ],
      canales: [
        { canal: 'Aula', uso: 'Aviso en todas las salas y grupos; inscripción como iniciativa virtual.' },
        { canal: 'LinkedIn e Instagram', uso: 'Invitación abierta y resumen posterior.' },
        { canal: 'Grupos de WhatsApp de la comunidad', uso: 'Recordatorio el día anterior, en horario de ley [[ley2300]].' },
        { canal: 'Correo', uso: 'Apagado.' },
      ],
      calendario: [
        { semanas: '3', accion: 'Votación del horario en las salas.' },
        { semanas: '4–5', accion: 'Invitación y presentación de quienes hablan.' },
        { semanas: '6', accion: 'Encuentro; al final, 5 minutos de anuncios de Edvanta.' },
        { semanas: '7', accion: 'Resumen con cifras y grabación para quien no pudo.' },
      ],
      embudo: [
        { etapa: 'Asistir', accion: 'Encuentro virtual.', producto: 'Gratis' },
        { etapa: 'Sumarse', accion: 'Sala, grupo o jornada.', producto: 'Gratis' },
        { etapa: 'Formarse', accion: 'Lanzamientos y rutas del aula.', producto: 'Cursos con certificado de la ruta que elija' },
        { etapa: 'Recomendar', accion: 'Programa de afiliados.', producto: 'Comisión según el programa vigente' },
      ],
      indicadores: [
        { nombre: 'Inscritos / asistentes', meta: 'Se reporta' },
        { nombre: 'Asistentes que se suman a algo en 30 días', meta: '≥ 20 % (propuesta)' },
        { nombre: 'Ventas atribuidas en 30 días', meta: 'Se reporta (finanzas)' },
      ],
      noSeHace: [
        'Anuncios de productos farmacéuticos o de la industria.',
        'Mostrar datos o fotos de beneficiarios.',
        'Cobrar a quien participa en las salas y los grupos.',
      ],
    },
  },

  /* ── EET-06 ─────────────────────────────────────────────── */
  {
    codigo: 'EET-06',
    linea: 'reduccion-de-danos',
    nombre: 'Farmacia sin estigma: reducción de riesgos y daños desde el servicio farmacéutico',
    lema: 'Atender sin juzgar también es atención farmacéutica.',
    resumen: 'Formación, materiales y jornadas para que el personal de farmacias y servicios farmacéuticos atienda sin estigma a las personas que usan sustancias psicoactivas: información veraz sobre riesgos e interacciones con medicamentos, señales de alarma y rutas de atención.',
    justificacion: [
      'Colombia adoptó en 2025 la Política integral para la prevención, la reducción de riesgos y daños y la atención del consumo de sustancias psicoactivas, lícitas e ilícitas 2025-2033, que derogó la de 2019 y tiene la reducción de riesgos y daños como uno de sus ejes, entendida como un enfoque y una estrategia para minimizar los impactos negativos del consumo [[res2100]]. Quien consume tiene derecho a atención integral en el sistema de salud, a través de servicios habilitados [[ley1566]], y a la salud mental mediante promoción, prevención y atención integral [[ley1616]].',
      'Un informe publicado en The Lancet concluyó que las políticas centradas en prohibir han contribuido a la violencia, a la transmisión de enfermedades y a la discriminación, y que la política de drogas debe incorporar los enfoques de la salud pública y la ciencia [[csete2016]]. En Bogotá, las personas que usan basuco y viven en la calle enfrentan violencia directa, un daño que la reducción de daños rara vez aborda [[shirley2026]].',
      'Los farmacéuticos ya hacen parte de la respuesta: los servicios de naloxona liderados por farmacéuticos fuera de la farmacia comunitaria mejoraron el conocimiento y las actitudes y aumentaron la educación y la dispensación de naloxona; las barreras citadas fueron falta de capacitación, tiempo, pago y estigma [[rawal2023]]. Hay programas de naloxona para llevar a casa desde farmacias comunitarias [[cid2021]], y el farmacéutico comunitario puede aportar a la prevención, la vigilancia y el tratamiento de los trastornos por uso de opioides [[bach2019]]. La OMS recomienda que quienes pueden presenciar una sobredosis tengan acceso a naloxona y a entrenamiento [[oms2014]].',
      'El obstáculo principal es el estigma: el personal de farmacia apoya los servicios de reducción de daños, pero las actitudes estigmatizantes son frecuentes y pesan en lo que hace [[gionfriddo2023]]; en una encuesta en Pittsburgh (Estados Unidos), el 54 % de los farmacéuticos comunitarios había negado alguna vez jeringas sin fórmula a un cliente [[obrien2024]], y en farmacias rurales muchos participan y quieren hacer más, pero sus actitudes muestran la necesidad de formación específica [[marley2025]]. Formar es, entonces, el primer paso con más efecto y menos riesgo.',
    ],
    objetivoGeneral: 'Que el personal de farmacia en Colombia atienda sin estigma a las personas que usan sustancias psicoactivas, con información veraz sobre riesgos, interacciones con medicamentos y rutas de atención, en línea con la política nacional de reducción de riesgos y daños.',
    objetivos: [
      'Publicar en la semana 10 un curso virtual de 4 horas con certificado, «Reducción de riesgos y daños para el servicio farmacéutico», revisado por un químico farmacéutico y por una organización aliada con experiencia en reducción de daños.',
      'Escribir, en un grupo de proyecto del aula con revisión de pares y clínica, una guía de bolsillo para el mostrador: interacciones relevantes entre sustancias y medicamentos de uso frecuente, señales de alarma, qué decir y qué no, y a dónde remitir.',
      'Verificar con la secretaría de salud de la ciudad piloto el mapa de rutas de atención: servicios habilitados de atención al consumo y líneas de salud mental.',
      'Medir el cambio de actitudes con un cuestionario anónimo antes y después del curso, con un instrumento validado que se elegirá con el aliado académico.',
      'Hacer una jornada educativa piloto para personal de farmacia con una organización aliada.',
    ],
    incluye: [
      'Formación del personal de farmacia (químicos farmacéuticos, regentes y auxiliares).',
      'Materiales: curso, guía de bolsillo y mapa de rutas.',
      'Comunicación contra el estigma, basada en la política pública y en salud.',
      'Alianzas con organizaciones sociales, universidades y secretarías de salud.',
    ],
    excluye: [
      'Análisis o chequeo de sustancias: es un servicio especializado con evidencia propia [[maghsoudi2022]] que solo hace un operador con experiencia.',
      'Entregar medicamentos o insumos (naloxona, jeringas u otros) en nombre de Edvanta.',
      'Atención clínica individual.',
      'Trabajo con menores de edad en esta fase [[ley1098]].',
      'Recoger datos sobre el consumo de las personas: son datos sensibles [[ley1581]].',
      'Investigar con personas sin protocolo y aval de un comité de ética [[res8430]].',
      'Mensajes que promuevan o banalicen el consumo.',
    ],
    poblacion: [
      'Beneficiarios directos: personal de farmacias, droguerías y servicios farmacéuticos.',
      'Beneficiarios indirectos: las personas que usan sustancias psicoactivas y llegan a esas farmacias.',
      'Una segunda fase, con acta nueva, podrá incluir actividades con personas que usan sustancias en los dispositivos de bajo umbral de un aliado, solo con ese aliado y según la regulación vigente.',
    ],
    entregables: [
      { codigo: '6.1', nombre: 'Acta aprobada', criterio: 'Firmada por la patrocinadora.' },
      { codigo: '6.2', nombre: 'Alianza con una organización con experiencia', criterio: 'Autorización escrita y revisión del contenido.' },
      { codigo: '6.3', nombre: 'Curso de 4 horas con certificado', criterio: 'Revisado por un QF y por el aliado; en el aula.' },
      { codigo: '6.4', nombre: 'Guía de bolsillo para el mostrador', criterio: 'Grupo de proyecto con revisión de pares y clínica; fuentes en Vancouver.' },
      { codigo: '6.5', nombre: 'Mapa de rutas de la ciudad piloto', criterio: 'Verificado con la secretaría de salud.' },
      { codigo: '6.6', nombre: 'Medición de actitudes', criterio: 'Instrumento validado, anónimo, antes y después.' },
      { codigo: '6.7', nombre: 'Jornada educativa piloto', criterio: 'Registrada en el aula con sus cifras.' },
      { codigo: '6.8', nombre: 'Informe y decisión sobre la fase 2', criterio: 'Entregado a la patrocinadora.' },
    ],
    cronograma: [
      { semanas: '1–2', fase: 'Inicio', actividades: 'Acta, interesados y riesgos; lectura completa de la política y su anexo técnico.', hito: 'Acta aprobada.' },
      { semanas: '3–6', fase: 'Planeación', actividades: 'Aliado con experiencia, aliado académico, instrumento de medición, guion del curso; grupo de proyecto abierto.', hito: 'Alianza firmada.' },
      { semanas: '7–10', fase: 'Ejecución', actividades: 'Producción y revisión del curso; guía de bolsillo; mapa de rutas.', hito: 'Curso publicado.' },
      { semanas: '11–14', fase: 'Ejecución', actividades: 'Primera cohorte del curso y jornada educativa piloto.', hito: 'Cifras en el aula.' },
      { semanas: '15–16', fase: 'Evaluación', actividades: 'Resultados antes y después, lecciones y propuesta de fase 2.', hito: 'Decisión escrita.' },
    ],
    equipo: [
      { rol: 'Líder QF del proyecto', hace: 'Contenido técnico, interacciones y revisión final.' },
      { rol: 'Organización aliada', hace: 'Enfoque, lenguaje, revisión del contenido y voz de las personas que usan sustancias.' },
      { rol: 'Aliado académico', hace: 'Instrumento de medición y análisis.' },
      { rol: 'Grupo de proyecto del aula', hace: 'Guía de bolsillo y verificación de fuentes.' },
      { rol: 'Gestión de proyectos', hace: 'Cronograma, riesgos, aliados e informe.' },
    ],
    interesados: [
      { quien: 'Personal de farmacia', espera: 'Saber qué hacer y qué decir.', como: 'Curso corto, guía y certificado.' },
      { quien: 'Personas que usan sustancias', espera: 'Respeto e información útil.', como: 'A través del aliado y de su revisión del lenguaje.' },
      { quien: 'Organizaciones de reducción de daños', espera: 'Más farmacias aliadas y no estigmatizantes.', como: 'Coautoría y reconocimiento.' },
      { quien: 'Secretarías de salud', espera: 'Rutas conocidas y usadas.', como: 'Mapa verificado con ellas.' },
      { quien: 'Cadenas y gremios de droguerías', espera: 'Personal preparado.', como: 'Curso para su personal (comercial, con aprobación).' },
    ],
    riesgos: [
      { riesgo: 'Rechazo público al tema o lectura de «promover el consumo».', prob: 'media', impacto: 'alta', respuesta: 'Comunicación anclada en la política nacional y en salud; revisión de cada pieza.', dueno: 'Patrocinadora' },
      { riesgo: 'Información técnica equivocada.', prob: 'baja', impacto: 'alta', respuesta: 'Revisión de pares, clínica y del aliado; fuentes en cada afirmación.', dueno: 'Líder QF' },
      { riesgo: 'Lenguaje que estigmatice sin querer.', prob: 'media', impacto: 'media', respuesta: 'Revisión del lenguaje por la organización aliada.', dueno: 'Organización aliada' },
      { riesgo: 'Datos sensibles.', prob: 'baja', impacto: 'alta', respuesta: 'Cero datos personales; medición anónima.', dueno: 'Gestión de proyectos' },
      { riesgo: 'Cambios en la regulación o en el anexo técnico de la política.', prob: 'media', impacto: 'media', respuesta: 'Revisión trimestral de las normas.', dueno: 'Gestión de proyectos' },
      { riesgo: 'Seguridad si hubiera trabajo en calle (fase 2).', prob: 'media', impacto: 'alta', respuesta: 'Fuera de la fase 1; en la fase 2, solo con el aliado experto.', dueno: 'Patrocinadora' },
    ],
    recursos: [
      { rubro: 'Producción del curso (guion, grabación, edición)', quien: 'Edvanta' },
      { rubro: 'Honorario o reconocimiento a la organización aliada por la revisión', quien: 'Edvanta o patrocinio declarado' },
      { rubro: 'Diseño e impresión de la guía de bolsillo', quien: 'Edvanta o patrocinio declarado' },
      { rubro: 'Instrumento de medición y análisis', quien: 'Aliado académico' },
    ],
    indicadores: [
      { nombre: 'Personas formadas', formula: 'Personas que terminan el curso', meta: '100 en 6 meses (propuesta)', fuente: 'Aula' },
      { nombre: 'Cambio de actitudes', formula: 'Puntaje después − antes en el instrumento validado', meta: 'Se reporta', fuente: 'Medición anónima' },
      { nombre: 'Farmacias que usan la guía', formula: 'Farmacias que reportan usarla a 60 días', meta: 'Se reporta', fuente: 'Encuesta' },
      { nombre: 'Rutas verificadas', formula: 'Ciudades con mapa verificado', meta: '1 (ciudad piloto)', fuente: 'Archivo del proyecto' },
      { nombre: 'Satisfacción del curso', formula: 'Promedio de 1 a 5', meta: '≥ 4', fuente: 'Encuesta del aula' },
    ],
    cierre: [
      'Informe con resultados antes y después entregado a la patrocinadora y al aliado.',
      'Curso y guía publicados para la comunidad.',
      'Decisión escrita sobre la fase 2.',
    ],
    jornada: {
      titulo: 'Jornada piloto «Farmacia sin estigma»',
      descripcion: 'Jornada educativa para personal de farmacia con una organización aliada con experiencia en reducción de riesgos y daños: cómo atender sin estigma a las personas que usan sustancias psicoactivas, interacciones con medicamentos de uso frecuente, señales de alarma y rutas de atención. No se entregan ni se analizan sustancias.',
      modalidad: 'virtual',
      horas: 3,
      cupos: 6,
      requisitos: 'Haber hecho el curso «Reducción de riesgos y daños para el servicio farmacéutico». Químicos farmacéuticos y regentes; estudiantes como apoyo.',
    },
    marketing: {
      objetivos: {
        social: 'Que el personal de farmacia cambie cómo atiende a quien usa sustancias, y que la conversación pública sobre el tema se haga desde la salud.',
        empresarial: 'Ser la referencia en formación farmacéutica en reducción de riesgos y daños en Colombia: curso gratuito para la comunidad y, con aprobación, programas pagados para cadenas, gremios y universidades.',
      },
      publicos: [
        { quien: 'Personal de farmacias y droguerías', necesita: 'Saber qué decir y a dónde remitir.', mensaje: 'Atender sin juzgar también es atención farmacéutica.' },
        { quien: 'Cadenas y gremios de droguerías', necesita: 'Personal preparado y menos conflictos en el mostrador.', mensaje: 'Un curso corto, con certificado, alineado con la política nacional.' },
        { quien: 'Universidades', necesita: 'Contenidos actuales para sus programas.', mensaje: 'Reducción de riesgos y daños con enfoque farmacéutico.' },
        { quien: 'Organizaciones sociales y secretarías', necesita: 'Más farmacias aliadas.', mensaje: 'Hagámoslo juntos y con su experiencia.' },
      ],
      propuesta: 'Formación corta, rigurosa y respetuosa, hecha con quienes saben de reducción de daños, para el lugar donde muchas personas buscan ayuda primero: la farmacia.',
      mensajes: [
        'Qué es reducción de riesgos y daños y qué dice la política nacional 2025-2033.',
        'Cinco frases que alejan y cinco que acercan en el mostrador.',
        'A dónde remitir en tu ciudad.',
      ],
      canales: [
        { canal: 'LinkedIn', uso: 'Contenido técnico con fuentes y voz del aliado.' },
        { canal: 'Aula', uso: 'Curso, grupo de proyecto y botón de la línea en las salas.' },
        { canal: 'Gremios y cadenas', uso: 'Presentación del curso para su personal (comercial, con aprobación).' },
        { canal: 'Universidades', uso: 'Charla y propuesta de uso del curso.' },
        { canal: 'Correo', uso: 'Apagado.' },
      ],
      calendario: [
        { semanas: '1–6', accion: 'Ningún contenido público hasta tener la alianza y la revisión de lenguaje.' },
        { semanas: '7–10', accion: 'Tres contenidos educativos revisados por el aliado.' },
        { semanas: '10', accion: 'Lanzamiento del curso en el aula.' },
        { semanas: '11–14', accion: 'Primera cohorte y jornada piloto; testimonios solo del personal formado, con permiso.' },
        { semanas: '15–16', accion: 'Resultados antes y después y propuesta a cadenas y universidades.' },
        { semanas: 'Fechas del año', accion: '26 de junio (Día Internacional contra el Uso Indebido y el Tráfico Ilícito de Drogas) y 31 de agosto (Día Internacional de Concientización sobre la Sobredosis): contenidos con el aliado.' },
      ],
      embudo: [
        { etapa: 'Conocer', accion: 'Contenidos con fuentes.', producto: 'Gratis' },
        { etapa: 'Formarse', accion: 'Curso de 4 horas con certificado.', producto: 'Gratis para la comunidad (decisión de precio de la patrocinadora)' },
        { etapa: 'Aplicar', accion: 'Guía de bolsillo y mapa de rutas.', producto: 'Gratis' },
        { etapa: 'Profundizar', accion: 'Seguridad del paciente y del medicamento.', producto: 'Ebook «Seguridad del paciente y del medicamento», si está a la venta' },
        { etapa: 'Empresa', accion: 'Formación de todo el personal de una cadena.', producto: 'Por diseñar; requiere aprobación' },
      ],
      indicadores: [
        { nombre: 'Inscritos y egresados del curso', meta: '100 egresados en 6 meses (propuesta)' },
        { nombre: 'Cambio de actitudes', meta: 'Se reporta' },
        { nombre: 'Cadenas o universidades interesadas', meta: 'Se reporta' },
      ],
      noSeHace: [
        'Imágenes de consumo, de sustancias o de personas en situación de calle.',
        'Lenguaje que juzgue o banalice el consumo.',
        'Testimonios de personas que usan sustancias, salvo que ellas lo decidan con el aliado y con autorización escrita.',
        'Promocionar medicamentos, incluida la naloxona [[res1896]].',
      ],
    },
  },
]);

export const CODIGOS = PROYECTOS.map((p) => p.codigo);
