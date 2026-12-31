/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): fichas técnicas de Tegretol, Dilantin,
 *     Depakote y Lamictal y fenobarbital en DailyMed; criterios de elegibilidad de
 *     anticonceptivos de los CDC 2024 (Nguyen).
 *   Solo resumen: Brodie 2013, Davis 2011, Chai 2021, Petrucelli 2024,
 *     Löscher 2021, Sevrioukova 2023 y Bazgir 2020 (figuras).
 *
 * Puntos discutibles:
 *   - Anticoagulantes directos con carbamazepina: la ficha dice que se deben
 *     evitar en general; no hay ensayos con desenlaces detrás.
 *   - La salida de la inducción se cuenta en semanas: la ficha del fenobarbital
 *     describe hasta dos con doxiciclina. No hay un plazo único.
 *   - La figura de fracturas vertebrales no se debe a antiepilépticos (es
 *     osteoporosis del embarazo y la lactancia) y el pie lo dice.
 * Todas las personas son ficticias. Cuentas propias: 1.778 a 986 = 45 % menos;
 * 24,8 a 13,8 = 44 % menos.
 */
import {
  BAZGIR, BRODIE, CHAI, DAVIS, FDEPAKOTE, FDILANTIN, FFENOBARBITAL, FLAMICTAL, FTEGRETOL, LOSCHER,
  NGUYEN, PETRUCELLI, SEVRIOUKOVA,
} from './fuentes.mjs';

export default {
  titulo: 'Inducción e inhibición enzimática con antiepilépticos',
  estiloCitas: 'vancouver',
  duracion: 26,

  bienvenida: {
    texto: 'Bienvenido y bienvenida al Curso de Farmacología del Sistema Nervioso Central. Hoy vamos al hígado, que funciona como un taller con turnos. Hay antiepilépticos que contratan más obreros y otros que les amarran las manos. Cuando lo veas así, las interacciones dejan de ser una lista para memorizar.',
  },
  objetivo: 'Vas a poder decir quién acelera y quién frena, prever cuándo aparece el problema y cuándo se va, y hacer la pregunta que evita un sangrado, un trombo o un embarazo no buscado.',
  gancho: {
    titulo: 'La servilleta con sangre',
    texto: 'Don Abelardo, de 71 años, toma warfarina en Tuluá desde hace seis años. Nunca ha faltado a un control. Hoy llega con una servilleta doblada: le sangran las encías desde el domingo. «Y no me han cambiado la pastilla», jura. Tiene razón. Lo que cambió fue otra cosa. Hace un mes le quitaron la carbamazepina, porque ya no la necesitaba. A nadie se le ocurrió mirar la warfarina. Es un caso ficticio. ¿Cómo puede hacer daño un medicamento que ya no se toma?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/cyp3a4-con-tres-moleculas-de-cafeina.webp', ancho: 462, alto: 355,
      credito: { fuente: 'Sevrioukova IF. J Biol Chem. 2023;299(9):105117, figura 3', url: 'https://doi.org/10.1016/j.jbc.2023.105117', licencia: 'CC BY 4.0', cambios: 'Se recortó un panel de la figura.' },
      alt: 'Corte de una proteína con una cavidad donde caben tres moléculas pequeñas, cerca de un anillo rojo.',
      pie: 'Un obrero del taller por dentro: la enzima CYP3A4 con tres moléculas de cafeína en su cavidad. En rojo, el hemo, que es la herramienta con la que corta [1]. Es una cavidad amplia. Por eso le caben tantos medicamentos distintos.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/fracturas-vertebrales-en-mujer-joven.webp', ancho: 650, alto: 345,
      credito: { fuente: 'Bazgir N, Shafiei E, Hashemi N, et al. Case Rep Obstet Gynecol. 2020;2020:8836583, figura 1', url: 'https://doi.org/10.1155/2020/8836583', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Imágenes de la columna de perfil, con varias vértebras aplastadas.',
      pie: 'Vértebras aplastadas en una mujer joven. Aquí la causa fue una osteoporosis del embarazo y la lactancia, no un antiepiléptico [13]. La ponemos para que veas cómo es un hueso que perdió fuerza. Los inductores, tomados por años, también le restan.',
    },
  ],

  activacion: [
    { pregunta: 'En la primera clase del curso, Rubiela tomaba carbamazepina y le dieron claritromicina. ¿Qué le pasó al nivel?', respuesta: 'Subió, porque la claritromicina frena a la enzima que saca la carbamazepina. Fue una inhibición. Hoy vemos también el otro lado.' },
    { pregunta: '¿Qué aparece más rápido, un efecto por frenar enzimas o uno por fabricar más?', respuesta: 'Frenar es casi inmediato. Fabricar enzimas nuevas toma días o semanas. Y desmontarlas, también.' },
  ],

  objetivos: [
    'Explicar la diferencia entre inducir e inhibir una enzima.',
    'Identificar qué antiepilépticos aceleran, cuáles frenan y cuáles casi no se meten.',
    'Prever qué pasa cuando un inductor entra y cuando sale.',
    'Aplicarlo con anticoagulantes, anticonceptivos y antibióticos.',
  ],

  conceptos: [
    { icono: 'Users', termino: 'Inductor', definicion: 'El que hace que el hígado fabrique más enzimas. Otros medicamentos salen más rápido y su nivel baja.' },
    { icono: 'Lock', termino: 'Inhibidor', definicion: 'El que estorba a la enzima. Otros medicamentos se quedan más tiempo y su nivel sube.' },
    { icono: 'RefreshCw', termino: 'Autoinducción', definicion: 'Cuando un medicamento acelera su propia salida. La carbamazepina es el ejemplo de siempre.' },
    { icono: 'Split', termino: 'Epóxido', definicion: 'Lo que resulta cuando el hígado transforma la carbamazepina. También actúa, y en exceso intoxica.' },
  ],

  mapa: {
    centro: 'El taller del hígado',
    ramas: [
      { titulo: 'Aceleran', icono: 'Zap', nodos: ['Carbamazepina', 'Fenitoína', 'Fenobarbital'] },
      { titulo: 'Frena', icono: 'Lock', nodos: ['Valproato'] },
      { titulo: 'Casi no se meten', icono: 'ShieldCheck', nodos: ['Levetiracetam', 'Gabapentina', 'Lacosamida'] },
      { titulo: 'Momentos de riesgo', icono: 'CalendarClock', nodos: ['Cuando entra', 'Cuando sale'] },
    ],
  },

  secciones: [
    {
      titulo: 'Contratar obreros o amarrarles las manos',
      parrafos: [
        'Imagina un taller que desarma medicamentos. Cada enzima es un obrero. Un inductor llega y dice: «hay mucho trabajo, contraten más gente». El taller se llena, y todo lo que pasa por ahí sale más rápido. El efecto de otros medicamentos se acorta.',
        'Un inhibidor hace lo opuesto. No despide a nadie, pero le amarra las manos al obrero o le ocupa la mesa. Los medicamentos hacen fila y el nivel sube.',
        'La diferencia que te salva está en el reloj. Amarrar unas manos toma un momento, y por eso una inhibición se nota en pocos días. Contratar gente toma tiempo. La inducción de la carbamazepina sobre sí misma tarda de tres a cinco semanas en completarse, según su ficha [2].',
        'Y despedir a esa gente también tarda. Eso le pasó a don Abelardo. La carbamazepina se fue, el taller se desocupó poco a poco, y la warfarina empezó a quedarse más tiempo. Con la misma tableta de siempre, la sangre quedó demasiado delgada. Se demoró un mes en notarse, y por eso nadie ató los cabos.',
        'Fíjate en que hay cuatro momentos distintos. Entra un inductor y algo se queda corto en semanas. Sale un inductor y algo sobra en semanas. Entra un inhibidor y algo sobra en días. Sale un inhibidor y algo se queda corto en días. Si te aprendes esos cuatro renglones, puedes razonar casi cualquier pareja sin abrir un libro. Después lo confirmas, claro.',
      ],
    },
    {
      titulo: 'Quién es quién',
      parrafos: [
        'Los que aceleran son tres viejos conocidos: carbamazepina, fenitoína y fenobarbital. Les restan efecto a anticoagulantes, antirretrovirales, corticoides, estatinas, antihipertensivos, inmunosupresores y a otros antiepilépticos [3]. Medio mostrador, en resumidas cuentas.',
        'El que frena es el valproato. Sube la lamotrigina, y el fenobarbital también [4]. Con la carbamazepina hace algo más tramposo: el nivel de carbamazepina se ve igual o un poco bajo, mientras su epóxido sube un 45 % [4]. El laboratorio dice «normal», y la persona ve doble.',
        'Otros medicamentos también frenan ese epóxido. La quetiapina es uno, y muchas personas con epilepsia la toman para dormir o por el ánimo [2]. Si alguien con carbamazepina se marea después de empezar quetiapina, ya sabes qué contar.',
        'Y están los que casi no se meten con nadie: levetiracetam, lacosamida, gabapentina y pregabalina [5]. En una persona con diez medicamentos, eso vale oro. Es una pregunta que puedes llevarle al médico con respeto: «¿Habrá una opción que no choque con el resto?».',
        'No confundas inducir con competir. La aspirina, por ejemplo, no acelera ni contrata a nadie. En niños, a dosis para la fiebre, empujó al valproato fuera de la albúmina y multiplicó por cuatro la parte libre [4]. El nivel total puede verse igual mientras el niño vomita y se duerme. Si toma valproato, la fiebre se trata con otra cosa y la caja de aspirina se queda en la vitrina.',
      ],
    },
    {
      titulo: 'Sangre: ni muy espesa ni muy delgada',
      parrafos: [
        'La warfarina tiene un termómetro propio, el INR, que mide cuánto se demora la sangre en coagular. Si entra un inductor, el INR baja y hay riesgo de trombo. Si el inductor sale, el INR sube y hay riesgo de sangrado. La ficha del fenobarbital lo advierte en los dos sentidos [6].',
        'Con la fenitoína es peor, porque es caprichosa. Se han visto INR que suben y otros que bajan [7]. Ahí no hay regla. Hay que medir más seguido.',
        '¿Y los anticoagulantes nuevos? Rivaroxabán, apixabán, dabigatrán y edoxabán no llevan un control de rutina. Suena cómodo, hasta que entra la carbamazepina. Su nivel baja y nadie se entera. La ficha pide evitar esa combinación [2]. El primer aviso podría ser un derrame.',
        'Por eso, cuando veas un anticoagulante y un inductor en la misma bolsa, detente. No importa que lleven años juntos. Pregunta quién sabe que toma los dos.',
        'Haz la cuenta de médicos. El de la epilepsia formuló uno. El del corazón, el otro. Se ven en días distintos y en edificios distintos. En la bolsa de la farmacia, en cambio, los dos medicamentos están juntos. Eres la única persona que los tiene al frente al mismo tiempo. No es poca cosa. Es la razón por la que este oficio existe.',
      ],
    },
    {
      titulo: 'La píldora que no alcanza',
      parrafos: [
        'Un grupo de mujeres sanas tomó una píldora de dosis baja, dos meses con carbamazepina y dos con placebo. Con carbamazepina, las hormonas cayeron casi a la mitad. Cinco de diez ovularon. Con placebo, una de diez [8]. Fueron solo diez mujeres, pero el mensaje es fuerte.',
        'El cuerpo suele avisar con un manchado entre reglas. En ese estudio lo tuvieron ocho de diez con carbamazepina [8]. Si una mujer toma un inductor y te cuenta que mancha, no le vendas algo para «regular». Pregúntale cómo se cuida.',
        '¿Qué métodos sí alcanzan? Según los criterios de los CDC de Estados Unidos, la T de cobre y la T con levonorgestrel se usan sin restricción con estos antiepilépticos. La inyección trimestral, también. El implante queda en un punto intermedio. La píldora, el parche y el anillo no se recomiendan de entrada [9].',
        'Ojo con la pastilla del día después. Pasa por el mismo taller, y con un inductor puede servir menos [9]. No se la niegues a quien la pide. Explícale eso, y cuéntale que la T de cobre también sirve como anticoncepción de emergencia si se pone en los cinco días siguientes [9]. Remítela ese mismo día.',
        'La lamotrigina va por otro carril. Le baja un 19 % a una de las hormonas de la píldora, bastante menos que un inductor clásico [10]. Es la píldora la que se lleva a la lamotrigina, como viste en la clase anterior. Por eso los mismos criterios desaconsejan la píldora combinada si la lamotrigina se toma sola, y dejan libres la T, el implante y la inyección [9]. En estas parejas, pregunta siempre en las dos direcciones.',
      ],
    },
    {
      titulo: 'Un choque distinto, y lo que se gasta despacio',
      parrafos: [
        'Hay una interacción que no espera semanas. Los carbapenémicos, antibióticos de hospital como el meropenem, tumban el valproato en uno a tres días. En un análisis de 633 personas bajó, en promedio, 44 miligramos por litro [11]. Eso deja a casi cualquiera sin protección. Subir el valproato no lo arregla.',
        'En dos hospitales grandes hubo crisis en casi la mitad de los episodios en que coincidieron [12]. Si trabajas en una clínica y ves los dos en el mismo kardex, llama antes de despachar la primera dosis. Se busca otro antibiótico o se agrega otra protección.',
        'Un consuelo: cuando el antibiótico termina, el valproato vuelve a su nivel en una o dos semanas [11]. Esa también es una fecha para anotar. Si mientras tanto le subieron la dosis o le sumaron otro antiepiléptico, alguien tiene que acordarse de deshacer el arreglo.',
        'Y hay un desgaste callado. Los inductores también tocan las hormonas, el colesterol y la química del hueso. Con los años eso puede costar hueso, deseo sexual y arterias [3]. Nadie llega a quejarse de eso. Se pregunta.',
        'Volvamos a la servilleta. No le vendes un enjuague a don Abelardo. Lo mandas ese día a medirse el INR, con una nota: «suspendió carbamazepina hace un mes». Salió en 6. Le ajustaron la warfarina y lo citaron cada semana. Ahora, cuando le quitan o le ponen algo, pasa primero por tu mostrador. «Por si la pastilla que ya no tomo», dice.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'El mes de don Abelardo',
      alt: 'Cuatro momentos: seis años estable, el día que suspende la carbamazepina, dos semanas después y un mes después.',
      hitos: [
        { cuando: 'Seis años', titulo: 'Todo cuadrado', texto: 'La dosis de warfarina se ajustó con la carbamazepina encima.', tono: 'bien' },
        { cuando: 'Día 0', titulo: 'Sale la carbamazepina', texto: 'La warfarina no se toca. Nadie programa un control.', tono: 'alerta' },
        { cuando: 'Semanas 1 a 3', titulo: 'El taller se vacía', texto: 'Hay menos enzimas. La warfarina se queda más tiempo.', tono: 'alerta' },
        { cuando: 'Semana 4', titulo: 'Sangran las encías', texto: 'El INR está alto con la misma tableta de siempre.', tono: 'alto' },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Anticoncepción con carbamazepina, fenitoína o fenobarbital',
      alt: 'Tabla de métodos anticonceptivos con la categoría de los CDC y su significado.',
      columnas: ['Método', 'Categoría', 'Qué quiere decir'],
      filas: [
        ['T de cobre', '1', 'Sin restricción'],
        ['T con levonorgestrel', '1', 'Sin restricción'],
        ['Inyección trimestral', '1', 'Sin restricción por esta interacción'],
        ['Implante', '2', 'El beneficio suele pesar más. La ficha de la carbamazepina avisa que puede fallar [2]'],
        ['Píldora de solo progestina', '3', 'Por lo general no se recomienda'],
        ['Píldora combinada, parche y anillo', '3', 'Por lo general no se recomiendan'],
      ],
      nota: 'Criterios de Estados Unidos, 2024 [9]. La inyección trimestral se conversa aparte si hay riesgo de huesos frágiles.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Ciclos con ovulación tomando la píldora',
      alt: 'Barras: 5 de 10 ciclos con carbamazepina y 1 de 10 con placebo.',
      eje: 'Ciclos con ovulación, de cada 10',
      barras: [
        { etiqueta: 'Con carbamazepina', valor: 5, rotulo: '5 de 10', tono: 'alto' },
        { etiqueta: 'Con placebo', valor: 1, rotulo: '1 de 10', tono: 'bien' },
      ],
      nota: 'Terminaron el estudio diez mujeres sanas. La diferencia rozó, sin alcanzar, el límite estadístico usual.',
      fuente: 'Davis 2011 [8]',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'También se vigila lo que se va',
      texto: 'Cuando entra un inductor, busca lo que puede quedar corto. Cuando sale, busca lo que puede quedar sobrando. El segundo se olvida casi siempre.',
    },
  ],

  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Una persona con carbamazepina empieza valproato y ve doble. El nivel de carbamazepina sale normal. ¿Qué piensas?',
      opciones: [
        { texto: 'Que el nivel normal descarta que sea por los medicamentos.', correcta: false, retro: 'El examen de rutina no mide el epóxido.' },
        { texto: 'Que puede haber subido el epóxido, que el examen no muestra.', correcta: true, retro: 'Eso es. Lo cuentas al médico con la fecha en que entró el valproato.' },
        { texto: 'Que el valproato aceleró la salida de la carbamazepina.', correcta: false, retro: 'El valproato no es un inductor.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Van a iniciar carbamazepina en alguien que toma apixabán. ¿Qué riesgo ves?',
      opciones: [
        { texto: 'Un sangrado, porque el apixabán se acumula.', correcta: false, retro: 'Al revés. El inductor lo saca más rápido.' },
        { texto: 'Un trombo, porque el apixabán queda corto.', correcta: true, retro: 'Y sin un control de rutina que avise. La ficha pide evitar esa combinación.' },
        { texto: 'Ninguno, porque los anticoagulantes nuevos no interactúan.', correcta: false, retro: 'No necesitan control de rutina. Interactuar, sí interactúan.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 3, titulo: 'Practica con un INR alto', texto: 'Un caso para decidir qué preguntar y a quién llamar cuando la warfarina se desajusta.', boton: 'Resolver el caso', ruta: '/casos-clinicos/anticoagulacion-con-warfarina' },
    { titulo: 'Repasa al inhibidor de la unidad 1', texto: 'La ficha de la claritromicina, con sus interacciones por CYP3A4.', boton: 'Ver la ficha', ruta: '/vademecum/claritromicina' },
  ],

  ejemploResuelto: {
    titulo: 'Revisar una bolsa con un inductor',
    enunciado: 'Una señora de 58 años trae su bolsa: fenitoína desde hace años, atorvastatina, levotiroxina y prednisolona, que empezó ayer por una crisis de asma. Dice que «la prednisolona nunca me hace nada». Es un personaje inventado.',
    pasos: [
      { titulo: 'Encontrar al inductor', accion: 'La fenitoína. Todo lo demás se mira con ese lente.', porque: 'Acelera la salida de corticoides, estatinas y muchos más [3].' },
      { titulo: 'Leer la frase de ella', accion: '«Nunca me hace nada» puede ser una interacción, no una manía.', porque: 'Un corticoide que sale rápido dura menos.' },
      { titulo: 'Ordenar por urgencia', accion: 'Primero la prednisolona, porque el asma es hoy. Lo demás espera al control.', porque: 'No todas las interacciones corren igual.' },
      { titulo: 'Avisar', accion: '«Doctor, toma fenitoína. ¿La dosis de prednisolona sigue bien o prefiere verla antes?».', porque: 'Él decide la dosis. Tú pusiste el dato que faltaba.' },
      { titulo: 'Dejar una red', accion: 'Le explicas las señales de un ataque que no cede y le confirmas a dónde ir.', porque: 'Si el corticoide se queda corto, esa red importa.' },
    ],
    conclusion: 'Buscar primero al inductor ordena toda la bolsa. Es más rápido que revisar pareja por pareja.',
  },

  practica: {
    titulo: 'Entra uno, sale otro', objetivo: [1, 3, 4],
    enunciado: 'A una mujer de 30 años le van a cambiar la carbamazepina por levetiracetam. Usa una T de cobre, toma levotiroxina y le ajustaron la dosis hace un año. También toma sertralina. Es ficticio.',
    preguntas: ['¿Qué va a pasar con las enzimas en las próximas semanas?', '¿Qué dos medicamentos pueden quedar altos?', '¿Tiene que cambiar de anticonceptivo?'],
    pistas: ['El inductor se va. El taller se desocupa.', 'La T de cobre no pasa por el hígado.'],
    solucion: [
      '**Enzimas:** se van reduciendo a lo largo de semanas. No es de un día para otro.',
      '**Pueden subir:** la sertralina y la levotiroxina, que estaban ajustadas con el inductor encima [2]. Temblor, sudor o palpitaciones son motivo para llamar.',
      '**Anticonceptivo:** no. La T de cobre no depende de estas enzimas [9].',
    ],
  },

  caso: {
    titulo: 'Meropenem a las seis de la tarde', objetivo: 4,
    contexto: 'Haces el turno en una clínica. A un señor con epilepsia, controlado con valproato, le ordenan meropenem por una infección seria. El médico ya se fue. La enfermera pide la primera dosis. Es un caso ficticio.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Despachas el meropenem y dejas una nota para que mañana suban el valproato.', correcta: false, retro: 'Subir el valproato no compensa esta interacción. Y mañana puede ser tarde.' },
      { texto: 'Llamas ya al médico de turno, explicas la interacción y proponen juntos otra opción para hoy.', correcta: true, retro: 'La infección no espera y la epilepsia tampoco. Otro antibiótico, u otro antiepiléptico que lo cubra, se decide en esa llamada.' },
      { texto: 'No lo despachas y esperas a que el especialista llegue por la mañana.', correcta: false, retro: 'Una infección seria sin antibiótico toda la noche también hace daño.' },
      { texto: 'Lo despachas y pides un nivel de valproato en una semana.', correcta: false, retro: 'El nivel cae en uno a tres días. En una semana ya convulsionó.' },
    ],
  },

  errores: [
    { error: 'Pensar que una interacción se ve el primer día o no existe.', correccion: 'Una inducción puede tardar semanas en llegar y semanas en irse. Programa el control para entonces.' },
    { error: 'Duplicar la píldora por cuenta propia cuando hay carbamazepina.', correccion: 'No es una solución de mostrador. Hay métodos que no pasan por el hígado, como la T de cobre.' },
    { error: 'Celebrar que se suspendió un inductor y cerrar la carpeta.', correccion: 'Es cuando más se revisa. Todo lo que se ajustó con él encima puede sobrar.' },
    { error: 'Creer que el anticoagulante nuevo, como no pide control, no interactúa.', correccion: 'Con carbamazepina baja sin avisar. La ficha pide evitar esa pareja [2].' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Qué le hace un inductor al nivel de otro medicamento?', respuesta: 'Lo baja, porque hay más enzimas y sale más rápido. Tarda días o semanas.' },
    { objetivo: 2, pregunta: 'Nombra los tres inductores clásicos y el que frena.', respuesta: 'Carbamazepina, fenitoína y fenobarbital aceleran. El valproato frena.' },
    { objetivo: 3, pregunta: 'Suspenden la carbamazepina en alguien con warfarina. ¿Hacia dónde va el INR?', respuesta: 'Hacia arriba, poco a poco. Hay que medirlo más seguido.' },
    { objetivo: 4, pregunta: '¿En cuánto tiempo tumba un carbapenémico al valproato?', respuesta: 'En uno a tres días.' },
  ],

  resumen: [
    'Inducir es contratar obreros: tarda en llegar y tarda en irse. Inhibir es amarrar manos: se nota pronto.',
    'Carbamazepina, fenitoína y fenobarbital aceleran. El valproato frena.',
    '**Cuando un inductor se va, algo puede sobrar.** La warfarina es el ejemplo.',
    'Con un inductor, la píldora puede fallar. La T de cobre y la hormonal siguen siendo opciones [9].',
    'Valproato y carbapenémico juntos: se llama antes de despachar.',
  ],

  referencias: [
    SEVRIOUKOVA, FTEGRETOL, BRODIE, FDEPAKOTE, LOSCHER, FFENOBARBITAL, FDILANTIN, DAVIS, NGUYEN,
    FLAMICTAL, CHAI, PETRUCELLI, BAZGIR,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'inducción enzimática', 'inhibición enzimática', 'interacciones de la carbamazepina',
    'carbamazepina y warfarina', 'carbamazepina y anticonceptivos', 'valproato y meropenem', 'epóxido de carbamazepina', 'anticoagulantes y antiepilépticos',
  ],
};
