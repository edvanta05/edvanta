/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026.
 *   texto completo en PubMed Central: Huybrechts 2018 (ondansetrón y embarazo),
 *     Nasri 2020 y Aljehani 2022 (los dos últimos, para las imágenes).
 *   solo resumen en PubMed: guía RCOG n.º 69 de 2024, Freedman 2025, Florez
 *     2020, ESPGHAN/ESPID 2014, Apfel 1999 y Gan 2020.
 *
 * Fuera de la clase por no tener fuente abierta: dosis pediátricas de
 * ondansetrón, dosis de doxilamina con piridoxina y puntos de corte de la
 * escala PUQE. La guía RCOG tiene correcciones de 2025 y 2026 que no se leyeron.
 *
 * Un desacuerdo que la clase cuenta: la guía RCOG acepta el ondansetrón de
 * segunda línea en el primer trimestre y la ficha europea, resumida en el
 * vademécum del sitio, lo desaconseja en esa etapa.
 *
 * Cálculos propios: 4 ÷ 58 kg = 6,9 % de pérdida. 2,7 casos más por 10.000 es
 * 1 por cada 3.700 embarazos. Freedman: 23 de 452 son 5,1 % y 55 de 441 son
 * 12,5 %; la diferencia, 7,4 puntos, es 1 niño de cada 14.
 */
import { RCOG, HUYBRECHTS, NASRI, ESPGHAN, FLOREZ, FREEDMAN, ALJEHANI, APFEL, GAN } from './fuentes.mjs';

export default {
  titulo: 'Náuseas y vómitos en el embarazo, la gastroenteritis y el postoperatorio',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Hoy te toca el turno de una línea telefónica de orientación en medicamentos, un domingo por la noche. Vas a contestar llamadas de gente que vomita por razones muy distintas: un embarazo, un virus, una cirugía. No puedes ver a nadie. Solo tienes la voz, tus preguntas y lo que aprendas en los próximos minutos.' },
  objetivo: 'El objetivo de esta clase es que escojas la primera medida para cada tipo de vómito, sepas cuál medicamento va de primero y reconozcas a quién hay que mandar a urgencias.',
  gancho: {
    titulo: 'Ocho y diez de la noche, primera llamada',
    texto: 'La voz es bajita, como de quien no quiere moverse. Se llama Yulieth, tiene veintisiete años y es guía turística en Riohacha. Está en la semana diez de su primer embarazo y vomita unas ocho veces al día desde hace dos semanas. «Dicen que eso es normal», te cuenta. Pesaba cincuenta y ocho kilos y ya va en cincuenta y cuatro. En la mesa de noche tiene unas tabletas de ondansetrón que le sobraron a su hermana de la quimioterapia. «Dígame nada más si me puedo tomar una, y ya no lo molesto». ¿Le respondes solo eso?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Dos mujeres sentadas a la mesa miran una tableta; al lado hay una libreta, un pastillero y una taza.',
      pie: 'Por teléfono no se ve la cara de la persona. Se compensa con preguntas concretas: cuántas veces, desde cuándo, cuánto ha orinado.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/wernicke-en-hiperemesis-gravidica.webp', ancho: 620, alto: 691,
      alt: 'Corte de una resonancia del cerebro: a los lados del centro se ven dos zonas más claras que el resto.',
      pie: 'El cerebro de una mujer de 30 años, embarazada de diez semanas, que llevaba tiempo vomitando sin parar. Las zonas claras, a los lados del centro, son el daño por falta de tiamina: la encefalopatía de Wernicke. Tenía visión doble, confusión y problemas para caminar. Es una complicación rara, y se previene con una vitamina barata [3].',
      credito: { fuente: 'Nasri S, Aichouni N, Ettayeb M, et al. Pan Afr Med J. 2020;36:267. [Article in French] doi: 10.11604/pamj.2020.36.267.18468, figura 2', url: 'https://doi.org/10.11604/pamj.2020.36.267.18468', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/invaginacion-intestinal-en-ecografia.webp', ancho: 748, alto: 290,
      alt: 'Ecografía en tonos grises: se distinguen anillos claros y oscuros, unos dentro de otros.',
      pie: 'No todo niño que vomita tiene un virus. Este tenía cuatro años y un mes de dolor, vómito y pérdida de peso. En la ecografía se ven capas de intestino, una metida dentro de otra: una invaginación. En él la causó un hongo muy poco común y necesitó cirugía. El dolor que se repite y no cede obliga a buscar algo más [7].',
      credito: { fuente: 'Aljehani SM, Zaidan TID, AlHarbi NO, et al. BMC Pediatr. 2022;22:427, figura 1', url: 'https://doi.org/10.1186/s12887-022-03495-9', licencia: 'CC BY 4.0', cambios: 'Recorte: parte superior del panel A.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Cuál es el mayor peligro para un niño que vomita: el vómito o lo que pierde con él?',
      respuesta: 'Lo que pierde. El agua y las sales son lo que se repone primero. El antiemético solo ayuda a que esa reposición se quede adentro.',
    },
    {
      pregunta: 'Si a dos personas les hacen la misma cirugía, ¿tienen el mismo riesgo de despertar vomitando?',
      respuesta: 'No. Depende mucho de quiénes son. Con cuatro preguntas se puede calcular antes de entrar al quirófano. Lo harás en la sección 5.',
    },
  ],
  objetivos: [
    'Reconocer cuándo el vómito del embarazo deja de ser una molestia y necesita hospital.',
    'Ordenar los antieméticos del embarazo en primera y segunda línea, y explicar el riesgo del ondansetrón sin alarmar.',
    'Decir qué va primero en un niño con gastroenteritis y qué aporta el ondansetrón.',
    'Calcular el riesgo de vómito después de una cirugía con la escala de Apfel.',
  ],
  conceptos: [
    { icono: 'Flag', termino: 'Hiperemesis gravídica', definicion: 'La forma grave del vómito del embarazo: impide comer y beber, y hace perder peso y electrolitos.' },
    { icono: 'Scale', termino: 'PUQE', definicion: 'Cuestionario corto que mide qué tan intensas son las náuseas y los vómitos en el embarazo. Sirve para comparar un día con otro.' },
    { icono: 'AlertTriangle', termino: 'Encefalopatía de Wernicke', definicion: 'Daño del cerebro por falta de tiamina, la vitamina B1. Da confusión, visión doble y marcha inestable.' },
    { icono: 'Droplets', termino: 'Tolerancia oral', definicion: 'Que lo que la persona bebe se quede adentro. Es lo que se busca antes que cualquier otra cosa.' },
    { icono: 'Calculator', termino: 'Escala de Apfel', definicion: 'Cuatro preguntas que calculan la probabilidad de náusea o vómito en las 24 horas después de una anestesia.' },
  ],
  mapa: {
    centro: 'Tres vómitos, tres primeras medidas',
    ramas: [
      { titulo: 'Embarazo', icono: 'Users', nodos: ['Medir la gravedad: peso, orina, tolerancia', 'Primera línea: antihistamínicos H1, doxilamina con piridoxina', 'Segunda línea: ondansetrón, metoclopramida', 'Tiamina antes de la dextrosa'] },
      { titulo: 'Niño con gastroenteritis', icono: 'Droplets', nodos: ['Suero oral a sorbos', 'Seguir con pecho y comida', 'Ondansetrón si el vómito no deja hidratar'] },
      { titulo: 'Después de una cirugía', icono: 'ClipboardList', nodos: ['Mujer, no fumadora, mareo previo, opioides', 'Dos o más: prevenir', 'Combinar fármacos de familias distintas'] },
    ],
  },
  secciones: [
    {
      titulo: 'Antes de hablar de la tableta',
      parrafos: [
        'Yulieth pregunta por una tableta y tú necesitas saber otra cosa: cómo está ella. Le pides que te cuente cuántas veces orinó hoy. Una, y oscura. ¿Le para el agua en el estómago? Ni el agua. ¿Se marea al levantarse? Sí. Haces la cuenta del peso: cuatro kilos de cincuenta y ocho son casi el siete por ciento.',
        'Es cierto que las náuseas del embarazo son muy comunes. También es cierto que hay un punto en el que dejan de serlo, y Yulieth lo pasó. Para medirlo existen cuestionarios cortos, como el PUQE. **La guía británica de 2024 los recomienda, y advierte que las cetonas en la orina no sirven para decidir qué tan grave está alguien** [1]. Durante años fue el examen que mandaba. Una mujer puede estar muy mal con una prueba de cetonas tranquila.',
        'Por eso tu primera respuesta no nombra ningún fármaco. «Yulieth, usted no me está molestando. Lo que me cuenta ya no es una náusea normal. Esta noche necesita que la vean». Del otro lado hay un silencio y, después, un llanto corto. Nadie le había creído.',
      ],
    },
    {
      titulo: 'Qué va primero en el embarazo',
      parrafos: [
        'Mientras la hermana de Yulieth busca las llaves del carro, resuelves la pregunta que te hizo. Se merece una respuesta completa.',
        'En el embarazo se empieza por los fármacos con más años de uso y más datos. **La primera línea son los antihistamínicos H1, las fenotiazinas y la combinación de doxilamina con piridoxina** [1]. Con los dos primeros hay que contar con el sueño, sobre todo si la persona maneja o cuida a otros niños.',
        'El ondansetrón queda de segundo. La guía dice que es eficaz y que no hay que tenerle miedo si lo primero falló [1]. Lo que se discute es el labio y el paladar hendidos. Un estudio con más de un millón ochocientos mil embarazos encontró catorce casos por cada diez mil entre quienes lo tomaron en el primer trimestre. Entre las demás fueron once. No hubo diferencia en los defectos del corazón [2].',
        'Al ajustar los datos quedan casi tres bebés más por cada diez mil: **uno por cada tres mil setecientos embarazos expuestos**. Es muy poco, y no es cero. Se conversa con la persona, no se decide por ella. Vas a encontrar textos que no coinciden: la ficha técnica europea, la que resume nuestro vademécum, lo desaconseja en el primer trimestre. La guía británica lo acepta como segunda opción. Si se usa, que sea con fórmula, a sabiendas y no de la mesa de noche de la hermana.',
        'La metoclopramida también es de segunda línea, por los movimientos que ya conoces. Cuando se pone en la vena, va lenta, durante tres minutos por lo menos [1].',
      ],
    },
    {
      titulo: 'La vitamina que va antes que el azúcar',
      parrafos: [
        'Hay algo que quieres decirle a Yulieth para que ella lo repita en urgencias. Quien pasa semanas sin comer se queda sin **tiamina**, la vitamina B1. El cuerpo guarda poca, y la gasta cada vez que quema azúcar.',
        'Ahora imagina lo que ocurre si a esa persona, con el tanque vacío, le ponen un suero con dextrosa. Le llega azúcar de golpe y consume la última tiamina que tenía. El cerebro se queda sin ella, y puede aparecer una encefalopatía de Wernicke. Un suero bien intencionado termina en confusión y visión doble.',
        'La guía lo resuelve con una orden sencilla. **A toda mujer hospitalizada por vómito se le da tiamina, y sobre todo antes de la dextrosa o de la nutrición por la vena** [1]. Por boca son cien miligramos tres veces al día, si la tolera. El líquido que se prefiere es la solución salina con potasio, guiada por exámenes diarios [1].',
        'Si trabajas en un hospital, este es un punto donde tu revisión de la orden cambia una vida. Una línea que dice «dextrosa», un vómito de semanas y ninguna tiamina escrita: eso se llama de inmediato.',
      ],
    },
    {
      titulo: 'Nueve y media: un papá en una bomba de gasolina',
      parrafos: [
        'La segunda llamada trae ruido de carretera. Edinson viaja con Thiago, su hijo de tres años, que vomitó seis veces desde el mediodía y hace deposiciones líquidas. El niño está despierto, llora con lágrimas y orinó hace una hora. Lo han invitado a ponerle una inyección «para cortarle el vómito» en una droguería del pueblo.',
        'Le pides que no se la ponga. Lo primero es **suero oral de baja osmolaridad, lo más pronto posible**, y seguir con la comida de siempre. Si fuera un bebé de pecho, el pecho no se suspende [4]. Le explicas la técnica, que es donde casi todos fallan: una cucharadita cada par de minutos, con paciencia y con reloj. Un vaso entero vuelve a salir. Una cucharadita se queda.',
        '¿Y el antiemético? De todos los que se han estudiado en niños con gastroenteritis, el único que se considera eficaz y seguro es el ondansetrón, según una revisión del grupo de Medellín [5]. No lo es la metoclopramida, y tampoco la domperidona. La guía europea advierte que el ondansetrón puede afectar el ritmo del corazón, así que pide indicación médica [4].',
        'En 2025 se publicó la prueba más clara. A mil treinta niños que salían de urgencias les dieron ondansetrón o un placebo para la casa, por si volvían a vomitar. Pasaron mal los días siguientes **cinco de cada cien con el ondansetrón y más de doce de cada cien sin él** [6]. Lo que no cambió fue la necesidad de suero en la vena. Ayuda, y no reemplaza la cucharadita.',
        'Antes de colgar le das a Edinson su lista de alarma. Que lo lleve de una vez si el vómito es verde, si hay sangre, si el dolor no lo deja o si no orina en seis horas. También si está tan dormido que no quiere ni el suero.',
      ],
    },
    {
      titulo: 'Diez y cuarto: la enfermera de cirugía',
      parrafos: [
        'La tercera voz es rápida y profesional. Una enfermera de una clínica de Santa Marta quiere saber si vale la pena pedir algo preventivo para la paciente de mañana. Es una vesícula.',
        'Aquí hay una herramienta que se aprende una vez y sirve siempre. Christian Apfel y su grupo encontraron que bastan **cuatro preguntas**: si es mujer, si no fuma, si antes vomitó con una anestesia o se marea en los viajes, y si va a recibir opioides después [8]. Cada sí vale un punto.',
        'Sin ningún punto, vomita una de cada diez personas. Con cuatro, casi ocho de cada diez [8]. Fíjate en la segunda pregunta, que siempre sorprende: fumar aparece como protector. No es un consejo. Es un dato que se usa y no se recomienda.',
        'Desde dos puntos se piensa en prevenir [8]. El consenso internacional propone combinar fármacos que actúen en receptores distintos, en lugar de subir la dosis de uno solo [9]. La misma lógica sirve si el primero falla en la sala de recuperación: el rescate se busca en otra familia. Si la puerta de la serotonina ya está cerrada, cerrarla otra vez no ayuda.',
      ],
    },
    {
      titulo: 'Una y veinte de la mañana',
      parrafos: [
        'El teléfono suena cuando ya estabas guardando los audífonos. Es la hermana de Yulieth, desde el hospital. Llegaron a las nueve. Tenía el potasio bajo.',
        '«Le iban a poner un suero con dextrosa», cuenta, «y yo les dije lo que usted me hizo apuntar: que primero la vitamina, que llevaba dos semanas sin comer». El médico la miró, revisó la orden y pidió la tiamina. Después empezaron la solución salina con potasio y un antihistamínico. El ondansetrón lo dejaron anotado como segunda opción, y le explicaron el dato del paladar con números [2]. Yulieth dijo que prefería esperar a ver si lo primero le funcionaba. Está dormida.',
        '¿Le respondiste lo que preguntó? Al final, sí. **Pero la pregunta sobre la tableta era la menos importante de la llamada.** Quien llama por un vómito casi nunca sabe qué dato te está dando. Tu trabajo es oírlo: ocho veces, dos semanas, cuatro kilos.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Antieméticos en el embarazo, en orden',
      alt: 'Tabla con la primera y la segunda línea de antieméticos del embarazo y lo que se advierte de cada uno.',
      columnas: ['Lugar', 'Fármacos', 'Qué explicar'],
      filas: [
        ['Primera línea', 'Antihistamínicos H1', 'Dan sueño: cuidado al manejar'],
        ['Primera línea', 'Doxilamina con piridoxina', 'Es de las primeras que se formulan; también puede dar sueño'],
        ['Primera línea', 'Fenotiazinas', 'Sueño y, rara vez, movimientos anormales'],
        ['Segunda línea', 'Ondansetrón', 'Riesgo muy pequeño de labio o paladar hendido en el primer trimestre'],
        ['Segunda línea', 'Metoclopramida', 'Movimientos anormales; en la vena, lento'],
      ],
      nota: 'Es el orden de la guía británica. La disponibilidad y las indicaciones aprobadas cambian de un país a otro.',
      fuente: 'Guía RCOG n.º 69, 2024.',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'Un niño vomita: ¿casa o urgencias?',
      alt: 'Flujo de tres preguntas: señales de alarma, tolerancia a cucharaditas de suero y edad.',
      preguntas: [
        { pregunta: '¿Vómito verde o con sangre, dolor fuerte, mucho sueño o más de seis horas sin orinar?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ahora.', tono: 'alto' },
          { cuando: 'No', hacer: 'Empezar suero oral.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Retiene una cucharadita de suero cada dos o tres minutos durante una hora?', respuestas: [
          { cuando: 'No', hacer: 'Consulta el mismo día: puede necesitar ondansetrón o suero por sonda o vena.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Seguir y aumentar poco a poco.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Tiene menos de seis meses?', respuestas: [
          { cuando: 'Sí', hacer: 'Que lo vean hoy, aunque retenga.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Casa, comida habitual y las señales de alarma por escrito.', tono: 'bien' },
        ] },
      ],
      nota: 'Es una guía de orientación para el mostrador o el teléfono. No reemplaza la valoración.',
      fuente: 'Elaborado con ESPGHAN/ESPID, 2014, y Freedman et al., 2025.',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Riesgo de náusea o vómito según los puntos de Apfel',
      alt: 'Gráfico de barras: 10 % con cero puntos, 21 % con uno, 39 % con dos, 61 % con tres y 79 % con cuatro.',
      eje: 'Personas con náusea o vómito en 24 horas, %',
      barras: [
        { etiqueta: '0 puntos', valor: 10, rotulo: '10 %', tono: 'bien' },
        { etiqueta: '1 punto', valor: 21, rotulo: '21 %', tono: 'bien' },
        { etiqueta: '2 puntos', valor: 39, rotulo: '39 %', tono: 'alerta' },
        { etiqueta: '3 puntos', valor: 61, rotulo: '61 %', tono: 'alto' },
        { etiqueta: '4 puntos', valor: 79, rotulo: '79 %', tono: 'alto' },
      ],
      nota: 'Se midió en adultos con anestesia inhalada y sin prevención. En niños se usan otras escalas.',
      fuente: 'Apfel et al., 1999.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'Tiamina primero, dextrosa después',
      texto: 'Semanas de vómito y un suero con dextrosa sin tiamina es una orden que se detiene y se consulta. Vale para el embarazo y para cualquiera que lleve mucho tiempo sin comer.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una mujer de siete semanas vomita dos veces al día, come y no ha perdido peso. Su médica quiere darle algo. ¿Por dónde se empieza?',
      opciones: [
        { texto: 'Por doxilamina con piridoxina', correcta: true, retro: 'Eso es. Está en la primera línea y tiene años de uso en el embarazo.' },
        { texto: 'Por ondansetrón, que es más potente', correcta: false, retro: 'Es eficaz, pero va de segundo por el pequeño riesgo en el primer trimestre. Aún no ha probado nada.' },
        { texto: 'Por nada: en el embarazo no se da nada', correcta: false, retro: 'Aguantar no protege al bebé. Hay opciones con buenos datos y ella tiene derecho a usarlas.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un hombre de 50 años, fumador, se marea en los viajes. No recibirá opioides después de la cirugía. ¿Cuántos puntos suma?',
      opciones: [
        { texto: 'Tres: fuma, se marea y es una cirugía', correcta: false, retro: 'Fumar no suma: el punto es para quien no fuma. Y la cirugía es el punto de partida, no una pregunta.' },
        { texto: 'Ninguno, porque es hombre y fuma', correcta: false, retro: 'Esos dos no suman, es verdad. Pero el mareo en los viajes sí.' },
        { texto: 'Uno: el mareo en los viajes', correcta: true, retro: 'Correcto. Su riesgo ronda el 21 %, y está por debajo del punto en que se recomienda pensar en prevenir.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 2, titulo: 'Lee la ficha antes de responder',
      texto: 'Uso en el embarazo, efecto sobre el QT y dosis del ondansetrón, para que tu respuesta por teléfono tenga respaldo.',
      boton: 'Consultar ondansetrón', ruta: '/vademecum/ondansetron',
    },
    {
      titulo: 'Sigue con náuseas más difíciles',
      texto: 'La quimioterapia tiene sus propias reglas. Mide cuánto sabes de soporte en oncología con preguntas de nivel avanzado.',
      boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-oncologia-de-soporte',
    },
  ],
  ejemploResuelto: {
    titulo: 'Puntuar a la paciente de la vesícula',
    enunciado: 'La enfermera de Santa Marta te da los datos: Lucero, 41 años, nunca ha fumado. En su cesárea vomitó toda la tarde. Mañana le sacan la vesícula con anestesia inhalada y en la orden hay morfina para el dolor.',
    pasos: [
      { titulo: 'Pregunta uno: ¿mujer?', accion: 'Sí: 1 punto.', porque: 'Es uno de los cuatro factores de la escala.' },
      { titulo: 'Pregunta dos: ¿no fuma?', accion: 'No fuma: 2 puntos.', porque: 'El punto se le da a quien no fuma. Se presta para equivocarse.' },
      { titulo: 'Pregunta tres: ¿antecedentes?', accion: 'Vomitó después de la cesárea: 3 puntos.', porque: 'Cuenta haber vomitado con otra anestesia o marearse en los viajes. Las dos cosas juntas también valen un solo punto.' },
      { titulo: 'Pregunta cuatro: ¿opioides?', accion: 'Hay morfina en la orden: 4 puntos.', porque: 'De los cuatro, es el único que se puede cambiar antes de mañana.' },
      { titulo: 'Traduce el número', accion: '4 puntos son 79 %: casi 8 de cada 10. Propones prevención con dos fármacos de familias distintas y preguntas si el dolor se puede manejar con menos morfina.', porque: 'Desde dos puntos ya se considera prevenir. Con cuatro, uno solo se queda corto.' },
    ],
    conclusion: 'Cuatro preguntas convirtieron un «¿valdrá la pena?» en un número. Y una de ellas, la morfina, mostró algo que se puede mejorar.',
  },
  practica: {
    titulo: 'Contesta tú la llamada de las once', objetivo: [1, 3],
    enunciado: 'Llama una abuela de Maicao. Cuida a Emiliano, de 14 meses, que tiene vómito y diarrea desde anoche. Le ha dado gaseosa con sal porque «el suero lo vomita». Le ofrece medio tetero cada vez y él lo devuelve completo. El niño está decaído, pero reacciona y llora. Mojó un pañal al amanecer y son las once de la noche.',
    preguntas: [
      '¿Qué dato te preocupa más y qué haces con él?',
      '¿Qué está mal en la forma de darle el suero?',
      '¿Qué respondes sobre la gaseosa y sobre un antiemético que tiene en la casa?',
    ],
    pistas: [
      'Cuenta las horas desde el último pañal mojado.',
      'Medio tetero de una vez es mucho para un estómago irritado.',
      'La gaseosa tiene demasiada azúcar y casi nada de sales.',
    ],
    solucion: [
      'El último pañal fue al amanecer: van más de doce horas sin orinar, y está decaído. Es una señal de deshidratación. Tiene que ir a urgencias ahora.',
      'La cantidad. Mientras llegan, que le dé una cucharadita cada dos o tres minutos. Así cabe más de lo que parece.',
      'La gaseosa no repone las sales y su exceso de azúcar puede aumentar la diarrea. El suero oral es el que está hecho para eso.',
      'El antiemético no se lo da. Si hace falta, en urgencias decidirán el ondansetrón y la dosis según el peso.',
    ],
  },
  caso: {
    titulo: 'Lo que cambió después del suero', objetivo: [1, 2],
    contexto: 'Maryoris tiene 31 años y doce semanas de embarazo. Lleva tres semanas vomitando y comiendo casi nada. Ayer le pusieron en un puesto de salud dos bolsas de dextrosa y la mandaron para la casa. Hoy su esposo te llama: ve doble, camina como si estuviera borracha y confundió el nombre de su mamá.',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que descanse: el suero suele dejar mareo un par de días', correcta: false, retro: 'Un mareo no hace ver doble ni confunde los nombres. Esperar puede dejar un daño que no se recupera.' },
      { texto: 'Que vaya ya a urgencias y diga que no le han dado tiamina', correcta: true, retro: 'Correcto. Semanas sin comer, dextrosa sin tiamina y luego visión doble, marcha inestable y confusión: hay que pensar en Wernicke y tratarla de inmediato.' },
      { texto: 'Que compre vitamina B1 en tabletas y la tome desde hoy', correcta: false, retro: 'La vitamina es la correcta y la vía no. Con síntomas del cerebro se pone en la vena, en un hospital.' },
      { texto: 'Que pida otra bolsa de dextrosa, porque sigue débil', correcta: false, retro: 'Más azúcar sin tiamina gasta la poca que le queda. Es justo lo que hay que evitar.' },
    ],
  },
  errores: [
    { error: 'Decirle «eso es normal» a una embarazada sin preguntar por el peso ni la orina.', correccion: 'Las náuseas son comunes. Perder peso, no retener agua y casi no orinar no lo son: se remite.' },
    { error: 'Usar las cetonas de la orina para medir la gravedad.', correccion: 'No indican deshidratación. Se usa un cuestionario como el PUQE, el peso y los electrolitos.' },
    { error: 'Ofrecerle a un niño que vomita un vaso entero de suero.', correccion: 'Una cucharadita cada dos o tres minutos. Lento entra más.' },
    { error: 'Repetir ondansetrón en recuperación cuando ya se puso para prevenir.', correccion: 'Si falló, se cambia de familia. El receptor de serotonina ya está bloqueado.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué tres datos del relato de Yulieth obligaban a mandarla al hospital?', respuesta: 'No retenía ni el agua, orinaba una vez al día y había perdido casi el siete por ciento de su peso.' },
    { objetivo: 1, pregunta: '¿Por qué la tiamina va antes que la dextrosa?', respuesta: 'Porque quemar azúcar gasta tiamina. En alguien que lleva semanas sin comer, la dextrosa puede agotar la que queda y causar una encefalopatía de Wernicke.' },
    { objetivo: 2, pregunta: '¿Cómo le explicas a una embarazada el riesgo del ondansetrón en el primer trimestre?', respuesta: 'Con números: cerca de un caso más de labio o paladar hendido por cada 3.700 embarazos expuestos, y ningún aumento de defectos del corazón. Es muy poco, y se decide con ella.' },
    { objetivo: 3, pregunta: '¿Qué logra el ondansetrón en un niño con gastroenteritis y qué no?', respuesta: 'Reduce los episodios de vómito y que el cuadro se complique en los días siguientes. No reemplaza el suero oral ni redujo la necesidad de suero en la vena.' },
    { objetivo: 4, pregunta: '¿Cuáles son los cuatro factores de Apfel?', respuesta: 'Ser mujer, no fumar, tener antecedente de mareo por movimiento o de vómito con anestesia, y recibir opioides después de la cirugía.' },
  ],
  resumen: [
    'En el embarazo se mide la gravedad con el peso, la orina y la tolerancia, no con las cetonas.',
    'Primero antihistamínicos H1, fenotiazinas o doxilamina con piridoxina; de segundo, ondansetrón o metoclopramida.',
    'Semanas de vómito: tiamina antes de la dextrosa.',
    'En el niño con gastroenteritis va primero el suero oral, a cucharaditas; el ondansetrón ayuda a que se quede.',
    'La escala de Apfel tiene cuatro preguntas; con dos o más puntos se piensa en prevenir, y se combinan familias distintas.',
  ],
  referencias: [RCOG, HUYBRECHTS, NASRI, ESPGHAN, FLOREZ, FREEDMAN, ALJEHANI, APFEL, GAN],
  keywords: ['náuseas y vómitos en el embarazo', 'hiperemesis gravídica', 'ondansetrón en el embarazo', 'tiamina', 'gastroenteritis en niños', 'escala de Apfel', 'vómito postoperatorio', 'doxilamina y piridoxina'],
};
