/**
 * Unidad 1, clase 2. Leído completo: Decreto 2200 de 2005 y numerales 5.1 a
 * 5.3 del procedimiento de dispensación de la Resolución 1403 de 2007. Leído
 * en resumen y tablas: Mäkinen 2024 y Alrasheed 2024; en resumen y resultados:
 * Hattingh 2016 y Fujisaki 2025. Los datos de errores son de Finlandia y los
 * de privacidad, de Arabia Saudita: la lectura lo dice. Edilberto y las dos
 * clientas del caso son ficticios.
 */
import { FUJISAKI, RES1403, DEC2200SF, MAKINEN, ALRASHEED, HATTINGH } from './fuentes.mjs';

export default {
  titulo: 'Protocolo de atención al cliente en droguería: momentos de verdad paso a paso',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Bienvenido de nuevo al Curso de Servicio al Cliente y Comunicación con el Paciente. En la clase anterior dibujaste el recorrido. Hoy lo conviertes en un protocolo de ocho pasos que puedes practicar en el mostrador esta misma tarde.' },
  objetivo: 'Atender una fórmula completa, desde el saludo hasta el registro, con un protocolo de ocho pasos que previene errores y protege la privacidad.',
  gancho: {
    titulo: 'Dos señoras Rodríguez',
    texto: 'Lunes, seis de la tarde, once personas en la fila. Edilberto grita: «¡Rodríguez, su medicina para la presión!». Una señora levanta la mano, paga y sale. Diez minutos después aparece la otra señora Rodríguez. Su amlodipino era de 5 miligramos y ya no está. El que quedó en el mostrador es de 10. ¿En cuál de los pasos se rompió la atención?',
  },
  ilustraciones: [
    { tipo: 'revista', despuesDe: 0, src: '/img/clases/servicio-distribucion-local.webp', ancho: 669, alto: 580, credito: { fuente: 'Fujisaki T, Ouma DC, Awuor M, et al. BMC Health Serv Res. 2025;25:790, figura 1', url: 'https://doi.org/10.1186/s12913-025-12933-0', licencia: 'CC BY 4.0' }, alt: 'Cuatro imágenes de farmacias en Kenia: un croquis a mano, un plano con entrada, mostrador y cuarto privado, una foto del mostrador con rejas y una foto del cuarto privado con sillas.', pie: 'Farmacias de Kenia vistas por dentro: croquis, plano, mostrador y cuarto privado [1]. Las flechas muestran el camino de la persona. En el mostrador, cualquiera puede oír.' },
    { tipo: 'revista', despuesDe: 3, src: '/img/clases/servicio-quien-detecta-el-error.webp', ancho: 778, alto: 445, credito: { fuente: 'Mäkinen E, Holmström AR, Airaksinen M, et al. BMC Prim Care. 2024;25:183, figura 3', url: 'https://doi.org/10.1186/s12875-024-02428-y', licencia: 'CC BY 4.0' }, alt: 'Gráfico de barras en inglés, por año de 2015 a 2020: cerca de la mitad de los errores de dispensación los detectó el paciente y cerca de un tercio, el personal de la farmacia.', pie: 'Quién descubrió los errores de dispensación en Finlandia, en inglés [4]. La franja naranja es el paciente: cerca de la mitad de los casos cada año.' },
  ],
  activacion: [
    { pregunta: 'Si la fila es de once personas, ¿qué paso te saltas primero?', respuesta: 'Casi todos responden que la explicación o la verificación del nombre. Son justo los dos pasos que evitan el daño. Hoy vas a ver cómo hacerlos en menos de un minuto.' },
    { pregunta: '¿Alguna vez dijiste en voz alta para qué era un medicamento?', respuesta: 'Pasa con buena intención. En esta clase aprenderás a llamar a la persona sin contar su enfermedad.' },
  ],
  objetivos: [
    'Aplicar los ocho pasos del protocolo en orden.',
    'Verificar una fórmula antes de dispensarla.',
    'Entregar con información y comprobar que quedó clara.',
    'Proteger la privacidad con cambios que no cuestan dinero.',
  ],
  conceptos: [
    { icono: 'ClipboardList', termino: 'Protocolo de atención', definicion: 'Acuerdo escrito que dice qué se hace, en qué orden y cómo se comprueba, sin importar quién esté de turno.' },
    { icono: 'FileCheck', termino: 'Verificación de la fórmula', definicion: 'Revisión que confirma que la prescripción está completa, legible y sin dudas. Mientras haya una duda, no se dispensa [2].' },
    { icono: 'UserCheck', termino: 'Doble identificador', definicion: 'Dos datos que solo coinciden en una persona, como nombre completo y número de documento.' },
    { icono: 'Lock', termino: 'Reserva', definicion: 'Deber de no divulgar lo que la prescripción revela sobre la persona. Violarla está prohibido [3].' },
  ],
  mapa: {
    centro: 'Protocolo de ocho pasos',
    ramas: [
      { titulo: 'Recibir', icono: 'DoorOpen', nodos: ['1. Saluda y da el tiempo', '2. Identifica con dos datos'] },
      { titulo: 'Verificar', icono: 'FileCheck', nodos: ['3. Lee toda la fórmula', '4. Compara caja y fórmula'] },
      { titulo: 'Entregar', icono: 'PackageCheck', nodos: ['5. Muestra cada caja', '6. Explica el uso', '7. Comprueba y despide'] },
      { titulo: 'Registrar', icono: 'ClipboardCheck', nodos: ['8. Anota la salida', 'Anota lo pendiente'] },
      { titulo: 'Proteger', icono: 'Lock', nodos: ['Voz baja', 'Bolsa cerrada', 'Un lugar aparte'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un acuerdo que funciona en hora pico',
      parrafos: [
        'Un buen protocolo no es un cartel en la pared. Es la respuesta a una pregunta sencilla: ¿qué hacemos siempre, aunque haya once personas en la fila? Si la respuesta depende de quién esté de turno, no hay protocolo. Hay suerte.',
        'La buena noticia es que no hay que inventarlo. La norma colombiana ya describe la dispensación en cuatro momentos: recibir la fórmula, entregar el medicamento, informar sobre su uso y registrar la salida [2]. El protocolo de esta clase toma esos cuatro momentos y les agrega el trato: el saludo, la identificación, la comprobación y la despedida.',
        'Cada paso es también un momento de verdad. La persona no ve tu lista, pero nota si la miraste, si le preguntaste el nombre y si le enseñaste la caja. Un paso bien hecho cuida dos cosas al tiempo: la confianza y la seguridad.',
        '¿Cuánto tarda completo? Pruébalo con un cronómetro. Una fórmula sencilla, con una sola caja, cabe en tres o cuatro minutos. Lo que alarga la fila no son los pasos. Son las vueltas: el que regresa porque no entendió, el que reclama porque le dieron otro y la llamada para averiguar qué se llevó.',
      ],
    },
    {
      titulo: 'Recibir e identificar',
      parrafos: [
        'El primer paso dura cinco segundos. Levanta la vista, saluda y di cuánto falta: «Buenas tardes, ya le atiendo, son unos diez minutos». Una espera con plazo se tolera mucho mejor que una espera a ciegas. Si estás ocupado, basta un gesto con la mano y esa frase.',
        'El segundo paso es saber a quién atiendes. Pide dos datos y deja que la persona los diga: «¿Me dice su nombre completo y su número de documento?». No preguntes «¿usted es María Rodríguez?», porque alguien distraído responde que sí. Con dos datos dichos en voz del cliente, las dos señoras Rodríguez se separan solas.',
        'Fíjate en lo que Edilberto gritó. Llamó por el apellido y además contó para qué era el medicamento. En una sola frase perdió la identificación y la reserva. Llama por el turno, o por nombre y primer apellido, y deja la enfermedad fuera de la conversación pública.',
        '¿Y si quien reclama no es el paciente? Pasa todos los días: la hija, el vecino, el mensajero. Pide los dos datos del paciente y anota quién recibe. Entrega solo lo que dice la fórmula y explica el uso como si el paciente estuviera presente. Si te preguntan por otros tratamientos de esa persona, no los cuentes. La norma prohíbe violar esa reserva, aunque pregunte un familiar con buena intención [3].',
      ],
    },
    {
      titulo: 'Verificar antes de buscar',
      parrafos: [
        'Ahora lee la fórmula completa, línea por línea, antes de caminar a la estantería. Confirma que la escribió un profesional autorizado, que se lee bien y que no tiene tachones ni siglas dudosas. Confirma también el medicamento, la concentración, la dosis y el tiempo. Si algo no cuadra, no se dispensa hasta aclararlo con quien la formuló [2].',
        'Después busca y compara. Pon la caja al lado de la fórmula y lee en voz baja tres datos: nombre, concentración y forma. Parece exagerado, pero mira la evidencia. En Finlandia, las farmacias reportaron 19.550 errores de dispensación en seis años. La mitad fue por entregar una concentración equivocada, igual que el amlodipino de Edilberto [4].',
        'El mismo registro cuenta algo más. Los envases parecidos aparecieron en uno de cada cuatro errores, y los nombres parecidos en uno de cada cinco [4]. No es cuestión de gente descuidada. Dos cajas casi iguales, una al lado de la otra, invitan a equivocarse. Sepáralas en la estantería y ponles una marca.',
        'Aprovecha el momento para decidir qué haces con lo que falta. Si no tienes todo lo formulado, dilo ya, antes de cobrar. La norma espera que entregues completo la primera vez que la persona llega, sin retrasos que pongan en riesgo su salud [2]. Cuando no se puede, la persona tiene derecho a saber qué falta, cuándo llega y qué hacer mientras tanto.',
      ],
    },
    {
      titulo: 'Entregar, explicar y comprobar',
      parrafos: [
        'La entrega no es pasar una bolsa cerrada. Saca cada caja, muéstrala y nómbrala: «Este es el amlodipino, de cinco miligramos, como dice su fórmula». La persona reconoce su medicamento, o te avisa que algo cambió. En Finlandia fue el propio paciente quien detectó la mitad de los errores [4]. Dale la oportunidad de hacerlo delante de ti, y no en su casa.',
        'Luego explica. Hay cinco temas que cualquier dispensador puede tratar: cómo guardarlo, cómo prepararlo si es un polvo para tomar, cómo medir la dosis, qué cuidados tener y por qué conviene no abandonarlo. Las interacciones, los eventos adversos y los problemas del tratamiento los explica el químico farmacéutico o el tecnólogo en regencia [2]. Si no estás en ese grupo, llama a quien sí.',
        'Cierra comprobando. Pide que te cuente cómo lo va a tomar, con sus palabras. La próxima clase está dedicada a esa técnica. Por ahora quédate con la idea: si no lo comprobaste, no sabes si quedó claro.',
        'Un truco para la hora pico: explica mientras empacas. Cada caja que entra a la bolsa lleva su frase. «Esta va en la mañana. Esta se guarda en la nevera. Con esta no maneje hasta saber cómo le cae». Hablas de cada producto cuando la persona lo está viendo, y no gastas un minuto adicional.',
      ],
    },
    {
      titulo: 'Cuidar lo que otros escuchan',
      parrafos: [
        'En una encuesta a 511 personas en Arabia Saudita, casi nueve de cada diez dijeron que en la farmacia se oye lo que hablan los demás. Más de la mitad evitó alguna vez contar un problema de salud por esa razón [5]. Es otro país, pero la escena se parece a la de cualquier mostrador. Quien calla por vergüenza deja de recibir ayuda.',
        'No necesitas una remodelación. En Australia, los equipos de farmacia contaron lo que hacen: llevar a la persona a un rincón más tranquilo, bajar la voz, cubrir los productos delicados y llamar después por teléfono [6]. Agrega dos ideas propias. Marca en el piso una línea de espera y ofrece siempre la opción: «¿Prefiere que lo hablemos allí?».',
        'El último paso es registrar. Anota qué salió, cuánto y cuándo [2]. Si algo quedó pendiente, anota también el teléfono y la hora prometida. Un pendiente sin registro es una promesa que nadie recuerda, y mañana será una queja.',
        'Piensa en el protocolo como en una cadena. Si se suelta el paso dos, el cinco todavía puede salvar la situación. Si se suelta el cinco, queda el siete. Por eso no se vale decir «ya lo revisé antes». Cada paso existe para atrapar lo que se le escapó al anterior, y en un día largo a todos se nos escapa algo. Pega la lista de los ocho pasos por el lado de adentro del mostrador, donde solo la vea el equipo. En dos semanas ya nadie la necesita.',
      ],
    },
  ],
  proceso: {
    titulo: 'Paso a paso: los ocho pasos en el mostrador',
    intro: 'Practica en pareja con una fórmula inventada. Una persona atiende y la otra marca la lista. Repite hasta completar los ocho pasos sin mirar el papel. Después graba un video de la atención completa.',
    pasos: [
      { titulo: 'Saluda y da el tiempo', icono: 'DoorOpen', detalle: 'Mira a la persona en cuanto llega. Di: «Buenas tardes, ya le atiendo, son unos cinco minutos». Si tienes las manos ocupadas, haz un gesto y dilo igual.', evidencia: 'Saludo y tiempo dichos antes de un minuto.' },
      { titulo: 'Identifica con dos datos', icono: 'UserCheck', detalle: 'Pide nombre completo y documento, y espera a que los diga. Compáralos con la fórmula. Hazlo en voz baja y sin mencionar el medicamento.', evidencia: 'Dos datos coinciden con la fórmula.' },
      { titulo: 'Lee toda la fórmula', icono: 'FileCheck', detalle: 'Revisa quién la firma, si se entiende, el medicamento, la concentración, la dosis, la vía y la duración. Si hay una duda, detente y consulta a quien formuló [2].', evidencia: 'Fórmula sin dudas o llamada anotada.' },
      { titulo: 'Compara caja y fórmula', icono: 'Search', detalle: 'Pon la caja junto a la fórmula. Lee nombre, concentración y forma. Mira la fecha de vencimiento. Si hay dos cajas parecidas, pide a un compañero que confirme.', evidencia: 'Tres datos leídos y vencimiento revisado.' },
      { titulo: 'Muestra cada caja', icono: 'PackageCheck', detalle: 'Saca el producto y nómbralo delante de la persona. Pregunta: «¿Es el que ha venido tomando?». Si dice que no, vuelve al paso tres.', evidencia: 'La persona reconoce su medicamento.' },
      { titulo: 'Explica el uso', icono: 'FileText', detalle: 'Di cómo se guarda, cómo se prepara, cómo se mide, qué cuidados tiene y por qué no conviene dejarlo. Si la pregunta sale de tu límite, llama al profesional a cargo [2,3].', evidencia: 'Cinco temas dichos en palabras sencillas.' },
      { titulo: 'Comprueba y despide', icono: 'CheckCircle2', detalle: 'Pide que te cuente cómo lo va a tomar. Corrige lo que falte. Despide con una puerta abierta: «Si le surge una duda, llámenos».', evidencia: 'La persona lo explica con sus palabras.' },
      { titulo: 'Registra la salida', icono: 'ClipboardCheck', detalle: 'Anota producto, cantidad y fecha. Si queda un pendiente, escribe teléfono, hora prometida y responsable de llamar.', evidencia: 'Registro completo antes del próximo cliente.' },
    ],
  },
  figuras: [
    { tipo: 'esquema', despuesDe: 1, titulo: 'Los cuatro momentos de la norma y lo que suma el servicio', alt: 'Esquema con cuatro bloques: recibir la fórmula, entregar, informar y registrar; a cada uno el protocolo le suma un gesto de servicio.', nodos: [
      { icono: 'FileCheck', titulo: 'Recibir la fórmula', efecto: 'Suma saludo e identificación', texto: 'Se verifica antes de dispensar.', tono: 'normal' },
      { icono: 'PackageCheck', titulo: 'Entregar', efecto: 'Suma mostrar cada caja', texto: 'Todo lo formulado, sin retrasos que pongan en riesgo.', tono: 'normal' },
      { icono: 'FileText', titulo: 'Informar', efecto: 'Suma comprobar que quedó claro', texto: 'Uso adecuado, según tu formación.', tono: 'bien' },
      { icono: 'ClipboardCheck', titulo: 'Registrar', efecto: 'Suma cumplir lo prometido', texto: 'Cantidad, fecha y pendientes.', tono: 'normal' },
    ], resultado: 'La norma pone el orden. El trato pone la confianza.' },
    { tipo: 'grafico', despuesDe: 3, titulo: 'Qué rodeó a los errores de dispensación en Finlandia', alt: 'Gráfico de barras: en Finlandia, los factores del personal estuvieron en 36 por ciento de los errores, los envases parecidos en 26 por ciento y los nombres parecidos en 21 por ciento.', eje: 'Porcentaje de los 19.550 errores reportados entre 2015 y 2020', barras: [
      { etiqueta: 'Factores del personal', valor: 36, rotulo: '36 %', tono: 'alto' },
      { etiqueta: 'Envases parecidos', valor: 26, rotulo: '26 %', tono: 'alerta' },
      { etiqueta: 'Nombres parecidos', valor: 21, rotulo: '21 %', tono: 'alerta' },
    ], fuente: 'Mäkinen y colaboradores, 2024 [4].', nota: 'Reportes voluntarios de farmacias comunitarias. Un error puede tener varios factores.' },
    { tipo: 'flujo', despuesDe: 3, titulo: '¿Puedes dispensar esta fórmula?', alt: 'Ruta de decisión: si la fórmula es de un profesional autorizado, si se lee completa y si la caja coincide, se dispensa; si algo falla, se detiene y se consulta al prescriptor.', preguntas: [
      { pregunta: '¿La firma un profesional autorizado y se lee completa?', respuestas: [{ cuando: 'Sí', hacer: 'Pasa a revisar la dosis y la concentración.', tono: 'bien', sigue: true }, { cuando: 'No', hacer: 'Detente. Consulta a quien formuló y anota la llamada.', tono: 'alto' }] },
      { pregunta: '¿La caja coincide en nombre, concentración y forma?', respuestas: [{ cuando: 'Sí', hacer: 'Pasa a mostrar la caja a la persona.', tono: 'bien', sigue: true }, { cuando: 'No', hacer: 'Vuelve a la estantería. No ofrezcas otra concentración.', tono: 'alto' }] },
      { pregunta: '¿La persona reconoce su medicamento?', respuestas: [{ cuando: 'Sí', hacer: 'Explica el uso y comprueba.', tono: 'bien' }, { cuando: 'No o duda', hacer: 'Regresa a la fórmula y revisa de nuevo.', tono: 'alerta' }] },
    ] },
    { tipo: 'tabla', despuesDe: 5, titulo: 'Lo que se dice en público y cómo decirlo mejor', alt: 'Tabla con cuatro frases que revelan información privada y su reemplazo discreto, como llamar por turno en vez de nombrar la enfermedad.', columnas: ['Se escucha', 'Mejor así'], filas: [
      ['«¡Rodríguez, lo de la presión!»', '«Turno 24, por favor»'],
      ['«¿Esto es para los hongos?»', '«¿Me acompaña un momento aquí al lado?»'],
      ['«Su prueba de embarazo, señora»', 'Entregar en bolsa cerrada y sin nombrarla'],
      ['«¿Usted sigue con la depresión?»', '«¿Cómo le ha ido con este tratamiento?», en voz baja'],
    ], nota: 'La reserva también cubre lo que otros alcanzan a ver.' },
    { tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'Muestra la caja antes de cerrar la bolsa', texto: 'El paciente es quien más errores descubre. Dale la ocasión de hacerlo en el mostrador [4].' },
  ],
  pausas: [
    { despuesDe: 2, objetivo: 1, pregunta: '¿Cuál es la mejor forma de confirmar a quién atiendes?', opciones: [
      { texto: 'Preguntar «¿usted es María Rodríguez?» y esperar un sí.', correcta: false, retro: 'Una persona distraída responde que sí. Además, solo usas un dato.' },
      { texto: 'Llamar en voz alta por el apellido y el medicamento.', correcta: false, retro: 'Confunde a quienes comparten apellido y rompe la reserva.' },
      { texto: 'Pedir que diga su nombre completo y su documento.', correcta: true, retro: 'Correcto. Son dos datos y los dice la persona.' },
    ] },
    { despuesDe: 3, objetivo: 2, pregunta: 'La fórmula dice amlodipino, pero la concentración tiene un tachón. ¿Qué haces?', opciones: [
      { texto: 'Entregas la de 5 miligramos porque es la más usada.', correcta: false, retro: 'Adivinar una concentración es la receta del error más común [4].' },
      { texto: 'Detienes la entrega y consultas a quien la formuló.', correcta: true, retro: 'Correcto. Con una duda no se dispensa hasta aclararla [2].' },
      { texto: 'Le preguntas a la clienta cuál tomaba y le das esa.', correcta: false, retro: 'Su respuesta orienta, pero la aclaración la hace quien formuló [2].' },
    ] },
    { despuesDe: 5, objetivo: 4, pregunta: 'Una persona baja la voz y mira hacia los lados. ¿Qué haces?', opciones: [
      { texto: 'Le ofreces hablar en un lugar más tranquilo del local.', correcta: true, retro: 'Correcto. Es una de las estrategias que usan otros equipos [6].' },
      { texto: 'Le pides que hable más duro para no equivocarte.', correcta: false, retro: 'La expones más y es probable que se vaya sin preguntar.' },
      { texto: 'Le sugieres volver otro día, cuando haya menos gente.', correcta: false, retro: 'Se va sin ayuda. Primero ofrece un rincón o una llamada.' },
    ] },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Conoce el medicamento del caso', texto: 'Abre la monografía de amlodipino y mira en qué concentraciones viene. Luego revisa si en tu estantería están separadas.', boton: 'Ver amlodipino', ruta: '/vademecum/amlodipino' },
    { titulo: 'Manos a la obra: graba tu protocolo', texto: 'Graba una atención completa de los ocho pasos, con una fórmula inventada, en un video de tres a cinco minutos. Escribe tu protocolo en una página y guárdalo en PDF. Son las dos entregas de la actividad de la unidad.', boton: 'Repasar con el examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Edilberto repite la atención',
    enunciado: 'La primera señora Rodríguez regresa con la caja sin abrir. Edilberto recorre los ocho pasos y busca dónde se rompió la cadena.',
    pasos: [
      { titulo: 'Reconstruye el paso dos', accion: 'Descubre que llamó por apellido y entregó a quien levantó la mano.', porque: 'Con un solo dato, dos personas distintas parecen la misma.' },
      { titulo: 'Revisa el paso cinco', accion: 'Reconoce que entregó la bolsa cerrada y no mostró la caja.', porque: 'La clienta pudo notar que esa no era su concentración [4].' },
      { titulo: 'Repara sin demora', accion: 'Confirma que nadie tomó la dosis equivocada, corrige las dos entregas, avisa al profesional a cargo y lo registra.', porque: 'Lo primero es la seguridad. Después viene la explicación.' },
      { titulo: 'Cambia el local, no solo la conducta', accion: 'Separa las cajas de 5 y de 10 miligramos y empieza a llamar por turno.', porque: 'Los envases parecidos vuelven a confundir a cualquiera [4].' },
    ],
    conclusion: 'La atención se rompió en el paso dos y nadie la detuvo en el cinco. Dos datos y una caja a la vista habrían bastado.',
  },
  practica: {
    titulo: 'El polvo para suspensión',
    objetivo: [1, 3],
    enunciado: 'Un joven reclama un antibiótico en polvo para su sobrina de tres años. La fórmula está completa. Hay cinco personas en la fila. El joven dice que tiene afán y que su hermana «ya sabe cómo es».',
    preguntas: ['¿Qué pasos no te puedes saltar?', '¿Qué cinco temas le explicas?', '¿Cómo compruebas que quedó claro si él no va a dar el medicamento?'],
    pistas: ['Piensa en qué puede salir mal con un polvo que hay que mezclar.', 'Recuerda los temas que cualquier dispensador puede tratar.', 'La información tiene que llegar a la hermana.'],
    solucion: ['Ninguno, pero los más delicados aquí son mostrar la caja, explicar y comprobar. El afán acorta las frases, no los pasos.', 'Cómo guardarlo, cómo reconstituirlo, cómo medir la dosis, qué cuidados tener y por qué terminar el tratamiento [2].', 'Pídele que te lo cuente como se lo va a contar a ella, entrégalo por escrito y ofrece llamarla.'],
  },
  caso: {
    titulo: 'La fila llega a la puerta',
    objetivo: [1, 4],
    contexto: 'Es viernes de quincena. Hay catorce personas esperando y dos auxiliares. Uno propone entregar rápido y dejar las explicaciones solo para quien pregunte.',
    pregunta: '¿Qué decisión protege mejor a la gente?',
    opciones: [
      { texto: 'Entregar rápido y explicar solo a quien pregunte.', correcta: false, retro: 'Quien más necesita la explicación suele ser quien no se atreve a preguntar.' },
      { texto: 'Avisar el tiempo, dar turnos y mantener los ocho pasos.', correcta: true, retro: 'Correcto. La espera con plazo se tolera y nadie se va sin verificar ni entender.' },
      { texto: 'Atender primero a quienes solo compran venta libre.', correcta: false, retro: 'Rompe el orden y crea otro conflicto, sin resolver la verificación.' },
    ],
  },
  errores: [
    { error: 'Buscar el producto antes de leer toda la fórmula.', correccion: 'Lee primero. La duda se resuelve en el papel y con quien formuló, no en la estantería [2].' },
    { error: 'Entregar la bolsa cerrada para ganar tiempo.', correccion: 'Mostrar cada caja toma segundos y permite que la persona detecte un error [4].' },
    { error: 'Ofrecer otra concentración porque la formulada se agotó.', correccion: 'Cambiar la dosis formulada está prohibido para quien dispensa [3].' },
    { error: 'Prometer un pendiente sin anotarlo.', correccion: 'Registra teléfono, hora y responsable antes de atender a otra persona.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los dos primeros pasos del protocolo?', respuesta: 'Saludar dando el tiempo de espera e identificar con dos datos.' },
    { objetivo: 2, pregunta: '¿Qué haces si la fórmula deja una duda?', respuesta: 'No dispenso hasta aclararla con quien la formuló.' },
    { objetivo: 2, pregunta: '¿Qué tres datos comparas entre la caja y la fórmula?', respuesta: 'Nombre, concentración y forma. Además reviso el vencimiento.' },
    { objetivo: 3, pregunta: '¿Por qué se muestra la caja antes de cerrar la bolsa?', respuesta: 'Porque la persona puede reconocer un cambio o un error a tiempo.' },
    { objetivo: 4, pregunta: 'Nombra dos formas gratuitas de cuidar la privacidad.', respuesta: 'Bajar la voz y llevar a la persona a un lugar más tranquilo.' },
  ],
  resumen: [
    'La norma ordena recibir, entregar, informar y registrar; el protocolo le suma el trato [2].',
    'Dos datos dichos por la persona evitan entregar a quien no es.',
    'La mitad de los errores reportados en Finlandia fue de concentración [4].',
    'Muestra la caja, explica, comprueba y registra antes de llamar al próximo turno.',
    'Baja la voz: quien teme que lo oigan deja de preguntar [5].',
  ],
  referencias: [FUJISAKI, RES1403, DEC2200SF, MAKINEN, ALRASHEED, HATTINGH],
  keywords: ['protocolo de atención al cliente', 'droguería', 'dispensación paso a paso', 'errores de dispensación', 'privacidad en farmacia', 'momentos de verdad'],
};
