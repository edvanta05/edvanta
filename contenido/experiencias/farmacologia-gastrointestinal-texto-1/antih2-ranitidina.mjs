/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: You 2023, Joung 2022, Gao 2021, Sedlo 2021, Hungin 2026,
 *     Strand 2017 y Beers 2023 (delirium y función renal), y los artículos de
 *     las imágenes, Harris 2020 y George 2019;
 *   resumen: Florian 2021, Abe 2020 y Yoshimoto 1994.
 *
 * No se pudo abrir: el sitio del INVIMA. Por eso la clase no da número, fecha
 * ni alcance de las alertas colombianas de 2020. Dice dónde se leen y qué
 * mirar en ellas. Tampoco afirma qué antiH2 tiene registro vigente hoy.
 *
 * Donde las fuentes difieren, se dice: el estudio multinacional no vio más
 * cáncer (HR 1,04), pero en Asia salió un aumento pequeño (HR 1,09).
 *
 * Hungin 2026 fue financiado por Reckitt, fabricante de un alginato.
 *
 * Las ratas de la imagen recibieron 10 mg de NDMA por kilo, tres días por
 * semana. El límite son 96 ng al día: en 60 kg, 1,6 ng por kilo. Son unos seis
 * millones de veces más.
 *
 * Cálculos propios: 116 ppm entre 0,32 ppm son unas 360 veces el límite;
 * 18 entre 0,32, unas 56. 4,5 % (9.770 de 217.406) contra 4,4 % (9.521).
 */
import {
  ABE20, BEERS, FLORIAN, GAO, GEORGE, HARRIS, HUNGIN, JOUNG, SEDLO, STRAND, YOSHIMOTO,
  YOU,
} from './fuentes.mjs';

export default {
  titulo: 'AntiH2 y el retiro de la ranitidina por NDMA: alertas INVIMA 2020',
  estiloCitas: 'vancouver',
  duracion: 23,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Hoy hay una historia de detectives. Un medicamento que estuvo casi cuarenta años en los botiquines desapareció en unos meses, y mucha gente se quedó con la caja y con la duda. Vamos a averiguar qué pasó, qué tan grave fue y qué se usa ahora.',
  },
  objetivo: 'Vas a poder responder sin susto y sin evasivas a quien tomó ranitidina durante años, y vas a saber usar bien el antiH2 que quedó.',
  gancho: {
    titulo: 'La caja del estante de arriba',
    texto: 'Ninfa tiene una tienda de anzuelos y nailon a la orilla del río, en Magangué. Buscando una factura encontró una caja de ranitidina de 2019. Estaba en un estante de lata, pegada al techo de zinc, donde al mediodía no se aguanta la mano. La tomó doce años, primero con fórmula y después por costumbre. Se la quitaron de un día para otro y nadie le dijo por qué. Ahora llega con la caja en una bolsa y tres preguntas en fila: «¿Esto me va a dar cáncer?». «¿Todavía sirve?». «¿Y entonces qué me tomo?».',
  },

  ilustraciones: [
    {
      tipo: 'foto',
      despuesDe: 0,
      src: '/img/fotos/servicio-farmaceutico-recepcion.webp',
      ancho: 1200,
      alto: 800,
      alt: 'Tres personas de un servicio farmacéutico revisan cajas de medicamentos con un lector de códigos y una tableta.',
      pie: 'Un retiro del mercado se vive así: caja por caja, lote por lote. Y después alguien tiene que explicarlo.',
    },
    {
      tipo: 'revista',
      despuesDe: 1,
      src: '/img/clases/ulcera-de-duodeno-que-sangra.webp',
      ancho: 700,
      alto: 553,
      alt: 'Endoscopia del comienzo del intestino con una zona abultada y roja que sangra un poco.',
      pie: 'Una úlcera en el duodeno de una mujer de 70 años, que había sangrado. Al mes de tomar un antisecretor ya estaba cerrada. Debajo había además un tumor pequeño, que se halló con otro examen [6]. Cerrar la herida no siempre explica por qué se abrió.',
      credito: {
        fuente: 'Harris PS, Romano J, Russ KB, et al. Ochsner J. 2020;20(2):236–8, figura 1',
        url: 'https://doi.org/10.31486/toj.18.0167',
        licencia: 'CC BY 4.0',
        cambios: 'Sin cambios en la figura; se convirtió a formato web.',
      },
    },
    {
      tipo: 'revista',
      despuesDe: 2,
      src: '/img/clases/higado-de-rata-con-ndma.webp',
      ancho: 657,
      alto: 478,
      alt: 'Cuatro cortes de hígado vistos al microscopio, de color violeta; en los tres últimos aparecen bandas azules cada vez más largas.',
      pie: 'Por qué la NDMA preocupa. Son hígados de rata: arriba a la izquierda uno sano, y en los otros, cicatrices azules que crecen en tres semanas. Recibieron dosis enormes, inyectadas, millones de veces mayores que las del límite diario en personas [8]. No es lo que hace una tableta.',
      credito: {
        fuente: 'George J, Tsutsumi M, Tsuchishima M. Sci Rep. 2019;9:708, figura 2',
        url: 'https://doi.org/10.1038/s41598-018-37516-4',
        licencia: 'CC BY 4.0',
        cambios: 'Sin cambios en la figura; se convirtió a formato web.',
      },
    },
  ],

  activacion: [
    { pregunta: '¿Qué crees que falló: la molécula, la fábrica o el bodegaje?', respuesta: 'Un poco de las tres, y ahí está lo interesante. La molécula es inestable y con el calor y el tiempo se degrada. En la lectura vas a ver cuánto pesa cada una.' },
    { pregunta: 'La NDMA también está en el agua, en el humo y en las carnes ahumadas. ¿Entonces por qué retirar un medicamento por eso?', respuesta: 'Porque a un medicamento se le exige más que a un asado. Se toma todos los días, por años, y había otras opciones sin ese problema.' },
  ],

  objetivos: [
    'Explicar qué es la NDMA y cómo terminó en la ranitidina.',
    'Interpretar lo que se sabe sobre ranitidina y cáncer sin alarmar ni minimizar.',
    'Usar la famotidina con sus límites: la hora, la tolerancia y el riñón.',
    'Buscar y leer una alerta sanitaria en la fuente oficial antes de citarla.',
  ],

  conceptos: [
    { icono: 'Lock', termino: 'AntiH2', definicion: 'Medicamento que le tapa el oído a la histamina en la célula parietal. La ranitidina y la famotidina son de esa familia [1].' },
    { icono: 'FlaskConical', termino: 'NDMA', definicion: 'Una nitrosamina. Se clasifica como probable carcinógeno humano, y también aparece en alimentos como las carnes asadas o ahumadas [2].' },
    { icono: 'Gauge', termino: 'Límite aceptable', definicion: 'Lo que se considera razonable ingerir cada día durante toda la vida. Para la NDMA son 96 nanogramos [2].' },
    { icono: 'Thermometer', termino: 'Estabilidad', definicion: 'La capacidad de un medicamento de seguir siendo él mismo hasta la fecha de vencimiento, si se guarda como dice la caja.' },
    { icono: 'LineChart', termino: 'Taquifilaxia', definicion: 'Pérdida rápida del efecto por uso seguido. En los antiH2 puede notarse desde los tres a cinco días [3].' },
  ],

  mapa: {
    centro: 'La historia de la ranitidina',
    ramas: [
      { titulo: 'Qué apareció', icono: 'FlaskConical', nodos: ['NDMA', 'Probable carcinógeno', 'Límite de 96 nanogramos'] },
      { titulo: 'Por qué', icono: 'Thermometer', nodos: ['Molécula inestable', 'Calor y humedad', 'Tiempo'] },
      { titulo: 'Qué tan grave', icono: 'Scale', nodos: ['Sin aumento claro de cáncer', 'Seguimiento corto', 'Precaución razonable'] },
      { titulo: 'Qué quedó', icono: 'Pill', nodos: ['Famotidina', 'De noche rinde más', 'Ajuste por riñón'] },
      { titulo: 'Qué hago', icono: 'ClipboardCheck', nodos: ['No usar la caja vieja', 'Leer la alerta oficial', 'Revisar si aún necesita algo'] },
    ],
  },

  secciones: [
    {
      titulo: 'Antes de la mala noticia, un buen medicamento',
      parrafos: [
        'La ranitidina salió al mercado en 1983 y cambió la vida de mucha gente [4]. Antes de los antiH2, una úlcera podía terminar en cirugía. Con una pastilla dos veces al día, muchas se trataban en la casa.',
        'Actúa donde ya sabes: le tapa el oído a la histamina. Por eso brilla de noche, cuando la histamina manda, y se queda corta con la comida. También tiene una virtud que los IBP no tienen. No espera varios días para rendir. La famotidina, su prima, empieza a subir el pH en una media hora y puede durar hasta doce [1].',
        'Y tiene un defecto conocido. Se cansa pronto. Con uso diario pierde fuerza en la primera semana. Por eso en la escalera de los antisecretores quedó un escalón por debajo, pero nunca dejó de venderse. Era barata, estaba en todas partes y casi nadie le tenía miedo. En Estados Unidos se formulaba más de catorce millones de veces al año [5].',
      ],
    },
    {
      titulo: 'El hallazgo que nadie buscaba',
      parrafos: [
        'La historia no empieza en el estómago. Empieza en la presión arterial. En junio de 2018 se descubrió que algunos lotes de valsartán traían una impureza que no debía estar ahí. Era una nitrosamina llamada **NDMA**, y venía de un cambio en la forma de fabricarlo [7].',
        'Cuando los laboratorios aprendieron a buscarla, empezaron a mirar en otras cajas. En septiembre de 2019 la encontraron en la ranitidina. En abril de 2020 la agencia de Estados Unidos pidió retirar todas las presentaciones, y la agencia europea recomendó suspenderla [5]. Un medicamento con casi cuarenta años de historia se fue en siete meses.',
        '¿Y en Colombia? El INVIMA publicó sus propias comunicaciones, que son las que dan nombre a esta clase. Aquí hay una lección de oficio. **Una alerta no se cita de memoria ni de una captura de pantalla.** Se abre en la página del INVIMA y se leen cuatro cosas: la fecha, el producto, las presentaciones que cubre y lo que ordena hacer. Una alerta puede hablar de tabletas y no de ampollas, o cambiar a los pocos meses. Si vas a escribirla en un informe, copia el número desde la fuente.',
      ],
    },
    {
      titulo: 'El culpable estaba adentro',
      parrafos: [
        'Con el valsartán, el problema era de fábrica. Cambiaron el proceso y se resolvió. Con la ranitidina apareció algo más incómodo: **la propia molécula, al degradarse, puede formar NDMA**.',
        'Un grupo japonés guardó tabletas de dos marcas a 40 grados y con mucha humedad. Son las condiciones que se usan para apurar el envejecimiento de un medicamento. En ocho semanas la NDMA de una marca pasó de 0,19 a 116 partes por millón. El límite es 0,32. La otra marca llegó a 18 [9]. En la primera, unas 360 veces lo permitido.',
        'Ahora piensa en el estante de Ninfa. Zinc, mediodía, río. No hace falta un laboratorio para imitar esas condiciones. No sabemos cuánta NDMA tiene su caja, y sin medirla nadie lo sabe. Pero su segunda pregunta ya tiene respuesta: esa caja no se toma. Ni una.',
        'Aquí se entiende por qué no bastó con sacar los lotes malos. Un lote podía salir limpio de la fábrica y dañarse en el camino: en la bodega, en el camión, en la guantera de un carro o en un baño con vapor. Ningún químico farmacéutico puede vigilar el estante de cada casa. Cuando el defecto viaja dentro de la molécula, el lote deja de ser la unidad que importa.',
        'Faltaba otra sospecha. ¿Y si la NDMA se formaba dentro del cuerpo, al tocar el ácido? Un experimento la vio aparecer en un tubo de ensayo, pero con una cantidad de nitrito que ningún estómago tiene [4]. Después dieron 300 miligramos a 18 voluntarios sanos y midieron la orina de un día entero. No encontraron más NDMA que con placebo [10]. Fueron pocos y sanos. Aun así, la pista apunta más al armario que al estómago.',
      ],
    },
    {
      titulo: '«¿Me va a dar cáncer?»',
      parrafos: [
        'Es la primera pregunta de Ninfa, y merece una silla antes que una respuesta.',
        'Un grupo internacional juntó datos de más de un millón de personas de Europa, Asia y Estados Unidos. Comparó a quienes usaron ranitidina con quienes usaron otros antiH2. La comparación es buena, porque son personas con la misma clase de problema. Con más de 217.000 parejas parecidas, tuvo cáncer el 4,5 % de un lado y el 4,4 % del otro [5]. En Corea, otro estudio llegó a lo mismo [2].',
        'Hay dos peros y hay que decirlos. En las bases de datos de Asia sí apareció un aumento pequeño, de alrededor del 9 % [5]. Y el seguimiento fue de pocos años, cuando un cáncer puede tardar décadas. Así que nadie puede prometer un cero.',
        'Entonces, ¿por qué la retiraron, si no se ve el daño? Porque las autoridades no esperan a contar enfermos. Había una impureza peligrosa, crecía con el tiempo y existían reemplazos. **Con esas tres cosas juntas, dejarla en venta no tenía defensa.** Retirar no significa que todo el que la tomó esté enfermo. Significa que ya nadie más tenía por qué correr ese riesgo.',
        'A Ninfa se le puede decir así: «En los estudios grandes, quienes la tomaron no tuvieron claramente más cáncer que quienes tomaron otras parecidas. No necesita exámenes especiales por eso. Lo que sí le toca son los controles de su edad, como a cualquiera».',
      ],
    },
    {
      titulo: 'Lo que quedó, y cómo usarlo bien',
      parrafos: [
        'En muchos países la **famotidina** quedó como el único antiH2 de venta libre [1]. Aquí confirma en el registro sanitario qué hay disponible y con qué presentaciones, porque eso cambia.',
        'Sirve para molestias ocasionales, para una noche difícil o antes de una comida que ya sabes cómo va a terminar. Se toma unos treinta minutos antes. Lo que no hace es resolver un ardor de todos los días por meses, porque se cansa.',
        'Hay un paciente al que no se le entrega sin mirar dos veces: la persona mayor con el riñón cansado. La famotidina sale por el riñón. Si no sale, se acumula y llega al cerebro. Se describió en dos personas en diálisis que terminaron confundidas y con convulsiones [11]. Los criterios de Beers piden bajar la dosis cuando la depuración está por debajo de 50, y evitar los antiH2 en quien tiene delirium o está en riesgo [12]. **Un abuelo que «de pronto se perdió» puede tener la respuesta en el pastillero.**',
        'Queda la tercera pregunta de Ninfa. «¿Y entonces qué me tomo?». La química farmacéutica le contestó con otra: «¿Y todavía le arde?». Ninfa se quedó mirando el río. Cuando le quitaron la ranitidina estuvo dos semanas mal. Luego se le pasó. Desde entonces solo le molesta cuando come mojarra frita de noche.',
        'Doce años tomándola, y al final no necesitaba reemplazo. Necesitaba que alguien se lo preguntara. Dejó la caja en el punto de recolección de medicamentos vencidos. Ni a la basura ni al agua. Se llevó un papel con dos señales para consultar y salió a abrir la tienda.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'linea_de_tiempo',
      despuesDe: 2,
      titulo: 'De la primera sospecha al retiro',
      alt: 'Línea de tiempo desde 1983, cuando se aprueba la ranitidina, hasta 2023, cuando se publica el estudio grande de cáncer.',
      hitos: [
        { cuando: '1983', titulo: 'Llega la ranitidina', texto: 'Se vuelve uno de los antisecretores más usados del mundo [4].', tono: 'normal' },
        { cuando: 'Junio de 2018', titulo: 'Aparece NDMA en el valsartán', texto: 'Venía del proceso de fabricación. Se aprende a buscarla [7].', tono: 'alerta' },
        { cuando: 'Septiembre de 2019', titulo: 'La encuentran en la ranitidina', texto: 'La agencia de Estados Unidos lo anuncia y la europea abre una revisión [5,7].', tono: 'alerta' },
        { cuando: 'Abril de 2020', titulo: 'Se pide su retiro', texto: 'Estados Unidos solicita retirarla y Europa recomienda suspenderla [5].', tono: 'alto' },
        { cuando: '2020', titulo: 'Colombia', texto: 'Las comunicaciones del INVIMA se consultan en su página oficial: fecha, producto y presentaciones.', tono: 'alto' },
        { cuando: '2023', titulo: 'Más de un millón de personas estudiadas', texto: 'No se ve un aumento claro de cáncer frente a otros antiH2 [5].', tono: 'bien' },
      ],
    },
    {
      tipo: 'grafico',
      despuesDe: 4,
      titulo: 'Cáncer en quienes tomaron ranitidina y en quienes tomaron otro antiH2',
      alt: 'Gráfico de barras: 4,5 por ciento de casos de cáncer con ranitidina y 4,4 por ciento con otros antiH2, en grupos de 217.406 personas parecidas.',
      eje: 'Personas con cáncer durante el seguimiento, en porcentaje',
      barras: [
        { etiqueta: 'Con ranitidina', valor: 4.5, rotulo: '4,5 %: 9.770 personas', tono: 'normal' },
        { etiqueta: 'Con otro antiH2', valor: 4.4, rotulo: '4,4 %: 9.521 personas', tono: 'normal' },
      ],
      nota: 'Cuatro bases de datos, 217.406 personas en cada grupo. Razón de riesgo de 1,04, con intervalo de 0,97 a 1,12: compatible con que no haya diferencia. Dos de las cuatro bases sí mostraron un aumento pequeño.',
      fuente: 'You y colaboradores, 2023, análisis principal [5].',
    },
    {
      tipo: 'tabla',
      despuesDe: 5,
      titulo: 'Famotidina: cuándo sí y cuándo pensarlo',
      alt: 'Tabla con situaciones frecuentes en la farmacia y la recomendación sobre el uso de famotidina en cada una.',
      columnas: ['Situación', 'Qué haces', 'Por qué'],
      filas: [
        ['Ardor ocasional de noche', 'Puede servir', 'De noche manda la histamina'],
        ['Antes de una comida que sienta mal', 'Unos 30 minutos antes', 'Empieza a actuar en ese tiempo [1]'],
        ['Ardor diario hace semanas', 'Consulta médica', 'Pierde efecto pronto y falta un diagnóstico'],
        ['Persona mayor con riñón enfermo', 'Llama: dosis menor si la depuración es menor de 50 [12]', 'Se acumula y puede confundir'],
        ['Persona hospitalizada con delirium', 'Propón evitarla [12]', 'Puede empeorarlo'],
        ['Toma ketoconazol o itraconazol', 'Consulta antes de entregar', 'Al subir el pH se absorben menos [1]'],
      ],
    },
    {
      tipo: 'clave',
      variante: 'alerta',
      despuesDe: 3,
      titulo: 'La caja vieja no es una reserva',
      texto: 'Si alguien guarda ranitidina «por si acaso», pídele que la entregue en un punto de recolección de medicamentos. El calor y el tiempo aumentan la impureza, y no se nota en el color ni en el olor.',
    },
  ],

  pausas: [
    {
      despuesDe: 3,
      objetivo: 1,
      pregunta: '¿Qué hace distinta a la ranitidina del valsartán en esta historia?',
      opciones: [
        { texto: 'Que la ranitidina puede formar NDMA al degradarse, aun si se fabricó bien.', correcta: true, retro: 'Por eso no bastaba con corregir el proceso. El tiempo y el calor seguían haciendo su parte.' },
        { texto: 'Que el valsartán tenía una impureza y la ranitidina tenía una dosis equivocada.', correcta: false, retro: 'No fue la dosis. En los dos se encontró la misma impureza, con orígenes distintos.' },
        { texto: 'Que la ranitidina se convierte en NDMA en el estómago de casi todas las personas.', correcta: false, retro: 'Se sospechó y se buscó. En voluntarios sanos no apareció más NDMA en la orina que con placebo.' },
      ],
    },
    {
      despuesDe: 4,
      objetivo: 2,
      pregunta: 'Un señor que tomó ranitidina diez años pide «una biopsia por si acaso». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que se tranquilice del todo, porque está demostrado que es imposible que le pase algo.', correcta: false, retro: 'Eso promete más de lo que se sabe. El seguimiento fue de pocos años y en Asia hubo una señal pequeña.' },
        { texto: 'Que sí, que cuanto antes, porque tomó un carcinógeno durante diez años.', correcta: false, retro: 'La alarma no corresponde a los datos. Y una biopsia sin motivo también tiene riesgos.' },
        { texto: 'Que los estudios no muestran un aumento claro, y que siga los controles de su edad.', correcta: true, retro: 'Es cierto, es concreto y no promete un cero. Si tiene síntomas de alarma, la conversación cambia y se remite.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 2, titulo: 'Ponte a prueba con la calidad', texto: 'Impurezas, estabilidad y retiros del mercado, en preguntas cortas.', boton: 'Examen de calidad', ruta: '/examenes/examen-de-calidad-farmaceutica' },
    { titulo: 'De la alerta al reporte', texto: 'Practica cómo se detecta, se evalúa y se reporta un problema de seguridad.', boton: 'Ir a farmacovigilancia', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],

  ejemploResuelto: {
    titulo: 'Doña Celia se perdió en su propia cocina',
    enunciado: 'Doña Celia tiene 84 años. Hace cinco días le dieron famotidina de 40 mg por la noche para un ardor. Desde anteayer no reconoce a la nieta y habla con la nevera. Su depuración de creatinina es de 28 mL/min. No tiene fiebre. La familia cree que «le llegó el alzhéimer».',
    pasos: [
      { titulo: 'Mira el calendario', accion: 'La confusión empezó tres días después del medicamento nuevo.', porque: 'La demencia no llega en tres días. Un cambio brusco es delirium hasta que se demuestre otra cosa.' },
      { titulo: 'Mira el riñón', accion: 'Con 28 de depuración, la dosis debía ser menor [12].', porque: 'La famotidina se acumula cuando el riñón no la saca, y puede afectar el cerebro.' },
      { titulo: 'Actúa hoy', accion: 'Llamas al médico, propones suspender la famotidina y pides que la valoren el mismo día.', porque: 'El delirium en una persona mayor es una urgencia. Puede haber también una infección u otra causa.' },
      { titulo: 'Cierra el ciclo', accion: 'Reportas la sospecha de reacción adversa y dejas la nota en su historia.', porque: 'Así nadie se la vuelve a formular con la misma dosis en la próxima agriera.' },
    ],
    conclusion: 'No le llegó una enfermedad nueva. Le llegó una dosis que su riñón no podía sacar.',
  },

  practica: {
    titulo: 'El titular de la mañana',
    objetivo: [2, 4],
    enunciado: 'Un compañero comparte en el grupo una imagen: «INVIMA retira del mercado un antiácido famoso. Compártelo con tu familia». No trae fecha, ni número, ni lote. En una hora, seis personas llaman a la farmacia a preguntar por sus sobres.',
    preguntas: ['¿Qué buscas antes de responder?', '¿Qué cuatro datos necesitas de la alerta?', '¿Qué les dices a las seis personas mientras tanto?'],
    pistas: ['La fuente no es la imagen. ¿Dónde vive el documento original?', 'Un retiro puede ser de un lote, de una presentación o de todo el producto.'],
    solucion: [
      'Se abre la página de alertas del INVIMA y se busca por el nombre del producto. Si no aparece, no se repite.',
      'Fecha, producto con su registro, lotes o presentaciones que cubre y lo que ordena hacer.',
      'Se les dice la verdad: «Estamos confirmando. Guarde el sobre, no lo tome hasta que la llamemos y dígame el lote». Se anotan los teléfonos y se devuelve la llamada, aunque sea para decir que era falso.',
    ],
  },

  caso: {
    titulo: 'La fórmula que ya no existe',
    objetivo: [3, 4],
    contexto: 'Llega una fórmula antigua: ranitidina de 150 mg cada 12 horas, por seis meses. Es de un hombre de 58 años con riñón sano. Dice que le arde todos los días, desde hace un año, y que ha bajado tres kilos.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Cambiarla por famotidina en dosis equivalente y despachar los seis meses.', correcta: false, retro: 'Resuelve la caja y no a la persona. Un ardor diario con pérdida de peso no se tapa seis meses.' },
      { texto: 'Explicarle el retiro y remitirlo pronto, porque tiene una señal de alarma.', correcta: true, retro: 'La pérdida de peso cambia todo. Llama a quien formula, cuenta lo que encontraste y no dejes el problema en un reemplazo.' },
      { texto: 'Decirle que ese medicamento da cáncer y que por eso está bajando de peso.', correcta: false, retro: 'No hay cómo afirmarlo y le hace daño. La pérdida de peso necesita un diagnóstico, no una condena.' },
    ],
  },

  errores: [
    { error: 'Decir que la ranitidina «da cáncer».', correccion: 'Di que tenía una impureza que es un probable carcinógeno, y que los estudios no muestran un aumento claro [5].' },
    { error: 'Guardar la caja porque aún no se vence.', correccion: 'La fecha supone un buen almacenamiento. Con calor, la impureza crece [9].' },
    { error: 'Reemplazar ranitidina por famotidina sin preguntar nada más.', correccion: 'Primero, si todavía necesita algo. Después, cómo está el riñón.' },
    { error: 'Citar una alerta sanitaria desde una captura de pantalla.', correccion: 'Ábrela en la página oficial y copia de ahí la fecha, el producto y las presentaciones.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Qué es la NDMA y dónde más se encuentra?', respuesta: 'Una nitrosamina, probable carcinógeno humano. También está en carnes asadas o ahumadas.' },
    { objetivo: 1, pregunta: '¿Qué hizo crecer la NDMA en las tabletas de ranitidina?', respuesta: 'El calor, la humedad y el tiempo. La molécula se degrada y la forma.' },
    { objetivo: 2, pregunta: '¿Qué encontró el estudio de más de un millón de personas?', respuesta: 'Que quienes tomaron ranitidina no tuvieron claramente más cáncer que quienes tomaron otros antiH2. El seguimiento fue corto.' },
    { objetivo: 3, pregunta: '¿Qué miras antes de entregar famotidina a una persona de 80 años?', respuesta: 'La función del riñón y si ha tenido episodios de confusión.' },
    { objetivo: 4, pregunta: '¿Qué cuatro datos se leen en una alerta sanitaria?', respuesta: 'Fecha, producto, lotes o presentaciones que cubre y lo que ordena hacer.' },
  ],

  resumen: [
    'La ranitidina se retiró porque se degrada y forma **NDMA**, un probable carcinógeno. El calor y el tiempo lo empeoran [9].',
    'Los estudios grandes no muestran un aumento claro de cáncer. Tampoco permiten prometer un cero [5].',
    'La famotidina rinde más de noche, se cansa con el uso diario y **se ajusta según el riñón** [12].',
    'Una alerta se lee en la fuente oficial antes de repetirla. Y antes de reemplazar, se pregunta si todavía hace falta.',
  ],

  referencias: [
    HUNGIN, JOUNG, STRAND, GAO, YOU, HARRIS, SEDLO, GEORGE, ABE20, FLORIAN, YOSHIMOTO,
    BEERS,
  ],

  keywords: [
    'ranitidina retirada', 'ranitidina NDMA', 'ranitidina cáncer', 'alerta INVIMA ranitidina', 'famotidina', 'antiH2', 'nitrosaminas en medicamentos',
    'reemplazo de la ranitidina', 'famotidina adulto mayor', 'famotidina riñón', 'estabilidad de medicamentos',
  ],
};
