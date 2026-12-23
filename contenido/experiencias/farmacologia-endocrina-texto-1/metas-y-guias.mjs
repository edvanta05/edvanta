/**
 * El caso de Felisa y Arcelia es ficticio, construido para estudiar. También los de la práctica y el caso corto.
 *
 * Qué se leyó y qué no (24-dic-2026):
 *   Guía colombiana GPC-2015-51: entera la edición para pacientes y cuidadores (minsalud.gov.co) y el resumen que sus autores
 *     publicaron en 2016. El documento completo para profesionales no se pudo abrir.
 *   Standards of Care 2026 de la ADA: solo la ficha de los capítulos 6 y 9. Las metas en personas mayores se toman de la tabla
 *     de Gong 2026, y las de la mayoría de adultos, del consenso ADA/EASD de 2026. El texto lo dice.
 *   Texto completo: consenso ADA/EASD 2026, Xu 2021, Hag Elagib 2026, Butt 2022, Shih 2023. Solo resumen: Machado-Duque 2017.
 *
 * Diferencia con el curso de Diabetes: allá se aprende a individualizar con el tiempo en rango. Aquí se aprende a leer la guía.
 *
 * Gráfico: ejemplo de Xu 2021. HbA1c de laboratorio de 7,9 % en dos personas; ajustada, 9,3 % y 7,8 %.
 */
import { GPC15, ASCHNER, ADAS6, ADAS9, T2D26, GONG, INERCIA, BUTT, XU, HIERRO, SHIH } from './fuentes.mjs';

export default {
  titulo: 'Metas glucémicas y guías: GPC MinSalud/IETS y ADA Standards of Care 2026',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Una guía parece un documento terminado: tiene logo, tablas y muchas firmas. Hoy vas a abrir dos, una colombiana y una estadounidense, y les vas a preguntar lo que casi se nos olvida preguntar. De qué año eres, para quién te escribieron y qué dejaste por fuera.' },
  objetivo: 'El objetivo de esta clase es que compares lo que dicen la guía colombiana y las recomendaciones de 2026 sobre las metas de glucosa, y que sepas cuál usar, para quién y con qué cuidado.',
  gancho: {
    titulo: 'Dos hojas impresas y un siete subrayado',
    texto: 'Felisa tiene setenta y nueve años y toda la vida hizo almojábanas en Paipa. Hoy la trae su hija Arcelia, con dos hojas impresas y un resaltador amarillo. En una dice «Ministerio de Salud». En la otra, «ADA 2026». En las dos hay un siete subrayado. «Mi mamá salió en siete coma seis», dice Arcelia. «Dos guías me dan la razón. ¿Qué le agrego para bajarla?». Felisa toma metformina y glimepirida. Mira para otro lado y dice bajito: «Cuéntele lo de las tembladeras».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/vademecum.webp', ancho: 1920, alto: 815,
      alt: 'Una mujer con bata blanca lee un libro grande en una biblioteca.',
      pie: 'Leer una guía empieza por la portada: quién la escribió, en qué año y para qué personas.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/cinco-fondos-de-ojo-de-retinopatia.webp', ancho: 732, alto: 451,
      alt: 'Cinco fotos del fondo del ojo, señaladas de la a a la e. La primera se ve limpia. En las siguientes aparecen puntos rojos y manchas claras, cada vez más.',
      pie: 'Fondo del ojo de personas de la India con diabetes: sin daño (a), leve (b), moderado (c), grave (d) y con vasos nuevos (e). Esto es lo que se quiere evitar con una meta de glucosa. La foto no dice qué hemoglobina glicosilada tenía cada persona.',
      credito: { fuente: 'Butt MM, Iskandar DNFA, Abdelhamid SE, et al. Diagnostics (Basel). 2022;12(7):1607, figura 3', url: 'https://doi.org/10.3390/diagnostics12071607', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/globulos-rojos-esfericos-y-ovalados.webp', ancho: 800, alto: 277,
      alt: 'Dos fotos de sangre al microscopio. En la primera, varios glóbulos rojos pequeños y redondos, sin centro claro. En la segunda, muchos glóbulos alargados como óvalos.',
      pie: 'Glóbulos rojos con formas heredadas: esféricos en A, ovalados en B. Son de dos hombres de Taiwán, y el artículo no habla de diabetes. Los mostramos para recordar que la hemoglobina glicosilada se mide dentro de estas células. Si duran menos, el examen cuenta menos azúcar de la que hubo.',
      credito: { fuente: 'Shih YH, Huang YC, Lin CY, et al. Medicine (Baltimore). 2023;102(4):e32708, figura 1', url: 'https://doi.org/10.1097/MD.0000000000032708', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si dos guías serias dicen siete, ¿se puede afirmar que Felisa está mal controlada?',
      respuesta: 'Todavía no. Falta saber si ese siete se escribió para alguien como ella. Una guía puede tener la razón y, aun así, no estar hablando de la persona que tienes enfrente.',
    },
  ],
  objetivos: [
    'Identificar el año, el autor y la población de una guía antes de usarla.',
    'Comparar las metas de la guía colombiana con las de 2026.',
    'Explicar por qué una persona mayor y frágil tiene otra meta.',
    'Reconocer cuándo la hemoglobina glicosilada engaña.',
  ],
  conceptos: [
    { icono: 'BookOpen', termino: 'Guía de práctica clínica', definicion: 'Un documento con recomendaciones basadas en una revisión de los estudios. Dice a quién se aplica y con cuánta certeza.' },
    { icono: 'Scale', termino: 'Fuerza de la recomendación', definicion: 'Qué tan seguro está el grupo de que conviene. «Se recomienda» pesa más que «se sugiere».' },
    { icono: 'Percent', termino: 'Hemoglobina glicosilada', definicion: 'La parte de la hemoglobina que quedó con azúcar pegada. Resume las últimas ocho a doce semanas.' },
    { icono: 'CalendarClock', termino: 'Vigencia', definicion: 'Lo que ha cambiado desde que se escribió. Una guía no se daña con los años, pero no sabe lo que se publicó después.' },
    { icono: 'Users', termino: 'Fragilidad', definicion: 'Menor reserva para reponerse de un golpe: una caída, una infección o una glucosa baja.' },
  ],
  mapa: {
    centro: 'Leer una guía',
    ramas: [
      { titulo: 'La portada', icono: 'FileText', nodos: ['Quién la escribió', 'De qué año es', 'Edición para quién'] },
      { titulo: 'La población', icono: 'Users', nodos: ['Tipo de diabetes', 'Edad', 'A quién deja por fuera'] },
      { titulo: 'La meta', icono: 'Target', nodos: ['La mayoría: cerca de 7 %', 'Persona frágil: hasta 8 %', 'Final de la vida: sin número'] },
      { titulo: 'El examen', icono: 'TestTube', nodos: ['Vida del glóbulo rojo', 'Sangrado o hemólisis', 'Compararlo con el glucómetro'] },
    ],
  },
  secciones: [
    {
      titulo: 'Primero, la portada',
      parrafos: [
        'Le pides a Arcelia la hoja del Ministerio y buscas la fecha. Noviembre de 2015. Es la guía número 51 de ese año. La escribió un grupo de universidades por encargo del Ministerio de Salud y de Colciencias, y el Instituto de Evaluación Tecnológica en Salud, el IETS, aparece en los créditos [1,2].',
        'Hay más. La hoja es de la edición **para pacientes y cuidadores**. Es un folleto claro, de veintiocho páginas, pensado para explicar. Existe otra versión para profesionales, y sus autores publicaron un resumen en una revista en 2016 [2].',
        'La segunda hoja viene de los Standards of Care, que la Asociación Americana de Diabetes publicó en enero de 2026. No es un folleto. Solo el capítulo de metas ocupa dieciocho páginas, y el de medicamentos, treinta y tres [3,4].',
        'Aquí te debo una confesión. De la guía colombiana leímos completos el folleto y el resumen de 2016. De la ADA 2026 no pudimos abrir los capítulos. Lo que oirás de ella viene de dos artículos que sí leímos: un consenso de la misma asociación con la europea, y una revisión que copia su tabla para personas mayores. **Saber de segunda mano no es malo. Lo malo es no decirlo.**',
      ],
    },
    {
      titulo: 'Qué dice la colombiana',
      parrafos: [
        'La guía habla de diabetes tipo 2 en adultos. No sirve para tipo 1 ni para el embarazo. Su meta general es una glicosilada de 7 % o menos. El folleto agrega algo útil para la casa: ayunas entre 80 y 130, y dos horas después de comer, hasta 180 [1].',
        'Arcelia subrayó esa frase, y la leyó bien. El folleto no trae excepciones para personas mayores. Pero el resumen de 2016 sí. Recomienda no apretar por debajo de 6,5 % después de los sesenta y cinco años. Y si hay fragilidad, demencia o más riesgo de hipoglucemia, propone una meta **entre 7 y 8 %** [2].',
        'Vale la pena saber de dónde salió. En un estudio grande, las hipoglucemias que necesitaron ayuda médica fueron casi el doble en los mayores de sesenta y cinco: 4,45 frente a 2,45 por cada cien personas al año. En los de más de ochenta hubo tantas al comienzo que dejaron de inscribirlos [2].',
        'La excepción estaba. Solo que no estaba en la hoja que imprimió la familia.',
      ],
    },
    {
      titulo: 'Qué dicen las de 2026',
      parrafos: [
        'El consenso de 2026 considera razonable una meta de entre 6,5 y 7 %, o menos, para la mayoría de los adultos que tienen por delante unos diez años de vida o más. La razón está en el reloj de cada efecto. **El beneficio de bajar la glucosa tarda años. El daño de una hipoglucemia es de hoy** [5]. Ese beneficio se ve en lugares como la retina, que con la diabetes puede ir de unos puntos rojos a sangrados y vasos nuevos [6].',
        'Para las personas mayores, la tabla de la ADA 2026 las separa en tres grupos. Si están sanas y piensan con claridad, menos de 7 a 7,5 %. Si tienen varias enfermedades o ya necesitan ayuda en dos o más tareas del día, menos de 8 %. Y si su salud es muy delicada, no hay número: se evita la hipoglucemia y se evita el azúcar tan alto que dé síntomas [7].',
        'Fíjate en lo que pasó. Once años de diferencia, dos países, y para alguien como Felisa **las dos dicen casi lo mismo**. El siete subrayado era de otra persona.',
      ],
    },
    {
      titulo: 'Donde sí se separan',
      parrafos: [
        'Las metas envejecieron bien. Los medicamentos, no tanto.',
        'En 2016, si la metformina no alcanzaba, la guía colombiana ponía primero un inhibidor de DPP-4. El inhibidor de SGLT2 era la alternativa. Los agonistas de GLP-1 se reservaban para la obesidad [2]. En 2026 el orden es otro: esas dos últimas familias pasan a primera línea cuando hay enfermedad del corazón o del riñón, por lo que protegen y no solo por la glucosa que bajan [5].',
        'No fue un descuido de los autores. Buena parte de los ensayos que cambiaron la historia se publicó después. Una guía responde con lo que había en su momento.',
        'En algo se adelantaron. Ya en 2015 el folleto decía con todas las letras que la glibenclamida no se recomienda, por las hipoglucemias [1].',
        '¿Y se cumple la meta en Colombia? La guía aspiraba a que, al segundo año, siete de cada diez personas estuvieran en 7 % o menos [2]. En un estudio colombiano de 2017, con 363 personas, el 57,9 % estaba por debajo de 7 %. Entre quienes no lo lograban, a más de la mitad no se le había cambiado nada [8]. A eso se le llama inercia. Tiene dos caras: no subir cuando hace falta y no bajar cuando ya hace daño.',
      ],
    },
    {
      titulo: 'El examen también se equivoca',
      parrafos: [
        'Queda una pregunta que ninguna de las dos hojas de Arcelia responde: ¿el 7,6 de Felisa es de verdad 7,6? Toda la meta descansa sobre un examen de sangre, y ese examen tiene sus propias trampas.',
        'La glucosa se pega a la hemoglobina mientras el glóbulo rojo está vivo. Si vive menos, tiene menos tiempo para juntar azúcar, y el examen sale más bajo que la realidad. Pasa con las hemorragias y cuando los glóbulos se destruyen antes de tiempo [9]. Hay personas que nacen con glóbulos así, redondos como balines en vez de aplanados [10].',
        'Un grupo lo calculó con sensores de glucosa. Imagina a dos personas con el mismo resultado de laboratorio, 7,9 %. A una los glóbulos le duran 89 días. A la otra, 107. Al corregir por esa diferencia, la primera queda en 9,3 % y la segunda en 7,8 % [11]. **El mismo papel, dos personas distintas.**',
        'La falta de hierro es más enredada. Los estudios no se ponen de acuerdo en cuánto mueve el resultado [9]. Por eso, si el examen no cuadra con el glucómetro, no escojas uno: pregunta por sangrados, transfusiones y anemia, y pásale la duda a quien trata a la persona.',
      ],
    },
    {
      titulo: 'Las tembladeras de Felisa',
      parrafos: [
        'Vuelves a lo que Felisa dijo bajito. En el último mes tembló y sudó tres veces, antes del almuerzo. Dos veces alcanzó a medirse: 58 y 61. La hija no lo sabía. Desde hace un año también se le olvidan las cuentas y Arcelia le organiza las tabletas.',
        'Ahora mira las dos guías con esos datos. En la colombiana, su meta va de 7 a 8 % [2]. En la de 2026, por debajo de 8 % [7]. **Con 7,6, Felisa ya está donde debe estar.** Y tiene hipoglucemias. No le falta un medicamento. Quizá le sobra uno.',
        'Tú no lo quitas. Llamas al médico con tres datos: la edad y los olvidos, los dos valores con su hora, y la glimepirida, que es la que puede causarlos. Él la suspende y pide control en tres meses.',
        'Arcelia guarda el resaltador. «Entonces yo leí mal». No. Leyó bien una hoja que no decía para quién era. Le escribes en el margen, junto al siete: «Para mi mamá, entre 7 y 8». Felisa pide que se lo escriban grande.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1, titulo: 'Cada guía tiene fecha',
      alt: 'Línea de tiempo con cuatro momentos: noviembre de 2015, 2016, enero de 2026 y consenso de 2026.',
      hitos: [
        { cuando: 'Noviembre de 2015', titulo: 'Guía colombiana GPC-2015-51', texto: 'Solo diabetes tipo 2 en mayores de 18 años. Leímos el folleto para pacientes [1].', tono: 'normal' },
        { cuando: '2016', titulo: 'Resumen en una revista', texto: 'Sus autores publican las recomendaciones numeradas [2].', tono: 'normal' },
        { cuando: 'Enero de 2026', titulo: 'Standards of Care de la ADA', texto: 'Metas en el capítulo 6 y medicamentos en el 9. No pudimos abrirlos [3,4].', tono: 'alerta' },
        { cuando: '2026', titulo: 'Consenso de la ADA y la EASD', texto: 'Las dos asociaciones juntas, solo tipo 2. Leído completo [5].', tono: 'bien' },
      ],
      fuente: 'Elaborada con las portadas y las fichas de cada documento.',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'La misma persona en dos guías',
      alt: 'Tabla que compara las metas de hemoglobina glicosilada de la guía colombiana y de las recomendaciones de 2026.',
      columnas: ['Quién', 'Guía colombiana', 'Recomendaciones de 2026'],
      filas: [
        ['Adulto con tipo 2 y muchos años por delante', '7 % o menos [1,2]', 'Entre 6,5 y 7 %, o menos [5]'],
        ['Mayor de 65, independiente y sin enfermedades graves', '7 % o menos, sin bajar de 6,5 % [2]', 'Menos de 7 a 7,5 % [7]'],
        ['Mayor con fragilidad, demencia o varias enfermedades', 'Entre 7 y 8 % [2]', 'Menos de 8 % [7]'],
        ['Salud muy delicada o final de la vida', 'Evitar el azúcar que dé síntomas [2]', 'Evitar hipoglucemia y azúcar que dé síntomas [7]'],
      ],
      nota: 'Los grupos no se definen igual en las dos guías. La meta de cada persona la acuerda su equipo tratante.',
      fuente: 'Elaborada con el resumen de la guía colombiana, el consenso de 2026 y la tabla de Gong 2026, que reproduce la de la ADA.',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Mismo laboratorio, distinta realidad',
      alt: 'Dos barras. Con glóbulos rojos de 89 días, la glicosilada corregida es 9,3 %. Con glóbulos de 107 días, 7,8 %. Las dos personas tenían 7,9 % en el laboratorio.',
      eje: 'Hemoglobina glicosilada corregida por la vida del glóbulo rojo, en porcentaje',
      barras: [
        { etiqueta: 'Glóbulos de 89 días', valor: 9.3, rotulo: '9,3 %', tono: 'alto' },
        { etiqueta: 'Glóbulos de 107 días', valor: 7.8, rotulo: '7,8 %', tono: 'normal' },
      ],
      referencia: { valor: 7.9, texto: 'Lo que dijo el laboratorio: 7,9 %' },
      nota: 'Es un cálculo de investigación. Los laboratorios no entregan este resultado corregido.',
      fuente: 'Ejemplo de Xu 2021.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea', titulo: 'Tres preguntas para cualquier guía',
      texto: '¿De qué año es? ¿Para quién se escribió? ¿A quién deja por fuera? Si la persona que tienes enfrente está en la tercera respuesta, el número de la portada no es el suyo.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una joven con diabetes tipo 1 trae la guía colombiana de 2015 y pregunta si la meta de 7 % es la suya. ¿Qué le aclaras primero?',
      opciones: [
        { texto: 'Que esa guía se escribió para diabetes tipo 2, y su meta la acuerda con su médico', correcta: true, retro: 'Eso es. La población va antes que el número, aunque las cifras se parezcan.' },
        { texto: 'Que esa guía ya perdió validez, porque tiene más de diez años de publicada', correcta: false, retro: 'La edad de la guía importa, pero lo primero es que no habla de su enfermedad.' },
        { texto: 'Que esa guía es para pacientes, y por eso sus números son menos exactos', correcta: false, retro: 'Los números son los mismos de la guía. Lo que cambia es el detalle.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Por qué las dos guías aflojan la meta en alguien frágil?',
      opciones: [
        { texto: 'Porque en las personas mayores la glucosa alta ya no hace daño', correcta: false, retro: 'Sí puede hacer daño, y por eso se evita que suba tanto que dé síntomas.' },
        { texto: 'Porque el beneficio tarda años y el daño de una baja es inmediato', correcta: true, retro: 'Correcto. Con menos años por delante, la balanza se inclina hacia evitar la hipoglucemia.' },
        { texto: 'Porque los medicamentos dejan de funcionar después de los setenta y cinco', correcta: false, retro: 'Funcionan. A veces funcionan de más, y ahí está el riesgo.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un hombre sangró por una úlcera hace un mes. Su glicosilada bajó de 8,4 a 6,6 sin cambiar nada, y el glucómetro sigue marcando 190. ¿Qué piensas?',
      opciones: [
        { texto: 'Que el glucómetro está dañado y conviene comprar uno nuevo', correcta: false, retro: 'Se puede revisar, pero hay una explicación mejor: perdió glóbulos viejos y tiene muchos nuevos.' },
        { texto: 'Que mejoró, porque la glicosilada vale más que el glucómetro', correcta: false, retro: 'No cuando hubo un sangrado reciente. El examen depende de cuánto viven los glóbulos.' },
        { texto: 'Que el examen puede estar bajo de más por el sangrado, y hay que avisar', correcta: true, retro: 'Bien visto. Glóbulos jóvenes, menos tiempo para juntar azúcar.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'De la guía al paciente',
      texto: 'Resuelve el caso clínico de diabetes tipo 2 y decide qué dato pesa más que la glicosilada.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/diabetes-tipo-2',
    },
    {
      titulo: 'Ponte a prueba',
      texto: 'Mide cuánto sabes de metas y tratamiento con el examen de diabetes tipo 2.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-de-diabetes-tipo-2',
    },
  ],
  ejemploResuelto: {
    titulo: 'Una meta para Delio',
    enunciado: 'Delio tiene 68 años, maneja un bus intermunicipal y tiene diabetes tipo 2 desde hace cuatro. Toma metformina, camina, piensa con claridad y no tiene otras enfermedades. Su glicosilada está en 7,3 %. Pregunta si debe «conformarse» porque ya pasó de los 65.',
    pasos: [
      { titulo: 'Lee la población', accion: 'Tiene tipo 2 y es adulto: las dos guías le hablan a él.', porque: 'Sin este paso, cualquier número sobra.' },
      { titulo: 'Ubica su grupo', accion: 'Mayor de 65, independiente, sin enfermedades graves.', porque: 'La edad sola no lo vuelve frágil.' },
      { titulo: 'Compara las metas', accion: 'Colombiana: 7 % o menos. Tabla de la ADA 2026: menos de 7 a 7,5 %.', porque: 'Con 7,3 % queda entre las dos: por encima de una y dentro de la otra.' },
      { titulo: 'Mira el riesgo de bajas', accion: 'La metformina sola casi no causa hipoglucemia.', porque: 'Si usara insulina o una sulfonilurea y además manejara, la cuenta sería otra.' },
      { titulo: 'Responde', accion: '«No tiene que conformarse por la edad. Está cerca. Pregúntele a su médico si vale la pena ajustar un poco».', porque: 'Le das el lugar donde está, no una orden.' },
    ],
    conclusion: 'Felisa y Delio son mayores de 65 y no comparten meta. Lo que los separa es la fragilidad y el riesgo de una baja.',
  },
  practica: {
    titulo: 'La hoja que circula por WhatsApp', objetivo: [1, 2],
    enunciado: 'En el grupo de la cuadra circula una imagen: «Guía 2026: todo diabético debe tener la hemoglobina glicosilada en 6,5 o menos». No trae autor ni enlace. Bertha, de 84 años, vive en un hogar geriátrico, tiene demencia avanzada y usa insulina. Su nieto te escribe: «¿Le subimos la dosis?».',
    preguntas: [
      '¿Qué tres datos le faltan a esa imagen para ser confiable?',
      '¿Qué proponen la guía colombiana y la tabla de la ADA 2026 para alguien como Bertha?',
      'Escribe la respuesta para el nieto en dos o tres frases.',
    ],
    pistas: [
      'Mira la portada que no tiene.',
      'Busca la última fila de la tabla.',
      'Dile qué no hacer hoy y a quién preguntarle.',
    ],
    solucion: [
      'Falta quién la escribió, de qué documento salió y para qué personas. Con «todo diabético» ya hay motivo para dudar: las dos guías separan grupos.',
      'La colombiana propone una meta más suave, de 7 a 8 %, cuando hay demencia, y solo evitar los síntomas al final de la vida. La tabla de la ADA 2026 no le pone número a una demencia avanzada: evitar hipoglucemias y evitar el azúcar tan alto que dé síntomas.',
      '«No le suban la dosis. Esa imagen no habla de una persona como su abuela, y una baja de azúcar le puede hacer mucho daño. Lleven sus últimas mediciones al médico que la trata para revisar juntos la meta».',
    ],
  },
  caso: {
    titulo: 'Una felicitación que hay que revisar', objetivo: [3, 4],
    contexto: 'Dolly tiene 74 años, insuficiencia renal y anemia. Recibió una transfusión hace tres semanas. Usa insulina y vive sola. Llega feliz: la glicosilada le salió en 6,2 %. En su cuaderno hay mediciones entre 65 y 240. «Ahora sí voy a dejar que me feliciten», dice.',
    pregunta: '¿Qué haces con ese 6,2?',
    opciones: [
      { texto: 'La felicitas: está por debajo de la meta de las dos guías y es señal de que todo va bien.', correcta: false, retro: 'Hay un 65 y un 240 en el cuaderno, y una transfusión reciente. El 6,2 no cuenta esa historia.' },
      { texto: 'Le explicas que la transfusión puede alterar el examen y avisas del 65 al equipo que la trata.', correcta: true, retro: 'Correcto. Hoy manda el cuaderno. Y la hipoglucemia va primero que cualquier meta.' },
      { texto: 'Le sugieres repetir la glicosilada mañana en otro laboratorio y esperar ese resultado.', correcta: false, retro: 'Mañana la sangre es la misma. Repetir no corrige el efecto de la transfusión.' },
    ],
  },
  errores: [
    { error: 'Aplicar la meta general a toda persona con diabetes.', correccion: 'Las dos guías cambian la meta cuando hay fragilidad, demencia o riesgo de hipoglucemia.' },
    { error: 'Creer que una guía de 2015 ya no sirve para nada.', correccion: 'Sus metas en personas mayores se parecen mucho a las de 2026. Lo que más cambió es el orden de los medicamentos.' },
    { error: 'Citar la guía colombiana para diabetes tipo 1.', correccion: 'Se escribió solo para diabetes tipo 2 en mayores de 18 años.' },
    { error: 'Confiar en la glicosilada después de un sangrado o una transfusión.', correccion: 'El examen depende de cuánto viven los glóbulos rojos. Se compara con las mediciones de la casa.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿De qué año es la guía colombiana de diabetes tipo 2 y a quién va dirigida?', respuesta: 'De noviembre de 2015. A personas mayores de 18 años con diabetes tipo 2 o en riesgo de tenerla.' },
    { objetivo: 2, pregunta: '¿En qué se parecen y en qué se diferencian la guía colombiana y las recomendaciones de 2026?', respuesta: 'Se parecen en las metas, también en personas mayores. Se diferencian en el orden de los medicamentos.' },
    { objetivo: 3, pregunta: '¿Qué meta propone la guía colombiana para una persona mayor frágil?', respuesta: 'Entre 7 y 8 %.' },
    { objetivo: 3, pregunta: '¿Por qué Felisa no necesitaba otro medicamento con 7,6 %?', respuesta: 'Porque ya estaba en su meta y tenía hipoglucemias. Había que revisar la glimepirida.' },
    { objetivo: 4, pregunta: '¿Qué le pasa a la glicosilada si los glóbulos rojos viven menos?', respuesta: 'Sale más baja que la realidad, porque tienen menos tiempo para juntar azúcar.' },
  ],
  resumen: [
    'La guía colombiana es de noviembre de 2015 y solo habla de diabetes tipo 2.',
    'Meta general: cerca de 7 %. En personas frágiles, hasta 8 %.',
    'Las metas de 2015 y 2026 se parecen; el orden de los medicamentos cambió.',
    'La glicosilada engaña si los glóbulos rojos viven menos de lo normal.',
    'Antes del número: año, población y a quién deja por fuera.',
  ],
  referencias: [GPC15, ASCHNER, ADAS6, ADAS9, T2D26, BUTT, GONG, INERCIA, HIERRO, SHIH, XU],
  keywords: ['metas de hemoglobina glicosilada', 'guía colombiana de diabetes', 'GPC-2015-51', 'IETS', 'Standards of Care 2026', 'ADA 2026', 'personas mayores con diabetes', 'hipoglucemia y fragilidad'],
};
