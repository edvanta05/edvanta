/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed Central:
 *   texto completo: consenso ADA/EASD de tipo 1 (2021), consenso sobre sistemas
 *     automatizados (Phillip 2023), guía ISPAD 2024 de administración de
 *     insulina, Hirsch 2020, Xie 2026, Jacquemier 2023 y Teo 2022.
 *
 * Los Standards of Care de la ADA no se pudieron abrir. No se citan marcas,
 * registro ni cobertura de bombas en Colombia porque no se verificaron.
 * La relación insulina-carbohidrato y el factor de corrección de los ejemplos
 * son inventados para practicar: los define el equipo de cada persona.
 *
 * Cálculos propios: 62 ÷ 10 = 6,2; (188 − 108) ÷ 40 = 2; total 8,2.
 * 36 ÷ 12 = 3; (241 − 121) ÷ 60 = 2; total 5.
 */
import { T1D, HIRSCH, AID, JACQUEMIER, ISPADBOMBA, LHEVID } from './fuentes.mjs';

export default {
  titulo: 'Diabetes tipo 1: esquema basal-bolo, conteo de carbohidratos, bombas y sistemas automatizados',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Quien vive con diabetes tipo 1 toma decisiones que el resto del mundo deja en manos del páncreas: cuánta insulina para este almuerzo, cuánta para este susto, cuánta para dormir. Esta clase te sienta un día a su lado, con pluma, con bomba y con sensor.' },
  objetivo: 'El objetivo de esta clase es que entiendas cómo se reparte la insulina en la diabetes tipo 1, que puedas revisar el cálculo de una dosis de comida y que reconozcas a tiempo una bomba que dejó de entregar insulina.',
  gancho: {
    titulo: '«Con la bomba ya no voy a tener que pensar»',
    texto: 'Valeria enseña en primero de primaria. Tiene veintisiete años y diabetes tipo 1 desde los once. Lleva media vida haciendo cuentas antes de cada plato y hoy llega feliz: en dos semanas le ponen una bomba con sistema automatizado. «Por fin voy a dejar de pensar en esto», te dice. Un mes después la vuelves a ver, un martes a las siete de la mañana. Tiene náuseas, mucha sed y una glucosa de 312 mg/dL. La bomba, en la pantalla, dice que todo está bien.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/estudio-en-linea.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer joven con uniforme azul estudia y toma notas en un escritorio con libros de colores y una tableta.',
      pie: 'Aprender a dosificar la propia insulina toma meses de estudio y práctica.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/insulina-segun-profundidad-de-la-canula.webp', ancho: 628, alto: 207,
      alt: 'Tres cortes de piel en tomografía con una cánula clavada: en a el líquido verde llega a la grasa, en b queda en la capa superficial y en c se derrama por fuera.',
      pie: 'Tres cánulas de bomba clavadas en piel humana donada, vistas por dentro. En verde, la insulina. En la a llegó a la grasa, que es donde debe quedar. En la b se quedó en la dermis. En la c no atravesó la piel y se derramó. En las tres, la bomba siguió andando. Es un ensayo fuera del cuerpo: allí las fallas fueron más frecuentes que en la vida real.',
      credito: { fuente: 'Jacquemier P, Retory Y, Virbel-Fleischman C, et al. Sci Rep. 2023;13:20052, figura 2', url: 'https://doi.org/10.1038/s41598-023-46993-1', licencia: 'CC BY 4.0', cambios: 'Recorte: fila de cortes en dos dimensiones.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/reaccion-en-el-sitio-de-la-bomba.webp', ancho: 750, alto: 280,
      alt: 'Dos fotografías del abdomen de la misma persona: C, una roncha redonda y roja donde estuvo la cánula; D, muchas marcas oscuras repartidas.',
      pie: 'El abdomen de una mujer con diabetes que usaba bomba con insulina aspart. En la foto C, la reacción en el sitio de la cánula. En la D, las marcas que quedaron después de cuatro años con insulina. Las pruebas de alergia a los materiales salieron negativas: en ella, el problema era la propia insulina, algo poco frecuente. Una piel así se revisa; no es normal ni hay que aguantarla.',
      credito: { fuente: 'Teo CB, Tan PY, Lee SX, et al. Front Endocrinol (Lausanne). 2022;13:844040, figura 2', url: 'https://doi.org/10.3389/fendo.2022.844040', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles C y D.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Una persona con diabetes tipo 1 corrige una glucosa de 250 y a la hora sigue en 230. ¿Debe ponerse otra corrección igual?',
      respuesta: 'Todavía no. La insulina rápida actúa varias horas y la primera dosis sigue trabajando. Otra igual se suma y puede terminar en hipoglucemia. Lo verás en la sección 3.',
    },
    {
      pregunta: '¿Qué insulina lleva una bomba: rápida, lenta o las dos?',
      respuesta: 'Solo rápida. La entrega gota a gota y eso hace de basal. Por esa razón, si la bomba se detiene, no hay una reserva de insulina lenta que proteja.',
    },
  ],
  objetivos: [
    'Repartir la insulina de un esquema basal-bolo y explicar para qué sirve cada parte.',
    'Revisar una dosis de comida con la relación insulina-carbohidrato y el factor de corrección.',
    'Explicar qué hace sola una bomba automatizada y qué sigue haciendo la persona.',
    'Reconocer una falla de la bomba y el plan para no quedarse sin insulina.',
  ],
  conceptos: [
    { icono: 'Split', termino: 'Esquema basal-bolo', definicion: 'Una insulina larga que cubre todo el día y una rápida en cada comida. Suma cuatro inyecciones diarias o más.' },
    { icono: 'Wheat', termino: 'Relación insulina-carbohidrato', definicion: 'Cuántos gramos de carbohidrato cubre una unidad de insulina rápida. Si es 1 a 10, una unidad cubre diez gramos.' },
    { icono: 'Target', termino: 'Factor de corrección', definicion: 'Cuántos mg/dL baja una unidad de insulina rápida en esa persona. También se le dice factor de sensibilidad.' },
    { icono: 'Layers', termino: 'Insulina activa', definicion: 'La parte de la dosis anterior que todavía está trabajando. Si no se cuenta, las correcciones se apilan.' },
    { icono: 'RefreshCw', termino: 'Sistema híbrido de asa cerrada', definicion: 'Bomba, sensor y un programa que ajusta la insulina solo. Es híbrido porque la persona todavía anuncia las comidas.' },
  ],
  mapa: {
    centro: 'Un día con diabetes tipo 1',
    ramas: [
      { titulo: 'Repartir', icono: 'Split', nodos: ['Cerca de la mitad de la insulina es basal', 'El resto cubre comidas y correcciones'] },
      { titulo: 'Calcular', icono: 'Calculator', nodos: ['Gramos de carbohidrato divididos por la relación', 'Exceso de glucosa dividido por el factor', 'Restar la insulina que sigue activa'] },
      { titulo: 'Automatizar', icono: 'RefreshCw', nodos: ['El sistema ajusta la basal cada pocos minutos', 'La persona anuncia lo que va a comer'] },
      { titulo: 'Tener un plan B', icono: 'ShieldCheck', nodos: ['Pluma, glucómetro y tiras de cetonas a la mano', 'Glucosa alta que no baja: cambiar el equipo'] },
    ],
  },
  secciones: [
    {
      titulo: 'Por qué vale la pena tanto esfuerzo',
      parrafos: [
        'Cuatro inyecciones diarias, pinchazos, cuentas en una servilleta. Es justo preguntarse si sirve de algo. La respuesta llegó con un estudio que siguió durante unos seis años y medio a personas con diabetes tipo 1. Un grupo recibió el tratamiento usual de entonces. El otro, uno intensivo, con metas parecidas a las de alguien sin diabetes.',
        'La HbA1c quedó cerca de siete por ciento en el grupo intensivo y de nueve en el otro. Con esa diferencia, el riesgo de que apareciera daño en la retina bajó un 75 %. El daño de los nervios bajó un 60 % y el del riñón, un 39 % [1]. Los beneficios siguieron años después de terminar el estudio.',
        'También hubo un costo, y hay que decirlo: las hipoglucemias graves se multiplicaron por dos o por tres [1]. Todo lo que ha venido después, los análogos, los sensores, las bombas, intenta lo mismo. **Conservar el beneficio y quitarle el susto.**',
        'Por eso la meta es doble: una HbA1c menor de siete para la mayoría y pocas hipoglucemias. A quien tiene una expectativa de vida limitada se le propone una más holgada, menor de ocho [1].',
      ],
    },
    {
      titulo: 'La mitad para vivir, la mitad para comer',
      parrafos: [
        'En el esquema basal-bolo, la insulina larga suele ser cerca de la mitad de la dosis total del día. La otra mitad se reparte en las comidas y las correcciones [1]. Es un punto de partida, no una ley: cada quien termina con sus propios números.',
        'Mira a Valeria. Usa 40 unidades diarias. Veinte son de degludec, por la noche. Las otras veinte son de aspart, y cambian según lo que haya en el plato. Si un día no almuerza, se salta la aspart de ese almuerzo. **La degludec no se la salta nunca.**',
        'Ese detalle resuelve muchas dudas en la farmacia. Cuando alguien dice «hoy no comí, entonces no me puse insulina», pregunta cuál. Dejar la de comida tiene sentido. Dejar la basal, en diabetes tipo 1, es el comienzo de una cetoacidosis.',
        'La rápida se aplica unos quince minutos antes de comer. Si es regular, por lo menos treinta [1]. Con un niño de apetito impredecible o alguien con náuseas, el equipo tratante puede indicar otra cosa, y vale la pena preguntarlo.',
      ],
    },
    {
      titulo: 'Las cuentas de un almuerzo',
      parrafos: [
        'Contar carbohidratos es estimar cuántos gramos de harinas, frutas, leche y dulces trae el plato. Son los que más suben la glucosa. Se aprende con etiquetas, con una balanza de cocina y con mucha práctica. Hacerlo acompañado de un nutricionista se ha asociado con reducciones de la HbA1c de entre uno y casi dos puntos [1].',
        'Con ese número se hacen dos divisiones. La primera cubre la comida: gramos divididos por la relación insulina-carbohidrato. La segunda corrige: lo que le sobra a la glucosa, dividido por el factor de corrección. Después se suman.',
        'Hoy Valeria tiene 188 mg/dL y su meta es 108. Va a comer 62 gramos. Su relación es una unidad por cada diez gramos, así que la comida pide 6,2 unidades. Su factor es cuarenta: le sobran ochenta puntos, o sea dos unidades. Total, 8,2. Su pluma marca unidades completas y se aplica ocho.',
        'Ahora la trampa. A la hora y media se mide, ve 195 y siente el impulso de ponerse dos más. Pero la aspart dura de tres a cinco horas [2]. **Esa glucosa todavía viene bajando.** Si apila otra dosis, a las cuatro de la tarde estará temblando frente a treinta niños. Esperar también es una decisión.',
        'Y no todo es harina. Una comida con mucha grasa y proteína, como una bandeja paisa, puede subir la glucosa varias horas después [1]. No es que la cuenta estuviera mal. Es que el plato llega tarde.',
      ],
    },
    {
      titulo: 'Una bomba no es un páncreas',
      parrafos: [
        'La bomba es un aparato pequeño que entrega insulina rápida por una cánula, un tubito flexible que queda debajo de la piel. Suelta gotas todo el día y, cuando la persona va a comer, un bolo. De la insulina diaria, entre el cuarenta y el sesenta por ciento sale como basal [1].',
        'Los sistemas automatizados le agregan un sensor de glucosa y un programa. Cada cinco o diez minutos el programa mira el dato y decide si entrega un poco más, un poco menos o nada [3]. Es como manejar con control de crucero: el carro mantiene la velocidad, pero tú sigues mirando la carretera.',
        'Funcionan. Son la forma más efectiva de mantener la glucosa en el rango en la diabetes tipo 1 [1]. El consenso internacional propone considerarlos para todas las personas con este diagnóstico, y aumentan el tiempo en rango sin sumar hipoglucemias [3]. En la vida real pesan otras cosas: el costo, el acceso y las ganas de llevar un aparato pegado al cuerpo.',
        'Lo que no hacen es adivinar el almuerzo. Valeria tiene que anunciar los carbohidratos de diez a veinte minutos antes de comer [3]. Si lo olvida, el sistema corre detrás de la glucosa. Si recuerda tarde, entre media hora y una hora después de empezar, se suele poner la mitad del bolo. Pasada una hora, solo lo que el sistema proponga para corregir [3].',
      ],
    },
    {
      titulo: 'Cuando deja de llegar insulina',
      parrafos: [
        'Con plumas, si a Valeria se le olvidaba una aspart, la degludec la protegía. Con la bomba esa red desaparece. Solo hay insulina rápida, y si se interrumpe, la persona queda sin nada en pocas horas. Las cetonas suben pronto [1].',
        'La cánula se puede doblar, salir o tapar. Y la bomba no siempre se entera. En un estudio hecho con piel humana en el laboratorio, una cánula estuvo tapada durante la primera hora y no sonó ninguna alarma [4]. No es un accidente raro: entre 40 y 68 de cada cien usuarios han tenido algún problema con la bomba, el equipo o las alarmas [5].',
        'Hay dos señales que todo usuario debería tener pegadas en la nevera. Una glucosa que se queda por encima de 250 mg/dL. Y una corrección que, pasada una hora, no la baja ni cincuenta puntos [3]. Cualquiera de las dos hace sospechar del equipo, no de la comida.',
        '¿Qué se hace? Medir en el dedo, porque el sensor puede ir atrasado. Medir cetonas. **Ponerse la corrección con pluma o jeringa, no con la bomba.** Y después cambiar todo el equipo de infusión [3]. En ese orden, porque la insulina es lo urgente.',
        'La piel también cuenta. Una roncha, un bulto o un hueco en la grasa donde va la cánula cambia la forma en que entra la insulina. El sitio se rota en cada cambio [5], y el equipo se reemplaza cada dos o tres días, según el fabricante [6].',
      ],
    },
    {
      titulo: 'Un martes a las siete de la mañana',
      parrafos: [
        'Valeria está frente a ti. Náuseas, sed, 312 mg/dL. Te cuenta que anoche corrigió dos veces con la bomba y la glucosa no cedió. Pensó que era la pizza.',
        'Ya sabes lo que falta por preguntar. ¿Se midió cetonas? No. ¿Cuándo cambió el equipo? Hace cuatro días. ¿Tiene pluma? En la casa, vencida. Revisas con ella el abdomen: el adhesivo está húmedo y huele a insulina. No ha estado recibiendo nada desde hace horas.',
        'Con náuseas y una glucosa así, ella no se queda en el mostrador haciendo cuentas. Puede estar entrando en cetoacidosis y debe ir a urgencias ahora. Llamas a su hermano, le escribes en un papel la hora, la glucosa y «bomba sin entregar insulina desde anoche», y sale para allá.',
        'Regresa el viernes, tranquila y un poco avergonzada. Preparan una bolsa: pluma rápida y pluma basal vigentes, agujas, glucómetro, tiras de cetonas, un equipo de repuesto y sus dosis escritas. El consenso pide exactamente eso, un plan de inyecciones para el día en que la bomba falle [3]. «Entonces sí hay que pensar», te dice. Sí. Pero mucho menos que antes.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1, titulo: 'Cuánto bajó cada complicación con el tratamiento intensivo',
      alt: 'Gráfico de barras: retinopatía nueva 75 %, neuropatía 60 %, avance de la retinopatía 54 % y albúmina en la orina 39 %.',
      eje: 'Reducción del riesgo frente al tratamiento usual, en porcentaje',
      barras: [
        { etiqueta: 'Aparición de daño en la retina', valor: 75, rotulo: '75 %', tono: 'bien' },
        { etiqueta: 'Daño de los nervios', valor: 60, rotulo: '60 %', tono: 'bien' },
        { etiqueta: 'Avance del daño en la retina', valor: 54, rotulo: '54 %', tono: 'bien' },
        { etiqueta: 'Albúmina en la orina', valor: 39, rotulo: '39 %', tono: 'bien' },
      ],
      nota: 'Son reducciones relativas, comparadas con el otro grupo. En ese mismo estudio, las hipoglucemias graves fueron de 2 a 3 veces más frecuentes con el tratamiento intensivo.',
      fuente: 'Estudio DCCT, citado en el consenso ADA/EASD de diabetes tipo 1, 2021.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 2, titulo: 'Un día de Valeria con cuatro inyecciones',
      alt: 'Línea de tiempo con el desayuno, el almuerzo, la tarde, la cena y la hora de dormir.',
      hitos: [
        { cuando: '6:15', titulo: 'Desayuno', texto: 'Mide, cuenta y se aplica la rápida. Come a las 6:30.', tono: 'normal' },
        { cuando: '12:15', titulo: 'Almuerzo', texto: '62 gramos y 188 mg/dL: 8 unidades de rápida.', tono: 'normal' },
        { cuando: '13:45', titulo: 'La tentación', texto: 'Marca 195 mg/dL. No corrige: la dosis del almuerzo sigue activa.', tono: 'alerta' },
        { cuando: '18:45', titulo: 'Cena', texto: 'Mide, cuenta y se aplica la rápida.', tono: 'normal' },
        { cuando: '21:30', titulo: 'Antes de dormir', texto: '20 unidades de degludec, haya comido o no.', tono: 'bien' },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'Plumas, bomba y sistema automatizado',
      alt: 'Tabla que compara las tres formas de administrar insulina en la diabetes tipo 1.',
      columnas: ['Aspecto', 'Plumas, basal-bolo', 'Bomba sola', 'Sistema automatizado'],
      filas: [
        ['Insulina', 'Una larga y una rápida', 'Solo rápida', 'Solo rápida'],
        ['Quién ajusta la basal', 'La persona, con su equipo', 'Se programa por horas', 'El programa, cada 5 a 10 minutos'],
        ['Quién calcula la comida', 'La persona', 'La persona, con ayuda de la calculadora de la bomba', 'La persona anuncia los carbohidratos'],
        ['Si se interrumpe', 'Queda la insulina larga', 'Cetonas en pocas horas', 'Cetonas en pocas horas'],
        ['Tiempo en rango', 'Menor', 'Intermedio, y mejora con un sensor', 'El más alto'],
      ],
      nota: 'El tiempo en rango depende también de la educación y del uso constante. El consenso no fija una sola opción para todos.',
      fuente: 'Consenso ADA/EASD de diabetes tipo 1, 2021; Phillip et al., 2023.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Más de 250 y no baja: piensa en la cánula',
      texto: 'Si la glucosa sigue por encima de 250 mg/dL, o no cae 50 una hora después de corregir, se mide en el dedo, se miden cetonas, se corrige con pluma y se cambia el equipo. Con vómito, dolor abdominal o respiración profunda, a urgencias.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Relación de 1 unidad por cada 15 gramos. El plato trae 45 gramos y la glucosa está en la meta. ¿Cuánta rápida cubre la comida?',
      opciones: [
        { texto: '3 unidades', correcta: true, retro: 'Eso es: 45 ÷ 15 = 3. Como la glucosa está en la meta, no se suma corrección.' },
        { texto: '15 unidades', correcta: false, retro: 'Ese es el número de gramos que cubre una sola unidad. La dosis sale de dividir.' },
        { texto: '4,5 unidades', correcta: false, retro: 'Así sería con una relación de 1 por cada 10. Aquí cada unidad cubre más comida.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Usa bomba, lleva dos horas en 280 mg/dL y la corrección no hizo efecto. ¿Qué va primero?',
      opciones: [
        { texto: 'Poner otra corrección con la misma bomba', correcta: false, retro: 'Si la cánula está tapada, esa insulina tampoco va a llegar.' },
        { texto: 'Esperar a que el sistema se ajuste solo', correcta: false, retro: 'El programa puede ordenar más insulina, pero no sabe que no está entrando.' },
        { texto: 'Medir cetonas y corregir con una pluma', correcta: true, retro: 'Correcto. La insulina tiene que entrar por una vía segura. Después se cambia todo el equipo.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Aprende a leer una cetoacidosis',
      texto: 'Un caso completo: los síntomas, los exámenes y las señales que obligan a ir a urgencias.',
      boton: 'Estudiar el caso', ruta: '/casos-clinicos/cetoacidosis-diabetica',
    },
    {
      titulo: 'Pon a prueba tu acompañamiento',
      texto: 'Preguntas sobre la entrevista, la educación y el seguimiento de las personas que atiendes.',
      boton: 'Responder el examen', ruta: '/examenes/examen-de-atencion-farmaceutica',
    },
  ],
  ejemploResuelto: {
    titulo: 'Revisar la dosis de una cena, paso a paso',
    enunciado: 'Tomás tiene 16 años y usa plumas. Antes de cenar mide 241 mg/dL; su meta es 121. El plato trae 36 gramos de carbohidratos. Su equipo le dio una relación de 1 unidad por cada 12 gramos y un factor de corrección de 60. Su última rápida fue a las 12:30 y son las 19:00.',
    pasos: [
      { titulo: 'Cubre la comida', accion: '36 ÷ 12 = 3 unidades.', porque: 'La relación dice que una unidad cubre 12 gramos.' },
      { titulo: 'Calcula lo que sobra', accion: '241 − 121 = 120 mg/dL por encima de la meta.', porque: 'La corrección se hace sobre la diferencia, no sobre los 241.' },
      { titulo: 'Corrige', accion: '120 ÷ 60 = 2 unidades.', porque: 'En él, cada unidad baja unos 60 mg/dL.' },
      { titulo: 'Busca insulina activa', accion: 'Pasaron seis horas y media desde la última rápida: no queda insulina que restar.', porque: 'Una rápida dura entre tres y cinco horas. Si hubiera sido hace dos, habría que descontar.' },
      { titulo: 'Suma y ubica en el tiempo', accion: '3 + 2 = 5 unidades, unos 15 minutos antes de comer.', porque: 'Si come enseguida, la glucosa sube antes de que la insulina arranque.' },
    ],
    conclusion: 'La cuenta es corta, pero depende de dos números que son solo de Tomás. Si las correcciones fallan casi siempre, no se improvisa: se revisan esos números con su equipo.',
  },
  practica: {
    titulo: 'La primera semana de Sara con bomba', objetivo: [1, 3, 4],
    enunciado: 'Sara tiene 31 años y empezó hace seis días un sistema automatizado. Te hace tres comentarios: «Guardé las plumas en el fondo del clóset porque ya no las necesito». «Ayer olvidé anunciar el almuerzo y me acordé a los cuarenta minutos». «La glucosa amanece bien, pero después de cenar se me va a 260».',
    preguntas: [
      '¿Qué le respondes sobre las plumas?',
      '¿Qué se suele hacer con un bolo recordado a los cuarenta minutos?',
      'La basal parece bien. ¿Qué revisarías de la cena?',
    ],
    pistas: [
      '¿Qué insulina queda en el cuerpo si la bomba se detiene a medianoche?',
      'Hay una franja entre media hora y una hora después de empezar a comer.',
      'Piensa en el conteo, en el momento del bolo y en lo que tarda en llegar la grasa.',
    ],
    solucion: [
      'Que las saque del clóset y revise el vencimiento. La bomba solo lleva insulina rápida: si falla, no hay reserva. Necesita pluma rápida y basal, agujas, tiras de cetonas y sus dosis por escrito.',
      'Entre 30 y 60 minutos después de empezar a comer se suele poner la mitad del bolo. Pasada una hora, solo la corrección que proponga el sistema. Conviene que confirme la regla con su equipo.',
      'Si anunció todos los carbohidratos, si lo hizo de 10 a 20 minutos antes y qué cenó: la grasa y la proteína suben la glucosa más tarde. Con tres días anotados, su equipo puede ajustar la relación de la cena.',
    ],
  },
  caso: {
    titulo: 'La corrección que se repite', objetivo: [2],
    contexto: 'Camilo tiene 22 años y usa degludec y lispro. A la una de la tarde almorzó y se aplicó 9 unidades. A las dos y media marcó 230 mg/dL y se puso 3 más. Son las tres y cuarto, marca 210 y quiere ponerse otras 3 «porque no me baja». Se siente bien y no tiene cetonas.',
    pregunta: '¿Qué le aconsejas?',
    opciones: [
      { texto: 'Ponerse las 3 unidades y caminar media hora', correcta: false, retro: 'Sumaría una tercera dosis a dos que siguen activas, y encima ejercicio. Es la receta de una hipoglucemia a media tarde.' },
      { texto: 'Esperar, medirse en una hora y tener dulce a la mano', correcta: true, retro: 'Correcto. Las 9 unidades del almuerzo y las 3 de la corrección siguen trabajando, y la glucosa ya empezó a bajar.' },
      { texto: 'Adelantar la degludec de la noche para que lo ayude', correcta: false, retro: 'La basal no corrige una glucosa alta después de comer. Moverla desordena la noche.' },
      { texto: 'Suspender la cena para compensar el exceso', correcta: false, retro: 'Con insulina activa y sin comer, el riesgo es el contrario: que se vaya demasiado abajo.' },
    ],
  },
  errores: [
    { error: 'Saltarse la insulina basal porque no se comió.', correccion: 'Se omite la rápida de esa comida. La basal frena las cetonas y se necesita todos los días.' },
    { error: 'Corregir cada hora hasta que la glucosa baje.', correccion: 'La rápida dura de tres a cinco horas. Las correcciones seguidas se apilan y terminan en hipoglucemia.' },
    { error: 'Pensar que la bomba automatizada sabe lo que uno come.', correccion: 'Ajusta la basal, pero las comidas hay que anunciarlas de diez a veinte minutos antes.' },
    { error: 'Corregir con la bomba cuando se sospecha que la cánula está tapada.', correccion: 'Se usa una pluma o una jeringa y luego se cambia todo el equipo de infusión.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué parte de la dosis diaria suele ser basal con plumas?', respuesta: 'Cerca de la mitad. El resto se reparte entre comidas y correcciones.' },
    { objetivo: 2, pregunta: 'Glucosa de 200, meta de 100 y factor de 50. ¿Cuánto se corrige?', respuesta: 'Sobran 100 mg/dL. 100 ÷ 50 = 2 unidades, si no queda insulina activa de una dosis anterior.' },
    { objetivo: 3, pregunta: '¿Por qué los sistemas automatizados actuales se llaman híbridos?', respuesta: 'Porque ajustan solos la insulina de fondo, pero la persona todavía tiene que anunciar lo que va a comer.' },
    { objetivo: 4, pregunta: '¿Qué debe llevar siempre quien usa bomba?', respuesta: 'Pluma rápida y basal vigentes, agujas, glucómetro, tiras de cetonas, un equipo de repuesto y sus dosis por escrito.' },
    { objetivo: 4, pregunta: '¿Por qué las cetonas suben más rápido con una bomba detenida que con una pluma olvidada?', respuesta: 'Porque la bomba solo entrega insulina rápida. No queda una insulina larga que siga protegiendo.' },
  ],
  resumen: [
    'En el esquema basal-bolo, cerca de la mitad de la insulina es basal y no se salta aunque no se coma.',
    'La dosis de comida suma dos divisiones: carbohidratos entre la relación, y exceso de glucosa entre el factor.',
    'Antes de repetir una corrección hay que contar la insulina que sigue activa.',
    'Los sistemas automatizados mejoran el tiempo en rango, pero la persona debe anunciar las comidas.',
    'Glucosa por encima de 250 mg/dL que no cede: cetonas, corrección con pluma y cambio de equipo.',
  ],
  referencias: [T1D, HIRSCH, AID, JACQUEMIER, ISPADBOMBA, LHEVID],
  keywords: ['diabetes tipo 1', 'esquema basal-bolo', 'conteo de carbohidratos', 'factor de corrección', 'bomba de insulina', 'asa cerrada', 'sistema automatizado de insulina', 'cetoacidosis'],
};
