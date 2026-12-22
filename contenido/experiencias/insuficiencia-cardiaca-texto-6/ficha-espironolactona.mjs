/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: Michos 2026, Khan 2024, Beavers
 *     2025, Craciun 2026, Duggan 2026, Bogin 2026 y el caso de las imágenes (Philip
 *     2023).
 *   Solo el resumen: RALES, Overdiek 1986, Gardiner 1989 y Fenster 1984.
 *
 * NO se pudieron abrir las fichas técnicas ni la consulta del INVIMA: la clase no
 * afirma qué presentaciones hay en Colombia ni si una tableta concreta se parte.
 *
 * Diferencias entre fuentes. Primer control de potasio: a la semana (Michos,
 * Beavers) o entre 3 y 7 días (Duggan). Se usa «dentro de la primera semana».
 * Comida: en Overdiek aumentó la espironolactona en sangre; otro estudio pequeño
 * en hipertensos no vio cambio en la presión (Thulin 1983, sin DOI, no se cita).
 *
 * Potasio. La mitad de la dosis entre 5,5 y 6,0 es de Khan, para todos los
 * antagonistas de la aldosterona. El corte de 6,0 y el regreso por debajo de 5,5
 * los da Michos para la eplerenona; de la espironolactona solo dice «reducir o
 * suspender». Cada seis meses: Beavers.
 *
 * Cálculos propios: 100 ÷ 4 = 25; 100 ÷ 2 = 50, el doble de 25. RALES 46 − 35 = 11.
 * Práctica: 25 mg cada dos días equivale a 12,5 mg por día en promedio.
 */
import { BEAVERS, BOGIN, CRACIUN, DUGGAN, FENSTER, GARDINER, KHAN, MICHOS, OVERDIEK, PHILIP, RALES } from './fuentes.mjs';

export default {
  titulo: 'Ficha: Espironolactona',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Insuficiencia Cardíaca. Hoy la ficha es de una tableta vieja, barata y muy buena, que se usa en cantidades pequeñas. Tan pequeñas que un cuchillo de cocina puede cambiarle la historia a una persona.' },
  objetivo: 'El objetivo de esta clase es que al entregar espironolactona compruebes cuántos miligramos va a tomar la persona de verdad, dejes fechado su primer examen de potasio y sepas qué hacer con el resultado.',
  gancho: {
    titulo: 'Un potasio sin culpable',
    texto: 'Luzmila teje hamacas en San Jacinto, Bolívar. Tiene sesenta y nueve años, una fracción de eyección de 32 % y una paciencia enorme. Trae el examen de esta semana: potasio, 5,6. Hace dos meses era 4,8. «El doctor me preguntó por la sal de dieta, por los suplementos y por las pastillas para el dolor», cuenta. «A todo le dije que no, y es verdad». Tampoco ha tenido diarrea. El riñón está igual. Le pides que te muestre cómo toma la espironolactona. Saca un frasco de vidrio. Adentro hay medias lunas blancas y un polvo fino en el fondo. En la caja se lee: 100 mg. En la fórmula, 25.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/articulos.webp', ancho: 1920, alto: 815,
      alt: 'Una profesional de bata blanca lee un documento sentada junto a una ventana, con una taza al lado.',
      pie: 'Un examen fuera de rango pide volver a leer todo desde el principio: la fórmula, la caja y lo que la persona hace con ella en la cocina.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/piernas-con-ampollas-por-espironolactona.webp', ancho: 750, alto: 992,
      credito: { fuente: 'Philip V, Ogunleye OO, Chukwu N, et al. Cureus. 2023;15(6):e40690, figura 1', url: 'https://doi.org/10.7759/cureus.40690', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos piernas hinchadas con lesiones oscuras, redondas, algunas con costra negra y bordes enrojecidos.',
      pie: 'Piernas de un hombre de ochenta y cuatro años con insuficiencia cardíaca. Había empezado espironolactona dos semanas antes. Las lesiones ardían, picaban y formaban ampollas [11]. Es una reacción muy rara de las defensas. La piel sola no dice la causa: la confirmó una biopsia.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/manos-con-ampollas-por-espironolactona.webp', ancho: 750, alto: 831,
      credito: { fuente: 'Philip V, Ogunleye OO, Chukwu N, et al. Cureus. 2023;15(6):e40690, figura 2', url: 'https://doi.org/10.7759/cureus.40690', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dorso de las dos manos con placas moradas y negras que se unen sobre los nudillos y las muñecas.',
      pie: 'Las manos del mismo hombre. Fíjate en que las placas ya se juntan unas con otras. Mejoró al suspender la espironolactona y recibir corticoides [11]. Ampollas nuevas después de empezar cualquier medicamento se muestran el mismo día.',
    },
  ],
  activacion: [
    { pregunta: 'Si partes una tableta de 100 mg en dos, ¿cuánto queda en cada mitad?', respuesta: 'Cincuenta, si el corte es perfecto. Para obtener 25 habría que partirla en cuatro. Es una cuenta fácil en el papel y difícil con un cuchillo.' },
    { pregunta: '¿Cuándo debería ser el primer examen de potasio después de empezar?', respuesta: 'Dentro de la primera semana. Es el control que más se pierde, porque la persona se siente igual o mejor y nadie le puso fecha.' },
  ],
  objetivos: [
    'Verificar que los miligramos que toma la persona sean los que dice la fórmula.',
    'Ubicar en el calendario los controles de potasio y de riñón.',
    'Decidir qué se hace con cada resultado de potasio y a quién se llama.',
    'Explicar cómo se toma, qué medicamentos se cruzan y qué cambios del cuerpo se cuentan.',
  ],
  conceptos: [
    { icono: 'Calculator', termino: 'Dosis real', definicion: 'Lo que la persona se traga, que no siempre es lo formulado. Cambia si parte las tabletas, si se salta días o si usa otra presentación.' },
    { icono: 'Timer', termino: 'Metabolito activo', definicion: 'Sustancia que el cuerpo fabrica a partir del medicamento y que también hace efecto. Los de la espironolactona duran unas 14 a 17 horas; ella, menos de dos [1].' },
    { icono: 'Gauge', termino: 'Potasio de inicio', definicion: 'El valor antes de la primera tableta. Debe ser de 5,0 o menos, con una filtración mayor de 30 [2].' },
    { icono: 'Users', termino: 'Efecto hormonal', definicion: 'Dolor o crecimiento de las mamas y cambios de la menstruación. Ocurre porque la molécula también se une a receptores de hormonas sexuales [3].' },
  ],
  mapa: {
    centro: 'Espironolactona: pocos miligramos, mucho cuidado',
    ramas: [
      { titulo: 'Dosis', icono: 'Pill', nodos: ['Inicio: 12,5 a 25 mg', 'Meta: 25 a 50 mg', 'Una vez al día'] },
      { titulo: 'Antes', icono: 'ClipboardCheck', nodos: ['Potasio de 5,0 o menos', 'Filtración mayor de 30'] },
      { titulo: 'Fechas', icono: 'CalendarClock', nodos: ['Primera semana', '4 semanas', 'Cada 6 meses'] },
      { titulo: 'Se cruza con', icono: 'Shuffle', nodos: ['Potasio y sal de potasio', 'Trimetoprim', 'Antiinflamatorios', 'Digoxina'] },
      { titulo: 'Se cuenta', icono: 'Hand', nodos: ['Dolor en las mamas', 'Ampollas', 'Debilidad'] },
    ],
  },
  secciones: [
    {
      titulo: 'Medias lunas en un frasco',
      parrafos: [
        'La espironolactona de veinticinco estaba agotada en el pueblo. A Luzmila le dieron la de cien y le dijeron: «Pártala en cuatro». Ella lo intentó. El primer corte salía bien. En el segundo, la tableta se le desmoronaba. «Yo no iba a botar eso», explica. «Entonces me tomo la mitad, que sí queda enterita».',
        'Ya tienes la respuesta que nadie había encontrado. Cien partido en dos son cincuenta. Lleva seis semanas tomando **el doble de lo formulado**, y lo hace por cuidadosa, no por descuidada.',
        'Las preguntas del doctor eran las correctas. Sal de potasio, suplementos, antiinflamatorios, diarrea: esa es la lista [4]. Le faltaba una que se hace mejor en la farmacia, con el frasco a la vista. «Muéstrame qué te tomas». No «dime». Muéstrame.',
        'En una hamaca, dice Luzmila, un hilo de más no se nota al tejer. Se nota cuando alguien se acuesta y la tela jala para un lado. Con cincuenta en lugar de veinticinco pasa lo mismo. No duele, no marea. Se nota en el examen.',
      ],
    },
    {
      titulo: 'Por qué veinticinco es una dosis entera',
      parrafos: [
        'Mucha gente cree que veinticinco es «una probadita». Puede venir de otros usos. Para la presión alta o el líquido del hígado se han usado cantidades mayores, y ahí se la conoce como diurético. En el corazón trabaja de otra manera: bloquea la aldosterona, y para eso basta poco.',
        'El ensayo que la hizo famosa usó veinticinco miligramos al día en personas con enfermedad grave. Murieron treinta y cinco de cada cien, contra cuarenta y seis con placebo [5]. Con esa dosis pequeña. Se comienza con doce y medio o veinticinco, y la meta es de **veinticinco a cincuenta** [2]. A la mayoría le basta con quedarse en veinticinco [6].',
        'Si el riñón filtra entre treinta y cincuenta, se empieza con menos: doce y medio al día, o veinticinco un día sí y otro no [2]. Por debajo de treinta, por lo general no se inicia.',
        '¿Y se toma una sola vez al día? Sí, aunque la molécula original se vaya de la sangre en menos de dos horas. El cuerpo la convierte en otras que duran catorce horas o más, y son esas las que sostienen el efecto [1]. Por eso no tiene sentido repartirla en tres tomas.',
      ],
    },
    {
      titulo: 'Con el café o con el almuerzo',
      parrafos: [
        'Luzmila cambió algo más. Antes la tomaba con el café de las cinco, sin nada en el estómago. Desde que parte tabletas, la toma con el almuerzo, porque a esa hora hay buena luz para cortar.',
        'La comida importa. En un estudio pequeño, con alimentos entró a la sangre **casi el doble de espironolactona**, y cerca de cuarenta por ciento más de uno de sus derivados [7]. No sabemos cuánto de su potasio viene de ahí. Son datos de voluntarios, de hace cuarenta años, y no dicen qué ocurre en alguien con insuficiencia cardíaca.',
        'Lo que sí se puede enseñar es la costumbre. Con comida o sin ella, pero **siempre igual**. Tomarla con el desayuno suele ser lo más práctico y le cae mejor al estómago de algunas personas. Si va a cambiar de hora, que lo diga, para leer bien el siguiente examen.',
        'Partir tabletas es otra conversación. Hay algunas hechas para eso, con ranura, y otras que no. El prospecto lo dice. Si la dosis obliga a partir en cuatro, la mejor ayuda es conseguir la presentación correcta, aunque haya que llamar a otras tres farmacias. Cuáles están vigentes en Colombia se consulta en el INVIMA.',
      ],
    },
    {
      titulo: 'Tres fechas en el almanaque',
      parrafos: [
        'En la pared del taller hay un almanaque de una ferretería. Ahí anota Luzmila las entregas. Le propones usarlo para algo más, porque este medicamento se cuida con fechas.',
        'La primera cae **dentro de la primera semana**. La segunda, a las cuatro semanas. Después, cada seis meses [8]. Algunos equipos lo piden más seguido al comienzo, todos los meses durante los tres primeros [6]. En cada fecha se miran potasio y creatinina. Si la dosis cambia, la cuenta vuelve a empezar. Y cambiar de caja, si cambia lo que se toma, también es cambiar de dosis.',
        '¿Qué se hace con el número? Entre 5,5 y 5,9, se baja la dosis a la mitad [9]. Con seis o más, se suspende, y se piensa en volver cuando esté por debajo de 5,5 [2]. Eso lo ordena quien formula. Lo que tú haces es que el resultado le llegue hoy, y no en la cita de marzo.',
        'Hay síntomas que no esperan un examen. Mucha debilidad en las piernas, palpitaciones o un desmayo van a urgencias. Un potasio alto puede no avisar de ninguna forma. Que no haya síntomas no es una buena noticia, es solo falta de noticia.',
      ],
    },
    {
      titulo: 'Los otros hilos',
      parrafos: [
        'Repasas con ella lo que no debe entrar a la casa sin preguntar. La sal «de dieta», que muchas veces es de potasio. Los antiinflamatorios. Un antibiótico común para la orina, el trimetoprim [4]. Ella anota en el almanaque.',
        'Hay uno que casi nadie menciona. Si algún día le formulan digoxina, la espironolactona hace que el cuerpo **la elimine más despacio** [10]. El estudio es pequeño y viejo, pero la digoxina tiene un margen estrecho y vale la pena avisar. Si comienza una de las dos, se vigilan náuseas, visión rara y pulso lento, y el médico decide si mide la concentración.',
        'Luego preguntas por el cuerpo. En los hombres puede haber dolor o crecimiento de las mamas. En mujeres que aún menstrúan, cambios del ciclo. Se debe a que la molécula toca receptores de hormonas sexuales [3]. Existe otra de la misma familia, la eplerenona, que casi no lo hace. Nadie tiene que aguantar en silencio ni dejar el tratamiento.',
        'La piel, por último. Es muy raro, pero hay un caso publicado de ampollas en manos y piernas dos semanas después de comenzar [11]. A Luzmila le muestras tu propia mano y le dices: «Si algún día amanece con ampollas, no espere la cita».',
      ],
    },
    {
      titulo: 'La hamaca nivelada',
      parrafos: [
        'Falta la llamada. Podrías decir «doctor, tiene el potasio en 5,6». Con eso él bajaría la dosis a la mitad en la fórmula, y Luzmila seguiría partiendo en dos una tableta de cien. El papel diría doce y medio. **El frasco diría cincuenta.**',
        'Dices lo que encontraste: «Le formularon veinticinco y lleva seis semanas tomando cincuenta, porque le entregaron la de cien. No usa sal de potasio ni antiinflamatorios». Se oye un silencio y después una risa corta. «Con razón», contesta. Pide volver a veinticinco de verdad, repetir el examen en una semana y hacer hoy un electrocardiograma, por seguridad.',
        'Bajar de cincuenta a veinticinco es justo lo que se recomienda con ese potasio, la mitad [9]. Solo que la mitad había que calcularla desde la dosis real.',
        'Encontraste la caja de veinticinco en una droguería de El Carmen. A la semana el potasio estaba en 4,9. Luzmila volvió con el frasco de vidrio, lavado, para que le guardaras ahí los dulces de la gente que espera. En la tapa había dejado un trozo de hilo rojo.',
        '«Es de la hamaca que terminé», dijo. «La colgué, me acosté y quedó derechita».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'clave', despuesDe: 1, variante: 'idea',
      titulo: 'La frase que resuelve el caso',
      texto: 'No preguntes «¿cuánto toma?». Pide «muéstrame qué se toma». La respuesta está en el frasco, no en la fórmula.',
    },
    {
      tipo: 'esquema', despuesDe: 2,
      titulo: 'Una misma tableta de 100 mg, tres dosis',
      alt: 'Entera son 100 mg, partida en dos son 50 mg y partida en cuatro son 25 mg, que es la dosis usual en el corazón.',
      origen: 'Llega a la casa una caja de 100 mg con una fórmula de 25 mg',
      nodos: [
        { dibujo: 'comprimido', titulo: 'Entera', efecto: '100 mg', texto: 'Cuatro veces lo formulado.', tono: 'alto' },
        { icono: 'Split', titulo: 'En dos mitades', efecto: '50 mg cada una', texto: 'El doble. Es lo que hacía Luzmila sin saberlo.', tono: 'alerta' },
        { icono: 'Puzzle', titulo: 'En cuatro partes', efecto: '25 mg cada una', texto: 'La dosis correcta, si los cuatro pedazos salieran iguales. A mano, no suele pasar.', tono: 'normal' },
      ],
      resultado: 'La solución segura es conseguir la presentación que coincide con la dosis.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'El almanaque de la espironolactona',
      alt: 'Potasio y creatinina antes de empezar, en la primera semana, a las cuatro semanas, cada seis meses y con cada cambio de dosis o de caja.',
      hitos: [
        { cuando: 'Antes', titulo: 'Se puede empezar', texto: 'Potasio de 5,0 o menos y filtración mayor de 30 [2].', tono: 'normal' },
        { cuando: 'Primera semana', titulo: 'Examen que no se aplaza', texto: 'Entre 3 y 7 días en unas recomendaciones, a los 7 en otras [2,6].', tono: 'alerta' },
        { cuando: '4 semanas', titulo: 'Segundo examen', texto: 'Aquí se decide si se sube a 50 mg o se queda en 25.', tono: 'alerta' },
        { cuando: 'Cada 6 meses', titulo: 'Mientras la tome', texto: 'Antes, si el riñón filtra poco.', tono: 'normal' },
        { cuando: 'Cambio de dosis o de caja', titulo: 'Se vuelve a empezar', texto: 'Otra presentación puede ser otra dosis.', tono: 'alto' },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Qué hacer con el resultado',
      alt: 'Con potasio hasta 5,0 se sigue; de 5,1 a 5,4 no se sube; de 5,5 a 5,9 se baja a la mitad; con 6,0 o más se suspende.',
      columnas: ['Potasio', 'Qué suele indicar el médico', 'Qué haces tú'],
      filas: [
        ['5,0 o menos', 'Sigue. Puede subir si hace falta', 'Anotar la próxima fecha'],
        ['5,1 a 5,4', 'Sigue sin subir [6]', 'Buscar qué lo empuja'],
        ['5,5 a 5,9', 'Mitad de la dosis [9]', 'Avisar hoy, con la dosis real'],
        ['6,0 o más', 'Suspender [2]', 'Contacto inmediato. Urgencias si hay síntomas'],
      ],
      nota: 'Los valores pueden cambiar un poco entre guías y laboratorios. Un resultado que no cuadra con la persona se repite, sin dejar de avisar.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Espironolactona en insuficiencia cardíaca',
      alt: 'Resumen de dosis, riñón, forma de tomarla, cruces, efectos hormonales, embarazo y señales de alarma.',
      columnas: ['Qué necesitas saber', 'Respuesta corta'],
      filas: [
        ['Inicio y meta', '12,5 a 25 mg al día. Meta de 25 a 50 mg [2]'],
        ['Filtración de 30 a 50', '12,5 mg al día, o 25 mg cada dos días [2]'],
        ['Con comida', 'Entra más. Tomarla siempre igual [7]'],
        ['Potasio extra', 'Se revisa y suele retirarse al empezar [4]'],
        ['Digoxina', 'Se elimina más despacio. Vigilar [10]'],
        ['Mamas o menstruación', 'Contarlo. Hay alternativa: eplerenona [3]'],
        ['Embarazo', 'No se usa [4]'],
        ['Vómito, diarrea o fiebre', 'Llamar el mismo día'],
        ['Urgencias', 'Debilidad marcada, palpitaciones, desmayo, ampollas con malestar'],
      ],
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una fórmula dice «espironolactona 25 mg al día». En la farmacia solo queda la de 100 mg. ¿Qué haces?',
      opciones: [
        { texto: 'La entregas y anotas en la caja: «partir en cuatro».', correcta: false, retro: 'Es lo que le pasó a Luzmila. Los pedazos no salen iguales, y nadie sabe qué hará la persona cuando se le desmorone.' },
        { texto: 'La entregas y anotas en la caja: «tomar una cada cuatro días».', correcta: false, retro: 'La cuenta cuadra en la calculadora y no en el cuerpo. Serían 100 mg de una vez, sin que nadie lo haya formulado ni estudiado así.' },
        { texto: 'Buscas la de 25 mg en otro lugar, o llamas para acordar una salida.', correcta: true, retro: 'Correcto. Conseguir la presentación exacta es parte de la entrega. Si no aparece, decide quien formula.' },
      ],
    },
    {
      despuesDe: 4, objetivo: [2, 3],
      pregunta: 'Un hombre empezó hace nueve días. El examen de ayer dice potasio de 5,2. Antes tenía 4,6. Quiere saber si la deja. ¿Qué le dices?',
      opciones: [
        { texto: 'Que siga igual, y buscas con él qué puede estar subiendo el potasio.', correcta: true, retro: 'Así es. Con 5,2 no se suspende, pero tampoco se sube la dosis. Le cuentas al médico y revisas sal, suplementos, antiinflamatorios y la tableta.' },
        { texto: 'Que la deje, porque en nueve días ya le subió seis décimas.', correcta: false, retro: 'Un aumento era de esperar. Dejarla con 5,2 le quita la protección sin necesidad.' },
        { texto: 'Que el próximo control es en seis meses, porque está casi normal.', correcta: false, retro: 'Falta el de las cuatro semanas. Y con un valor en el límite, quizá su médico quiera verlo antes.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Un cruce que casi nadie busca', texto: 'Abre la monografía de la espironolactona y ubica qué dice sobre la digoxina y sobre el potasio.', boton: 'Ver espironolactona', ruta: '/vademecum/espironolactona' },
    { titulo: 'Casos con varios medicamentos a la vez', texto: 'Practica con personas que toman cuatro o cinco tratamientos para el corazón y traen un examen alterado.', boton: 'Resolver casos', ruta: '/casos-clinicos/insuficiencia-cardiaca' },
  ],
  ejemploResuelto: {
    titulo: 'Una tableta entera, un día sí y otro no',
    enunciado: 'A un hombre de setenta y siete años con fracción de eyección de 30 % le formulan espironolactona 12,5 mg al día. Filtra 36 y su potasio es de 4,7. Vive solo, tiene temblor en las manos y no ve bien de cerca. La tableta que consigue es de 25 mg.',
    pasos: [
      { titulo: 'Comprueba que se puede empezar', accion: 'Potasio de 4,7 y filtración de 36.', porque: 'Está por debajo de 5,0 y por encima de 30 [2].' },
      { titulo: 'Comprueba la dosis', accion: 'Con esa filtración, 12,5 mg al día es lo adecuado.', porque: 'Entre 30 y 50 se empieza con menos [2].' },
      { titulo: 'Imagina la mano que la va a partir', accion: 'Tiembla y no ve bien. Partirá mal o no partirá.', porque: 'Una dosis que no se puede preparar en la casa no es una dosis, es un deseo.' },
      { titulo: 'Propón una equivalencia que ya existe', accion: 'Llamas: «¿Le sirve una tableta entera de 25 mg cada dos días?».', porque: 'Es la otra forma recomendada para ese riñón, y no obliga a partir nada [2].' },
      { titulo: 'Resuelve cuál día toca', accion: 'Marcas con él los días en el calendario y dejas la fecha del potasio.', porque: 'Un día sí y otro no se confunde fácil. Marcado, no.' },
    ],
    conclusion: 'El médico acepta el cambio. Toma una tableta entera los días marcados, con su primer examen antes de una semana.',
  },
  practica: {
    titulo: 'Cinco frascos sobre la mesa',
    objetivo: [1, 3, 4],
    enunciado: 'Haces una jornada en San Juan Nepomuceno. Llegan tres personas con espironolactona. **Hermógenes** tiene fórmula de 25 mg y caja de 25 mg, pero toma dos «porque con una no orino». **Dioselina** toma media de 25 mg, tiene filtración de 41 y potasio de 4,5. **Saturnina** toma 25 mg, hoy tiene potasio de 6,1 y se siente perfecta. En la mesa hay también un suplemento de potasio, que es de una de ellas, y una digoxina.',
    preguntas: ['¿A quién atiendes primero?', '¿Qué le explicas a Hermógenes?', '¿Qué le dices a Dioselina?', '¿Por qué importa saber de quién son los otros dos frascos?'],
    pistas: ['Sentirse bien no baja un potasio.', 'Piensa para qué se la dieron, y para qué no.', 'Compara la dosis de Dioselina con su filtración.', 'Uno sube el potasio. El otro se acumula con la espironolactona.'],
    solucion: [
      'Primero Saturnina. Con 6,1 se contacta al médico de inmediato y no toma otra tableta mientras responde. Si no hay quién conteste, va a urgencias, aunque se sienta bien.',
      'A Hermógenes le explicas que en su corazón no trabaja haciendo orinar. Está tomando 50 mg sin control. Se avisa al médico y se pide potasio esta semana.',
      'A Dioselina le dices que va bien: 12,5 mg es la dosis para una filtración como la suya. Solo confirmas cómo la parte y cuándo es su próximo examen.',
      'El suplemento puede ser la causa del 6,1 de Saturnina. Y si la digoxina es de alguno de los tres, su médico debe saber que toma las dos.',
    ],
  },
  caso: {
    titulo: 'La camiseta floja',
    objetivo: [3, 4],
    contexto: 'Un hombre de sesenta y un años toma espironolactona 25 mg desde hace cinco meses. Su potasio es de 4,8. Pide una crema para golpes, «para el pecho». Lleva una camiseta muy ancha. Cuando le preguntas dónde se golpeó, mira hacia la puerta y dice que en ninguna parte: «Se me puso dolorido solo, de los dos lados». Hace una semana dejó de tomar «la del potasio, a ver».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le vendes la crema y le pides que retome la espironolactona, porque el potasio está bien.', correcta: false, retro: 'El potasio está bien, pero esa no es la razón por la que la dejó. Si no la nombras, la volverá a dejar.' },
      { texto: 'Le dices que hizo bien en dejarla y que no la necesita si se siente estable.', correcta: false, retro: 'Se siente estable, en parte, gracias a sus medicamentos. Sin reemplazo pierde una protección que evita muertes.' },
      { texto: 'Le explicas en privado que puede ser la tableta, y llamas para proponer valoración y cambio.', correcta: true, retro: 'Correcto. Es un efecto conocido [3], y la eplerenona es una alternativa de la misma familia. Aun así, un médico examina las mamas antes de darlo por hecho.' },
      { texto: 'Le sugieres tomar la mitad de la dosis para ver si el dolor cede en un mes.', correcta: false, retro: 'Es cambiar el tratamiento por tu cuenta y dejar sin examinar un cambio en las mamas.' },
    ],
  },
  errores: [
    { error: 'Entregar la presentación de 100 mg con la instrucción de partirla en cuatro.', correccion: 'Se consigue la de 25 mg o se acuerda otra salida con quien formula.' },
    { error: 'Informar un potasio alto sin decir la dosis real.', correccion: 'Si toma el doble de lo escrito, reducir la fórmula no arregla nada. Primero se mira el frasco.' },
    { error: 'Pensar que 25 mg es una dosis simbólica.', correccion: 'Es la que se usó en el ensayo que mostró menos muertes [5].' },
    { error: 'Empezar digoxina en alguien con espironolactona y no decirle a nadie.', correccion: 'La espironolactona reduce la eliminación de la digoxina [10]. Se avisa y se vigila.' },
    { error: 'Tranquilizarse porque la persona con potasio alto no siente nada.', correccion: 'Puede no dar síntomas. El número se comunica el mismo día.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'La fórmula dice 25 mg y el potasio subió sin razón aparente. ¿Qué pides ver?', respuesta: 'La caja, las tabletas y cómo las parte. Puede estar tomando otra cantidad.' },
    { objetivo: 2, pregunta: '¿Cuáles son las tres primeras fechas de examen?', respuesta: 'Dentro de la primera semana, a las cuatro semanas y a los seis meses. Con cada cambio de dosis la cuenta vuelve a empezar.' },
    { objetivo: 3, pregunta: 'Potasio de 5,7 en alguien que toma 25 mg de verdad. ¿Qué suele indicar el médico?', respuesta: 'Bajar a la mitad, buscar la causa y repetir el examen pronto.' },
    { objetivo: 4, pregunta: '¿Por qué se toma una sola vez al día si sale tan rápido de la sangre?', respuesta: 'Porque el cuerpo la convierte en otras sustancias que duran catorce horas o más y mantienen el efecto.' },
    { objetivo: 4, pregunta: '¿Qué le aconsejas sobre la comida?', respuesta: 'Tomarla siempre de la misma manera. Con alimentos entra más, y cambiar de costumbre puede cambiar el examen.' },
  ],
  resumen: [
    'Se comienza con 12,5 a 25 mg al día. En el corazón, 25 mg ya es una dosis completa.',
    'Pide ver la tableta y cómo la parten. La dosis real puede ser otra.',
    'Potasio y creatinina en la primera semana, a las cuatro semanas y cada seis meses.',
    'Con 5,5 a 5,9 se baja a la mitad. Con 6,0 o más se suspende y se actúa hoy.',
    'Dolor en las mamas, ampollas o una digoxina nueva: se cuentan, no se esperan.',
  ],
  referencias: [GARDINER, MICHOS, BOGIN, CRACIUN, RALES, DUGGAN, OVERDIEK, BEAVERS, KHAN, FENSTER, PHILIP],
  keywords: ['espironolactona 25 mg', 'espironolactona insuficiencia cardíaca dosis', 'espironolactona 100 mg partir', 'espironolactona potasio alto', 'espironolactona con comida', 'espironolactona digoxina', 'espironolactona control de potasio', 'espironolactona ginecomastia', 'espironolactona ficha'],
};
