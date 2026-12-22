/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: Mehta 2021 (pasos de la pluma y días de uso), Xie 2026
 *     (resumen de evidencia en lipohipertrofia), consenso ADA/EASD de tipo 1
 *     (2021), Mehrabbeik 2022, Bari 2023, Hacene 2020, Yu 2023, Hirsch 2020 y
 *     Jemai 2024;
 *   resumen: Frid 2016, Guo 2026 y Cochrane 2023 (el texto completo no abrió).
 *
 * Donde las fuentes difieren, se dice: la frecuencia de la lipohipertrofia
 * (29 a 76 % en Guo; 70,5 % en Xie), cada cuánto examinar la piel y cuántas
 * veces rodar una insulina turbia (12 a 15 en Hirsch; 20 o más en Hacene).
 * Los días de uso son los de Mehta; los de cada marca no se verificaron.
 *
 * Cálculos propios: 46 unidades menos 5,6 % = 43,4; menos 30 % = 32,2.
 * 3 plumas de 3 mL × 100 unidades = 900; 900 ÷ (30 + 2 de prueba) = 28 días.
 */
import { FRID, T1D, MEHTA, LHEVID, GUOLH, YU, COCHRANE, YAZD, HIRSCH, ARGELIA, CANADA } from './fuentes.mjs';

export default {
  titulo: 'Técnica de inyección con pluma, rotación de sitios, lipohipertrofia y conservación',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia de la Diabetes. Hoy no vamos a hablar de dosis ni de marcas. Vamos a hablar de manos: cómo se arma la pluma, dónde se clava, cuánto se espera y dónde se guarda. Son detalles pequeños, y una insulina perfecta se pierde en cualquiera de ellos.' },
  objetivo: 'El objetivo de esta clase es que puedas ver a alguien inyectarse, encontrar el error en menos de tres minutos y corregirlo sin regañar.',
  gancho: {
    titulo: 'El rinconcito donde no duele',
    texto: 'Doña Blanca tiene un lugar favorito. Está a la izquierda del ombligo, es blandito y ahí la aguja no se siente. Lleva seis años poniéndose la insulina en ese mismo punto. En ese tiempo la dosis pasó de 28 a 46 unidades, y ni así baja la glucosa. El sábado, su nieta la convenció de cambiar de sitio y le ayudó a inyectarse en el muslo. Las mismas 46 unidades. Tres horas después estaban en urgencias, con una glucosa de 38 mg/dL. La nieta no se perdona. Y sin embargo, tenía razón en cambiar el sitio.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional de bata blanca muestra un pastillero a un grupo de personas mayores sentadas alrededor de una mesa.',
      pie: 'La técnica se aprende viendo y haciendo. Un folleto solo no alcanza.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/lipohipertrofia-gigante-en-abdomen.webp', ancho: 750, alto: 586,
      alt: 'Abdomen de una persona con un abultamiento grande y liso debajo del ombligo.',
      pie: 'El abdomen de una mujer de sesenta y siete años con diabetes tipo 2. El bulto debajo del ombligo es lipohipertrofia: grasa que creció donde se inyectaba siempre. Era firme y no dolía. Usaba la misma aguja hasta una semana, para ahorrar, y prefería ese lugar porque lo sentía menos. Llegó al hospital por hipoglucemias graves. Es un caso extremo; la mayoría son más pequeños y hay que buscarlos con los dedos.',
      credito: { fuente: 'Jemai C, Mehrez A, Dhieb N, et al. Cureus. 2024;16(11):e73835, figura 1', url: 'https://doi.org/10.7759/cureus.73835', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/lipohipertrofia-que-se-borra-en-ecografia.webp', ancho: 731, alto: 234,
      alt: 'Tres ecografías de la misma zona de piel. Una línea amarilla rodea una zona clara que se achica en la segunda y ya no se ve en la tercera.',
      pie: 'La misma piel, vista por ecografía en tres momentos. En a, la línea amarilla rodea una lipohipertrofia extensa. En b, seis meses después de dejar de inyectarse ahí, quedó un nódulo pequeño. En c, a los doce meses, ya no se ve. Es una sola persona del estudio: otras lesiones tardan más o no desaparecen.',
      credito: { fuente: 'Yu J, Wang H, Zhou M, et al. Diagnostics (Basel). 2023;13(9):1515, figura 3', url: 'https://doi.org/10.3390/diagnostics13091515', licencia: 'CC BY 4.0', cambios: 'Recorte: se retiró el texto inferior.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Una persona con obesidad necesita una aguja más larga?',
      respuesta: 'No. La piel mide casi lo mismo en todos; lo que cambia es la grasa que está debajo. Con cuatro milímetros se llega a ella.',
    },
    {
      pregunta: 'Si alguien se inyecta donde ya no siente la aguja, ¿es buena señal?',
      respuesta: 'Es para preocuparse. En una lipohipertrofia la aguja se siente menos, pero la insulina entra mal: a veces poca, a veces mucha.',
    },
  ],
  objetivos: [
    'Enseñar los pasos de una inyección con pluma y explicar para qué sirve cada uno.',
    'Escoger la aguja y organizar la rotación de sitios.',
    'Reconocer una lipohipertrofia con la vista y los dedos.',
    'Explicar por qué al cambiar a piel sana puede hacer falta menos insulina.',
    'Orientar sobre cómo guardar la insulina, también en clima caliente.',
  ],
  conceptos: [
    { icono: 'Layers', termino: 'Tejido subcutáneo', definicion: 'La capa de grasa que está entre la piel y el músculo. Es el destino de la insulina: ahí se absorbe a la velocidad prevista.' },
    { icono: 'Droplet', termino: 'Prueba de seguridad', definicion: 'Marcar dos unidades, apuntar hacia arriba y presionar hasta ver una gota. Demuestra que la aguja está libre y que no hay aire.' },
    { icono: 'Shuffle', termino: 'Rotación', definicion: 'Cambiar de punto en cada inyección, con más de un centímetro de separación, y cambiar de zona de forma ordenada.' },
    { icono: 'Hand', termino: 'Lipohipertrofia', definicion: 'Un bulto o una zona gruesa de grasa que aparece donde se inyecta muchas veces. Absorbe la insulina de manera irregular.' },
    { icono: 'Thermometer', termino: 'Insulina en uso', definicion: 'La pluma que ya se abrió. Puede estar a temperatura ambiente por un número limitado de días, distinto para cada insulina.' },
  ],
  mapa: {
    centro: 'Que la insulina llegue adonde debe',
    ramas: [
      { titulo: 'La pluma', icono: 'Syringe', nodos: ['Aguja nueva de 4 milímetros', 'Dos unidades de prueba y ver la gota', 'Contar hasta diez antes de sacarla'] },
      { titulo: 'El sitio', icono: 'MapPin', nodos: ['Abdomen, muslos, nalgas y brazos', 'Más de un centímetro entre pinchazos', 'Una zona por semana'] },
      { titulo: 'La piel', icono: 'Hand', nodos: ['Mirar y palpar, por lo menos una vez al año', 'No inyectar en los bultos', 'Al cambiar de sitio, revisar la dosis'] },
      { titulo: 'La nevera', icono: 'Snowflake', nodos: ['Sin abrir: en la nevera, nunca congelada', 'En uso: contar los días', 'Lejos del sol y del carro cerrado'] },
    ],
  },
  secciones: [
    {
      titulo: 'Los pasos, y por qué ninguno sobra',
      parrafos: [
        'Imagina que la persona abre su bolsa y te muestra cómo lo hace. Tú no interrumpes. Miras.',
        'Primero la aguja: nueva y bien enroscada. Después la prueba. Se marcan dos unidades, se apunta hacia el techo y se presiona hasta que salga una gota [1]. Mucha gente se la salta porque «se bota insulina». Es al contrario. Si la aguja está tapada o hay aire, sin esa gota nadie se entera, y la dosis completa se queda en la pluma.',
        'Luego se marca la dosis y se clava derecho, a noventa grados. Se presiona el botón hasta el fondo. Y aquí viene el error más repetido: sacar la aguja de una vez. **Hay que esperar unos diez segundos con la aguja adentro** [1]. Otras fuentes aceptan de seis a diez [2]. La insulina sale por un canal finísimo y necesita ese tiempo.',
        'En un estudio hecho en Argelia, solo una de cada cuatro personas esperaba los diez segundos [3]. Si al retirar la aguja se ve una gota en la piel, o el resorte sigue goteando, ya sabes qué preguntar: «¿Hasta cuánto cuenta?».',
        'Si la insulina es turbia, se rueda antes de todo lo demás. Hay fuentes que piden de doce a quince vueltas y otras que piden veinte o más [3,4]. El número importa menos que el resultado: que se vea pareja, sin grumos ni fondo blanco.',
      ],
    },
    {
      titulo: 'Aguja corta para todo el mundo',
      parrafos: [
        'La grasa que está debajo de la piel es el lugar donde la insulina se comporta como prometen los libros. Más profundo está el músculo. Ahí se absorbe más rápido, y con una insulina larga eso puede causar una hipoglucemia grave [5].',
        'Por eso las recomendaciones internacionales prefieren la aguja más corta: cuatro milímetros en pluma y seis en jeringa, sin importar el peso [5]. Suele sorprender. La gente cree que, si hay más barriga, hace falta más aguja. Pero el grosor de la piel casi no cambia con la obesidad, y cuatro milímetros a noventa grados llegan bien a la grasa [6].',
        'Cada aguja es para una sola vez. En la vida real pasa otra cosa. En un grupo de trescientas personas en Irán, el 87 % usaba la misma más de cinco veces [7]. A veces es costumbre y a veces es bolsillo. Pregunta sin juzgar, porque la solución es distinta. Si es por costo, vale más buscar juntos cómo conseguirlas que repetir la regla.',
        'Y la aguja usada no va a la bolsa de la basura. Va a un recipiente duro, con tapa, para que no pinche a quien recoge.',
      ],
    },
    {
      titulo: 'Lo que crece en el mismo punto',
      parrafos: [
        'La insulina hace crecer la grasa. Si cae siempre en el mismo lugar, ese pedacito engorda y se endurece. Se llama **lipohipertrofia**. No es alergia, no es infección y no suele doler. Ese es el problema: como duele menos, la persona vuelve.',
        'Es mucho más común de lo que parece. Un panel internacional la calcula entre el 29 y el 76 % de quienes se inyectan insulina [8]. Un resumen de evidencia de 2026 habla del 70 % en el mundo [9]. Los números varían porque algunos la buscan con la vista, otros con las manos y otros con ecografía.',
        'Lo que hace adentro explica a doña Blanca. La insulina entra en esa grasa a su antojo, unas veces lenta y otras de golpe. La glucosa sube y baja sin razón aparente. Tener estos bultos se asocia con siete veces más hipoglucemias inexplicadas [9], y las dosis llegan a ser hasta un veinticinco por ciento más altas [8].',
        'Se encuentra con la vista y con los dedos. Buena luz, la persona de pie y luego acostada. Se pasa la mano despacio, buscando una zona más firme que la de al lado, y se pellizca para comparar [9]. En la farmacia puedes enseñarle a hacerlo ella misma y preguntarle: «Muéstreme con un dedo dónde se inyecta». Si señala siempre el mismo punto, ya hay motivo para remitirla a que la examinen.',
        'Las fuentes no coinciden en cada cuánto revisar. Unas dicen al menos una vez al año [6]. Un panel más reciente propone cada seis meses durante los dos primeros años, y después una vez al año [8].',
      ],
    },
    {
      titulo: 'Un mapa para no repetir',
      parrafos: [
        'Rotar no es ponérsela «por ahí, donde caiga». Es un plan. El abdomen se divide en cuatro partes, como una arepa en cuartos. Cada muslo, cada nalga y cada brazo, en dos. Se usa una parte por semana y, dentro de ella, cada pinchazo se separa más de un centímetro del anterior [9].',
        'Un centímetro es más o menos el ancho de un dedo. Esa medida se le queda a cualquiera.',
        'Hay un truco para quien se inyecta varias veces. Conviene usar la misma zona a la misma hora: la del desayuno siempre en el abdomen, la de la noche siempre en el muslo. Así la absorción cambia menos de un día al otro. Y si a una hora se ponen dos insulinas, van en sitios distintos [9].',
        'La buena noticia es que el bulto cede. Cuando se deja descansar, uno de tipo nodular puede desaparecer en unos seis meses [9]. En un estudio con ecografía, los diez que se siguieron se borraron [10]. Otros tardan más, y unos pocos necesitan cirugía.',
      ],
    },
    {
      titulo: 'Cambiar de sitio sin terminar en urgencias',
      parrafos: [
        'Vuelve a la nieta de doña Blanca. Tenía razón en el sitio. Lo que no sabía es que **la piel sana absorbe mejor**, y que esas 46 unidades estaban calculadas para una piel que dejaba perder una parte.',
        'Cuando alguien pasa de un bulto a tejido sano, la insulina que necesita puede bajar entre un 5,6 y un 30 % [9]. En doña Blanca eso sería quedar entre 32 y 43 unidades. El rango es ancho y nadie puede adivinar dónde cae cada quien. Por eso la reducción se decide con quien formula y se vigila midiendo más seguido durante los días siguientes.',
        'Entonces el orden correcto es este. Encuentras el bulto. Avisas. Se acuerda una dosis más baja. Y solo después se cambia de sitio, con glucómetro en mano y algo dulce cerca. Decir «póngasela en otra parte» y nada más, cuando la dosis es alta, puede hacer daño.',
        'Ahora doña Blanca se aplica 36 unidades en el muslo y amanece en 118. No se convirtió en otra paciente. Por primera vez en años, la insulina que marca es la que le entra.',
      ],
    },
    {
      titulo: 'La nevera, el bolso y la costa',
      parrafos: [
        'La insulina cerrada vive en la nevera, sin tocar el congelador. Si se congeló, se bota, aunque se haya descongelado y se vea bien. La recomendación de protegerla del congelamiento no admite excepciones [11].',
        'La pluma en uso puede estar afuera, y así molesta menos al inyectarse. Lo que hay que contar son los días: hasta 28 para la glargina de cien, y hasta 56 para la degludec y la glargina de trescientas [1]. Para las demás, el número está en el inserto de cada producto. Una etiqueta con la fecha de apertura resuelve la mitad de los olvidos.',
        '¿Y si no hay nevera, o se va la luz tres días? Una revisión Cochrane buscó qué pasa con la insulina humana cerrada. Encontró que puede conservarse hasta seis meses a no más de 25 grados, o hasta dos meses a no más de 37, sin perder potencia de manera importante [11]. Es información para situaciones difíciles, y viene en buena parte de los fabricantes. Con nevera disponible, se sigue lo que dice la caja.',
        'La misma revisión recoge algo sencillo y útil: las vasijas de barro, que se refrescan con el agua que se evapora, ayudan a bajar la temperatura en lugares muy calientes [11]. En una vereda de la costa eso puede ser la diferencia.',
        'Lo que no perdona es el carro cerrado al sol, la repisa sobre la estufa o el bolsillo todo el día. Pregunta por ese trayecto: «¿Dónde está la pluma entre las siete de la mañana y las siete de la noche?». A veces la glucosa alta se explica ahí.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1, titulo: 'Una inyección con pluma, paso a paso',
      alt: 'Tabla de siete pasos de la inyección con pluma, con el motivo de cada uno y lo que se ve cuando sale mal.',
      columnas: ['Paso', 'Para qué', 'Lo que delata el error'],
      filas: [
        ['Lavar las manos y revisar nombre y fecha', 'Evitar la insulina equivocada o vencida', 'Dos plumas parecidas en la misma bolsa'],
        ['Rodar la pluma si la insulina es turbia', 'Que cada dosis lleve lo mismo', 'Fondo blanco o grumos'],
        ['Poner una aguja nueva', 'Que no se tape ni lastime', 'La aguja viene puesta desde la casa'],
        ['Marcar 2 unidades y ver una gota', 'Comprobar que sale insulina', '«Eso me lo salto, para no gastar»'],
        ['Marcar la dosis y entrar a 90 grados', 'Llegar a la grasa y no al músculo', 'Aguja inclinada o a través de la ropa'],
        ['Presionar y contar hasta 10', 'Que entre la dosis completa', 'Una gota en la piel al salir'],
        ['Retirar la aguja y botarla en un recipiente duro', 'Evitar pinchazos y fugas', 'La pluma se guarda con la aguja puesta'],
      ],
      fuente: 'Mehta et al., 2021; Frid et al., 2016, y Xie et al., 2026.',
    },
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Lo que se encontró al mirar a la gente inyectarse',
      alt: 'Gráfico de barras: 87 % usó la aguja más de cinco veces y 53,5 % no rotaba bien, en un estudio de Irán.',
      eje: 'Porcentaje de personas',
      barras: [
        { etiqueta: 'Usó la misma aguja más de 5 veces', valor: 87, rotulo: '87 %', tono: 'alto' },
        { etiqueta: 'No rotaba bien los sitios', valor: 53.5, rotulo: '53,5 %', tono: 'alerta' },
      ],
      nota: 'Son 301 personas con diabetes tipo 2 atendidas en un solo centro de Irán; en Colombia puede ser distinto. En ese grupo, quienes tenían mejor técnica también tenían mejor HbA1c, aunque eso no prueba que una cosa cause la otra.',
      fuente: 'Mehrabbeik et al., 2022.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Encontraste una zona gruesa donde se inyecta',
      alt: 'Flujo de dos preguntas: si ha tenido hipoglucemias y si la dosis ya fue revisada.',
      preguntas: [
        { pregunta: '¿Ha tenido hipoglucemias o glucosas que suben y bajan sin explicación?', respuestas: [
          { cuando: 'Sí', hacer: 'Avisar hoy mismo a quien formula.', tono: 'alto', sigue: true },
          { cuando: 'No', hacer: 'Remitir para que la examinen y confirmen la zona.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Ya acordaron una dosis para la piel sana?', respuestas: [
          { cuando: 'Sí', hacer: 'Cambiar de sitio, medirse más seguido unos días y tener algo dulce a la mano.', tono: 'bien' },
          { cuando: 'No', hacer: 'No cambiar por cuenta propia con la dosis completa. Primero, la llamada.', tono: 'alerta' },
        ] },
      ],
      fuente: 'Elaborado con Xie et al., 2026.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'dato', titulo: 'Menos insulina en piel sana', dato: '5,6 a 30 %',
      texto: 'Al dejar una lipohipertrofia, la necesidad diaria puede bajar entre un 5,6 y un 30 %. Es un rango observado, no una regla: la reducción se define con quien formula.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Alguien retira la aguja apenas termina de presionar y queda una gota en la piel. ¿Qué pasó?',
      opciones: [
        { texto: 'La aguja era demasiado corta para él', correcta: false, retro: 'Con cuatro milímetros se llega bien a la grasa. Lo que faltó fue tiempo.' },
        { texto: 'La insulina estaba vencida', correcta: false, retro: 'Una insulina vencida no gotea más. La gota es insulina que no alcanzó a entrar.' },
        { texto: 'No esperó y perdió parte de la dosis', correcta: true, retro: 'Eso es. Contar hasta diez con la aguja adentro evita la fuga.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: '¿Cuál de estos planes de rotación está bien hecho?',
      opciones: [
        { texto: 'El mismo punto del abdomen, con aguja nueva cada vez', correcta: false, retro: 'La aguja nueva ayuda, pero repetir el punto hace crecer la grasa.' },
        { texto: 'Un cuarto del abdomen por semana, con un dedo de separación', correcta: true, retro: 'Correcto. Cambia de zona con orden y no repite el punto exacto.' },
        { texto: 'Un lugar distinto del cuerpo cada día, al azar', correcta: false, retro: 'El azar hace que la absorción cambie de un día a otro. Conviene la misma zona a la misma hora.' },
      ],
    },
    {
      despuesDe: 6, objetivo: 5,
      pregunta: 'La nevera se dañó y la insulina apareció congelada. Ya se descongeló y se ve transparente. ¿Qué haces?',
      opciones: [
        { texto: 'Se descarta y se consigue otra hoy', correcta: true, retro: 'Correcto. Congelarse la daña aunque se vea normal. Ayúdale a conseguir otra para que no pase la noche sin insulina.' },
        { texto: 'Se usa, porque recuperó su aspecto', correcta: false, retro: 'El aspecto no garantiza la potencia. Esa insulina no es confiable.' },
        { texto: 'Se usa con un poco más de dosis', correcta: false, retro: 'No hay manera de saber cuánta potencia perdió. Subir la dosis a ciegas es peligroso.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Entrena tu consejería',
      texto: 'Preguntas sobre entrevista, educación y seguimiento, con explicación en cada respuesta. Te toma unos minutos.',
      boton: 'Practicar ahora', ruta: '/examenes/examen-de-atencion-farmaceutica',
    },
    {
      titulo: 'Reporta lo que ves en la piel',
      texto: 'Las reacciones en el sitio de la inyección también se notifican. Repasa cómo hacerlo con este examen de farmacovigilancia.',
      boton: 'Repasar', ruta: '/examenes/examen-de-farmacovigilancia',
    },
  ],
  ejemploResuelto: {
    titulo: 'Tres minutos con Ovidio',
    enunciado: 'Ovidio tiene 55 años y usa 30 unidades de glargina U-100. Su glucosa en ayunas pasó de 120 a 190 en dos meses, sin cambios en la comida. Retira tres plumas de 3 mililitros cada mes. Dice que se inyecta «perfecto».',
    pasos: [
      { titulo: 'Pide ver, no contar', accion: '«¿Me muestra cómo lo hace? Aquí tengo una pluma de práctica».', porque: 'Quien se equivoca suele creer que lo hace bien. Preguntando no lo vas a descubrir.' },
      { titulo: 'Observa en silencio', accion: 'Enrosca una aguja usada, no hace la prueba y retira a los dos segundos.', porque: 'Son tres errores que hacen perder insulina en cada dosis.' },
      { titulo: 'Haz la cuenta de las plumas', accion: '3 plumas × 300 unidades = 900. Con 30 unidades más 2 de prueba, 900 ÷ 32 = 28 días.', porque: 'La cantidad retirada alcanza para el mes. No está olvidando dosis: las está perdiendo.' },
      { titulo: 'Corrige una sola cosa primero', accion: '«Cuente hasta diez antes de sacarla». Lo repite dos veces delante de ti. Después, la aguja nueva y la gota.', porque: 'Tres correcciones juntas se olvidan. Una, practicada, se queda.' },
      { titulo: 'Avisa lo que viene', accion: 'Le explicas que ahora puede entrar más insulina, que se mida cada mañana y que llame si baja de 70. Informas a su médico.', porque: 'Si corrige la técnica y mantiene la dosis, la glucosa puede bajar más de lo esperado.' },
    ],
    conclusion: 'Nadie subió la dosis, y ese era el riesgo. Antes de aumentar una insulina que «dejó de funcionar», conviene ver cómo se la aplican.',
  },
  practica: {
    titulo: 'Un viaje a Riohacha', objetivo: [1, 3, 5],
    enunciado: 'Rosalba viaja en bus quince horas para pasar un mes con su familia, en una casa con nevera pequeña y cortes de luz. Lleva cuatro plumas de NPH, tres cerradas y una en uso. Mientras hablan, te muestra el brazo: hay una zona firme del tamaño de una moneda, justo donde se inyecta.',
    preguntas: [
      '¿Cómo le recomiendas llevar y guardar las plumas?',
      '¿Qué paso de la técnica tiene que cuidar especialmente con la NPH?',
      '¿Qué haces con lo que viste en el brazo?',
    ],
    pistas: [
      'Piensa por separado en las cerradas y en la que está en uso. Y en la temperatura de una bodega de bus.',
      'La NPH se asienta.',
      'Cambiar de sitio es lo correcto, pero hay un paso antes.',
    ],
    solucion: [
      'En el equipaje de mano, dentro de una bolsa térmica, sin contacto directo con hielo. Al llegar, las cerradas a la nevera, lejos del congelador. La que está en uso puede estar afuera, a la sombra, por los días que diga el inserto. Si se va la luz, no se bota de inmediato: se guarda en el lugar más fresco y se consulta.',
      'Rodarla con suavidad hasta que se vea pareja, en cada dosis. Con el movimiento del bus también puede asentarse.',
      'Le muestras la diferencia con la piel de al lado y le explicas qué es. Llamas a su médico para acordar la dosis antes de cambiar de sitio, porque la necesidad puede bajar hasta un 30 %.',
      'Si viaja mañana y nadie responde, le pides que se mida más seguido y que lleve algo dulce. Y agendas la revisión.',
    ],
  },
  caso: {
    titulo: 'Subir o mirar', objetivo: [3, 4],
    contexto: 'Édgar tiene 48 años y diabetes tipo 1. En seis meses su dosis total pasó de 44 a 58 unidades, sin cambios de peso ni de comida. Tiene glucosas de 60 y de 300 el mismo día. Le formularon 64 unidades. Al palparse el abdomen contigo encuentra dos bultos, uno a cada lado del ombligo.',
    pregunta: '¿Qué comunicas a quien formula?',
    opciones: [
      { texto: 'Que se inyecta en dos bultos y propones revisar la dosis al cambiar de sitio', correcta: true, retro: 'Correcto. La variación y el aumento de dosis se explican por la lipohipertrofia. Al pasar a piel sana probablemente necesite menos, no más.' },
      { texto: 'Que entregas las 64 unidades y le recomiendas inyectarse en los muslos', correcta: false, retro: 'Es la combinación más peligrosa: más dosis y mejor absorción. Fue lo que casi le cuesta la vida a doña Blanca.' },
      { texto: 'Que los bultos son grasa normal y que la dosis nueva parece adecuada', correcta: false, retro: 'Son firmes, están donde se inyecta y coinciden con el aumento de dosis. No son un hallazgo normal.' },
      { texto: 'Que necesita una aguja de ocho milímetros para atravesar los bultos', correcta: false, retro: 'Los bultos no se atraviesan: se dejan descansar. Una aguja más larga acerca la insulina al músculo.' },
    ],
  },
  errores: [
    { error: 'Saltarse la prueba de dos unidades para ahorrar.', correccion: 'Sin la gota no se sabe si la aguja está libre. Se puede perder una dosis completa por cuidar dos unidades.' },
    { error: 'Usar una aguja larga en una persona con obesidad.', correccion: 'La piel tiene un grosor parecido en todos. Con cuatro milímetros se llega a la grasa y se evita el músculo.' },
    { error: 'Decir «cambie de sitio» sin hablar de la dosis.', correccion: 'La piel sana absorbe mejor. Antes del cambio se acuerda una dosis y después se vigila más la glucosa.' },
    { error: 'Guardar la pluma con la aguja puesta.', correccion: 'Entra aire y se escapa insulina. Se retira la aguja después de cada uso.' },
    { error: 'Dejar la insulina en la guantera del carro.', correccion: 'Un carro al sol se calienta en minutos. La insulina viaja con la persona, a la sombra.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Para qué sirve marcar dos unidades antes de la dosis?', respuesta: 'Para ver una gota y comprobar que la aguja está libre y que no hay aire.' },
    { objetivo: 2, pregunta: '¿Qué aguja de pluma se recomienda para la mayoría de las personas?', respuesta: 'La de cuatro milímetros, a noventa grados, sin importar el peso.' },
    { objetivo: 3, pregunta: '¿Cómo se busca una lipohipertrofia?', respuesta: 'Con buena luz, de pie y acostado. Se palpa despacio para encontrar una zona más firme y se pellizca para compararla con la piel vecina.' },
    { objetivo: 4, pregunta: '¿Por qué doña Blanca tuvo una hipoglucemia al cambiar de sitio?', respuesta: 'Porque su dosis había subido para compensar la mala absorción. En piel sana, las mismas 46 unidades entraron completas.' },
    { objetivo: 5, pregunta: '¿Cuántos días puede usarse una glargina U-100 abierta y cuántos una degludec?', respuesta: 'Hasta 28 días la glargina U-100 y hasta 56 la degludec, según la fuente revisada. Siempre se confirma en el inserto.' },
  ],
  resumen: [
    'Aguja nueva, gota de prueba, entrada a 90 grados y diez segundos de espera.',
    'La aguja de cuatro milímetros sirve para casi todos, sin importar el peso.',
    'Los bultos donde se inyecta explican muchas glucosas que suben y bajan sin razón.',
    'Al pasar a piel sana puede hacer falta entre un 5,6 y un 30 % menos de insulina: primero se acuerda la dosis.',
    'Cerrada, en la nevera y sin congelar; abierta, con la fecha escrita y lejos del calor.',
  ],
  referencias: [MEHTA, CANADA, ARGELIA, HIRSCH, FRID, T1D, YAZD, GUOLH, LHEVID, YU, COCHRANE],
  keywords: ['técnica de inyección de insulina', 'pluma de insulina', 'rotación de sitios', 'lipohipertrofia', 'aguja de 4 mm', 'conservación de la insulina', 'atención farmacéutica en diabetes'],
};
