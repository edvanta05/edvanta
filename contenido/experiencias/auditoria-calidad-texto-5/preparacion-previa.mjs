/**
 * Clase 30. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: Decreto 335 de 2022, arts. 3 a 6; Resolución 1160, Anexo 1 numerales 8.1 a 8.9 y
 * Anexo 3 capítulos 8 y 15; Decreto 677 de 1995, art. 121. Al Azawei 2025 y Seet 2023: texto completo.
 * Geyer 2018: resumen. Ali Adib 2026: resumen, figura y leyenda.
 *
 * Al Azawei advierte que casi toda la evidencia sobre cómo prepararse viene de guías y opiniones de
 * expertos (60 de 74 fuentes no son académicas). La clase lo dice.
 *
 * Son práctica nuestra, no norma: la prueba de los tres minutos, los tres días de recorrido y el
 * calendario hacia atrás. Los números de Funza son inventados y cuadran: 28 días, 5 sin firma, 3 con
 * otra prueba y 2 sin ella; de esos 2, uno sin producción.
 */
import { D335, R1160, D677, ALAZAWEI, GEYER, ALIADIB, SEET, revista } from './fuentes.mjs';

export default {
  titulo: 'Preparación previa: autoinspección integral y alistamiento documental',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Auditoría de Calidad Farmacéutica. Faltan cinco semanas para una visita. Hay una carpeta con huecos, un equipo nervioso y alguien que ofrece una solución rápida. Hoy vas a ver qué se puede hacer en ese tiempo, qué no se debe hacer nunca y cómo llegar al día de la visita sin nada que esconder.' },
  objetivo: 'El objetivo de esta clase es que puedas organizar una autoinspección completa antes de una visita, comprobar que los documentos aparecen y se entienden, y tratar con honestidad los huecos que encuentres.',
  gancho: {
    titulo: 'El lapicero azul',
    texto: 'Graciela es la jefe de garantía de calidad de una planta de tabletas en Funza. En cinco semanas llega la visita para renovar el certificado. Esta tarde revisa la bitácora de limpieza de granulación y se detiene en febrero. Faltan cinco firmas. Se lo muestra a Anselmo, el jefe de producción. Él conoce a su gente y sabe que limpiaron. Saca un lapicero azul del bolsillo y se lo ofrece. «Son cinco firmas», dice. «Lo hacemos ahora y nadie se entera».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/tipo-plantillas.webp', ancho: 845, alto: 815,
      alt: 'Un hombre con bata blanca escribe a mano en un cuaderno.',
      pie: 'Un registro vale por el momento en que se escribe. La misma frase, puesta tres meses después, cuenta otra cosa.',
    },
    revista('recorrido-por-las-areas-de-una-planta', 3,
      'Seis fotos de un grupo con gorro y bata que recorre una planta: una sala con pantalla, el almacén, el sistema de agua, un equipo del laboratorio, una inspección a contraluz y la línea de envase.',
      'Un grupo recorre una planta de inyectables en Catar. Pasa por el almacén, por el sistema de agua y por el laboratorio, y llega hasta donde alguien revisa el producto a contraluz. Son estudiantes de farmacia, no auditores. Pero fíjate en el recorrido: es casi el mismo que harías tú siguiendo un lote [5].',
      'Recorte de seis de los ocho paneles'),
    revista('etiquetas-sometidas-a-frio-alcohol-y-roce', 4,
      'Esquema con un tubo etiquetado en el centro y seis pruebas alrededor: roce con el dedo, nevera, alcohol, baño de agua, incubadora y congelador.',
      'Un laboratorio de Malasia puso a prueba sus etiquetas, unas impresas y otras escritas a mano. Las frotaron, las mojaron con alcohol y las pasaron por agua tibia, nevera, incubadora y congelador. Después miraron si seguían pegadas y si se podían leer. Fabrican piel para injertos, no tabletas. La pregunta te sirve igual: ¿se leerá esto cuando alguien lo busque? [7].'),
  ],
  activacion: [
    {
      pregunta: 'Si de verdad limpiaron, ¿qué tiene de malo firmar hoy?',
      respuesta: 'Que la firma diría algo falso: que alguien la puso en febrero. La limpieza puede haber ocurrido. El registro de ese día, no. Son dos hechos distintos, y se cuentan por separado.',
    },
    {
      pregunta: '¿Qué crees que se revisa primero cuando faltan cinco semanas?',
      respuesta: 'Muchos empiezan por pintar paredes. Conviene empezar por lo que ya sabes que está mal: los compromisos de la última visita y los hallazgos propios que siguen abiertos.',
    },
  ],
  objetivos: [
    'Explicar por qué un registro no se completa después, y qué se hace con el hueco.',
    'Planear una autoinspección que cubra todos los temas y en la que nadie revise lo suyo.',
    'Comprobar que los documentos están vigentes, se leen y aparecen a tiempo.',
    'Distinguir la preparación legítima del maquillaje.',
  ],
  conceptos: [
    { icono: 'ClipboardCheck', termino: 'Autoinspección', definicion: 'Revisión que hace el propio fabricante de cómo cumple las buenas prácticas en toda su operación. Se hace al menos una vez al año [1].' },
    { icono: 'FileCheck', termino: 'Guía diligenciada', definicion: 'La guía de inspección que la empresa responde sobre sí misma y entrega con la solicitud del certificado [2].' },
    { icono: 'Clock', termino: 'Registro al momento', definicion: 'El que se escribe cuando la acción termina, y no después. La guía de inspección colombiana lo pide así [1].' },
    { icono: 'Boxes', termino: 'Alistamiento documental', definicion: 'Asegurarse de que cada documento exista, esté vigente, se lea y aparezca pronto. No es fabricar lo que falta.' },
  ],
  mapa: {
    centro: 'Antes de la visita',
    ramas: [
      { titulo: 'El hueco', icono: 'FileSearch', nodos: ['Se declara', 'Se investiga', 'No se rellena'] },
      { titulo: 'La fecha', icono: 'CalendarClock', nodos: ['Guía entregada', 'Un solo aplazamiento', 'Calendario hacia atrás'] },
      { titulo: 'La autoinspección', icono: 'ClipboardCheck', nodos: ['Todos los temas', 'Ojos de otra área', 'Seguir un lote'] },
      { titulo: 'Los documentos', icono: 'Boxes', nodos: ['Vigentes', 'Legibles', 'Tres minutos'] },
      { titulo: 'La gente', icono: 'Users', nodos: ['Explica su trabajo', 'Sin libretos'] },
    ],
  },
  proceso: {
    titulo: 'Una autoinspección antes de la visita',
    intro: 'El orden es una propuesta nuestra. Lo que no cambia es que cubra todos los temas, que la haga gente capaz de juzgar con objetividad y que termine en un reporte con seguimiento [1].',
    pasos: [
      { titulo: 'Recoge lo que ya sabes', detalle: 'Última acta, hallazgos abiertos, quejas, desviaciones y cambios desde la visita anterior.', icono: 'FileSearch', evidencia: 'Lista de pendientes con dueño' },
      { titulo: 'Arma el equipo cruzado', detalle: 'Quien conoce producción revisa el almacén. Quien conoce el laboratorio revisa el envase.', icono: 'Shuffle', evidencia: 'Asignación firmada, sin nadie en su propia área' },
      { titulo: 'Recorre siguiendo un lote', detalle: 'Desde la materia prima que entró hasta la caja que salió, con la guía en la mano.', icono: 'Route', evidencia: 'Notas con lugar, hora y documento visto' },
      { titulo: 'Clasifica y contiene', detalle: 'Lo que pueda afectar un producto se detiene ese mismo día.', icono: 'AlertTriangle', evidencia: 'Hallazgos con su nivel y la medida tomada' },
      { titulo: 'Reporta y decide', detalle: 'La dirección lee el informe y asigna recursos. Sin eso, el plan es un deseo.', icono: 'Gavel', evidencia: 'Reporte con decisiones y fechas' },
      { titulo: 'Vuelve a mirar', detalle: 'Una semana antes, comprueba en el sitio lo que se dio por resuelto.', icono: 'RefreshCw', evidencia: 'Verificación de cada cierre' },
    ],
  },
  secciones: [
    {
      titulo: 'Lo que no se escribió ese día',
      parrafos: [
        'Graciela no tomó el lapicero. Tampoco lo regañó. Anselmo quería ayudar, y seguramente tenía razón en que la limpieza se hizo.',
        'Le explicó el problema con una pregunta. «Si te firmo febrero hoy, ¿qué día es la firma?». Una bitácora sirve porque alguien la escribió mientras las cosas pasaban. La guía de inspección pide que el registro se complete **cuando se completa la acción** [1]. Una firma puesta en junio con fecha de febrero no llena el hueco. Lo convierte en una mentira.',
        'Y además empeora todo. En el régimen sanitario colombiano, cometer una falta para ocultar otra es un agravante [3]. Con el lapicero, cinco olvidos se vuelven un asunto grave.',
        '¿Qué se hace entonces? **Se deja el espacio vacío y se cuenta la verdad con la fecha de hoy.** Graciela abrió una desviación, que es el registro de algo que se apartó de lo previsto. Escribió que faltaban cinco firmas, desde cuándo y quién lo encontró. Después se hizo la pregunta importante: ¿se limpió o no se limpió?',
      ],
    },
    {
      titulo: 'Decir «estoy listo» tiene efectos',
      parrafos: [
        'Mientras tanto, el calendario corría. Y aquí hay algo que muchas empresas descubren tarde.',
        'Para pedir el certificado, la planta entrega la guía de inspección respondida por ella misma [2]. No es un formulario más. El decreto dice que, al llenarla, el establecimiento **ya se encuentra listo** para recibir la visita [2]. Es decir, Graciela había declarado que estaba lista el día que mandó los papeles.',
        'Desde que la documentación queda completa, el INVIMA tiene hasta noventa días calendario para la visita. La empresa puede pedir que se aplace, pero una sola vez, y al menos siete días hábiles antes [2]. No alcanza para arreglar una planta. Alcanza para una emergencia.',
        'Por eso la preparación de verdad empieza **antes de llenar la guía**. Si respondes «sí, siempre» donde la respuesta es «casi siempre», ya le entregaste al inspector su primera pregunta.',
        'Graciela sacó la copia de la guía. En la pregunta sobre registros de limpieza, meses atrás, habían marcado «cumple».',
      ],
    },
    {
      titulo: 'Tres días con ojos prestados',
      parrafos: [
        'La autoinspección se hace al menos una vez al año. Pero la norma nombra también ocasiones especiales, y una de ellas es que **se anuncie la visita de la autoridad** [1]. Graciela tenía permiso, y casi una invitación, para hacer otra.',
        'La llamamos integral porque no deja temas por fuera. La norma enumera quince: personal, instalaciones, equipos, producción, control de calidad, documentos, quejas, retiros, etiquetas y varios más [1]. El último suele saltarse. Son los resultados de las autoinspecciones anteriores y lo que se hizo con ellos.',
        '¿Cómo se recorre todo eso en tres días? Siguiendo un lote. Escogieron uno del año pasado, de un producto que se vende mucho. El primer día fueron de la materia prima al granel. El segundo, del envase al despacho. El tercero, los asuntos que no caminan con el lote: agua, calibración, entrenamiento y quejas.',
        'Y pusieron una regla. **Nadie revisa su propia casa.** Anselmo no fue a producción. Le tocó el laboratorio. Al volver traía cuatro preguntas que en el laboratorio nadie se había hecho, porque llevaban años viéndolo igual.',
        'En total anotaron diecisiete cosas. Dos podían tocar un producto y se detuvieron esa misma tarde: una manguera sin identificar y una balanza que pesaba con diferencia. Seis necesitaban un cambio de fondo. Nueve se arreglaban en la semana. La dirección leyó el reporte completo, porque la norma le pide evaluar el resultado y lo que se hará con él [1].',
        '¿Funcionan estos ensayos? Una revisión reciente juntó setenta y cuatro documentos sobre cómo se manejan estas visitas. Recomiendan entrenar, auditarse y hacer simulacros. También reconoce que casi todo viene de guías y de opiniones de expertos, no de estudios que lo midan [4]. Es un consejo sensato. No es una garantía.',
      ],
    },
    {
      titulo: 'Que el documento aparezca',
      parrafos: [
        'En Brasil revisaron más de doscientas cincuenta inspecciones hechas por su autoridad a fábricas de otros países. La deficiencia más frecuente no estaba en los equipos. Estaba en los documentos [6].',
        'Alistarlos es responder cuatro preguntas. ¿Existe? ¿Está aprobado y vigente? ¿Se puede leer? ¿Aparece?',
        'La segunda tiene una trampa conocida. El procedimiento nuevo está en el computador y el viejo sigue pegado en la pared de la zona. La guía pide un sistema para que nadie use por error la versión anterior [1]. Camina y **mira las paredes, los cajones y los bolsillos**.',
        'La tercera depende de cosas humildes. La tinta que se borra con alcohol. La letra de quien va de afán. Si alguien corrige un dato, lo de antes debe seguir viéndose, con firma, fecha y el motivo del cambio [1].',
        'Para la cuarta, Graciela inventó un juego. Alguien pedía un documento al azar y los demás tenían tres minutos. Es una práctica suya, no un plazo de la norma. El primer día aparecieron once de veinte. Los otros nueve existían, pero solo una persona sabía dónde estaban, y esa persona estaba de vacaciones. Al final de la segunda semana aparecían diecinueve.',
      ],
    },
    {
      titulo: 'Preparar no es maquillar',
      parrafos: [
        'La última semana trajo la tentación de siempre. Alguien propuso escribir respuestas para que los operarios se las aprendieran. Otro sugirió darle el día libre al auxiliar que hablaba de más.',
        'Graciela dijo que no a las dos cosas. Un operario que recita se queda sin palabras con la segunda pregunta. Y esconder a alguien es la forma más rápida de que lo busquen. En lugar de eso, le pidió a cada uno que le explicara su trabajo **junto a su máquina**, con su procedimiento al lado. Donde alguien se enredó, el procedimiento también estaba enredado. Corrigieron dos.',
        '¿Y lo que no se alcanza a terminar? Se dice. De los seis cambios de fondo, dos seguían abiertos la última semana. Graciela los dejó en el plan, con dueño, fecha y una medida temporal que ya funcionaba. Un pendiente con seguimiento muestra un sistema que trabaja, y el seguimiento también lo pide la norma [1]. Uno escondido muestra otra cosa.',
        '¿Y las cinco firmas? La investigación tomó una semana. En tres de esos días, el registro del lote siguiente mostraba que otra persona había comprobado la limpieza antes de empezar. Había prueba, en otro papel. De los otros dos no había nada. Uno fue un domingo sin producción. En el otro se fabricó un solo lote, del mismo producto que el día anterior, así que no había riesgo de mezclar medicamentos distintos.',
        'Todo eso quedó escrito, incluida la frase más difícil: **«de este día no se puede demostrar la limpieza»**. También quedó la causa. La bitácora colgaba en el pasillo, lejos de donde se lavaba. La mudaron.',
        'El día de la visita, la inspectora abrió la bitácora de granulación. Pasó las hojas y se detuvo en febrero. «Aquí faltan firmas». Graciela puso al lado la desviación, la investigación y la foto del nuevo sitio. Las dos leyeron un rato. «Bien», dijo la inspectora, y pasó a marzo. Anselmo, al fondo, tenía el lapicero azul en el bolsillo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 1,
      titulo: 'Encontraste un registro incompleto de hace meses',
      alt: 'Flujo de decisión: ante un registro incompleto no se rellena. Se abre una desviación con fecha de hoy, se busca otra evidencia y, si no la hay, se evalúa el riesgo para el producto.',
      preguntas: [
        { pregunta: '¿Hay otra evidencia de que la actividad se hizo?', respuestas: [
          { cuando: 'Sí, en otro registro de ese día', hacer: 'Cítala en la desviación, con la fecha de hoy. El espacio original sigue vacío.', tono: 'bien' },
          { cuando: 'No, solo lo que alguien recuerda', hacer: 'Escribe que no se puede demostrar y sigue.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Pudo afectar algún producto?', respuestas: [
          { cuando: 'No', hacer: 'Explica por qué, con hechos. Luego corrige la causa.', tono: 'normal' },
          { cuando: 'Sí, o no lo sabes', hacer: 'Detén lo que siga en tus manos y evalúa los lotes antes de pensar en la visita.', tono: 'alto' },
        ] },
      ],
      fuente: 'Propuesta nuestra, a partir de los requisitos de registro de la Resolución 1160 de 2016 [1].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Cinco semanas, contadas hacia atrás',
      alt: 'Línea de tiempo de cinco semanas antes de la visita: recoger pendientes, autoinspección, correcciones, prueba de documentos y conversación con la gente.',
      hitos: [
        { cuando: 'Semana 5', titulo: 'Lo que ya sabes', texto: 'Acta anterior, hallazgos abiertos y la guía que entregaste.', tono: 'alerta' },
        { cuando: 'Semana 4', titulo: 'Autoinspección', texto: 'Tres días de recorrido y dos para escribir y decidir.', tono: 'normal' },
        { cuando: 'Semanas 3 y 2', titulo: 'Corregir', texto: 'Primero lo que toca al producto. Lo que no alcance queda con plan y fecha.', tono: 'alto' },
        { cuando: 'Semana 2', titulo: 'Documentos', texto: 'Paredes, cajones y la prueba de los tres minutos.', tono: 'normal' },
        { cuando: 'Semana 1', titulo: 'Volver a mirar', texto: 'Comprobar los cierres y conversar con cada área en su puesto.', tono: 'bien' },
      ],
      fuente: 'Calendario de ejemplo, nuestro. La norma no fija estas semanas.',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: '¿Cómo terminaron 255 inspecciones?',
      alt: 'Barras con el resultado de doscientas cincuenta y cinco inspecciones de la autoridad de Brasil: casi sesenta y tres de cada cien satisfactorias, veinticinco con requerimientos y trece insatisfactorias.',
      eje: 'De cada 100 fábricas inspeccionadas',
      barras: [
        { etiqueta: 'Satisfactorias', valor: 62.75, rotulo: '62,75', tono: 'bien' },
        { etiqueta: 'Con requerimientos pendientes', valor: 24.71, rotulo: '24,71', tono: 'alerta' },
        { etiqueta: 'Insatisfactorias', valor: 12.55, rotulo: '12,55', tono: 'alto' },
      ],
      nota: 'Inspecciones de 2015 y 2016 a fábricas de otros países. Documentos e instalaciones fueron las áreas con más deficiencias. No son resultados de Colombia.',
      fuente: 'Geyer y colaboradores, 2018 [6].',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: '¿Preparación o maquillaje?',
      alt: 'Tabla que compara la preparación legítima con el maquillaje en cinco situaciones: registros, personal, pendientes, documentos y áreas.',
      columnas: ['Situación', 'Preparación', 'Maquillaje'],
      filas: [
        ['Un registro incompleto', 'Desviación con fecha de hoy', 'Firmar con fecha de antes'],
        ['Un operario nervioso', 'Que explique su trabajo en su puesto', 'Una lista de respuestas para memorizar'],
        ['Un pendiente que no se alcanzó', 'Plan con dueño, fecha y medida temporal', 'Quitarlo de la lista'],
        ['Un procedimiento que nadie sigue', 'Cambiarlo o entrenar', 'Poner una copia limpia sobre la mesa'],
        ['Una zona en mal estado', 'Repararla y evaluar qué pasó allí', 'Pintar por encima y cerrar la puerta'],
      ],
      nota: 'Una prueba sencilla: si te incomoda contarle a la autoridad cómo lo hiciste, probablemente está en la tercera columna.',
      fuente: 'Elaboración propia para esta clase.',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta',
      titulo: 'Un hueco se explica, no se rellena',
      texto: 'Nunca firmes ni completes un registro con una fecha que no es la de hoy. Si una actividad no se puede demostrar, escríbelo así y evalúa qué significa para el producto.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un analista descubre que olvidó firmar una hoja hace dos semanas. Recuerda bien haber hecho el análisis. ¿Qué es lo correcto?',
      opciones: [
        { texto: 'Firmar con la fecha del análisis, porque es la misma persona y es verdad.', correcta: false, retro: 'El análisis es verdad. La fecha de la firma sería falsa, y eso basta para dudar de lo demás.' },
        { texto: 'Dejar constancia hoy del olvido, con fecha de hoy y la evidencia que exista.', correcta: true, retro: 'Eso. Quien lo lea sabrá qué pasó, cuándo se descubrió y en qué te apoyas.' },
        { texto: 'Repetir la hoja completa y archivar la nueva en lugar de la anterior.', correcta: false, retro: 'Desaparece el registro original. El hueco se vuelve una pérdida de datos.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: '¿Quién debería revisar el almacén en la autoinspección?',
      opciones: [
        { texto: 'El jefe del almacén, porque es quien mejor conoce los problemas del área.', correcta: false, retro: 'Los conoce tanto que ya no los ve. Su papel es contestar y mostrar.' },
        { texto: 'Quien tenga menos trabajo esa semana, para no parar la operación.', correcta: false, retro: 'Hace falta alguien que conozca las buenas prácticas y pueda juzgar con objetividad, tenga o no tiempo de sobra.' },
        { texto: 'Alguien de otra área que conozca las buenas prácticas y no dependa del almacén.', correcta: true, retro: 'Sí. Sabe qué mirar y no tiene que defender nada.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 1, titulo: 'Repasa cómo se trata una desviación', texto: 'Si dudas de qué escribir cuando algo se apartó de lo previsto, este artículo te lleva paso a paso.', boton: 'Ver el paso a paso', ruta: '/articulos/gestionar-no-conformidad' },
    { titulo: 'Mide cómo llegas tú', texto: 'Resuelve el examen de calidad farmacéutica como si fuera tu propia autoinspección. Anota los temas donde dudaste.', boton: 'Resolver el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'La desviación de las cinco firmas',
    enunciado: 'Graciela escribe la desviación. Tiene la bitácora de febrero, con veintitrés días firmados y cinco sin firma. Tiene los registros de los lotes de esas fechas. Y tiene la palabra de Anselmo, que asegura que se limpió.',
    pasos: [
      { titulo: 'Decir qué falta, sin interpretar', accion: '«En la bitácora de limpieza de granulación hay cinco días de febrero sin firma. Se encontró el 9 de junio, en la revisión previa a la visita».', porque: 'Veintitrés y cinco suman veintiocho. La fecha del hallazgo es la de hoy.' },
      { titulo: 'Buscar pruebas independientes', accion: 'Revisa los registros de lote. En tres días, otra persona comprobó la sala limpia antes de fabricar.', porque: 'Una verificación escrita ese día vale. Un recuerdo de junio orienta, pero no demuestra.' },
      { titulo: 'Evaluar los que quedan', accion: 'De los otros dos, uno no tuvo producción. En el otro se hizo un lote del mismo producto del día anterior. Lo anota, junto con los resultados de ese lote.', porque: 'La pregunta de fondo es si alguien pudo recibir un medicamento contaminado.' },
      { titulo: 'Corregir lo que lo causó', accion: 'Muda la bitácora al sitio donde se lava y pide que la siguiente persona compruebe la firma antes de empezar.', porque: 'Un regaño dura una semana. Una bitácora a la mano, mucho más.' },
      { titulo: 'Actualizar lo que se había declarado', accion: 'Anota en su copia de la guía que ese punto tuvo una falla, y dónde está la investigación.', porque: 'Así nadie contesta «siempre cumplimos» el día de la visita.' },
    ],
    conclusion: 'La desviación reconoce un día que no se puede demostrar. Eso la hace creíble. Un expediente sin una sola falla en un año despierta más preguntas que una falla bien explicada.',
  },
  practica: {
    titulo: 'Diez días y seis pendientes', objetivo: [2, 4],
    enunciado: 'A una planta de cremas le faltan diez días para la visita. En la autoinspección encontraron seis cosas: una balanza con la calibración vencida que se sigue usando, una pared descascarada en el pasillo de oficinas, un procedimiento viejo pegado en la zona de envase, dos quejas sin contestar por irritación en la piel, un organigrama desactualizado y tres operarios que no saben explicar su trabajo. El gerente quiere empezar por la pared.',
    preguntas: [
      '¿Cuáles dos atiendes hoy?',
      '¿Qué pasa con lo que se pesó en esa balanza?',
      '¿Qué haces con los tres operarios?',
    ],
    pistas: [
      'Busca las que pueden haber tocado un producto o a una persona.',
      'Cambiar la balanza arregla lo de mañana. ¿Y lo de las últimas semanas?',
      'Pregúntate si no saben explicarlo o si nadie se los ha explicado bien.',
    ],
    solucion: [
      '**La balanza y las quejas.** La primera puede haber afectado el contenido de varios lotes. Las segundas son personas con una reacción. El papel pegado en envase se retira de paso, en un minuto.',
      '**Se detiene su uso, se calibra y se revisa cómo estaba.** Si pesaba mal, hay que evaluar todos los lotes desde la última calibración buena.',
      '**Acompañarlos en su puesto, con el procedimiento.** Si los tres se enredan en el mismo paso, el problema puede ser el documento. La pared puede esperar con una fecha en el plan.',
    ],
  },
  caso: {
    titulo: 'La hoja que apareció tarde', objetivo: 4,
    contexto: 'Ocho días antes de la visita, un supervisor llega con una hoja de entrenamiento de marzo. «La encontré en mi casa», dice. Está completa y firmada por doce personas. Pero dos de los firmantes entraron a la empresa en mayo.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'La archivas, porque la mayoría de las firmas son de personas que sí estaban.', correcta: false, retro: 'Dos firmas imposibles ponen en duda las otras diez. Archivarla la vuelve tuya.' },
      { texto: 'Tachas las dos firmas que no cuadran y dejas el resto, con tu inicial al lado.', correcta: false, retro: 'Estarías corrigiendo un documento que probablemente no se hizo en marzo, y tapando la señal.' },
      { texto: 'La rompes y programas el entrenamiento de nuevo, sin mencionar la hoja.', correcta: false, retro: 'Repetir el entrenamiento hace falta. Destruir la hoja, no: es la evidencia de un problema serio.' },
      { texto: 'La guardas como evidencia, investigas y entrenas a quien lo necesite.', correcta: true, retro: 'Así es. Primero entiendes qué pasó y cuántos registros más podrían estar igual. Y las doce personas reciben el entrenamiento de verdad.' },
    ],
  },
  errores: [
    { error: 'Completar registros viejos «porque de verdad se hizo».', correccion: 'Declara el hueco con la fecha de hoy y busca otra evidencia. Ocultar una falta con otra la agrava [3].' },
    { error: 'Llenar la guía de solicitud con lo que se espera cumplir.', correccion: 'Responde lo que pasa hoy. Al entregarla, declaras que estás listo [2].' },
    { error: 'Dejar que cada área se revise a sí misma.', correccion: 'Cruza los equipos. Hace falta alguien que pueda mirar con objetividad [1].' },
    { error: 'Entrenar a la gente para recitar.', correccion: 'Pídele que muestre lo que hace, en su puesto. Si se enreda, revisa también el procedimiento.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué fecha lleva la explicación de una firma que falta?', respuesta: 'La de hoy, el día en que se encontró. El espacio original se queda como estaba.' },
    { objetivo: 2, pregunta: '¿Por qué una visita anunciada justifica otra autoinspección?', respuesta: 'Porque la norma la nombra entre las ocasiones especiales, junto con los retiros y los rechazos repetidos.' },
    { objetivo: 2, pregunta: '¿Cuál de los quince temas suele olvidarse?', respuesta: 'Los resultados de las autoinspecciones anteriores y lo que se hizo con ellos.' },
    { objetivo: 3, pregunta: '¿Qué cuatro preguntas le haces a un documento?', respuesta: 'Si existe, si está aprobado y vigente, si se puede leer y si aparece cuando alguien lo pide.' },
    { objetivo: 4, pregunta: '¿Cómo distingues preparación de maquillaje?', respuesta: 'Pregúntate si podrías contarle a la autoridad, sin incomodarte, cómo lo hiciste.' },
  ],
  resumen: [
    'Un registro incompleto **se declara y se investiga con fecha de hoy**. Nunca se rellena [1,3].',
    'Al entregar la guía respondida dices que **estás listo**, y solo podrás aplazar una vez [2].',
    'La autoinspección integral cubre **todos los temas, sigue un lote y cruza los equipos** [1].',
    'Un documento está alistado cuando **existe, está vigente, se lee y aparece**.',
  ],
  referencias: [
    R1160('Anexo 1, numerales 8.1 a 8.6; Anexo 3, capítulos 8 y 15'),
    D335('Artículos 3 a 6'),
    D677('Artículo 121'),
    ALAZAWEI,
    ALIADIB,
    GEYER,
    SEET,
  ],
  keywords: [
    'autoinspección BPM', 'preparación visita INVIMA', 'alistamiento documental', 'guía de inspección BPM autoevaluación',
    'Decreto 335 de 2022', 'integridad de registros', 'firmas faltantes bitácora', 'simulacro inspección farmacéutica',
  ],
};
