/**
 * El caso de Temístocles es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, desde PubMed y PubMed Central:
 *   texto completo: resumen oficial de GINA 2026 publicado en AJRCCM (Reddel
 *     2026), sobre todo su tabla 2. El informe completo de GINA no se abrió.
 * Solo resumen: Sobieraj 2018, Reddel 2022 (guía práctica de SMART), Tötterman
 *   1998 y Rodríguez-Martínez 2025.
 * De Jain 2026 y Mohamed 2019 se usan las figuras, sus leyendas y sus resúmenes.
 * No se abrió ninguna ficha técnica: la red del entorno bloquea esos sitios.
 *
 * DOSIS MEDIDA Y DOSIS LIBERADA (de dónde sale cada número)
 *   200/6 µg medidos = 160/4,5 µg liberados: tabla 2 de GINA 2026.
 *   100/3 µg medidos = 80/2,25 µg liberados, con el doble de inhalaciones: ídem.
 *   Beclometasona-formoterol 100/6 medidos = 84,6/5 (presurizado) u 81,9/5
 *     (polvo) liberados: nota a de la misma tabla.
 *   12 inhalaciones = 54 µg de formoterol liberados: Reddel 2022.
 *   72 y 120 µg de formoterol MEDIDOS al día, 3 días: Tötterman 1998.
 *
 * Diferencia entre fuentes: la guía práctica de 2022 habla de «máximo» de 12
 * inhalaciones al día; GINA 2026 dice que se busque atención si se necesitan más
 * de 12. La clase enseña la segunda y cuenta el cambio.
 *
 * Cálculos propios: 12 × 6 = 72 µg medidos; 12 × 4,5 = 54 µg liberados;
 * 12 × 200 = 2.400 µg medidos y 12 × 160 = 1.920 µg liberados de budesonida;
 * paso 3: 2 × 160 = 320 µg liberados; paso 4: 4 × 160 = 640 µg liberados;
 * 120 dosis ÷ 2 = 60 días; ÷ 4 = 30 días; ÷ (4 + 2) = 20 días;
 * 2 + 5 = 7; 2 + 11 = 13.
 */
import { GINA, SOBIERAJ, SMART, TOTTERMAN, RODRIGUEZ_SMART } from './fuentes.mjs';

export default {
  titulo: 'MART con budesonida-formoterol: dosificación, límites y educación',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. Saca papel y lápiz, que hoy hay cuentas. Son sumas de primaria, pero detrás de ellas está la explicación que más se le queda debiendo a la gente: cuántas inhalaciones son, cuántas son demasiadas y por qué dos cajas del mismo remedio traen números distintos.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar MART en dos minutos, calcular las inhalaciones de un día, leer una etiqueta sin confundir dosis medida con dosis liberada y decir con claridad cuándo hay que pedir ayuda.',
  gancho: {
    titulo: 'Le bajaron la dosis',
    texto: 'Temístocles maneja una chalupa en El Banco, sobre el Magdalena. Llega con dos cajas en una bolsa impermeable y cara de haber descubierto algo. La vieja dice doscientos y seis. La nueva, ciento sesenta y cuatro coma cinco. «Me bajaron la dosis y nadie me dijo», acusa. Le preguntas cuántas usa. «Una en la mañana, una en la noche y las que necesite». ¿Y cuántas ha necesitado? «Esa es la otra cosa que le iba a preguntar. ¿Cuántas son las que necesite?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Una mujer consulta un computador portátil mientras un hombre con gafas toma notas en una libreta, en una biblioteca.',
      pie: '«Las que necesite» es una instrucción incompleta. Completarla toma dos minutos, y queda mejor si alguien la escribe.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/inhaladores-deposito-boca-y-pulmon.webp', ancho: 1400, alto: 946,
      alt: 'Seis imágenes de medicina nuclear del tórax, marcadas de la A a la F. En casi todas se dibujan los dos pulmones, y en un recuadro se ve una mancha intensa en la boca y la garganta.',
      pie: 'Seis personas con EPOC inhalaron un producto con budesonida, formoterol y un tercer medicamento, marcado para verlo por dentro. Los recuadros de la parte alta son la boca y la garganta. En este estudio pequeño, con apoyo de una farmacéutica, ahí se quedó entre un tercio y más de la mitad de la dosis. Por eso se enjuaga la boca.',
      credito: { fuente: 'Jain GK, Mishra A, Chandra N, et al. Cureus. 2026;18(9):e116954, figura 3', url: 'https://doi.org/10.7759/cureus.116954', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se redujo y se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/candidiasis-esofagica-placas.webp', ancho: 709, alto: 222,
      alt: 'Tres imágenes de endoscopia del esófago. Unas flechas señalan placas blancas pegadas a la superficie rosada.',
      pie: 'Placas blancas de cándida en el esófago, vistas con endoscopio. Con los corticoides inhalados, lo común es que el hongo aparezca en la boca, y hasta el esófago llega pocas veces. Si alguien tiene ardor en la boca, placas blancas o dolor al tragar, no lo despaches con otro enjuague: remítelo.',
      credito: { fuente: 'Mohamed AA, Lu XL, Mounmin FA. Can J Gastroenterol Hepatol. 2019;2019:3585136, figura 1', url: 'https://doi.org/10.1155/2019/3585136', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Una bolsa de arroz dice «500 gramos». La pesas sin la bolsa y marca 480. ¿Te vendieron menos arroz que la semana pasada?',
      respuesta: 'No necesariamente. Puede ser que una etiqueta cuente el arroz con bolsa y otra sin ella. Con las dosis de los inhaladores pasa lo mismo.',
    },
    {
      pregunta: 'En una lancha que hace agua, ¿qué significa que en un día hayas tenido que achicar el triple de lo normal?',
      respuesta: 'Que el casco tiene un problema. Achicar te mantiene a flote, y a la vez te está avisando que busques la orilla.',
    },
  ],
  objetivos: [
    'Explicar MART: el mismo inhalador para mantener y para aliviar.',
    'Diferenciar dosis medida de dosis liberada y reconocer etiquetas equivalentes.',
    'Calcular las inhalaciones de un día y las señales para pedir ayuda.',
    'Reconocer productos e indicaciones que no sirven para MART.',
    'Enseñar el plan y comprobar que la persona lo entendió.',
  ],
  conceptos: [
    { icono: 'RefreshCw', termino: 'MART', definicion: 'Mantenimiento y alivio con el mismo inhalador de corticoide y formoterol. También se le dice SMART [1].' },
    { icono: 'Scale', termino: 'Dosis medida', definicion: 'Lo que el aparato separa para cada inhalación, antes de salir. En este inhalador: 200 µg de budesonida y 6 de formoterol [1].' },
    { icono: 'Wind', termino: 'Dosis liberada', definicion: 'Lo que sale por la boquilla. En el mismo inhalador: 160 y 4,5 µg. Todavía no es lo que llega al pulmón [1].' },
    { icono: 'AlertTriangle', termino: 'Señal de las doce', definicion: 'Desde los doce años, necesitar más de 12 inhalaciones en 24 horas, sumándolo todo, obliga a buscar atención [1].' },
    { icono: 'Timer', termino: 'Tope por ocasión', definicion: 'No más de 6 inhalaciones en un mismo episodio de ahogo [1].' },
  ],
  mapa: {
    centro: 'MART en dos minutos',
    ramas: [
      { titulo: 'Qué es', icono: 'RefreshCw', nodos: ['Un inhalador, dos oficios', 'Corticoide con formoterol'] },
      { titulo: 'La etiqueta', icono: 'Scale', nodos: ['200/6 medida', '160/4,5 liberada', 'Es el mismo inhalador'] },
      { titulo: 'La base', icono: 'CalendarClock', nodos: ['Paso 3: 1 y 1', 'Paso 4: 2 y 2'] },
      { titulo: 'Lo extra', icono: 'Wind', nodos: ['1, esperar unos minutos, otra', 'Hasta 6 por ocasión', 'Más de 12 en 24 horas: atención'] },
      { titulo: 'No sirve', icono: 'XCircle', nodos: ['400/12', 'Otros LABA', 'Usarlo solo a necesidad si es MART'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un solo balde',
      parrafos: [
        'La chalupa de Temístocles hace agua. No mucha, lo normal en una lancha de madera. Él achica dos veces al día, llueva o no. Y si cae un aguacero, achica más. No tiene un balde para los días buenos y otro para los malos. Usa siempre el mismo.',
        'Eso es MART. El bronquio con asma se inflama un poco todos los días, y esa es el agua que entra por las rendijas. Las inhalaciones fijas la van sacando. Cuando llega un virus, humo o polvo, la persona agrega inhalaciones **con el mismo inhalador**, y cada una trae corticoide para la inflamación y formoterol para abrir.',
        'La diferencia con el tratamiento de antes está en el aguacero. Con salbutamol de alivio, en el peor día se abre el bronquio y nada más. Con MART, en el peor día sube también el corticoide, sin que nadie tenga que decidirlo [1].',
        'Funciona. En dieciséis ensayos con casi veintitrés mil personas, MART redujo las crisis cerca de un tercio frente a la misma dosis de combinación fija con salbutamol. Y también las redujo frente a dosis fijas más altas [2]. En Colombia, un modelo económico encontró que ahorraba dinero y daba mejor calidad de vida que subir la dosis fija [3]. Es un modelo, no un conteo de facturas, pero apunta en la misma dirección.',
      ],
    },
    {
      titulo: 'Dos números para el mismo inhalador',
      parrafos: [
        'Ahora la acusación. ¿Le bajaron la dosis? Pon las dos cajas juntas.',
        'Cuando se acciona el inhalador, el aparato separa una porción. Esa es la **dosis medida**: doscientos microgramos de budesonida y seis de formoterol. Al salir, una parte se queda pegada en el aparato. Lo que cruza la boquilla es la **dosis liberada**: ciento sesenta y cuatro coma cinco [1].',
        'Unos países y fabricantes escriben la primera, y otros la segunda. **Es el mismo inhalador, contado en dos sitios distintos.** A Temístocles no le bajaron nada.',
        'El enredo tiene consecuencias. Alguien puede ver ciento sesenta donde antes decía doscientos y ponerse una inhalación de más «para completar». O un profesional puede sumar una caja en medida y otra en liberada, y sacar una cuenta que no corresponde a ninguna. La regla es fácil: antes de comparar o de sumar, comprueba que las dos cifras estén contadas en el mismo sitio.',
        'Y no olvides el tercer sitio, el que de verdad importa. De lo que sale por la boquilla, buena parte se queda en la boca y la garganta. Al pulmón llega menos. Ninguna de las dos etiquetas te dice cuánto. Eso depende de la técnica.',
      ],
    },
    {
      titulo: 'La base y lo extra',
      parrafos: [
        'La dosis de cada inhalación nunca cambia. Cambia cuántas. En el **paso 3**, la base es una en la mañana y una en la noche; a algunas personas les basta con una sola al día. En el **paso 4**, son dos en la mañana y dos en la noche [1].',
        'Lo extra se suma encima, de a una. La persona inhala, espera unos minutos y, si sigue ahogada, repite. No hay que esperar cuatro horas entre una y otra. Lo que sí hay es un tope por episodio: **no más de seis en una misma ocasión** [1].',
        'Lo extra es para cuando hay síntomas, no para usarlo por costumbre. Puede servir una inhalación antes de hacer ejercicio o de encontrarse con algo que le dispara el asma [1]. Y lo extra no reemplaza la base. El día que Temístocles usa tres de alivio, igual se pone la de la noche.',
        'Con eso ya puedes hacer la cuenta del día. Base más extra. Si está en el paso 3 y ayer necesitó cinco, fueron siete.',
      ],
    },
    {
      titulo: 'Doce no es un permiso',
      parrafos: [
        '«Entonces, ¿puedo llegar a doce?», pregunta. Es la pregunta exacta, y la respuesta tiene dos partes.',
        'Primera: pasando de doce no se sigue solo. Desde los doce años de edad, **si alguien necesita más de doce inhalaciones en veinticuatro horas, contando la base, tiene que buscar atención médica** [1]. No porque la trece sea venenosa. Es porque un asma que pide trece se está saliendo de las manos.',
        'Segunda: doce no es una meta. La mayoría de la gente necesita muchas menos [1]. Alguien que llega a ocho o nueve varios días seguidos todavía no pasó la raya, y ya debería estar llamando. Lo mismo quien empeora rápido, con el número que sea.',
        '¿De dónde sale el doce? Doce inhalaciones liberan cincuenta y cuatro microgramos de formoterol [4], que son setenta y dos medidos. Esa cantidad se puso a prueba en doce personas con asma estable, tres días seguidos. La toleraron bien, y el corazón se aceleró menos que con dosis altas de terbutalina, un pariente del salbutamol. Con ciento veinte microgramos medidos, en otras quince personas, tampoco hubo problemas serios [5].',
        'Es tranquilizador, y también es poco: menos de treinta personas estables, durante tres días. No es lo mismo que una persona mayor con arritmia en una vereda. Por eso temblor fuerte, palpitaciones o dolor en el pecho se consultan sin esperar a completar ninguna cuenta.',
        'Quizá hayas leído que doce es «el máximo permitido». Así lo decía una guía práctica de 2022 [4]. GINA lo dice hoy de otra manera, y es mejor: el número ya no le pone un techo al medicamento. **Le pone una alarma a la persona.**',
      ],
    },
    {
      titulo: 'Lo que MART no perdona',
      parrafos: [
        'No cualquier inhalador sirve. Tiene que llevar formoterol, porque empieza rápido, y un corticoide en dosis baja por inhalación. La budesonida con formoterol tiene casi toda la evidencia. La beclometasona con formoterol, en la presentación de cien y seis, también sirve en adultos [1].',
        '**La presentación de cuatrocientos y doce no se usa para MART.** Tampoco la de beclometasona de doscientos y seis [1]. Es lógico: si cada inhalación trae el doble, doce traerían el doble de todo. Hay un presurizado más suave, de cien y tres medidos, que sí se puede usar. Con ese se duplica el número de inhalaciones [1].',
        'Si el aparato es presurizado, GINA recomienda espaciador, y agitarlo justo antes de cada disparo [1]. Después de las dosis fijas, la persona se enjuaga y escupe, para que el corticoide no se quede en la boca. Tras las de alivio no hace falta, si no es cómodo [1]. Nadie se enjuaga en medio de un ahogo.',
        'El tropiezo más común no tiene que ver con el aparato. Es que la persona oye «cuando la necesite» y borra lo demás. Deja la base y usa solo lo extra. Eso puede ser un tratamiento válido, el de los pasos 1 y 2. Pero no es el que le formularon.',
      ],
    },
    {
      titulo: 'Que te lo cuente él',
      parrafos: [
        'Ya explicaste. Ahora falta saber si pasó al otro lado. En vez de preguntar «¿entendió?», pídele que te lo cuente como si le enseñara a su sobrino.',
        '«Una con el tinto y una antes de acostarme», empieza. «Si me ahogo, me pongo una y espero. Si no se me quita, otra. Hasta seis de un jalón. Si en el día voy para trece, busco la orilla». Se detiene. «Y las dos cajas son la misma cosa».',
        'Le falta un detalle, y se lo agregas: buscar la orilla es ir a urgencias, y también se va antes de trece si empeora rápido o si no puede hablar de corrido. Vive a cuarenta minutos en lancha del hospital. Con esa distancia, le conviene salir con ocho o nueve, no con doce. Lo escriben juntos en una hoja, que es su plan de acción. GINA pide que toda persona con asma tenga uno [1].',
        'Tres semanas después llueve de verdad. Un resfriado le aprieta el pecho. El martes suma dos de base y cinco extra: siete. El miércoles, a mediodía, va por nueve. Deja la chalupa amarrada y se va para urgencias en la de un vecino, respirando corto, pero hablando.',
        'Le ponen tratamiento y vuelve a los cuatro días, con la hoja doblada en la bolsa impermeable. «Antes yo habría esperado a la noche», dice. «Es que uno achicando se siente trabajando, y no se da cuenta de que se está hundiendo».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'Una inhalación, contada en tres sitios',
      alt: 'Esquema de una inhalación: dentro del aparato son 200 y 6 microgramos medidos; al salir por la boquilla, 160 y 4,5 liberados; al pulmón llega una parte menor que ninguna etiqueta indica.',
      origen: 'Una inhalación de budesonida-formoterol',
      nodos: [
        { icono: 'Scale', titulo: 'Dentro del aparato', efecto: 'Dosis medida: 200/6 µg', texto: 'Lo que se separa para esa inhalación.', tono: 'normal' },
        { icono: 'Wind', titulo: 'En la boquilla', efecto: 'Dosis liberada: 160/4,5 µg', texto: 'Una parte quedó en el aparato.', tono: 'normal' },
        { dibujo: 'pulmon', titulo: 'En el pulmón', efecto: 'Ninguna etiqueta lo dice', texto: 'Depende de la técnica y del dispositivo.', tono: 'alerta' },
      ],
      resultado: '200/6 y 160/4,5 son el mismo inhalador. No se convierte una en otra sumando inhalaciones.',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'MART desde los 12 años, en medida y en liberada',
      alt: 'Tabla de inhalaciones por día con su equivalente en dosis medida y liberada de budesonida y formoterol, para los pasos 3 y 4 y para doce inhalaciones.',
      columnas: ['Situación', 'Inhalaciones', 'Medida (budesonida/formoterol)', 'Liberada (budesonida/formoterol)'],
      filas: [
        ['Cada inhalación', '1', '200/6 µg', '160/4,5 µg'],
        ['Paso 3, base del día', '2', '400/12 µg', '320/9 µg'],
        ['Paso 4, base del día', '4', '800/24 µg', '640/18 µg'],
        ['Tope en una sola ocasión', '6', '1.200/36 µg', '960/27 µg'],
        ['Más de esto en 24 horas: buscar atención', '12', '2.400/72 µg', '1.920/54 µg'],
      ],
      nota: 'Los totales son multiplicaciones hechas para esta clase. «400/12 al día» aquí son dos inhalaciones de 200/6. No es el inhalador de 400/12, que no se usa para MART.',
      fuente: 'Dosis por inhalación, tope y señal: GINA 2026, tabla 2 [1]. Los 54 µg liberados: Reddel et al., 2022 [4].',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'Me ahogo: ¿qué hago?',
      alt: 'Flujo para una persona con MART: inhalar una vez y esperar, repetir hasta seis en la misma ocasión y buscar atención si no mejora, si empeora rápido o si pasa de doce en el día.',
      preguntas: [
        { pregunta: '¿Puedes hablar de corrido?', respuestas: [
          { cuando: 'No', hacer: 'Pide ayuda y ve a urgencias. Usa tu inhalador mientras llegas.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Una inhalación. Espera unos minutos.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Se alivió?', respuestas: [
          { cuando: 'Sí', hacer: 'Anótala. Sigue con tu dosis fija de siempre.', tono: 'bien' },
          { cuando: 'No', hacer: 'Repite de a una, sin pasar de 6 en esta ocasión.', sigue: true, tono: 'alerta' },
        ] },
        { pregunta: 'Suma las de hoy, con las fijas', respuestas: [
          { cuando: 'Ya mejoré y voy lejos de 12', hacer: 'Continúa y vigila.', tono: 'bien' },
          { cuando: 'Llevo varios días subiendo', hacer: 'Pide una cita pronto, sin esperar a 12.', tono: 'alerta' },
          { cuando: 'No mejoro con 6, empeoro rápido o necesito más de 12', hacer: 'Busca atención hoy mismo.', tono: 'alto' },
        ] },
      ],
      nota: 'Es un modelo para enseñar. El plan de cada persona lo acuerda con quien la trata y tiene en cuenta a qué distancia está el hospital.',
      fuente: 'Elaborado con la referencia 1.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'dato', dato: '12 en 24 horas', titulo: 'Es una alarma, no una cuota',
      texto: 'Suma las fijas y las de alivio. Si una persona de 12 años o más necesita más de 12 inhalaciones en un día, busca atención. En niños de 6 a 11 años la alarma suena en 8 y el inhalador es otro.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'En la entrega de hoy, la caja de una señora pasó de «160/4,5» a «200/6». Pregunta si debe usar menos. ¿Qué le dices?',
      opciones: [
        { texto: 'Que use una menos al día, porque la nueva es más fuerte', correcta: false, retro: 'Quedaría con menos tratamiento del formulado. La dosis es la misma, contada antes de salir del aparato.' },
        { texto: 'Que siga igual, porque las dos cajas traen la misma dosis', correcta: true, retro: 'Correcto. Una cuenta lo que se mide y la otra lo que sale. Conviene comprobar que el dispositivo también sea el mismo, por la técnica.' },
        { texto: 'Que devuelva la caja, porque hubo un error de entrega', correcta: false, retro: 'No hay error por ese cambio de números. Devolverla la dejaría sin inhalador.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Un hombre en el paso 4 usó ayer sus inhalaciones fijas y seis de alivio, repartidas en el día. ¿Cuántas fueron?',
      opciones: [
        { texto: 'Seis, porque solo cuentan las de alivio', correcta: false, retro: 'La cuenta incluye las fijas. Si se dejan por fuera, la alarma suena tarde.' },
        { texto: 'Ocho, porque las fijas son dos cada día', correcta: false, retro: 'Dos al día es la base del paso 3. En el paso 4 son dos en la mañana y dos en la noche.' },
        { texto: 'Diez, porque las fijas son cuatro al día', correcta: true, retro: 'Eso es: cuatro más seis. No pasó de doce, pero diez en un día es una razón para llamar.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'La fórmula dice «budesonida-formoterol 400/12: una cada 12 horas y una cuando la necesite». ¿Qué haces?',
      opciones: [
        { texto: 'Llamar, porque esa presentación no se usa de alivio', correcta: true, retro: 'Así es. Como dosis fija puede existir. Como alivio, cada inhalación traería el doble. Se aclara antes de entregar.' },
        { texto: 'Entregar, y explicar que use la mitad en cada ahogo', correcta: false, retro: 'Una inhalación no se parte. Y no te corresponde rediseñar la fórmula en el mostrador.' },
        { texto: 'Entregar, porque lleva formoterol y eso es suficiente', correcta: false, retro: 'Llevar formoterol es una condición. La otra es que cada inhalación sea de dosis baja.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: 'Fórmulas que confunden',
      texto: 'El examen avanzado de asma incluye presentaciones y dosis. Léelas preguntándote si la cifra es medida o liberada.',
      boton: 'Hacer el examen avanzado', ruta: '/examenes/examen-avanzado-de-asma',
    },
    {
      titulo: 'Lleva MART a un paciente',
      texto: 'Abre el caso clínico de asma y escribe, en cuatro renglones, el plan que le explicarías a esa persona.',
      boton: 'Abrir el caso', ruta: '/casos-clinicos/asma',
    },
  ],
  ejemploResuelto: {
    titulo: '¿Cuánto debe durar el inhalador?',
    enunciado: 'Una mujer está en el paso 4: dos inhalaciones en la mañana y dos en la noche, y una a necesidad. Su inhalador trae 120 dosis. Quiere saber cuánto le dura y tú quieres saber si el próximo mes puedes sospechar algo.',
    pasos: [
      { titulo: 'Calcula la base', accion: '2 + 2 = 4 inhalaciones fijas al día.', porque: 'La base es lo único seguro. Lo extra cambia de un día a otro.' },
      { titulo: 'Divide', accion: '120 ÷ 4 = 30 días, si nunca necesitara alivio.', porque: 'Es la duración máxima cuando el tratamiento se cumple.' },
      { titulo: 'Agrega un alivio razonable', accion: 'Con 2 extra al día serían 6: 120 ÷ 6 = 20 días.', porque: 'Muestra que una caja al mes puede quedarse corta. Hay que avisarlo antes, para que no deje la base por ahorrar.' },
      { titulo: 'Interpreta lo contrario', accion: 'Si el inhalador le dura 45 días, usó 120 ÷ 45 = 2,7 al día.', porque: 'Es menos que la base. No está haciendo el paso 4, aunque la fórmula lo diga.' },
      { titulo: 'Conversa', accion: 'Preguntas qué pasó, sin acusar. ¿Se le olvidan? ¿Le da miedo? ¿Entendió que era solo a necesidad?', porque: 'La cuenta señala un problema y no dice cuál es.' },
    ],
    conclusion: 'Una división te dijo dos cosas: cuándo pedir la próxima caja y cuándo sospechar que falta tratamiento.',
  },
  practica: {
    titulo: 'La semana de Jerónima', objetivo: [1, 3, 5],
    enunciado: 'Jerónima, de 29 años, está en el paso 3 de MART con 200/6 medidos. Tiene gripa. Anotó sus inhalaciones de alivio: lunes 1, martes 3, miércoles 6, jueves 8 hasta las cinco de la tarde. No dejó las fijas; el jueves le falta la de la noche.',
    preguntas: [
      '¿Cuántas inhalaciones suma cada día?',
      '¿En qué momento debió pedir ayuda y qué le dices el jueves a las cinco?',
      '¿Cuánto formoterol liberado recibió el miércoles?',
    ],
    pistas: [
      'En el paso 3 la base son dos al día, y el jueves solo lleva una.',
      'Mira la tendencia y no solo el número final.',
      'Cada inhalación libera 4,5 microgramos.',
    ],
    solucion: [
      'Lunes 3, martes 5, miércoles 8, jueves 9 a las cinco de la tarde, y serían 10 con la de la noche.',
      'La alarma de más de 12 no ha sonado, pero lleva cuatro días subiendo. El miércoles ya era momento de llamar. El jueves a las cinco le recomiendas que la valoren hoy: si espera, la noche la va a encontrar peor y con menos opciones.',
      'Ocho por 4,5 son 36 microgramos liberados. En dosis medida serían 48. Si alguien te da una cifra, pregunta cuál de las dos es.',
      'Le reconoces que hizo bien en anotar y en no dejar las fijas. Le propones que en su plan quede escrito «si subo tres días seguidos, llamo».',
    ],
  },
  caso: {
    titulo: 'La nota de la enfermera', objetivo: [1, 4],
    contexto: 'Una enfermera de urgencias te escribe: «Paciente de 41 años en MART con budesonida-formoterol 160/4,5. Le voy a dar salbutamol para que lo use en la casa cuando se ahogue y le digo que deje el otro solo para mañana y noche. Así no se pasa de formoterol. ¿Te parece?».',
    pregunta: '¿Qué le contestas?',
    opciones: [
      { texto: 'Que sí, porque así se separa cada función y nadie se confunde', correcta: false, retro: 'Se pierde lo principal de MART: que el alivio lleve corticoide el día que más se necesita. Y agrega un segundo aparato.' },
      { texto: 'Que en casa siga con el mismo de alivio y le enseñen la alarma de las doce', correcta: true, retro: 'Correcto. En MART el alivio es el mismo inhalador. El temor al formoterol se atiende enseñando a contar y a pedir ayuda. En urgencias sí se usa salbutamol cuando el equipo lo decide.' },
      { texto: 'Que cambie las fijas por salbutamol y deje la budesonida para el ahogo', correcta: false, retro: 'Eso quita la base y convierte el salbutamol en un tratamiento regular, que vuelve los bronquios más irritables.' },
    ],
  },
  errores: [
    { error: 'Decir «use las que necesite» y dejarlo ahí.', correccion: 'Completa la instrucción: de a una, con unos minutos de espera, hasta seis por ocasión, y atención si necesita más de doce en el día [1].' },
    { error: 'Creer que 160/4,5 es una dosis menor que 200/6.', correccion: 'Son la dosis liberada y la dosis medida del mismo inhalador [1]. El número de inhalaciones no cambia.' },
    { error: 'Contar solo las inhalaciones de alivio.', correccion: 'La alarma de doce incluye las fijas. En el paso 4 la persona ya empieza el día con cuatro.' },
    { error: 'Dejar las fijas el día que se usaron varias de alivio.', correccion: 'Lo extra se suma, no reemplaza. La base sigue igual [1].' },
    { error: 'Agregar salbutamol a quien está en MART «por seguridad».', correccion: 'El alivio de MART es el mismo inhalador. El salbutamol en el bolsillo termina ganándole.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué recibe de más en su peor día una persona con MART, frente a quien se alivia con salbutamol?', respuesta: 'Corticoide. Cada inhalación de alivio desinflama además de abrir.' },
    { objetivo: 2, pregunta: 'Un estudio habla de 72 µg de formoterol al día y otro de 54. ¿Pueden ser las mismas inhalaciones?', respuesta: 'Sí. Doce inhalaciones son 72 µg medidos y 54 liberados. Hay que mirar qué dosis informa cada uno.' },
    { objetivo: 3, pregunta: '¿Cuáles son los dos números que la persona debe recordar además de su base?', respuesta: 'Seis, el tope en una misma ocasión, y doce, la suma del día que obliga a buscar atención si se pasa.' },
    { objetivo: 4, pregunta: '¿Por qué la presentación de 400/12 no se usa para MART?', respuesta: 'Porque cada inhalación de alivio llevaría el doble de corticoide y de formoterol.' },
    { objetivo: 5, pregunta: '¿Cómo compruebas que alguien entendió?', respuesta: 'Pidiéndole que te lo cuente con sus palabras y que muestre cómo inhala. «¿Entendió?» casi siempre se contesta que sí.' },
  ],
  resumen: [
    'MART es un inhalador con dos oficios: una base todos los días y lo extra cuando hay síntomas.',
    '200/6 es lo que se mide y 160/4,5 lo que sale. Es el mismo inhalador y se cuenta igual.',
    'De a una, esperando unos minutos, hasta seis por ocasión.',
    'Más de doce en veinticuatro horas, con las fijas incluidas, es una alarma para buscar atención. No es una cuota.',
    'La educación termina cuando la persona te explica su plan a ti.',
  ],
  referencias: [GINA, SOBIERAJ, RODRIGUEZ_SMART, SMART, TOTTERMAN],
  keywords: ['MART', 'SMART', 'budesonida-formoterol', 'dosis medida y dosis liberada', '12 inhalaciones en 24 horas', 'plan de acción para el asma', 'formoterol', 'educación al paciente con asma'],
};
