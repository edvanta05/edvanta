/**
 * El caso de Dagnover y su hermana es ficticio, construido para estudiar. También los de la práctica y el caso corto.
 *
 * Fuentes abiertas el 22-dic-2026 desde PubMed Central, todas leídas completas: Kahaly 2022 (eje tiroideo y TSH),
 *   Zamwar 2023 (hipotiroidismo central), Chiovato 2019, Lightman 2020 y Gjerstad 2018 (eje suprarrenal) y la guía
 *   conjunta ESE/ES de 2024 (corticoides e insuficiencia suprarrenal).
 *
 * Decisiones:
 *   El rango de TSH de 0,4 a 4 mUI/L es el «típico» que da Kahaly 2022; cada laboratorio trae el suyo y en el
 *   embarazo cambia (clase 19).
 *   La dosis de prednisona parecida a lo que fabrica el cuerpo, 4 a 6 mg al día, es la de la guía de 2024.
 *   La comparación entre los dos ejes (tabla) es propia; cada dato lleva su fuente.
 */
import { kahaly22, lightman, gjerstad, zamwar, chiovato, guia24, duntas } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: el eje tiroideo y el eje hipotálamo-hipófisis-suprarrenal',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. Hoy abrimos la unidad de tiroides y glucocorticoides, y la abrimos en una cocina: la de un colegio donde almuerzan doscientos niños. Si entiendes quién pide allí y quién cocina, vas a entender dos ejes del cuerpo.' },
  objetivo: 'El objetivo de esta clase es que puedas seguir una orden desde el cerebro hasta la tiroides y hasta la suprarrenal, leer una TSH sin ponerla al revés y explicar por qué una hormona que se toma en tabletas puede apagar la que fabrica el cuerpo.',
  gancho: {
    titulo: 'Dos papeles en un sobre',
    texto: 'Dagnover administra el comedor de un colegio en el Socorro, Santander. Llega a la farmacia con un sobre y saca dos papeles. El primero es un examen de su hermana: la TSH salió en 14 y la T4 libre, baja. «Mire esa altura», dice. «La tiroides le está trabajando de más». El segundo es una fórmula suya. Lleva tres meses con prednisona de 10 miligramos por una enfermedad de la piel. Ya se siente bien. «Mañana amanezco sin pastillas», anuncia. Las dos frases suenan razonables. Las dos están al revés, y por el mismo motivo.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una química farmacéutica conversa en una mesa con un hombre mayor y toma nota.',
      pie: 'Un examen y una fórmula en la misma mesa. Antes de responder, conviene saber quién le da órdenes a quién.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/hipofisis-en-resonancia-de-perfil.webp', ancho: 750, alto: 624, credito: { fuente: 'Ziad A, Khan Q, Farooq H, et al. Cureus. 2022;14(10):e30218, figura 1', url: 'https://doi.org/10.7759/cureus.30218', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Resonancia de una cabeza vista de perfil. En la base del cerebro, detrás de la nariz, se ve la zona de la hipófisis, con una flecha blanca que señala un punto brillante encima.',
      pie: 'Resonancia de una joven de 16 años. La hipófisis se aloja en ese huequito de la base del cráneo, detrás de la nariz. En ella la parte de atrás no está en su sitio: la flecha señala un nódulo más alto, que los autores interpretan como hipófisis mal ubicada.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/bocio-en-tomografia-de-cuello.webp', ancho: 750, alto: 750, credito: { fuente: 'Zahouani K, El Magroud M, Haloui A, et al. Cureus. 2026;18(3):e104496, figura 2', url: 'https://doi.org/10.7759/cureus.104496', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tomografía de cuello y parte alta del tórax vista de frente. Una masa gris grande ocupa los dos lados del cuello, alrededor de la tráquea, y baja hacia el pecho. Una flecha amarilla la señala.',
      pie: 'Bocio: una tiroides tan grande que baja por detrás del esternón. En este caso la causa fue una tiroiditis de Hashimoto, confirmada en el microscopio. El tamaño no dice cuánto trabaja la glándula. Para eso está la TSH.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/eje-suprarrenal-y-su-ritmo-diario.webp', ancho: 496, alto: 200, credito: { fuente: 'Lightman SL, Birnie MT, Conway-Campbell BL. Endocr Rev. 2020;41(3):bnaa002, figura 1', url: 'https://doi.org/10.1210/endrev/bnaa002', licencia: 'CC BY 4.0', cambios: 'Recorte: panel B.' },
      alt: 'Dos líneas con picos a lo largo de un día: una azul para la ACTH y una roja para el cortisol. Cada pico rojo aparece un poco después de uno azul.',
      pie: 'ACTH en azul y cortisol en rojo, medidos en una persona durante 24 horas. Cada pico de cortisol llega un momento después de un pico de ACTH: primero la orden, después el plato. Los picos no son iguales a lo largo del día.',
    },
  ],
  activacion: [
    {
      pregunta: 'Si en una cocina gritan cada vez más duro «¡faltan platos!», ¿están saliendo muchos platos o pocos?',
      respuesta: 'Pocos. El grito sube porque la comida no llega. Guarda esa idea para cuando veas una TSH alta.',
    },
  ],
  objetivos: [
    'Describir los tres niveles que comparten el eje tiroideo y el suprarrenal.',
    'Interpretar una TSH alta o baja junto con la T4 libre.',
    'Explicar el ritmo del cortisol y para qué sube.',
    'Predecir qué le hace al eje una hormona que llega de afuera.',
  ],
  conceptos: [
    { icono: 'Network', termino: 'Eje', definicion: 'Cadena de tres puestos: hipotálamo, hipófisis y glándula. Cada uno le da la orden al que sigue [1,2].' },
    { icono: 'Repeat', termino: 'Retroalimentación negativa', definicion: 'La hormona final frena a quienes la pidieron. Cuando hay suficiente, la orden baja [1,3].' },
    { icono: 'TestTube', termino: 'TSH', definicion: 'La orden que la hipófisis le manda a la tiroides. Es el primer examen para saber cómo trabaja [1].' },
    { icono: 'Zap', termino: 'ACTH', definicion: 'La orden que la hipófisis le manda a la corteza suprarrenal para que haga cortisol [2].' },
    { icono: 'Sun', termino: 'Cortisol', definicion: 'El glucocorticoide propio del cuerpo. Sube en la mañana y ante el estrés [2,3].' },
  ],
  mapa: {
    centro: 'Dos ejes, una misma lógica',
    ramas: [
      { titulo: 'Arriba', icono: 'Network', nodos: ['Hipotálamo: ve si falta', 'Hipófisis: pasa la orden'] },
      { titulo: 'Tiroides', icono: 'Activity', nodos: ['TSH pide', 'T4 y T3 responden', 'TSH alta: suele faltar hormona'] },
      { titulo: 'Suprarrenal', icono: 'Sun', nodos: ['ACTH pide', 'Cortisol responde', 'Más en la mañana'] },
      { titulo: 'De afuera', icono: 'Pill', nodos: ['Levotiroxina: repone', 'Glucocorticoide en dosis alta: apaga'] },
    ],
  },
  secciones: [
    {
      titulo: 'Quién pide y quién cocina',
      parrafos: [
        'Antes de tocar los papeles, le preguntas a Dagnover cómo funciona su cocina. Se le iluminan los ojos. «Hay una señora que mira las mesas», cuenta. «Si faltan almuerzos, le avisa al muchacho de la ventanilla. Él le grita a la cocina. Y la cocina saca platos».',
        '¿Y cuando ya hay platos en todas las mesas? «Pues la señora deja de avisar, el muchacho deja de gritar y las señoras de la estufa descansan». Acaba de explicarte un eje hormonal.',
        'En el cuerpo, la que mira las mesas es el **hipotálamo**, una zona pequeña en la base del cerebro. El de la ventanilla es la **hipófisis**, que cuelga justo debajo. Y la cocina es una **glándula**: la tiroides en un caso, la corteza suprarrenal en el otro [1,2].',
        'Lo que hace que todo funcione es el último paso. La hormona que salió de la cocina llega por la sangre hasta el cerebro y les dice a los dos primeros: ya hay suficiente [1,3]. Eso se llama **retroalimentación negativa**. No es un castigo. Es la forma de no seguir cocinando cuando las mesas están llenas.',
      ],
    },
    {
      titulo: 'La TSH es un grito',
      parrafos: [
        'Vamos con la tiroides. El hipotálamo manda una señal que se llama TRH. La hipófisis responde con la **TSH**. Y la tiroides, al recibirla, suelta sus hormonas [1].',
        'Son dos. La mayor parte, cerca del ochenta por ciento, es **T4**. Es una especie de reserva. Los tejidos la convierten en **T3**, que es la que de verdad actúa [1]. Por eso basta con dar T4 en tabletas para tratar a la mayoría de las personas: el cuerpo termina la receta.',
        'Ahora el papel de la hermana. Tiene la TSH en 14. En muchos laboratorios lo esperado va de 0,4 a 4 [1]. Dagnover vio un número alto y pensó en una tiroides acelerada. Pero la TSH no sale de la tiroides. Es **el grito** de la hipófisis. Y si el muchacho de la ventanilla grita así de duro, es porque los platos no llegan.',
        'La T4 libre baja lo confirma: falta hormona. La hermana tiene una tiroides lenta, no una rápida.',
        'Hay otra razón para mirar primero la TSH. Es muy sensible. Si la T4 libre cae a la mitad, la TSH puede subir **hasta cien veces** [1]. El grito cambia mucho antes de que la persona se sienta mal.',
        '¿Y al contrario? Cuando la tiroides produce de más, las mesas están repletas y el muchacho se calla. La TSH queda muy baja y la T4 libre, alta.',
        'Falta una trampa, y es poco común. A veces el que falla es el de la ventanilla. Si la hipófisis está enferma no puede gritar, y la TSH sale baja o apenas normal con una T4 muy baja [4]. Por eso, cuando el número no cuadra con la persona, se miran los dos exámenes juntos.',
      ],
    },
    {
      titulo: 'La cocina que madruga',
      parrafos: [
        'El segundo eje tiene la misma cadena con otros nombres. El hipotálamo manda **CRH**. La hipófisis responde con **ACTH**. Y la corteza de las suprarrenales, dos glándulas montadas sobre los riñones, fabrica **cortisol** [2].',
        'La diferencia está en el horario. La T4 dura cerca de una semana en la sangre, así que su nivel casi no salta de una hora a otra [5]. Esta otra cocina, en cambio, madruga. El cortisol sale por oleadas, una tras otra, y las más grandes llegan al final de la noche y al comenzar la mañana [2]. A medianoche casi no hay movimiento. Por eso el cortisol se mide temprano, y por eso muchos corticoides se toman con el desayuno: se parecen más a lo que el cuerpo haría solo [6].',
        'También atiende imprevistos. Una fiebre, una cirugía o un accidente hacen que el cerebro pida más, y la suprarrenal saca más cortisol [2]. Sin él, la presión se cae y el azúcar puede bajar. Una persona que no puede dar esa respuesta está en peligro, aunque un día tranquilo se vea bien [6].',
        'Aquí la retroalimentación tiene dos velocidades. Una frena en minutos. La otra toma horas o días, porque cambia lo que las células fabrican [3]. La segunda es la que nos importa cuando alguien toma un corticoide durante semanas.',
      ],
    },
    {
      titulo: 'Cuando la comida llega de la calle',
      parrafos: [
        'Le haces a Dagnover la pregunta decisiva. «¿Qué pasaría si durante tres meses alguien trajera de la calle más almuerzos de los que el colegio necesita?».',
        'No lo piensa mucho. «La señora no avisaría. El muchacho no gritaría. Y las de la estufa… pues las mando para la casa». Se queda mirando su fórmula. «Ah», dice.',
        'Eso hace la prednisona. El cerebro solo cuenta platos en las mesas; no pregunta de qué cocina salieron. Si sobran, deja de pedir. Bajan la CRH y la ACTH, y la corteza suprarrenal, sin órdenes, **se encoge** [6]. Al suspenderla de un día para otro, el cerebro vuelve a mirar unas mesas vacías. Grita, y la cocina no tiene a nadie.',
        'No le ocurre a todo el que toma un corticoide. La guía conjunta de Europa y Estados Unidos, de 2024, pone la atención en dos cosas juntas: más de **tres o cuatro semanas** de uso y una dosis **por encima de lo que el cuerpo fabrica**. Para la prednisona, eso equivale a unos cuatro a seis miligramos al día [6]. Dagnover lleva tres meses con diez. Está de lleno en ese grupo.',
        'Con la levotiroxina la historia es distinta. La hermana no recibiría comida de sobra. Recibiría la que le falta. Si la dosis es la justa, el muchacho deja de gritar y la TSH regresa a su rango. Por eso esa misma TSH sirve para ajustar el tratamiento [1,7].',
      ],
    },
    {
      titulo: 'El sobre, resuelto',
      parrafos: [
        'Los dos papeles vuelven al sobre, ahora con notas al margen. En el de la hermana escribes: «TSH alta y T4 libre baja: la tiroides produce poco. Llevar a consulta esta semana». No hay que correr, pero tampoco guardarlo en un cajón. El hipotiroidismo sin tratar cansa, y con los años le pasa la cuenta al corazón [7].',
        'En el de él escribes: «No suspender de golpe. Llamar hoy al médico para acordar cómo bajarla». Y le dejas claro algo más. Si en algún momento falta el medicamento y aparecen vómito, mareo fuerte al pararse o confusión, eso no espera cita. Es **urgencias** [6].',
        'De aquí en adelante vamos cuarto por cuarto. En la próxima clase, la levotiroxina y su primera hora del día. Después, los medicamentos que frenan una tiroides acelerada y dos urgencias que se anuncian con síntomas corrientes. Luego, un caso en el que todos culpan a la caja nueva. Y al final, los glucocorticoides: qué hacen, cómo se comparan y cómo se retiran.',
        'Tres semanas más tarde, Dagnover pasó a contar. Su médico le armó un calendario para bajar la prednisona. Su hermana empezó tratamiento. «Le puse un letrero a la ventanilla del comedor», agregó. «Dice: si grita mucho, es que falta comida».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 2, titulo: 'El eje de la tiroides',
      alt: 'Esquema del eje tiroideo: el hipotálamo envía TRH, la hipófisis envía TSH, la tiroides suelta T4 y T3, y esas hormonas frenan a los dos primeros.',
      origen: 'Falta hormona tiroidea en la sangre',
      nodos: [
        { dibujo: 'cerebro', titulo: 'Hipotálamo', efecto: 'Suelta TRH', texto: 'Detecta que falta hormona.', tono: 'normal' },
        { icono: 'Zap', titulo: 'Hipófisis', efecto: 'Suelta TSH', texto: 'Mientras más falta, más sube la TSH.', tono: 'alerta' },
        { icono: 'Activity', titulo: 'Tiroides', efecto: 'Suelta T4 y algo de T3', texto: 'Cerca del 80 % es T4.', tono: 'normal' },
        { dibujo: 'celula', titulo: 'Tejidos', efecto: 'Convierten T4 en T3', texto: 'La T3 es la hormona activa.', tono: 'bien' },
      ],
      resultado: 'T4 y T3 suficientes frenan la TRH y la TSH: la orden se calla.',
      fuente: 'Kahaly y Gottwald-Hostalek, 2022 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 2, titulo: 'Cómo leer una TSH',
      alt: 'Flujo de lectura: primero se mira si la TSH está alta, baja o normal, y después la T4 libre, para saber si la tiroides produce poco, produce de más o falla la hipófisis.',
      preguntas: [
        {
          pregunta: '¿Cómo salió la TSH?',
          respuestas: [
            { cuando: 'Alta', hacer: 'Mira la T4 libre. Si está baja, la tiroides produce poco.', tono: 'alerta' },
            { cuando: 'Muy baja', hacer: 'Mira la T4 libre. Si está alta, sobra hormona.', tono: 'alerta' },
            { cuando: 'Normal o baja, y la persona tiene síntomas', hacer: 'No te quedes con la TSH sola: pasa a la T4 libre.', sigue: true, tono: 'normal' },
          ],
        },
        {
          pregunta: '¿La T4 libre está muy baja?',
          respuestas: [
            { cuando: 'Sí', hacer: 'La orden no está saliendo. El médico estudia la hipófisis.', tono: 'alto' },
            { cuando: 'No', hacer: 'Es probable que la causa del malestar sea otra.', tono: 'normal' },
          ],
        },
      ],
      nota: 'El rango que se usa es el que trae cada laboratorio. En el embarazo cambia.',
      fuente: 'Kahaly y Gottwald-Hostalek, 2022 [1]; hipotiroidismo central: Zamwar y Muneshwar, 2023 [4].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Los dos ejes, lado a lado',
      alt: 'Tabla que compara el eje tiroideo y el suprarrenal: orden del hipotálamo, orden de la hipófisis, hormona final, horario y medicamentos relacionados.',
      columnas: ['Qué se compara', 'Eje tiroideo', 'Eje suprarrenal'],
      filas: [
        ['Hipotálamo', 'TRH', 'CRH'],
        ['Hipófisis', 'TSH', 'ACTH'],
        ['Glándula', 'Tiroides', 'Corteza suprarrenal'],
        ['Hormona final', 'T4 y T3', 'Cortisol'],
        ['Ritmo', 'La T4 dura cerca de una semana en sangre', 'Oleadas, más altas al amanecer'],
        ['Primer examen', 'TSH', 'Cortisol de la mañana'],
        ['Medicamentos', 'Levotiroxina, metimazol, propiltiouracilo', 'Glucocorticoides'],
      ],
      nota: 'La aldosterona sale de la misma glándula, pero obedece sobre todo al riñón y al potasio. Por eso se conserva cuando un corticoide apaga este eje.',
      fuente: 'Kahaly y Gottwald-Hostalek, 2022 [1]; Lightman et al., 2020 [2]; guía ESE/ES, 2024 [6]; Duntas y Jonklaas, 2019 [5].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'idea', titulo: 'TSH alta no es tiroides acelerada',
      texto: 'La TSH es la orden, no la hormona. Si sube, casi siempre es porque la tiroides no está entregando suficiente.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'Tres meses, diez miligramos',
      texto: 'Quien lleva más de tres o cuatro semanas con un corticoide en dosis altas no lo suspende por su cuenta. Primero habla con quien lo formuló.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Un examen dice: TSH menor de 0,01 y T4 libre alta. La persona ha bajado de peso y le tiembla la mano. ¿Qué está pasando?',
      opciones: [
        { texto: 'La tiroides produce poco y la hipófisis ya se cansó', correcta: false, retro: 'Si produjera poco, la T4 libre estaría baja y la hipófisis gritaría más.' },
        { texto: 'Sobra hormona, y por eso la hipófisis dejó de pedir', correcta: true, retro: 'Eso es. Mesas repletas, ventanilla en silencio. Es el patrón del hipertiroidismo.' },
        { texto: 'El laboratorio falló, porque los dos números se contradicen', correcta: false, retro: 'No se contradicen. Cuando una sube, la otra baja: así trabaja el freno.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una mujer toma prednisona de 20 mg desde hace cuatro meses. ¿Cómo esperas encontrar su ACTH y su suprarrenal?',
      opciones: [
        { texto: 'ACTH alta, con una suprarrenal que trabaja el doble', correcta: false, retro: 'Al revés. El cerebro ve glucocorticoide de sobra y deja de pedir.' },
        { texto: 'Las dos normales, porque la tableta no toca el eje', correcta: false, retro: 'La tableta sí toca el eje. El cerebro solo mide cuánto hay.' },
        { texto: 'ACTH baja, con una suprarrenal que se ha encogido', correcta: true, retro: 'Correcto. Sin orden, la corteza se atrofia, y recuperarla toma tiempo.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'La prednisona, completa',
      texto: 'Abre la monografía y busca qué dice sobre suspenderla. Compáralo con lo que le explicaste a Dagnover.',
      boton: 'Abrir la monografía', ruta: '/vademecum/prednisona',
    },
    {
      titulo: 'Un repaso antes de seguir',
      texto: 'Receptores, agonistas y vidas medias vuelven en toda la unidad. Mide cómo los tienes.',
      boton: 'Hacer el examen de farmacología', ruta: '/examenes/examen-de-farmacologia-general',
    },
  ],
  ejemploResuelto: {
    titulo: 'Tres exámenes, tres cocinas',
    enunciado: 'Llegan tres resultados. A: TSH 32 y T4 libre baja. B: TSH indetectable y T4 libre alta. C: TSH 1,1 y T4 libre muy baja, en una persona operada de la hipófisis hace dos años.',
    pasos: [
      { titulo: 'Lee A', accion: 'La TSH está muy alta y falta T4: la tiroides produce poco.', porque: 'El grito sube porque la hormona no llega.' },
      { titulo: 'Lee B', accion: 'La TSH está apagada y sobra T4: hay exceso de hormona.', porque: 'La hormona de sobra frena a la hipófisis.' },
      { titulo: 'Lee C', accion: 'La TSH parece normal, pero la T4 libre está muy baja.', porque: 'Con esa T4, una hipófisis sana estaría gritando. Que no grite es la noticia.' },
      { titulo: 'Une C con la historia', accion: 'Hubo una cirugía de hipófisis: puede ser un hipotiroidismo central.', porque: 'La orden nace en la glándula que operaron.' },
      { titulo: 'Decide qué hacer', accion: 'Los tres van a consulta. En C se avisa que la TSH sola no sirve para seguirlo.', porque: 'Un «normal» en verde puede dejar a alguien sin tratamiento.' },
    ],
    conclusion: 'La TSH contesta casi todo cuando el eje está sano arriba. Si la hipófisis está enferma, manda la T4 libre.',
  },
  practica: {
    titulo: 'La libreta de turnos', objetivo: [1, 3, 4],
    enunciado: 'Una enfermera trabaja de noche. Le midieron cortisol a las 8 de la mañana, recién salida del turno, y salió bajo. Hace cinco semanas terminó un tratamiento con prednisona de 30 mg que duró dos meses. Dice que se siente «como desconectada» y se marea al pararse.',
    preguntas: [
      '¿Qué puesto de la cadena puede estar fallando, y por qué?',
      '¿Qué dato de su vida puede confundir la lectura del cortisol?',
      '¿Qué harías con esta información hoy?',
    ],
    pistas: [
      'Piensa en lo que hace el cerebro cuando recibe corticoide de sobra durante dos meses.',
      'El cortisol sigue el horario de sueño, no el del reloj de la pared.',
    ],
    solucion: [
      'Los de arriba, que dejaron de pedir, y la suprarrenal, que se quedó sin trabajar. Dos meses con 30 mg superan con holgura lo que fabrica el cuerpo.',
      'El turno de noche. Si duerme de día, su pico de cortisol puede estar corrido, y a las 8 de la mañana saldrá bajo aunque el eje funcione [6].',
      'Tiene mareo al pararse y uso reciente de corticoide: habla con su médico hoy. Si vomita, se desmaya o se confunde, va a urgencias y lo cuenta. No se le da un corticoide por cuenta de la farmacia.',
    ],
  },
  caso: {
    titulo: 'Miedo a la pereza', objetivo: [4, 2],
    contexto: 'Un hombre de 58 años con hipotiroidismo empezó levotiroxina hace dos meses. Le repiten la TSH: bajó de 22 a 2,8. Leyó que «las hormonas de afuera apagan la glándula» y quiere dejarla para que su tiroides «no se vuelva perezosa».',
    pregunta: '¿Qué le explicas?',
    opciones: [
      { texto: 'Que tiene razón y conviene descansar un mes de cada tres', correcta: false, retro: 'Su tiroides ya producía poco. En el descanso volvería la falta de hormona, y con ella la TSH alta.' },
      { texto: 'Que la dosis repone lo que falta, y la TSH de 2,8 lo muestra', correcta: true, retro: 'Correcto. Aquí la tableta no sobra: llena un hueco. La TSH en rango dice que la cuenta cuadra.' },
      { texto: 'Que baje a la mitad y así trabajan las dos al mismo tiempo', correcta: false, retro: 'Cambiar la dosis por su cuenta lo deja corto. El ajuste lo decide el médico con la TSH.' },
    ],
  },
  errores: [
    { error: 'Leer una TSH alta como una tiroides que trabaja de más.', correccion: 'La TSH es la orden de la hipófisis. Alta y con T4 libre baja significa que la tiroides produce poco [1].' },
    { error: 'Quedarse tranquilo con una TSH normal en alguien con la hipófisis enferma.', correccion: 'En el hipotiroidismo central la TSH puede salir baja o normal. Se mira la T4 libre [4].' },
    { error: 'Suspender un corticoide «porque ya me siento bien».', correccion: 'Tras más de tres o cuatro semanas con dosis altas, el eje puede estar apagado [6]. Se acuerda cómo bajar.' },
    { error: 'Creer que toda hormona de afuera apaga la glándula de la misma manera.', correccion: 'Reponer lo que falta no es lo mismo que dar de más. La levotiroxina bien ajustada deja la TSH en su rango [1,7].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'Nombra los tres puestos de cualquiera de los dos ejes.', respuesta: 'Hipotálamo, hipófisis y glándula. En uno la glándula es la tiroides; en el otro, la corteza suprarrenal.' },
    { objetivo: 2, pregunta: '¿Qué te dice una TSH de 25 con T4 libre baja?', respuesta: 'Que la tiroides produce poco y la hipófisis pide con fuerza. Es hipotiroidismo.' },
    { objetivo: 3, pregunta: '¿A qué hora del día está más alto el cortisol en quien duerme de noche?', respuesta: 'Al final de la noche y al comenzar la mañana.' },
    { objetivo: 4, pregunta: '¿Por qué se encoge la suprarrenal con meses de prednisona en dosis altas?', respuesta: 'Porque el cerebro ve glucocorticoide de sobra, deja de mandar ACTH y la corteza se queda sin orden.' },
  ],
  resumen: [
    'Los dos ejes tienen tres puestos: hipotálamo, hipófisis y glándula. La hormona final frena a los dos primeros.',
    'La TSH es la orden. Alta con T4 libre baja: la tiroides produce poco.',
    'El cortisol sale en oleadas, sobre todo al amanecer, y sube cuando el cuerpo está bajo estrés.',
    'Un corticoide de sobra, por más de tres o cuatro semanas, puede apagar el eje. No se suspende de golpe.',
  ],
  referencias: [kahaly22, lightman, gjerstad, zamwar, duntas, guia24, chiovato],
  keywords: ['eje tiroideo', 'eje hipotálamo-hipófisis-suprarrenal', 'TSH', 'T4 libre', 'ACTH', 'cortisol', 'retroalimentación negativa', 'hipotiroidismo central'],
};
