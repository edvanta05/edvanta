/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: consensos ADA/EASD de tipo 2 (2022 y 2026) y de tipo 1
 *     (2021), consenso de crisis hiperglucémicas (Umpierrez 2024), Mehta 2021,
 *     Dasgupta 2025 y Ashfaq 2022.
 *   resumen: Frid 2016.
 *
 * El consenso de 2026 suspende la sulfonilurea al iniciar insulina; Mehta
 * propone retirarla de forma gradual. En el caso se sigue el consenso y se
 * dice que hay otra postura. El caso y sus cifras son inventados.
 *
 * Cálculos propios: 80 kg × 0,1 = 8; × 0,2 = 16; 12 ÷ 80 = 0,15; 32 ÷ 80 = 0,4.
 * De 12 a 32 en pasos de 2, dos veces por semana: 10 pasos, 5 semanas.
 * 32 menos 10 % = 28,8. 92 × 0,1 = 9,2; × 0,2 = 18,4. 300 ÷ (10 + 2) = 25 días.
 * 14 × 10 % = 1,4.
 */
import { CRISIS, T1D, MEHTA, T2D22, T2D26, FRID } from './fuentes.mjs';

export default {
  titulo: 'Caso: inicio de insulina basal en una persona con DM2 e hiperglucemia grave',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. En esta última clase de la unidad se junta todo: la dosis, la pluma, el glucómetro, las hipoglucemias y el miedo. Vas a acompañar a una sola persona desde el día en que llega con la glucosa en las nubes hasta tres meses después.' },
  objetivo: 'El objetivo de esta clase es que, ante alguien con diabetes tipo 2 y glucosa muy alta, sepas descartar una urgencia, entender la dosis con la que empieza y acompañar las primeras semanas sin que se quede a mitad de camino.',
  gancho: {
    titulo: '«Eso fue lo que le quitó la pierna a mi papá»',
    texto: 'Rosendo es panadero. Se levanta a las dos de la mañana y a las cinco ya huele a pan en toda la cuadra. Tiene cincuenta y ocho años, pesa ochenta kilos y hace dos meses pesaba ochenta y seis. Orina a cada rato y se toma jarras enteras de agua. Trae una fórmula de insulina glargina que no quiere reclamar. «A mi papá le pusieron insulina y al año le cortaron la pierna», te dice en voz baja. En la otra mano trae el examen: glucosa de 336 mg/dL y HbA1c de 11,6 %.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/presion-arterial-en-casa.webp', ancho: 1440, alto: 811,
      alt: 'Un hombre se toma la presión en la sala de su casa mientras una mujer anota los valores en un cuaderno.',
      pie: 'Las primeras semanas se viven en la casa, casi siempre con alguien que ayuda a anotar.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/ganglios-basales-en-hiperglucemia.webp', ancho: 750, alto: 865,
      alt: 'Tomografía de cráneo en un corte horizontal. Dos flechas verdes señalan zonas profundas del cerebro; la del lado derecho de la imagen se ve más blanca.',
      pie: 'La tomografía de una mujer de ochenta y cuatro años con diabetes tipo 2 y glucosa de 380. Llevaba una semana moviendo el brazo derecho sin querer. Las flechas señalan los dos lados de una zona que controla el movimiento, y uno se ve más blanco que el otro. No era un derrame: era un efecto raro de la glucosa muy alta. Se recuperó con insulina, líquidos y un medicamento para el movimiento.',
      credito: { fuente: 'Dasgupta H, Shahjada S, James J, et al. Cureus. 2025;17(10):e94931, figura 1', url: 'https://doi.org/10.7759/cureus.94931', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/tumor-en-la-cabeza-del-pancreas.webp', ancho: 750, alto: 533,
      alt: 'Tomografía de abdomen en un corte horizontal. Una flecha negra señala una zona más oscura en la cabeza del páncreas.',
      pie: 'La flecha señala un tumor en la cabeza del páncreas de un hombre de setenta y nueve años. Consultó por un mes de dolor en la boca del estómago y pérdida de peso, y ahí le encontraron la diabetes, con 383 de glucosa. Era un tipo de cáncer muy poco común. La gran mayoría de las personas con diabetes nueva no tiene esto. Se muestra para que el dolor y el peso perdido nunca pasen de largo.',
      credito: { fuente: 'Ashfaq A, Thalambedu N, Atiq MU. Cureus. 2022;14(5):e25118, figura 1', url: 'https://doi.org/10.7759/cureus.25118', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Glucosa de 336 y pérdida de peso. ¿Qué preguntas antes de hablar de la pluma?',
      respuesta: 'Si vomita, si le duele el abdomen, si respira agitado, si está somnoliento o tiene fiebre. Primero se descarta que hoy sea una urgencia.',
    },
    {
      pregunta: '¿Por qué no se empieza de una vez con 30 o 40 unidades?',
      respuesta: 'Porque nadie sabe cómo va a responder. Se empieza bajito por seguridad y se sube cada pocos días según la glucosa de la mañana.',
    },
  ],
  objetivos: [
    'Reconocer cuándo una hiperglucemia grave necesita urgencias y no una consulta.',
    'Nombrar las señales que hacen dudar del diagnóstico de diabetes tipo 2.',
    'Comprobar si una dosis inicial de insulina basal es coherente con el peso.',
    'Acompañar la titulación y las bajas durante las primeras semanas.',
    'Conversar sobre el miedo a la insulina con respeto y con información.',
  ],
  conceptos: [
    { icono: 'Flame', termino: 'Catabolismo', definicion: 'El cuerpo sin insulina suficiente empieza a gastar su grasa y su músculo. Por eso se pierde peso comiendo igual.' },
    { icono: 'AlertTriangle', termino: 'Crisis hiperglucémica', definicion: 'Una urgencia por glucosa muy alta. Puede ser cetoacidosis, estado hiperosmolar o una mezcla de las dos.' },
    { icono: 'Droplets', termino: 'Cetonas', definicion: 'Sustancias ácidas que aparecen al quemar grasa sin insulina. Se miden mejor en sangre que en orina.' },
    { icono: 'Scale', termino: 'Dosis por kilo', definicion: 'La forma de saber si una dosis de insulina es de entrada o ya es alta. Se dividen las unidades del día por el peso.' },
  ],
  mapa: {
    centro: 'Rosendo empieza insulina',
    ramas: [
      { titulo: 'Hoy', icono: 'AlertTriangle', nodos: ['¿Hay vómito, sueño o respiración agitada?', '¿Se midieron cetonas?', '¿Es de verdad tipo 2?'] },
      { titulo: 'La dosis', icono: 'Scale', nodos: ['Entre 8 y 16 unidades para 80 kilos', 'Metformina sigue, glimepirida sale'] },
      { titulo: 'La conversación', icono: 'Users', nodos: ['Oír la historia del papá', 'Primera inyección acompañada'] },
      { titulo: 'Las semanas', icono: 'CalendarClock', nodos: ['Llamada a los tres días', 'Subir con una regla escrita', 'HbA1c a los tres meses'] },
    ],
  },
  secciones: [
    {
      titulo: 'Antes de la dosis, el triage',
      parrafos: [
        'Con esa glucosa, la primera pregunta no es cuánta insulina. Es si Rosendo puede irse a su casa.',
        'Hay dos urgencias que tienes que descartar. En la cetoacidosis falta tanta insulina que la sangre se vuelve ácida. Aparece en horas o pocos días, con náuseas, vómito, dolor abdominal y una respiración honda que no descansa. En el estado hiperosmolar, la persona se va secando durante días o semanas y termina somnolienta o confundida. Es más frecuente en mayores y suele haber una infección detrás [1].',
        'La sed, la orinadera y el peso perdido están en las dos, y también en alguien que todavía no está en crisis [1]. **Lo que separa una cosa de la otra es cómo está la persona, no el número.** Por eso la miras: cómo camina, cómo respira, si te sigue la conversación.',
        'Rosendo no ha vomitado. No tiene fiebre ni dolor. Habla claro y vino caminando. En la consulta le midieron cetonas en sangre: 0,4. Salió sin acidosis. Hoy no es una urgencia, pero podría serlo la próxima semana si esa fórmula se queda sin reclamar.',
        'Se lo dices así de claro, y le das la lista: si vomita, si le duele el abdomen, si se siente muy dormido o respira agitado, urgencias. Sin esperar a que abra la farmacia.',
      ],
    },
    {
      titulo: '¿Seguro que es tipo 2?',
      parrafos: [
        'Una glucosa que se dispara en alguien que venía estable merece otra pregunta: qué cambió. A veces es una infección, un corticoide o unas tabletas que se dejaron de tomar. A veces el diagnóstico estaba equivocado.',
        'En adultos mayores de treinta años, más de cuatro de cada diez casos de diabetes tipo 1 se tratan al principio como tipo 2 [2]. Las pistas son conocidas: menos de treinta y cinco años, delgadez, pérdida de peso, cetoacidosis o una glucosa de más de 360 al comienzo [2].',
        'En una persona mayor hay otra posibilidad, rara pero seria. Un cáncer de páncreas puede aparecer como una diabetes nueva con pérdida de peso [2]. No se trata de asustar a nadie. Se trata de no dejar sin nombrar un dolor que no se quita, una piel amarilla o un peso que sigue cayendo aunque la glucosa mejore.',
        'Rosendo tiene diabetes tipo 2 desde hace nueve años, su papá también la tuvo y usa talla cuarenta de pantalón. Todo cuadra. Aun así, su médico pidió revisar el peso en un mes. Si la glucosa baja y él sigue adelgazando, hay que buscar más.',
      ],
    },
    {
      titulo: 'Doce unidades, y de dónde salen',
      parrafos: [
        'En diabetes tipo 2, lo usual hoy es probar otros medicamentos antes que la insulina. Rosendo es de los que no pueden esperar. Tiene síntomas, está perdiendo peso, su HbA1c pasa de diez y su glucosa, de 300. **Cualquiera de esas cosas bastaba para empezar por la insulina** [3].',
        'La fórmula dice doce unidades de glargina de cien. ¿Tiene sentido? Haces la cuenta de siempre: entre 0,1 y 0,2 por kilo [3,4]. Para ochenta kilos, de ocho a dieciséis. Doce está en la mitad. Coherente.',
        'Ahora las tabletas. Tomaba metformina y glimepirida. La metformina sigue. La glimepirida sale el mismo día, como propone el consenso de 2026, porque sumada a la insulina multiplica las bajas [5]. Hay guías que prefieren retirarla poco a poco [3]. En la fórmula de Rosendo dice «suspender», pero él no lo había visto. Se lo muestras y lo anotas en la caja de la casa.',
        'Alguien le recomendó unas pastillas «que botan el azúcar por la orina». Se refiere a un inhibidor de SGLT2. Son buenos medicamentos, y tal vez los use después. Hoy, con tanta falta de insulina, tienen un problema: aumentan el riesgo de cetoacidosis [5]. Esa decisión espera a la próxima consulta.',
      ],
    },
    {
      titulo: 'La pierna del papá',
      parrafos: [
        'Podrías decirle que la insulina no quita piernas y seguir con la pluma. Sería cierto y no serviría de nada. Mejor pregunta: «¿Cómo fue lo de su papá?».',
        'Rosendo cuenta que el señor llevaba años con el azúcar alta, que tenía una herida en el pie desde hacía meses, y que cuando por fin aceptó la insulina ya era tarde. Se queda callado un momento. Él mismo acaba de contar otra historia.',
        'Ahí sí le explicas. Lo que daña los vasos y los nervios son los años de glucosa alta. La insulina llegó al final, cuando el daño estaba hecho, y se llevó la culpa. **«A usted se la están dando antes, justamente para que no le pase lo mismo».** Muchas personas cargan un miedo parecido, y casi nadie lo dice si no se le pregunta.',
        'Después, la pluma. No le entregas un folleto: se pone la primera dosis ahí, contigo. Aguja de cuatro milímetros, que es la recomendada [6]. La gota de prueba, el botón hasta el fondo, contar hasta diez. Se ríe. «¿Eso era todo?».',
        'Falta la hora. Como empieza a trabajar a las dos de la mañana, «antes de dormir» son las seis de la tarde. Y su ayuno no es a las siete: es cuando se levanta. Los análogos permiten acomodar la hora a la vida de cada quien [4]. Lo escribes tal cual, porque ningún instructivo habla de panaderos.',
      ],
    },
    {
      titulo: 'Cinco semanas de cuaderno',
      parrafos: [
        'La regla que dejó el médico cabe en dos renglones. Si al levantarse está por encima de 130, dos unidades más, los lunes y los jueves. Si alguna vez está por debajo de 70, tres menos y una llamada. Es uno de los esquemas publicados [3].',
        'Lo llamas al tercer día. Está en 290 y desanimado: «Esto no sirve». Le recuerdas lo que hablaron. Doce unidades eran para empezar, no para llegar. Esa llamada de dos minutos evita más abandonos que cualquier folleto.',
        'Y va bajando. Primera semana, 262. Segunda, 214. Tercera, 176. Cuarta, 148. En la quinta amanece en 124 con treinta y dos unidades. Son 0,4 por kilo, dentro de lo esperado: la mayoría termina cerca de media unidad [3].',
        'En la sexta semana pasa lo que tenía que pasar. Un sábado, con la panadería llena, se le va el almuerzo y al levantarse el domingo marca 66. No se asusta. Toma quince gramos de azúcar, espera, mide 93 y come. Baja a veintinueve unidades, como decía la hoja, y te llama. **Supo qué hacer porque lo ensayó antes de necesitarlo.**',
      ],
    },
    {
      titulo: 'Tres meses, y la pregunta de siempre',
      parrafos: [
        'La HbA1c pasó de 11,6 a 7,4 %. Recuperó cuatro kilos y duerme de corrido. Le preguntas por el dolor, por el peso, por los pies. Todo bien. La duda del páncreas se queda tranquila.',
        '«¿Y esto es para siempre?». Es la pregunta que hacen todos, y merece una respuesta honesta: depende. Con la glucosa controlada se puede volver a pensar el tratamiento. A muchas personas con diabetes tipo 2 les conviene sumar un medicamento de la familia del GLP-1. Cuando eso se hace, la insulina suele bajar, y hay que reducirla con cuidado si la HbA1c ya está cerca de la meta [5].',
        'Lo que no debe pasar es que siga igual cinco años porque nadie volvió a mirar. Ni que suba sin parar. Si alguna vez pasa de media unidad por kilo y la HbA1c no acompaña, ya conoces la conversación.',
        'Rosendo se despide y vuelve a los cinco minutos con una bolsa de pan caliente. «Mi hermana también tiene azúcar y le tiene pánico a la aguja», dice. «¿Se la puedo mandar?».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 1, titulo: 'Glucosa muy alta en el mostrador',
      alt: 'Flujo de tres preguntas para decidir entre urgencias, consulta en el día y seguimiento.',
      preguntas: [
        { pregunta: '¿Hay vómito, dolor abdominal, respiración agitada, sueño o confusión?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ahora. No se entrega una dosis para «ver si baja».', tono: 'alto' },
          { cuando: 'No', hacer: 'Preguntar por cetonas, fiebre y peso.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Tiene cetonas altas, usa un inhibidor de SGLT2 o dejó la insulina?', respuestas: [
          { cuando: 'Sí', hacer: 'Valoración hoy mismo, aunque se sienta bien.', tono: 'alto' },
          { cuando: 'No, o no se sabe', hacer: 'Confirmar que ya la vio un médico por esta glucosa.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Ya tiene fórmula, regla para ajustar y fecha de control?', respuestas: [
          { cuando: 'Sí', hacer: 'Enseñar la técnica, entregar por escrito y llamar en tres días.', tono: 'bien' },
          { cuando: 'No', hacer: 'Conseguir lo que falta antes de que se vaya.', tono: 'alerta' },
        ] },
      ],
      fuente: 'Elaborado con Umpierrez et al., 2024, y Mehta et al., 2021.',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'La glucosa de Rosendo al levantarse',
      alt: 'Gráfico de barras con el promedio semanal: 336, 262, 214, 176, 148 y 124 mg/dL, desde el comienzo hasta la semana cinco.',
      eje: 'Glucosa al despertar, en mg/dL',
      barras: [
        { etiqueta: 'Antes de empezar', valor: 336, rotulo: '336, sin insulina', tono: 'alto' },
        { etiqueta: 'Semana 1', valor: 262, rotulo: '262, con 16 unidades', tono: 'alto' },
        { etiqueta: 'Semana 2', valor: 214, rotulo: '214, con 20 unidades', tono: 'alerta' },
        { etiqueta: 'Semana 3', valor: 176, rotulo: '176, con 24 unidades', tono: 'alerta' },
        { etiqueta: 'Semana 4', valor: 148, rotulo: '148, con 28 unidades', tono: 'alerta' },
        { etiqueta: 'Semana 5', valor: 124, rotulo: '124, con 32 unidades', tono: 'bien' },
      ],
      referencia: { valor: 130, texto: 'Meta: hasta 130 mg/dL' },
      nota: 'Cada persona baja a su ritmo. Aquí la dosis es la que tenía al terminar la semana, sumando 2 unidades dos veces por semana.',
      fuente: 'Caso inventado para esta clase.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Lo que no puede faltar en la primera entrega',
      alt: 'Tabla de verificación con lo que se entrega, lo que se enseña y cómo se comprueba.',
      columnas: ['Qué', 'Qué se explica', 'Cómo sabes que quedó claro'],
      filas: [
        ['Pluma correcta', 'Nombre, color y concentración', 'Lee la etiqueta en voz alta'],
        ['Agujas y recipiente', 'Una por aplicación, y dónde se botan', 'Cuenta cuántas necesita al mes'],
        ['Glucómetro y tiras', 'Medirse al despertar', 'Se mide delante de ti'],
        ['Regla escrita', 'Cuándo subir y cuándo bajar', 'Resuelve dos ejemplos: uno alto y uno bajo'],
        ['Plan para las bajas', '15 gramos, 15 minutos', 'Te muestra el azúcar que va a cargar'],
        ['Tabletas anteriores', 'Cuál sigue y cuál sale', 'Las separa en la mesa'],
        ['Teléfono y fecha', 'La llamada del tercer día y el control', 'Lo anota en su celular'],
      ],
      fuente: 'Elaborado con Mehta et al., 2021, y el consenso ADA/EASD de 2026.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato', titulo: 'La dosis inicial de Rosendo, comprobada', dato: '8 a 16 unidades',
      texto: 'Es el resultado de multiplicar 80 kilos por 0,1 y por 0,2. La fórmula dice 12. Si hubiera dicho 40, esta cuenta de diez segundos obligaba a llamar antes de entregar.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Glucosa de 410 mg/dL, 74 años, tres días con tos y fiebre. La hija dice que hoy «está como ida». ¿Qué haces?',
      opciones: [
        { texto: 'Pides una cita prioritaria para mañana temprano', correcta: false, retro: 'La confusión no da tiempo. Puede ser un estado hiperosmolar con una infección detrás.' },
        { texto: 'La mandas a urgencias ahora, acompañada', correcta: true, retro: 'Correcto. Edad, infección, glucosa muy alta y cambio del estado mental: es una urgencia.' },
        { texto: 'Le recomiendas mucha agua y repetir la glucosa', correcta: false, retro: 'Alguien confundido puede atragantarse, y el agua sola no corrige esta situación.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Llega una fórmula de glargina U-100, primera vez, para una mujer de 60 kilos. ¿Cuál dosis te haría llamar antes de entregar?',
      opciones: [
        { texto: '6 unidades al día', correcta: false, retro: 'Es 0,1 por kilo. Un comienzo prudente.' },
        { texto: '10 unidades al día', correcta: false, retro: 'Es la dosis de entrada más usada, y para ella son 0,17 por kilo.' },
        { texto: '36 unidades al día', correcta: true, retro: 'Eso es. Son 0,6 por kilo en alguien que nunca ha usado insulina. Puede haber un error al escribir.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 6, titulo: 'Conoce al posible compañero de la insulina',
      texto: 'Revisa la semaglutida en el vademécum: dosis, precauciones y lo que se vigila al combinarla.',
      boton: 'Consultar la ficha', ruta: '/vademecum/semaglutida',
    },
    {
      titulo: 'Cierra la unidad con un reto',
      texto: 'Un examen avanzado de diabetes para comprobar cuánto te queda de estas ocho clases.',
      boton: 'Presentar el examen', ruta: '/examenes/examen-avanzado-de-diabetes',
    },
  ],
  ejemploResuelto: {
    titulo: 'Verificar una fórmula de inicio',
    enunciado: 'Amanda pesa 92 kilos y empieza glargina U-100, 10 unidades al día. Toma metformina y gliclazida. Reclama una pluma de 3 mililitros. La fórmula no dice qué hacer con la gliclazida ni cuándo subir la dosis.',
    pasos: [
      { titulo: 'Revisa la dosis', accion: '92 × 0,1 = 9,2 y 92 × 0,2 = 18,4. Diez está dentro del rango.', porque: 'Es la dosis de entrada, no la definitiva.' },
      { titulo: 'Calcula cuánto dura la pluma', accion: '300 unidades ÷ (10 + 2 de prueba) = 25 días.', porque: 'No pasa de los 28 días que puede estar en uso. Cuando suba la dosis, durará menos.' },
      { titulo: 'Busca lo que falta', accion: 'Falta la indicación sobre la gliclazida y la regla para ajustar.', porque: 'Una sulfonilurea con insulina aumenta las hipoglucemias. Sin regla, se quedará en 10 unidades.' },
      { titulo: 'Llama', accion: '«Amanda inicia glargina 10. ¿Suspende la gliclazida? ¿Me dicta cómo sube y cuándo baja?».', porque: 'Son dos preguntas concretas que se resuelven en un minuto.' },
      { titulo: 'Escribe y ensaya', accion: 'Anotas las respuestas, ella las repite y se aplica la primera dosis contigo.', porque: 'Lo que se practica en la farmacia sale bien en la casa.' },
    ],
    conclusion: 'La dosis era correcta y, aun así, la fórmula no estaba lista para irse. Los dos vacíos que encontraste son los que más problemas causan en el primer mes.',
  },
  practica: {
    titulo: 'La llamada del día diez', objetivo: [4],
    enunciado: 'Luz Dary pesa 71 kilos y empezó basal hace diez días con 10 unidades. Va en 14. Sus últimos tres ayunos: 88, 74 y 63 mg/dL. Te cuenta que ha estado «con temblorcito» antes del almuerzo. Al preguntarle por las tabletas dice que sigue con todas, incluida la glibenclamida, porque nadie le dijo que la dejara.',
    preguntas: [
      '¿Qué es lo más urgente de lo que contó?',
      'Según los esquemas publicados, ¿en cuánto suele bajarse la basal?',
      '¿Qué le comunicas a quien formula, en una frase?',
    ],
    pistas: [
      'Mira la última cifra y después la lista de medicamentos.',
      'Hay dos maneras de calcularlo: en unidades o en porcentaje.',
      'Dato, causa probable y pregunta.',
    ],
    solucion: [
      'Que ya tuvo una glucosa por debajo de 70 y tiene síntomas de día, con glibenclamida e insulina al tiempo. El temblor antes del almuerzo hace pensar en la tableta. Eso se resuelve hoy.',
      'De 2 a 4 unidades, o un 10 %. En 14 unidades, el 10 % es apenas 1,4, así que lo usual sería quitar entre 2 y 4. Quien formula define la dosis.',
      '«Luz Dary amaneció hoy en 63 con 14 unidades y nunca dejó la glibenclamida. ¿Se la retiro? ¿Con cuántas unidades sigue esta noche?».',
      'Entre tanto, repasan los 15 gramos y los 15 minutos, y acuerdan que se mida antes de almorzar y al acostarse.',
    ],
  },
  caso: {
    titulo: 'La hermana de Rosendo', objetivo: [2, 5],
    contexto: 'Rosendo te mandó a su hermana. Mercedes tiene 66 años y le diagnosticaron diabetes hace cinco meses. Toma metformina juiciosa. Su HbA1c subió a 10,8 %, ha perdido once kilos y tiene un dolor en la boca del estómago que le llega a la espalda. No vomita, está lúcida y sus cetonas son normales. Le formularon insulina basal y tiene miedo.',
    pregunta: '¿Qué es lo más importante que puedes hacer hoy?',
    opciones: [
      { texto: 'Enseñarle la pluma, calmar el miedo y esperar el control de tres meses', correcta: false, retro: 'La insulina hace falta, pero esperar tres meses con ese dolor y ese peso perdido puede costar muy caro.' },
      { texto: 'Pedirle que no empiece la insulina hasta tener un diagnóstico claro', correcta: false, retro: 'Con pérdida de peso y HbA1c de 10,8 % la necesita. Retrasarla suma un riesgo.' },
      { texto: 'Sugerir que el dolor es de la metformina y que la tome con comida', correcta: false, retro: 'La metformina molesta el estómago, pero no explica once kilos menos ni un dolor hacia la espalda.' },
      { texto: 'Acompañar el inicio y avisar hoy por el dolor y el peso, para que la estudien', correcta: true, retro: 'Correcto. Diabetes reciente, pérdida de peso y dolor que va a la espalda obligan a mirar el páncreas. La insulina no espera, y ese estudio tampoco.' },
    ],
  },
  errores: [
    { error: 'Decidir si es urgencia solo por el número.', correccion: 'Mandan el vómito, la respiración, el estado de conciencia y las cetonas. Una cetoacidosis puede aparecer con glucosa no tan alta.' },
    { error: 'Entregar la insulina sin preguntar por la sulfonilurea.', correccion: 'Juntas aumentan las hipoglucemias. Hay que confirmar si se suspende o cómo se retira.' },
    { error: 'Responder al miedo con «eso es mentira».', correccion: 'Se pregunta de dónde viene. La historia familiar suele explicar el miedo, y también ayuda a resolverlo.' },
    { error: 'Citar al control en tres meses sin hablar antes.', correccion: 'Los primeros días son los del abandono y las dudas. Una llamada al tercer día cambia el resultado.' },
    { error: 'Dejar la dosis quieta cuando la glucosa ya está bien.', correccion: 'El tratamiento se revisa. Puede entrar otro medicamento y puede bajar la insulina.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué síntomas mandan a urgencias a una persona con glucosa muy alta?', respuesta: 'Vómito, dolor abdominal, respiración agitada, sueño o confusión. También cetonas altas.' },
    { objetivo: 2, pregunta: '¿Qué datos hacen dudar de que un adulto tenga diabetes tipo 2?', respuesta: 'Menos de 35 años, delgadez, pérdida de peso, cetoacidosis o glucosa mayor de 360 al comienzo. En mayores, dolor y pérdida de peso obligan a pensar en el páncreas.' },
    { objetivo: 3, pregunta: 'Una persona pesa 110 kilos y le formulan 14 unidades de entrada. ¿Tiene sentido?', respuesta: 'Sí. Su rango va de 11 a 22 unidades al día: 110 × 0,1 y 110 × 0,2.' },
    { objetivo: 4, pregunta: 'Amanece en 66 con 32 unidades. ¿Qué dice la regla?', respuesta: 'Tratar la baja, reducir de 2 a 4 unidades o un 10 %, avisar y buscar la causa.' },
    { objetivo: 5, pregunta: '¿Qué le explicarías a alguien que culpa a la insulina de una amputación en su familia?', respuesta: 'Que el daño lo hacen los años de glucosa alta. La insulina suele llegar cuando el daño ya está, y por eso se lleva la culpa.' },
  ],
  resumen: [
    'Primero se descarta la urgencia mirando a la persona, no solo la cifra.',
    'Pérdida de peso, juventud, delgadez o dolor abdominal obligan a revisar el diagnóstico.',
    'La dosis de entrada va de 0,1 a 0,2 unidades por kilo, y se sube con una regla escrita.',
    'La metformina suele seguir; con la sulfonilurea hay que preguntar siempre.',
    'La llamada del tercer día y el control a los tres meses hacen parte del tratamiento.',
  ],
  referencias: [CRISIS, T1D, MEHTA, T2D22, T2D26, FRID],
  keywords: ['inicio de insulina basal', 'hiperglucemia grave', 'diabetes tipo 2 caso clínico', 'dosis inicial de insulina', 'miedo a la insulina', 'cetoacidosis', 'estado hiperosmolar', 'titulación de insulina'],
};
