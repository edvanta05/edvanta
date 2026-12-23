/**
 * El caso de Arango es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, desde PubMed y PubMed Central:
 *   texto completo: Lomeli-Silva 2024 (requisitos de reporte en ocho países, con
 *     Colombia), Vargas-Neri 2026, resumen oficial de GINA 2026 (Reddel 2026),
 *     Tiruneh 2017 y Kant 2020 (los dos casos de las fotos).
 * Solo resumen: Hazell 2006, Moreno-Mattar 2019, Naef 2007, Gilchrist 2013,
 *   Foisy 2008, Bolland 2004, Garg 2023, Clarridge 2021, Aldea Perona 2016,
 *   Paljarvi 2022, Wintzell 2025 y Xian 2026.
 *
 * No se pudieron abrir el sitio del INVIMA ni las normas colombianas. Los datos
 * mínimos y los plazos vienen de Lomeli-Silva, que revisó la norma vigente en
 * 2022 y habla sobre todo de las obligaciones de los laboratorios. La clase lo
 * dice y manda confirmar.
 *
 * Diferencias entre fuentes: montelukast y ánimo. Reportes: señal fuerte en
 * niños (Aldea Perona). Cohorte sueca en niños: sin aumento (Wintzell, HR 0,99).
 * Cohorte de EE. UU., 15 a 64 años: aumento pequeño (Paljarvi, OR 1,11).
 * Metaanálisis: sin aumento claro en niños (RR 1,12, no significativo) y sí en
 * adultos (RR 1,30). GINA pide advertir siempre. Se cuentan todas.
 *
 * Cálculos propios: 94 de cada 100 sin reportar = 6 de cada 100 reportadas.
 * Naef: 701 ÷ 273 = 2,6 veces. Gilchrist: 10/12 = 83 %; 2/12 = 17 %. Colombia:
 * 95.658 ÷ 5.447 = 17,6 veces.
 */
import { LOMELI, NAEF, GILCHRIST, BOLLAND, GARG, FOISY, GINA, HAZELL, MORENO, ALDEA, CLARRIDGE, WINTZELL, PALJARVI, XIAN, VARGAS } from './fuentes.mjs';

export default {
  titulo: 'Farmacovigilancia de medicamentos respiratorios: señales, reporte y normativa INVIMA',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'De cada cien reacciones adversas, unas noventa y cuatro se quedan sin contar. Alguien las vio, le parecieron raras y siguió atendiendo. Esta clase del Curso de Farmacoterapia del Asma y la EPOC es para que la próxima no se te escape. Bienvenida, bienvenido. Vamos a reconocer una reacción que viene escondida en un inhalador, a cuidar a la persona primero, y a escribir un reporte que sirva.' },
  objetivo: 'El objetivo de esta clase es que sepas sospechar una reacción adversa en alguien con asma o EPOC, actuar sin ponerla en riesgo, reportarla con los datos que hacen falta y explicar la diferencia entre una señal y una prueba.',
  gancho: {
    titulo: 'Una colmena callada',
    texto: 'Arango cría abejas en Guasca. Tiene cincuenta y dos años y asma desde niña, tranquila desde hace ocho gracias a un inhalador de fluticasona con salmeterol. Hoy viene por vitaminas. Está agotada. Ha subido nueve kilos en tres meses, comiendo igual, y se le pusieron los cachetes redondos. «Será la edad», dice. Al buscar el monedero se le sube la manga y ves dos morados grandes. No recuerda haberse golpeado.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Personal de un servicio farmacéutico revisa medicamentos y una tableta junto a los estantes.',
      pie: 'Muchas reacciones se cuentan por primera vez en un mostrador, y casi siempre disfrazadas de otra cosa: cansancio, edad, estrés.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/estrias-por-fluticasona-con-ritonavir.webp', ancho: 600, alto: 458,
      alt: 'Abdomen abultado de un hombre, con líneas oscuras en la piel. Una flecha amarilla señala la parte alta.',
      pie: 'Abdomen de un hombre de cincuenta años con asma y VIH. Usaba una dosis baja de fluticasona inhalada y, a la vez, ritonavir. La flecha señala las estrías, una huella de exceso de corticoide en el cuerpo. También tenía un hueso de la espalda fracturado. Es un solo caso y no dice qué tan frecuente es.',
      credito: { fuente: 'Tiruneh F, Awan A, Didana A, et al. Cureus. 2017;9(7):e1484, figura 1', url: 'https://doi.org/10.7759/cureus.1484', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/necrosis-de-caderas-por-fluticasona-con-ritonavir.webp', ancho: 800, alto: 605,
      alt: 'Resonancia de las dos caderas en blanco y negro. Una flecha azul señala una cadera y una amarilla señala la otra.',
      pie: 'Resonancia de las caderas de una mujer de cuarenta y cinco años con VIH. También usaba fluticasona, inhalada y nasal, junto con ritonavir. Las dos caderas tienen hueso muerto por falta de sangre, y le reemplazaron la derecha. Los autores buscaron casos parecidos y contaron tres más. Creen probable que haya sido el corticoide, sin poder asegurarlo.',
      credito: { fuente: 'Kant R, Cromer MD, Chandra R, et al. Cureus. 2020;12(8):e9644, figura 3', url: 'https://doi.org/10.7759/cureus.9644', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: '¿Has visto alguna reacción rara a un medicamento que nadie reportó? ¿Qué te detuvo?',
      respuesta: 'Las razones se repiten: «no estaba seguro», «ya se sabía», «no había tiempo», «eso le toca a otro». En la lectura vas a ver que ninguna de las cuatro impide reportar.',
    },
    {
      pregunta: 'Si una persona dice que su único medicamento es un inhalador, ¿qué más le preguntarías?',
      respuesta: 'Qué ha tomado en los últimos meses, aunque haya sido por otra cosa y formulado por otro médico. Ahí suele estar la pieza que falta.',
    },
  ],
  objetivos: [
    'Sospechar una reacción adversa cuando aparece algo nuevo en alguien con tratamiento respiratorio.',
    'Reconocer la interacción de algunos medicamentos con los corticoides inhalados y actuar sin suspenderlos de golpe.',
    'Reunir los datos mínimos de un reporte y decidir si es grave.',
    'Explicar qué es una señal y por qué no basta para condenar un medicamento.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'Reacción adversa', definicion: 'Una respuesta dañina y no buscada a un medicamento usado en dosis normales [1]. Para reportarla basta con sospecharla.' },
    { icono: 'Flame', termino: 'Reacción grave', definicion: 'La que causa la muerte, pone en peligro la vida, hospitaliza o alarga la hospitalización, deja una discapacidad o afecta un embarazo [1].' },
    { icono: 'Bug', termino: 'Señal', definicion: 'Varios reportes que se parecen y hacen pensar en un problema nuevo. Es una pregunta para investigar.' },
    { icono: 'GitBranch', termino: 'Síndrome de Cushing', definicion: 'Lo que le pasa al cuerpo con demasiado corticoide: cara redonda, aumento de peso, estrías anchas, piel frágil.' },
    { icono: 'Gauge', termino: 'Supresión suprarrenal', definicion: 'Las glándulas que fabrican el cortisol propio se apagan porque reciben corticoide de afuera. Si este se quita de golpe, el cuerpo queda sin ninguno.' },
  ],
  mapa: {
    centro: 'De una colmena a una señal',
    ramas: [
      { titulo: 'Sospechar', icono: 'Eye', nodos: ['Algo nuevo', 'Qué cambió antes', 'Revisar interacciones'] },
      { titulo: 'Cuidar', icono: 'Hand', nodos: ['No suspender de golpe', 'Avisar hoy al médico', 'Urgencias si hay alarma'] },
      { titulo: 'Reportar', icono: 'FileText', nodos: ['Quién', 'Qué medicamento', 'Qué pasó', 'Quién avisa'] },
      { titulo: 'Entender', icono: 'Search', nodos: ['Señal', 'Estudio', 'Decisión'] },
      { titulo: 'Fallo terapéutico', icono: 'Wrench', nodos: ['Técnica', 'Adherencia', 'Calidad del producto'] },
    ],
  },
  secciones: [
    {
      titulo: '«¿Qué cambió hace tres meses?»',
      parrafos: [
        'Dejas las vitaminas sobre el mostrador. «Doña Arango, cuando una colmena suya amanece callada, ¿qué es lo primero que averigua?». No lo duda. «Qué cambió. Si fumigaron cerca, si moví la caja, si les puse otra comida».',
        'Haces la misma pregunta con ella. ¿Qué cambió hace tres meses? Piensa un rato. El inhalador es el de siempre. No hay dieta nueva. «Ah, bueno. Unas cápsulas para el hongo de la mano. Me chucé con una espina y se me hizo una llaga». Itraconazol. Se lo formuló un médico que no preguntó por el asma, y ella no lo mencionó. ¿Para qué, si era un inhalador? A ella le parecía que eso no contaba como tomar medicamentos.',
        '**Nadie suma lo que se aspira.** Ese es el primer aprendizaje de hoy. Mucha gente no cuenta el inhalador cuando le preguntan qué medicamentos toma.',
        'Con eso ya tienes una sospecha. La Organización Mundial de la Salud llama reacción adversa a una respuesta dañina, no buscada, con dosis normales [1]. Fíjate en que no dice «demostrada». Para empezar, una sospecha alcanza.',
      ],
    },
    {
      titulo: 'El desagüe tapado',
      parrafos: [
        '¿Cómo puede un inhalador hacer esto? Una parte de la fluticasona termina en la sangre. Normalmente no importa, porque el hígado la destruye rápido. El itraconazol le tapa ese desagüe. El corticoide sigue entrando, y ya no sale.',
        'No es teoría. En personas con trasplante de pulmón midieron la fluticasona en la sangre. Con itraconazol había **más del doble** [2]. En otro estudio, con doce adultos que usaban las dos cosas, a diez se les habían apagado las glándulas que fabrican el cortisol. Con fluticasona sola les pasó a dos de doce [3].',
        'También ocurre con la budesonida [4,5]. Y con un medicamento para el VIH, el ritonavir, pasa tanto que una revisión pidió evitar la mezcla con fluticasona [6]. GINA nombra esos dos y el ketoconazol, y agrega que también pueden subir algunos broncodilatadores de acción larga [7].',
        'Quédate con la forma del problema más que con la lista. **Un medicamento viejo y tranquilo se vuelve otro cuando llega uno nuevo.**',
      ],
    },
    {
      titulo: 'Primero la persona, después el formato',
      parrafos: [
        'Arango aparta el inhalador con dos dedos. «Entonces esto lo boto hoy mismo». Es la reacción más natural, y puede ser la más peligrosa.',
        'Sus glándulas llevan semanas recibiendo corticoide de sobra. Es probable que estén dormidas. Si se lo quitas de golpe, el cuerpo se queda sin el de afuera y sin el propio. En los casos publicados hubo que reemplazarlo con hidrocortisona, a veces por mucho tiempo [4]. Además, su asma quedaría sin protección.',
        'Así que le dices tres cosas. **No suspenda el inhalador. No tome más itraconazol hasta hablar con el médico, y eso lo hacemos ahora.** Si tiene vómito, mareo fuerte, se desmaya o se siente muy débil, va a urgencias y cuenta lo del corticoide.',
        'Llamas desde el mostrador al médico que la trata. Le cuentas los dos medicamentos, las fechas y lo que viste. Él decide qué cambiar y qué examen pedir. Como tiene mareo al levantarse desde hace dos días, la manda hoy mismo al hospital. Tú le escribes los nombres en una hoja, para que nadie allá se los tenga que adivinar.',
      ],
    },
    {
      titulo: 'Cuatro datos y un plazo',
      parrafos: [
        'La dejaron hospitalizada tres noches. El cortisol estaba muy bajo. Salió con hidrocortisona, otro antimicótico y otro inhalador, todo decidido allá.',
        'Ahora sí, el reporte. Es el momento en que casi todos se rinden, porque creen que hay que demostrar algo. ¿Tienes que estar seguro? No. ¿Tiene que ser algo nuevo? Tampoco. Hacen falta cuatro cosas. **Una persona que se pueda identificar, con su privacidad protegida. El medicamento sospechoso, con fecha de inicio y de fin. Lo que pasó, y cuándo empezó. Y quién lo cuenta** [1]. Aquí los sospechosos son dos, y se escriben los dos.',
        '¿Es grave? Sí. No por lo aparatoso, sino porque la hospitalizaron. En Colombia el reporte llega al INVIMA por medios electrónicos. Una revisión que miró las reglas vigentes en 2022 anotó **setenta y dos horas** para lo grave, y un informe cada dos meses para lo demás [1]. Esos plazos hablan sobre todo de los laboratorios, y las normas cambian. No pudimos abrir la norma actual. Confírmala con el programa de farmacovigilancia de tu institución.',
        'Lo que no cambia es la cuenta del comienzo. Al juntar treinta y siete estudios, noventa y cuatro de cada cien reacciones no se habían reportado [8]. Colombia ha mejorado mucho: pasó de unos cinco mil reportes en 2013 a más de noventa y cinco mil en 2017 [9]. Aun así, el que tú no escribas no existe para nadie más.',
      ],
    },
    {
      titulo: 'Diez colmenas no son una condena',
      parrafos: [
        '¿Y para qué sirve un reporte suelto? Arango lo explica mejor que cualquier manual. «Si se me muere una colmena, fue mala suerte. Si se les mueren a diez vecinos la misma semana, alguien fumigó». Eso es una señal: muchos casos parecidos que obligan a preguntar.',
        'Pero falta averiguar quién fumigó. Mira lo que pasó con el montelukast. Llegaron miles de reportes de pesadillas, tristeza e ideas de suicidio, muchos de niños [10]. En Estados Unidos pusieron la advertencia más visible que existe y dejaron sin cambio su uso en asma [11].',
        'Después vinieron los estudios que comparan. En Suecia, con más de setenta mil niños, quienes lo usaban **no tuvieron más** de esos problemas que quienes usaban otro tratamiento [12]. En otro, con personas de quince a sesenta y cuatro años, hubo un aumento pequeño [13]. Y al juntar veintiún estudios, el aumento se vio en adultos y no quedó claro en niños [14].',
        '¿Entonces la señal era falsa? No se puede decir. Los reportes no traen cuánta gente lo tomó sin problema, así que no miden el riesgo. Y los estudios pueden pasar por alto algo muy raro. Por eso GINA no lo prohíbe y pide algo sencillo: **avisarle siempre a la persona o a la familia** [7].',
      ],
    },
    {
      titulo: '«A mí ese inhalador no me hace nada»',
      parrafos: [
        'Hay un último reporte que llega torcido, el de quien dice que el medicamento no sirve. Se llama fallo terapéutico, y puede ser un lote malo. Pero en la región, los expertos advierten que solo una parte pequeña termina siendo un defecto de fábrica. Muchos vienen de cómo se usa: indicación, dosis, adherencia [15].',
        'En los inhaladores esto pesa el doble. **Antes de culpar al producto, mira cómo lo usa.** Si la técnica es buena, lo usa a diario y aun así falla, guarda el envase, anota el lote y repórtalo.',
        'Arango vuelve en dos meses con la cara de antes. Trae un cuaderno. Es el de las abejas: fecha, caja, qué cambió, qué pasó. Al final abrió una hoja nueva, encabezada con su propio nombre. El inhalador es el primer renglón.',
        'Deja un frasco de miel en el mostrador y no acepta discusión. En la tapa escribió la fecha y, con la misma letra pequeña, «lote 1».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Glándulas apagadas, con y sin itraconazol',
      alt: 'Gráfico de barras: 10 de 12 personas con itraconazol y fluticasona tenían las glándulas suprarrenales apagadas, frente a 2 de 12 con fluticasona sola.',
      eje: 'Personas con supresión suprarrenal, de 12 en cada grupo',
      barras: [
        { etiqueta: 'Fluticasona sola', valor: 2, rotulo: '2 de 12', tono: 'normal' },
        { etiqueta: 'Fluticasona + itraconazol', valor: 10, rotulo: '10 de 12', tono: 'alto' },
      ],
      nota: 'Adultos con fibrosis quística, otra enfermedad del pulmón. Son pocas personas, así que el número exacto puede ser distinto en alguien con asma.',
      fuente: 'Gilchrist et al., 2013 [3].',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: 'Apareció algo nuevo',
      alt: 'Flujo de tres preguntas ante una posible reacción adversa: si hay peligro ahora, si coincide con un cambio y si es grave.',
      preguntas: [
        { pregunta: '¿Hay peligro ahora?', respuestas: [
          { cuando: 'Sí: ahogo, hinchazón de la cara, desmayo, vómito con mucha debilidad', hacer: 'Urgencias. El reporte se hace después.', tono: 'alto' },
          { cuando: 'No', hacer: 'Sigue preguntando.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Empezó después de un cambio en los medicamentos?', respuestas: [
          { cuando: 'Sí', hacer: 'Avisar hoy a quien formula. No suspender un corticoide de golpe.', sigue: true, tono: 'alerta' },
          { cuando: 'No es claro', hacer: 'Se anota y se reporta como sospecha. Buscar otras causas con el médico.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Cumple algún criterio de gravedad?', respuestas: [
          { cuando: 'Sí', hacer: 'Reporte sin demora, en el plazo de la norma vigente.', tono: 'alto' },
          { cuando: 'No', hacer: 'Reporte igual, por la vía de tu institución.', tono: 'bien' },
        ] },
      ],
      nota: 'Los criterios de gravedad son muerte, peligro para la vida, hospitalización, discapacidad y daño en un embarazo.',
      fuente: 'Criterios de Lomeli-Silva et al., 2024 [1]. Los pasos son de esta clase.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta', titulo: 'No se quita de golpe',
      texto: 'Quien lleva semanas con demasiado corticoide puede tener apagadas las glándulas que fabrican el suyo. No le digas que suspenda el inhalador. Avisa hoy a quien la trata. Vómito, desmayo, confusión o mucha debilidad son motivo de urgencias, con el dato del corticoide por escrito.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'El reporte de Arango',
      alt: 'Tabla con los datos mínimos de un reporte de reacción adversa y cómo se llenan en el caso.',
      columnas: ['Dato', 'En su caso', 'Error común'],
      filas: [
        ['La persona', 'Iniciales, 52 años, mujer', 'Poner el nombre completo a la vista de todos'],
        ['Los sospechosos', 'Itraconazol, 3 meses. Fluticasona con salmeterol, 8 años', 'Escribir solo el nuevo'],
        ['Qué pasó y cuándo', 'Peso, cara redonda y morados desde el primer mes. Cortisol muy bajo', '«Efecto adverso», sin más'],
        ['Qué se hizo', 'Hospitalizada 3 noches; hidrocortisona; mejoró en 2 meses', 'No contar cómo terminó'],
        ['Quién reporta', 'QF, con teléfono', 'Dejarlo sin contacto'],
      ],
      nota: 'La hospitalización la vuelve grave. El renglón de qué se hizo no es obligatorio en la lista mínima, y es de los más útiles.',
      fuente: 'Datos mínimos para Colombia según Lomeli-Silva et al., 2024 [1]. El resto es del caso.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'Montelukast: de los reportes a los estudios',
      alt: 'Línea de tiempo del montelukast desde los primeros reportes en 2007 hasta el metaanálisis de 2026.',
      hitos: [
        { cuando: '2007', titulo: 'Primeros reportes', texto: 'La agencia de Estados Unidos conoce casos de cambios de ánimo [11].', tono: 'normal' },
        { cuando: 'Hasta 2015', titulo: 'La señal crece', texto: 'En la base mundial hay 14.670 reportes; 2.630, de problemas psiquiátricos en menores de 18 años [10].', tono: 'alerta' },
        { cuando: '2020', titulo: 'Advertencia en recuadro', texto: 'En Estados Unidos. El uso en asma se mantiene [11,12].', tono: 'alto' },
        { cuando: '2022 y 2025', titulo: 'Los estudios comparan', texto: 'Aumento pequeño de 15 a 64 años [13]. Sin aumento en 74.291 niños suecos [12].', tono: 'normal' },
        { cuando: '2026', titulo: 'Todo junto', texto: 'Veintiún estudios: aumento en adultos, sin diferencia clara en niños [14].', tono: 'normal' },
      ],
      nota: 'La historia no ha terminado. Mientras tanto se advierte, se pregunta y se reporta.',
      fuente: 'Elaborada con las cinco referencias de cada hito.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Una mujer con asma te cuenta que tiene temblor desde el lunes. ¿Qué preguntas primero?',
      opciones: [
        { texto: 'Si en su familia hay alguien que también tiemble', correcta: false, retro: 'Puede servir más adelante. Lo nuevo se busca primero en lo que cambió hace poco.' },
        { texto: 'Qué empezó, subió o cambió en los últimos días', correcta: true, retro: 'Correcto. Quizá esté usando más salbutamol, o tenga otro medicamento que no te ha contado.' },
        { texto: 'Si está segura de que es temblor y no nervios', correcta: false, retro: 'Así aprende a no contarte. Se le cree, y se busca la causa.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un hombre usa budesonida inhalada hace años y lleva dos meses con itraconazol. Está cansado y con la cara redonda. ¿Qué le dices?',
      opciones: [
        { texto: 'Que deje hoy la budesonida y espere a sentirse mejor', correcta: false, retro: 'Sus glándulas pueden estar apagadas. Quitarla de golpe lo deja sin cortisol y sin control del asma.' },
        { texto: 'Que termine los dos meses y después consulte con calma', correcta: false, retro: 'La mezcla sigue actuando cada día. Esto se consulta hoy.' },
        { texto: 'Que no la suspenda, y llamas hoy mismo a su médico', correcta: true, retro: 'Correcto. Y le explicas qué señales lo llevan a urgencias: vómito, desmayo, mucha debilidad.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Lees que hay miles de reportes de un medicamento y un síntoma. ¿Qué puedes concluir?',
      opciones: [
        { texto: 'Que hay una pregunta seria y hacen falta estudios que comparen', correcta: true, retro: 'Correcto. Mientras llegan, se advierte y se sigue reportando.' },
        { texto: 'Que el medicamento causa ese síntoma con mucha frecuencia', correcta: false, retro: 'Los reportes no dicen cuántas personas lo tomaron sin problema. No miden frecuencia.' },
        { texto: 'Que son coincidencias, porque un reporte no prueba nada', correcta: false, retro: 'Uno solo prueba poco. Muchos parecidos obligan a investigar.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 3, titulo: 'Qué pasa cuando falta el cortisol',
      texto: 'Entra al caso de insuficiencia suprarrenal y busca la señal que habría cambiado todo si alguien la reconocía antes.',
      boton: 'Ver el caso', ruta: '/casos-clinicos/insuficiencia-suprarrenal',
    },
    {
      titulo: 'Reportar también se practica',
      texto: 'Resuelve el examen de farmacovigilancia y fíjate en cómo se decide si una reacción es grave.',
      boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia',
    },
  ],
  ejemploResuelto: {
    titulo: 'Las pesadillas de Simón',
    enunciado: 'Un niño de 8 años con asma empezó montelukast hace doce días. Desde la primera semana grita dormido y está irritable. La mamá leyó en internet que «eso vuelve locos a los niños» y quiere tirar el frasco. También usa beclometasona inhalada, sin cambios desde hace un año. No ha hablado de hacerse daño.',
    pasos: [
      { titulo: 'Busca el peligro', accion: 'Preguntas por ideas de hacerse daño o cambios graves de conducta. No hay.', porque: 'Si los hubiera, iría hoy a urgencias.' },
      { titulo: 'Ordena las fechas', accion: 'Lo nuevo es el montelukast, hace doce días. Los síntomas empezaron después.', porque: 'La beclometasona lleva un año igual. El orden en el tiempo apunta al nuevo.' },
      { titulo: 'Avisa y acuerda', accion: 'Llamas al pediatra. Decide suspenderlo y verlo esta semana. La beclometasona sigue.', porque: 'Lo que no se puede perder es el corticoide inhalado, que es el que más lo protege.' },
      { titulo: 'Explica sin asustar', accion: '«Puede ser el medicamento. Se ha reportado muchas veces, y en los estudios grandes con niños no se vio más que con otros tratamientos. En él, lo prudente es dejarlo y mirar».', porque: 'Las dos partes son ciertas [10,12]. La mamá merece ambas.' },
      { titulo: 'Reporta', accion: 'Anotas edad, los dos medicamentos con sus fechas, el síntoma, que se suspendió y qué pasó después.', porque: 'No fue grave, y se reporta igual.' },
    ],
    conclusion: 'A la semana duerme bien. Eso hace más probable que fuera el medicamento, y no lo demuestra: también pudo pasar solo. El reporte se completa con ese dato.',
  },
  practica: {
    titulo: 'Tres mensajes en el celular del servicio', objetivo: [1, 3, 4],
    enunciado: 'Un lunes encuentras tres mensajes. Uno: una mujer de 60 años con EPOC tiene placas blancas en la boca desde que usa un corticoide inhalado. Dos: un joven de 22 años dice que su salbutamol «salió malo», porque no le hace nada. Tres: a un hombre de 48 años lo hospitalizaron anoche, con la cara hinchada, una hora después de estrenar un antibiótico.',
    preguntas: [
      '¿Cuál atiendes primero y por qué?',
      '¿Cuáles son graves?',
      '¿Qué averiguas antes de reportar el salbutamol como fallo?',
    ],
    pistas: [
      'Grave no es lo mismo que molesto.',
      'Que un efecto sea conocido no lo saca de la lista de reportes.',
      'Pide al joven que traiga el inhalador y te muestre.',
    ],
    solucion: [
      'Primero, el joven: si usa el salbutamol y no mejora, puede estar en una crisis ahora mismo. Lo llamas y preguntas cómo respira. El hombre ya está atendido, y su reporte va enseguida.',
      'Es grave la del hombre hospitalizado, por la hospitalización. Las placas no lo son. Lo del joven no se sabe todavía.',
      'Con el joven a salvo, miras si quedan dosis, si lo destapa y agita, cómo aspira, y si tiene un corticoide de fondo. Si todo está bien, guardas el envase con su lote y reportas.',
      'La mujer necesita revisar técnica, cámara y enjuague, y tratamiento de la boca con su médico. También se reporta, aunque sea un efecto conocido.',
    ],
  },
  caso: {
    titulo: '«Eso ya viene en la caja»', objetivo: 3,
    contexto: 'Una mujer de 38 años con asma estuvo dos días hospitalizada con palpitaciones y potasio muy bajo, después de usar muchísimo salbutamol. Un compañero dice que no hay que reportar, porque ese efecto está en el prospecto y además ella «se pasó».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'No lo reportas, porque el efecto ya se conoce y la dosis fue excesiva', correcta: false, retro: 'Un efecto conocido que hospitaliza sigue siendo grave. Y el exceso cuenta algo: por qué necesitaba tanto.' },
      { texto: 'Esperas a que el médico confirme que fue el salbutamol y no otra cosa', correcta: false, retro: 'El reporte se hace con la sospecha. Si llega más información, se completa.' },
      { texto: 'Lo reportas como grave, con la dosis usada, y buscas por qué usó tanto', correcta: true, retro: 'Correcto. Va el dato de la dosis y de la hospitalización. Y en paralelo se avisa a su médico: ese consumo habla de un asma sin control.' },
    ],
  },
  errores: [
    { error: 'Suspender el corticoide inhalado apenas se sospecha un Cushing.', correccion: 'Las glándulas pueden estar apagadas. Se avisa al médico el mismo día y él decide cómo retirarlo o reemplazarlo [4].' },
    { error: 'Reportar solo el medicamento nuevo.', correccion: 'En una interacción los sospechosos son dos. Se escriben los dos, con fechas.' },
    { error: 'Esperar a estar seguro.', correccion: 'Basta la sospecha y los datos mínimos [1]. La seguridad la dan muchos reportes y buenos estudios.' },
    { error: 'Citar el número de reportes como si fuera el riesgo.', correccion: 'Los reportes dicen que hay una pregunta. El riesgo lo miden los estudios que comparan [12].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuál es la primera pregunta ante un síntoma nuevo?', respuesta: 'Qué cambió antes: qué medicamento empezó, subió o se formuló en otra consulta.' },
    { objetivo: 2, pregunta: '¿Por qué el itraconazol es un problema con la fluticasona inhalada?', respuesta: 'Porque frena su eliminación en el hígado. El corticoide se acumula y puede apagar las glándulas suprarrenales.' },
    { objetivo: 2, pregunta: '¿Qué no se debe hacer si sospechas que esas glándulas están apagadas?', respuesta: 'Quitar el corticoide de golpe.' },
    { objetivo: 3, pregunta: '¿Qué datos mínimos lleva un reporte en Colombia?', respuesta: 'La persona, el medicamento sospechoso con fechas, lo que pasó con su fecha de inicio, y quién reporta.' },
    { objetivo: 3, pregunta: '¿Qué vuelve grave una reacción?', respuesta: 'Muerte, peligro para la vida, hospitalización o que se alargue, discapacidad, o daño en un embarazo.' },
    { objetivo: 4, pregunta: '¿Qué enseñó el montelukast sobre las señales?', respuesta: 'Que miles de reportes abren una pregunta y los estudios pueden dar respuestas distintas según la edad. Mientras tanto se advierte.' },
  ],
  resumen: [
    'Ante algo nuevo, pregunta qué cambió. Y cuenta siempre el inhalador entre los medicamentos.',
    'Itraconazol, ketoconazol y ritonavir pueden acumular el corticoide inhalado hasta apagar las glándulas suprarrenales.',
    'Primero se cuida a la persona: no se suspende el corticoide de golpe, y se avisa el mismo día.',
    'Para reportar basta la sospecha y cuatro datos. Una hospitalización la vuelve grave.',
    'Una señal es una pregunta. Los estudios que comparan ayudan a contestarla.',
  ],
  referencias: [LOMELI, NAEF, GILCHRIST, BOLLAND, GARG, FOISY, GINA, HAZELL, MORENO, ALDEA, CLARRIDGE, WINTZELL, PALJARVI, XIAN, VARGAS],
  keywords: ['farmacovigilancia INVIMA', 'reporte de reacción adversa', 'itraconazol y fluticasona', 'síndrome de Cushing por corticoide inhalado', 'montelukast neuropsiquiátrico', 'señal en farmacovigilancia', 'fallo terapéutico inhaladores', 'ritonavir fluticasona'],
};
