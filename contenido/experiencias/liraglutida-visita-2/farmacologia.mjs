/**
 * Unidad 2, clase 4. Farmacología de la liraglutida: de la molécula al efecto.
 *
 * Leídos en el texto completo de PMC: Aboelela y otros, 2026, con sus
 * figuras 2 y 5 y su tabla 1; Min y otros, 2025, secciones de liraglutida y
 * de interacciones; Popoviciu y otros, 2023, con su figura 6; Wang y otros,
 * 2022; Zheng y otros, 2024,
 * sección de liraglutida; Tamayo-Trujillo y otros, 2024, sección de
 * estructura; Tilinca y otros, 2021.
 *
 * La razón de la arginina 34 se explica con lo que Aboelela y otros dicen de
 * la semaglutida, que lleva la misma sustitución; la clase lo dice así.
 * Aboelela y otros dan «más del 98 %» y «más del 99 %» de unión a proteínas
 * para la liraglutida en dos secciones distintas: la clase usa la cifra más
 * baja.
 *
 * Andrés y los médicos de esta clase son ficticios.
 */
import { ABOELELA, MIN, ZHENG, WANG, POPOVICIU, TAMAYO, TILINCA } from './fuentes.mjs';
import { FARMACOLOGIA } from './presentaciones.mjs';

export default {
  titulo: 'Farmacología de la liraglutida: de la molécula al efecto',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la cuarta clase del Curso de liraglutida para visitadores médicos. Con ella empieza la segunda unidad: la molécula y su uso. En la clase anterior viste lo que hace el GLP-1 en el cuerpo. Hoy vas a ver cómo se convirtió una hormona que dura minutos en un medicamento de una inyección al día. Ten a mano la tabla de cifras: la vas a consultar muchas veces.',
  },
  objetivo: 'Al terminar vas a poder explicar cómo la estructura de la liraglutida, su unión a la albúmina y su farmacocinética permiten una sola inyección al día.',
  gancho: {
    titulo: 'La pregunta de la internista',
    texto: 'Andrés visita a una internista en Cali. Ella le pregunta: «La liraglutida y la semaglutida imitan la misma hormona. ¿Por qué una se inyecta cada día y la otra cada semana? Y si la hormona natural dura minutos, ¿cómo logra la liraglutida durar casi un día?». Andrés recuerda que la liraglutida viaja unida a la albúmina. Pero no sabe de dónde sale esa unión ni qué consecuencias tiene. Hoy vas a armar esa respuesta.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/degradacion-del-glp-1-por-la-dpp-4.webp', ancho: 1400, alto: 453,
      credito: { fuente: 'Aboelela O, Hazim C, Kabalan J, et al. Eur J Clin Pharmacol. 2026;82(12):311, figura 5', url: 'https://doi.org/10.1007/s00228-026-04234-0', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos cadenas de aminoácidos dibujadas como cuentas. A la izquierda, el GLP-1 completo desde la histidina 7 hasta la arginina 36, con la enzima DPP-4 cortando entre la alanina 8 y el ácido glutámico 9. A la derecha, el metabolito inactivo: la histidina y la alanina quedan separadas del resto de la cadena.',
      pie: 'La DPP-4 corta los dos primeros aminoácidos del GLP-1 natural y deja un metabolito inactivo [1].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/estructura-de-la-liraglutida-y-union-a-la-albumina.webp', ancho: 765, alto: 349,
      credito: { fuente: 'Popoviciu MS, Păduraru L, Yahya G, et al. Int J Mol Sci. 2023;24(13):10449, figura 6', url: 'https://doi.org/10.3390/ijms241310449', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Arriba, la secuencia de la liraglutida en círculos, desde la histidina 7. La lisina 26 y la arginina 34 están marcadas en rojo, con la nota «lisina por arginina». De la lisina 26 sale un espaciador de glutamato unido al ácido palmítico, apoyado sobre un óvalo gris rotulado albúmina. Abajo, la fórmula química completa.',
      pie: 'La liraglutida: arginina en la posición 34 y ácido palmítico unido a la lisina 26 por un espaciador de glutamato. El ácido graso es el que se asocia a la albúmina [5].',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/secuencias-de-dulaglutida-liraglutida-y-semaglutida.webp', ancho: 556, alto: 494,
      credito: { fuente: 'Aboelela O, Hazim C, Kabalan J, et al. Eur J Clin Pharmacol. 2026;82(12):311, figura 2', url: 'https://doi.org/10.1007/s00228-026-04234-0', licencia: 'CC BY 4.0', cambios: 'Recorte: agonistas de acción larga.' },
      alt: 'Tres recuadros con secuencias de aminoácidos en círculos. Dulaglutida: dos cadenas unidas a fragmentos de anticuerpo. Liraglutida: una cadena con la arginina 34 en rosado y un ácido graso de 16 carbonos. Semaglutida: una cadena con dos aminoácidos en rosado y un ácido graso de 18 carbonos.',
      pie: 'Tres formas de alargar la vida del GLP-1: un fragmento de anticuerpo en la dulaglutida, un ácido graso de 16 carbonos en la liraglutida y uno de 18 en la semaglutida. En rosado, los aminoácidos sustituidos [1].',
    },
  ],
  activacion: [
    { pregunta: '¿Cuánto crees que dura el GLP-1 natural en la sangre: minutos, horas o días?', respuesta: 'Minutos. La DPP-4 lo degrada en uno o dos minutos [3].' },
    { pregunta: '¿Qué crees que logra un ácido graso pegado a un péptido?', respuesta: 'Lo une a la albúmina del plasma, y esa unión reduce su eliminación por el riñón [2].' },
  ],
  objetivos: [
    'Explicar por qué el GLP-1 natural dura minutos y cómo lo resuelven sus agonistas.',
    'Describir los dos cambios de la molécula de liraglutida frente al GLP-1 humano.',
    'Explicar cómo la unión a la albúmina y la absorción subcutánea permiten una inyección al día.',
    'Interpretar los parámetros farmacocinéticos y las interacciones de la liraglutida.',
  ],
  conceptos: [
    { icono: 'Atom', termino: 'Acilación', definicion: 'Unión de una cadena de ácido graso a un péptido para que se asocie a la albúmina y dure más [1].' },
    { icono: 'Droplets', termino: 'Unión a la albúmina', definicion: 'Asociación reversible del medicamento con la proteína más abundante del plasma. La fracción unida funciona como depósito [1].' },
    { icono: 'Percent', termino: 'Biodisponibilidad', definicion: 'Fracción de la dosis que llega intacta a la circulación. En la liraglutida subcutánea es de cerca del 55 % [2].' },
    { icono: 'Timer', termino: 'Vida media', definicion: 'Tiempo en que la concentración en plasma baja a la mitad. En la liraglutida ronda las 13 horas [2].' },
    { icono: 'Repeat', termino: 'Estado estable', definicion: 'Momento en que lo que entra con cada dosis iguala lo que se elimina. La liraglutida lo alcanza en dos a tres días [1].' },
    { icono: 'MapPin', termino: 'Órganos circunventriculares', definicion: 'Zonas del cerebro con barrera débil, como el área postrema, por donde los agonistas actúan sin cruzar del todo [1].' },
  ],
  mapa: {
    centro: 'Farmacología de la liraglutida',
    ramas: [
      { titulo: 'El problema', icono: 'Timer', nodos: ['GLP-1 natural: minutos', 'Corte por la DPP-4', 'Metabolito inactivo'] },
      { titulo: 'La molécula', icono: 'Atom', nodos: ['97 % de GLP-1', 'Arginina 34', 'Ácido palmítico en lisina 26'] },
      { titulo: 'Lo que la hace durar', icono: 'Droplets', nodos: ['Más del 98 % unida a albúmina', 'Menos corte por la DPP-4', 'Absorción lenta'] },
      { titulo: 'Las cifras', icono: 'BarChart3', nodos: ['Biodisponibilidad 55 %', 'Vida media 13 horas', 'Estado estable en 2 a 3 días'] },
      { titulo: 'Eliminación', icono: 'Recycle', nodos: ['Degradación por cortes', 'Sin fármaco intacto en orina', 'Sin órgano único'] },
      { titulo: 'Interacciones', icono: 'AlertTriangle', nodos: ['Poco efecto sobre el citocromo P450', 'Vaciamiento gástrico', 'Hipoglucemia con insulina o sulfonilurea'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una hormona que dura minutos',
      parrafos: [
        'Empieza por la segunda pregunta de la internista. El GLP-1 natural tiene una vida media de pocos minutos, porque la enzima DPP-4 lo degrada muy rápido [1]. Una revisión de 2024 lo precisa: uno o dos minutos [3].',
        'La DPP-4 corta los dos primeros aminoácidos del extremo inicial: la histidina 7 y la alanina 8. Lo que queda es un metabolito inactivo. La figura de apertura muestra ese corte [1].',
        'Con esa vida media, el GLP-1 natural actúa solo unos minutos. Los agonistas del receptor de GLP-1 resuelven el problema modificando la molécula [1]. Hay tres estrategias. Se cambian aminoácidos para resistir a la DPP-4. Se une un ácido graso que se pega a la albúmina. O se fusiona el péptido a una proteína grande [1].',
        'Esas modificaciones definen si un agonista es de acción corta o larga [1]. La exenatida de liberación inmediata se aplica dos veces al día. La liraglutida, una vez al día. La semaglutida inyectable, una vez por semana [1]. Para responder a la internista, tienes que saber qué estrategia usa cada una.',
        '¿Y por qué no una pastilla? Los péptidos atraviesan mal las membranas y son poco estables en el cuerpo [4]. Además, las enzimas digestivas del estómago y del intestino los rompen con facilidad. Por eso la mayoría de los péptidos terapéuticos se inyectan [4]. La semaglutida oral es la excepción que confirma la regla. Necesita un potenciador de absorción y, aun así, solo llega a la sangre entre el 0,4 y el 1 % de la dosis [1].',
      ],
    },
    {
      titulo: 'La molécula: casi GLP-1, más un ácido graso',
      parrafos: [
        'La liraglutida es un péptido de 31 aminoácidos con un ácido graso de 16 carbonos. Su peso molecular es de 3751 gramos por mol [2]. Comparte el 97 % de su secuencia con el GLP-1 humano y activa el mismo receptor [3].',
        'Tiene dos cambios frente a la hormona. El primero está en la posición 34: la lisina se cambió por arginina [3]. El segundo está en la lisina 26. Allí se unió un ácido palmítico de 16 carbonos, a través de un espaciador de ácido glutámico [4].',
        '¿Para qué cambiar la lisina 34? La semaglutida lleva esa misma sustitución. En ella, el cambio dirige la unión del ácido graso a la lisina correcta [1]. En la secuencia de la liraglutida queda entonces una sola lisina, la 26, que es donde va el ácido graso.',
        'Fíjate en lo que no cambió. El extremo inicial conserva la histidina 7 y la alanina 8, el mismo punto que corta la DPP-4. La semaglutida, en cambio, sustituye el aminoácido 8 para resistir a la enzima [1]. La protección de la liraglutida viene de otro lado, y eso lo explica la siguiente sección.',
      ],
    },
    {
      titulo: 'Por qué dura un día: albúmina, depósito y DPP-4',
      parrafos: [
        'El ácido graso cambia el destino de la molécula. Hace que la liraglutida se una a la albúmina del plasma, sin enlaces permanentes. Esa unión reduce su eliminación por el riñón y alarga su vida media [2].',
        'Más del 98 % de la liraglutida del plasma va unida a la albúmina [1]. Solo la pequeña fracción libre actúa sobre el receptor. La albúmina funciona como un depósito circulante que la libera poco a poco [1].',
        'El ácido graso protege además el extremo inicial frente a la DPP-4. Por eso la liraglutida se corta mucho más despacio que el GLP-1. Su vida media ronda las 13 horas, lo que permite una dosis al día [1].',
        'La absorción también cuenta. Tras la inyección, la liraglutida debe cruzar el tejido subcutáneo antes de llegar a la sangre. Una parte se degrada en el sitio de inyección y en su paso por la linfa. Por eso llega intacta cerca del 55 % de la dosis [1]. La concentración máxima aparece entre 7 y 14 horas después [1].',
        'Ahora la primera pregunta de la internista. La semaglutida lleva un ácido graso de 18 carbonos con otro espaciador, además del cambio en el aminoácido 8. Se une con más afinidad a la albúmina y su vida media es de unas 168 horas [1]. La cadena de 16 carbonos de la liraglutida estabiliza lo suficiente para una dosis diaria, no para una semanal [1].',
      ],
    },
    {
      titulo: 'Los números de la farmacocinética',
      parrafos: [
        'Estos son los datos que te pueden preguntar. La biodisponibilidad absoluta es de cerca del 55 %. La concentración máxima llega hacia las 12 horas. La vida media es de unas 13 horas, con un rango de 11 a 15 [2].',
        'La concentración máxima sube en proporción a la dosis, en el rango de 0,6 a 1,8 mg [1]. En estado estable, la exposición es apenas 1,4 a 1,5 veces la de la primera dosis [1]. Es una acumulación modesta, propia de una vida media de horas y no de días.',
        'El volumen de distribución es pequeño: de 11 a 17 litros tras la inyección subcutánea [1]. Es lo esperable en una molécula unida a la albúmina. Llega con facilidad a órganos muy irrigados, como el hígado y el riñón, y poco a tejidos protegidos [1].',
        'El estado estable se alcanza en dos a tres días. Comparada con los agonistas semanales, la liraglutida se acumula y se elimina rápido, y por eso necesita una dosis diaria [1].',
        'El peso cambia la exposición. Un modelo poblacional tomó como referencia a una persona de 100 kilos. A 60 kilos, el área bajo la curva fue 41 % mayor. A 234 kilos, fue 44 % menor [1]. Es un dato para entender la variabilidad entre pacientes, no para recomendar dosis.',
      ],
    },
    {
      titulo: 'Del receptor al efecto, y cómo se elimina',
      parrafos: [
        'Al unirse al receptor de GLP-1, la liraglutida activa la vía del AMP cíclico y la proteína cinasa A. Así aumenta la insulina en la célula beta y frena el glucagón. Esas mismas vías se relacionan con el apetito, el vaciamiento gástrico y los efectos cardiovasculares [6].',
        '¿Llega al cerebro? Los péptidos de este grupo cruzan poco la barrera hematoencefálica. En animales, solo una fracción pequeña de liraglutida llega al líquido cefalorraquídeo [1]. Pero el área postrema y el núcleo del tracto solitario tienen una barrera débil. Desde ahí actúan sobre el apetito sin cruzarla del todo [1].',
        'La eliminación no depende de un solo órgano. La liraglutida se degrada poco a poco por cortes en su cadena, con enzimas como la DPP-4 y la endopeptidasa neutra. En estudios con molécula marcada no se encontró liraglutida intacta en la orina ni en las heces [1].',
        'Las interacciones por enzimas del hígado son mínimas: los estudios de laboratorio mostraron poca inhibición o inducción del citocromo P450 [2]. El mecanismo que sí importa es el vaciamiento gástrico lento, que puede cambiar la absorción de medicamentos orales [2].',
        'Con 1,8 mg de liraglutida, los cambios en los anticonceptivos orales tuvieron poca importancia clínica. Aun así, la revisión recomienda vigilar los medicamentos orales, sobre todo al iniciar o subir la dosis [2]. La interacción con más peso práctico es otra: con insulina o sulfonilureas aumenta el riesgo de hipoglucemia [7].',
        'Vuelve a Andrés. Ya puede responder las dos preguntas. La liraglutida dura casi un día porque su ácido graso la une a la albúmina y la protege de la DPP-4. La semaglutida dura una semana porque su diseño refuerza esas dos defensas [1]. Ninguna de las dos respuestas habla de cuál funciona mejor: eso es otra conversación, con otra evidencia.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 1, titulo: 'Vida media de cuatro agonistas del receptor de GLP-1',
      alt: 'Barras horizontales de vida media: exenatida 2,4 horas, liraglutida 13 horas, dulaglutida 112,8 horas y semaglutida 168 horas.',
      eje: 'Horas',
      barras: [
        { etiqueta: 'Exenatida de liberación inmediata', valor: 2.4, rotulo: '2,4 h', tono: 'normal' },
        { etiqueta: 'Liraglutida', valor: 13, rotulo: '11 a 15 h', tono: 'bien' },
        { etiqueta: 'Dulaglutida', valor: 112.8, rotulo: '112,8 h', tono: 'normal' },
        { etiqueta: 'Semaglutida', valor: 168, rotulo: '168 h', tono: 'normal' },
      ],
      nota: 'La vida media resume tres decisiones de diseño: la resistencia a la DPP-4, la unión a la albúmina o a un anticuerpo y la forma de absorción.',
      fuente: 'Aboelela y otros, 2026, tabla 1 [1].',
    },
    {
      tipo: 'esquema', despuesDe: 3, titulo: 'Cuatro razones por las que la liraglutida dura horas',
      alt: 'Esquema de cuatro piezas: arginina en la posición 34, ácido palmítico unido a la albúmina, menos corte por la DPP-4 y absorción lenta desde el tejido subcutáneo.',
      nodos: [
        { icono: 'Shuffle', titulo: 'Arginina 34', efecto: 'Un solo sitio para el ácido graso', texto: 'En la semaglutida, esa sustitución dirige el ácido graso a la lisina correcta [1].', tono: 'normal' },
        { icono: 'Droplets', titulo: 'Ácido palmítico', efecto: 'Unión a la albúmina', texto: 'Reduce la eliminación por el riñón y alarga la vida media [2].', tono: 'bien' },
        { icono: 'ShieldCheck', titulo: 'Extremo protegido', efecto: 'Menos corte por la DPP-4', texto: 'El ácido graso dificulta el acceso de la enzima [1].', tono: 'bien' },
        { icono: 'Clock', titulo: 'Depósito subcutáneo', efecto: 'Absorción lenta', texto: 'La concentración máxima llega entre 7 y 14 horas después [1].', tono: 'normal' },
      ],
      resultado: 'Una vida media cercana a 13 horas: suficiente para una inyección al día, no para una semanal [1].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'La farmacocinética de la liraglutida en cifras',
      alt: 'Tabla de seis parámetros farmacocinéticos de la liraglutida subcutánea, con su valor y lo que significa.',
      columnas: ['Parámetro', 'Valor', 'Qué significa'],
      filas: [
        ['Biodisponibilidad', 'Cerca del 55 % [2]', 'Una parte se degrada en el sitio de inyección y en la linfa [1]'],
        ['Tiempo a la concentración máxima', '7 a 14 horas [1]', 'Absorción lenta desde el tejido subcutáneo'],
        ['Unión a proteínas del plasma', 'Más del 98 % [1]', 'La albúmina actúa como depósito circulante'],
        ['Volumen de distribución', '11 a 17 litros [1]', 'Queda sobre todo en la sangre y en órganos muy irrigados'],
        ['Vida media', 'Cerca de 13 horas [2]', 'Permite una inyección al día'],
        ['Estado estable', '2 a 3 días [1]', 'Se acumula y se elimina más rápido que los agonistas semanales'],
      ],
      fuente: 'Min y otros, 2025; Aboelela y otros, 2026.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Vaciamiento gástrico e interacciones',
      texto: 'El freno del estómago puede cambiar la absorción de medicamentos orales. La revisión recomienda vigilar, sobre todo al iniciar o subir la dosis [2].',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué enzima limita la vida del GLP-1 natural a pocos minutos?',
      opciones: [
        { texto: 'La lipasa pancreática del intestino delgado.', correcta: false, retro: 'No. La lipasa digiere grasas en el intestino; no degrada el GLP-1 en la sangre.' },
        { texto: 'La dipeptidil peptidasa 4, o DPP-4.', correcta: true, retro: 'Correcto. Corta sus dos primeros aminoácidos y lo deja inactivo [1].' },
        { texto: 'El citocromo P450 3A4 del hígado.', correcta: false, retro: 'No. Los péptidos se degradan por cortes de enzimas, no por el citocromo P450.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Dónde lleva la liraglutida su ácido graso de 16 carbonos?',
      opciones: [
        { texto: 'En la arginina 34, unido directamente a la cadena del péptido.', correcta: false, retro: 'La arginina 34 es la sustitución; el ácido graso va en otra posición [3].' },
        { texto: 'En la lisina 26, unido por un espaciador de ácido glutámico.', correcta: true, retro: 'Exacto. Es el sitio que se ve en la fórmula de la figura [5].' },
        { texto: 'En la histidina 7, para bloquear el corte de la DPP-4.', correcta: false, retro: 'No. El extremo inicial se conserva igual que en el GLP-1 [1].' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: '¿Por qué la liraglutida se inyecta una vez al día y no una vez por semana?',
      opciones: [
        { texto: 'Porque el riñón la elimina intacta y muy rápido en la orina.', correcta: false, retro: 'No. Unida a la albúmina, casi no se filtra, y no aparece intacta en la orina [1].' },
        { texto: 'Su ácido graso de 16 carbonos la protege menos que el de los semanales.', correcta: true, retro: 'Correcto. La semaglutida, con 18 carbonos y otro espaciador, dura unas 168 horas [1].' },
        { texto: 'Porque casi no se une a la albúmina que circula en el plasma.', correcta: false, retro: 'Al contrario: más del 98 % va unida a la albúmina [1].' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Compara con la monografía', texto: 'Abre la monografía de la liraglutida y compara sus datos de farmacocinética con la tabla de esta clase.', boton: 'Ver liraglutida', ruta: '/vademecum/liraglutida' },
    { titulo: 'Repasa la diabetes tipo 2', texto: 'Antes de estudiar la posología, comprueba lo que sabes de diabetes tipo 2 con el examen avanzado.', boton: 'Ir al examen', ruta: '/examenes/examen-avanzado-de-diabetes' },
  ],
  ejemploResuelto: {
    titulo: 'Andrés responde a la internista',
    enunciado: 'La internista quiere saber por qué la liraglutida se inyecta cada día y la semaglutida cada semana, si ambas imitan al GLP-1.',
    pasos: [
      { titulo: 'Partir de la hormona', accion: 'Explica que el GLP-1 natural dura pocos minutos.', porque: 'La DPP-4 lo corta muy rápido y lo deja inactivo [1].' },
      { titulo: 'Nombrar los cambios', accion: 'Describe la arginina en la posición 34 y el ácido palmítico en la lisina 26.', porque: 'Son las dos modificaciones frente al GLP-1 humano [3,4].' },
      { titulo: 'Explicar la albúmina', accion: 'Cuenta que más del 98 % circula unida a la albúmina, que actúa como depósito.', porque: 'Esa unión reduce la eliminación por el riñón [2].' },
      { titulo: 'Comparar sin promocionar', accion: 'Menciona que la semaglutida lleva un ácido graso de 18 carbonos y se une con más afinidad.', porque: 'Eso explica su vida media de unas 168 horas [1].' },
    ],
    conclusion: 'La internista recibe una explicación química, no publicitaria. Andrés no compara la eficacia de las dos moléculas: solo explica por qué cambia la frecuencia de dosis.',
  },
  practica: {
    titulo: 'La pregunta del farmacéutico clínico',
    objetivo: [4],
    enunciado: 'Un farmacéutico clínico de un hospital le pregunta a Andrés si la liraglutida interfiere con las enzimas del hígado y qué pasa con los medicamentos orales que toma el paciente.',
    preguntas: [
      '¿La liraglutida inhibe o induce el citocromo P450?',
      '¿Qué mecanismo sí puede cambiar la absorción de otros medicamentos?',
      '¿Qué interacción tiene más peso en la práctica diaria?',
    ],
    pistas: [
      'Recuerda qué tipo de molécula es y cómo se elimina.',
      'Piensa en el efecto del GLP-1 sobre el estómago.',
      'Repasa el último párrafo de la sección 5.',
    ],
    solucion: [
      'Muy poco: los estudios de laboratorio mostraron inhibición o inducción mínimas [2].',
      'El vaciamiento gástrico lento, sobre todo al iniciar o subir la dosis [2].',
      'La suma con insulina o sulfonilureas, que aumenta el riesgo de hipoglucemia [7].',
    ],
  },
  caso: {
    titulo: 'La pregunta de la nefróloga',
    objetivo: [3, 4],
    contexto: 'Una nefróloga le dice a Andrés que muchos de sus pacientes tienen la función renal disminuida. Le pregunta si la liraglutida se elimina intacta por la orina, como otros péptidos pequeños.',
    pregunta: '¿Qué respuesta de Andrés es fiel a la farmacocinética?',
    opciones: [
      { texto: 'Sí, el riñón filtra la liraglutida libre y la elimina intacta en pocas horas.', correcta: false, retro: 'No. En los estudios con molécula marcada no apareció intacta en la orina [1].' },
      { texto: 'Se elimina intacta por la bilis, así que el riñón no tiene ningún papel.', correcta: false, retro: 'Tampoco apareció intacta en las heces: se degrada por cortes en su cadena [1].' },
      { texto: 'Casi toda circula unida a la albúmina y se degrada por cortes; no aparece intacta en la orina.', correcta: true, retro: 'Correcto. Lo que se haga con cada paciente renal lo dice la ficha aprobada, y lo decide la médica [1].' },
    ],
  },
  errores: [
    { error: 'Decir que la liraglutida es GLP-1 humano sin cambios.', correccion: 'Comparte el 97 % de la secuencia, con arginina en la posición 34 y un ácido graso en la lisina 26 [3,4].' },
    { error: 'Afirmar que la DPP-4 no actúa sobre la liraglutida.', correccion: 'La corta mucho más despacio que al GLP-1, pero participa en su eliminación [1].' },
    { error: 'Explicar la dosis diaria como falta de potencia.', correccion: 'Depende de la vida media: su cadena de 16 carbonos la alarga menos que la de los agonistas semanales [1].' },
    { error: 'Decir que no tiene ninguna interacción.', correccion: 'El vaciamiento gástrico lento puede cambiar la absorción de medicamentos orales, y con insulina o sulfonilureas sube el riesgo de hipoglucemia [2,7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuánto dura el GLP-1 natural en la sangre?', respuesta: 'Uno o dos minutos, porque lo degrada la DPP-4.' },
    { objetivo: 1, pregunta: '¿Cuáles son las tres estrategias para alargar la vida del GLP-1?', respuesta: 'Cambiar aminoácidos, unir un ácido graso o fusionarlo a una proteína grande.' },
    { objetivo: 2, pregunta: '¿Qué porcentaje de su secuencia comparte la liraglutida con el GLP-1 humano?', respuesta: 'El 97 %.' },
    { objetivo: 2, pregunta: '¿Qué ácido graso lleva la liraglutida y dónde?', respuesta: 'Un ácido palmítico de 16 carbonos en la lisina 26, con un espaciador de ácido glutámico.' },
    { objetivo: 3, pregunta: '¿Qué proporción de liraglutida va unida a la albúmina?', respuesta: 'Más del 98 %.' },
    { objetivo: 3, pregunta: '¿Por qué solo llega intacta cerca del 55 % de la dosis?', respuesta: 'Porque una parte se degrada en el sitio de inyección y en la linfa.' },
    { objetivo: 4, pregunta: '¿En cuántos días alcanza la liraglutida el estado estable?', respuesta: 'En dos a tres días.' },
    { objetivo: 4, pregunta: '¿Se encuentra liraglutida intacta en la orina?', respuesta: 'No. Se degrada por cortes y no aparece intacta en la orina ni en las heces.' },
  ],
  resumen: [
    'El GLP-1 natural dura uno o dos minutos porque la DPP-4 lo corta y lo deja inactivo [1,3].',
    'La liraglutida comparte el 97 % del GLP-1 y lleva arginina en la posición 34 y un ácido palmítico en la lisina 26 [3,4].',
    'Más del 98 % viaja unida a la albúmina, lo que reduce su eliminación renal y su corte por la DPP-4 [1,2].',
    'Su biodisponibilidad es de cerca del 55 %, su vida media de unas 13 horas y su estado estable llega en dos a tres días [1,2].',
    'Casi no actúa sobre el citocromo P450; el vaciamiento gástrico lento y la suma con insulina o sulfonilureas son las interacciones que importan [2,7].',
  ],
  presentaciones: FARMACOLOGIA,
  referencias: [ABOELELA, MIN, ZHENG, WANG, POPOVICIU, TAMAYO, TILINCA],
  keywords: ['farmacología de la liraglutida', 'estructura de la liraglutida', 'farmacocinética de la liraglutida', 'vida media de la liraglutida', 'unión a la albúmina', 'acilación', 'ácido palmítico', 'DPP-4', 'biodisponibilidad', 'interacciones de la liraglutida', 'agonistas del receptor de GLP-1'],
};
