/**
 * Fuentes abiertas el 22-dic-2026 en PubMed o PubMed Central.
 *
 * Texto completo (entero o las partes que se citan): Vázquez 2024 (financiada por
 * el fabricante), Alqifari 2024, Makuc 2026, Whitley 2023, Purcell 2025, Min 2025,
 * Becker 2026, Richardson 2026, Sawamura 2026, Anderson 2023, Zeng 2023, y los
 * casos Mizumoto 2023, Le 2024 y Mando 2024.
 * Solo el resumen: Urva 2021 (riñón), Urva 2022 (hígado) y Buckley 2025.
 * NO se pudieron abrir: las fichas técnicas (EMA, AEMPS-CIMA, FDA, DailyMed). Las
 * dosis salen de las revisiones citadas.
 * Sin fuente que se pudiera abrir, y por eso fuera de la clase: temperatura de
 * conservación y días que dura fuera de la nevera.
 *
 * Cálculos: gráfico de anticonceptivo, 100 − 59 = 41 y 100 − 21 = 79. Práctica:
 * 3 de marzo + 28 = 31 de marzo; + 28 = 28 de abril; + 28 = 26 de mayo.
 */
export default {
  titulo: 'Ficha: Tirzepatida',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. La tirzepatida llega al mostrador con mucha fama y pocas preguntas. La gente quiere saber cuánto peso va a bajar. Tú, en cambio, vas a mirar las otras cajas que lleva en el bolso, porque ahí está casi todo lo que puede salir mal.',
  },
  objetivo: 'El objetivo de esta clase es que entregues la tirzepatida sabiendo cómo se sube la dosis, qué otros medicamentos hay que revisar y qué señales obligan a parar.',
  gancho: {
    titulo: 'Lo que Lorena no preguntó',
    texto: 'Lorena es abogada, vive en Ibagué y tiene 37 años. Usaba semaglutida de 1 mg y su médica la acaba de pasar a tirzepatida de 2,5. «Me la subieron más del doble», comenta, preocupada. Mientras le explicas que no es así, saca la billetera y del bolso asoman dos cajas. Una es su anticonceptivo de todos los días. La otra es empagliflozina. Lorena paga, da las gracias y pregunta si la inyección duele. Nada más. Pero esas dos cajas del bolso acaban de cambiar de reglas, y nadie se lo ha dicho. ¿Qué tendrías que contarle antes de que cruce la puerta?',
  },
  ilustraciones: [
    { tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811, alt: 'Una mujer mayor y su hija miran juntas una tableta en la mesa de la casa, junto a un pastillero semanal.', pie: 'Las instrucciones que se entienden en familia se cumplen mejor. Anota las fechas de la escalada, no solo la dosis.' },
    { tipo: 'revista', despuesDe: 5, src: '/img/clases/piel-roja-donde-se-inyecto.webp', ancho: 580, alto: 340, alt: 'Piel de la parte baja del abdomen con una zona amplia enrojecida e inflamada.', pie: 'Abdomen de un hombre de 76 años, diez días después de su primera inyección de tirzepatida de 2,5 mg. Antes había usado otro medicamento de la familia sin problema. Suspendió, y la piel se normalizó en un mes.', credito: { fuente: 'Mizumoto J. Cureus. 2023;15(9):e45181, figura 1', url: 'https://doi.org/10.7759/cureus.45181', licencia: 'CC BY 3.0', cambios: 'Recorte de los bordes.' } },
    { tipo: 'revista', despuesDe: 5, src: '/img/clases/ronchas-en-el-antebrazo.webp', ancho: 750, alto: 757, alt: 'Antebrazo con ronchas rojas y elevadas repartidas por la piel.', pie: 'Ronchas en el antebrazo de una mujer de 67 años, unos quince minutos después de su primera dosis. Las tenía por todo el cuerpo y cedieron con antihistamínicos. Había tolerado bien la semaglutida.', credito: { fuente: 'Le TTB, Minh LHN, Devi P, et al. Cureus. 2024;16(1):e51460, figura 3', url: 'https://doi.org/10.7759/cureus.51460', licencia: 'CC BY 4.0', cambios: 'Recorte de los bordes.' } },
    { tipo: 'revista', despuesDe: 5, src: '/img/clases/pancreas-inflamado-en-tomografia.webp', ancho: 750, alto: 750, alt: 'Tomografía del abdomen con una flecha que señala el páncreas inflamado.', pie: 'Tomografía de un hombre de 59 años que pasó de semaglutida a tirzepatida. A los dos días tenía dolor en la boca del estómago y vómito. La flecha señala el páncreas inflamado. Los médicos descartaron otras causas, pero un solo caso no permite calcular el riesgo.', credito: { fuente: 'Mando N, Thomson E, Fowler M, et al. Cureus. 2024;16(12):e76007, figura 1', url: 'https://doi.org/10.7759/cureus.76007', licencia: 'CC BY 4.0', cambios: '' } },
  ],
  activacion: [
    { pregunta: '¿Tiene sentido comparar 1 mg de semaglutida con 2,5 mg de tirzepatida?', respuesta: 'No. Son moléculas distintas, y el número solo sirve dentro de cada una. En la tirzepatida, 2,5 mg es la dosis más baja.' },
    { pregunta: '¿Cómo puede una inyección afectar una pastilla?', respuesta: 'Si el estómago se vacía más despacio, la pastilla se demora en llegar al intestino, que es donde se absorbe.' },
  ],
  objetivos: [
    'Explicar la escalera de dosis de la tirzepatida y por qué no se compara con otras inyecciones por miligramos.',
    'Advertir sobre los anticonceptivos orales y planear las semanas de protección adicional.',
    'Revisar los medicamentos que se vuelven riesgosos al agregarla: insulina, sulfonilureas e inhibidores de SGLT2.',
    'Resolver una dosis olvidada y reconocer las reacciones que obligan a suspender.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'Agonista doble', definicion: 'Un medicamento que imita dos hormonas del intestino, GIP y GLP-1 [1].' },
    { icono: 'Route', termino: 'Dosis de mantenimiento', definicion: 'Aquella en la que la persona se puede quedar. Son tres: 5, 10 y 15 mg [1].' },
    { icono: 'ShieldCheck', termino: 'Método de barrera', definicion: 'El condón es el ejemplo más común. Se suma al anticonceptivo oral durante cuatro semanas [2].' },
    { icono: 'Flame', termino: 'Cetoacidosis con glucosa casi normal', definicion: 'El cuerpo quema grasa sin control y la sangre se acidifica, aunque el glucómetro no marque alto [3].' },
  ],
  mapa: {
    centro: 'Tirzepatida: mira también las otras cajas',
    ramas: [
      { titulo: 'La escalera', icono: 'Route', nodos: ['2,5 mg: solo para empezar', 'Cada paso, 4 semanas', 'Quedarse en 5, 10 o 15'] },
      { titulo: 'En el bolso', icono: 'Package', nodos: ['Anticonceptivo oral', 'Insulina o sulfonilurea', 'Inhibidor de SGLT2'] },
      { titulo: 'En el calendario', icono: 'CalendarClock', nodos: ['Olvido: hasta 4 días', '3 días entre dosis', 'Embarazo: parar antes'] },
      { titulo: 'En el cuerpo', icono: 'AlertTriangle', nodos: ['Piel roja', 'Ronchas', 'Dolor de estómago fuerte', 'Visión'] },
    ],
  },
  secciones: [
    {
      titulo: '2,5 no es más que 1',
      parrafos: [
        'Lorena cree que le subieron la dosis. Es un malentendido natural, y se resuelve con una comparación. Un dólar es un número mucho más pequeño que cien pesos, y aun así vale más. Con los medicamentos pasa igual: **cada uno tiene su propia moneda**.',
        'La semaglutida imita una hormona del intestino, el GLP-1. La tirzepatida imita dos: esa y otra que se llama GIP [1]. No existe una tabla oficial de equivalencias entre las dos [2]. Quien nunca ha usado esta familia empieza siempre con 2,5 mg. Para quien ya venía con semaglutida de 1 mg, algunos expertos proponen entrar directo en 5 [4]. La médica de Lorena escogió el camino más suave. Los dos son razonables, y los decide quien formula.',
        '¿Y cuándo? Si venía de una inyección semanal, la primera de tirzepatida va siete días después de la última [4]. En otras palabras, el día en que le tocaba. No se usan las dos la misma semana.',
        '¿Vale la pena el cambio? En un ensayo de 40 semanas, la semaglutida de 1 mg bajó la hemoglobina glicosilada 1,9 puntos. La tirzepatida la bajó entre 2 y 2,3, según la dosis [5]. Es una ventaja real, aunque menor de lo que promete la fama. Y el estudio no usó la dosis más alta de semaglutida.',
      ],
    },
    {
      titulo: 'Una escalera con descansos',
      parrafos: [
        'Se aplica debajo de la piel una vez por semana, en el abdomen, el muslo o el brazo [5]. Empieza con **2,5 mg durante cuatro semanas**. Esa dosis no trata: prepara el estómago. Después sube a 5 mg [1].',
        'Ahí hay que detenerse a mirar. Si 5 mg funcionan, la persona se queda. Si no alcanzan, sube de 2,5 en 2,5, con cuatro semanas o más en cada paso, hasta un máximo de 15 [1,4].',
        'Fíjate en este detalle, que evita confusiones en el inventario. Las dosis para quedarse son **5, 10 y 15 mg**. Las de 7,5 y 12,5 son de paso [1]. Si alguien lleva seis meses reclamando 7,5, no es un error grave, pero sí una buena razón para preguntar cuál era el plan.',
        'El riñón y el hígado no obligan a cambiar la dosis. Se estudió en 45 personas con distintos grados de función renal, incluidas algunas en diálisis, y en 32 con diferentes estados del hígado. La cantidad en la sangre fue parecida en todas [6,7]. Eso sí, fue una sola dosis de 5 mg. Lo que cuidamos en ellas es otra cosa: que el vómito y la diarrea no las deshidraten.',
      ],
    },
    {
      titulo: 'La primera caja: el anticonceptivo',
      parrafos: [
        'Volvamos al bolso. La pastilla anticonceptiva se absorbe en el intestino, y para llegar allá tiene que pasar por el estómago. La primera dosis de tirzepatida lo vuelve tan lento que el medicamento llega tarde y llega menos.',
        'Se midió. Con una dosis de 5 mg, el pico del estrógeno de la pastilla cayó un **59 %**, y la cantidad total, un 21 % [8]. No sabemos con exactitud cuántos embarazos puede significar eso. Por prudencia, se recomienda un método que no se tome por la boca, o sumar uno de barrera, **durante cuatro semanas al empezar y otras cuatro después de cada aumento** [2].',
        'Haz la cuenta con Lorena. Cuatro semanas con 2,5 mg y cuatro más al pasar a 5. Son dos meses seguidos con condón, si se queda ahí. Si sigue subiendo, el plazo se alarga con ella. Con el tiempo y la dosis estable, el efecto sobre el estómago se atenúa [2].',
        'Hay otra razón para tomarlo en serio. Al bajar de peso, algunas mujeres que no ovulaban vuelven a hacerlo [2]. Un embarazo no planeado aquí tiene un problema adicional: estos medicamentos están contraindicados durante la gestación. Una revisión propone suspender la tirzepatida **dos meses antes** de buscarlo [9]. Otra habla de un plazo más corto, según la semivida de cada fármaco [2]. Como no coinciden, la fecha se acuerda en consulta.',
        '¿Y en la lactancia? La revisión que buscó datos en leche no encontró **ningún estudio** con tirzepatida [10]. Decir «no se sabe» también es una respuesta profesional.',
      ],
    },
    {
      titulo: 'La segunda caja: cuando comer poco es peligroso',
      parrafos: [
        'La otra caja de Lorena era empagliflozina, un inhibidor de SGLT2. Es una buena combinación para muchas personas. El riesgo aparece un día puntual: **el día que no puede comer**.',
        'Te cuento un caso publicado. Una mujer de 54 años usaba las dos y estaba muy bien controlada. Le dio una gripa, perdió el apetito y siguió con todo, juiciosa. A la semana llegó al hospital con vómito. Su glucosa era de 148 mg/dL, casi normal. Pero tenía una **cetoacidosis** [3].',
        '¿Qué pasó? Una medicina le quitaba el hambre. La otra le sacaba azúcar por la orina. Sin comida y con el cuerpo enfermo, empezó a quemar grasa sin freno. El glucómetro no avisó.',
        'Por eso la instrucción se da antes, no durante la gripa. Si no puede comer o está vomitando, se detienen las dos y se llama. En aquel caso, después de recuperarse, las dos se reiniciaron sin problemas [3].',
        'Hay una combinación más conocida: **insulina o sulfonilurea**. Sola, la tirzepatida casi nunca baja el azúcar de más. Con una sulfonilurea, tuvo hipoglucemia entre el 10 y el 14 % de las personas. Con insulina basal, entre el 14 y el 19 % [1]. En el ensayo con insulina, quienes ya tenían la hemoglobina en 8 % o menos empezaron por reducirla un 20 % [1]. El ajuste lo formula el médico. Tú preguntas si lo hizo.',
      ],
    },
    {
      titulo: 'Lo que se ve y lo que se siente',
      parrafos: [
        'Las molestias más frecuentes ya las conoces: náuseas, diarrea y vómito, sobre todo al subir de dosis. Entre 17 y 22 de cada cien personas sintieron náuseas en el ensayo que la comparó con semaglutida [4]. Comer despacio y poco ayuda, y menos de 6 de cada cien la abandonaron por el estómago [1].',
        'La piel también habla. Una zona roja y caliente donde entró la aguja suele ser una **reacción local**. Se anota, se fotografía y se consulta antes de la siguiente dosis.',
        'Las **ronchas por todo el cuerpo** son otra historia. Es una alergia, y no se aplica más hasta que la valoren. Si además hay hinchazón de la cara o dificultad para respirar, se llama a emergencias. Que alguien haya tolerado la semaglutida no lo protege. En los dos casos que ilustran esta parte, la persona venía de otro medicamento de la misma familia.',
        'Queda el **páncreas**. Al reunir nueve ensayos, la pancreatitis fue rara y no se pudo demostrar un aumento claro. Los problemas de la vesícula sí fueron casi el doble de frecuentes [11]. Un dolor intenso en la parte alta del abdomen, con vómito, no se maneja con un antiácido.',
        '¿Y los ojos? Si ya hay retinopatía, hace falta un control con oftalmología al menos una vez al año, y más seguido si avanza [1]. En un estudio con historias clínicas, la forma más avanzada apareció en el 1,1 % de quienes la usaban y en el 0,5 % de quienes no [12]. Es una asociación, no una prueba.',
      ],
    },
    {
      titulo: 'Cuatro días, tres días y una nevera',
      parrafos: [
        'Faltan las instrucciones que se quedan en la casa. Si olvidó la inyección, tiene **cuatro días** para aplicársela. Pasado ese tiempo, la deja perder y sigue en su fecha [13]. Y entre dos dosis deben quedar al menos **tres días** [14].',
        'Si se le pasaron tres o más inyecciones, no vuelve a su dosis anterior. ¿Desde dónde reinicia? Un grupo de farmacéuticos propone 5 mg [13]. Los investigadores de un ensayo, más prudentes, usan 2,5 [14]. Llévale las dos al médico y que decida con la tolerancia que tuvo esa persona.',
        'Para guardarla, no te confíes de lo que sabes de otras plumas. La temperatura y los días que aguanta fuera de la nevera cambian con cada producto. **Lee la caja y el prospecto delante de la persona**, y escriban juntos la fecha. Mira también si el dispositivo trae una sola dosis o varias, porque eso cambia de un país a otro.',
        'Antes de despedirse, pregunta por cáncer medular de tiroides en la familia. En Estados Unidos es una contraindicación para todo el grupo [4]. También se evita con antecedente de pancreatitis o si el estómago ya se vacía muy lento [4].',
        'Lorena no salió con más dosis, sino con más información. Lleva una hoja con dos fechas: el día que empieza y el día que pasa a 5 mg. Al lado de cada una dice «condón, cuatro semanas». Al final, otra línea: «Si no puedo comer, paro las dos y llamo». Y sí, también contestaste lo de la aguja. **Es corta**, y por primera vez Lorena sonríe.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'El calendario de Lorena con su anticonceptivo oral',
      alt: 'Protección adicional durante cuatro semanas con 2,5 mg y cuatro más al pasar a 5 mg. Si vuelve a subir, se cuentan otras cuatro.',
      hitos: [
        { cuando: 'Semana 1', titulo: 'Empieza con 2,5 mg', texto: 'Suma un método de barrera desde el primer día.', tono: 'alerta' },
        { cuando: 'Semana 5', titulo: 'Pasa a 5 mg', texto: 'Se cuentan otras cuatro semanas de barrera.', tono: 'alerta' },
        { cuando: 'Semana 9', titulo: 'Se queda en 5 mg', texto: 'Ya puede usar solo su anticonceptivo oral.', tono: 'bien' },
        { cuando: 'Si vuelve a subir', titulo: '7,5 mg o más', texto: 'Cuatro semanas más, desde el día del aumento.', tono: 'alerta' },
      ],
      nota: 'No aplica a métodos que no se toman por la boca, como el implante o el dispositivo intrauterino.',
      fuente: 'Makuc y Janić [2].',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Qué le pasa al estrógeno de la pastilla',
      alt: 'Con una dosis de 5 mg de tirzepatida, el pico de etinilestradiol queda en 41 por ciento y la cantidad total en 79 por ciento de lo habitual.',
      eje: 'Porcentaje respecto a tomar el anticonceptivo solo (100 %).',
      barras: [
        { etiqueta: 'Pastilla sola', valor: 100, rotulo: '100 %', tono: 'normal' },
        { etiqueta: 'Pico con tirzepatida', valor: 41, rotulo: '41 %', tono: 'alto' },
        { etiqueta: 'Cantidad total con tirzepatida', valor: 79, rotulo: '79 %', tono: 'alerta' },
      ],
      nota: 'Etinilestradiol tras una sola dosis de 5 mg. No mide embarazos.',
      fuente: 'revisión de Min y colaboradores [8].',
    },
    {
      tipo: 'esquema', despuesDe: 4,
      titulo: 'Cómo se llega a una cetoacidosis con el glucómetro tranquilo',
      alt: 'La tirzepatida quita el hambre, el inhibidor de SGLT2 elimina azúcar por la orina y la enfermedad frena la insulina: el cuerpo quema grasa y aparecen los cuerpos cetónicos.',
      nodos: [
        { dibujo: 'cerebro', titulo: 'Tirzepatida', efecto: 'Menos hambre', texto: 'Entra poca comida, y casi nada de carbohidratos.', tono: 'alerta' },
        { dibujo: 'rinon', titulo: 'Inhibidor de SGLT2', efecto: 'Sale azúcar', texto: 'La orina se lleva glucosa y el glucómetro marca bien.', tono: 'alerta' },
        { dibujo: 'grasa', titulo: 'Gripa o infección', efecto: 'Se quema grasa', texto: 'La insulina no alcanza y suben los cuerpos cetónicos.', tono: 'alto' },
      ],
      resultado: 'Vómito, cansancio y respiración rápida pesan más que un número bonito en el glucómetro.',
      fuente: 'elaborado con Sawamura y colaboradores [3].',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Las otras cajas: qué revisar en cada una',
      alt: 'Anticonceptivos orales, sulfonilureas, insulina, inhibidores de SGLT2, otra inyección de la familia y warfarina, con el riesgo y la conducta.',
      columnas: ['Si también usa', 'El riesgo', 'Lo que haces'],
      filas: [
        ['Anticonceptivo oral', 'Se absorbe menos [8]', 'Barrera 4 semanas al inicio y en cada aumento [2]'],
        ['Sulfonilurea', 'Hipoglucemia en 10 a 14 % [1]', 'Preguntas si le bajaron la dosis'],
        ['Insulina basal', 'Hipoglucemia en 14 a 19 % [1]', 'Preguntas por el ajuste y revisas las mediciones'],
        ['Inhibidor de SGLT2', 'Cetoacidosis si no come [3]', 'Le das el plan para el día de enfermedad'],
        ['Semaglutida o liraglutida', 'Duplicar el mismo efecto', 'Confirmas cuál se suspendió y desde cuándo'],
        ['Warfarina', 'Sus niveles no cambian [8], pero el INR puede subir [4]', 'Pides un control de INR al empezar'],
      ],
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Tirzepatida: resumen para el turno',
      alt: 'Dosis, riñón, hígado, embarazo, lactancia, olvido, reinicio, contraindicaciones y conservación.',
      columnas: ['Dato', 'Respuesta'],
      filas: [
        ['Empezar', '2,5 mg por semana, 4 semanas [1]'],
        ['Seguir', '5 mg. Si no alcanza, subir 2,5 cada 4 semanas o más [1,4]'],
        ['Máximo', '15 mg por semana [1]'],
        ['Riñón', 'Sin ajuste [6]'],
        ['Hígado', 'Sin ajuste [7]'],
        ['Embarazo', 'Contraindicada. Suspender antes, con fecha acordada [2,9]'],
        ['Lactancia', 'Sin datos [10]'],
        ['Olvido', 'Hasta 4 días [13]. Dejar 3 días entre dosis [14]'],
        ['Tres o más dosis perdidas', 'Reiniciar en 2,5 o 5 mg, según el médico [13,14]'],
        ['No usar', 'Alergia. En EE. UU., cáncer medular de tiroides o MEN 2 [4]'],
        ['Conservación', 'La que indique la caja'],
      ],
      nota: 'Uso en diabetes tipo 2. La indicación y las presentaciones en Colombia se confirman en el registro del producto.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'No se aplica la próxima dosis si hubo ronchas',
      texto: 'Las ronchas generales pocos minutos después de la inyección son una alergia. Se consulta antes de volver a usarla. Con hinchazón de labios o falta de aire, es una emergencia.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un hombre lleva cuatro semanas con 2,5 mg. La tolera bien, pero su azúcar casi no ha bajado y quiere dejarla. ¿Qué le explicas?',
      opciones: [
        { texto: 'Que no le funcionó, y debe hablar de otro tratamiento.', correcta: false, retro: 'Todavía no se ha probado. La dosis de 2,5 mg prepara el estómago, no trata la glucosa.' },
        { texto: 'Que aún no ha llegado a la primera dosis de tratamiento.', correcta: true, retro: 'La primera dosis para quedarse es la de 5 mg [1]. Si completó cuatro semanas y la tolera, ese es el paso que sigue en su fórmula.' },
        { texto: 'Que se aplique dos de 2,5 esta semana, para compensar.', correcta: false, retro: 'El cambio de dosis lo formula el médico. Además, entre dos aplicaciones deben quedar tres días.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Una mujer con implante anticonceptivo en el brazo empieza tirzepatida. ¿Necesita condón durante cuatro semanas por esta interacción?',
      opciones: [
        { texto: 'Sí, porque la tirzepatida anula cualquier hormona.', correcta: false, retro: 'No destruye hormonas. Lo que hace es demorar lo que pasa por el estómago.' },
        { texto: 'Sí, pero solo cuando llegue a la dosis de 15 mg.', correcta: false, retro: 'La dosis no es el punto. Lo que importa es por dónde entra el anticonceptivo.' },
        { texto: 'No, porque el implante no pasa por el estómago.', correcta: true, retro: 'La interacción afecta a los que se toman por la boca. El condón sigue siendo útil para prevenir infecciones, que es otro tema.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Ensaya una cetoacidosis', texto: 'Resuelve un caso completo: qué preguntar, qué examen pedir y por qué la glucosa puede engañar.', boton: 'Resolver el caso', ruta: '/casos-clinicos/cetoacidosis-diabetica' },
    { titulo: 'Ten la monografía a un clic', texto: 'La tirzepatida en el vademécum, para confirmar un dato mientras la persona espera.', boton: 'Abrir tirzepatida', ruta: '/vademecum/tirzepatida' },
  ],
  ejemploResuelto: {
    titulo: 'Tulio y las tres de la tarde',
    enunciado: 'Tulio tiene 63 años. Usa insulina glargina de 36 unidades y glimepirida de 4 mg. Hace tres semanas empezó tirzepatida de 2,5 mg. Dice que «está volando», pero hoy a las tres de la tarde se sintió tembloroso y midió 61 mg/dL. Su última hemoglobina glicosilada, de antes de empezar, era de 7,6 %. ¿Cómo lo atiendes?',
    pasos: [
      { titulo: 'Atiende lo de ahora', accion: 'Preguntas cómo está y si ya tomó azúcar de acción rápida. Pides que se mida de nuevo a los quince minutos.', porque: 'Primero se corrige la hipoglucemia. Las causas se buscan después.' },
      { titulo: 'Busca al responsable', accion: 'La tirzepatida sola casi no baja el azúcar de más. La glimepirida y la insulina sí.', porque: 'Al sumarlas, la hipoglucemia aparece en 10 a 19 de cada cien personas, según el acompañante [1].' },
      { titulo: 'Compara con lo que se hizo en los ensayos', accion: 'Con la hemoglobina en 8 % o menos, en el ensayo redujeron la insulina un 20 % al comenzar [1]. A Tulio no le cambiaron nada.', porque: 'Su 7,6 % ya decía que tenía poco margen.' },
      { titulo: 'Llama antes de que llegue la cuarta semana', accion: 'Informas al médico: 61 mg/dL, sin ajuste de insulina ni de glimepirida, y a punto de subir a 5 mg.', porque: 'Si sube la dosis sin revisar los otros dos, lo más probable es que se repita.' },
    ],
    conclusion: 'El médico suspende la glimepirida y baja la insulina. La tirzepatida sigue. El problema no estaba en la caja nueva, sino en las viejas.',
  },
  practica: {
    titulo: 'Haz tú el calendario', objetivo: [2, 4],
    enunciado: 'Paola toma anticonceptivos orales. Empieza tirzepatida de 2,5 mg el martes 3 de marzo. Pasa a 5 mg el 31 de marzo y a 7,5 mg el 28 de abril. Ahí se queda por ahora. En junio te escribe: «Me toca los martes. Hoy es sábado y no me la he puesto».',
    preguntas: [
      '¿Desde cuándo y hasta cuándo necesita un método de barrera?',
      '¿Se la aplica el sábado o la deja perder?',
      '¿Qué día le toca la siguiente?',
    ],
    pistas: [
      'Cuenta cuatro semanas desde cada cambio de dosis, no solo desde el primero.',
      'Cuenta los días que hay entre el martes y el sábado.',
      'Recuerda que entre dos dosis deben pasar al menos tres días.',
    ],
    solucion: [
      '**La protección.** Desde el 3 de marzo hasta el 26 de mayo, sin interrupción. Cada aumento volvió a poner el contador en cero, y el último fue el 28 de abril [2].',
      '**El sábado.** Van cuatro días: todavía puede aplicársela [13]. Si te hubiera escrito el domingo, la dejaba perder.',
      '**La siguiente.** El martes, como siempre. Del sábado al martes hay tres días, el mínimo permitido [14].',
      'Si diste como fecha final el 31 de marzo, contaste solo el inicio. Los aumentos también cuentan.',
    ],
  },
  caso: {
    titulo: 'Un 156 que tranquiliza', objetivo: [3],
    contexto: 'Una mujer de 49 años usa tirzepatida de 7,5 mg y dapagliflozina. Tiene gripa desde hace cinco días y casi no ha comido. Desde anoche vomita. Se siente agotada y respira rápido. Su esposo llama: «El azúcar está en 156, o sea que por ahí no es. ¿Le doy algo para el vómito?».',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que le dé un antiemético y siga con todo, porque con 156 está controlada.', correcta: false, retro: 'Ese número es la trampa. Con un inhibidor de SGLT2 puede haber cetoacidosis con la glucosa casi normal.' },
      { texto: 'Que suspenda los dos medicamentos y espere a ver si mañana puede comer.', correcta: false, retro: 'La primera mitad está bien. La segunda no: ya vomita y respira rápido. Suspender no trata una cetoacidosis que puede estar en curso.' },
      { texto: 'Que le ponga insulina de un familiar, para frenar los cuerpos cetónicos.', correcta: false, retro: 'Insulina sin diagnóstico, sin dosis y sin comer es una hipoglucemia anunciada.' },
      { texto: 'Que vaya ya a urgencias, avise qué usa y no se aplique ni tome ninguna de las dos.', correcta: true, retro: 'Ayuno, vómito y respiración rápida con esta combinación obligan a buscar cuerpos cetónicos y medir la acidez de la sangre [3]. Que lleve las cajas: en urgencias la glucosa de 156 también puede despistar.' },
    ],
  },
  errores: [
    { error: 'Decir que 2,5 mg de tirzepatida es «más fuerte» que 1 mg de semaglutida.', correccion: 'No hay equivalencia en miligramos [2]. En la tirzepatida, 2,5 es el primer escalón.' },
    { error: 'Avisar del anticonceptivo solo al inicio.', correccion: 'La protección adicional se repite con cada aumento de dosis [2].' },
    { error: 'Pensar que quien toleró la semaglutida no puede ser alérgico a esta.', correccion: 'Hay casos publicados de reacciones en personas que toleraban otros medicamentos del grupo.' },
    { error: 'Decirle «guárdela como todas las demás».', correccion: 'Cada producto tiene su temperatura y su plazo. Se leen en la caja, junto con la persona.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las dosis de mantenimiento?', respuesta: 'Son 5, 10 y 15 mg por semana. Las de 7,5 y 12,5 son de paso.' },
    { objetivo: 1, pregunta: 'Viene de semaglutida y se la aplicó el lunes. ¿Cuándo empieza la tirzepatida?', respuesta: 'El lunes siguiente, siete días después, con la dosis que diga la fórmula.' },
    { objetivo: 2, pregunta: '¿Por qué la pastilla anticonceptiva puede fallar y el implante no?', respuesta: 'Porque la pastilla pasa por un estómago que ahora es más lento. El implante no depende de él.' },
    { objetivo: 3, pregunta: '¿Qué plan le das a quien combina tirzepatida con un inhibidor de SGLT2?', respuesta: 'Si no puede comer o vomita, detiene las dos y llama. Una glucosa normal no descarta la cetoacidosis.' },
    { objetivo: 3, pregunta: '¿Qué preguntas si la persona ya usaba insulina?', respuesta: 'Si le redujeron la dosis al empezar y si ha tenido mediciones bajas.' },
    { objetivo: 4, pregunta: 'Le tocaba el jueves y hoy es martes. ¿Se la aplica?', respuesta: 'No. Van cinco días y el plazo es de cuatro. Espera al jueves.' },
    { objetivo: 4, pregunta: '¿En qué se diferencian la piel roja en el sitio y las ronchas generales?', respuesta: 'La primera es una reacción local que se consulta. Las segundas son una alergia: no se aplica otra dosis hasta que la valoren.' },
  ],
  resumen: [
    'Los miligramos **no se comparan** entre inyecciones. El primer escalón es de 2,5 mg y no trata la glucosa.',
    'Con anticonceptivo oral: **cuatro semanas de barrera** al inicio y con cada aumento.',
    'Con insulina o sulfonilurea, pregunta por el **ajuste**. Con un inhibidor de SGLT2, entrega el **plan de enfermedad**.',
    'Olvido: **cuatro días** de plazo y tres días entre una dosis y otra.',
    'Ronchas, dolor fuerte de estómago o vómito que no cede **detienen** el tratamiento y se consultan.',
  ],
  referencias: [
    { cita: 'Vázquez LA, Tofé-Povedano S, Bellido-Guerrero D, Botella-Serrano M, Soto-González A, Mezquita-Raya P, et al. Use of tirzepatide in adults with type 2 diabetes mellitus: scientific evidence and practical aspects. Diabetes Ther. 2024;15(7):1501-12.', url: 'https://doi.org/10.1007/s13300-024-01587-6' },
    { cita: 'Makuc J, Janić M. Practical challenges of switching and cross-titration between incretin-based therapies in type 2 diabetes and obesity: a narrative review. J Clin Med. 2026;15(21):8295.', url: 'https://doi.org/10.3390/jcm15218295' },
    { cita: 'Sawamura T, Karashima S, Ohmori A, Nishimoto Y, Kometani M, Yoneda T. Euglycemic diabetic ketoacidosis following treatment with tirzepatide and SGLT-2 inhibitors: a case report and literature review. Intern Med. 2026;65(21):2859-63.', url: 'https://doi.org/10.2169/internalmedicine.6816-25' },
    { cita: 'Alqifari SF, Alkomi O, Esmail A, Alkhawami K, Yousri S, Muqresh MA, et al. Practical guide: Glucagon-like peptide-1 and dual glucose-dependent insulinotropic polypeptide and glucagon-like peptide-1 receptor agonists in diabetes mellitus. World J Diabetes. 2024;15(3):331-47.', url: 'https://doi.org/10.4239/wjd.v15.i3.331' },
    { cita: 'Anderson SL, Marrs JC. Tirzepatide for type 2 diabetes. Drugs Context. 2023;12:2023-6-1.', url: 'https://doi.org/10.7573/dic.2023-6-1' },
    { cita: 'Urva S, Quinlan T, Landry J, Martin J, Loghin C. Effects of renal impairment on the pharmacokinetics of the dual GIP and GLP-1 receptor agonist tirzepatide. Clin Pharmacokinet. 2021;60(8):1049-59.', url: 'https://doi.org/10.1007/s40262-021-01012-2' },
    { cita: 'Urva S, Quinlan T, Landry J, Ma X, Martin JA, Benson CT. Effects of hepatic impairment on the pharmacokinetics of the dual GIP and GLP-1 receptor agonist tirzepatide. Clin Pharmacokinet. 2022;61(7):1057-67.', url: 'https://doi.org/10.1007/s40262-022-01140-3' },
    { cita: 'Min JS, Jo SJ, Lee S, Kim DY, Kim DH, Lee CB, et al. A comprehensive review on the pharmacokinetics and drug-drug interactions of approved GLP-1 receptor agonists and a dual GLP-1/GIP receptor agonist. Drug Des Devel Ther. 2025;19:3509-37.', url: 'https://doi.org/10.2147/DDDT.S506957' },
    { cita: 'Becker AS, de Castilhos JP, Shugair SAS, Colombo T, Hentschke MR. GLP-1 receptor agonists and fertility: what is known so far? JBRA Assist Reprod. 2026;30(3):649-57.', url: 'https://doi.org/10.5935/1518-0557.20260028' },
    { cita: 'Richardson K, Kiptoo J, Mpora Odongkara B, Ojara FW, Waitt C. Maternal-to-infant transfer of medications for type 2 diabetes mellitus via breastmilk: a systematic review of available evidence and clinical guidelines. Clin Pharmacol Ther. 2026;119(5):1223-34.', url: 'https://doi.org/10.1002/cpt.70211' },
    { cita: 'Zeng Q, Xu J, Mu X, Shi Y, Fan H, Li S. Safety issues of tirzepatide (pancreatitis and gallbladder or biliary disease) in type 2 diabetes and obesity: a systematic review and meta-analysis. Front Endocrinol (Lausanne). 2023;14:1214334.', url: 'https://doi.org/10.3389/fendo.2023.1214334' },
    { cita: 'Buckley AJ, Tan GD, Gruszka-Goh M, Scanlon PH, Ansari I, Suliman SGI. Early worsening of diabetic retinopathy in individuals with type 2 diabetes treated with tirzepatide: a real-world cohort study. Diabetologia. 2025;68(9):2069-76.', url: 'https://doi.org/10.1007/s00125-025-06466-8' },
    { cita: 'Whitley HP, Trujillo JM, Neumiller JJ. Special report: potential strategies for addressing GLP-1 and dual GLP-1/GIP receptor agonist shortages. Clin Diabetes. 2023;41(3):467-73.', url: 'https://doi.org/10.2337/cd23-0023' },
    { cita: 'Purcell AR, Rodrigo N, Longfield MSG, Glastras SJ. Tirzepatide for the treatment of adults living with concurrent type 1 diabetes and overweight or obesity (TZP-T1D): a double-blind, placebo-matched randomised controlled trial protocol. BMJ Open. 2025;15(9):e093775.', url: 'https://doi.org/10.1136/bmjopen-2024-093775' },
  ],
  keywords: [
    'tirzepatida dosis', 'tirzepatida 2,5 mg', 'tirzepatida anticonceptivos orales', 'tirzepatida dosis olvidada', 'tirzepatida embarazo',
    'cambio de semaglutida a tirzepatida', 'tirzepatida alergia', 'tirzepatida pancreatitis', 'tirzepatida cetoacidosis',
  ],
};
