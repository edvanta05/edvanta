/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): Resolución 1478 de 2006, Resolución 315 de
 *     2020, Resolución 116 de 2026 y su Anexo 3, Resolución 2482 de 2026 (Régimen
 *     Legal de Bogotá), Circulares Externas 002 y 006 de 2026 del FNE, tabla de
 *     ajuste y fe de erratas de la morfina al 2 %.
 *   Solo resumen: Reddy 2014, Vahos 2023, Hong 2022 y Fadare 2023 (figuras).
 *
 * Puntos discutibles:
 *   - El plazo de quince días sale del artículo 97 de la Resolución 1478, que lo
 *     nombra como infracción leve; no hay un artículo aparte que lo fije.
 *   - El tramadol está en el Anexo 1 (sustancias) de la Resolución 116 y no en el
 *     Anexo 3 (medicamentos de control especial de uso humano).
 *   - El FNE dijo 1 mg por gota en un seminario y después lo corrigió a 0,91 mg.
 *   - Los trámites de recetario electrónico y las reglas propias de cada Fondo
 *     Rotatorio no se comprobaron: se remite al Fondo departamental.
 * Las personas son ficticias. Cuentas propias: 15 gotas por 1,25 son 18,75 mg;
 * por 0,91 son 13,65 mg (27 % menos); 18,75 entre 0,91 da 20,6 gotas. Práctica:
 * 10 por 1,25 son 12,5 mg; entre 0,91 da 13,7, que son 14 gotas; 14 por 6 son 84
 * gotas al día; entre 22 son 3,8 mL; por 30 días, unos 115 mL: 6 frascos de 20.
 */
import {
  CIRC002, CIRC006, FADARE, FNECAMBIO, FNEGOTAS, FNEINFO, HONG, REDDY, RES116, RES1478, RES2482,
  RES315, VAHOS,
} from './fuentes.mjs';

export default {
  titulo: 'Fondo Nacional de Estupefacientes y medicamentos de control especial en Colombia',
  estiloCitas: 'vancouver',
  duracion: 24,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. Hoy casi no hablaremos de receptores. Hablaremos de una llave, un libro y una fórmula. Parece papeleo, y a veces cansa. Pero ese papeleo decide dos cosas muy serias. Que la morfina no termine donde no debe. Y que sí llegue a quien se está doblando del dolor.',
  },
  objetivo: 'Al final vas a saber qué medicamentos vigila el Estado, cómo se revisa una fórmula de control especial y qué se anota, se guarda y se informa después de entregarla.',
  gancho: {
    titulo: 'Un frasco más pequeño',
    texto: 'Catalina dirige la farmacia de un hospital en Quibdó. Es un caso inventado, pero el cambio de frasco es real. Yesenia viene cada mes por la morfina en gotas de su papá, don Arnulfo, que tiene un cáncer avanzado. Le da quince gotas cada vez. Hoy el frasco es otro: más pequeño, y la etiqueta dice 2 % en vez de 3 %. «¿Son las mismas quince gotas, cierto?». Hay seis personas en la fila. ¿Qué le contestas?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/flores-y-capsulas-de-amapola.webp', ancho: 400, alto: 535,
      credito: { fuente: 'Hong UVT, Tamiru-Oli M, Hurgobin B, et al. Sci Rep. 2022;12:111, figura 3', url: 'https://doi.org/10.1038/s41598-021-04056-3', licencia: 'CC BY 4.0', cambios: 'Recorte: se quitó el panel de semillas.' },
      alt: 'Fotografías de doce flores de amapola blancas, rosadas, rojas y moradas, y de nueve cápsulas verdes de distintas formas.',
      pie: 'Flores (a) y cápsulas (b) de distintas amapolas estudiadas por su diversidad genética [1]. De la amapola del opio sale la morfina. La planta es la misma para el alivio y para el tráfico, y por eso hay un Fondo que la vigila. La foto no permite saber cuánta morfina produce cada variedad.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/medicamentos-guardados-en-casa.webp', ancho: 710, alto: 296,
      credito: { fuente: 'Fadare O, Witry M. Pharmacy (Basel). 2023;11(2):42, figura 3', url: 'https://doi.org/10.3390/pharmacy11020042', licencia: 'CC BY 4.0', cambios: '' },
      alt: 'Tres lugares de una casa con medicamentos: una alacena junto a los vasos, un gabinete lleno de frascos y una canasta roja al lado de un recipiente para agujas.',
      pie: 'Así guardan sus medicamentos en la casa algunas personas mayores que participaron en un estudio [13]. Nadie hizo nada raro: están donde caben. Un opioide en esa alacena queda al alcance de un niño o de una visita. No sabemos si en estos frascos había opioides.',
    },
  ],

  activacion: [
    { pregunta: '¿Quién puede vender morfina a una farmacia en Colombia: cualquier laboratorio o una sola entidad?', respuesta: 'Solo el Fondo Nacional de Estupefacientes o los Fondos Rotatorios de cada departamento. Es monopolio del Estado.' },
    { pregunta: 'Te equivocas al anotar una salida en el libro de control. ¿Tachas y corriges?', respuesta: 'No. El error se queda como está y se corrige en el renglón que sigue. En la tercera parte verás por qué.' },
  ],

  objetivos: [
    'Distinguir un medicamento de control especial de uno que además es monopolio del Estado.',
    'Revisar una fórmula de control especial y decidir si se puede dispensar.',
    'Describir cómo se guardan, se registran y se informan estos medicamentos.',
    'Explicar qué cambió en 2026 en la lista de control.',
    'Convertir las gotas de morfina al 3 % en gotas al 2 % y aconsejar a la familia.',
  ],

  conceptos: [
    { icono: 'Landmark', termino: 'FNE', definicion: 'El Fondo Nacional de Estupefacientes. Vigila estas sustancias en todo el país y compra las que son monopolio del Estado.' },
    { icono: 'Building2', termino: 'Fondo Rotatorio', definicion: 'La oficina de cada departamento que inscribe a las farmacias, les vende los medicamentos de monopolio y recibe sus informes.' },
    { icono: 'Lock', termino: 'Monopolio del Estado', definicion: 'Medicamentos que solo se consiguen por medio del Fondo Nacional o de los Fondos Rotatorios. La morfina es uno.' },
    { icono: 'FileText', termino: 'Recetario Oficial', definicion: 'El talonario numerado donde se formulan estos medicamentos. Tiene un original y dos copias.' },
  ],

  mapa: {
    centro: 'Control especial',
    ramas: [
      { titulo: 'Qué se vigila', icono: 'Lock', nodos: ['Lista de control', 'Monopolio del Estado', 'La lista cambia'] },
      { titulo: 'La fórmula', icono: 'FileText', nodos: ['Recetario Oficial', 'Fórmula exclusiva', 'Hasta 30 días'] },
      { titulo: 'El libro', icono: 'BookOpen', nodos: ['Todo movimiento', 'Sin tachones', 'Informe mensual'] },
      { titulo: 'La casa', icono: 'Users', nodos: ['Gotas exactas', 'Bajo llave', 'Devolver lo que sobra'] },
    ],
  },

  secciones: [
    {
      titulo: 'Dos cajas, una dentro de la otra',
      parrafos: [
        'Imagina una caja grande. Ahí están los medicamentos de control especial: los que ayudan mucho y también pueden causar dependencia o desviarse. El fentanilo, la oxicodona, el clonazepam y la ketamina viven en esa caja [2].',
        'Dentro hay otra más pequeña, con llave del Estado. Son los medicamentos de monopolio. Hoy son ocho: morfina, hidromorfona, metadona, meperidina, metilfenidato, fenobarbital, primidona e hidrato de cloral [2]. Los demás los compras a un distribuidor inscrito. Estos solo llegan por el Fondo Nacional o por el Fondo Rotatorio de tu departamento [3].',
        'La diferencia te sirve el día en que algo falta. Si se acaba la oxicodona, llamas al proveedor. Si se acaba la morfina, llamas al Fondo Rotatorio. Nadie más te la puede vender.',
        'Para manejar cualquiera de las dos cajas, la farmacia tiene que estar inscrita. Esa inscripción dura cinco años y se renueva con tres meses de anticipación. Y si pasa un año sin movimientos, la cancelan [3].',
      ],
    },
    {
      titulo: 'Una fórmula que se lee dos veces',
      parrafos: [
        'Una fórmula común la lees para entenderla. Esta la lees, además, para saber si puedes entregarla. Va en el Recetario Oficial y la firma un médico o un veterinario. Y es exclusiva: en ese papel no cabe el laxante ni la vitamina [3].',
        'Busca los datos en voz baja, siempre en el mismo orden. Quién firma, con su registro. Para quién es, con su documento. Qué medicamento, con el nombre genérico, la concentración y la forma. Cuánto, en números y en letras. Cada cuánto, por dónde y por cuántos días [3]. Las letras están ahí por una razón: a un 10 le cabe otro cero al lado, pero a la palabra diez no.',
        'La cantidad también tiene techo. Alcanza para treinta días de tratamiento, y el fenobarbital para noventa [3]. Además, el papel envejece. Entregar cuando ya pasaron más de quince días desde la fecha de la fórmula es una infracción [3].',
        'Cuando entregas, el original se queda contigo. Las dos copias llevan la anotación de dispensado, una para el paciente y otra para el trámite [3]. Así, la misma fórmula no puede pasear por tres farmacias.',
        'También pasa que la fórmula viene de otro departamento. Una señora sale del hospital en Pasto y vive en Mocoa. No le digas que se devuelva. El Fondo puede autorizar esa fórmula, así que la llamada la haces tú [3].',
        '¿Y si falta un dato? No lo completas tú, aunque lo sepas de memoria. Llamas a quien formuló. Y mientras contesta, no dejas a la persona con dolor esperando de pie, sin explicarle nada.',
      ],
    },
    {
      titulo: 'Lo que pasa detrás del mostrador',
      parrafos: [
        'Estos medicamentos se guardan aparte, con seguridad estricta, por grupo farmacológico y en orden alfabético [3]. Cada entrada y cada salida se anota. Si te equivocas, no tachas ni usas corrector. Dejas el error a la vista y lo arreglas en el renglón que sigue [3].',
        'Parece una manía. No lo es. Un tachón se puede leer de dos maneras: alguien se equivocó o alguien escondió algo. El renglón nuevo cuenta la historia completa y te protege a ti.',
        'En los primeros diez días de cada mes, la farmacia le informa al Fondo Rotatorio lo que distribuyó y dispensó [3]. Si no hubo movimiento, el informe va igual, en ceros.',
        'Un truco que ahorra trasnochos: cuenta en cada cambio de turno, entre dos personas. Un faltante de hoy se encuentra en diez minutos. Uno de hace tres semanas ya no se encuentra.',
        '¿Y si faltan ampollas? Primero se vuelve a contar y se busca el registro olvidado. Si de verdad se perdieron, se informa de inmediato, con copia de la denuncia. Lo vencido tampoco va a la basura. Se pide permiso con al menos diez días, y se destruye delante de un delegado, con un acta [3].',
      ],
    },
    {
      titulo: 'La lista que cambió en 2026',
      parrafos: [
        'La lista no está escrita en piedra. En enero de 2026 una resolución nueva la actualizó. Entraron el propofol, la zopiclona y la eszopiclona [2]. Uno duerme a la gente en el quirófano; los otros dos, en la casa.',
        'Eso le cambió la vida a mucha gente que nunca había llevado un libro de control. Una sala de endoscopia, por ejemplo. El primer plazo para inscribirse se quedó corto. Otra resolución, de octubre, lo corrió hasta el primero de marzo de 2027 [4]. Quien ya pidió la inscripción puede seguir trabajando, pero con custodia, registros e informes desde ahora.',
        'Hay un caso que confunde. El tramadol aparece entre las sustancias vigiladas, pero no entre los medicamentos de control especial de uso humano [2]. O sea que no lleva Recetario Oficial. Eso no lo vuelve inofensivo. Sigue siendo un opioide, y en la clase que ya hiciste sobre moléculas viste por qué se pregunta tanto antes de entregarlo.',
        'El consejo práctico es sencillo. No te fíes de la lista pegada en la pared, ni de la que te aprendiste en la universidad. Mira la fecha. Y cuando el Fondo publique una circular, léela con el equipo ese mismo día, porque alguna ha dado un solo día para responder [5].',
      ],
    },
    {
      titulo: 'De vuelta al frasco pequeño',
      parrafos: [
        'Catalina no le dijo que sí a Yesenia. El laboratorio que hacía la morfina al 3 % cerró. Mientras aparece otro fabricante, el Fondo Nacional importó una al 2 % [7, 8]. Es la misma morfina, con menos cantidad en cada gota.',
        'Hagamos la cuenta juntos. En el frasco viejo, cada gota llevaba 1,25 mg. En el nuevo lleva 0,91 mg [9, 10]. Quince gotas del viejo eran casi 19 mg. Quince del nuevo son menos de 14. Don Arnulfo habría perdido más de la cuarta parte de su dosis sin que nadie lo notara. Solo le habría dolido más.',
        'El error ni siquiera es raro. El mismo Fondo dijo en un seminario que la gota llevaba cerca de 1 mg, y después publicó la corrección [10].',
        'Para igualar la dosis se necesitan 21 gotas. Pero Catalina no tachó la fórmula ni lo dejó dicho de palabra. Llamó al médico, le mostró la cuenta y él escribió una fórmula nueva, con la concentración nueva. Después le pidió a Yesenia que contara las gotas ahí mismo, en voz alta. Yesenia devolvió el resto del frasco viejo, para que en la casa no quedaran dos.',
        'Antes de despedirse le preguntó dónde lo guardaba. En una encuesta a 300 personas con cáncer, solo una de cada diez guardaba su opioide con llave. Y casi la mitad tenía en la casa opioides que ya no usaba [11]. En Colombia, si cambia el tratamiento o el paciente muere, la familia devuelve lo que sobra de los medicamentos de monopolio al lugar donde los recibió [3]. Díselo con cariño y desde el principio. Ese día nadie se va a acordar.',
        'Hay otro miedo que conviene nombrar. En una encuesta a profesionales de 17 países de América Latina, una de las barreras más señaladas fue la creencia de que el paciente se volverá adicto [12]. Controlar bien no es entregar menos. Es que el frasco correcto llegue a la persona correcta, y que ella sepa usarlo.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Las dos cajas',
      alt: 'Tabla que compara los medicamentos de control especial con los de monopolio del Estado: ejemplos, a quién se le compran y cómo se formulan.',
      columnas: ['Pregunta', 'Control especial', 'Monopolio del Estado'],
      filas: [
        ['Ejemplos [2]', 'Fentanilo, oxicodona, tapentadol, buprenorfina, midazolam, clonazepam, zolpidem, ketamina, propofol', 'Morfina, hidromorfona, metadona, meperidina, metilfenidato, fenobarbital, primidona, hidrato de cloral'],
        ['Quién te lo vende', 'Un distribuidor inscrito', 'El Fondo Nacional o el Fondo Rotatorio [3]'],
        ['Cómo se formula', 'Recetario Oficial', 'Recetario Oficial'],
        ['Lo que sobra en la casa', 'Pregunta en tu Fondo Rotatorio cómo se recoge', 'La familia lo devuelve donde lo recibió [3]'],
      ],
    },
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: 'Tengo la fórmula en la mano',
      alt: 'Cuatro preguntas para decidir si una fórmula de control especial se puede dispensar.',
      preguntas: [
        { pregunta: '¿Viene en Recetario Oficial y solo con medicamentos de control?', respuestas: [
          { cuando: 'No', hacer: 'No se dispensa así. Llama a quien formuló para que la corrija.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Mira la fecha.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Hace cuánto la firmaron?', respuestas: [
          { cuando: 'Más de quince días', hacer: 'Necesita una fórmula nueva.', tono: 'alto' },
          { cuando: 'Quince días o menos', hacer: 'Revisa los datos.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Están completos los datos y la cantidad alcanza para 30 días como máximo?', respuestas: [
          { cuando: 'Falta algo o se pasa', hacer: 'No lo completes tú. Pide la corrección.', tono: 'alto' },
          { cuando: 'Todo está', hacer: 'Mira el frasco.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿La concentración de la fórmula es la del producto que tienes?', respuestas: [
          { cuando: 'No', hacer: 'Detente. Haz la cuenta y llama al prescriptor.', tono: 'alto' },
          { cuando: 'Sí', hacer: 'Entrega, sella, registra y enseña a medir la dosis.', tono: 'bien' },
        ] },
      ],
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Veinte años de reglas',
      alt: 'Cinco momentos de la norma: 2006, 2020, enero de 2026, octubre de 2026 y marzo de 2027.',
      hitos: [
        { cuando: '2006', titulo: 'Resolución 1478', texto: 'La regla base: inscripción, custodia, fórmula, registros, informes y sanciones [3].', tono: 'normal' },
        { cuando: '2020', titulo: 'Resolución 315', texto: 'Listas nuevas y ajuste de la cantidad que se puede formular [6].', tono: 'normal' },
        { cuando: 'Enero de 2026', titulo: 'Resolución 116', texto: 'Actualiza las listas. Entran propofol, zopiclona y eszopiclona.', tono: 'alerta' },
        { cuando: 'Octubre de 2026', titulo: 'Resolución 2482', texto: 'Amplía el plazo para que se inscriban quienes manejan los recién llegados.', tono: 'alerta' },
        { cuando: '1 de marzo de 2027', titulo: 'Se acaba el plazo', texto: 'Quien no haya pedido la inscripción no podrá seguir manejándolos [4].', tono: 'alto' },
      ],
    },
    {
      tipo: 'grafico', despuesDe: 5,
      titulo: 'Las mismas quince gotas',
      alt: 'Quince gotas de morfina al 3 % dan 18,8 mg; quince al 2 % dan 13,7 mg; veintiuna al 2 % dan 19,1 mg.',
      eje: 'Miligramos de morfina en cada toma',
      barras: [
        { etiqueta: '15 gotas al 3 %', valor: 18.75, rotulo: '18,8 mg', tono: 'normal' },
        { etiqueta: '15 gotas al 2 %', valor: 13.65, rotulo: '13,7 mg', tono: 'alto' },
        { etiqueta: '21 gotas al 2 %', valor: 19.11, rotulo: '19,1 mg', tono: 'bien' },
      ],
      nota: 'Cuenta de esta clase con los miligramos por gota que publicó el Fondo. Vale para el gotero de cada producto, no para otro.',
      fuente: 'Fondo Nacional de Estupefacientes 2026 [9].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'De gotas a gotas',
      texto: 'Gotas al 3 % por 1,25, y el resultado entre 0,91. Eso da las gotas al 2 %. La cuenta la haces tú; el cambio lo escribe el médico en una fórmula nueva.',
    },
  ],

  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Se acabó la hidromorfona en tu servicio. Un distribuidor que siempre te cumple te ofrece conseguirla hoy mismo. ¿Qué haces?',
      opciones: [
        { texto: 'La compro, porque el distribuidor está inscrito y también me vende la oxicodona.', correcta: false, retro: 'Estar inscrito le sirve para vender control especial. La hidromorfona es monopolio del Estado.' },
        { texto: 'Llamo al Fondo Rotatorio del departamento, porque es monopolio del Estado.', correcta: true, retro: 'Solo el Fondo Nacional y los Fondos Rotatorios la venden. Mientras llega, avisas al equipo para planear qué usar.' },
        { texto: 'La pido prestada a otra clínica y lo anotamos cuando llegue el próximo pedido.', correcta: false, retro: 'Un movimiento sin registro deja un faltante allá y un sobrante aquí. Las dos cosas son infracciones graves.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una clínica de endoscopia usa propofol y nunca se ha inscrito. Es enero de 2027. ¿Qué le dices?',
      opciones: [
        { texto: 'Que siga igual, porque la norma vigila lo que se vende en farmacias y no lo que se aplica.', correcta: false, retro: 'También vigila a quien lo tiene y lo usa. El propofol está en la lista desde 2026.' },
        { texto: 'Que ya no puede usarlo y debe entregar hoy todas las ampollas que tenga guardadas.', correcta: false, retro: 'El plazo no ha terminado. Asustarla puede dejar pacientes sin su examen.' },
        { texto: 'Que pida la inscripción antes del primero de marzo y empiece ya a guardar y registrar.', correcta: true, retro: 'Quien tiene la solicitud en curso puede seguir, con custodia, registros e informes.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 5, titulo: 'Un paciente con dolor de los nervios', texto: 'Practica con un caso donde hay que escoger entre varios medicamentos y saber cuál lleva control.', boton: 'Resolver el caso', ruta: '/casos-clinicos/dolor-neuropatico' },
    { titulo: 'Mide lo que sabes de normas', texto: 'Preguntas de asuntos regulatorios para repasar registros, inscripciones y vigilancia.', boton: 'Presentar el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],

  ejemploResuelto: {
    titulo: 'La fórmula de doña Betsabé',
    enunciado: 'Un sobrino llega a una farmacia de Ipiales con la fórmula de doña Betsabé, que tiene dolor por un cáncer de hueso. Está en Recetario Oficial. Dice «hidromorfona 2,5 mg, 60 tabletas», una cada doce horas por treinta días. Debajo, con la misma letra, dice «bisacodilo». La fecha es de hace cuatro días.',
    pasos: [
      { titulo: 'Mira el papel', accion: 'Es Recetario Oficial y tiene cuatro días. Hasta ahí vas bien.', porque: 'Con más de quince días ya no se podría entregar [3].' },
      { titulo: 'Haz la cuenta', accion: 'Dos tabletas al día por treinta días son 60. Coincide.', porque: 'El tope son treinta días de tratamiento. Si el número no cuadra con la frecuencia, algo está mal escrito.' },
      { titulo: 'Busca lo que sobra', accion: 'El bisacodilo no puede ir ahí.', porque: 'La fórmula de control especial es exclusiva. No admite otros medicamentos.' },
      { titulo: 'Busca lo que falta', accion: 'La cantidad está solo en números. Debe ir también en letras.', porque: 'Es el dato más fácil de alterar, y por eso la norma lo pide dos veces.' },
      { titulo: 'Resuelve sin que la señora espere', accion: 'Llamas a la médica, pides la fórmula corregida y una común para el bisacodilo. Le dices al sobrino a qué hora volver.', porque: 'El laxante no es un adorno: con un opioide, el estreñimiento casi siempre llega. Las dos fórmulas hacen falta.' },
    ],
    conclusion: 'La fórmula tenía dos errores de forma. Ninguno era culpa de doña Betsabé, y ella no debía pagar con dolor.',
  },

  practica: {
    titulo: 'Un mes de gotas', objetivo: 5,
    enunciado: 'Doña Eufemia, un personaje inventado de Lorica, toma 10 gotas de morfina al 3 % cada cuatro horas. Ya solo hay al 2 %, en frascos de 20 mililitros. El médico quiere mantener la misma dosis por treinta días. Cada gota al 3 % trae 1,25 mg y cada gota al 2 % trae 0,91 mg. Un mililitro del nuevo son 22 gotas [9].',
    preguntas: ['¿Cuántos miligramos recibe en cada toma?', '¿Cuántas gotas del frasco nuevo necesita?', '¿Cuántos frascos cubren el mes?'],
    pistas: ['Primero pasa las gotas viejas a miligramos.', 'Cada cuatro horas son seis tomas al día.'],
    solucion: [
      '**Dosis:** 10 gotas por 1,25 son 12,5 mg.',
      '**Gotas nuevas:** 12,5 entre 0,91 da 13,7. Se redondea a 14 gotas.',
      '**Volumen:** 14 gotas por seis tomas son 84 gotas al día. Entre 22 son 3,8 mililitros. En treinta días, unos 115 mililitros.',
      '**Frascos:** 6 frascos de 20 mililitros. En la fórmula van «6» y «seis», con la concentración al 2 % bien escrita. El redondeo lo decide el médico; tú le llevas la cuenta.',
    ],
  },

  caso: {
    titulo: 'Faltan dos ampollas', objetivo: 3,
    contexto: 'Son las siete de la noche y cambia el turno en una clínica de Yopal. El libro dice que hay 14 ampollas de midazolam. En el cajón hay 12. El auxiliar está nervioso: «Seguro alguien no anotó. Si ponemos 12 con corrector, cuadra y mañana miramos». Hubo dos sedaciones esa tarde.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Acepto el corrector, porque dos ampollas son pocas y mañana habrá más calma.', correcta: false, retro: 'El tachón convierte un olvido en una sospecha. Y mañana será más difícil reconstruir la tarde.' },
      { texto: 'Pongo la denuncia de una vez y cierro el servicio hasta que aparezcan las dos.', correcta: false, retro: 'Todavía no sabes si se perdieron. Primero se buscan en las hojas de las dos sedaciones.' },
      { texto: 'Repongo dos ampollas de otro servicio para que el conteo quede completo esta noche.', correcta: false, retro: 'Ahora el faltante está en otro cajón, y tú ayudaste a taparlo.' },
      { texto: 'Reviso las dos sedaciones, anoto lo que halle en el renglón nuevo y aviso al director.', correcta: true, retro: 'Si estaban en las sedaciones, se registra la corrección. Si no aparecen, se informa al Fondo con la denuncia.' },
    ],
  },

  errores: [
    { error: 'Entregar el frasco al 2 % con la fórmula del 3 % y decir «son las mismas gotas».', correccion: 'Con las mismas gotas llega más de una cuarta parte menos de morfina. Hace falta una fórmula nueva.' },
    { error: 'Sumar en un solo renglón los frascos al 3 % y al 2 % porque los dos son morfina.', correccion: 'El Fondo pide registros e informes separados para cada presentación [7].' },
    { error: 'Dejar un lote suspendido en el estante mientras llega la orden de devolverlo.', correccion: 'Se separa de inmediato en cuarentena y se reportan las unidades. Así se hizo con un lote de fenobarbital en febrero de 2026 [5].' },
    { error: 'Completar tú la fórmula porque conoces al paciente.', correccion: 'El dato que falta lo escribe quien formuló. Tú llamas, explicas y anotas la llamada.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿La oxicodona y la morfina se consiguen en el mismo sitio?', respuesta: 'No. Las dos son de control especial, pero la morfina es además monopolio del Estado y solo llega por los Fondos.' },
    { objetivo: 2, pregunta: 'Una fórmula de metadona tiene fecha de hace veinte días. ¿La entregas?', respuesta: 'No. Entregar después de quince días es una infracción. Ayudas a conseguir una fórmula nueva cuanto antes.' },
    { objetivo: 3, pregunta: '¿Cuándo se envía el informe al Fondo Rotatorio?', respuesta: 'En los primeros diez días de cada mes, aunque no haya habido movimientos.' },
    { objetivo: 4, pregunta: '¿Qué hipnóticos entraron a la lista en 2026?', respuesta: 'La zopiclona y la eszopiclona. También entró el propofol, que es un anestésico.' },
    { objetivo: 5, pregunta: '¿Cuántas gotas al 2 % reemplazan 20 gotas al 3 %?', respuesta: 'Veinte por 1,25 son 25 mg. Entre 0,91 da 27,5: unas 28 gotas.' },
  ],

  resumen: [
    'Todo lo de monopolio es de control especial, pero no todo lo de control es monopolio. La morfina solo llega por los Fondos.',
    '**La fórmula: Recetario Oficial, exclusiva, cantidad en números y letras, hasta 30 días** y menos de quince de firmada [3].',
    'Todo se anota, nada se tacha, y el informe sale en los primeros diez días del mes.',
    'En 2026 entraron propofol, zopiclona y eszopiclona. El plazo para inscribirse termina el primero de marzo de 2027 [4].',
    'Morfina al 2 %: 0,91 mg por gota. Al 3 %: 1,25 mg por gota. No son las mismas gotas.',
  ],

  referencias: [
    HONG, RES116, RES1478, RES2482, CIRC002, RES315, CIRC006, FNECAMBIO, FNEINFO, FNEGOTAS, REDDY,
    VAHOS, FADARE,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'medicamentos de control especial en Colombia', 'Fondo Nacional de Estupefacientes',
    'Resolución 1478 de 2006', 'Resolución 116 de 2026', 'Resolución 2482 de 2026', 'recetario oficial', 'medicamentos monopolio del Estado', 'morfina solución oral 2 %', 'propofol control especial',
  ],
};
