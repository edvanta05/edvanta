/**
 * Clase 12. Fuentes leídas en su texto oficial el 22-dic-2026: Decreto 780 de 2016, versión
 * integrada de Minsalud (artículos 2.5.3.10.1 a 2.5.3.10.28 y 4.1.1); Decreto 2200 de 2005 (los
 * artículos equivalentes, según la nota que trae cada uno en el 780); Concepto jurídico de
 * Minsalud 201611602113111 de 2016; Resolución 1403 de 2007 (artículo 8, parágrafo). De
 * Watrobska-Swietlikowska 2019 y Grandal-Gonzalez 2026, texto completo.
 *
 * Una diferencia entre textos: el artículo 2.5.3.10.11, parágrafo 4, habla de certificado de
 * buenas prácticas de manufactura para quien prepara o reenvasa. La Resolución 1403 (artículo 8,
 * parágrafo) aclara que esa mención se entiende hecha a las buenas prácticas de elaboración.
 * La clase lo cuenta así.
 *
 * El 780 dice que las fórmulas llevan 14 datos «cuando apliquen». El caso del jarabe usa dos
 * presentaciones de amoxicilina en suspensión, 250 y 500 mg por 5 mL: la segunda tiene el
 * doble por mililitro (cálculo nuestro). Personas y lugares inventados.
 */
import { dec780, dec2200, concepto, res1403, watrobska, grandal } from './fuentes.mjs';

export default {
  titulo: 'Servicio farmacéutico en el Decreto 780 de 2016 y Decreto 2200 de 2005',
  estiloCitas: 'vancouver',
  duracion: 22,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Gestión de Calidad Farmacéutica. En las clases anteriores estuvimos en la fábrica. Hoy salimos a la calle y entramos a un hospital y a una droguería. Son dos mundos que se miran poco. Sin embargo, los cobija el mismo decreto, y a veces los une una sola hoja de papel: la fórmula de un niño.' },
  objetivo: 'El objetivo de esta clase es que sepas qué le pide el Decreto 780 a un servicio farmacéutico según su tamaño y lo que hace, y que lo uses para resolver una fórmula incompleta, una mezcla o un contrato con un tercero.',
  gancho: {
    titulo: 'Una fórmula que cruza la calle',
    texto: 'En Pasto, un niño sale del hospital a las cinco de la tarde. Su abuela lleva una fórmula: amoxicilina en suspensión, cinco mililitros cada ocho horas, por siete días. Cruza la calle y se la entrega a Wílder, que dirige una droguería pequeña. Él lee, va al estante y se detiene. Tiene dos frascos de amoxicilina. Uno trae el doble de medicamento por mililitro que el otro. La fórmula no dice cuál. La abuela tiene afán y el último bus sale a las seis. Al otro lado de la calle, Ruth, la química farmacéutica del hospital, está cerrando su turno. ¿Qué puede hacer Wílder, y qué no puede hacer por mucho que quiera ayudar?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional de bata le muestra un pastillero a un paciente sentado frente a ella.',
      pie: 'Entregar y explicar son una sola tarea. El decreto las pone en la misma definición.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/cristales-de-calcio-y-fosfato.webp', ancho: 658, alto: 494,
      alt: 'Cuatro micrografías con cristales: agujas largas y abanicos grises arriba, y racimos azules y naranjas sobre fondo morado abajo.',
      pie: 'Cristales que se formaron al mezclar calcio y fosfato en una nutrición parenteral para recién nacidos, vistos al microscopio. La escala marca diez micras. Aparecieron con sales inorgánicas; con sales orgánicas, la mezcla aguantó concentraciones mayores [3]. Cambiar una sal por otra parece un detalle. Aquí se ve por qué una mezcla no se improvisa. Son pruebas de laboratorio, no bolsas usadas en pacientes.',
      credito: { fuente: 'Watrobska-Swietlikowska D. Sci Rep. 2019;9:10525, figura 5', url: 'https://doi.org/10.1038/s41598-019-46987-y', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/jeringas-rotuladas-en-farmacia-hospitalaria.webp', ancho: 818, alto: 876,
      alt: 'Una mano con guante azul sostiene una jeringa con contenido naranja y una etiqueta donde se leen nombre, concentración, lote y vencimiento; detrás hay dos jeringas iguales.',
      pie: 'Jeringas con un material de baclofeno, preparado para fabricar dosis en un hospital español. La etiqueta, en inglés, dice qué es, su concentración, el lote, el vencimiento y el volumen [4]. ¿Qué no dice? Para quién es. Tiene sentido, porque todavía es material de trabajo. Cuando la preparación ya es para una persona, el decreto pide que el rótulo la identifique y lleve la firma del responsable [1].',
      credito: { fuente: 'Grandal-Gonzalez D, Bendicho-Lavilla C, Diaz-Torres E, et al. Pharm Res. 2026;43(9):3411–25, figura 2', url: 'https://doi.org/10.1007/s11095-026-04164-7', licencia: 'CC BY 4.0', cambios: 'Recorte: panel A.' },
    },
  ],
  activacion: [
    { pregunta: 'Si falta un dato en una fórmula y tú crees saber cuál es, ¿lo completas?', respuesta: 'No. Aunque aciertes, la decisión clínica no es tuya. El decreto pide consultar a quien formuló, y vas a ver el artículo.' },
    { pregunta: '¿Una droguería de barrio necesita un sistema de gestión de la calidad?', respuesta: 'Sí. El decreto se lo pide a todo servicio y establecimiento farmacéutico. Lo que cambia es el tamaño del sistema, no la obligación.' },
  ],
  objetivos: [
    'Ubicar un servicio según sea dependiente o independiente, y según su complejidad.',
    'Decidir quién puede dirigirlo y qué información puede dar.',
    'Revisar una fórmula y actuar cuando le falta un dato.',
    'Reconocer qué cambia cuando se prepara un medicamento o se contrata a un tercero.',
    'Encontrar en el Decreto 780 lo que antes se citaba del 2200.',
  ],
  conceptos: [
    { icono: 'Building2', termino: 'Servicio farmacéutico', definicion: 'Servicio de **atención en salud** responsable de todo lo relacionado con los medicamentos y dispositivos médicos, desde lo técnico hasta lo administrativo [1].' },
    { icono: 'Split', termino: 'Dependiente e independiente', definicion: 'Dependiente es el que está a cargo de una clínica u hospital. Independiente, el que funciona en un establecimiento farmacéutico, como una droguería [1].' },
    { icono: 'Hand', termino: 'Dispensación', definicion: 'Entrega del medicamento a un paciente **junto con la información** sobre su uso adecuado [1].' },
    { icono: 'FlaskConical', termino: 'Buenas prácticas de elaboración', definicion: 'Las que debe cumplir quien prepara, mezcla, ajusta dosis, reempaca o reenvasa medicamentos. Las certifica el INVIMA [2].' },
    { icono: 'Users', termino: 'Comité de Farmacia y Terapéutica', definicion: 'Grupo permanente de la institución de salud que define cómo se formula, se dispensa y se usa cada medicamento [1].' },
  ],
  mapa: {
    centro: 'Servicio farmacéutico en el Decreto 780',
    ramas: [
      { titulo: 'Dónde está', icono: 'MapPin', nodos: ['En una institución', 'En un establecimiento'] },
      { titulo: 'Quién lo dirige', icono: 'UserCheck', nodos: ['Alta y mediana complejidad', 'Baja complejidad', 'Droguería'] },
      { titulo: 'La fórmula', icono: 'FileText', nodos: ['Qué debe traer', 'Consultar si falta', 'Nunca modificar'] },
      { titulo: 'Preparar', icono: 'FlaskConical', nodos: ['Rótulo completo', 'Certificado', 'Química o químico farmacéutico'] },
      { titulo: 'El sistema', icono: 'Settings', nodos: ['Obliga a todos', 'Del tamaño del servicio'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un servicio de salud, no una bodega',
      parrafos: [
        'El Decreto 780 define el servicio farmacéutico con tres palabras que cambian todo: es un servicio de **atención en salud** [1]. No es el sitio donde se guardan los medicamentos. Y lo remata en otro artículo. El servicio farmacéutico es **asistencial** y no puede depender del área que administra el suministro de bienes [1].',
        '¿Por qué le importa tanto al decreto de quién depende? Porque un almacén se mide por lo que entrega y por lo que cuesta. Un servicio de salud se mide por lo que le pasa al paciente. Si la jefa es la oficina de compras, tarde o temprano gana el precio.',
        'El decreto reconoce dos formas. El servicio **dependiente** está a cargo de una institución de salud, como el de Ruth. Además de este capítulo, cumple los estándares de habilitación. El **independiente** se presta en establecimientos farmacéuticos, como la droguería de Wílder [1].',
        'Los dos persiguen lo mismo: promover hábitos sanos, prevenir daños por mal uso, suministrar e informar, y ofrecer atención farmacéutica [1]. Fíjate en que «suministrar» es uno de cuatro. En muchos sitios se lleva el noventa por ciento del día.',
      ],
    },
    {
      titulo: 'Quién dirige y hasta dónde llega',
      parrafos: [
        'La dirección depende de lo que se hace adentro. En una institución de **alta o mediana complejidad**, dirige una química o un químico farmacéutico. En una de **baja**, también puede hacerlo quien sea tecnólogo en regencia de farmacia [1].',
        'En los establecimientos la lista cambia. La droguería, que recibe, almacena y dispensa, admite cinco títulos distintos, incluido el de expendedor. La farmacia-droguería, que además prepara fórmulas magistrales, exige química o químico farmacéutico. La única excepción es para preparados de uso en la piel, no estériles, que puede dirigir un regente [1].',
        'Detrás hay una lógica sencilla: a mayor riesgo del proceso, mayor formación. Y esa lógica también alcanza a las palabras. Cuando la droguería la dirige alguien sin título de química farmacéutica ni de regencia, el decreto **limita la información** que puede dar. Son cinco temas: cómo almacenarlo, cómo reconstituir uno de vía oral, cómo medir la dosis, qué cuidados tener al administrarlo y por qué cumplir el tratamiento [1].',
        'Wílder es expendedor. Puede enseñarle a la abuela a preparar la suspensión y a medir con la jeringa. Si ella pregunta por interacciones con otro medicamento, le corresponde decir «eso se lo resuelve mejor el médico o el hospital» y ayudarle a llamar. No es desinterés. Es conocer el borde.',
      ],
    },
    {
      titulo: 'La fórmula incompleta',
      parrafos: [
        'Ahora sí, el papel. El decreto enumera los datos de una prescripción. Entre ellos, el nombre genérico, **la concentración y la forma farmacéutica**, la vía, la dosis, la frecuencia, la duración y la cantidad total [1]. A la fórmula del niño le falta la concentración.',
        'Alguien podría decir que se entiende. Hagamos la cuenta. Si el frasco tiene 250 miligramos en cinco mililitros, cada toma lleva 250. Si tiene 500, la misma cucharada lleva el doble. Los dos frascos son buenos, los dos dicen amoxicilina y ninguno trae un aviso.',
        'Entonces Wílder abre el artículo de las obligaciones. Dice que ante un posible error **no se dispensa y se consulta** a quien formuló [1]. No le pide que adivine ni que devuelva a la abuela con las manos vacías. Y en el artículo siguiente están las prohibiciones: no puede modificar la fórmula ni cambiar la concentración, la forma, la dosis o la cantidad [1].',
        '¿Es rigidez? Mira a quién protege. Si Wílder escoge y acierta, nadie lo nota. Si escoge y falla, el niño recibe la mitad de lo que necesita o el doble. Una llamada de cuatro minutos cambia una apuesta por una respuesta.',
      ],
    },
    {
      titulo: 'Cuando el servicio prepara',
      parrafos: [
        'Al otro lado de la calle, Ruth hace algo que Wílder no puede hacer: preparar. Mezclas para la vena, nutriciones, dosis ajustadas para un recién nacido. El decreto llama a esto **procesos especiales** [1].',
        'Son especiales porque ahí nace un producto nuevo. Un par de sales que solas están bien pueden formar cristales al juntarse. En un estudio con nutriciones para recién nacidos, la combinación menos favorable dejó cristales de hasta cien micras [3]. El que prepara necesita saberlo antes, no descubrirlo en la bolsa.',
        'Por eso cambian las reglas. A los establecimientos que elaboran, mezclan, ajustan concentraciones, reenvasan o reempacan, el decreto les exige un **certificado de buenas prácticas** que otorga el INVIMA, y que la dirección técnica sea exclusivamente de química farmacéutica [1]. Un detalle de lectura: ese artículo dice «manufactura». La Resolución 1403 aclara que, para estos procesos, se entiende **elaboración** [2]. Lo que preparan no necesita registro sanitario [1]. Es decir, ninguna autoridad lo evaluó antes: la última revisión la hace el propio servicio.',
        'También cambia la distribución. Las instituciones de segundo y tercer nivel **deben** tener distribución en dosis unitaria. Las de primer nivel pueden decidir si la adoptan [1]. En vez de mandar una caja al piso, se manda la dosis de cada paciente, con su nombre.',
      ],
    },
    {
      titulo: 'Contratar no es soltar',
      parrafos: [
        'Muchas instituciones contratan a otra empresa para que les maneje la farmacia. Es legal, y puede funcionar muy bien. Lo que no hace es borrar la responsabilidad.',
        'El decreto dice que quien realiza procesos del servicio por cuenta de otro responde **solidariamente** con quien lo contrató, ante el Estado y ante los usuarios [1]. En palabras de todos los días: si algo sale mal, se le puede reclamar a cualquiera de los dos. El contrato reparte tareas. No reparte culpas.',
        'Y la droguería que atiende afiliados por contrato con el sistema de salud asume algo más. Debe cumplir **íntegramente** el capítulo y el modelo de gestión [1]. Ya no le basta con recibir, almacenar y dispensar.',
        'Hay otro espacio donde esto se conversa: el **Comité de Farmacia y Terapéutica**. Toda institución de salud debe tenerlo, y la dirección del servicio farmacéutico tiene asiento propio, junto a la gerencia, la parte médica y enfermería [1]. Es la mesa donde se puede proponer que ninguna fórmula de salida se imprima sin concentración.',
      ],
    },
    {
      titulo: 'Un mismo sistema para dos tamaños',
      parrafos: [
        'Eso fue lo que pasó. Wílder llamó al hospital. Contestó Ruth, buscó al pediatra y en cuatro minutos tuvieron el dato: 250. La fórmula corregida llegó por el canal del hospital. La abuela alcanzó el bus.',
        'Lo interesante vino después. Ruth buscó y encontró otras tres llamadas parecidas en dos meses. El programa del hospital dejaba imprimir la fórmula con la concentración vacía. Lo llevó al comité y el campo se volvió obligatorio. Del otro lado, Wílder pegó junto a la caja una lista de cinco datos para revisar antes de ir al estante.',
        'Son dos **sistemas de gestión de la calidad** funcionando. El decreto se lo exige a todo servicio, establecimiento o persona autorizada: desarrollarlo, implementarlo, mantenerlo, revisarlo y perfeccionarlo [1]. No dice cuántas páginas. El de Ruth tiene comité, actas e indicadores. El de Wílder tiene una lista y un cuaderno de llamadas. Ambos hicieron lo mismo: encontraron una falla, la arreglaron y dejaron cómo saber si vuelve.',
        'Queda el asunto de los números. Muchos manuales todavía citan el **Decreto 2200 de 2005**. Fue derogado en 2016, pero su contenido pasó al 780 [5]. Al final de cada artículo del 780 está anotado de cuál artículo del 2200 viene. Actualizar un manual es, casi siempre, seguir esas notas una por una. ¿Y el cómo de todo esto, los pasos de la recepción o del almacenamiento? Está en la Resolución 1403. Es nuestra próxima clase.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Quién puede dirigir según lo que se hace',
      alt: 'La alta y mediana complejidad y la preparación exigen química farmacéutica; la baja complejidad admite regencia, y la droguería admite además expendedor y otros títulos.',
      columnas: ['Dónde', 'Qué procesos hace', 'Quién puede dirigir'],
      filas: [
        ['Hospital o clínica de alta o mediana complejidad', 'Generales y especiales', 'Química o químico farmacéutico'],
        ['Institución de baja complejidad', 'Los que correspondan a su nivel', 'También tecnólogo en regencia'],
        ['Farmacia-droguería', 'Recibir, almacenar, dispensar y preparar magistrales', 'Química o químico farmacéutico; regente si solo prepara tópicos no estériles'],
        ['Droguería', 'Recibir, almacenar y dispensar', 'Los anteriores, director de droguería, farmacéutico licenciado o expendedor'],
        ['Depósito que reenvasa', 'Recibir, almacenar y reenvasar', 'Solo química o químico farmacéutico'],
      ],
      fuente: 'Decreto 780 de 2016, artículos 2.5.3.10.9 y 2.5.3.10.11 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: 'Llega una fórmula al mostrador',
      alt: 'Se comprueba quién formuló y si están los datos; si falta uno no se dispensa y se consulta, y al entregar se verifica y se explica.',
      preguntas: [
        { pregunta: '¿La firma alguien autorizado para formular?', respuestas: [
          { cuando: 'No, o no se puede saber', hacer: 'No se dispensa. Explica por qué y orienta a dónde ir.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Lee los datos del medicamento uno por uno.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Están el nombre genérico, la concentración, la forma, la dosis, la frecuencia y la duración?', respuestas: [
          { cuando: 'Falta alguno o algo no cuadra', hacer: 'Llama a quien formuló. Anota hora, con quién hablaste y qué respondió.', tono: 'alto', sigue: true },
          { cuando: 'Todo está y es coherente', hacer: 'Prepara la entrega y compara el frasco con la fórmula.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Quien lo recibe puede repetir cómo se usa?', respuestas: [
          { cuando: 'No', hacer: 'Explica de otra forma. Muestra la medida en la jeringa.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Entrega.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaboración nuestra con los artículos 2.5.3.10.15, .16, .18 y .19 [1]. Pedir que repitan es una práctica que recomendamos.',
    },
    {
      tipo: 'esquema', despuesDe: 5,
      titulo: 'Dos servicios, un mismo decreto',
      alt: 'El hospital y la droguería tienen procesos y dirección distintos, pero ambos deben tener sistema de gestión de la calidad.',
      origen: 'Decreto 780, capítulo del servicio farmacéutico',
      nodos: [
        { icono: 'Building2', titulo: 'El hospital de Ruth', efecto: 'Dependiente', texto: 'Prepara mezclas, distribuye en dosis unitaria, tiene comité y cumple habilitación [1].', tono: 'normal' },
        { icono: 'Pill', titulo: 'La droguería de Wílder', efecto: 'Independiente', texto: 'Recibe, almacena y dispensa. Informa sobre cinco temas [1].', tono: 'normal' },
      ],
      resultado: 'Los dos deben tener un sistema de gestión de la calidad, del tamaño de lo que hacen.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Del 2200 al 780: dónde quedó cada tema',
      alt: 'Los artículos del Decreto 2200 sobre dirección, establecimientos, calidad, prescripción, dispensador y comité tienen un artículo equivalente en el Decreto 780.',
      columnas: ['Tema', 'Antes, en el 2200', 'Hoy, en el 780'],
      filas: [
        ['Quién dirige el servicio', 'Artículo 9', '2.5.3.10.9'],
        ['Establecimientos farmacéuticos', 'Artículo 11', '2.5.3.10.11'],
        ['Sistema de gestión de la calidad', 'Artículo 13', '2.5.3.10.12'],
        ['Contenido de la fórmula', 'Artículo 17', '2.5.3.10.16'],
        ['Obligaciones del dispensador', 'Artículo 19', '2.5.3.10.18'],
        ['Prohibiciones del dispensador', 'Artículo 20', '2.5.3.10.19'],
        ['Comité de Farmacia y Terapéutica', 'Artículo 22', '2.5.3.10.24'],
      ],
      nota: 'No hay que memorizarla. Sirve para actualizar un manual viejo sin perder ningún requisito.',
      fuente: 'Decreto 780 [1] y Decreto 2200 [6].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Consultar no es cambiar',
      texto: 'Puedes detener una entrega, preguntar y sugerir. No puedes corregir la fórmula por tu cuenta, ni siquiera cuando el error es evidente. La corrección la hace quien formuló.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'En una droguería dirigida por un expendedor, un cliente pregunta si su antihipertensivo se puede tomar con un antiinflamatorio. ¿Qué corresponde?',
      opciones: [
        { texto: 'Responderle con lo que dice el inserto, porque es información pública.', correcta: false, retro: 'El inserto es público, pero interpretarlo para una persona es otra cosa. Las interacciones no están entre los cinco temas permitidos en ese caso.' },
        { texto: 'Decirle que esa pregunta la debe resolver el médico y facilitar el contacto.', correcta: true, retro: 'También sirve un servicio con química farmacéutica. Remitir bien es parte del cuidado, y más útil que un «no sé».' },
        { texto: 'Recomendarle un analgésico distinto, para evitar el riesgo.', correcta: false, retro: 'El dispensador no puede recomendar medicamentos [1]. La intención es buena, pero abre un riesgo nuevo.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'La fórmula pide tabletas de 850 miligramos. Solo tienes de 500 y de 1.000. El paciente insiste: «Deme la de mil, es casi lo mismo». ¿Qué haces?',
      opciones: [
        { texto: 'Le entregas la de 1.000 y anotas el cambio en la fórmula.', correcta: false, retro: 'Ahí hay dos prohibiciones: cambiar la concentración y modificar la fórmula. Escribirlo no lo arregla.' },
        { texto: 'Le entregas la de 500, porque con una dosis menor no hay peligro.', correcta: false, retro: 'Menos también puede hacer daño: una enfermedad mal controlada. Y sigue siendo un cambio de concentración.' },
        { texto: 'Llamas a quien formuló o consigues la de 850 en otro sitio.', correcta: true, retro: 'Las dos salidas respetan la fórmula. Si el médico decide otra concentración, él la formula de nuevo.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Una clínica contrata a una empresa para operar su farmacia. Hay un error de dispensación con daño. La clínica dice: «Reclámenle al operador». ¿Tiene razón?',
      opciones: [
        { texto: 'Sí, porque el operador aceptó el riesgo en el contrato.', correcta: false, retro: 'Entre ellos podrán repartirse los costos. Frente al paciente y al Estado, los dos siguen respondiendo.' },
        { texto: 'Sí, siempre que el operador tenga su propia autorización.', correcta: false, retro: 'La autorización es necesaria, pero no libera a quien contrató.' },
        { texto: 'No, porque los dos responden solidariamente ante el paciente.', correcta: true, retro: 'Es lo que dice el decreto [1]. Por eso conviene que el contrato incluya visitas, datos y reuniones, no solo tarifas.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Revisa la amoxicilina antes de dispensarla', texto: 'Mira presentaciones, dosis por peso y qué explicarle a quien cuida a un niño.', boton: 'Abrir la monografía', ruta: '/vademecum/amoxicilina' },
    { titulo: 'Practica en el mostrador', texto: 'Casos de fórmulas, información al paciente e interacciones, con la explicación de cada decisión.', boton: 'Hacer el examen de atención farmacéutica', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La clínica que quiere preparar sus propias mezclas',
    enunciado: 'Una clínica de mediana complejidad en Villavicencio compra sus mezclas para la vena a un proveedor de Bogotá. A veces llegan tarde. La gerencia propone prepararlas en casa: hay un cuarto libre, un regente con experiencia y presupuesto para una cabina. Quiere empezar en un mes. ¿Qué se responde?',
    pasos: [
      { titulo: 'Nombra el proceso', accion: 'Es una preparación estéril: un proceso especial, no un traslado de la bodega [1].', porque: 'El nombre trae sus reglas. Con «mezclar en un cuarto» parece fácil.' },
      { titulo: 'Revisa quién dirige', accion: 'La clínica es de mediana complejidad. El servicio lo dirige química farmacéutica, y la preparación también [1].', porque: 'El regente puede ser clave en el equipo. La dirección de este proceso no le corresponde.' },
      { titulo: 'Pregunta por el certificado', accion: 'Sin el certificado de buenas prácticas de elaboración no se empieza [2].', porque: 'Conseguirlo toma tiempo: área, equipos, protocolos, personal y visita. Un mes no alcanza para eso.' },
      { titulo: 'Mira el riesgo de cada mezcla', accion: 'Hacen la lista de lo que piden los médicos y separan las nutriciones, que son las más complejas.', porque: 'Hay combinaciones que precipitan [3]. Empezar por todo a la vez es buscar el problema.' },
      { titulo: 'Compara con mejorar lo que hay', accion: 'Revisan por qué llegan tarde. Resulta que el pedido sale a las once, y el camión, a las diez.', porque: 'A veces la solución cara tapa un problema barato.' },
    ],
    conclusion: 'La clínica movió el pedido a las ocho de la mañana y los retrasos casi desaparecieron. El proyecto de preparar en casa sigue, con un plan de un año y sin afán. La primera pregunta no fue cuánto cuesta la cabina, sino qué proceso es ese.',
  },
  practica: {
    titulo: 'Actualiza el manual de la droguería', objetivo: [1, 3, 5],
    enunciado: 'Una droguería de Montería firmó contrato con una aseguradora para entregar medicamentos a sus afiliados. Te piden actualizar el manual. En la primera página dice: «De acuerdo con el Decreto 2200 de 2005, artículo 19, el dispensador debe…». Más adelante: «Si la fórmula trae una dosis dudosa, el auxiliar la ajusta según el peso del paciente». Y en la última: «El sistema de calidad no aplica por ser un establecimiento pequeño».',
    preguntas: ['¿Cómo corriges la primera cita?', '¿Qué está mal en la segunda frase y cómo la reescribes?', '¿Qué cambia para esta droguería con el contrato, y qué le contestas a la última frase?'],
    pistas: ['Busca «obligaciones del dispensador» en la tabla de equivalencias.', 'Compara el verbo «ajusta» con la lista de prohibiciones.', 'Recuerda la palabra «íntegramente».'],
    solucion: [
      '**La cita** queda así: «Decreto 780 de 2016, artículo 2.5.3.10.18». El 2200 está derogado y ese era su artículo 19 [5,6].',
      '**La segunda frase describe algo prohibido.** El dispensador no puede cambiar la dosis. Una versión correcta: «Si la dosis genera duda, no se dispensa. Se llama a quien formuló y se registran la hora, el nombre y la respuesta» [1].',
      '**Con el contrato**, la droguería debe cumplir íntegramente el capítulo y el modelo de gestión [1]. Hay que revisar qué procesos nuevos asumió y si tiene con qué hacerlos.',
      '**La última frase se borra.** La obligación de tener un sistema de gestión de la calidad cobija a todo establecimiento [1]. Al ser pequeño, el sistema puede ser sencillo. No puede ser inexistente.',
    ],
  },
  caso: {
    titulo: 'La jefa de compras propone un cambio', objetivo: [1, 4],
    contexto: 'En un hospital de Quibdó, la gerencia reorganiza las áreas para ahorrar. El servicio farmacéutico pasaría a depender de la división de compras y suministros. La jefa de esa división es ordenada y conoce los inventarios mejor que nadie. Te piden, como responsable del servicio, tu opinión por escrito.',
    pregunta: '¿Qué escribes?',
    opciones: [
      { texto: 'Que no se puede: es un servicio asistencial. Y propones coordinar inventarios.', correcta: true, retro: 'El decreto no lo permite en ningún caso, sin importar quién sea la jefa [1]. Llevar una propuesta para el ahorro muestra que entendiste el problema real.' },
      { texto: 'Que estás de acuerdo, si se conserva la dirección de química farmacéutica.', correcta: false, retro: 'Tener la dirección no alcanza. La dependencia de la división de suministros está prohibida por sí misma.' },
      { texto: 'Que se haga una prueba de seis meses y se midan los resultados.', correcta: false, retro: 'Medir es buena costumbre, pero no se prueba algo que la norma prohíbe. El hospital empezaría incumpliendo.' },
      { texto: 'Que la decisión es de la gerencia y el servicio no debe opinar sobre eso.', correcta: false, retro: 'La gerencia te preguntó. Callar una prohibición que conoces deja al hospital expuesto.' },
    ],
  },
  errores: [
    { error: 'Completar una fórmula porque «siempre es la misma».', correccion: 'Consulta. El dato que falta lo pone quien formuló, y la llamada se registra [1].' },
    { error: 'Pensar que el sistema de calidad es solo para hospitales.', correccion: 'Obliga a todo servicio y establecimiento. Lo que cambia es su tamaño [1].' },
    { error: 'Creer que quien contrata la farmacia deja de responder.', correccion: 'Responde solidariamente con el operador. Supervisar el contrato es parte del servicio [1].' },
    { error: 'Citar solo el Decreto 2200 en un documento nuevo.', correccion: 'Cita el 780. Si ayuda, agrega entre corchetes el artículo de origen.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué diferencia a un servicio dependiente de uno independiente?', respuesta: 'El dependiente está a cargo de una institución de salud y cumple habilitación. El independiente funciona en un establecimiento farmacéutico.' },
    { objetivo: 2, pregunta: 'Una clínica es de mediana complejidad. ¿Puede dirigir su servicio un tecnólogo en regencia?', respuesta: 'No. En alta y mediana complejidad dirige una química o un químico farmacéutico.' },
    { objetivo: 3, pregunta: 'Falta la duración del tratamiento en una fórmula. ¿Qué haces?', respuesta: 'No dispensas todavía y consultas a quien formuló. Dejas registro de la respuesta.' },
    { objetivo: 4, pregunta: '¿Qué dos exigencias aparecen cuando un establecimiento prepara o reenvasa?', respuesta: 'El certificado de buenas prácticas de elaboración y la dirección técnica exclusiva de química farmacéutica.' },
    { objetivo: 4, pregunta: '¿Cuándo es obligatoria la dosis unitaria?', respuesta: 'En las instituciones de segundo y tercer nivel. En las de primero es opcional.' },
    { objetivo: 5, pregunta: '¿Cómo sabes de qué artículo del 2200 viene uno del 780?', respuesta: 'Lo dice la nota que está al final de cada artículo del 780.' },
  ],
  resumen: [
    'El servicio farmacéutico es **atención en salud**. No puede depender del área de suministros.',
    'A mayor riesgo del proceso, **mayor formación** de quien dirige y más exigencias.',
    'Ante una fórmula dudosa: **no se dispensa, se consulta y se registra**. Nunca se modifica.',
    'Quien prepara necesita **certificado** y dirección de química farmacéutica. Quien contrata **sigue respondiendo**.',
    'El sistema de calidad obliga a **todos**. El 2200 hoy se lee en el **780**.',
  ],
  referencias: [
    dec780('Artículos 2.5.3.10.2 a 2.5.3.10.19 y 2.5.3.10.24'),
    res1403('Artículo 8, parágrafo'),
    watrobska,
    grandal,
    concepto('Análisis y conclusión'),
    dec2200('Artículos 9, 11, 13, 17, 19, 20 y 22'),
  ],
  keywords: ['servicio farmacéutico Decreto 780', 'Decreto 2200 de 2005 derogado', 'obligaciones del dispensador', 'dirección técnica droguería Colombia', 'contenido de la prescripción médica', 'buenas prácticas de elaboración'],
};
