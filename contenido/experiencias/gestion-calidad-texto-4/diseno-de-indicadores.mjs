/**
 * Clase 25. Fuentes leídas: ICH Q10 completa; Resolución 1403 de 2007, artículo 18 y
 * Manual, numerales 7.4 y 7.5; Agkavanaki 2026 y Alaghawani 2025 en texto completo;
 * Streich 2025 en lo citado. Mannion 2012: solo el resumen.
 * Agkavanaki y Mannion estudian servicios de salud, no fábricas ni bodegas. Se dice.
 *
 * El operador de Neiva, su ficha y sus cifras son inventados. Cálculos rehechos aparte:
 *   Antes: 1.200 despachos, 780 con registro (65 %), 420 sin registro (35 %), 0
 *   excursiones informadas. Tasa real posible: de 0/1.200 = 0 % a 420/1.200 = 35 %.
 *   Después: 1.250 despachos, 1.200 con registro (96 %), 50 sin registro (4 %), 30
 *   excursiones: 30/1.200 = 2,5 %. Posible: de 30/1.250 = 2,4 % a 80/1.250 = 6,4 %.
 *   Un caso en 400 = 0,25 %; un caso en 20 = 5 %.
 *   Práctica: 276/300 = 92 %; 300 + 45 = 345; 276/345 = 80 %.
 */
import { Q10, R1403, AGKAVANAKI, MANNION, ALAGHAWANI, STREICH, revista } from './fuentes.mjs';

export default {
  titulo: 'Diseño de indicadores de calidad: fórmula, meta, frecuencia y responsable',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. Un indicador es una pregunta que se contesta con un número. Si la pregunta es buena, el número ayuda a decidir. Si es mala, el número tranquiliza a todos mientras algo se daña. Hoy vas a aprender a escribir la ficha completa de un indicador, y a reconocer los que esconden justo lo que deberían mostrar.' },
  objetivo: 'Vas a salir de esta clase con una ficha de indicador que otra persona pueda calcular sin preguntarte nada, con una meta que tenga sentido y con alguien que sepa qué hacer cuando el número se mueva.',
  gancho: {
    titulo: 'Un trimestre perfecto',
    texto: 'Neiva. Un operador logístico reparte medicamentos refrigerados por todo el Huila. En la cartelera hay una frase en verde: «Cero excursiones de temperatura en el trimestre». Rómulo, que dirige la parte técnica, está orgulloso. La gerencia pagó un bono a los conductores por ese resultado. Esa tarde, Lizeth entrega su furgón y deja sobre la mesa el aparato que registra la temperatura. «Este casi nunca lo descargamos», comenta. «Si sale algo raro, perdemos todos el bono». Rómulo mira la cartelera. Hizo mil doscientos despachos. ¿De cuántos conoce de verdad la temperatura?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/medicamentos.webp', ancho: 1920, alto: 815,
      alt: 'Un profesional de bata blanca lee con atención el rótulo de una caja de medicamento junto a un estante iluminado.',
      pie: 'Una caja que viajó a mala temperatura se ve igual que las demás. La diferencia está en el registro.',
    },
    revista('registrador-de-temperatura-en-un-vehiculo', 1,
      'A la izquierda, un registrador de temperatura con pantalla y dos botones, uno verde y uno rojo. A la derecha, el mismo aparato amarrado a una reja dentro de un vehículo.',
      'Un registrador de temperatura. Tiene un botón para empezar y otro para parar. A la derecha, instalado dentro de un vehículo de emergencias en Catar, donde midió cada diez minutos durante un año. En varios vehículos faltaron lecturas en pleno verano. ¿El efecto? Esos vehículos parecieron menos calientes que los demás. El dato ausente mejoró el resultado.'),
    revista('placas-de-sedimentacion-contable-e-incontable', 3,
      'Dos placas de cultivo. La A tiene colonias separadas que se pueden contar. La B está cubierta por una capa continua de bacterias.',
      'Dos placas que recogieron microorganismos del aire. En la A puedes contar las colonias una por una. En la B crecieron tanto que forman una sola capa: no hay cómo contarlas. Si tu indicador es «número de colonias», ¿qué anotas en la B? Hay que decidirlo antes y dejarlo escrito. Las placas vienen de una sala de anatomía de una universidad, no de una planta de medicamentos.'),
  ],
  activacion: [
    { pregunta: '¿Qué pasa en tu trabajo cuando un indicador sale en rojo?', respuesta: 'Si lo primero que pasa es un regaño, la gente aprenderá a evitar el rojo. No siempre arreglando el problema.' },
    { pregunta: '«Porcentaje de pedidos a tiempo». ¿Qué te falta saber para calcularlo?', respuesta: 'Qué es «a tiempo», qué pedidos cuentan, en qué período y de dónde sale el dato. Cuatro personas podrían dar cuatro resultados.' },
  ],
  objetivos: [
    'Convertir un objetivo de calidad en una pregunta medible.',
    'Escribir la fórmula con numerador, denominador y exclusiones claras.',
    'Escoger una meta, una frecuencia y un límite de alerta que se puedan defender.',
    'Separar a quien mide de quien decide, y decir qué hará cada uno.',
    'Reconocer un indicador que empuja a esconder problemas y corregirlo.',
  ],
  conceptos: [
    { icono: 'Percent', termino: 'Numerador y denominador', definicion: 'Lo que se cuenta, y el total sobre el que se cuenta. Sin el segundo, el primero no se puede interpretar.' },
    { icono: 'Filter', termino: 'Exclusión', definicion: 'Los casos que se dejan por fuera de la cuenta, con su motivo escrito [1].' },
    { icono: 'LineChart', termino: 'Línea de base', definicion: 'El valor que tiene el proceso hoy, antes de cambiar algo. De ahí se parte para fijar la meta.' },
    { icono: 'AlertTriangle', termino: 'Límite de alerta', definicion: 'El valor que obliga a revisar, aunque todavía no se haya incumplido la meta.' },
    { icono: 'Database', termino: 'Cobertura del dato', definicion: 'Qué parte de los casos tiene registro. Dice cuánto le puedes creer al indicador.' },
  ],
  mapa: {
    centro: 'La ficha de un indicador',
    ramas: [
      { titulo: 'Pregunta', icono: 'Target', nodos: ['Un objetivo', 'Una decisión posible'] },
      { titulo: 'Fórmula', icono: 'Calculator', nodos: ['Numerador', 'Denominador', 'Exclusiones', 'Fuente del dato'] },
      { titulo: 'Lectura', icono: 'Gauge', nodos: ['Línea de base', 'Meta', 'Límite de alerta', 'Frecuencia'] },
      { titulo: 'Personas', icono: 'Users', nodos: ['Quién mide', 'Quién decide', 'Qué hace'] },
      { titulo: 'Protección', icono: 'ShieldCheck', nodos: ['Cobertura del dato', 'Sin premio por esconder'] },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que el cero no decía',
      parrafos: [
        'Rómulo pidió los registros del trimestre y los contó. De los 1.200 despachos, 780 tenían la temperatura descargada. Los otros **420 no tenían nada**. El cero de la cartelera era cierto a medias: cero excursiones entre lo que se miró.',
        'Haz la cuenta con él. Si los 420 viajaron bien, hubo cero excursiones. Si todos viajaron mal, hubo 420, el 35 %. La verdad estaba en algún punto de ese rango enorme. **El indicador en verde no permitía saberlo.**',
        'No era solo un problema de estadística. La Resolución 1403 dice que, cuando un medicamento requiere condiciones especiales, deben existir registros que demuestren que se cumplieron durante el transporte. Y que quien recibe el producto recibe también esa evidencia [2]. Un despacho sin registro ya era un incumplimiento. Nadie lo contaba.',
        'Lo mismo se ha visto lejos de aquí. En Catar pusieron registradores en vehículos de emergencia durante un año. En algunos se perdieron lecturas de los meses más calientes, y esos vehículos salieron con **menos** temperaturas altas que los demás [3]. No estaban más frescos. Les faltaba el verano.',
      ],
    },
    {
      titulo: 'Empieza por la pregunta',
      parrafos: [
        'Casi todos empezamos por la fórmula. Conviene empezar un paso antes, por el objetivo. ¿Qué queremos lograr? En Neiva: que el medicamento llegue como salió. ¿Qué decisión tomaríamos si no se logra? Cambiar una ruta, una nevera o un horario. **Si ningún resultado cambiaría lo que haces, no necesitas ese indicador.**',
        'ICH Q10 lo dice así, en nuestras palabras: los indicadores miden el avance hacia los objetivos de calidad, y hay que vigilarlos, comunicarlos y **actuar según lo que muestren** [4].',
        'Ayuda pensar en tres clases de indicador. Los de **estructura** miran con qué cuentas: cuántos furgones tienen registrador calibrado. Los de **proceso** miran si se hizo lo que tocaba: cuántos despachos tienen la temperatura descargada. Los de **resultado** miran qué pasó: cuántos llegaron fuera de rango. La clasificación viene de los servicios de salud y funciona bien aquí [1].',
        'Uno solo casi nunca alcanza. El de resultado te dice que algo anda mal. El de proceso te dice dónde buscar.',
        'Si trabajas en un servicio farmacéutico, la 1403 te pide algo más: evaluar por lo menos la eficiencia, la eficacia y la efectividad, y poner los resultados a disposición de los usuarios [2].',
      ],
    },
    {
      titulo: 'La fórmula: tres decisiones que se escriben',
      parrafos: [
        'Una buena fórmula sale de tres decisiones. La primera, **qué cuentas**. ¿Qué es una excursión? ¿Una lectura fuera de rango o media hora seguida? En Neiva escogieron una regla y la escribieron: más de diez minutos por fuera de 2 a 8 grados. Esa regla es para contar. Cada excursión se evalúa igual, dure lo que dure, con los datos del fabricante.',
        'Parece un detalle, y no lo es. En un estudio que recogía microbios del aire, algunas placas quedaron cubiertas por completo. No había colonias que contar. Los autores resolvieron el caso con una regla y la publicaron: en las muestras de las mangas, una placa cubierta valía 200 [5]. Puedes discutir el número. Pero **sabes qué hicieron**.',
        'La segunda decisión es **sobre cuántos**. Treinta excursiones, ¿son muchas? En 300 despachos, sí. En 30.000, otra historia. En Neiva pusieron como total los despachos que sí tienen registro. Es lo honesto, porque de los otros no se sabe nada.',
        'La tercera es **qué se deja por fuera**. A veces hay buenas razones: un viaje de prueba sin producto, por ejemplo. Pero toda exclusión va escrita, con su motivo y su cantidad. Las exclusiones sin escribir son el lugar favorito de las malas noticias.',
        'Aplica una prueba al final. Entrégale la ficha y los mismos registros a dos personas que no se hablen. Si llegan a números distintos, todavía no tienes un indicador [1].',
      ],
    },
    {
      titulo: 'Meta, frecuencia y alerta',
      parrafos: [
        '¿De dónde sale una meta? No de un número redondo. Sale de mirar **dónde estás**, cuánto daño hace el problema y qué puedes cambiar. A lo primero se le llama línea de base. Sin ella, la meta es un deseo.',
        '¿Y no debería ser cero? Como aspiración, sí: nadie quiere una vacuna caliente. Como meta con premio, el cero tiene una trampa. Hay dos maneras de llegar a él. Una es que no ocurran excursiones. La otra es que **nadie las cuente**. La segunda es mucho más barata.',
        'La frecuencia depende de cuántos casos tienes. Con 400 despachos al mes, uno más mueve el resultado un cuarto de punto. Con 20, lo mueve cinco puntos, y verás subidas y bajadas que no significan nada. Si tus casos son pocos, no uses porcentajes: **míralos uno por uno**. Con pocos casos, comparar resultados es poco confiable [1]. Y si el evento es grave, cada uno merece su propia investigación.',
        'Agrega un límite de alerta. Es el valor que te hace levantar la mano antes de incumplir. Y define qué pasa cuando se cruza: quién se entera, en cuánto tiempo, qué se revisa. Un tablero en rojo que no dispara nada es decoración.',
      ],
    },
    {
      titulo: 'Quién mide y quién decide',
      parrafos: [
        'En la ficha van dos nombres, y conviene que sean distintos. **Quien mide** descarga, calcula y publica. **Quien decide** mira el resultado y actúa. En Neiva, una auxiliar de calidad hace la cuenta. Rómulo cambia rutas, saca un furgón de servicio o llama al fabricante.',
        'Separarlos protege a los dos. Quien mide no carga con la presión del resultado. Quien decide no puede decir que nadie le avisó. Una revisión reciente sobre indicadores en salud insiste en este punto: cada uno necesita una persona, con nombre, que lo revise y **tenga el encargo de decidir** [1].',
        'Otra recomendación de esa revisión: pocos. Demasiados indicadores reparten la atención hasta que nadie mira ninguno. Cuenta el caso de un grupo de especialistas en Bélgica que acordó 199 indicadores para una enfermedad y al final escogió 18 para trabajar [1]. Si tu tablero tiene treinta, pregúntate cuáles cambiaron una decisión este año.',
      ],
    },
    {
      titulo: 'Cuando la meta empuja a esconder',
      parrafos: [
        'Volvamos al bono. Nadie en Neiva quería dañar un medicamento. Pero la empresa pagaba por un cero, y descargar el registrador solo podía traer malas noticias. **La meta premiaba no mirar.**',
        'Tiene nombre y está estudiado. Dos investigadores revisaron años de metas en los hospitales públicos de Inglaterra. Las metas lograron cosas buenas, como bajar las listas de espera. También encontraron veinte efectos dañinos, entre ellos **manipular los datos, falsear lo que se informa y presionar al personal** [6]. Su consejo es probar cada medida antes de usarla en serio. Son datos de hospitales, no de bodegas. El mecanismo humano es el mismo.',
        'La revisión que ya citamos agrega la otra cara. Donde un mal número trae castigo, la gente informa menos [1]. El problema sigue. Deja de verse.',
        'Rómulo hizo tres cambios. Quitó el bono por el cero. Puso un segundo indicador al lado del primero: el **porcentaje de despachos con registro**. Y trató el despacho sin registro como un problema en sí mismo, que se investiga. Un indicador vigila la temperatura. El otro vigila que nadie apague la luz.',
        'Al trimestre siguiente la cartelera decía otra cosa. Excursiones: 2,5 %. Despachos con registro: 96 %. El gerente preguntó por qué habían empeorado. Rómulo contestó que no habían empeorado. **Habían empezado a ver.** Con esos datos encontró que casi todas las excursiones venían de dos rutas de mediodía. Las pasó a la madrugada. En la próxima clase llevamos esta forma de mirar a las métricas de un laboratorio.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Ficha completa de un indicador',
      alt: 'La ficha define en trece filas la pregunta, la fórmula, las exclusiones, la meta, la alerta, quién mide, quién decide y qué se hace.',
      columnas: ['Casilla', 'Contenido'],
      filas: [
        ['Nombre', 'Despachos refrigerados con excursión de temperatura'],
        ['Pregunta que contesta', '¿El medicamento llega a la temperatura a la que debe viajar?'],
        ['Tipo', 'De resultado'],
        ['Fórmula', 'Despachos con excursión ÷ despachos con registro completo × 100'],
        ['Numerador', 'Despachos con más de 10 minutos seguidos por fuera de 2 a 8 °C, según el registrador.'],
        ['Denominador', 'Despachos refrigerados del mes con registro completo, desde el cargue hasta la entrega.'],
        ['Exclusiones', 'Viajes de prueba sin producto. Se informa cuántos hubo. Los despachos sin registro **no se excluyen en silencio**: van en el indicador compañero.'],
        ['Fuente del dato', 'Archivo del registrador, descargado al regresar. Registrador con calibración vigente.'],
        ['Frecuencia', 'Se calcula cada mes. Cada excursión se atiende el mismo día.'],
        ['Línea de base y meta', 'Base: 2,5 %. Meta: 1,5 % en seis meses, con el cambio de horario de dos rutas.'],
        ['Límite de alerta', 'Más de 3 % en un mes, o dos excursiones en la misma ruta en una semana. Se revisa en 48 horas.'],
        ['Quién mide y quién decide', '**Mide:** auxiliar de calidad. **Decide:** dirección técnica, que puede cambiar rutas y retirar un vehículo.'],
        ['Indicador compañero', 'Despachos con registro completo ÷ total de despachos refrigerados × 100. Meta: 98 %.'],
      ],
      nota: 'Las cifras son inventadas. Que un despacho cuente o no como excursión no decide si el producto sirve: eso lo evalúa el responsable técnico con la información del fabricante.',
      fuente: 'ejemplo nuestro, hecho para la clase.',
    },
    {
      tipo: 'grafico', despuesDe: 6,
      titulo: 'Antes y después: el número subió porque ahora se mira',
      alt: 'Las excursiones informadas pasaron de 0 a 2,5 %, mientras los despachos sin registro bajaron de 35 a 4 %.',
      eje: 'Porcentaje. Excursiones sobre despachos con registro; faltantes sobre el total de despachos.',
      barras: [
        { etiqueta: 'Excursiones, antes', valor: 0, rotulo: '0 %', tono: 'alerta' },
        { etiqueta: 'Sin registro, antes', valor: 35, rotulo: '35 % (420 de 1.200)', tono: 'alto' },
        { etiqueta: 'Excursiones, después', valor: 2.5, rotulo: '2,5 % (30 de 1.200)', tono: 'normal' },
        { etiqueta: 'Sin registro, después', valor: 4, rotulo: '4 % (50 de 1.250)', tono: 'bien' },
      ],
      nota: 'El 0 % de antes está en alerta porque no se podía creer. Sin la segunda barra, nadie lo habría notado.',
      fuente: 'caso construido para la clase. Las cifras son inventadas.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Cuatro preguntas antes de publicar un indicador',
      alt: 'Un indicador se publica si cambiaría una decisión, si dos personas lo calculan igual, si alguien decide y si no premia esconder.',
      preguntas: [
        { pregunta: '¿Algún resultado cambiaría lo que hacemos?', respuestas: [
          { cuando: 'No', hacer: 'Retíralo. Es un dato, no un indicador.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Revisa la fórmula.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Dos personas llegarían al mismo número?', respuestas: [
          { cuando: 'No', hacer: 'Define mejor qué se cuenta, sobre qué total y qué se excluye.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Revisa quién responde.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Hay una persona que decide y sabe qué hacer si cambia?', respuestas: [
          { cuando: 'No', hacer: 'Nómbrala y escribe la respuesta.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Falta la última.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Se puede cumplir la meta sin mejorar nada?', respuestas: [
          { cuando: 'Sí', hacer: 'Agrega un indicador compañero o cambia la meta.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pruébalo tres meses y luego publícalo.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaboración nuestra, con ideas de las referencias 1 y 6.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta',
      titulo: 'Desconfía del indicador que nunca cambia',
      texto: 'Un cero o un cien por ciento durante meses puede ser un proceso excelente. También puede ser un registro que nadie llena. Antes de celebrar, pregunta por la cobertura.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'El objetivo es «entregar completos los pedidos a los hospitales». ¿Cuál es la mejor pregunta medible?',
      opciones: [
        { texto: '¿Cuántos pedidos despachamos este mes a los hospitales?', correcta: false, retro: 'Mide cuánto trabajo hubo. Podrías despachar muchos y casi todos incompletos.' },
        { texto: '¿Qué parte de los pedidos llegó con todo lo solicitado?', correcta: true, retro: 'Mide justo el objetivo, y un mal resultado te lleva a una decisión: revisar inventario, alistamiento o compras.' },
        { texto: '¿Qué tan contentos están los hospitales con nosotros?', correcta: false, retro: 'Interesa, pero mezcla muchas cosas. Si baja, no sabrás si fue por pedidos incompletos, por precio o por trato.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una farmacia pequeña prepara 15 fórmulas magistrales al mes. ¿Cómo vigilas los errores?',
      opciones: [
        { texto: 'Con un porcentaje mensual y una meta menor del 2 %.', correcta: false, retro: 'Con 15 casos, un solo error ya es casi el 7 %. La meta no se puede cumplir ni interpretar.' },
        { texto: 'Con un porcentaje anual, para reunir suficientes casos.', correcta: false, retro: 'Te enterarías de un problema grave hasta con un año de retraso.' },
        { texto: 'Revisando cada error por separado, apenas ocurra.', correcta: true, retro: 'Con pocos casos, y con daño posible, cada evento se estudia completo. El porcentaje no aporta.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'La ficha dice: «Responsable: comité de calidad». ¿Qué propones?',
      opciones: [
        { texto: 'Dejarlo así, porque un comité ve más cosas que una persona.', correcta: false, retro: 'Puede discutirlo. Pero el comité se reúne una vez al mes, y la alerta puede aparecer un martes.' },
        { texto: 'Nombrar a quien mide y a quien decide, y contarle al comité.', correcta: true, retro: 'Cada quien sabe qué le toca. El comité sigue enterado, y nadie espera a la reunión para actuar.' },
        { texto: 'Poner a la persona que hace el cálculo como única responsable.', correcta: false, retro: 'Si no tiene autoridad para cambiar algo, le entregas la presión sin las herramientas.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Más ejemplos por área', texto: 'Este artículo reúne indicadores de distintas áreas. Escoge uno y pásalo por las cuatro preguntas de esta clase.', boton: 'Ver más indicadores', ruta: '/articulos/indicadores-kpi-calidad' },
    { titulo: 'Practica antes de seguir', texto: 'La próxima clase usa indicadores de laboratorio. Llega con las bases firmes: resuelve el examen de calidad farmacéutica.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La cuenta que Rómulo llevó a la gerencia',
    enunciado: 'Primer trimestre: 1.200 despachos, 780 con registro y cero excursiones informadas. Segundo trimestre, ya sin bono: 1.250 despachos, 1.200 con registro y 30 excursiones. El gerente pregunta si el servicio empeoró. ¿Qué le muestras?',
    pasos: [
      { titulo: 'Calcula el indicador en los dos trimestres', accion: 'Primero: 0 ÷ 780 = 0 %. Segundo: 30 ÷ 1.200 = 2,5 %.', porque: 'Es la comparación que preocupa al gerente. Hay que partir de ella.' },
      { titulo: 'Calcula cuánto se miró', accion: 'Primero: 780 ÷ 1.200 = 65 %. Segundo: 1.200 ÷ 1.250 = 96 %.', porque: 'La cobertura dice cuánto le puedes creer a cada resultado.' },
      { titulo: 'Busca el peor escenario de cada uno', accion: 'Primero: si los 420 sin registro viajaron mal, 420 ÷ 1.200 = 35 %. Segundo: (30 + 50) ÷ 1.250 = 6,4 %.', porque: 'Muestra el tamaño de la duda. En el primer trimestre era enorme.' },
      { titulo: 'Compara los rangos', accion: 'Antes, la tasa podía estar entre 0 y 35 %. Después, entre 2,4 y 6,4 %.', porque: 'No se puede afirmar que empeoró. Tampoco que mejoró. Sí se puede decir que ahora se conoce.' },
      { titulo: 'Convierte el dato en una acción', accion: 'Ordenas las 30 excursiones por ruta y hora. Aparecen dos rutas de mediodía.', porque: 'Es la razón de tener el indicador: encontrar algo que se pueda cambiar.' },
    ],
    conclusion: 'El 2,5 % era una mejor noticia que el 0 %. Se podía creer, tenía causa y tenía arreglo.',
  },
  practica: {
    titulo: 'El 92 % de los domicilios', objetivo: [2, 5],
    enunciado: 'Una droguería informa: «El 92 % de los domicilios llegó a tiempo». La cuenta es 276 de 300. Revisas la base y encuentras otros 45 domicilios que no entraron en el cálculo. Los clientes los cancelaron porque se demoraban. La ficha no menciona ninguna exclusión. La persona encargada explica: «Como no se entregaron, no cuentan».',
    preguntas: [
      '¿Cuál es el resultado si cuentas todos los domicilios pedidos?',
      '¿Qué efecto tiene esa exclusión sobre la conducta de la gente?',
      'Reescribe el numerador, el denominador y las exclusiones.',
    ],
    pistas: [
      'Los domicilios pedidos son los 300 de la cuenta más los 45 que quedaron por fuera.',
      'Piensa qué le conviene a quien está atrasado: ¿llamar para disculparse o dejar que cancelen?',
      'Una exclusión legítima no tiene que ver con el mal servicio. Por ejemplo, una dirección que no existe.',
    ],
    solucion: [
      '**La cuenta.** 300 + 45 = 345 domicilios. 276 ÷ 345 = **80 %**, no 92 %.',
      '**El efecto.** Mientras más se demora un pedido, más probable es que se cancele y desaparezca de la cuenta. El indicador mejora con los peores retrasos.',
      '**La fórmula nueva.** Numerador: domicilios entregados dentro del plazo prometido. Denominador: todos los domicilios confirmados del mes. Exclusión: cancelaciones por un motivo ajeno a la demora, con su cantidad escrita.',
      'Agrega un compañero: el porcentaje de domicilios cancelados por demora. Así el retraso no tiene dónde esconderse.',
    ],
  },
  caso: {
    titulo: 'La gerencia quiere otro bono', objetivo: [4, 5],
    contexto: 'En Neiva, la gerencia acepta los cambios de Rómulo, pero quiere un incentivo para el semestre. Propone pagarlo si las excursiones bajan de 2,5 a 1 %. Los conductores están de acuerdo. Lizeth pregunta en voz baja qué pasa si el registrador se queda sin batería.',
    pregunta: '¿Qué recomiendas?',
    opciones: [
      { texto: 'Aceptarlo, porque la meta de 1 % es razonable y ya nadie habla de cero.', correcta: false, retro: 'Cambió el número y no el mecanismo. Sigue siendo más fácil perder un registro que arreglar una ruta.' },
      { texto: 'Premiar que todo despacho tenga registro y que se avise cada excursión a tiempo.', correcta: true, retro: 'Reconoce lo que los conductores controlan y lo que te conviene saber. Las excursiones se bajan luego, con los datos que ellos traen.' },
      { texto: 'Descontar dinero a quien entregue un despacho sin registro de temperatura.', correcta: false, retro: 'El castigo también empuja a esconder. Un registrador sin batería terminaría en una explicación inventada.' },
      { texto: 'No medir por conductor y dejar un solo resultado para toda la empresa.', correcta: false, retro: 'Quita presión, pero también quita información. Sin saber la ruta y la hora, no hay qué corregir.' },
    ],
  },
  errores: [
    { error: 'Informar un número sin decir sobre cuántos se calculó.', correccion: 'Escribe siempre el denominador: «30 de 1.200», y al lado el porcentaje.' },
    { error: 'Dejar casos por fuera sin contarlo.', correccion: 'Toda exclusión lleva motivo y cantidad. Si son muchas, son otro indicador.' },
    { error: 'Poner la meta en cero y pagar por ella.', correccion: 'Parte de la línea de base, y mide también la cobertura del dato.' },
    { error: 'Usar porcentajes con muy pocos casos.', correccion: 'Revisa cada evento. Con veinte casos, uno solo mueve cinco puntos.' },
    { error: 'Llenar el tablero con todo lo que se puede medir.', correccion: 'Quédate con los que cambian una decisión. Los demás gastan atención.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué pregunta decide si un indicador merece existir?', respuesta: 'Si algún resultado cambiaría lo que haces. Si la respuesta es no, sobra.' },
    { objetivo: 2, pregunta: '¿Qué tres decisiones contiene una fórmula?', respuesta: 'Qué se cuenta, sobre qué total y qué se deja por fuera.' },
    { objetivo: 2, pregunta: '90 cumplidos de 100 contados, con 50 casos sin contar. ¿Entre qué valores está el resultado real?', respuesta: 'Entre 60 % y 93 %. Si los 50 fallaron, 90 de 150. Si los 50 cumplieron, 140 de 150.' },
    { objetivo: 3, pregunta: '¿Qué necesitas antes de fijar una meta?', respuesta: 'La línea de base: el valor que el proceso tiene hoy. Y saber qué vas a cambiar para moverlo.' },
    { objetivo: 4, pregunta: '¿Por qué separar a quien mide de quien decide?', respuesta: 'Quien mide queda libre de la presión del resultado, y quien decide no puede decir que no sabía.' },
    { objetivo: 5, pregunta: '¿Cómo proteges un indicador de quien quiera maquillarlo?', respuesta: 'Le pones un compañero que vigile la cobertura del dato, y no premias un resultado que se logra dejando de mirar.' },
  ],
  resumen: [
    'Un indicador es **una pregunta que cambia una decisión**. Si no la cambia, sobra.',
    'La fórmula dice **qué se cuenta, sobre cuántos y qué se excluye**. Dos personas deben llegar al mismo número.',
    'La meta sale de la **línea de base**. La frecuencia, de cuántos casos tienes.',
    'Un nombre para **medir** y otro para **decidir**, con la respuesta escrita.',
    'Una meta mal puesta **premia esconder**. Acompáñala con la cobertura del dato.',
  ],
  referencias: [
    AGKAVANAKI,
    R1403('Artículo 18; Manual, numerales 7.4 y 7.5'),
    ALAGHAWANI,
    Q10('Numerales 1.7 y 2.3, y glosario'),
    STREICH,
    MANNION,
  ],
  keywords: ['ficha de indicador', 'diseño de indicadores de calidad', 'numerador y denominador', 'meta y límite de alerta', 'excursión de temperatura', 'indicadores que esconden problemas', 'línea de base'],
};
