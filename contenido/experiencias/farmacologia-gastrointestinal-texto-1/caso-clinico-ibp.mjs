/**
 * Caso ficticio. Isidro, Nohora, Samuel y Betsabé no son personas reales, y
 * los valores de laboratorio se inventaron para que el caso enseñe.
 *
 * Fuentes abiertas entre el 21 y el 22-dic-2026, en PubMed / PubMed Central:
 *   texto completo: criterios de Beers 2023, Andrawes 2025, Maideen 2023,
 *     Kulnigg-Dabsch 2016, Mori 2021 (valores de magnesio), Helgadottir 2019,
 *     Huang 2019 (imagen);
 *   resumen: Aroda 2016 (metformina y B12), Lam 2013 (IBP y B12), Srinutta
 *     2019 (magnesio), Liwanpo 2009 (levotiroxina), Castro-Rodríguez 2018 y
 *     Machado-Duque 2018 (Colombia), Alanazi (fracturas) y Targownik 2022.
 *
 * No se pudo abrir el criterio exacto de STOPP versión 3 sobre los IBP: no se
 * menciona en la clase.
 * La fractura vertebral NO se atribuye al IBP: los estudios son de certeza
 * baja o muy baja y Isidro tiene otras razones para caerse.
 * El orden de las intervenciones es un criterio didáctico; ninguna fuente fija
 * un calendario único.
 */
import {
  AGA_RETIRO, ALANAZI, ANDRAWES, ARODA, BEERS, CASTRO, HELGADOTTIR, HUANG_A, KULNIGG, LAM,
  LIWANPO, MACHADO_CAIDAS, MAIDEEN, MORI,
  SRINUTTA,
} from './fuentes.mjs';

export default {
  titulo: 'Caso clínico: polifarmacia en el adulto mayor con IBP crónico sin indicación',
  estiloCitas: 'vancouver',
  duracion: 25,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Con esta clase se cierra la primera unidad. No hay teoría nueva. Hay una casa de piedra, una caja de zapatos con diez medicamentos y una familia a punto de tomar una decisión equivocada.',
  },
  objetivo: 'Vas a revisar una lista larga de medicamentos con método: encontrar qué sobra, qué choca y qué falta, y decidir en qué orden se arregla.',
  gancho: {
    titulo: 'Lo que en la casa llamaban vejez',
    texto: 'Isidro talló piedra en Barichara durante cincuenta años. Hay escalones del pueblo que son suyos. Este año, a los 78, se cayó en su propio patio y se le aplastó una vértebra. Desde entonces camina agarrado de la pared, dice que tiene arena en los pies y a veces pregunta dos veces lo mismo. Su hija Nohora ya habló con sus hermanos: van a vender la casa y a llevárselo a un apartamento en Bucaramanga. «Es la edad», le dice al químico farmacéutico de atención domiciliaria. Y para que él pueda anotar, le pone en las piernas una caja de zapatos.',
  },

  ilustraciones: [
    {
      tipo: 'foto',
      despuesDe: 0,
      src: '/img/fotos/presion-arterial-en-casa.webp',
      ancho: 1440,
      alto: 811,
      alt: 'Una pareja mayor se toma la presión arterial en la mesa de su casa.',
      pie: 'En la casa se ve lo que no llega al consultorio: a qué hora se toma cada cosa, con qué y junto a qué.',
    },
    {
      tipo: 'revista',
      despuesDe: 1,
      src: '/img/clases/vertebra-aplastada-por-osteoporosis.webp',
      ancho: 800,
      alto: 681,
      alt: 'Radiografía y resonancia de la columna vistas de lado; en la resonancia, una de las vértebras está más baja y deformada que sus vecinas.',
      pie: 'Columna de un hombre de 72 años que se cayó en su casa. A la izquierda, la radiografía. A la derecha, la resonancia: una vértebra perdió altura y las demás conservan su forma de bloque. Es una fractura por osteoporosis [3]. La imagen no dice por qué se cayó. Esa parte te toca a ti.',
      credito: {
        fuente: 'Huang A, Fang S, Wang L, et al. Medicine (Baltimore). 2019;98(34):e16831, figura 1',
        url: 'https://doi.org/10.1097/MD.0000000000016831',
        licencia: 'CC BY 4.0',
        cambios: 'Sin cambios en la figura; se convirtió a formato web.',
      },
    },
    {
      tipo: 'revista',
      despuesDe: 3,
      src: '/img/clases/gastritis-autoinmune-en-endoscopia.webp',
      ancho: 730,
      alto: 256,
      alt: 'Dos endoscopias del estómago: en la primera la mucosa se ve lisa y adelgazada; en la segunda hay moco y pequeños relieves pálidos.',
      pie: 'Otra causa de falta de vitamina B12: una gastritis en la que el propio cuerpo destruye las células que hacen el ácido. A la izquierda empieza la atrofia. A la derecha está avanzada [6]. Conviene recordarla antes de culpar solo a los medicamentos.',
      credito: {
        fuente: 'Kulnigg-Dabsch S. Wien Med Wochenschr. 2016;166(13):424–30, figura 1',
        url: 'https://doi.org/10.1007/s10354-016-0515-5',
        licencia: 'CC BY 4.0',
        cambios: 'Sin cambios en la figura; se convirtió a formato web.',
      },
    },
  ],

  activacion: [
    { pregunta: 'De los medicamentos que toma alguien de tu familia, ¿de cuántos sabes para qué son?', respuesta: 'Si te faltó alguno, ya sabes por dónde empieza una revisión. No por la dosis. Por la pregunta «¿para qué?».' },
    { pregunta: 'Lee otra vez la historia de Isidro. ¿Qué síntomas podrían venir de la caja?', respuesta: 'Escríbelos antes de seguir: la caída, la arena en los pies, las preguntas repetidas. Al final compara tu lista con la de Samuel.' },
  ],

  objetivos: [
    'Reconstruir la lista real de medicamentos y la razón de cada uno.',
    'Relacionar síntomas y exámenes con los medicamentos que los pueden explicar.',
    'Ordenar las intervenciones por urgencia y seguridad.',
    'Reconocer cuándo un IBP que parece sobrar debe quedarse.',
  ],

  conceptos: [
    { icono: 'Layers', termino: 'Polifarmacia', definicion: 'Tomar muchos medicamentos a la vez. El número importa menos que esto: si cada uno tiene una razón vigente.' },
    { icono: 'Repeat', termino: 'Cascada de prescripción', definicion: 'Un medicamento causa un síntoma, el síntoma se toma por enfermedad y se formula otro medicamento para tratarlo.' },
    { icono: 'ClipboardCheck', termino: 'Conciliación', definicion: 'Comparar lo que está formulado con lo que la persona de verdad se toma, y resolver las diferencias.' },
    { icono: 'Eye', termino: 'Carga anticolinérgica', definicion: 'La suma de medicamentos que resecan, confunden y marean. En personas mayores se asocia con caídas [1].' },
  ],

  mapa: {
    centro: 'La caja de Isidro',
    ramas: [
      { titulo: 'Sobra', icono: 'Flag', nodos: ['Omeprazol de 40 mg', 'Amitriptilina para dormir'] },
      { titulo: 'Choca', icono: 'AlertTriangle', nodos: ['Levotiroxina con calcio', 'Omeprazol con tiazida', 'Omeprazol con metformina'] },
      { titulo: 'Falta', icono: 'Search', nodos: ['Medir B12 y magnesio', 'Tratar el hueso'] },
      { titulo: 'Se queda', icono: 'ShieldCheck', nodos: ['Metformina', 'Losartán', 'Atorvastatina'] },
      { titulo: 'Orden', icono: 'Route', nodos: ['Lo urgente', 'Lo seguro', 'De a uno'] },
    ],
  },

  secciones: [
    {
      titulo: 'Diez cajas y un tinto',
      parrafos: [
        'Samuel no empezó por los medicamentos. Empezó por la mañana. «Don Isidro, cuénteme desde que abre los ojos». A las cinco se levanta, prende el fogón y hace tinto. Y con ese tinto se toma todo lo que Nohora le deja en un pocillo: la levotiroxina, el omeprazol, el calcio, la metformina, la pastilla de la presión y la del agua. Todas juntas. «Para no olvidarme».',
        'En ese relato ya hay dos hallazgos, y Samuel no ha abierto la caja. Eso es lo que da ir a la casa. En la fórmula decía «en ayunas». En la vida real decía «con tinto y de a puñado».',
        'Después sí, caja por caja, y para cada una la misma pregunta: **¿para qué es?** La metformina, para el azúcar, diez años. El losartán, la hidroclorotiazida y el amlodipino, para la presión. La atorvastatina, para el colesterol. La levotiroxina, para la tiroides. El calcio, desde la fractura. El acetaminofén, para el dolor. La amitriptilina, «para que duerma, se la dio una doctora cuando murió mi mamá».',
        'Quedó una sola en la mesa. Omeprazol de 40 miligramos. Nohora miró a su papá, y su papá miró el fogón. Nadie sabía.',
        'No es una familia descuidada. En 2017 se buscó en Colombia a las personas que tomaban quince medicamentos o más. Casi nueve de cada diez tenían en la lista uno para el estómago, y a cada una la veían en promedio seis médicos [2]. Seis personas que formulan, y ninguna con el encargo de quitar.',
      ],
    },
    {
      titulo: 'El papel de hace ocho años',
      parrafos: [
        'Nohora guarda papeles. En una carpeta de recibos apareció una epicrisis de hace ocho años. Isidro se había lastimado la espalda alzando una losa. Lo hospitalizaron tres días y salió con diclofenaco. En la última línea, a mano: «omeprazol 40 mg al día **mientras toma diclofenaco**».',
        'El diclofenaco duró tres semanas. El omeprazol lleva ocho años.',
        'Antes de celebrar, Samuel hizo las preguntas que podían dañarle la conclusión. ¿Ha sangrado alguna vez? ¿Le han hecho una endoscopia? ¿Toma aspirina, anticoagulante, cortisona? ¿Compra algo para la espalda, aunque sea en la tienda? No, no, no y no. Tampoco tenía reflujo. Los criterios para personas mayores piden no pasar de ocho semanas si no hay una de esas razones [4]. Aquí no había ninguna.',
        'Fíjate en lo que hizo: buscó con ganas un motivo para que el omeprazol **se quedara**. Solo cuando no lo encontró, se permitió pensar en quitarlo. Ese orden te protege de tus propias ganas de tener razón.',
      ],
    },
    {
      titulo: 'Tres síntomas buscan dueño',
      parrafos: [
        'Samuel le pidió al médico tres exámenes. Llegaron en dos días. La **vitamina B12** estaba en 148 picogramos por mililitro, baja. El **magnesio**, en 1,1 mg/dL, cuando lo normal empieza en 1,8 [5]. Y la hormona que vigila la tiroides, la TSH, salió en 11, alta. Ahora juguemos a emparejar.',
        'La arena en los pies, el paso inseguro y las preguntas repetidas encajan con la falta de B12. Esa falta puede dar hormigueo, debilidad, torpeza al caminar y olvidos [6]. ¿De dónde sale? La metformina la baja con los años: por cada año de uso, el riesgo crece un poco [7]. El omeprazol por dos años o más también se asocia con ella [8]. Isidro llevaba diez años con una y ocho con el otro.',
        'Los calambres que lo despertaban, y que nadie había mencionado porque «eso es normal», encajan con el magnesio. Los que toman un IBP lo tienen bajo con más frecuencia [9]. La tiazida lo bota por la orina, y juntos suman [10].',
        'Y la TSH alta no significa que la tiroides empeoró. La levotiroxina se absorbe mal junto con el calcio, con un IBP y hasta con el café [11]. Isidro la tomaba con los tres. La dosis estaba bien puesta. Se quedaba en el camino.',
        '¿Y la fractura? Aquí Samuel levantó el lápiz. Hay estudios que asocian los IBP con fracturas, y su certeza va de baja a muy baja [12]. Isidro tenía motivos más cercanos para caerse: no siente bien los pies, duerme con amitriptilina y se levanta de noche con calambres. En Colombia, las personas mayores con medicamentos de ese tipo tuvieron más caídas con fractura de cadera [1]. Samuel escribió «**posible, no demostrado**». Decir solo lo que sabes también es parte del oficio.',
      ],
    },
    {
      titulo: 'El arte de no hacerlo todo hoy',
      parrafos: [
        'Con la lista llena, la tentación es enorme. Quitar tres cosas, mover cuatro, pedir dos. Y si en una semana Isidro se marea, ¿cuál fue? No lo vas a saber nunca. Por eso se ordena.',
        '**Primero, lo que no espera.** Un magnesio de 1,1 con calambres se habla con el médico el mismo día, porque puede alterar el ritmo del corazón. La B12 se empieza a reponer. Los dos tratamientos los formula él. A ti te toca que se entere hoy.',
        '**Segundo, lo que ayuda sin quitar nada.** La levotiroxina, sola, con agua, apenas se levanta. El tinto, un rato después. El calcio se va para el almuerzo y la comida. No cuesta un peso.',
        '**Tercero, el omeprazol.** Baja a 20 miligramos, después día de por medio, después nada, con un rescate por si arde. La razón que se escribe es «no tiene indicación», y no «le hizo daño» [13]. Ya sabes que puede haber un rebote, y ya sabes que se avisa antes.',
        '**Cuarto, y no todavía, la amitriptilina.** Es de las que se deben evitar en personas mayores [4]. Pero lleva tres años con ella y duerme gracias a ella, o eso cree. Se deja para cuando lo demás esté quieto, y se baja despacio, con su médico.',
        'Falta mirar lo que nadie pidió. Isidro se rompió un hueso al caerse de su propia altura, y salió del hospital con calcio y nada más. Samuel lo puso en la nota: ¿se valoró la osteoporosis? A veces una revisión termina **agregando** algo.',
        'Y hay algo que no se toca. La metformina le ha funcionado bien, y la falta de B12 se corrige sin quitarla. El buen trabajo no se mide por cuántas cajas botas.',
      ],
    },
    {
      titulo: 'La piedra pequeña',
      parrafos: [
        'A las dos semanas ya no había calambres. Isidro lo contó como si fuera un chisme ajeno. A la semana seis, ya sin omeprazol, le ardió cuatro noches. Nohora llamó asustada y Samuel le leyó por teléfono lo que él mismo le había escrito en la nevera: «entre la primera y la cuarta semana puede arder». Es lo que se espera: molesta unos días o unas semanas y cede [14]. A la quinta noche durmió.',
        'La TSH bajó sin subirle ni un miligramo a la levotiroxina. La B12 tardó más. A los cuatro meses, la arena de los pies se había vuelto «un polvito». No desapareció del todo. Samuel les había advertido desde el principio que podía quedar algo, y nadie se sintió engañado.',
        'También les dijo que las preguntas repetidas merecían una valoración aparte. Habían disminuido. Pero no todo lo que mejora estaba en la caja, y él no era quién para descartar lo demás.',
        'La casa no se vendió. No porque diez medicamentos se volvieran ocho. Fue porque una tarde Nohora llegó sin avisar y lo encontró en el patio, sentado, con el cincel en la mano. Tallaba una piedra del tamaño de un jabón. Se la mandó a Samuel con ella, envuelta en papel periódico.',
        'Tenía tres palabras, con la letra derechita de los escalones del pueblo: **¿Para qué es?**',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'tabla',
      despuesDe: 2,
      titulo: 'La lista, con su razón',
      alt: 'Tabla con los diez medicamentos de Isidro, la razón de cada uno, si sigue vigente y el hallazgo de la revisión.',
      columnas: ['Medicamento', '¿Para qué?', '¿Sigue la razón?', 'Hallazgo'],
      filas: [
        ['Omeprazol 40 mg', 'Acompañar diclofenaco', 'No, desde hace ocho años', 'Sin indicación'],
        ['Metformina', 'Diabetes, diez años', 'Sí', 'Vigilar B12'],
        ['Hidroclorotiazida', 'Presión', 'Sí, por revisar', 'Bota magnesio'],
        ['Losartán y amlodipino', 'Presión', 'Sí', 'Sin cambios'],
        ['Atorvastatina', 'Colesterol y diabetes', 'Sí', 'Sin cambios'],
        ['Levotiroxina', 'Hipotiroidismo', 'Sí', 'La toma con calcio, omeprazol y tinto'],
        ['Carbonato de calcio con vitamina D', 'Fractura', 'Sí', 'Mal horario'],
        ['Amitriptilina', 'Dormir, desde un duelo', 'Dudosa', 'Riesgo de caídas'],
        ['Acetaminofén', 'Dolor de espalda', 'Sí', 'Contar la dosis total del día'],
      ],
      nota: 'Caso ficticio. Losartán y amlodipino son dos medicamentos y comparten fila.',
    },
    {
      tipo: 'esquema',
      despuesDe: 3,
      titulo: 'Una sola caja, tres caminos',
      alt: 'Esquema que muestra cómo el omeprazol, sumado a la metformina, a la tiazida y a la mala hora de la levotiroxina, contribuye a tres hallazgos de Isidro.',
      origen: 'Omeprazol por ocho años sin razón',
      nodos: [
        { icono: 'Droplet', titulo: 'Más metformina', efecto: 'Vitamina B12 baja', texto: 'Hormigueo, paso inseguro y olvidos.', tono: 'alto' },
        { icono: 'Zap', titulo: 'Más tiazida', efecto: 'Magnesio bajo', texto: 'Calambres de noche.', tono: 'alto' },
        { icono: 'Clock', titulo: 'Más calcio y tinto', efecto: 'Levotiroxina que no llega', texto: 'TSH alta con la dosis correcta.', tono: 'alerta' },
      ],
      resultado: 'Un hombre que camina mal, duerme mal y parece más viejo de lo que es.',
      nota: 'Son contribuciones probables, no causas únicas. Por eso se mide antes y después.',
      fuente: 'Elaborado con Aroda, 2016 [7]; Lam, 2013 [8]; Maideen, 2023 [10]; y Liwanpo, 2009 [11].',
    },
    {
      tipo: 'linea_de_tiempo',
      despuesDe: 4,
      titulo: 'El orden de los cambios',
      alt: 'Línea de tiempo con cinco momentos del plan de Isidro, desde la llamada al médico el primer día hasta la revisión de la amitriptilina.',
      hitos: [
        { cuando: 'El mismo día', titulo: 'Magnesio y B12', texto: 'Llamada al médico. Él formula la reposición y decide si pide un electrocardiograma.', tono: 'alto' },
        { cuando: 'El mismo día', titulo: 'Horarios', texto: 'Levotiroxina sola con agua. Calcio con las comidas.', tono: 'bien' },
        { cuando: 'Semanas 1 a 4', titulo: 'Baja el omeprazol', texto: '20 mg al día y después día de por medio. Rescate en la mesa.', tono: 'bien' },
        { cuando: 'Semanas 5 a 8', titulo: 'Sin omeprazol', texto: 'Esperar el rebote. Repetir magnesio y TSH cuando lo indique el médico.', tono: 'alerta' },
        { cuando: 'Después del control', titulo: 'Amitriptilina y tiazida', texto: 'De a una. Primero se confirma que lo anterior quedó quieto.', tono: 'normal' },
      ],
      nota: 'Es el plan de este caso. En otra persona el orden puede cambiar.',
    },
    {
      tipo: 'clave',
      variante: 'dato',
      despuesDe: 1,
      titulo: 'Muchas manos y ninguna goma de borrar',
      dato: '6 médicos en promedio',
      texto: 'Es lo que tenía en 2017 cada persona con quince medicamentos o más en un estudio colombiano [2]. La revisión completa es un trabajo que casi nunca tiene dueño. Puede ser el tuyo.',
    },
  ],

  pausas: [
    {
      despuesDe: 2,
      objetivo: 1,
      pregunta: 'Encuentras un IBP cuya razón nadie recuerda. ¿Cuál es tu siguiente paso?',
      opciones: [
        { texto: 'Suspenderlo, porque si nadie recuerda la razón es que no la hay.', correcta: false, retro: 'Que nadie la recuerde no significa que no exista. Puede haber un sangrado viejo que la familia olvidó contar.' },
        { texto: 'Buscar la razón en papeles, historia y preguntas de sangrado.', correcta: true, retro: 'Primero intentas demostrar que lo necesita. Si no lo logras, propones el retiro con tranquilidad.' },
        { texto: 'Dejarlo igual, porque a esa edad es mejor no mover nada.', correcta: false, retro: 'No mover nada también es una decisión, y a Isidro le estaba costando caro.' },
      ],
    },
    {
      despuesDe: 3,
      objetivo: 2,
      pregunta: 'La TSH de Isidro está en 11. ¿Qué propones primero?',
      opciones: [
        { texto: 'Separar la levotiroxina del calcio y del tinto.', correcta: true, retro: 'La dosis no ha llegado completa. Se corrige la forma de tomarla, se repite el examen y después se decide.' },
        { texto: 'Pedir que le suban la dosis de levotiroxina.', correcta: false, retro: 'Si además se corrige el horario y se quita el omeprazol, la dosis nueva puede quedar alta. En un corazón de 78 años eso cuesta.' },
        { texto: 'Cambiar la hora a la noche, junto con la amitriptilina.', correcta: false, retro: 'Cambias un amontonamiento por otro. Lo que necesita es estar sola.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 3, titulo: 'Repasa cómo se toma', texto: 'La levotiroxina, sus interacciones y las condiciones para que se absorba.', boton: 'Ver levotiroxina', ruta: '/vademecum/levotiroxina' },
    { titulo: 'Cierra la unidad con un examen', texto: 'Pon a prueba tu manejo de la seguridad de los medicamentos con preguntas de farmacovigilancia.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacovigilancia' },
  ],

  ejemploResuelto: {
    titulo: 'La nota que Samuel le envió al médico',
    enunciado: 'El médico de Isidro atiende treinta personas al día. Samuel tiene un minuto de su atención. Mira cómo lo usa.',
    pasos: [
      { titulo: 'Lo urgente va en la primera línea', accion: '«Isidro, 78 años: magnesio 1,1 mg/dL con calambres nocturnos. Toma hidroclorotiazida y omeprazol 40 mg».', porque: 'Si el médico solo lee un renglón, ese es el que no puede faltar.' },
      { titulo: 'El hallazgo con su prueba', accion: '«Omeprazol iniciado hace ocho años por tres semanas de diclofenaco. Adjunto epicrisis. Sin sangrado, sin reflujo, sin antiplaquetario, anticoagulante ni corticoide».', porque: 'Adjuntar el papel y descartar las razones para seguir le ahorra al médico el trabajo de desconfiar.' },
      { titulo: 'Una propuesta concreta', accion: '«Propongo bajar a 20 mg por dos semanas, día de por medio por dos semanas y suspender. Tiene rescate y seguimiento conmigo».', porque: 'Un problema sin propuesta es una carga. Con propuesta, se responde con un sí.' },
      { titulo: 'Lo que ya se hizo y lo que espera', accion: '«Separé la levotiroxina del calcio y del café. La TSH de 11 es anterior a ese cambio. B12 en 148: ¿la inicia usted? ¿Se valoró osteoporosis después de la fractura?».', porque: 'Evita que alguien suba la dosis con un examen viejo. Y deja claro quién decide.' },
    ],
    conclusion: 'Lo que importa cabe en una pantalla del celular. La respuesta llegó a la hora del almuerzo: «De acuerdo con todo. Gracias por el papel».',
  },

  practica: {
    titulo: 'Betsabé no es Isidro',
    objetivo: [1, 4],
    enunciado: 'Betsabé tiene 81 años y vive en la misma calle. Tuvo un infarto cerebral hace dos años. Toma clopidogrel, omeprazol de 20 mg, enalapril y atorvastatina. No tiene reflujo ni molestias. Su nieto oyó la historia de la piedra y quiere que le quiten el omeprazol, «que tampoco sirve para nada».',
    preguntas: ['¿El omeprazol de Betsabé tiene una razón?', '¿Qué le propones a su médico?', '¿Cómo se lo explicas al nieto en dos frases?'],
    pistas: ['Mira qué toma además del omeprazol y cuántos años tiene.', 'En la clase de mecanismo viste una enzima que comparten el clopidogrel y el omeprazol.', 'No sentir nada, ¿es prueba de que sobra o de que funciona?'],
    solucion: [
      'Sí. Toma un antiplaquetario y tiene edad avanzada. Con esa suma, el IBP la protege de un sangrado [15].',
      'No quitarlo. Cambiarlo por pantoprazol, que interfiere menos con el clopidogrel [15]. Y dejar escrita la razón en la fórmula, para que nadie lo borre en la próxima limpieza.',
      '«A don Isidro le sobraba porque nada en su lista lo hacía sangrar. A su abuela, el clopidogrel le cuida el cerebro y esta cápsula le cuida el estómago de ese clopidogrel».',
    ],
  },

  caso: {
    titulo: 'El entusiasmo de Nohora',
    objetivo: [3],
    contexto: 'Tercera semana. Isidro ya no tiene calambres y Nohora está feliz. Llama a Samuel: quiere quitarle hoy mismo la amitriptilina, la hidroclorotiazida y la metformina, «ya que vamos bien». El omeprazol va en día de por medio.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que sí a las tres, porque cada medicamento menos es una ganancia.', correcta: false, retro: 'La metformina tiene una razón vigente. Y tres retiros juntos no te dejan saber qué causó lo que pase después.' },
      { texto: 'Que se termina el omeprazol y luego se revisa la amitriptilina.', correcta: true, retro: 'De a uno, con su médico y con una fecha. La tiazida se mira con un registro de presión, y la metformina se queda.' },
      { texto: 'Que no se mueva nada más, porque ya se arregló lo importante.', correcta: false, retro: 'La amitriptilina sigue ahí, y también el riesgo de otra caída. El plan va más lento, pero no terminó.' },
    ],
  },

  errores: [
    { error: 'Llamar vejez a todo lo nuevo que le pasa a una persona mayor.', correccion: 'Pregunta qué cambió y qué toma. La edad se queda para el final de la lista.' },
    { error: 'Revisar la fórmula y no la rutina.', correccion: 'Pide que te cuenten la mañana completa. Ahí aparecen el tinto, el puñado y la pastilla prestada.' },
    { error: 'Subir la levotiroxina apenas ves una TSH alta.', correccion: 'Primero mira con qué la toma. El calcio, los IBP y el café reducen su absorción [11].' },
    { error: 'Cambiar cinco cosas el mismo día.', correccion: 'Lo urgente primero, lo inofensivo después y los retiros de a uno.' },
    { error: 'Aplicar la misma solución a todo el que toma un IBP.', correccion: 'Con antiplaquetario y edad avanzada, el IBP protege. No se quita [15].' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Qué pregunta se hace con cada caja?', respuesta: '¿Para qué es? Y la segunda: ¿esa razón sigue existiendo?' },
    { objetivo: 2, pregunta: '¿Qué dos medicamentos de Isidro se asocian con la falta de vitamina B12?', respuesta: 'La metformina por diez años y el omeprazol por ocho.' },
    { objetivo: 2, pregunta: '¿Por qué tenía la TSH alta con la dosis correcta?', respuesta: 'Tomaba la levotiroxina junto con calcio, omeprazol y tinto. No se absorbía bien.' },
    { objetivo: 3, pregunta: '¿Qué se resolvió primero y por qué?', respuesta: 'El magnesio bajo, porque puede alterar el ritmo del corazón. Se avisó al médico el mismo día.' },
    { objetivo: 4, pregunta: '¿Por qué Betsabé conserva su IBP?', respuesta: 'Porque toma un antiplaquetario y tiene edad avanzada. Se le propone pantoprazol en lugar de omeprazol.' },
  ],

  resumen: [
    'Una revisión empieza por la rutina y sigue con una pregunta por caja: **¿para qué es?**',
    'Antes de quitar un IBP, busca con ganas una razón para conservarlo.',
    'B12, magnesio y levotiroxina son tres lugares donde un omeprazol olvidado deja huella [8,10,11].',
    'Lo urgente hoy, lo inofensivo también hoy, y **los retiros de a uno**.',
    'La misma cápsula puede sobrarle a una persona y proteger a su vecina.',
  ],

  referencias: [
    MACHADO_CAIDAS, CASTRO, HUANG_A, BEERS, MORI, KULNIGG, ARODA, LAM, SRINUTTA, MAIDEEN, LIWANPO,
    ALANAZI, AGA_RETIRO, HELGADOTTIR,
    ANDRAWES,
  ],

  keywords: [
    'polifarmacia adulto mayor', 'IBP sin indicación', 'omeprazol y vitamina B12', 'metformina y vitamina B12', 'omeprazol y magnesio', 'levotiroxina con calcio',
    'revisión de la medicación', 'conciliación de medicamentos', 'cascada de prescripción', 'criterios de Beers', 'amitriptilina y caídas', 'atención farmacéutica domiciliaria',
  ],
};
