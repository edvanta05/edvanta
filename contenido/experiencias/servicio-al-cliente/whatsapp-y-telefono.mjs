/**
 * Unidad 4, clase 1. Leído completo: Ley 1581 de 2012 (artículos 4 a 14),
 * artículos 19 y 20 del Decreto 2200 de 2005 y numeral 5.3 de la Resolución
 * 1403 de 2007. Leído en resumen y resultados: Mash 2022, Morris 2021 y Kooij
 * 2016. De Sabırlı 2020 se usa la figura. Los tiempos de respuesta que propone
 * la clase son una meta de servicio y no una norma: se dice en la lectura.
 * Leidy y don Rubén son ficticios.
 */
import { MASH, LEY1581, KOOIJ, RES1403, SABIRLI, MORRIS, DEC2200SF } from './fuentes.mjs';

export default {
  titulo: 'Atención al cliente por WhatsApp y teléfono: protocolo, tiempos y protección de datos',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Bienvenido al Curso de Servicio al Cliente y Comunicación con el Paciente. Hoy atiendes sin ver la cara de la persona. Vas a armar un guion para llamadas, plantillas para WhatsApp y una regla clara para cuidar los datos de salud.' },
  objetivo: 'Atender una llamada y un chat con un protocolo de seis pasos, dentro de tu límite y con autorización para tratar los datos.',
  gancho: {
    titulo: 'La foto que llegó al grupo',
    texto: 'Don Rubén manda por WhatsApp la foto de su fórmula. Se ven su nombre, su cédula y su diagnóstico. Leidy no sabe si hay existencias y la reenvía al grupo del trabajo: «¿Alguien tiene de esto?». En el grupo hay once personas. Una ya no trabaja allí. Otra es vecina de don Rubén. ¿En qué momento dejó de ser una consulta y se volvió un problema?',
  },
  ilustraciones: [
    { tipo: 'revista', despuesDe: 0, src: '/img/clases/servicio-chat-educativo.webp', ancho: 617, alto: 392, credito: { fuente: 'Mash R, Schouw D, Fischer AE. JMIR Diabetes. 2022;7(2):e37882, figura 1', url: 'https://doi.org/10.2196/37882', licencia: 'CC BY 4.0' }, alt: 'Tres pantallas de celular con un chat educativo sobre diabetes en inglés: bienvenida, explicación de cómo funciona y un mensaje con dibujos de grupos de alimentos.', pie: 'Chat educativo sobre diabetes en Sudáfrica, en inglés [1]. Saluda, explica cómo funciona y pregunta si el mensaje fue útil. Es un buen modelo de orden.' },
    { tipo: 'revista', despuesDe: 4, src: '/img/clases/servicio-chat-con-examenes.webp', ancho: 260, alto: 483, credito: { fuente: 'Sabırlı R, Karsli E, Canacik O, et al. JMIR Mhealth Uhealth. 2020;8(12):e22874, figura 1', url: 'https://doi.org/10.2196/22874', licencia: 'CC BY 4.0', cambios: 'Recortada para mostrar una sola pantalla' }, alt: 'Pantalla de WhatsApp en turco con dos imágenes de una tomografía enviadas entre médicos y los nombres tapados.', pie: 'Médicos de Turquía comparten una tomografía por chat, con los nombres tapados [5]. Una imagen de salud viaja en un segundo. Taparla antes de enviarla también toma un segundo.' },
    { tipo: 'revista', despuesDe: 5, src: '/img/clases/servicio-destino-de-los-chats.webp', ancho: 766, alto: 499, credito: { fuente: 'Morris C, Scott RE, Mars M. Int J Environ Res Public Health. 2021;18(24):13426, figura 2', url: 'https://doi.org/10.3390/ijerph182413426', licencia: 'CC BY 4.0' }, alt: 'Diagrama en inglés de los destinos de un mensaje de WhatsApp: resumen manual, impresión, archivo electrónico o quedarse en el celular, donde puede perderse.', pie: 'A dónde va un mensaje de WhatsApp, en inglés [6]. Si nadie lo pasa al registro, se queda en el celular: en un bolsillo, sobre una mesa o perdido.' },
  ],
  activacion: [
    { pregunta: '¿Cuántas fotos de fórmulas hay en el celular de tu droguería ahora mismo?', respuesta: 'Casi nadie lo sabe. Cada una tiene un nombre, un documento y una enfermedad. Al terminar la clase sabrás qué hacer con ellas.' },
  ],
  objetivos: [
    'Atender una llamada con un guion de seis pasos.',
    'Responder un chat con plantillas claras y con horario.',
    'Reconocer qué no se resuelve por teléfono ni por chat.',
    'Pedir autorización y proteger los datos de salud.',
  ],
  conceptos: [
    { icono: 'Lock', termino: 'Dato sensible', definicion: 'Información que afecta la intimidad o puede usarse para discriminar. Los datos de salud lo son [2].' },
    { icono: 'Signature', termino: 'Autorización', definicion: 'Permiso previo, expreso e informado para usar los datos. Debe poder consultarse después [2].' },
    { icono: 'FileText', termino: 'Plantilla', definicion: 'Mensaje corto, ya revisado, que el equipo completa con los datos del caso.' },
    { icono: 'Fingerprint', termino: 'Verificar identidad', definicion: 'Confirmar con dos datos que hablas con el paciente o con quien él autorizó, antes de dar información.' },
  ],
  mapa: {
    centro: 'Atender a distancia',
    ramas: [
      { titulo: 'Seis pasos', icono: 'ClipboardList', nodos: ['Saludar', 'Verificar', 'Escuchar y repetir', 'Responder o remitir', 'Confirmar', 'Registrar'] },
      { titulo: 'Tiempos', icono: 'Clock', nodos: ['Horario visible', 'Respuesta automática', 'Hora prometida'] },
      { titulo: 'Límites', icono: 'XCircle', nodos: ['No recomendar', 'No enviar control especial', 'Alarma: llamar y remitir'] },
      { titulo: 'Datos', icono: 'Lock', nodos: ['Pedir autorización', 'Solo lo necesario', 'No reenviar', 'Pasar y borrar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que cambia cuando no se ven las caras',
      parrafos: [
        'En el mostrador lees gestos. Por teléfono solo tienes la voz. En el chat, ni siquiera eso. Un «ya le reviso» dicho con una sonrisa suena bien. Escrito y sin más, parece un portazo. A distancia hay que decir con palabras lo que antes decía la cara.',
        'También cambia el tiempo. Quien escribe a las once de la noche espera que alguien esté ahí. Si no contestas, no sabe si lo leíste, si lo ignoraste o si cerraste. Por eso el primer servicio de un chat es el horario: cuándo respondes y qué hacer si es urgente.',
        'Bien usado, el canal sirve mucho. En Sudáfrica, un chat de WhatsApp envió mensajes de voz sobre diabetes y conectó a más de ocho mil personas [1]. Y por teléfono hay evidencia de farmacias. En Países Bajos, 53 farmacias llamaron a pacientes que empezaban un tratamiento, entre una y tres semanas después. En el total no mejoró el cumplimiento. Pero sí subió en quienes tomaban ciertos medicamentos para la tensión [3].',
        'La lección es práctica. Una llamada no arregla todo. Funciona mejor cuando tiene un motivo claro y un guion, y no cuando es una cortesía vaga.',
      ],
    },
    {
      titulo: 'Seis pasos para una llamada',
      parrafos: [
        'Paso uno: saluda con tres datos. La droguería, tu nombre y una pregunta. «Droguería La Esquina, habla Leidy, ¿en qué le ayudo?». Sonríe al decirlo. Parece un truco viejo, pero la sonrisa se oye.',
        'Paso dos: verifica con quién hablas. Si van a hablar de una fórmula o de un tratamiento, pide dos datos y compáralos con el registro. Si llama otra persona, pregunta si el paciente la autorizó. No confirmes nada antes. Ni siquiera digas «sí, él compra aquí», porque hasta eso revela un dato de salud [2].',
        'Paso tres: escucha y repite. Por teléfono se confunden las cifras y los nombres parecidos. Repite deletreando: «Losartán, de cincuenta miligramos: cinco, cero». Si vas a poner a alguien en espera, pide permiso, di cuánto tardas y cumple.',
        'Paso cuatro: responde o remite, según tu límite. Paso cinco: confirma lo acordado en una frase. «Quedamos en que se lo guardo hasta mañana a las seis, a nombre de don Rubén». Paso seis: registra la llamada antes de contestar la próxima. Fecha, quién llamó, qué pidió y qué prometiste.',
        'Hay una llamada que vale oro: la que haces tú. Un pendiente que llegó, un tratamiento nuevo o un cambio de caja son buenos motivos. Antes de marcar, escribe en una línea para qué llamas. Si no puedes escribirlo, todavía no es momento de llamar. Y si contesta otra persona, no le cuentes el motivo: deja solo tu nombre y el número.',
      ],
    },
    {
      titulo: 'Plantillas para que el chat no dependa del ánimo',
      parrafos: [
        'En WhatsApp se usan los mismos seis pasos. La diferencia es que puedes tener las frases listas. Cinco plantillas resuelven casi todo: bienvenida con horario, verificación, disponibilidad, pendiente y despedida.',
        'La de bienvenida lleva cuatro cosas: quién responde, en qué horario, qué hacer en una urgencia y el aviso de datos. «Hola, soy el canal de Droguería La Esquina. Respondemos de 7 a. m. a 8 p. m. Si es una urgencia, no espere por aquí: vaya a urgencias o llame a la línea de emergencias».',
        'Escribe corto. Un mensaje, una idea. Pon el nombre de la persona y firma con el tuyo. Evita los audios largos para dar dosis, porque no se pueden releer de un vistazo. Y revisa dos veces antes de enviar: el corrector cambia nombres de medicamentos.',
        '¿Y los tiempos? No hay una norma que diga cuántos minutos tienes. Ponte una meta que puedas cumplir y dila. Por ejemplo, respuesta automática inmediata y respuesta de una persona en menos de una hora dentro del horario. Mide la primera semana y ajusta. Prometer cinco minutos y tardar cuarenta es peor que prometer una hora.',
        'Cierra con una pregunta corta, como hace el chat sudafricano: «¿Le sirvió esta respuesta?» [1]. Si dice que no, llámalo. Tres mensajes sin entenderse son la señal de que hay que hablar.',
      ],
    },
    {
      titulo: 'Lo que no se resuelve por chat',
      parrafos: [
        'La norma no cambia porque cambie el canal. Por teléfono tampoco puedes recomendar un medicamento, ni cambiar lo formulado [4]. Si alguien escribe «¿qué me tomo para la gripa?», respondes con preguntas, das pautas de uso de lo que ya tiene y remites cuando haga falta.',
        'El domicilio tiene reglas propias. Un medicamento que se vende con fórmula solo se envía si antes presentan la fórmula y si puedes garantizar las condiciones de transporte. Los de control especial no se envían en ningún caso [4]. No es desconfianza con el cliente. Es que nadie puede verificar por la ventana de una moto quién los recibe.',
        'Hay mensajes que se convierten en llamada de inmediato. Dificultad para respirar, dolor en el pecho, sangrado, una reacción fuerte, un niño que tomó algo por error o alguien que habla de hacerse daño. No escribas tres párrafos. Llama, di a dónde ir y quédate en la línea mientras consiguen ayuda.',
        'Y cuidado con las fotos. Una imagen de una erupción o de un examen no se interpreta por chat en el mostrador. Agradece la confianza y pásala al profesional a cargo, si la persona lo autoriza.',
      ],
    },
    {
      titulo: 'Los datos de don Rubén',
      parrafos: [
        'Una fórmula dice quién eres, dónde te atienden y qué tienes. Para la ley colombiana son datos sensibles, porque hablan de la salud. Como regla, está prohibido tratarlos sin una autorización explícita. Hay excepciones, entre ellas una urgencia médica [2].',
        'La autorización se pide antes y de forma clara: qué datos, para qué y qué derechos tiene la persona. Además debe poder consultarse después [2]. Por chat puede ser así: «Para revisar su fórmula necesito usar su nombre, documento y tratamiento. Los usamos solo para este pedido. Puede pedir que los corrijamos o borremos. ¿Nos autoriza? Responda SÍ». Pide a tu asesor legal que revise el texto con la política de datos de tu empresa.',
        'Luego, tres reglas de oro. Pide solo lo necesario. No reenvíes: si debes consultar, escribe el nombre del medicamento, sin foto y sin paciente. Y no dejes la información en el celular. Una revisión sobre WhatsApp en salud encontró que los datos suelen quedarse en los teléfonos de quien envía y de quien recibe, y que casi nadie explica cómo los guarda [6].',
        'La rutina de cierre es sencilla. Pasa lo importante al sistema, borra la foto del chat y de la galería, y bloquea la pantalla. Usa un teléfono de la droguería, con clave, y no el personal. Revisa quién está en los grupos. Quien ya no trabaja contigo sale ese mismo día.',
        'Si pasa un error, como el del grupo, no lo escondas. Pide que borren el mensaje, avisa a la persona responsable de datos, cuéntale al paciente y anótalo. La norma también protege la reserva de lo que conoces por tu trabajo [7], y un descuido reparado a tiempo duele menos que uno descubierto.',
      ],
    },
  ],
  proceso: {
    titulo: 'Paso a paso: monta tu canal en una tarde',
    intro: 'Necesitas el teléfono de la droguería, una hoja y un compañero que haga de cliente. Al final tendrás tus plantillas escritas, listas para guardar en PDF.',
    pasos: [
      { titulo: 'Define horario y responsable', icono: 'Clock', detalle: 'Escribe a qué horas responden, quién lo hace en cada turno y qué meta de tiempo pueden cumplir. Publícalo en el perfil.', evidencia: 'Horario visible y nombre por turno.' },
      { titulo: 'Escribe cinco plantillas', icono: 'FileText', detalle: 'Bienvenida con horario y urgencias, verificación de identidad, disponibilidad, pendiente y despedida. Máximo tres frases cada una.', evidencia: 'Cinco textos revisados por el equipo.' },
      { titulo: 'Agrega la autorización', icono: 'Signature', detalle: 'Redacta qué datos pides, para qué y qué derechos tiene la persona. Pide un «sí» y guarda la respuesta donde se pueda consultar [2].', evidencia: 'Autorización guardada y fechada.' },
      { titulo: 'Marca los límites', icono: 'XCircle', detalle: 'Haz una lista de lo que no se resuelve por chat: recomendaciones, control especial, imágenes clínicas y señales de alarma. Al lado, a quién se remite.', evidencia: 'Lista pegada junto al teléfono.' },
      { titulo: 'Prueba con una llamada y un chat', icono: 'RefreshCw', detalle: 'Tu compañero pide un medicamento con un nombre parecido a otro. Aplica los seis pasos y repite las cifras una por una.', evidencia: 'Seis pasos marcados en la lista.' },
      { titulo: 'Pasa al registro y limpia', icono: 'Trash2', detalle: 'Anota lo importante en el sistema. Borra la foto del chat y de la galería. Bloquea la pantalla.', evidencia: 'Galería sin fórmulas al cierre.' },
      { titulo: 'Revisa cada semana', icono: 'BarChart3', detalle: 'Cuenta mensajes recibidos, tiempo de respuesta y promesas cumplidas. Revisa quién tiene acceso al teléfono y a los grupos.', evidencia: 'Tres números y lista de accesos al día.' },
    ],
  },
  figuras: [
    { tipo: 'grafico', despuesDe: 1, titulo: 'Lo que logró una llamada de la farmacia', alt: 'Gráfico de barras: el cumplimiento fue casi igual con llamada y sin ella en el total, cerca de 75 por ciento, pero subió de 75 a 81 por ciento en un grupo de medicamentos para la tensión.', eje: 'Porcentaje de pacientes que cumplió el tratamiento', barras: [
      { etiqueta: 'Todos, con llamada', valor: 74.7, rotulo: '75 %', tono: 'normal' },
      { etiqueta: 'Todos, sin llamada', valor: 74.5, rotulo: '75 %', tono: 'normal' },
      { etiqueta: 'Tensión, con llamada', valor: 81.4, rotulo: '81 %', tono: 'bien' },
      { etiqueta: 'Tensión, sin llamada', valor: 74.9, rotulo: '75 %', tono: 'normal' },
    ], fuente: 'Kooij y colaboradores, 2016 [3].', nota: 'La tensión se refiere a inhibidores del sistema renina angiotensina, como el losartán.' },
    { tipo: 'tabla', despuesDe: 3, titulo: 'Cinco plantillas listas para adaptar', alt: 'Tabla con cinco plantillas de WhatsApp para droguería: bienvenida, verificación, disponibilidad, pendiente y despedida, cada una con un texto corto.', columnas: ['Momento', 'Texto'], filas: [
      ['Bienvenida', '«Hola, soy Leidy, de Droguería La Esquina. Respondemos de 7 a. m. a 8 p. m. En una urgencia, no espere aquí: llame a emergencias.»'],
      ['Verificación', '«Para ayudarle con su fórmula, ¿me confirma su nombre completo y los últimos cuatro números de su documento?»'],
      ['Disponibilidad', '«Sí lo tenemos. Se lo guardo hasta mañana a las 6 p. m. Para entregarlo necesitamos la fórmula.»'],
      ['Pendiente', '«Hoy no llegó. Lo esperamos el jueves. Le escribo ese día antes de las 4 p. m., haya llegado o no.»'],
      ['Despedida', '«Quedamos así: jueves antes de las 4. Si algo cambia, escríbame. Gracias por su confianza.»'],
    ], nota: 'Cambia el nombre, el horario y las horas por los tuyos.' },
    { tipo: 'flujo', despuesDe: 4, titulo: '¿Chat, llamada o presencial?', alt: 'Ruta de decisión: una señal de alarma se pasa a llamada y urgencias; un medicamento con fórmula exige verla antes; una duda clínica va al profesional; lo demás se responde con plantilla.', preguntas: [
      { pregunta: '¿Hay una señal de alarma?', respuestas: [{ cuando: 'Sí', hacer: 'Llama ya, di a dónde ir y acompaña en la línea.', tono: 'alto' }, { cuando: 'No', hacer: 'Mira qué está pidiendo.', tono: 'normal', sigue: true }] },
      { pregunta: '¿Pide enviar un medicamento con fórmula?', respuestas: [{ cuando: 'Sí, de control especial', hacer: 'No se envía. Entrega presencial con sus requisitos.', tono: 'alto' }, { cuando: 'Sí, los demás', hacer: 'Primero la fórmula. Después el envío, si garantizas el transporte.', tono: 'alerta' }, { cuando: 'No', hacer: 'Mira si es una duda clínica.', tono: 'normal', sigue: true }] },
      { pregunta: '¿Es una duda clínica o una imagen de salud?', respuestas: [{ cuando: 'Sí', hacer: 'Pásala al profesional a cargo, con autorización.', tono: 'alerta' }, { cuando: 'No', hacer: 'Responde con tu plantilla y registra.', tono: 'bien' }] },
    ] },
    { tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Consulta el producto, no al paciente', texto: 'Para preguntar por existencias basta el nombre y la concentración. Sin foto, sin cédula y sin diagnóstico.' },
  ],
  pausas: [
    { despuesDe: 2, objetivo: 1, pregunta: 'Llama una mujer: «¿Mi esposo ya reclamó lo de este mes?». ¿Qué respondes?', opciones: [
      { texto: '«Sí señora, vino el martes y se llevó todo».', correcta: false, retro: 'Diste información de salud sin saber si él la autorizó.' },
      { texto: '«¿Él la autorizó? Verifico y le ayudo».', correcta: true, retro: 'Correcto. Primero la autorización y los dos datos.' },
      { texto: '«Eso no se dice por teléfono, venga aquí».', correcta: false, retro: 'La regla es verificar, no cerrar la puerta.' },
    ] },
    { despuesDe: 4, objetivo: 3, pregunta: 'Alguien pide por chat que le envíes un medicamento de control especial. Tiene la fórmula. ¿Qué haces?', opciones: [
      { texto: 'Lo envías, porque la fórmula está completa y es vigente.', correcta: false, retro: 'La fórmula no basta. Este grupo no se envía en ningún caso [4].' },
      { texto: 'Lo envías con un mensajero de confianza de la droguería.', correcta: false, retro: 'La prohibición no depende del mensajero [4].' },
      { texto: 'Explicas que se entrega en persona y con qué requisitos.', correcta: true, retro: 'Correcto. Das el motivo y la salida.' },
    ] },
    { despuesDe: 5, objetivo: 4, pregunta: '¿Cómo preguntas al grupo si hay existencias?', opciones: [
      { texto: '«¿Alguien tiene losartán de 50 miligramos?».', correcta: true, retro: 'Correcto. El producto basta, y el paciente queda protegido.' },
      { texto: 'Reenvías la foto tapando solamente el nombre.', correcta: false, retro: 'Quedan el documento, el médico o el diagnóstico.' },
      { texto: 'Reenvías la foto y la borras cuando te respondan.', correcta: false, retro: 'Ya la vieron, y puede estar guardada en otros teléfonos.' },
    ] },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Escribe tu primera plantilla', texto: 'Abre la ficha de omeprazol y redacta, en tres frases, la respuesta a «¿cómo me lo tomo?» para alguien que ya lo tiene formulado.', boton: 'Ver omeprazol', ruta: '/vademecum/omeprazol' },
    { titulo: 'Manos a la obra: tu protocolo en PDF', texto: 'Reúne horario, cinco plantillas, texto de autorización y lista de límites en dos páginas. Graba una llamada simulada de dos minutos con los seis pasos. Son la primera parte del proyecto final.', boton: 'Hacer un examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Leidy repara el error y cambia la rutina',
    enunciado: 'Han pasado cuatro minutos desde que la foto llegó al grupo. Leidy se da cuenta.',
    pasos: [
      { titulo: 'Detiene el daño', accion: 'Elimina el mensaje para todos y pide por escrito que nadie guarde ni reenvíe la foto.', porque: 'Cada minuto alguien más puede verla.' },
      { titulo: 'Avisa', accion: 'Le cuenta a la administradora, que responde por los datos en la droguería.', porque: 'La empresa tiene deberes con esos datos, no solo Leidy [2].' },
      { titulo: 'Le cuenta a don Rubén', accion: 'Lo llama: «Cometí un error con la foto de su fórmula. Ya la borramos. Lo siento mucho. Su medicamento está y se lo tengo listo».', porque: 'Son los pasos de una buena disculpa, y él tiene derecho a saberlo.' },
      { titulo: 'Repite la consulta bien', accion: 'Escribe en el grupo: «¿Hay losartán de 50 miligramos?».', porque: 'Con el producto bastaba desde el comienzo.' },
      { titulo: 'Cambia la rutina', accion: 'Sacan del grupo a quien ya no trabaja allí, activan la plantilla de autorización y revisan la galería cada noche.', porque: 'El error enseñó dónde estaba el hueco.' },
    ],
    conclusion: 'El problema empezó al pulsar «reenviar». La consulta necesitaba cuatro palabras y Leidy compartió una historia clínica pequeña.',
  },
  practica: {
    titulo: 'El mensaje de las diez y media',
    objetivo: [2, 3, 4],
    enunciado: 'A las 10:30 de la noche llega un chat: «Mi mamá se tomó dos veces la pastilla del azúcar y está sudando frío. ¿Qué le doy?». El canal atiende hasta las ocho, pero lo ves.',
    preguntas: ['¿Es un caso de chat, de llamada o de urgencias?', 'Escribe lo que haces en el primer minuto.', '¿Qué cambiarías en la respuesta automática?'],
    pistas: ['Sudar frío después de una dosis doble es una señal de alarma.', 'Una llamada es más rápida que tres mensajes.', 'Piensa en lo que esa persona leyó al escribir.'],
    solucion: ['De urgencias. Puede ser una baja de azúcar y necesita atención ya.', 'Llamas: «Es una urgencia. Llame ya a emergencias o llévela, y diga el nombre de la pastilla y a qué hora la tomó». Te quedas en la línea mientras consiguen ayuda y avisas al profesional a cargo.', 'Que lo primero que diga, antes del horario, sea qué hacer en una urgencia y el número al que hay que llamar.'],
  },
  caso: {
    titulo: 'La base de datos del domiciliario',
    objetivo: [4],
    contexto: 'Un proveedor pide la lista de clientes con hipertensión «para mandarles una promoción muy buena». Ofrece un descuento a la droguería.',
    pregunta: '¿Qué respondes?',
    opciones: [
      { texto: 'La envías, porque la promoción les conviene a ellos.', correcta: false, retro: 'Es un dato sensible y nadie autorizó ese uso [2].' },
      { texto: 'La envías sin nombres, solo con los números de celular.', correcta: false, retro: 'El número identifica a la persona y la lista revela su enfermedad.' },
      { texto: 'No la entregas y le informas a quien responde por datos.', correcta: true, retro: 'Correcto. Sin autorización para ese fin, no se comparte.' },
    ],
  },
  errores: [
    { error: 'Usar el celular personal para recibir fórmulas.', correccion: 'Usa un teléfono de la droguería, con clave y con responsables por turno.' },
    { error: 'Dar información a quien dice ser familiar.', correccion: 'Verifica dos datos y la autorización del paciente antes de hablar.' },
    { error: 'Dejar un chat «en visto».', correccion: 'Escribe cuándo vas a responder y cumple la hora, aunque no tengas la solución.' },
    { error: 'Guardar las fotos «por si acaso».', correccion: 'Pasa lo necesario al registro y borra la imagen del chat y de la galería [6].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los seis pasos de una llamada?', respuesta: 'Saludar, verificar, escuchar y repetir, responder o remitir, confirmar y registrar.' },
    { objetivo: 2, pregunta: '¿Qué cuatro cosas lleva la plantilla de bienvenida?', respuesta: 'Quién responde, el horario, qué hacer en una urgencia y el aviso de datos.' },
    { objetivo: 3, pregunta: '¿Se puede enviar a domicilio un medicamento de control especial?', respuesta: 'No, en ningún caso.' },
    { objetivo: 4, pregunta: '¿Por qué los datos de una fórmula son sensibles?', respuesta: 'Porque revelan la salud de la persona. Requieren autorización explícita, salvo excepciones de ley.' },
    { objetivo: 4, pregunta: '¿Qué haces con la foto de una fórmula al terminar?', respuesta: 'Paso lo necesario al registro y la borro del chat y de la galería.' },
  ],
  resumen: [
    'A distancia, el horario y la hora prometida hacen el papel de tu cara.',
    'Los seis pasos sirven igual para una llamada y para un chat.',
    'Con fórmula, primero verla; control especial, nunca a domicilio [4].',
    'Los datos de salud son sensibles: autorización, lo necesario y nada de reenviar [2].',
    'Pasa al registro, borra del celular y revisa quién tiene acceso.',
  ],
  referencias: [MASH, LEY1581, KOOIJ, RES1403, SABIRLI, MORRIS, DEC2200SF],
  keywords: ['atención por WhatsApp', 'atención telefónica', 'protección de datos de salud', 'Ley 1581 de 2012', 'plantillas de WhatsApp', 'droguería'],
};
