/**
 * El caso de Fulgencio y los del ejemplo y la práctica son ficticios.
 *
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o partes clave: Sparks 2014, Park 2021 (CYP2C9), Chen 2021
 *     (IECA frente a ARA-II), Kamal 2019 y Kaneko 2021 (intestino y olmesartán),
 *     Vojinović 2025 (imagen), Hu 2023, Sedlo 2021, Kanbay 2026.
 *   Solo el resumen: Sica 2005, Heran 2008, Li 2014, Goldberg 1995, LIFE 2002,
 *     ONTARGET 2008, Reichman 2017.
 *
 * NO se pudieron abrir la ficha técnica del losartán ni la guía ESC 2024. El inicio
 * con 25 mg sale de la monografía del vademécum del sitio, que resume la ficha.
 *
 * Diferencias entre fuentes: Goldberg encontró tos con losartán en 3,1 de cada 100 y
 * con placebo en 2,6. En Chen, con historias clínicas reales, la ventaja del ARA-II
 * en tos es menor (1,32 veces más tos con IECA). Mecanismo claro, tamaño discutido.
 *
 * Cálculo propio: 1,8 % de 220 personas = 3,96, unas 4 en 4,1 años; 220 / 55 = 4.
 */
import { CHEN, GOLDBERG, HERANARA, HU, KAMAL, KANBAY, KANEKO, LI, LIFE, ONTARGET, PARK, REICHMAN, SEDLO, SICA, SPARKS, VOJINOVIC } from './fuentes.mjs';

export default {
  titulo: 'ARA-II: losartán y otros sartanes',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida a la clase de los sartanes, dentro del Curso de Farmacoterapia de la Hipertensión Arterial. Son de los medicamentos que más pasan por tus manos, y también de los que más se repiten sin que nadie lo note. Hoy vas a aprender a reconocer la familia completa, a explicar por qué tarda y a encontrar la caja que sobra.' },
  objetivo: 'El objetivo de esta clase es que uses bien el losartán y sus parientes: cómo actúan, cuánto tardan, en qué se parecen al enalapril y cuándo dos cajas en una casa son un problema.',
  gancho: {
    titulo: 'La grúa y la caja vieja',
    texto: 'Fulgencio maneja una grúa en el puerto de Puerto Berrío, sobre el Magdalena. Le cambiaron el enalapril por losartán hace dos semanas, porque tosía. «Vengo a que me devuelva la plata», dice. «Esa pastilla es agua. Sigo en 150». Además lleva tres mañanas mareado al bajar de la cabina. Le pides que te muestre todo lo que se toma. Pone sobre el mostrador el losartán nuevo, una sal «de dieta» que le compró la esposa y, al fondo de la bolsa, la caja de enalapril. Le quedan cuatro tabletas. «Es que esas no las iba a botar».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer y un hombre revisan juntos información en un computador portátil y toman notas.',
      pie: 'Comparar la fórmula nueva con la anterior toma dos minutos. Es la forma más simple de encontrar un medicamento que debía salir y se quedó.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/tabletas-de-losartan-impresas-en-3d.webp', ancho: 752, alto: 333,
      credito: { fuente: 'Vojinović A, Medarević Đ, Stanojević G, et al. Pharmaceuticals (Basel). 2025;18(10):1504, figura 3', url: 'https://doi.org/10.3390/ph18101504', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles a y b.' },
      alt: 'Tabletas blancas de losartán hechas con una impresora: unas con forma de triángulo y otras con forma de rosca.',
      pie: 'Losartán hecho con una impresora de tabletas, en un laboratorio. En A son triángulos y en B, roscas. La rosca tiene más superficie y soltó el fármaco un poco distinto, aunque los autores consideraron parecidas todas las formas. Es un experimento: no se venden así. Recuerda que la forma de una tableta tiene un propósito, y por eso no todas se parten [8].',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/duodeno-sin-vellosidades-por-olmesartan.webp', ancho: 1400, alto: 609,
      credito: { fuente: 'Kaneko S, Matsuda K, Mizuta Y, et al. BMC Gastroenterol. 2021;21:350, figura 1', url: 'https://doi.org/10.1186/s12876-021-01926-y', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Interior del duodeno visto con endoscopio: la superficie luce lisa, sin el aspecto aterciopelado normal.',
      pie: 'Duodeno de un hombre de setenta y tres años que tomaba olmesartán hacía cinco. Lo normal es una superficie aterciopelada; aquí casi desapareció. Tuvo diarrea unas diez veces al día y bajó diez kilos. Al suspenderlo mejoró en tres semanas. Es una reacción rara, pero fácil de pasar por alto porque llega años después [15].',
    },
  ],
  activacion: [
    { pregunta: '¿En qué se diferencia cerrar la fábrica de llaves de tapar la cerradura?', respuesta: 'El resultado se parece: la puerta no abre. Pero en el segundo caso las llaves siguen existiendo. El enalapril cierra la fábrica. El losartán tapa la cerradura.' },
    { pregunta: 'Si alguien cambió de medicamento por una tos, ¿qué revisarías en su casa?', respuesta: 'Que el anterior haya salido de verdad. Muchas veces la caja vieja sigue en el cajón, y la persona termina tomando los dos.' },
  ],
  objetivos: [
    'Explicar cómo actúa el losartán y por qué casi no produce tos.',
    'Decir la dosis usual y cuánto hay que esperar antes de juzgar si sirve.',
    'Comparar IECA y ARA-II con datos y escoger con criterio entre ellos.',
    'Encontrar y resolver una duplicidad entre un IECA y un ARA-II, o entre dos sartanes.',
    'Sospechar la diarrea crónica por olmesartán y otras señales que piden llamar al médico.',
  ],
  conceptos: [
    { icono: 'Lock', termino: 'ARA-II', definicion: 'Antagonista del receptor de la angiotensina II. Tapa el sitio donde ella da sus órdenes. Los nombres terminan en «sartán».' },
    { icono: 'RefreshCw', termino: 'E-3174', definicion: 'El metabolito activo del losartán. Lo fabrica el hígado y es entre diez y cuarenta veces más potente que el original [1].' },
    { icono: 'Files', termino: 'Duplicidad terapéutica', definicion: 'Tomar dos medicamentos que hacen el mismo trabajo. Suele pasar después de un cambio de fórmula.' },
    { icono: 'Gauge', termino: 'Efecto techo', definicion: 'Punto desde el que más dosis casi no baja más la presión, pero sí puede traer más molestias [2].' },
    { icono: 'Leaf', termino: 'Enteropatía', definicion: 'Daño del intestino que no deja absorber bien. Con olmesartán se parece a la enfermedad celíaca [3].' },
  ],
  mapa: {
    centro: 'Los sartanes',
    ramas: [
      { titulo: 'Cómo actúan', icono: 'Lock', nodos: ['Tapan el receptor AT1', 'No tocan la bradicinina'] },
      { titulo: 'Losartán', icono: 'Pill', nodos: ['50 mg al día', 'Hasta 100 mg', 'Se activa en el hígado'] },
      { titulo: 'Frente al IECA', icono: 'Scale', nodos: ['Protegen parecido', 'Menos tos'] },
      { titulo: 'Lo que sobra', icono: 'Files', nodos: ['IECA olvidado', 'Dos sartanes', 'Sal con potasio'] },
      { titulo: 'Señales', icono: 'AlertTriangle', nodos: ['Diarrea de semanas', 'Mareo', 'Hinchazón'] },
    ],
  },
  secciones: [
    {
      titulo: 'El muelle ocupado',
      parrafos: [
        'En el puerto de Fulgencio hay un muelle donde atraca un remolcador. Cada vez que llega, trae la misma orden: cierren las compuertas. ¿Cómo evitas que la orden se cumpla? Hay dos formas. Le quitas el motor al remolcador, o le ocupas el muelle con otro barco.',
        'El enalapril quita el motor: se fabrica menos angiotensina II. El losartán **ocupa el muelle**. La angiotensina II sigue navegando, pero no encuentra dónde atracar. El muelle se llama receptor AT1. Desde ahí se ordena cerrar arterias y producir aldosterona [4].',
        'Esta diferencia explica la tos. La enzima que frena el enalapril es la misma que destruye la bradicinina. El losartán no la toca, así que la bradicinina no se acumula por esa vía. En los ensayos, tosieron tres de cada cien personas con losartán, casi lo mismo que con placebo. Con un IECA fueron cerca de nueve [5].',
        'Lo que sí comparten es el resto. Los dos pueden subir el potasio, mover la creatinina y bajar demasiado la presión. **Y los dos pueden dañar al bebé en el embarazo** [6].',
      ],
    },
    {
      titulo: 'El losartán que trabaja es otro',
      parrafos: [
        'Cuando alguien traga una tableta de losartán, el hígado transforma una parte, cerca del catorce por ciento, en otra sustancia. Tiene nombre de catálogo: **E-3174**. Es mucho más potente y dura más. El losartán se va en un par de horas; su metabolito, en seis a nueve [1]. Por eso alcanza con una toma al día.',
        'La dosis usual es de **50 miligramos una vez al día**, con comida o sin ella. El máximo en hipertensión es de 100 [1]. Según la monografía del vademécum, que resume la ficha técnica, se puede empezar con 25 en personas mayores de setenta y cinco años o que han perdido líquido.',
        'La enzima del hígado que hace esa transformación no trabaja igual en todo el mundo. Hay quienes nacieron con una versión lenta y forman menos metabolito. En un estudio, a esas personas les bajó menos la presión [7]. No se pide un examen genético para dar losartán. Pero te sirve para no culpar a nadie: a veces la persona cumple y el medicamento rinde poco.',
      ],
    },
    {
      titulo: 'Dos semanas no son un veredicto',
      parrafos: [
        '¿La pastilla de Fulgencio es agua? Todavía no se sabe. El efecto empieza con las primeras tomas, pero el resultado completo tarda semanas. Los ensayos que midieron cuánto bajan la presión los sartanes esperaron **entre tres y doce semanas** [2]. La ficha técnica habla de tres a seis.',
        'En esos ensayos, la baja promedio fue de ocho puntos en la presión alta y cinco en la baja. Ningún sartán ganó. Con la mitad de la dosis máxima ya se obtenía el ochenta por ciento del efecto [2].',
        'Entonces, ¿qué se le dice a quien llega decepcionado? Que siga, que mida en casa y que anote. Que se levante despacio los primeros días, porque el mareo es lo que más se atribuye al losartán [5]. Que el médico va a mirar el promedio al mes, no la cifra de hoy. Y si al mes no alcanza, lo usual es sumar otra familia, no perseguir la dosis más alta.',
        'Eso sí: antes de defender la pastilla, mira la bolsa. A veces el problema no es que falte efecto. Es que hay algo más adentro.',
      ],
    },
    {
      titulo: '¿Cuál protege más?',
      parrafos: [
        'Es una discusión vieja. Los IECA tienen más años y más ensayos contra placebo. ¿Eso los hace mejores en hipertensión?',
        'Una revisión reunió los ensayos que los pusieron frente a frente, con once mil personas. **No encontró diferencia en muertes ni en problemas del corazón.** Los autores aclaran que la calidad de esos datos es moderada o baja. Donde sí hubo diferencia fue en abandonar por molestias. Al usar un ARA-II en lugar de un IECA, se evita un abandono por cada cincuenta y cinco personas en cuatro años. La razón principal: la tos [10].',
        'Después llegó un estudio con casi tres millones de personas que empezaban tratamiento. Mismo resultado: infartos, derrames e insuficiencia cardíaca parecidos. El angioedema fue tres veces más frecuente con los IECA [11]. No es un sorteo como el de un ensayo, así que puede tener sesgos. Pero apunta al mismo lado. Otra base de datos lo refuerza: con un sartán, el angioedema fue tan poco común como con un betabloqueador, un medicamento que no toca esta cadena de la misma forma [12].',
        'El losartán tiene además su propio ensayo. En personas con hipertensión y el corazón agrandado, hubo 232 derrames con losartán y 309 con atenolol, en grupos casi iguales [13]. Ojo con la comparación: le ganó a un betabloqueador, no a un IECA.',
        'La decisión, entonces, es práctica. Tos o angioedema con un IECA inclinan la balanza hacia el ARA-II. Después de un angioedema, el paso lo decide el médico y con vigilancia. **Si alguien está bien con su enalapril, no hay por qué cambiarlo.**',
      ],
    },
    {
      titulo: 'La caja que nadie sacó',
      parrafos: [
        'Aquí está el nudo de la mañana. Fulgencio cambió de barco, pero dejó el anterior amarrado. Toma losartán y toma enalapril. Nadie le dijo «deje el otro»; solo le dijeron «tome este».',
        '¿Y no bajaría más con los dos? Un poquito. El precio es alto. En un ensayo con más de veinticinco mil personas, juntar un IECA con un ARA-II no evitó más infartos ni más muertes. Los síntomas por presión baja pasaron de casi dos a casi cinco de cada cien. También hubo **más daño del riñón** [14]. Ahí tienes el mareo al bajar de la cabina. En alguien que trabaja a quince metros de altura, eso no es un detalle.',
        'La duplicidad también se esconde de otra manera: dos sartanes de dos consultas distintas. Losartán en una caja y valsartán con diurético en la otra. Las letras del final te avisan, aunque la caja sea de otro color y venga de otra farmacia. Si dos nombres terminan en «sartán», alguien repitió.',
        'Falta la sal de dieta. Muchas cambian el sodio por potasio. Las guías las consideran útiles para bajar la presión, salvo en quien tiene enfermedad del riñón o toma algo que sube el potasio [6]. Fulgencio toma dos cosas que lo suben.',
        'Una señal más, que casi nadie asocia. El **olmesartán** puede producir una diarrea de semanas, con pérdida de peso, meses o años después de empezar. En una revisión de 248 casos, 94 de cada cien eran con ese sartán, y casi todos mejoraron al suspender [3]. Es raro. Pero quien lo sufre puede pasar meses de examen en examen sin que nadie mire su caja.',
        '¿Qué hiciste con Fulgencio? Separaste la caja vieja y la sal. Le mediste la presión sentado y de pie. Llamaste a su médico, que pidió potasio y creatinina, y confirmó: solo losartán. Al mes volvió sin mareo y con un promedio de 133 sobre 81. No pidió la plata. Pidió una bolsa, y vació ahí todo lo vencido que tenía en la casa.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Enalapril y losartán, lado a lado',
      alt: 'El enalapril y el losartán comparten riesgos de potasio, riñón y embarazo; se diferencian en la tos y la bradicinina.',
      columnas: ['Punto', 'Enalapril', 'Losartán'],
      filas: [
        ['Dónde corta', 'La enzima', 'El receptor AT1'],
        ['Bradicinina', 'Se acumula', 'No por esta vía'],
        ['Tos seca', 'Frecuente', 'Parecida a placebo'],
        ['Potasio y creatinina', 'Se vigilan', 'Se vigilan'],
        ['Embarazo', 'No se usa', 'No se usa'],
      ],
      nota: 'Se usa uno o el otro. Nunca los dos.',
      fuente: 'referencias 4, 5 y 6.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Qué esperar al empezar losartán',
      alt: 'El losartán empieza a actuar desde los primeros días, pero su efecto se juzga entre las tres y las seis semanas.',
      hitos: [
        { cuando: 'Primeros días', titulo: 'Empieza a actuar', texto: 'Puede haber mareo al pararse. Se levanta despacio y lo comenta.', tono: 'normal' },
        { cuando: '1 a 4 semanas', titulo: 'La tos se va', texto: 'Si el cambio fue por tos con un IECA, este es el plazo [9].', tono: 'bien' },
        { cuando: '3 a 6 semanas', titulo: 'Efecto completo', texto: 'Se mira el promedio de casa. Es el momento de decidir.', tono: 'bien' },
        { cuando: 'En ese control', titulo: 'Exámenes', texto: 'Potasio y creatinina, comparados con los de antes.', tono: 'alerta' },
      ],
      nota: 'El plazo de tres a seis semanas viene de la ficha técnica, resumida en el vademécum del sitio.',
      fuente: 'referencias 2 y 9.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Los sartanes, uno por uno',
      alt: 'Todos los sartanes bajan la presión por el mismo camino; cambia el detalle que conviene recordar de cada uno.',
      columnas: ['Sartán', 'Lo que conviene recordar'],
      filas: [
        ['Losartán', 'Se activa en el hígado. Redujo derrames frente a atenolol.'],
        ['Valsartán', 'Fue el primero retirado por nitrosaminas, en 2018 [16].'],
        ['Olmesartán', 'Diarrea crónica: rara, pero casi toda la de esta familia.'],
        ['Telmisartán', 'El del ensayo que mostró que no se suma a un IECA.'],
        ['Irbesartán y candesartán', 'Mismo efecto de familia. Mismas precauciones.'],
      ],
      nota: 'Ninguno ha demostrado bajar más la presión que otro.',
      fuente: 'referencias 1, 2, 3, 13, 14 y 16.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Un cambio son dos instrucciones',
      texto: 'Cuando alguien pasa de un IECA a un ARA-II, se dicen las dos cosas: empieza este y deja aquel. Pide ver la caja anterior, márcala y explica que no se toman al tiempo. Una duplicidad encontrada en el mostrador puede evitar una caída o un daño del riñón.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: [1,2],
      pregunta: 'Una persona te dice que toma losartán en ayunas porque «con comida no sirve», y por eso a veces se le olvida. ¿Qué le aconsejas?',
      opciones: [
        { texto: 'Que siga en ayunas aunque se le olvide, porque la comida lo daña.', correcta: false, retro: 'No es así. Se puede tomar con comida o sin ella [1]. El olvido sí le quita efecto.' },
        { texto: 'Que lo tome con el desayuno, a la hora que mejor recuerde.', correcta: true, retro: 'Exacto. La comida no es problema, y la mejor hora es la que se cumple todos los días.' },
        { texto: 'Que tome dos al día siguiente para recuperar la toma perdida.', correcta: false, retro: 'No se duplica. Si faltó una, sigue con la próxima a su hora. Doble dosis puede marearla.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre lleva ocho años con enalapril, sin tos y con 124 sobre 76. Leyó que los sartanes son «más modernos». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que tiene razón y conviene pedir el cambio, porque protegen más del infarto.', correcta: false, retro: 'Frente a frente no se ha visto diferencia en infartos ni en muertes [10].' },
        { texto: 'Que puede combinarlos y así aprovecha lo mejor de cada familia.', correcta: false, retro: 'Es la combinación que no se hace: más mareo y más daño del riñón [14].' },
        { texto: 'Que protegen parecido y, si le va bien, no gana nada con cambiar.', correcta: true, retro: 'Correcto. La ventaja del sartán es la tolerancia, y él tolera bien el suyo. Eso sí, recuérdale la señal de la lengua o los labios hinchados.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Revisa la ficha del losartán', texto: 'Dosis por situación, interacciones y qué vigilar, para tenerlo listo cuando llegue la fórmula.', boton: 'Consultar losartán', ruta: '/vademecum/losartan' },
    { titulo: 'Compáralo con otro sartán', texto: 'Abre la monografía del valsartán y busca qué cambia y qué se repite. Es la forma más rápida de fijar la familia.', boton: 'Consultar valsartán', ruta: '/vademecum/valsartan' },
  ],
  ejemploResuelto: {
    titulo: 'Tres cajas sobre la mesa',
    enunciado: 'Una mujer de sesenta y seis años trae tres cajas de dos médicos distintos: valsartán con hidroclorotiazida, losartán 50 mg y amlodipino 5 mg. Su presión es de 108 sobre 62 y se marea al pararse. ¿Cómo ordenas esto?',
    pasos: [
      { titulo: 'Lee los finales', accion: 'Valsartán y losartán terminan igual: son la misma familia. Amlodipino es otra.', porque: 'El final del nombre te dice la familia aunque la marca no lo diga.' },
      { titulo: 'Abre las combinaciones', accion: 'La primera caja trae dos medicamentos. En total son cuatro, no tres.', porque: 'En las tabletas combinadas es donde más se esconde una duplicidad.' },
      { titulo: 'Relaciona con lo que siente', accion: 'Presión de 108 y mareo: hay exceso de efecto.', porque: 'Dos bloqueadores de la misma cadena suman síntomas de presión baja sin sumar protección. Se vio con un IECA y un ARA-II [14].' },
      { titulo: 'Pregunta la historia', accion: 'Quién formuló cada una, cuándo, y si alguien le dijo que dejara alguna.', porque: 'Casi siempre hubo un cambio y faltó la segunda instrucción.' },
      { titulo: 'Llama y deja una sola lista', accion: 'El médico define cuál sartán sigue y si pide potasio y creatinina. Tú escribes la lista final.', porque: 'La persona no debe decidir cuál botar, y tú tampoco lo decides por ella.' },
    ],
    conclusion: 'No sobraba presión: sobraba un sartán. Se encontró leyendo las últimas letras y abriendo la caja combinada.',
  },
  practica: {
    titulo: 'Un número para explicar una decisión',
    objetivo: 3,
    enunciado: 'En tu programa de hipertensión hay 220 personas que van a empezar tratamiento. Alguien propone usar siempre un ARA-II en lugar de un IECA «para que se infarten menos». Tienes a mano la revisión que los comparó: el abandono por molestias baja 1,8 puntos de cada cien en 4,1 años, y las muertes no cambian.',
    preguntas: ['¿Cuántos abandonos se evitarían en ese tiempo?', '¿Cuántos infartos se evitarían, según esos datos?', '¿Qué argumento es honesto para la reunión?'],
    pistas: ['Saca el 1,8 por ciento de 220.', 'Lee otra vez lo que dice de muertes y problemas del corazón.', 'Un buen argumento no promete lo que los datos no muestran.'],
    solucion: [
      '220 por 0,018 da 3,96. Unas cuatro personas en cuatro años. Con el otro camino da igual: 220 entre 55 son cuatro.',
      'Ninguno que se pueda prometer. No hubo diferencia entre las dos familias [10].',
      'El argumento honesto es la tolerancia: menos tos y menos abandonos. También cuentan la disponibilidad y el costo donde trabajas.',
    ],
  },
  caso: {
    titulo: 'Seis meses de diarrea',
    objetivo: [4,5],
    contexto: 'Un pensionado de setenta y un años toma olmesartán hace tres. Desde hace seis meses tiene diarrea acuosa, siete veces al día, y bajó nueve kilos. Le han hecho exámenes de parásitos, todos normales. Compra loperamida cada semana. Hoy tiene 102 sobre 60 y la boca seca.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le cambias la loperamida por un probiótico y le recomiendas dieta blanda por un mes.', correcta: false, retro: 'Lleva seis meses y perdió nueve kilos. Es una señal de alarma, no un malestar de estómago.' },
      { texto: 'Le das suero oral y le pides que termine primero los exámenes de parásitos que faltan.', correcta: false, retro: 'Ya hay varios normales. El suero ayuda, pero nadie ha mirado la causa que está en su propia fórmula.' },
      { texto: 'Lo remites hoy con una nota que diga: posible enteropatía por olmesartán.', correcta: true, retro: 'Correcto. Está deshidratado y con la presión baja, así que es para hoy. Los casos pueden aparecer años después y casi todos mejoran al suspender [3].' },
      { texto: 'Le sugieres pasar a losartán por su cuenta, porque a ese no le da diarrea.', correcta: false, retro: 'El cambio lo hace el médico. Además hay casos aislados con losartán [3], y hoy lo urgente es la deshidratación.' },
    ],
  },
  errores: [
    { error: 'Decir «tome este» y no decir «deje el otro».', correccion: 'El cambio son dos instrucciones. Se pide ver la caja anterior y se deja por escrito cuál sale.' },
    { error: 'Declarar que el losartán no sirve a las dos semanas.', correccion: 'El efecto se juzga entre las tres y las seis semanas, con promedio de casa y buena adherencia.' },
    { error: 'Creer que un sartán protege más el corazón que un IECA.', correccion: 'Protegen parecido. La ventaja demostrada es menos tos y menos abandonos [10].' },
    { error: 'Recomendar sal con potasio a quien toma un sartán.', correccion: 'Puede subirle el potasio. Se pregunta por el riñón y por los exámenes antes de sugerirla.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué el losartán casi no da tos?', respuesta: 'Porque tapa el receptor y no toca la enzima que destruye la bradicinina. Esa sustancia no se acumula por esa vía.' },
    { objetivo: 2, pregunta: '¿Cuál es la dosis usual de losartán en hipertensión y cuánto se espera?', respuesta: 'Cincuenta miligramos una vez al día, con comida o sin ella, y máximo cien. El efecto se juzga entre las tres y las seis semanas.' },
    { objetivo: 3, pregunta: '¿Qué diferencia real hay entre un IECA y un ARA-II en hipertensión?', respuesta: 'La tolerancia. En muertes e infartos no se ha visto diferencia. Con el IECA hay más tos y más angioedema.' },
    { objetivo: 4, pregunta: '¿Cómo encuentras rápido una duplicidad de sartanes?', respuesta: 'Leyendo el final de los nombres y abriendo las combinaciones. Dos «sartán», o un «pril» con un «sartán», son motivo para llamar.' },
    { objetivo: 5, pregunta: '¿Qué te hace pensar en una reacción del intestino por olmesartán?', respuesta: 'Diarrea de semanas con pérdida de peso y exámenes normales, aunque lleve años con el medicamento. Se remite con esa sospecha escrita.' },
  ],
  resumen: [
    'El losartán tapa el receptor AT1. La bradicinina no se acumula y casi no hay tos.',
    'La dosis usual es de 50 mg al día. Se juzga entre las tres y las seis semanas.',
    'IECA y ARA-II protegen parecido en hipertensión. Cambia la tolerancia.',
    'Un IECA con un ARA-II, o dos sartanes, no se toman al tiempo.',
    'Diarrea de semanas con olmesartán: hay que pensar en el medicamento.',
  ],
  referencias: [SICA, HERANARA, KAMAL, SPARKS, GOLDBERG, KANBAY, PARK, VOJINOVIC, HU, LI, CHEN, REICHMAN, LIFE, ONTARGET, KANEKO, SEDLO],
  keywords: ['losartán', 'ARA-II', 'sartanes', 'valsartán', 'olmesartán', 'E-3174', 'IECA frente a ARA-II', 'duplicidad terapéutica', 'doble bloqueo', 'enteropatía por olmesartán'],
};
