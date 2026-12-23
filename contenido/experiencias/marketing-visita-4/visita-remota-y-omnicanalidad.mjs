/**
 * Unidad 4, clase 2. Visita remota y omnicanalidad.
 *
 * Fuentes leídas en esta tarea: Bounthavong y otros, 2022, visita académica
 * virtual y presencial sobre naloxona; Schjøtt y otros, 2024, aprendizaje
 * percibido en visita virtual y presencial en Noruega; Nazari y otros, 2024,
 * implementación de la visita virtual en Norteamérica; McDougal y otros,
 * 2026, revisión de visita académica virtual; Zielińska y Hermanowski, 2021,
 * fuentes de información de médicos de atención primaria en Polonia, con sus
 * figuras 2 y 3; Jawaid y Ahmed, 2018, canales digitales en Pakistán; Lieb y
 * Scheurich, 2014; Resolución 1896 de 2023, artículos 10 a 12; Ley 1581 de
 * 2012, artículos 4, 8 y 9.
 *
 * Caicedo, su laboratorio y su territorio son ficticios.
 */
import { ZIELINSKA, RES1896, NAZARI, BOUNTHAVONG, SCHJOTT, MCDOUGAL, JAWAID, LEY1581, LIEB } from './fuentes.mjs';

export default {
  titulo: 'Visita remota y omnicanalidad',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a esta clase del Curso de Visita Médica y Comunicación Basada en Evidencia. Vas a combinar la visita presencial, la remota y los canales digitales en un solo plan, sin llenar de mensajes al profesional.',
  },
  objetivo: 'Al terminar vas a poder combinar visita presencial, remota y canales digitales sin saturar al profesional.',
  gancho: {
    titulo: 'Cinco horas de carretera',
    texto: 'Caicedo visita neumólogos y médicos generales en Florencia y en municipios del Caquetá a varias horas de camino. Para ver a un médico de un municipio lejano pierde un día entero. Su laboratorio le propone videollamadas, correos, un grupo de WhatsApp y seminarios en línea. Caicedo se pregunta qué sirve y qué sobra.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/credibilidad-de-las-fuentes-de-informacion-de-medicos.webp', ancho: 700, alto: 571,
      credito: { fuente: 'Zielińska M, Hermanowski T. Front Pharmacol. 2022;12:801845, figura 2', url: 'https://doi.org/10.3389/fphar.2021.801845', licencia: 'CC BY 4.0' },
      alt: 'Barras horizontales en inglés con la credibilidad promedio que 316 médicos de Polonia dan a diez fuentes de información sobre medicamentos.',
      pie: 'Cada médico repartió 100 puntos entre diez fuentes según su credibilidad. Arriba de la tabla quedaron las guías de práctica clínica, clinical guidelines, con 15,8 puntos. Los visitadores médicos, medical representatives, recibieron 8,7 [1].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/influencia-de-las-fuentes-en-la-prescripcion.webp', ancho: 700, alto: 561,
      credito: { fuente: 'Zielińska M, Hermanowski T. Front Pharmacol. 2022;12:801845, figura 3', url: 'https://doi.org/10.3389/fphar.2021.801845', licencia: 'CC BY 4.0' },
      alt: 'Barras horizontales en inglés con la influencia que los mismos médicos atribuyen a cada fuente en la elección del medicamento que recetan.',
      pie: 'La misma encuesta pidió repartir 100 puntos según la influencia de cada fuente en lo que se receta. Las guías sumaron 23,6 puntos y los congresos y la formación en línea, online training, 16,5. Los visitadores médicos quedaron con 7,6 [1].',
    },
  ],
  activacion: [
    { pregunta: '¿Cuántos mensajes de laboratorios crees que recibe un médico a la semana, sumando visitas, correos y chats?', respuesta: 'Nadie suele sumarlos, y ese es el problema: cada canal planea por su cuenta.' },
  ],
  objetivos: [
    'Comparar lo que muestra la evidencia sobre la visita presencial y la remota.',
    'Elegir canales según lo que el profesional usa y en lo que confía.',
    'Aplicar las reglas de la norma a los canales digitales dirigidos a prescriptores.',
    'Diseñar un plan de contactos que no sature al profesional.',
  ],
  conceptos: [
    { icono: 'Globe', termino: 'Visita remota', definicion: 'Visita por videollamada o teléfono, con la misma preparación y el mismo contenido que una presencial.' },
    { icono: 'Layers', termino: 'Omnicanalidad', definicion: 'Plan que combina canales para que cada contacto continúe el anterior, en lugar de repetir el mismo mensaje por todos.' },
    { icono: 'ShieldCheck', termino: 'Canal restringido', definicion: 'Medio al que solo acceden los profesionales facultados para prescribir, como exige la norma para medicamentos con fórmula [2].' },
    { icono: 'Timer', termino: 'Saturación', definicion: 'Exceso de contactos que consume el tiempo del profesional sin darle información nueva.' },
  ],
  mapa: {
    centro: 'Plan omnicanal',
    ramas: [
      { titulo: 'Evidencia', icono: 'BookOpen', nodos: ['Virtual y presencial parecidas', 'Más alcance rural', 'Menos cercanía'] },
      { titulo: 'Profesional', icono: 'Users', nodos: ['Canal que usa', 'Fuente en que confía', 'Falta de tiempo'] },
      { titulo: 'Norma', icono: 'Scale', nodos: ['Envío individual', 'Plataforma con clave', 'Aviso al Invima'] },
      { titulo: 'Sin saturar', icono: 'CalendarClock', nodos: ['Un calendario', 'Un motivo', 'Salida fácil'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un territorio que no cabe en la semana',
      parrafos: [
        'Caicedo tiene dos problemas a la vez. A los médicos de Florencia los puede ver seguido, pero a los de los municipios lejanos casi nunca. Y su laboratorio quiere sumar canales sin decirle cómo encajan. No es un problema solo suyo: durante la pandemia, las restricciones a la presencialidad redujeron las visitas y empujaron a muchos programas a lo virtual [3].',
        'Omnicanalidad no es usar todos los canales. Es planear los contactos como una sola conversación: lo que se dijo en la visita sigue en el correo, y lo que el médico preguntó por chat se responde en la siguiente visita.',
        'Para decidir, Caicedo necesita tres cosas. Saber qué muestra la evidencia sobre la visita remota, qué canales usa y valora el profesional, y qué permite la norma en cada uno.',
      ],
    },
    {
      titulo: 'Lo que muestran las visitas virtuales',
      parrafos: [
        'El sistema de salud para veteranos de Estados Unidos probó en 2018 la visita académica virtual para aumentar la prescripción de naloxona [4]. La comparó con la visita presencial en tres redes regionales [4]. Midió la prescripción en los 12 meses antes y después de una visita sobre naloxona, entre enero de 2018 y mayo de 2020 [4].',
        'Los 67 profesionales con visita virtual y los 186 con visita presencial aumentaron su prescripción de naloxona [4]. La diferencia entre los dos grupos no fue significativa, tampoco entre los profesionales rurales [4]. El cambio difirió en 0,63 puntos, con un intervalo de confianza que incluía el cero [4]. Los autores concluyen que la visita virtual es una alternativa viable que permite llegar a profesionales rurales [4].',
        'En Noruega, médicos generales recibieron en el otoño de 2022 una visita sobre el tratamiento de la migraña, virtual o presencial [5]. Respondieron un cuestionario antes y después, con una escala de 1 a 7 [5]. Entre el 80 y el 88 % percibió que había aprendido, sin diferencias significativas entre las dos formas [5].',
        'Una revisión de 2026 partió de un programa virtual para aumentar la profilaxis del VIH en el estado de Washington, entre 2022 y 2023 [6]. Reunió 21 publicaciones con componentes de visita virtual sobre temas clínicos diversos [6]. Encontró que la visita académica, incluida la virtual, era en general aceptable y factible [6]. Sin embargo, la mayoría de los estudios controlados mostró mejoras modestas o no significativas en los resultados clínicos [6]. La visita virtual ahorra viajes y costos, pero tiene barreras técnicas y menos cercanía personal [6].',
        'Quince grupos de visita académica de Canadá y Estados Unidos contaron cómo pasaron a lo virtual durante la pandemia [3]. Los problemas técnicos y la capacitación de visitadores y profesionales fueron retos de la transición [3]. A cambio, la visita virtual amplió el alcance geográfico y dio horarios más flexibles [3]. Los grupos con redes ya establecidas y experiencia previa en lo virtual sufrieron menos interrupciones [3]. Ofrecer créditos de educación continua ayudó poco: muchos profesionales no los reclamaban [3].',
      ],
    },
    {
      titulo: 'El canal que usa el médico y la fuente en que confía',
      parrafos: [
        'Una encuesta a 316 médicos de atención primaria de Polonia preguntó qué fuentes de información usaban [1]. Las más mencionadas fueron los visitadores médicos, con el 79 %, las revistas médicas, con el 78 %, y los congresos y cursos, con el 76 % [1].',
        'Pero la fuente más usada no fue la más creíble. Al repartir 100 puntos, las guías de práctica clínica fueron las más creíbles y las que más influían en lo que recetaban [1]. Los visitadores quedaron en la mitad baja en ambas preguntas [1].',
        'La mayor dificultad para informarse fue la falta de tiempo [1]. Entre los 206 médicos que reportaron alguna dificultad, el tiempo sumó en promedio 62,6 de 100 puntos [1]. Le siguieron los costos de acceso y no saber otro idioma, con cerca de 12 puntos cada uno [1]. Los autores notan que las guías eran la fuente más creíble, pero no la más mencionada [1].',
        'En Pakistán, 718 médicos con al menos cinco años de experiencia describieron los canales digitales de la industria [7]. WhatsApp era la aplicación que más usaban cada semana con fines médicos [7]. Los canales más disponibles eran WhatsApp, con el 29,9 %, y los sitios web informativos, con el 26,7 % [7]. Los seminarios en línea eran de los menos disponibles, con el 7,7 %, pero los médicos les atribuían la mayor influencia en su práctica, el 48 % [7]. La visita digital y el correo promocional casi no llegaban: el 8,1 % y el 4,2 % [7].',
      ],
    },
    {
      titulo: 'Qué permite la norma en cada canal',
      parrafos: [
        'En Colombia, la publicidad de medicamentos de venta con fórmula solo puede ir en medios restringidos a profesionales facultados para prescribir [2]. La norma enumera tres medios: el envío digital individual, como un correo o un mensaje de texto; una plataforma con clave y validación del acceso; y el impreso entregado solo a prescriptores [2].',
        'Esa publicidad debe incluir acciones, indicaciones, contraindicaciones, efectos colaterales, riesgos, precauciones y advertencias, según el registro sanitario [2]. También debe citar la bibliografía e identificar el principio activo con su nombre genérico [2].',
        'Si se usa un correo, un mensaje de texto o un impreso, la información debe quedar también en un sitio web o plataforma para que el Invima la controle [2]. El titular debe informar antes al Invima los medios que usará; si son digitales, el enlace y una clave de acceso [2].',
        'Los datos de contacto de cada profesional son datos personales. Su uso requiere una autorización previa, expresa e informada, y la finalidad debe comunicarse [8]. El profesional puede pedir prueba de esa autorización y actualizar o rectificar sus datos [8].',
      ],
    },
    {
      titulo: 'Sumar canales sin saturar',
      parrafos: [
        'En la clase anterior viste que en Baviera el 14,6 % de los médicos recibía visitas a diario [9]. Si a eso se suman correos, chats y seminarios de cada laboratorio, el tiempo del médico se agota.',
        'Caicedo propone cuatro reglas. Primera: un solo calendario para todos los canales, para contar contactos y no canales. Segunda: cada contacto lleva un motivo, igual que la visita. Tercera: el profesional elige el canal y la hora. Cuarta: dejar de recibir mensajes es fácil y se respeta.',
        'La evidencia apoya repartir el trabajo así. La visita presencial sirve para conocer al profesional y para los temas complejos. La virtual sirve para el seguimiento en municipios lejanos, con resultados parecidos [4,5]. El correo individual sirve para enviar el estudio que el médico pidió.',
      ],
    },
    {
      titulo: 'El plan de Caicedo',
      parrafos: [
        'Caicedo arma su plan por profesional. A los médicos de Florencia los visita en persona y les envía después el estudio comentado por correo individual. A los de municipios lejanos les ofrece una videollamada de 15 minutos con la misma preparación.',
        'Descarta el grupo de WhatsApp. En un grupo pueden entrar personas que no prescriben, y la publicidad de medicamentos con fórmula solo puede llegar a profesionales facultados para prescribir [2]. Si un médico prefiere WhatsApp, le escribe de forma individual y con su autorización [8].',
        'Para los seminarios en línea pide una plataforma con registro, clave y validación de cada asistente [2]. Así los pocos seminarios que haga pueden llegar a muchos médicos sin abrir la puerta a cualquiera.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Influencia que 718 médicos de Pakistán atribuyen a cada canal digital',
      alt: 'Barras: seminarios en línea 48 %, sitios web 42 %, aplicaciones 41 %, WhatsApp 37 % y presentaciones web autodirigidas 36 %.',
      eje: 'Médicos que reportan influencia en su práctica, en %',
      barras: [
        { etiqueta: 'Seminarios en línea', valor: 48, rotulo: '48 %', tono: 'bien' },
        { etiqueta: 'Sitios web informativos', valor: 42, rotulo: '42 %', tono: 'normal' },
        { etiqueta: 'Aplicaciones móviles', valor: 41, rotulo: '41 %', tono: 'normal' },
        { etiqueta: 'WhatsApp', valor: 37, rotulo: '37 %', tono: 'normal' },
        { etiqueta: 'Presentación web autodirigida', valor: 36, rotulo: '36 %', tono: 'normal' },
      ],
      nota: 'Los seminarios eran de los canales menos disponibles: solo el 7,7 % los recibía.',
      fuente: 'Jawaid y Ahmed, 2018 [7].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'Un grupo no es un canal restringido',
      texto: 'La norma habla de envíos individuales y de plataformas con clave. Un grupo de chat abierto, donde pueden entrar personas que no prescriben, no encaja en ninguno de los medios que enumera [2].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Canales para informar a prescriptores sobre medicamentos con fórmula',
      alt: 'Tabla con tres canales, la condición que pone la norma a cada uno y lo que se debe informar al Invima.',
      columnas: ['Canal', 'Condición', 'Aviso al Invima'],
      filas: [
        ['Correo o mensaje individual', 'Solo a profesionales facultados para prescribir', 'Medios usados; contenido disponible en sitio web o plataforma'],
        ['Plataforma o seminario en línea', 'Acceso con clave y validación del anunciante', 'Enlace y clave de acceso'],
        ['Impreso', 'Entrega solo a profesionales facultados para prescribir', 'Medios usados; contenido disponible en sitio web o plataforma'],
      ],
      fuente: 'Resolución 1896 de 2023, artículos 10 a 12 [2].',
    },
    {
      tipo: 'esquema', despuesDe: 5, titulo: 'Cuatro reglas para no saturar',
      alt: 'Esquema con cuatro reglas para combinar canales sin saturar al profesional.',
      nodos: [
        { icono: 'CalendarClock', titulo: 'Un calendario', efecto: 'Cuenta contactos, no canales', texto: 'Visitas, correos, chats y seminarios van en la misma agenda.', tono: 'normal' },
        { icono: 'Target', titulo: 'Un motivo', efecto: 'Cada contacto aporta algo', texto: 'Evidencia nueva, seguridad o una respuesta pendiente.', tono: 'bien' },
        { icono: 'UserCheck', titulo: 'Elige el profesional', efecto: 'Canal y hora a su medida', texto: 'La falta de tiempo es su mayor barrera para informarse [1].', tono: 'bien' },
        { icono: 'Hand', titulo: 'Salida fácil', efecto: 'Se respeta el no', texto: 'La finalidad se informa al pedir la autorización [8]. Quien pide no recibir más, no recibe más.', tono: 'alerta' },
      ],
      resultado: 'Menos contactos, cada uno con un motivo, por el canal que el profesional prefiere.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En el estudio de naloxona de los veteranos, ¿cómo se comparó la visita virtual con la presencial?',
      opciones: [
        { texto: 'La virtual no sirvió para nada.', correcta: false, retro: 'Ambas aumentaron la prescripción de naloxona.' },
        { texto: 'Sin diferencia significativa entre ambas.', correcta: true, retro: 'Correcto [4].' },
        { texto: 'La virtual duplicó el efecto de la otra.', correcta: false, retro: 'No hubo diferencia significativa.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'En la encuesta de Polonia, ¿qué fuente fue la más creíble y la que más influía en la prescripción?',
      opciones: [
        { texto: 'Los visitadores médicos.', correcta: false, retro: 'Fueron muy usados, pero quedaron en la mitad baja.' },
        { texto: 'Las guías de práctica clínica.', correcta: true, retro: 'Correcto [1].' },
        { texto: 'Las bases de datos extranjeras.', correcta: false, retro: 'Estuvieron entre las menos valoradas.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: '¿Cuál de estos medios enumera la norma para la publicidad de medicamentos con fórmula?',
      opciones: [
        { texto: 'Un grupo de chat abierto de médicos.', correcta: false, retro: 'No es individual ni tiene acceso validado.' },
        { texto: 'Una plataforma con clave y validación.', correcta: true, retro: 'Correcto [2].' },
        { texto: 'Una publicación abierta en redes sociales.', correcta: false, retro: 'No está restringida a prescriptores.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Repasa el caso de EPOC', texto: 'Si preparas una visita remota sobre terapia respiratoria, revisa un caso clínico completo de EPOC.', boton: 'Ver el caso', ruta: '/casos-clinicos/epoc' },
    { titulo: 'Repasa los asuntos regulatorios', texto: 'Cada canal tiene reglas. Pon a prueba lo que sabes con el examen de asuntos regulatorios.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Un mes de contactos con un médico lejano',
    enunciado: 'Caicedo debe planear un mes de contactos con un médico general de un municipio a cinco horas de Florencia.',
    pasos: [
      { titulo: 'Autorización', accion: 'Confirma que el médico autorizó el uso de su correo y su celular y para qué.', porque: 'El tratamiento de datos requiere autorización previa e informada [8].' },
      { titulo: 'Canal', accion: 'Le ofrece una videollamada de 15 minutos en el horario que él elija.', porque: 'La visita virtual tuvo resultados parecidos y llega a zonas rurales [4].' },
      { titulo: 'Contenido', accion: 'Prepara la videollamada igual que una visita presencial, con indicaciones, riesgos y bibliografía.', porque: 'El material para prescriptores debe incluirlos [2].' },
      { titulo: 'Seguimiento', accion: 'Envía por correo individual el estudio que el médico pidió.', porque: 'El envío individual es uno de los medios que permite la norma [2].' },
      { titulo: 'Límite', accion: 'Anota los dos contactos en el calendario único y no agrega más ese mes.', porque: 'La falta de tiempo es la mayor barrera del médico [1].' },
    ],
    conclusion: 'Dos contactos con motivo, por canales permitidos y elegidos por el médico.',
  },
  practica: {
    titulo: 'Tu mapa de canales',
    objetivo: [2, 3, 4],
    enunciado: 'Elige tres profesionales de tu territorio, uno cercano, uno lejano y uno de hospital, y arma su plan de contactos para un trimestre.',
    preguntas: [
      '¿Qué canal usarás con cada uno y por qué?',
      '¿Qué condición de la norma debe cumplir cada canal digital?',
      '¿Cuántos contactos tendrá cada uno en el trimestre?',
    ],
    pistas: [
      'Piensa en la distancia, la preferencia del profesional y el tema.',
      'Piensa en envío individual, plataforma con clave y aviso al Invima.',
      'Piensa en el calendario único y en el motivo de cada contacto.',
    ],
    solucion: [
      'Presencial para el cercano y el de hospital si su institución lo permite; videollamada para el lejano.',
      'Envío individual o plataforma con clave y validación, con el contenido disponible para el Invima [2].',
      'Pocos contactos, cada uno con un motivo, contados en un solo calendario.',
    ],
  },
  caso: {
    titulo: 'El correo semanal',
    objetivo: [1, 4],
    contexto: 'El área de mercadeo propone enviar un correo promocional cada semana a todos los médicos de la base, además de las visitas. Varios médicos ya pidieron dejar de recibirlos.',
    pregunta: '¿Qué recomienda Caicedo?',
    opciones: [
      { texto: 'Mantener el envío, porque el correo es barato.', correcta: false, retro: 'Un canal barato también consume el tiempo del médico.' },
      { texto: 'Enviar solo con motivo y respetar a quien se retiró.', correcta: true, retro: 'Correcto: cada contacto necesita un motivo, y quien pidió salir no recibe más.' },
      { texto: 'Pasar los mismos correos a un grupo de chat.', correcta: false, retro: 'Un grupo abierto no es un canal restringido [2].' },
    ],
  },
  errores: [
    { error: 'Creer que la visita virtual siempre rinde menos.', correccion: 'En dos estudios rindió parecido a la presencial [4,5].' },
    { error: 'Usar el canal más disponible como si fuera el más creíble.', correccion: 'Los médicos confían más en las guías y en los congresos [1].' },
    { error: 'Enviar publicidad de medicamentos con fórmula a un grupo abierto.', correccion: 'Solo se usan envíos individuales, plataformas con clave o impresos para prescriptores [2].' },
    { error: 'Planear cada canal por separado.', correccion: 'Un solo calendario cuenta todos los contactos con cada profesional.' },
    { error: 'Usar datos de contacto sin autorización.', correccion: 'Se pide autorización previa e informada y se comunica la finalidad [8].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué ventaja y qué limitación tiene la visita virtual según la revisión de 2026?', respuesta: 'Ahorra viajes y costos, pero tiene barreras técnicas y menos cercanía personal.' },
    { objetivo: 1, pregunta: '¿Qué encontraron los médicos noruegos al comparar la visita virtual con la presencial?', respuesta: 'Entre el 80 y el 88 % percibió aprendizaje, sin diferencias significativas entre ambas.' },
    { objetivo: 2, pregunta: '¿Cuál fue la mayor dificultad para informarse en la encuesta de Polonia?', respuesta: 'La falta de tiempo.' },
    { objetivo: 3, pregunta: '¿Qué debe informar el titular al Invima cuando usa un medio digital para prescriptores?', respuesta: 'El enlace del sitio o plataforma y una clave de acceso.' },
    { objetivo: 4, pregunta: 'Nombra dos de las cuatro reglas para no saturar.', respuesta: 'Un solo calendario para todos los canales y un motivo para cada contacto.' },
  ],
  resumen: [
    'La visita virtual rindió parecido a la presencial y llega a zonas rurales [4,5].',
    'El canal más usado no siempre es el más creíble ni el que más influye [1,7].',
    'La publicidad de medicamentos con fórmula solo va por medios restringidos a prescriptores [2].',
    'Los datos de contacto requieren autorización y una finalidad informada [8].',
    'Un plan omnicanal cuenta contactos, no canales, y cada uno lleva un motivo.',
  ],
  referencias: [ZIELINSKA, RES1896, NAZARI, BOUNTHAVONG, SCHJOTT, MCDOUGAL, JAWAID, LEY1581, LIEB],
  keywords: ['visita médica remota', 'omnicanalidad farmacéutica', 'visita virtual', 'canales digitales para médicos', 'publicidad a prescriptores', 'Resolución 1896 de 2023'],
};
