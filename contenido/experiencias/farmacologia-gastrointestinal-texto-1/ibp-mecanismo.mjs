/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: CPIC 2021 (CYP2C19), Strand 2017, Wedemeyer 2014
 *     (interacciones), guía ACG 2022 (hora de toma, potencia relativa),
 *     Adamiak-Giera 2025 (gránulos triturados), Grimm 2026 (imágenes de
 *     cápsulas con cubierta) y Arévalo-Galvis 2021 (CYP2C19 en Bogotá). En
 *     este último los metabolizadores intermedios no suman igual en el
 *     resumen y en el texto; solo se usan las cifras que coinciden;
 *   resumen: Santucci 2010 (metotrexato en dosis altas) y Bhatt 2010
 *     (clopidogrel con omeprazol).
 *
 * Donde las fuentes difieren, se dice: cuánto tarda en reponerse la bomba
 * (hasta 36 horas en Strand, unas 54 en CPIC) y qué hacer con clopidogrel (la
 * FDA pide evitar omeprazol; el ensayo de Bhatt no vio más infartos, pero
 * terminó antes de tiempo). ACG no recomienda la prueba genética de rutina.
 *
 * El apoyo editorial de Wedemeyer 2014 lo pagó Takeda, que vende pantoprazol: se
 * usa junto con otras fuentes y no para preferir una marca.
 *
 * Cálculos: 4:15 a 9:00 son 4 horas y 45 minutos. Potencia relativa de ACG:
 * 40 mg de pantoprazol por 0,23 son unos 9 mg de omeprazol.
 */
import {
  ACG, ADAMIAK, AREVALO, BHATT, CPIC, GRIMM, SANTUCCI, STRAND,
  WEDEMEYER,
} from './fuentes.mjs';

export default {
  titulo: 'IBP: mecanismo, farmacocinética, CYP2C19 e interacciones',
  estiloCitas: 'vancouver',
  duracion: 24,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. En la clase anterior viste la fábrica del ácido. Hoy vas a conocer al que le quita la llave al motor: el omeprazol y su familia, los inhibidores de la bomba de protones. Les diremos IBP. Es un medicamento que casi todo el mundo ha tomado alguna vez, y que muchísima gente toma a la hora equivocada.',
  },
  objetivo: 'Al terminar vas a poder decirle a cualquier persona a qué hora tomar su IBP y por qué, y vas a reconocer las pocas mezclas que de verdad obligan a levantar el teléfono.',
  gancho: {
    titulo: 'En ayunas, como manda la caja',
    texto: 'Zoraida corta flores en un cultivo de La Ceja. El bus la recoge a las cuatro y media de la mañana, así que se toma su cápsula de omeprazol a las cuatro y cuarto, en ayunas, con un trago de agua. Muy juiciosa. No la ha olvidado ni un día en siete semanas. Y le sigue ardiendo igual. El desayuno se lo dan en el cultivo a las nueve. Ella está segura de que le salió mala la marca. La vecina le aconseja tomar dos. Tú tienes su fórmula en la mano, y la fórmula dice, con toda claridad: «tomar en ayunas». ¿Qué está fallando, si ella hace todo bien?',
  },

  ilustraciones: [
    {
      tipo: 'foto',
      despuesDe: 0,
      src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp',
      ancho: 1440,
      alto: 811,
      alt: 'Química farmacéutica sentada junto a un hombre mayor; le señala un pastillero con divisiones sobre una mesa.',
      pie: 'La mejor pregunta sobre un IBP no es si lo toma. Es a qué hora desayuna.',
    },
    {
      tipo: 'revista',
      despuesDe: 1,
      src: '/img/clases/capsulas-gastrorresistentes-en-el-estomago.webp',
      ancho: 538,
      alto: 595,
      alt: 'Resonancia del abdomen de una persona vista de frente; dos flechas señalan dos manchas negras juntas en el estómago.',
      pie: 'Quince minutos después de tragarlas en ayunas, dos cápsulas con cubierta resistente al ácido siguen enteras en el estómago de una persona sana. Son las dos manchas negras. No traían omeprazol: era un estudio sobre la cubierta [4].',
      credito: {
        fuente: 'Grimm M, Lau R, Mankertz F, et al. Int J Pharm X. 2026;12:100666, figura 1',
        url: 'https://doi.org/10.1016/j.ijpx.2026.100666',
        licencia: 'CC BY 4.0',
        cambios: 'Recorte: se muestra solo la primera de las tres imágenes.',
      },
    },
    {
      tipo: 'revista',
      despuesDe: 1,
      src: '/img/clases/capsula-que-se-abre-en-el-duodeno.webp',
      ancho: 1015,
      alto: 515,
      alt: 'Dos resonancias del abdomen de la misma persona con quince minutos de diferencia; en la segunda aparece una nube blanca brillante en el comienzo del intestino.',
      pie: 'El momento en que la cubierta cede. A las dos horas no se ve nada. Quince minutos después, una nube blanca: la cápsula se abrió al comienzo del intestino y soltó lo que llevaba [4]. En otras personas se abrió más adelante.',
      credito: {
        fuente: 'Grimm M, Lau R, Mankertz F, et al. Int J Pharm X. 2026;12:100666, figura 2',
        url: 'https://doi.org/10.1016/j.ijpx.2026.100666',
        licencia: 'CC BY 4.0',
        cambios: 'Recorte: se muestra solo la parte a de la figura.',
      },
    },
  ],

  activacion: [
    { pregunta: 'El omeprazol dura en la sangre una o dos horas. ¿Cómo hace para servir todo el día?', respuesta: 'Porque no necesita quedarse. Se une a la bomba y la deja fuera de servicio. El efecto dura lo que el cuerpo tarde en fabricar bombas nuevas.' },
    { pregunta: '¿Qué le pasa a una cápsula de omeprazol si alguien tritura los gránulos para pasarla mejor?', respuesta: 'Los gránulos pierden el abrigo que los protege del ácido, y el medicamento se daña antes de llegar al intestino [3]. La cápsula se puede abrir; los gránulos no se muelen.' },
  ],

  objetivos: [
    'Explicar por qué un IBP necesita cubierta, comida y varios días para rendir.',
    'Corregir la hora de toma según la rutina real de la persona.',
    'Interpretar qué cambia un IBP según el metabolismo por CYP2C19.',
    'Reconocer las interacciones que obligan a llamar a quien formula.',
  ],

  conceptos: [
    { icono: 'Puzzle', termino: 'Profármaco', definicion: 'Medicamento que se traga inactivo y se activa adentro. El IBP se activa con el ácido, pero en el canal de la célula parietal, no en el estómago [1].' },
    { icono: 'ShieldCheck', termino: 'Cubierta entérica', definicion: 'El abrigo de la pastilla o de los gránulos. Aguanta el ácido y se abre en el intestino.' },
    { icono: 'Lock', termino: 'Unión irreversible', definicion: 'El medicamento se pega a la bomba y no se despega. Esa bomba no vuelve a trabajar; hay que fabricar otra [2].' },
    { icono: 'Shuffle', termino: 'CYP2C19', definicion: 'Enzima del hígado que elimina buena parte del omeprazol. Unas personas la tienen muy rápida y otras casi no la tienen [2].' },
    { icono: 'AlertTriangle', termino: 'Interacción por pH', definicion: 'Sucede cuando otro medicamento necesita ácido para disolverse y no lo encuentra.' },
  ],

  mapa: {
    centro: 'Un IBP bien usado',
    ramas: [
      { titulo: 'El viaje', icono: 'Route', nodos: ['Cubierta', 'Intestino', 'Sangre', 'Canal ácido'] },
      { titulo: 'La hora', icono: 'Clock', nodos: ['Media hora a una hora antes', 'De una comida de verdad', 'No al acostarse'] },
      { titulo: 'La espera', icono: 'CalendarClock', nodos: ['El primer día no basta', 'Mejora en varios días'] },
      { titulo: 'La persona', icono: 'Users', nodos: ['Metabolismo rápido', 'Metabolismo lento', 'Hígado'] },
      { titulo: 'Las mezclas', icono: 'Shuffle', nodos: ['Clopidogrel', 'Antifúngicos', 'Antivirales', 'Metotrexato alto'] },
    ],
  },

  secciones: [
    {
      titulo: 'Un paquete que no se puede abrir antes de tiempo',
      parrafos: [
        'El omeprazol tiene un problema serio de carácter. Fue hecho para trabajar en el ácido, y el ácido lo destruye. Si cayera desnudo en el estómago, se dañaría ahí mismo, lejos de donde hace falta.',
        'La solución es un abrigo. La cápsula trae gránulos cubiertos que pasan de largo por el estómago y se abren en el intestino. Desde ahí el medicamento se absorbe y viaja por la sangre [1]. Sí, por la sangre. Mucha gente cree que el omeprazol actúa en el estómago porque la pastilla cae ahí. Pero llega como el correo: da toda la vuelta y **entra por la puerta de atrás**.',
        'De esto sale un consejo muy práctico. Si a alguien le cuesta tragar la cápsula, algunas se pueden abrir para mezclar los gránulos con un alimento blando y ácido, como el puré de manzana, y tragarlos enteros. Revisa siempre el inserto del producto. Lo que no se hace es molerlos. En el laboratorio, los gránulos triturados se degradaron apenas tocaron un medio ácido [3]. Si hay una sonda de por medio, pregunta antes por la presentación correcta.',
      ],
    },
    {
      titulo: 'La trampa del canal',
      parrafos: [
        'Una vez en la sangre, el medicamento llega a la célula parietal y entra. Sigue hasta el canal donde se arma el ácido, y ahí le pasa algo que no le pasa en ninguna otra parte del cuerpo. El ácido lo transforma. Ya no puede devolverse. Queda encerrado, activo y pegado a la bomba [1]. **Es una llave que se parte adentro de la cerradura.**',
        'Esa bomba no vuelve a girar. El cuerpo tiene que fabricar otra, y ahí las fuentes no coinciden: unas hablan de hasta 36 horas y otras de unas 54 [1,2]. En cualquiera de las dos, el efecto dura mucho más que el medicamento, que en la sangre se va en una o dos horas.',
        'Ahora junta las dos piezas. El medicamento está de paso, muy poco tiempo. Y solo atrapa bombas encendidas. ¿Qué enciende las bombas? Comer. Si el medicamento pasa cuando nadie ha comido, se encuentra la fábrica apagada, saluda y se va.',
        'Incluso en el mejor día, una dosis alcanza a trabar unas dos de cada tres bombas. Las otras estaban dormidas. Al otro día despiertan algunas de esas, llega otra dosis y las atrapa. Por eso el efecto crece durante varios días [1]. Y por eso no se juzga un IBP por lo que hizo la primera noche.',
      ],
    },
    {
      titulo: 'En ayunas no es lo mismo que antes de comer',
      parrafos: [
        'Vuelve a Zoraida. Cápsula a las cuatro y cuarto. Desayuno a las nueve. Son casi cinco horas. Cuando por fin come y sus bombas se encienden, **en la sangre ya casi no queda omeprazol**.',
        'La fórmula decía «en ayunas» y ella cumplió. Lo que quiso decir quien la escribió es otra cosa: entre media hora y una hora antes de una comida [5]. Tenemos la costumbre de usar «ayunas» para todo. Aquí esa palabra le costó siete semanas de ardor.',
        'No es la única. Cerca de la mitad de las personas no se toma el IBP dentro de la hora previa al desayuno, y muchas dicen que nadie les explicó [1]. Por eso, antes de pensar en doblar la dosis, conviene hacer una pregunta que casi nadie hace: **«¿a qué hora se come el primer bocado?»**. No a qué hora se levanta. No si lo toma en ayunas. El primer bocado.',
        'El remedio de Zoraida cabe en un bolsillo. Que lleve la cápsula al cultivo y se la tome a las ocho y cuarto, antes del desayuno de las nueve. La misma marca y la misma dosis. La guía también desaconseja tomarlo al acostarse [5], cuando la fábrica está casi cerrada.',
        'A los diez días pasó a contar que ya no carga el sobre de antiácido en el delantal. Y le quedó una duda buenísima: «¿Entonces la primera caja no era mala?». No. La primera caja llegaba temprano a una fiesta que empezaba tarde.',
      ],
    },
    {
      titulo: 'Hay cuerpos que lo gastan antes',
      parrafos: [
        '¿Y si la hora está bien y no funciona? Entonces vale la pena pensar en el hígado. Una enzima llamada CYP2C19 elimina cerca del 80 % del omeprazol, del lansoprazol y del pantoprazol. No todos la heredamos igual [2].',
        'Hay personas que la tienen acelerada y se deshacen del medicamento antes de que alcance a trabajar. Hay otras que casi no la tienen, y en ellas la misma cápsula deja entre tres y catorce veces más medicamento en la sangre [2]. No es virtud ni defecto. Es como el que se quita el frío con una ruana y el que necesita tres.',
        'En Bogotá miraron los genes de 239 personas con molestias digestivas. Trece de cada cien la tenían ultrarrápida. Muy lenta, menos de una de cada cien [6]. Es una sola ciudad y no representa a todo el país. Pero deja una pista: aquí, el que falla por metabolismo suele ser el rápido.',
        'Un consorcio internacional que traduce genes en dosis, el CPIC, lo aterriza así. En quien metaboliza ultrarrápido, propone empezar con el doble. En quien metaboliza lento, propone la dosis normal y, si el tratamiento pasa de doce semanas y va bien, considerar la mitad [2]. El esomeprazol y el rabeprazol dependen menos de esa enzima, y para ellos no hay recomendación.',
        'Antes de que corras a pedir pruebas genéticas, un matiz. La guía americana de reflujo dice que esa prueba todavía no tiene un lugar establecido en la práctica diaria [5]. En un mostrador colombiano casi nunca la vas a ver. Sirve saber que existe, para no culpar a la persona cuando hace todo bien y aun así no mejora.',
        'Tampoco todos los IBP pesan lo mismo por miligramo. Cuarenta de pantoprazol no equivalen a cuarenta de omeprazol. Si alguien cambia de marca y también de molécula, esa puede ser la explicación de que «este no me hace igual».',
      ],
    },
    {
      titulo: 'Las mezclas que sí importan',
      parrafos: [
        'La lista completa de interacciones de un IBP asusta. En la práctica se ordena con dos preguntas.',
        'La primera: **¿el otro medicamento necesita ácido?**. El ketoconazol y el itraconazol en cápsulas se disuelven mal sin él. El atazanavir, un antiviral para el VIH, es el caso extremo: con dosis altas de lansoprazol su exposición cayó más del 90 %. También baja la del micofenolato mofetilo, que cuida trasplantes [7]. Ahí no se improvisa con horarios. Se llama a quien formula.',
        'La segunda: **¿el otro medicamento usa la misma enzima?**. El ejemplo famoso es el clopidogrel. Es otro profármaco, y necesita la CYP2C19 para activarse. El omeprazol y el esomeprazol la ocupan. Llega menos clopidogrel activo a las plaquetas, y separar las tomas doce horas no lo arregla [7].',
        '¿Eso causa infartos? Aquí hay que ser honestos. En un ensayo con 3.761 personas, sumar omeprazol al clopidogrel no aumentó los eventos del corazón, y bajó los sangrados digestivos de 2,9 a 1,1 %. Pero el estudio se detuvo antes de tiempo y no alcanza para descartar una diferencia [8]. La agencia de Estados Unidos sigue recomendando evitar esa pareja [5]. La salida sensata es sencilla: si la persona necesita las dos protecciones, se propone otro IBP que estorbe menos, como el pantoprazol. No se deja el estómago sin protección por miedo.',
        'Y una más, para quien trabaja en hospital. Con **metotrexato en dosis altas**, de las que se usan en cáncer, un estudio encontró que el IBP se asociaba con una eliminación más lenta del medicamento [9]. Fue un estudio pequeño, hacia atrás en el tiempo. Suficiente para preguntar antes de cada ciclo si el IBP puede esperar unos días.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'linea_de_tiempo',
      despuesDe: 3,
      titulo: 'La mañana de Zoraida, antes y después',
      alt: 'Línea de tiempo: a las 4:15 toma la cápsula y a las 9 desayuna, cuando el medicamento ya se fue; con el cambio la toma a las 8:15 y coincide con el desayuno.',
      hitos: [
        { cuando: '4:15 a. m.', titulo: 'Toma la cápsula y sube al bus', texto: 'El estómago está vacío y las bombas, guardadas.', tono: 'alerta' },
        { cuando: '6:30 a. m.', titulo: 'El medicamento ya se está yendo', texto: 'En la sangre dura una o dos horas. No encontró a quién trabar [1].', tono: 'alto' },
        { cuando: '9:00 a. m.', titulo: 'Desayuna', texto: 'Se encienden las bombas. Nadie las detiene. Vuelve el ardor.', tono: 'alto' },
        { cuando: '8:15 a. m., con el cambio', titulo: 'Toma la cápsula en el cultivo', texto: 'Queda entre media hora y una hora antes de comer [5].', tono: 'bien' },
        { cuando: '9:00 a. m., con el cambio', titulo: 'Desayuna', texto: 'Las bombas se encienden y el medicamento las está esperando.', tono: 'bien' },
      ],
    },
    {
      tipo: 'grafico',
      despuesDe: 4,
      titulo: 'Un miligramo de cada IBP, comparado con uno de omeprazol',
      alt: 'Gráfico de barras de potencia relativa: pantoprazol 0,23, lansoprazol 0,90, omeprazol 1, esomeprazol 1,60 y rabeprazol 1,82.',
      eje: 'Potencia por miligramo, con el omeprazol como 1',
      barras: [
        { etiqueta: 'Pantoprazol', valor: 0.23, rotulo: '0,23', tono: 'normal' },
        { etiqueta: 'Lansoprazol', valor: 0.9, rotulo: '0,90', tono: 'normal' },
        { etiqueta: 'Omeprazol', valor: 1, rotulo: '1,00', tono: 'bien' },
        { etiqueta: 'Esomeprazol', valor: 1.6, rotulo: '1,60', tono: 'normal' },
        { etiqueta: 'Rabeprazol', valor: 1.82, rotulo: '1,82', tono: 'normal' },
      ],
      referencia: { valor: 1, texto: 'Omeprazol' },
      nota: 'Es potencia por miligramo, no calidad. Un IBP menos potente se formula en más miligramos. 40 mg de pantoprazol equivalen a unos 9 mg de omeprazol.',
      fuente: 'Guía del Colegio Americano de Gastroenterología, 2022 [5].',
    },
    {
      tipo: 'tabla',
      despuesDe: 5,
      titulo: 'Interacciones de un IBP: qué hacer',
      alt: 'Tabla con seis medicamentos o grupos, qué ocurre al combinarlos con un inhibidor de la bomba de protones y la acción recomendada.',
      columnas: ['Se combina con', 'Qué pasa', 'Qué haces'],
      filas: [
        ['Clopidogrel', 'Con omeprazol y esomeprazol se activa menos [7]', 'Propón otro IBP, como pantoprazol. No suspendas ninguno por tu cuenta'],
        ['Atazanavir', 'Su absorción se desploma [7]', 'Llama hoy a quien formula. No sirve separar horas'],
        ['Ketoconazol o itraconazol en cápsulas', 'Se disuelven mal sin ácido [7]', 'Consulta otra presentación u otro antifúngico'],
        ['Micofenolato mofetilo', 'Baja su exposición; con la forma entérica no se vio [7]', 'Avisa al equipo de trasplante'],
        ['Metotrexato en dosis altas', 'Puede eliminarse más lento [9]', 'Pregunta si el IBP se suspende antes del ciclo'],
        ['Rifampicina', 'Acelera el metabolismo del IBP [2]', 'Espera menos efecto y avisa'],
      ],
      nota: 'La advertencia de metotrexato viene de dosis de cáncer. Con las dosis semanales de artritis el dato es mucho más débil: se avisa y se vigila.',
    },
    {
      tipo: 'clave',
      variante: 'idea',
      despuesDe: 3,
      titulo: 'Cambia la palabra',
      texto: 'Deja de decir «en ayunas». Di «entre media hora y una hora antes de desayunar». Y si la persona trabaja de noche, cambia «desayunar» por la primera comida de su día.',
    },
  ],

  pausas: [
    {
      despuesDe: 2,
      objetivo: 1,
      pregunta: 'Una persona tomó omeprazol ayer por primera vez y hoy dice que no le sirvió. ¿Qué le explicas?',
      opciones: [
        { texto: 'Que su cuerpo lo gasta muy rápido y necesita una dosis doble desde hoy.', correcta: false, retro: 'Podría pasar, pero un solo día no permite saberlo. Primero hay que darle tiempo y revisar la hora.' },
        { texto: 'Que la primera dosis traba solo una parte de las bombas y el efecto crece en varios días.', correcta: true, retro: 'Exacto. Cada día atrapa bombas que el anterior estaban dormidas. Mientras tanto se le puede ofrecer un alivio corto.' },
        { texto: 'Que probablemente la cubierta falló y conviene masticar la cápsula para que actúe antes.', correcta: false, retro: 'Masticarla rompe el abrigo de los gránulos. El ácido destruiría el medicamento antes de que se absorba.' },
      ],
    },
    {
      despuesDe: 3,
      objetivo: 2,
      pregunta: 'Un vigilante trabaja de noche, duerme de siete de la mañana a dos de la tarde y almuerza a las tres. ¿Cuándo se toma su IBP?',
      opciones: [
        { texto: 'A las seis de la mañana, porque la caja dice que es en ayunas.', correcta: false, retro: 'A esa hora se va a dormir. No habrá comida hasta las tres, y el medicamento se pierde.' },
        { texto: 'A las siete de la noche, antes de salir para el turno.', correcta: false, retro: 'Solo serviría si en ese momento fuera a comer. Lo que manda es la comida, no el reloj.' },
        { texto: 'A las dos y cuarto de la tarde, antes de su primera comida.', correcta: true, retro: 'Así es. Su mañana empieza a las dos. El IBP sigue a la comida, no al sol.' },
      ],
    },
    {
      despuesDe: 5,
      objetivo: 4,
      pregunta: 'Un hombre toma clopidogrel desde un infarto y le formularon omeprazol para proteger el estómago. ¿Qué haces?',
      opciones: [
        { texto: 'Llamas a quien formula y propones cambiar el omeprazol por pantoprazol.', correcta: true, retro: 'Mantienes las dos protecciones y evitas la pareja que más estorba. Esa es una intervención completa.' },
        { texto: 'Le dices que no reclame el omeprazol, porque le puede causar otro infarto.', correcta: false, retro: 'El ensayo no mostró más infartos, y sin protector sube el riesgo de sangrado. Lo dejarías peor.' },
        { texto: 'Le explicas que tome uno por la mañana y el otro por la noche para separarlos.', correcta: false, retro: 'Se probó con doce horas de diferencia y la interacción seguía. El efecto sobre la enzima dura más que eso.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 4, titulo: 'Compara las moléculas', texto: 'Mira la dosis y el metabolismo del esomeprazol y piensa por qué depende menos de la enzima.', boton: 'Ver esomeprazol', ruta: '/vademecum/esomeprazol' },
    { titulo: 'Un corazón y un estómago a la vez', texto: 'Una persona sale de un infarto con varios medicamentos. Revisa cómo se protege sin restar.', boton: 'Resolver el caso', ruta: '/casos-clinicos/sindrome-coronario-agudo' },
  ],

  ejemploResuelto: {
    titulo: 'Antes de doblar la dosis',
    enunciado: 'Una mujer de 38 años lleva seis semanas con lansoprazol de 30 mg y sigue con ardor cuatro días por semana. Trae una fórmula nueva con dos cápsulas al día. Lo toma por la noche, al apagar la luz, porque así no se le olvida. No tiene señales de alarma y no toma nada más.',
    pasos: [
      { titulo: 'Revisa la hora', accion: 'Lo toma al acostarse, dos horas después de comer.', porque: 'A esa hora hay pocas bombas encendidas. El medicamento pasa casi sin trabajar.' },
      { titulo: 'Revisa el tiempo', accion: 'Seis semanas son suficientes para juzgarlo, si la hora hubiera sido la correcta.', porque: 'Un tratamiento mal tomado no ha fallado. Todavía no se ha probado.' },
      { titulo: 'Llama', accion: 'Le cuentas a quien formula la hora de la toma y propones pasar la misma cápsula a media hora antes del desayuno, con revisión en dos semanas.', porque: 'Es posible que no necesite el doble. Más dosis significa más costo y más exposición.' },
      { titulo: 'Resuelve el olvido', accion: 'Buscan juntas un ancla: la cápsula vive al lado del cepillo de dientes, y el café se prepara después.', porque: 'La tomaba de noche por no olvidarla. Si no le das otro truco, volverá a la noche.' },
    ],
    conclusion: 'La dosis doble puede hacer falta algún día. Hoy lo que faltaba era una hora.',
  },

  practica: {
    titulo: 'El que cambió de caja',
    objetivo: [1, 3],
    enunciado: 'Rubén, de 52 años, iba muy bien con esomeprazol de 40 mg. En el último despacho no había, y le entregaron pantoprazol de 40 mg. Lo toma igual que siempre, media hora antes del desayuno. A las tres semanas volvió el ardor. Dice que «los dos dicen cuarenta, así que debe ser que me empeoré».',
    preguntas: ['¿Por qué los dos cuarenta no son iguales?', '¿Qué le propones y a quién llamas?'],
    pistas: ['Vuelve al gráfico de potencia por miligramo.', 'Multiplica: 40 por 1,60 y 40 por 0,23. ¿Cuánto da cada uno en omeprazol?', 'El cambio lo hizo el despacho. ¿Quién debe saberlo?'],
    solucion: [
      'Cuarenta de esomeprazol equivalen a unos 64 mg de omeprazol. Cuarenta de pantoprazol, a unos 9. Bajó mucho la potencia sin que nadie se lo dijera [5].',
      'No se empeoró por capricho. Se le explica con calma, para que no se asuste ni duplique la dosis por su cuenta.',
      'Se llama a quien formula para volver a la molécula anterior o ajustar la dosis. Y se deja nota en la farmacia: cambiar de IBP no es cambiar de color de caja.',
    ],
  },

  caso: {
    titulo: 'La sonda de don Luis',
    objetivo: [1, 4],
    contexto: 'En un hogar geriátrico, don Luis se alimenta por sonda. La auxiliar muele los gránulos del omeprazol, los mezcla con agua y los pasa. Lleva un mes así y sigue con molestias. Te preguntan si hay que subir la dosis.',
    pregunta: '¿Qué recomiendas?',
    opciones: [
      { texto: 'Subir la dosis al doble, para compensar lo que se pierde en la sonda.', correcta: false, retro: 'El doble de algo que se destruye sigue siendo poco. El problema no es la cantidad.' },
      { texto: 'Dejar de moler y cambiar a una presentación que se pueda dar por sonda.', correcta: true, retro: 'Moler rompió la protección. Hay presentaciones y preparaciones para sonda: se escoge una con el equipo y se escribe cómo darla.' },
      { texto: 'Mezclar los gránulos molidos con leche, para que no tapen la sonda.', correcta: false, retro: 'La leche no repone el abrigo. Además, los gránulos molidos ya quedaron expuestos.' },
    ],
  },

  errores: [
    { error: 'Escribir «en ayunas» y nada más.', correccion: 'Escribe la hora según el primer bocado: entre media hora y una hora antes [5].' },
    { error: 'Doblar la dosis sin preguntar cómo se toma.', correccion: 'Primero la hora, después los días que lleva y después la molécula. La dosis va de última.' },
    { error: 'Quitar el protector a quien toma clopidogrel.', correccion: 'Se cambia por uno que interfiera menos. Sin protección hay más sangrados [8].' },
    { error: 'Moler los gránulos o masticar la cápsula.', correccion: 'Se abren algunas cápsulas, pero los gránulos se tragan enteros [3].' },
    { error: 'Pensar que 40 mg de un IBP equivalen a 40 mg de otro.', correccion: 'La potencia por miligramo cambia hasta casi ocho veces entre ellos. Confirma la equivalencia antes de cambiar.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué el IBP dura todo el día si se va de la sangre en dos horas?', respuesta: 'Porque se pega a la bomba para siempre. El efecto termina cuando el cuerpo fabrica bombas nuevas.' },
    { objetivo: 1, pregunta: '¿Por qué hay que comer después de tomarlo?', respuesta: 'Porque solo atrapa bombas encendidas, y comer es lo que las enciende.' },
    { objetivo: 2, pregunta: '¿Qué pregunta le haces a alguien que toma el IBP y no mejora?', respuesta: '«¿A qué hora se come el primer bocado?». Con eso sabes si la cápsula llega a tiempo.' },
    { objetivo: 3, pregunta: '¿Qué le pasa al omeprazol en quien metaboliza ultrarrápido?', respuesta: 'Se elimina antes de trabajar bien. La propuesta de CPIC es empezar con el doble.' },
    { objetivo: 4, pregunta: '¿Cuáles son las dos preguntas para ordenar las interacciones?', respuesta: 'Si el otro medicamento necesita ácido para disolverse y si usa la misma enzima.' },
  ],

  resumen: [
    'El IBP viaja abrigado, se absorbe en el intestino y llega por la sangre a la bomba. Ahí se pega y no la suelta.',
    'Se toma **entre media hora y una hora antes de comer** [5]. «En ayunas» no basta si el desayuno llega horas después.',
    'El efecto crece en varios días. Antes de doblar la dosis se revisan la hora, los días y la molécula.',
    'Llama cuando haya clopidogrel con omeprazol, atazanavir, antifúngicos en cápsula, micofenolato o metotrexato en dosis altas.',
  ],

  referencias: [
    STRAND, CPIC, ADAMIAK, GRIMM, ACG, AREVALO, WEDEMEYER, BHATT,
    SANTUCCI,
  ],

  keywords: [
    'inhibidores de la bomba de protones', 'IBP', 'omeprazol en ayunas', 'hora de tomar omeprazol', 'CYP2C19', 'omeprazol y clopidogrel', 'esomeprazol',
    'pantoprazol equivalencia', 'interacciones del omeprazol', 'cubierta entérica', 'metotrexato e IBP', 'atazanavir',
  ],
};
