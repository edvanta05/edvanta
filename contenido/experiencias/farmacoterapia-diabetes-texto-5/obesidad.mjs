/**
 * Fuentes consultadas el 22-dic-2026 en PubMed y PubMed Central.
 *
 * Texto completo (las partes que se citan): Davies 2027 (consenso ADA/EASD 2026).
 * Solo el resumen: Garvey 2023 (SURMOUNT-2), Davies 2021 (STEP 2), Nong 2026,
 * West 2026, Celletti 2026 (guía de la OMS), Karakasis 2025, Eisa 2026,
 * Kettner 2026 y Dilbaz 2026.
 * No se abrieron las fichas técnicas de los productos: por eso no se dan
 * esquemas de escalada, solo se remite a la ficha y a quien formula.
 *
 * Cálculos rehechos aparte:
 *   Marcela, 1,62 m: 92 kg es IMC 35,1; 83 kg es IMC 31,6; bajó 9 kg, el 9,8 %.
 *   Óscar: de 108 a 94 kg son 14 kg, el 13 %; 4,2 de 14 kg de masa magra, el 30 %.
 * Los casos son inventados.
 */
export default {
  titulo: 'Obesidad y diabetes tipo 2: tratamiento farmacológico del peso y uso responsable',
  estiloCitas: 'vancouver',
  duracion: '14 minutos de lectura',
  bienvenida: { texto: 'Qué bueno tenerte otra vez por aquí. Te damos la bienvenida a esta clase del Curso de Farmacoterapia de la Diabetes. Ya vimos estas inyecciones por el corazón y por el riñón. Hoy vamos a hablar de lo que pregunta casi todo el mundo: el peso. Es un tema en el que sobran las opiniones y falta información clara. Vamos con cifras, con respeto por quien vive con obesidad y con las advertencias que no caben en un video de treinta segundos.' },
  objetivo: 'Al final de la clase podrás decirle a una persona cuánto peso puede esperar perder, qué pasa si suspende el tratamiento y a qué señales debe prestarles atención.',
  gancho: {
    titulo: 'Vacaciones de la inyección',
    texto: 'Marcela tiene 44 años y diabetes tipo 2 desde los 38. Hace cinco meses pesaba 92 kilos. Hoy pesa 83 y no lo puede creer: volvió a amarrarse los zapatos sin contener la respiración. Viene por su semaglutida semanal, pero trae un plan. «Llevo la de este mes y en diciembre paro. Ya bajé, y así la glucosa la manejo con la pastilla». Además, su cuñada quiere quedarse con las dosis que sobren. ¿Qué le dirías?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800,
      alt: 'Una farmacéutica de bata muestra una lámina a cuatro personas sentadas alrededor de una mesa.',
      pie: 'Hablar del peso exige lo mismo que hablar de la presión: datos, tiempo y nada de regaños.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/musculo-del-abdomen-escaso-y-conservado.webp', ancho: 669, alto: 265,
      alt: 'Dos cortes del abdomen en tomografía con los músculos coloreados de rojo. En el de la izquierda la franja roja es delgada; en el de la derecha es gruesa.',
      pie: 'Dos personas en un corte del abdomen, con el músculo pintado de **rojo**. La de la izquierda tiene poca masa muscular. La de la derecha la conserva. Las dos tenían un cáncer y ninguna estaba en tratamiento para el peso, pero la imagen explica algo útil: por fuera, el tamaño de la cintura no dice cuánto músculo hay.',
      credito: { fuente: 'Hartmann V, Engelmann SU, Pickl C, et al. Sci Rep. 2024;14:25422, figura 1', url: 'https://doi.org/10.1038/s41598-024-73602-6', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/calculo-de-vesicula-en-ecografia.webp', ancho: 750, alto: 640,
      alt: 'Ecografía del abdomen. Una flecha amarilla señala un punto blanco brillante dentro de una cavidad negra, con una franja oscura que baja desde él.',
      pie: 'Un cálculo de vesícula en ecografía. La flecha señala la piedra, blanca y brillante, y la franja oscura que baja es su sombra. Es de una mujer de 39 años con obesidad que tenía dolor y vómito. Su cálculo **no** se debió a estos medicamentos, pero así se ve el problema que hay que sospechar.',
      credito: { fuente: 'Mateja HL, Rowe DA, Tsai A, et al. Cureus. 2024;16(10):e71719, figura 1', url: 'https://doi.org/10.7759/cureus.71719', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Piensa en alguien con la presión alta que toma su tableta y ya está en 120 sobre 78. ¿Le dirías que la deje porque ya se le arregló?',
      respuesta: 'No. Sabes que está en 120 porque la toma. Con el peso pasa lo mismo, aunque cueste más verlo así. El medicamento controla el hambre mientras está en el cuerpo.',
    },
  ],
  objetivos: [
    'Explicar por qué tratar la obesidad hace parte del tratamiento de la diabetes tipo 2.',
    'Comparar cuánto peso se pierde con cada medicamento y qué expectativa es realista.',
    'Anticipar qué ocurre al suspender el tratamiento.',
    'Reconocer las señales de alarma y cuidar la masa muscular durante la pérdida de peso.',
    'Decidir cuándo no entregar o no compartir un medicamento para el peso.',
  ],
  conceptos: [
    { icono: 'Scale', termino: 'Índice de masa corporal (IMC)', definicion: 'Peso en kilos dividido entre la estatura en metros, dos veces. Desde 30 se habla de obesidad. Es útil para empezar, pero **no muestra dónde está la grasa** ni cuánto músculo hay.' },
    { icono: 'Layers', termino: 'Grasa visceral', definicion: 'La que rodea el hígado, el intestino y el páncreas. Se relaciona más con la diabetes que la que se pellizca bajo la piel.' },
    { icono: 'Activity', termino: 'Masa magra', definicion: 'Todo lo que no es grasa: músculo, agua, órganos. Entre el 25 y el 39 % del peso que se pierde con estos medicamentos es masa magra [1].' },
    { icono: 'Repeat', termino: 'Enfermedad crónica y recurrente', definicion: 'Así define la Organización Mundial de la Salud la obesidad [2]. **Recurrente** significa que tiende a volver, y por eso el tratamiento es de largo plazo.' },
  ],
  secciones: [
    {
      titulo: 'El peso no es un tema aparte',
      parrafos: [
        'Durante años le dijimos a la gente con diabetes: «Y baje de peso». Era una frase de despedida, sin plan y sin fórmula. Hoy el peso está en el centro del tratamiento, porque el **exceso de grasa** es uno de los motores de la diabetes tipo 2 [3].',
        'Lo que se gana depende de cuánto se baja. Con un 5 % mejora la grasa del hígado. Entre un 10 y un 15 % la diabetes misma puede cambiar de curso, y algunas personas llegan a la **remisión** [3]. Remisión no es curación. Es tener la glucosa en rango sin medicamentos, y se sigue vigilando.',
        'Marcela ha perdido 9 de sus 92 kilos. Es casi un 10 %. No se ve como la foto de una revista, y sin embargo es una cifra con peso clínico. Díselo. La mayoría de la gente cree que fracasó si no volvió a la talla de los veinte años.',
        'Antes de pensar en otra inyección, revisa si algún medicamento está empujando en contra. La insulina, las sulfonilureas y la pioglitazona pueden **subir el peso** [3]. A veces el primer paso no es agregar uno, sino cambiar otro.',
      ],
    },
    {
      titulo: 'Qué se puede prometer',
      parrafos: [
        'En redes se oye que con estas inyecciones se pierde un cuarto del peso. En una persona con diabetes tipo 2, la cifra honesta es menor. Con semaglutida en la dosis para peso, el promedio fue de **9,6 %** en 68 semanas. Con placebo fue de 3,4 % [4].',
        'Con tirzepatida, en 72 semanas, el promedio llegó a **12,8 o 14,7 %** según la dosis. Con placebo fue de 3,2 % [5]. El consenso la reconoce como la más potente para bajar de peso [3]. Son estudios distintos, así que sirven para hacerse una idea y no para una competencia exacta.',
        'Fíjate en la palabra promedio. En el estudio de la semaglutida, casi 7 de cada 10 personas bajaron un 5 % o más [4]. Las otras 3, no. Quien no responde no hizo trampa ni le faltó voluntad. Necesita que lo revisen, no que lo regañen.',
        'Existen opciones más antiguas. La combinación de naltrexona y bupropión y la liraglutida diaria están entre las que **más se abandonan** por efectos adversos [6]. Pueden servir, sobre todo si no hay otra, pero hay que acompañarlas más de cerca. Y en personas con un IMC de 35 o más, la cirugía metabólica también debe estar en la conversación [3].',
        'Aclara además una confusión frecuente. La dosis de semaglutida para el peso es **más alta** que la dosis para la diabetes, y no siempre están autorizadas para lo mismo. No la sube la persona por su cuenta contando clics en la pluma. La define quien formula.',
      ],
    },
    {
      titulo: 'El plan de diciembre',
      parrafos: [
        'Volvamos a Marcela y a sus vacaciones de la inyección. ¿Qué pasa cuando se suspende? Un equipo reunió 37 estudios con más de 9.000 personas. Al dejar el medicamento, el peso volvió a subir en promedio **400 gramos cada mes** [7].',
        'Parece poco. Son casi 5 kilos en un año, y Marcela perdió 9. Lo que no se ve en la báscula también se devuelve: la presión, los lípidos y la glucosa regresarían a su punto de partida en cerca de **un año y medio** [7].',
        'No es falta de carácter. El cuerpo defiende el peso que tenía. Estos medicamentos le bajan el volumen al hambre, y cuando se van, el hambre vuelve al volumen de antes. La Organización Mundial de la Salud recomienda usarlos **a largo plazo** y acompañados de un programa intensivo de hábitos. Reconoce, al mismo tiempo, que faltan datos de muchos años y que el costo pesa [2].',
        'Así que a Marcela no le dices «no puede parar». Le dices la verdad completa: «Puede hacerlo, pero lo más probable es que el peso vuelva, y con él la glucosa. Si es por el costo o porque se siente mal, busquemos otra salida con su médico antes de diciembre».',
        'Entonces te cuenta lo que no había dicho. No son las fiestas. Es que la fórmula de noviembre la pagó con la tarjeta de su hermano. Esa conversación no habría ocurrido con un regaño.',
      ],
    },
    {
      titulo: 'Bajar grasa sin perder las piernas',
      parrafos: [
        'Todo el que adelgaza pierde también algo de músculo, con medicamento o sin él. Con semaglutida, alrededor de una tercera parte del peso perdido es **masa magra**. En quienes bajaron con hábitos y **ejercicios de fuerza**, esa parte fue de menos de una quinta [1].',
        'En una mujer de 44 años es un detalle para cuidar. En un hombre de 75 puede ser la diferencia entre levantarse solo del baño o no. Pregunta por la **fuerza**: si le cuesta subir escaleras, abrir frascos o pararse de una silla sin apoyarse. Y recomienda dos cosas concretas: fuerza dos o tres veces por semana y proteína en cada comida, según lo que permita su riñón.',
      ],
    },
    {
      titulo: 'Lo molesto y lo urgente',
      parrafos: [
        'Las molestias más comunes son náusea, vómito, estreñimiento y diarrea. Ayuda comer porciones pequeñas, parar al sentirse lleno y evitar lo muy graso y lo picante. Si no basta, el médico puede subir la dosis más despacio [3]. Apretar los dientes no es un plan.',
        'Otras señales son raras y no esperan. Un dolor fuerte en la boca del estómago que pasa a la espalda puede ser una **pancreatitis**. Un cólico debajo de las costillas derechas después de comer puede ser la **vesícula**, sobre todo con dosis altas y cuando se baja de peso. Y una pérdida brusca de la visión en un ojo, sin dolor, es una urgencia. Con semaglutida se ha visto en muy pocas personas, del orden de una por cada 10.000 en un año, aunque todavía no está demostrado que ella la cause [3].',
        'En quien tiene diabetes de muchos años hay que mirar además la retina antes de empezar. Una mejoría muy rápida de la glucosa puede **empeorar una retinopatía** que ya existía [3].',
      ],
    },
    {
      titulo: 'Cuándo la respuesta es no',
      parrafos: [
        'La cuñada de Marcela quiere las dosis que sobren. No tiene diabetes, no la ha visto un médico y tiene la glucosa y el peso normales. La respuesta es no, y hay una razón que convence más que el reglamento: **una pluma no se comparte**, ni siquiera cambiando la aguja, porque puede transmitir infecciones por la sangre.',
        'Tampoco se usan en quien ha tenido cáncer medular de tiroides o tiene ese antecedente en la familia, ni en quien tiene una condición genética llamada neoplasia endocrina múltiple tipo 2 [3]. Pregúntalo con palabras sencillas: «¿Usted o alguien de su familia ha tenido cáncer de tiroides?».',
        'Hay una pregunta que se olvida porque da pena hacerla: **el embarazo**. Al perder peso puede mejorar la fertilidad, y aparecen embarazos que nadie esperaba. La semaglutida y la tirzepatida se suspenden unas ocho semanas antes de buscarlo [8]. La tirzepatida puede además reducir la absorción de las pastillas anticonceptivas [9]. Mientras se aclara con el médico, conviene agregar un método de barrera.',
        'Queda lo que se compra por fuera: frascos sin nombre, plumas de una red social, mezclas con vitaminas. De eso se ocupa la clase de farmacovigilancia. Por ahora, una regla corta: **si no se sabe quién lo fabricó, no se inyecta**.',
        'Marcela salió sin su plan de diciembre y con otro. Una nota para el médico sobre el costo, tres ejercicios de fuerza y una cita para el fondo de ojo. A la cuñada le mandó un recado que no vamos a repetir aquí, pero que terminaba en «vaya al médico».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2,
      titulo: 'Peso perdido en personas con diabetes tipo 2',
      alt: 'Con semaglutida de 2,4 mg se perdió en promedio 9,6 por ciento del peso; con tirzepatida, 12,8 por ciento con 10 mg y 14,7 con 15 mg. Con placebo, entre 3,2 y 3,4.',
      eje: 'Porcentaje del peso inicial que se perdió, en promedio',
      barras: [
        { etiqueta: 'Placebo (los dos estudios)', valor: 3.4, rotulo: '3,2 a 3,4 %', tono: 'normal' },
        { etiqueta: 'Semaglutida 2,4 mg semanal', valor: 9.6, rotulo: '9,6 %', tono: 'bien' },
        { etiqueta: 'Tirzepatida 10 mg semanal', valor: 12.8, rotulo: '12,8 %', tono: 'bien' },
        { etiqueta: 'Tirzepatida 15 mg semanal', valor: 14.7, rotulo: '14,7 %', tono: 'bien' },
      ],
      nota: 'La semaglutida se midió a las 68 semanas y la tirzepatida, a las 72, en estudios separados. La diferencia entre las dos es orientativa.',
      fuente: 'elaborado con los estudios STEP 2 y SURMOUNT-2 [4,5].',
    },
    {
      tipo: 'esquema', despuesDe: 3,
      titulo: 'Lo que pasa cuando se suspende',
      alt: 'Al suspender el medicamento vuelve el hambre, se come un poco más, el peso sube unos 400 gramos al mes y la glucosa, la presión y los lípidos regresan hacia los valores de antes.',
      origen: 'Última dosis',
      nodos: [
        { dibujo: 'cerebro', titulo: 'Vuelve el hambre', efecto: 'En las semanas siguientes', texto: 'El freno del apetito se va con el medicamento.', tono: 'alerta' },
        { dibujo: 'grasa', titulo: 'Sube el peso', efecto: 'Unos 400 gramos al mes', texto: 'Es un promedio de 37 estudios [7].', tono: 'alerta' },
        { dibujo: 'vaso', titulo: 'Se pierde lo ganado', efecto: 'En cerca de año y medio', texto: 'Presión, lípidos y glucosa vuelven al punto de partida [7].', tono: 'alto' },
      ],
      resultado: 'Si hay que parar, se hace con un plan y con controles, no en silencio.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'De la molestia a la urgencia',
      alt: 'Para cinco señales durante el tratamiento: qué puede estar pasando y qué hacer.',
      columnas: ['Lo que cuenta la persona', 'Qué puede ser', 'Qué haces'],
      filas: [
        ['Náusea después de comer', 'Efecto esperado al subir la dosis', 'Porciones pequeñas, menos grasa; avisar si no mejora'],
        ['Vómito todo el día, orina poca', 'Deshidratación, con riesgo para el riñón', 'Médico el mismo día; no aplicar otra dosis antes de esa consulta'],
        ['Cólico bajo las costillas derechas tras comer', 'Vesícula', 'Médico pronto; urgencias si hay fiebre o piel amarilla'],
        ['Dolor fuerte que pasa a la espalda, con vómito', 'Pancreatitis', 'Urgencias; se suspende el medicamento'],
        ['Dejó de ver por un ojo', 'Daño del nervio óptico, entre otras causas', 'Urgencias de inmediato'],
      ],
      nota: 'La vesícula se afectó en 27 casos más por cada 10.000 personas tratadas en un año [3]. Es poco frecuente, pero se atiende bien si se reconoce.',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: 'Alguien pide la inyección para adelgazar',
      alt: 'Se pregunta primero por la fórmula, luego por embarazo o cáncer medular de tiroides y por último por insulina o sulfonilureas, y en cada paso se indica qué hacer.',
      inicio: 'Una persona pide semaglutida o tirzepatida',
      preguntas: [
        {
          pregunta: '¿Trae fórmula médica a su nombre?',
          respuestas: [
            { cuando: 'No', hacer: 'No se entrega. Explícale por qué y oriéntala a una consulta, sin juzgar su cuerpo.', tono: 'alto' },
            { cuando: 'Sí', hacer: 'Confirma dosis, presentación y para qué se la formularon.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Embarazo posible, lactancia o cáncer medular de tiroides en ella o su familia?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Detén la entrega y llama a quien formuló.', tono: 'alto' },
            { cuando: 'No', hacer: 'Sigue con los demás medicamentos.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Usa insulina, gliclazida, glimepirida o glibenclamida?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Riesgo de hipoglucemia. Pregunta si el médico ya ajustó esas dosis.', tono: 'alerta' },
            { cuando: 'No', hacer: 'Entrega con enseñanza: técnica, frío, señales de alarma y fecha de control.', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea',
      titulo: 'Tres preguntas que sirven más que el número',
      texto: '¿Come algo de proteína en cada comida? ¿Se levanta de la silla sin apoyarse? ¿Cuántos días de esta semana hizo fuerza? Si alguna respuesta empeora de un mes a otro, el médico debe saberlo aunque la báscula vaya bien.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un hombre con diabetes tipo 2 lleva un año con semaglutida en la dosis para peso y bajó un 10 %. Está decepcionado: esperaba un 25 %. ¿Qué le explicas?',
      opciones: [
        { texto: 'Que está en el promedio de las personas con diabetes, y que ese 10 % mejora su salud.', correcta: true, retro: 'El promedio fue de 9,6 % [4]. Está respondiendo bien, y conviene decirle qué gana con eso.' },
        { texto: 'Que seguramente se está aplicando mal la inyección o comiendo a escondidas.', correcta: false, retro: 'Su resultado es el esperado. La sospecha solo logra que no vuelva a contarte nada.' },
        { texto: 'Que debe duplicar la dosis unas semanas para llegar a lo que prometen en redes.', correcta: false, retro: 'Aumenta el vómito y la deshidratación. La dosis la define quien formula.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una mujer suspendió la tirzepatida hace seis meses y recuperó 3 kilos. Dice: «Fallé». ¿Qué es lo más exacto?',
      opciones: [
        { texto: 'Que el medicamento dejó de hacerle efecto por usarlo demasiado tiempo.', correcta: false, retro: 'No fue por usarlo, sino por dejarlo. Mientras se usa, el efecto se mantiene.' },
        { texto: 'Que le faltó disciplina, porque el peso perdido se conserva con ejercicio.', correcta: false, retro: 'El ejercicio ayuda, pero recuperar peso es lo habitual al suspender. No es un defecto de carácter.' },
        { texto: 'Que es lo que suele pasar al suspender y conviene revisar el plan con su médico.', correcta: true, retro: 'En promedio son unos 400 gramos al mes [7]. En seis meses, cerca de 2,4 kilos. Su caso es parecido.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Tres meses después de iniciar la inyección, una mujer ha bajado 14 kilos. Ayer comió chicharrón y tuvo un dolor fuerte bajo las costillas derechas que duró dos horas. Hoy está bien. ¿Qué haces?',
      opciones: [
        { texto: 'Le ofreces un antiácido y le pides que evite la grasa.', correcta: false, retro: 'Evitar la grasa ayuda, pero el antiácido no trata un cálculo. Falta que alguien lo busque.' },
        { texto: 'La remites para que le revisen la vesícula y le dejas claras las señales de urgencia.', correcta: true, retro: 'Bajar rápido de peso y usar estos medicamentos aumentan los problemas de vesícula. Fiebre, piel amarilla o un dolor que no cede van a urgencias.' },
        { texto: 'Le explicas que la náusea y el dolor son normales con estas inyecciones.', correcta: false, retro: 'La náusea leve lo es. Un cólico fuerte después de comer grasa necesita estudio.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Compara antes de aconsejar', texto: 'Abre la ficha de la tirzepatida y mira en qué se parece a la semaglutida y en qué no.', boton: 'Ver tirzepatida', ruta: '/vademecum/tirzepatida' },
    { titulo: 'Practica con un caso de obesidad', texto: 'Decide el tratamiento, la meta de peso y el seguimiento de una persona que llega a consulta.', boton: 'Resolver el caso', ruta: '/casos-clinicos/obesidad' },
  ],
  ejemploResuelto: {
    titulo: 'Luz Dary quiere un bebé',
    enunciado: 'Luz Dary tiene 34 años, diabetes tipo 2 e IMC de 33. Toma metformina, tirzepatida semanal desde hace cuatro meses y una pastilla anticonceptiva. Ha bajado 11 kilos. Hoy pregunta por ácido fólico, porque quiere buscar un embarazo «ojalá para mitad de año». Faltan seis meses.',
    pasos: [
      { titulo: 'Oye la pregunta de fondo', accion: 'Pide ácido fólico, pero lo que cuenta es un **plan de embarazo**.', porque: 'Es el mejor momento para actuar: antes. Casi siempre nos enteramos después.' },
      { titulo: 'Cuida el presente', accion: 'Hoy no quiere quedar embarazada, y su método puede estar **fallando**. Propón un método de barrera mientras habla con el médico.', porque: 'La tirzepatida retarda el vaciado del estómago y puede reducir la absorción de la pastilla [9].' },
      { titulo: 'Cuenta hacia atrás', accion: 'La tirzepatida se suspende **ocho semanas antes** de buscar el embarazo: hacia el cuarto mes.', porque: 'Los datos en embarazo son pocos y se recomienda ese tiempo para eliminarla [8].' },
      { titulo: 'Prevé la glucosa', accion: 'Al retirarla, la glucosa puede subir. El médico define **con qué se reemplaza** y cada cuánto se mide.', porque: 'Un embarazo que empieza con la glucosa alta tiene más riesgos para los dos.' },
      { titulo: 'Escribe la remisión', accion: 'Consulta de planeación del embarazo, con lista de medicamentos, HbA1c y fecha deseada.', porque: 'Así el ácido fólico queda dentro de un plan y con la dosis que le corresponda.' },
    ],
    conclusion: 'Vino por una vitamina y se fue con un calendario: barrera desde hoy, consulta este mes, última tirzepatida al cuarto mes y glucosa vigilada.',
  },
  practica: {
    titulo: 'El éxito de Óscar', objetivo: [1, 4],
    enunciado: 'Óscar tiene 69 años y diabetes tipo 2. En ocho meses con semaglutida pasó de 108 a 94 kilos. Su hija lo celebra. Él dice que está «flojo de piernas» y que se cayó en el patio. Un examen de composición corporal muestra que 4,2 de los kilos perdidos son de masa magra. Se sigue aplicando 40 unidades de insulina glargina, la misma dosis de siempre. Ayer amaneció en 68.',
    preguntas: [
      '¿Qué porcentaje de su peso perdió? ¿Y qué parte de lo perdido es masa magra?',
      '¿Qué problema es de esta semana y cuál es de los próximos meses?',
      '¿Qué le propones a él y qué le escribes al médico?',
    ],
    pistas: [
      'Primero calcula los kilos que perdió. Luego divídelos entre el peso inicial.',
      'Pesa 14 kilos menos y se aplica la misma insulina.',
    ],
    solucion: [
      '**Las cuentas.** Perdió 14 kilos: 14 entre 108 es un 13 %. La masa magra fue de 4,2 entre 14, o sea un 30 %. Está dentro de lo que se ve en los estudios [1].',
      '**Esta semana: la insulina.** Un 68 en ayunas con la dosis de cuando pesaba 108 es un aviso. Se llama hoy al médico para reducirla.',
      '**Los próximos meses: la fuerza.** Ya hubo una caída. Que sea lo esperado no significa que esté bien a los 69 años.',
      '**A Óscar.** Pararse de la silla diez veces, dos veces al día, con alguien cerca. Proteína en cada comida. Azúcar a la mano y saber usarla.',
      'Un 13 % es un resultado excelente para su diabetes. El trabajo ahora es que lo disfrute de pie.',
    ],
  },
  caso: {
    titulo: 'Johana y la boda', objetivo: [5],
    contexto: 'Johana tiene 26 años, pesa 60 kilos y mide 1,63. Se casa en dos meses. Trae una foto de una pluma de semaglutida y te dice: «Véndame solo dos dosis, yo pago la pluma completa. Una amiga me explicó cómo se pone». No tiene fórmula ni diabetes. Está incómoda y habla bajito.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Se la vendes con instrucciones claras, porque igual la va a conseguir en otra parte.', correcta: false, retro: 'Sin fórmula y sin obesidad, solo quedan los riesgos. Que otro lo haga mal no lo vuelve correcto aquí.' },
      { texto: 'Le dices que no la necesita y que con dieta y ejercicio llega bien a la boda.', correcta: false, retro: 'No venderla está bien, pero así se va con vergüenza y directo a una red social. Falta preguntar qué la preocupa.' },
      { texto: 'Le recomiendas un quemador de grasa natural, que no necesita fórmula.', correcta: false, retro: 'Es cambiar un riesgo por otro. Algunos productos «naturales» para adelgazar esconden medicamentos que no declaran.' },
      { texto: 'No la vendes, le explicas el porqué en privado y le ofreces una orientación que sí le sirva.', correcta: true, retro: 'Su IMC es de 22,6. Hablar aparte permite saber si hay angustia con la comida o el cuerpo, que también se trata, y advertirle sobre lo que venden en internet.' },
    ],
  },
  errores: [
    { error: 'Prometer las cifras de los estudios hechos sin diabetes.', correccion: 'Con diabetes tipo 2 el promedio es menor: cerca del 10 % con semaglutida y del 13 al 15 % con tirzepatida [4,5].' },
    { error: 'Presentar la inyección como un curso de unos meses.', correccion: 'Al suspenderla, el peso suele volver [7]. Se habla del largo plazo y del costo antes de empezar.' },
    { error: 'Celebrar los kilos sin preguntar por la fuerza.', correccion: 'Una parte de lo perdido es músculo. Los ejercicios de fuerza la reducen [1].' },
    { error: 'Olvidar la insulina y las sulfonilureas cuando el peso baja.', correccion: 'Con menos peso y menos comida, la dosis vieja puede causar hipoglucemia. Pide que la revisen.' },
    { error: 'No preguntar por el embarazo.', correccion: 'La fertilidad puede mejorar, la tirzepatida puede restarle efecto a la pastilla y ambas se suspenden antes de concebir [8,9].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué puede lograr una pérdida de peso del 10 al 15 % en la diabetes tipo 2?', respuesta: 'Puede cambiar el curso de la enfermedad, y algunas personas llegan a la remisión. Remisión no es curación: se sigue vigilando.' },
    { objetivo: 2, pregunta: '¿Cuánto peso se pierde en promedio con semaglutida para el peso cuando hay diabetes?', respuesta: 'Cerca de un 10 % en 68 semanas. Con tirzepatida, entre un 13 y un 15 % en 72 semanas.' },
    { objetivo: 3, pregunta: '¿A qué ritmo vuelve el peso al suspender estos medicamentos?', respuesta: 'En promedio, unos 400 gramos al mes. También se pierden las mejoras de la presión, los lípidos y la glucosa.' },
    { objetivo: 4, pregunta: '¿Qué dolor hace pensar en pancreatitis?', respuesta: 'Un dolor fuerte en la boca del estómago que pasa a la espalda, casi siempre con vómito. Va a urgencias.' },
    { objetivo: 5, pregunta: '¿Se puede prestar una pluma si se cambia la aguja?', respuesta: 'No. Puede transmitir infecciones por la sangre. Una pluma es para una sola persona.' },
  ],
  mapa: {
    centro: 'Tratar el peso en la diabetes',
    ramas: [
      { titulo: 'Para qué', icono: 'Target', nodos: ['5 %: mejora el hígado', '10 a 15 %: puede haber remisión', 'Revisar los que suben el peso'] },
      { titulo: 'Cuánto', icono: 'Scale', nodos: ['Semaglutida: cerca del 10 %', 'Tirzepatida: 13 a 15 %', 'Unas 3 de cada 10 personas bajan menos de 5 %'] },
      { titulo: 'Al suspender', icono: 'Repeat', nodos: ['400 gramos al mes', 'Se pierde lo ganado en año y medio', 'Parar con plan y con controles'] },
      { titulo: 'Cuidar', icono: 'ShieldCheck', nodos: ['Fuerza y proteína', 'Vesícula y páncreas', 'Retina antes de empezar'] },
      { titulo: 'Decir que no', icono: 'XCircle', nodos: ['Sin fórmula', 'Cáncer medular de tiroides', 'Embarazo o búsqueda de embarazo', 'Plumas compartidas'] },
    ],
  },
  resumen: [
    'En la diabetes tipo 2, bajar entre un 10 y un 15 % del peso puede cambiar el curso de la enfermedad.',
    'La semaglutida logra cerca de un 10 % y la tirzepatida, entre un 13 y un 15 %. Son promedios.',
    'Al suspender, el peso vuelve a subir unos 400 gramos al mes. No es falta de voluntad.',
    'Ejercicios de fuerza, proteína y ajuste de la insulina hacen que bajar de peso no termine en una caída.',
    'Sin fórmula no se entrega, y una pluma nunca se comparte. Con posible embarazo se detiene la entrega y se llama al médico.',
  ],
  referencias: [
    { cita: 'Eisa N, Barood O. Lean mass changes with incretin therapy versus lifestyle intervention: a systematic review and meta-analysis of randomised controlled trials. Diabetes Obes Metab. 2026;28(6):4818-27.', url: 'https://doi.org/10.1111/dom.70666' },
    { cita: 'Celletti F, Farrar J, De Regil L. World Health Organization guideline on the use and indications of glucagon-like peptide-1 therapies for the treatment of obesity in adults. JAMA. 2026;335(5):434-8.', url: 'https://doi.org/10.1001/jama.2025.24288' },
    { cita: 'Davies MJ, Aroda VR, Bajaj M, ElSayed NA, Giorgino F, Green J, et al. Management of type 2 diabetes, 2026. A consensus report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetologia. 2027;70(1):60-116.', url: 'https://doi.org/10.1007/s00125-026-06855-7' },
    { cita: 'Davies M, Færch L, Jeppesen OK, Pakseresht A, Pedersen SD, Perreault L, et al. Semaglutide 2·4 mg once a week in adults with overweight or obesity, and type 2 diabetes (STEP 2): a randomised, double-blind, double-dummy, placebo-controlled, phase 3 trial. Lancet. 2021;397(10278):971-84.', url: 'https://doi.org/10.1016/S0140-6736(21)00213-0' },
    { cita: 'Garvey WT, Frias JP, Jastreboff AM, le Roux CW, Sattar N, Aizenberg D, et al. Tirzepatide once weekly for the treatment of obesity in people with type 2 diabetes (SURMOUNT-2): a double-blind, randomised, multicentre, placebo-controlled, phase 3 trial. Lancet. 2023;402(10402):613-26.', url: 'https://doi.org/10.1016/S0140-6736(23)01200-X' },
    { cita: 'Nong K, Shi Q, Xie X, Wang Y, Agarwal A, Guyatt GH, et al. Comparative effects of drugs for adults with overweight or obesity: systematic review and network meta-analysis. BMJ. 2026;394:e372161.', url: 'https://doi.org/10.1136/bmj-2026-372161' },
    { cita: 'West S, Scragg J, Aveyard P, Oke JL, Willis L, Haffner SJP, et al. Weight regain after cessation of medication for weight management: systematic review and meta-analysis. BMJ. 2026;392:e085304.', url: 'https://doi.org/10.1136/bmj-2025-085304' },
    { cita: 'Dilbaz B, Ateş Ç. The effects of glucagon-like peptide-1 receptor agonists on fertility, contraception, and pregnancy: clinical perspectives. Eur J Contracept Reprod Health Care. 2026;31(4):237-44.', url: 'https://doi.org/10.1080/13625187.2026.2644895' },
    { cita: 'Kettner J, Donnelly E, Maes ML. Glucagon-like peptide-1 receptor agonists and reproductive health: current evidence and clinical implications. J Pharm Pract. 2026;39(3):239-50.', url: 'https://doi.org/10.1177/08971900251376795' },
  ],
  keywords: ['obesidad', 'diabetes tipo 2', 'pérdida de peso', 'semaglutida', 'tirzepatida', 'liraglutida', 'naltrexona bupropión', 'IMC', 'grasa visceral', 'masa magra', 'suspender semaglutida', 'recuperación de peso', 'cálculos de vesícula', 'pancreatitis', 'embarazo', 'anticonceptivos orales', 'uso responsable', 'remisión de la diabetes'],
};
