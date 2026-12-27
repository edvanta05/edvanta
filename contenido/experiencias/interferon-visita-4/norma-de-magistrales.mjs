/**
 * Unidad 4, clase 10. Preparaciones magistrales: qué permite y qué prohíbe la
 * norma colombiana.
 *
 * Normas leídas el 27-dic-2026 en la compilación jurídica del INVIMA:
 * Decreto 2200 de 2005, artículos 3, 16, 17, 19 y 20; Resolución 444 de 2008,
 * artículos 1 a 4; Resolución 1896 de 2023, artículos 2, 3, 5, 13 y 37;
 * Decreto 334 de 2022, artículos 11, 16 y 17; Ley 1438 de 2011, artículo 106;
 * Resolución 2881 de 2018, artículos 1 a 5.
 *
 * Literatura leída en el texto completo de PMC: Woerdenbag y otros, 2025,
 * figura 1; R B y Mangalasserri, 2026, figura 2. Mintzes y otros, 2026, por
 * su resumen en PubMed.
 *
 * La clase explica la norma, no da asesoría legal: remite siempre al área
 * regulatoria de la empresa. Andrés y Lucía son ficticios.
 */
import { DEC2200_PRESC, WOERDENBAG, RES444_CERT, RES1896_MAG, DEC334_PROM, LEY1438_DADIVAS, RES2881, MINTZES, RB_2026 } from './fuentes.mjs';

export default {
  titulo: 'Preparaciones magistrales: qué permite y qué prohíbe la norma colombiana',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la décima clase del Curso de interferón alfa-2b en colirio para visitadores médicos. Empiezas la última unidad, dedicada a la comunicación responsable. Hoy vas a conocer las reglas que rodean a una preparación magistral: quién la formula, quién la elabora, quién la entrega y, sobre todo, qué puedes y qué no puedes decir de ella.',
  },
  objetivo: 'Al terminar vas a poder explicar las reglas de prescripción, elaboración y comunicación de las preparaciones magistrales.',
  gancho: {
    titulo: 'El volante que nunca salió',
    texto: 'Andrés tiene una idea: un volante con fotos de antes y después y la frase «Resuelve la lesión sin cirugía». Lo quiere dejar en las salas de espera de los oftalmólogos. Antes de imprimirlo se lo muestra a Lucía, la química farmacéutica del área regulatoria de su empresa. Ella lo lee y le dice: «Esto no puede salir. Un magistral no se anuncia» [2]. ¿Por qué tiene razón?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/cuando-se-justifica-una-preparacion-magistral.webp', ancho: 798, alto: 313,
      credito: { fuente: 'Woerdenbag HJ, van Basten B, Oussoren C, et al. Pharmaceutics. 2025;17(8):1005, figura 1', url: 'https://doi.org/10.3390/pharmaceutics17081005', licencia: 'CC BY 4.0' },
      alt: 'Árbol de decisión que parte de una fórmula médica. Cada fila pregunta si hay un producto comercial, una fórmula estandarizada o una modificada; si la respuesta es sí, se prepara y se dispensa.',
      pie: 'Así decide un farmacéutico de los Países Bajos qué entregar ante una fórmula. Primero pregunta si hay razón terapéutica. Luego, si existe un producto comercial; si existe, lo pide y lo entrega. Si no, busca una fórmula estandarizada y, después, una modificada. Para las dos últimas opciones exige que el beneficio supere el riesgo. Si nada sirve, se discute otra alternativa con el médico. Las etiquetas están en inglés. La idea central vale también aquí: un magistral cubre un vacío [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/como-influye-la-visita-comercial-en-la-prescripcion.webp', ancho: 750, alto: 384,
      credito: { fuente: 'R B, Mangalasserri K. Cureus. 2026;18(6):e111349, figura 2', url: 'https://doi.org/10.7759/cureus.111349', licencia: 'CC BY 4.0' },
      alt: 'Esquema de cuatro cajas. A la izquierda, el estímulo promocional; en el centro, el filtro psicológico; a la derecha, los resultados en la prescripción y el costo. Encima, una caja de frenos institucionales y regulatorios.',
      pie: 'Un modelo de cómo la visita comercial cambia la prescripción. A la izquierda, en inglés, el estímulo: visitas, visitas digitales e incentivos. En el centro, el filtro del médico: cómo procesa la información, la reciprocidad y el poco tiempo. A la derecha, el resultado: cuánto prescribe, qué tan bien y cuánto cuesta. Encima están los frenos: las políticas, el mercado y la visita académica. La norma colombiana es uno de esos frenos [8].',
    },
  ],
  activacion: [
    { pregunta: '¿Crees que se puede hacer publicidad de una preparación magistral si va dirigida solo a médicos?', respuesta: 'No. La Resolución 1896 de 2023 dice que las preparaciones magistrales no pueden ser objeto de publicidad alguna [2].' },
    { pregunta: '¿Y responder por escrito una pregunta científica de un oftalmólogo?', respuesta: 'Sí cabe. La misma resolución excluye la correspondencia que responde inquietudes técnicas y científicas [2].' },
  ],
  objetivos: [
    'Definir una preparación magistral según la norma colombiana.',
    'Describir qué exige la norma a la fórmula médica de un magistral.',
    'Reconocer quién elabora y quién dispensa la preparación, y con qué obligaciones.',
    'Distinguir la publicidad, prohibida para los magistrales, de la información científica.',
    'Explicar las reglas sobre regalos, pagos y transparencia con los profesionales.',
  ],
  conceptos: [
    { icono: 'FlaskConical', termino: 'Preparación magistral', definicion: 'Producto farmacéutico preparado para atender la fórmula de un paciente individual; debe dispensarse de inmediato [3].' },
    { icono: 'FileText', termino: 'Publicidad', definicion: 'Comunicación que busca promover la comercialización de un medicamento e influir en las decisiones de consumo [2].' },
    { icono: 'Target', termino: 'Promoción', definicion: 'Actividades informativas y de persuasión para inducir la prescripción, la dispensación o la compra de un medicamento [2].' },
    { icono: 'BookOpen', termino: 'Información científica', definicion: 'Respuesta técnica a una pregunta concreta o información de la enfermedad sin aludir a un producto; la norma no la trata como publicidad [2].' },
    { icono: 'Scale', termino: 'Transferencia de valor', definicion: 'Entrega de dinero, bienes o servicios de una empresa a un profesional de la salud; debe reportarse en un registro público [4].' },
  ],
  mapa: {
    centro: 'La norma alrededor de un magistral',
    ramas: [
      { titulo: 'Qué es', icono: 'FlaskConical', nodos: ['Fórmula de un paciente', 'Dispensación inmediata', 'Cubre un vacío'] },
      { titulo: 'La fórmula', icono: 'FileText', nodos: ['Acto del médico', 'Nombre genérico', 'Componentes y cantidades'] },
      { titulo: 'Elaboración', icono: 'ShieldCheck', nodos: ['Buenas prácticas', 'Certificado de cinco años', 'Visita anual del INVIMA'] },
      { titulo: 'Comunicación', icono: 'Lock', nodos: ['Sin publicidad', 'Sin redes ni mensajería', 'Sí información científica'] },
      { titulo: 'Transparencia', icono: 'Scale', nodos: ['Sin dádivas', 'Registro de transferencias', 'Área regulatoria'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué hace magistral a un colirio',
      parrafos: [
        'La norma colombiana define la preparación magistral como el producto preparado para atender la fórmula de un paciente individual. Requiere una intervención técnica y debe dispensarse de inmediato [3]. Esas tres ideas lo cambian todo: no hay lotes para vender en estantería ni pacientes genéricos. Cada frasco responde a una fórmula.',
        'En otros países la lógica es la misma. Un farmacéutico de los Países Bajos primero busca si existe un producto comercial. Solo si no existe, o no sirve, prepara uno en farmacia [1]. La preparación más arriesgada es la que se diseña desde cero, porque tiene menos datos de calidad y de estabilidad [1].',
        'En los Países Bajos, más del 95% de las fórmulas se resuelven con un producto comercial [1]. Cuando el farmacéutico modifica un medicamento con licencia más allá de lo aprobado, el resultado ya es un producto sin licencia [1]. Entonces la responsabilidad por su calidad pasa del fabricante industrial al farmacéutico que lo prepara [1]. Por eso importa tanto quién elabora un magistral y con qué controles.',
        'Por eso un magistral no compite como un medicamento de marca. Cubre un vacío para un paciente concreto, y esa naturaleza marca también cómo se puede hablar de él.',
      ],
    },
    {
      titulo: 'La fórmula es un acto del médico',
      parrafos: [
        'Toda prescripción se hace por escrito, después de evaluar al paciente y registrar su diagnóstico en la historia clínica [3]. Se usa el nombre genérico y la dosis en el sistema métrico, o en unidades internacionales cuando hace falta [3]. Para un magistral, la norma agrega un requisito: especificar cada componente con su cantidad [3].',
        'La fórmula debe incluir, entre otros datos, el nombre del paciente, la concentración, la vía, la dosis y la frecuencia, la duración del tratamiento y la firma del prescriptor con su registro [3]. Con esos datos, quien elabora sabe exactamente qué preparar.',
        'Fíjate en lo que eso implica para ti. La fórmula nace de la evaluación de un paciente que tú no conoces. Por eso al visitador no le corresponde llenarla, dictarla ni sugerir qué escribir en ella.',
        'Eso no te deja sin papel. Si el oftalmólogo te pregunta qué concentraciones y esquemas se han publicado, puedes contarle lo que dice la literatura, con la cita a la mano. Lo que no haces es convertir esa respuesta en una recomendación para su paciente. La decisión y la firma son suyas [3].',
      ],
    },
    {
      titulo: 'Quién lo elabora y quién lo entrega',
      parrafos: [
        'Los establecimientos que elaboran preparaciones magistrales deben cumplir las buenas prácticas de elaboración [5]. Para demostrarlo obtienen un certificado que dura cinco años y se puede renovar [5]. Además, el INVIMA los visita por lo menos una vez al año [5]. Las áreas, los equipos y los controles que exige esa norma los viste en la unidad 2.',
        'Quien entrega el colirio también tiene obligaciones. Debe verificar que la fórmula cumpla los requisitos y que la etiqueta tenga la información del paciente, de la preparación y la firma del responsable [3]. Debe informar al paciente sobre la conservación, la forma de aplicarlo y los efectos adversos [3].',
        'Y tiene prohibiciones claras. No puede cambiar el principio activo, la concentración ni la dosis prescrita, ni recomendar medicamentos a los usuarios [3]. Tampoco puede inducir al paciente a comprar un producto distinto del formulado [3].',
        'Dos reglas más tocan tu trabajo. El dispensador no puede tener muestras médicas [3]. Y si encuentra un posible error en una fórmula, no dispensa y consulta al prescriptor [3]. Por eso no tiene sentido pedirle a una farmacia que ajuste una fórmula, ni dejarle producto para regalar.',
      ],
    },
    {
      titulo: 'Lo que la norma prohíbe al comunicar',
      parrafos: [
        'La Resolución 1896 de 2023 es directa: las preparaciones magistrales no pueden ser objeto de publicidad alguna [2]. La misma norma define la publicidad como toda comunicación que busca promover la comercialización de un medicamento e influir en su consumo [2]. Y llama promoción a las actividades de persuasión para inducir su prescripción o su compra [2].',
        'El Decreto 334 de 2022 suma otras reglas. Prohíbe divulgar información que induzca a error o cree falsas expectativas, y las comparaciones peyorativas con otros productos [7]. También prohíbe informar o hacer publicidad de medicamentos de venta con fórmula en medios masivos, plataformas digitales, aplicaciones de mensajería y redes sociales [7].',
        'Las promesas también cuentan. Frases como «sin efectos adversos», «cura garantizada» o «mejor que la cirugía» crean falsas expectativas o hacen comparaciones peyorativas [7]. La evidencia que viste en la unidad 3 no permite ninguna de ellas.',
        'Vuelve al volante de Andrés. Era publicidad, iba a la sala de espera y prometía un resultado. Rompía la norma por tres lados a la vez [2,7]. Lucía tenía razón.',
      ],
    },
    {
      titulo: 'Lo que sí cabe: información científica',
      parrafos: [
        'La misma resolución aclara qué actividades no regula como publicidad [2]. Entre ellas está la correspondencia que responde inquietudes técnicas y científicas de un medicamento [2]. También la información sobre salud y enfermedades que no alude siquiera indirectamente a un medicamento, y la información científica de conferencias y eventos [2].',
        'Ese es el terreno del visitador de un magistral. Responder una pregunta concreta del oftalmólogo con la literatura publicada. Explicar la enfermedad. Compartir un artículo completo cuando el médico lo pide. Recibir y entregar un reporte de farmacovigilancia.',
        'Aun así, la información debe cumplir los principios de la norma: ser precisa, equilibrada, honesta, objetiva y completa [2]. No puede usar mal los datos técnicos, las citas de investigaciones ni las estadísticas para exagerar [2]. La frontera entre informar y promover no siempre es nítida. Por eso cada material y cada mensaje pasan antes por el área regulatoria de la empresa.',
        'Piensa también en el contexto del médico. Con consultas cortas, depende más de la información que le llega resumida [8]. Esa confianza es una responsabilidad: lo que le digas debe resistir la lectura del artículo original.',
      ],
    },
    {
      titulo: 'Regalos, pagos y transparencia',
      parrafos: [
        'La Ley 1438 de 2011 prohíbe a las empresas farmacéuticas dar prebendas o dádivas, en dinero o en especie, a los trabajadores del sector salud [6]. La multa va de 100 a 500 salarios mínimos y se duplica si hay reincidencia [6]. El profesional que las recibe también puede ser investigado [6].',
        'Además, la Resolución 2881 de 2018 creó el Registro de Transferencias de Valor del Sector Salud [4]. Allí, los fabricantes, importadores y distribuidores de productos farmacéuticos reportan lo que entregan a quienes prescriben y a otros actores del sector [4]. La Resolución 1896 remite a ese registro para cualquier bonificación o entrega de bienes o servicios [2].',
        'El registro clasifica cada entrega en modalidades [4]. Entre ellas están la alimentación y las bebidas, los viajes, la inscripción a congresos y otras actividades académicas, las publicaciones, el material promocional impreso y las muestras médicas [4]. Así, una cena o una inscripción pagada por la empresa no es un gesto privado: queda reportada.',
        '¿Por qué tanto cuidado? Una revisión Cochrane de 2026 encontró que recibir regalos y pagos de la industria se asocia con una prescripción menos apropiada, más cantidad y más costo [9]. Y una revisión de 2026 describe cómo incluso los regalos pequeños activan la reciprocidad, a menudo sin que el médico lo note [8]. Sin regalos, tu credibilidad depende solo de la calidad de tu información.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Quién hace qué con el colirio',
      alt: 'Tabla con cuatro actores: el oftalmólogo, quien elabora, quien dispensa y el visitador, con lo que la norma les pide y lo que no les corresponde.',
      columnas: ['Actor', 'Lo que le corresponde', 'Lo que no le corresponde'],
      filas: [
        ['Oftalmólogo', 'Evaluar, diagnosticar y formular con componentes y cantidades [3]', 'Delegar la fórmula en terceros'],
        ['Quien elabora', 'Preparar con buenas prácticas certificadas [5]', 'Preparar sin fórmula ni certificado'],
        ['Quien dispensa', 'Verificar la fórmula y la etiqueta, e informar al paciente [3]', 'Cambiar la dosis o recomendar otro producto [3]'],
        ['Visitador', 'Dar información científica y entregar reportes de seguridad', 'Hacer publicidad, llenar fórmulas o dar regalos [2,6]'],
      ],
      nota: 'Ante cualquier duda sobre un material o un mensaje, decide el área regulatoria de la empresa.',
      fuente: 'Decreto 2200 de 2005; Resolución 444 de 2008; Resolución 1896 de 2023; Ley 1438 de 2011.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'Un magistral no se anuncia',
      texto: 'Las preparaciones magistrales no pueden ser objeto de publicidad alguna. Ni volantes, ni pautas, ni mensajes por redes o aplicaciones de mensajería [2,7].',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: '¿Información científica o publicidad?',
      alt: 'Flujo de tres preguntas para decidir si un mensaje sobre el colirio es información científica o se acerca a la publicidad.',
      preguntas: [
        {
          pregunta: '¿Responde una pregunta concreta de un profesional?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien' },
            { cuando: 'No', hacer: 'Si busca que formulen o compren más, se acerca a la promoción. Consulta al área regulatoria [2].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Se apoya en literatura publicada, citada y completa?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Pasa a la siguiente pregunta.', tono: 'bien' },
            { cuando: 'No', hacer: 'No la uses. La norma exige información precisa, equilibrada y completa [2].', tono: 'alto' },
          ],
        },
        {
          pregunta: '¿Va por un canal permitido, sin redes ni mensajería?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Envíala con la aprobación del área regulatoria.', tono: 'bien' },
            { cuando: 'No', hacer: 'Cambia de canal: esos medios están prohibidos para medicamentos con fórmula [7].', tono: 'alto' },
          ],
        },
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué dice la norma colombiana sobre la dispensación de una preparación magistral?',
      opciones: [
        { texto: 'Que debe ser de dispensación inmediata.', correcta: true, retro: 'Correcto. Se prepara para un paciente y se entrega de inmediato [3].' },
        { texto: 'Que se puede guardar en la farmacia.', correcta: false, retro: 'No. Responde a una fórmula individual y se dispensa de inmediato [3].' },
        { texto: 'Que se vende sin fórmula médica.', correcta: false, retro: 'Al contrario: existe para atender una prescripción médica [3].' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Qué dice la Resolución 1896 de 2023 sobre la publicidad de las preparaciones magistrales?',
      opciones: [
        { texto: 'Que solo se permite a médicos.', correcta: false, retro: 'No hay excepción: no pueden ser objeto de publicidad alguna [2].' },
        { texto: 'Que requiere aprobación del INVIMA.', correcta: false, retro: 'No se trata de aprobarla: está prohibida para los magistrales [2].' },
        { texto: 'Que está prohibida en todos los casos.', correcta: true, retro: 'Exacto. No pueden ser objeto de publicidad alguna [2].' },
      ],
    },
    {
      despuesDe: 6, objetivo: 5,
      pregunta: '¿Qué creó la Resolución 2881 de 2018?',
      opciones: [
        { texto: 'Un registro de transferencias de valor.', correcta: true, retro: 'Correcto. Allí se reporta lo que las empresas entregan a los profesionales [4].' },
        { texto: 'Un permiso para dar regalos pequeños.', correcta: false, retro: 'No crea permisos. Busca transparencia en esas relaciones [4].' },
        { texto: 'Un certificado para los visitadores.', correcta: false, retro: 'No certifica personas. Registra entregas de dinero, bienes o servicios [4].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa la calidad farmacéutica', texto: 'Las buenas prácticas de elaboración son parte de la calidad farmacéutica. Ponte a prueba.', boton: 'Ir al examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
    { titulo: 'Ponte a prueba en asuntos regulatorios', texto: 'Publicidad, promoción e información de medicamentos: comprueba lo que sabes de la norma.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Andrés rehace su plan',
    enunciado: 'Después de hablar con Lucía, Andrés cambia el volante por un plan que respete la norma. Lo arma en cuatro pasos [2,7].',
    pasos: [
      { titulo: 'Descartar la publicidad', accion: 'Abandona el volante y cualquier pieza para salas de espera.', porque: 'Los magistrales no pueden ser objeto de publicidad alguna [2].' },
      { titulo: 'Elegir el canal', accion: 'Decide no enviar nada por aplicaciones de mensajería ni redes.', porque: 'Esos medios están prohibidos para medicamentos con fórmula [7].' },
      { titulo: 'Preparar información científica', accion: 'Reúne artículos completos sobre la enfermedad y la evidencia, para responder preguntas concretas.', porque: 'La respuesta técnica a una inquietud no se trata como publicidad [2].' },
      { titulo: 'Pasar por revisión', accion: 'Envía sus materiales al área regulatoria antes de usarlos.', porque: 'La empresa responde por cualquier transgresión en sus materiales [7].' },
    ],
    conclusion: 'Andrés deja de anunciar y empieza a informar. Su plan es más lento, pero es legal y creíble.',
  },
  practica: {
    titulo: 'La cena del congreso',
    objetivo: [5],
    enunciado: 'Un oftalmólogo le sugiere a Andrés que la empresa invite a su equipo a una cena después del congreso, «para hablar del colirio». Andrés duda qué responder [4,6].',
    preguntas: [
      '¿Qué dice la Ley 1438 de 2011 sobre las dádivas?',
      '¿Qué registro existe para las entregas de valor?',
      '¿Cómo debería responder Andrés?',
    ],
    pistas: [
      'Piensa en el artículo sobre prebendas y dádivas.',
      'Recuerda la Resolución 2881 de 2018.',
      'Su empresa tiene una política y un área que decide.',
    ],
    solucion: [
      'Prohíbe a las empresas farmacéuticas dar prebendas o dádivas, en dinero o en especie, a los trabajadores del sector salud [6].',
      'El Registro de Transferencias de Valor del Sector Salud, donde se reporta lo que se entrega a los profesionales [4].',
      'Que no puede comprometerse y que lo consultará con el área regulatoria. Si quiere hablar del colirio, le ofrece una reunión con información científica.',
    ],
  },
  caso: {
    titulo: 'El mensaje por WhatsApp',
    objetivo: [4],
    contexto: 'Una oftalmóloga le pide a Andrés que le mande «algo del colirio» por WhatsApp para compartirlo con sus colegas en un grupo. Andrés quiere ayudarla [7].',
    pregunta: '¿Qué debería hacer Andrés?',
    opciones: [
      { texto: 'Enviar el material por WhatsApp al grupo.', correcta: false, retro: 'Las aplicaciones de mensajería están prohibidas para informar sobre medicamentos con fórmula.' },
      { texto: 'Ofrecer los artículos por un canal permitido.', correcta: true, retro: 'Correcto. Responde su inquietud con literatura y por un canal aprobado por la empresa [2,7].' },
      { texto: 'Enviarle fotos de antes y después.', correcta: false, retro: 'Eso sería publicidad de un magistral, que está prohibida.' },
    ],
  },
  errores: [
    { error: 'Pensar que la publicidad de un magistral es válida si va solo a médicos.', correccion: 'Los magistrales no pueden ser objeto de publicidad alguna [2].' },
    { error: 'Ayudar al médico a llenar la fórmula.', correccion: 'La fórmula nace de la evaluación del paciente y es un acto del médico [3].' },
    { error: 'Enviar información del colirio por redes o aplicaciones de mensajería.', correccion: 'Esos medios están prohibidos para medicamentos con fórmula [7].' },
    { error: 'Creer que un regalo pequeño no influye.', correccion: 'La evidencia muestra que regalos y pagos se asocian con peor prescripción y más costo [8,9].' },
    { error: 'Usar un material sin revisión porque «solo tiene literatura».', correccion: 'La norma exige información precisa, equilibrada y completa; la empresa responde por sus materiales [2,7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cómo define la norma colombiana una preparación magistral?', respuesta: 'Como el producto preparado para atender la fórmula de un paciente individual, con dispensación inmediata.' },
    { objetivo: 2, pregunta: '¿Qué requisito adicional pide la norma a la fórmula de un magistral?', respuesta: 'Especificar cada componente con su cantidad.' },
    { objetivo: 3, pregunta: '¿Cuánto dura el certificado de buenas prácticas de elaboración?', respuesta: 'Cinco años, renovables.' },
    { objetivo: 3, pregunta: '¿Qué no puede hacer quien dispensa el colirio?', respuesta: 'Cambiar el principio activo, la concentración o la dosis, recomendar medicamentos o inducir a comprar otro producto.' },
    { objetivo: 4, pregunta: '¿Qué tipos de comunicación no regula la Resolución 1896 como publicidad?', respuesta: 'La respuesta a inquietudes técnicas y científicas, la información de la enfermedad sin aludir a un medicamento y la información científica de eventos.' },
    { objetivo: 4, pregunta: '¿En qué medios prohíbe el Decreto 334 informar sobre medicamentos con fórmula?', respuesta: 'En medios masivos, plataformas digitales, aplicaciones de mensajería y redes sociales.' },
    { objetivo: 5, pregunta: '¿Qué multa fija la Ley 1438 por dar dádivas?', respuesta: 'De 100 a 500 salarios mínimos, que se duplica si hay reincidencia.' },
  ],
  resumen: [
    'Una preparación magistral atiende la fórmula de un paciente individual y se dispensa de inmediato [3].',
    'La fórmula es un acto del médico y debe detallar cada componente con su cantidad [3].',
    'Quien elabora necesita certificado de buenas prácticas, y quien dispensa no puede cambiar ni recomendar [3,5].',
    'Los magistrales no pueden ser objeto de publicidad; sí cabe la información científica que responde preguntas concretas [2,7].',
    'Las dádivas están prohibidas y las transferencias de valor se reportan en un registro público [4,6].',
  ],
  referencias: [WOERDENBAG, RES1896_MAG, DEC2200_PRESC, RES2881, RES444_CERT, LEY1438_DADIVAS, DEC334_PROM, RB_2026, MINTZES],
  keywords: ['preparación magistral en Colombia', 'publicidad de preparaciones magistrales', 'Resolución 1896 de 2023', 'Decreto 334 de 2022', 'Decreto 2200 de 2005', 'prescripción de preparaciones magistrales', 'información científica para médicos', 'visitador médico', 'transferencias de valor en salud'],
};
