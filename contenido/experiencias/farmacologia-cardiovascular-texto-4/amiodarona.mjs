/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Texto completo: ficha técnica española de Trangorex 200 mg (CIMA, revisión de
 * enero de 2022) y, en PubMed Central, Frenkel 2024 (seguimiento en 24.094 personas).
 * Las partes que se citan: Șorodoc 2024 (revisión), Nagesh 2026 (tiroides; resume las
 * guías ETA 2018 y ACC/AHA 2023), You 2022, Yan 2024, Saigal 2025 y Samadi 2023 (casos).
 *
 * NO se abrieron y por eso no se citan: la guía ETA 2018 y la guía europea de fibrilación
 * auricular de 2024 en su original, ni el inserto aprobado por el INVIMA. Las dosis salen
 * de la ficha española: falta contrastarlas con el producto colombiano.
 *
 * Donde las fuentes no coinciden, la clase lo dice o elige y se anota aquí:
 *  - Transaminasas: la ficha pide reducir o suspender por encima de 3 veces el límite; Șorodoc y Yan, de 2.
 *  - Electrocardiograma: Șorodoc, cada año; la ficha, al inicio y si hay síntomas.
 *  - Pulmón: 1,6 % frente a 0,5 % en ensayos (ficha, ATMA); 4 a 17 % en Șorodoc.
 *  - Hipotiroidismo: la ficha reserva «seguir con amiodarona más levotiroxina» para situaciones
 *    de riesgo vital; Nagesh trata sin suspender de rutina.
 *  - Vida media: 20 a 100 días (ficha); 50 a 60 (Șorodoc); 40 a 55 (Nagesh).
 *
 * Cálculos propios: 6 mg de yodo libre / 0,15 mg diarios recomendados (dato de Yan) = 40.
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Amiodarona: farmacocinética, toxicidad y monitorización',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Cardiovascular. Hoy la protagonista es una sola tableta: la amiodarona. Controla arritmias que otros medicamentos no logran controlar, y por eso sigue en tantas fórmulas. A cambio, se queda en el cuerpo durante meses y puede tocar la tiroides, el pulmón, el hígado, los ojos y la piel. Vas a aprender a verla venir. No necesitas saber leer un electrocardiograma.' },
  objetivo: 'El objetivo de esta clase es que entiendas por qué la amiodarona dura tanto, reconozcas a tiempo sus daños y sepas qué examen toca, cuándo y por qué.',
  gancho: {
    titulo: 'Una gripa que no se quita',
    texto: 'Evaristo tiene 71 años y maneja una lancha en Lorica. Hace catorce meses toma amiodarona de 200 miligramos por una fibrilación auricular. Viene por la caja de siempre y pide, además, un jarabe. Lleva tres semanas con tos seca y se cansa al subir del muelle a la casa. «Es una gripa mal curada», dice. Le preguntas por sus últimos exámenes y se ríe: los de antes de empezar, si acaso. El corazón, eso sí, lo siente muy bien. ¿Le vendes el jarabe?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/cornea-con-remolino-por-amiodarona.webp', ancho: 600, alto: 620,
      alt: 'Ojo visto de cerca con una lámpara especial. Sobre la córnea hay líneas grises muy finas que se abren en forma de remolino.',
      pie: 'El ojo derecho de un hombre de 69 años que tomaba amiodarona desde hacía tiempo. La flecha señala unas líneas finas que giran como un remolino sobre la córnea. Son depósitos. Aparecieron cuando empezó unas gotas hechas con su propia sangre, así que los autores no saben cuánto aportó cada cosa. La imagen muestra bien una idea de hoy: este medicamento se guarda en los tejidos.',
      credito: { fuente: 'Saigal K, Sussmane S, Tuli S. Cureus. 2025;17(11):e96670, figura 1', url: 'https://doi.org/10.7759/cureus.96670', licencia: 'CC BY 4.0', cambios: 'Recorte de los bordes.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/higado-y-pulmon-con-amiodarona-en-tomografia.webp', ancho: 765, alto: 250,
      alt: 'Dos tomografías. En la primera, un óvalo rodea un hígado muy claro. En la segunda, una línea señala una mancha clara en el borde del pulmón.',
      pie: 'Dos tomografías de una mujer de 61 años que tomó amiodarona durante 34 meses. En la imagen A, el óvalo rodea el hígado, más claro de lo normal. En la imagen B, la línea señala una mancha en el borde del pulmón, donde solo debería verse aire, que es negro. También tenía afectados la tiroides y los ojos. Es un caso poco común: la mayoría de las personas no llega a esto.',
      credito: { fuente: 'You HS, Yoon JH, Cho SB, et al. Front Cardiovasc Med. 2022;9:839441, figura 1', url: 'https://doi.org/10.3389/fcvm.2022.839441', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A y B.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/piel-gris-azulada-por-amiodarona.webp', ancho: 796, alto: 224,
      alt: 'Nariz y mejillas de un hombre, de frente y de lado, con la piel de color gris azulado. Los ojos están cubiertos.',
      pie: 'Nariz y mejillas de un hombre de 51 años, con los ojos cubiertos. Las flechas señalan la piel de color gris azulado. Tomó 400 miligramos diarios de amiodarona durante tres años, sin un solo control. El color no era peligroso, pero lo llevó a consultar.',
      credito: { fuente: 'Samadi Takaldani AH, Negaresh M, Salimi M, et al. J Med Case Rep. 2023;17:248, figura 1', url: 'https://doi.org/10.1186/s13256-023-03954-6', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si Evaristo dejara hoy la amiodarona, ¿cuándo crees que saldría de su cuerpo?',
      respuesta: 'No en días, sino en meses. Está guardada en la grasa, el hígado y el pulmón, y sale muy despacio. Por eso sus efectos, buenos y malos, continúan después de la última tableta.',
    },
    {
      pregunta: '¿Qué relación puede tener una pastilla para el corazón con la tiroides?',
      respuesta: 'La amiodarona lleva yodo en su molécula, y la tiroides fabrica sus hormonas con yodo. Una carga tan grande puede frenarla o acelerarla.',
    },
  ],
  objetivos: [
    'Explicar por qué el efecto y la toxicidad de la amiodarona duran meses.',
    'Reconocer las señales de daño en pulmón, tiroides, hígado, ojos y piel.',
    'Verificar los exámenes que van antes de empezar y los que se repiten cada seis meses.',
    'Decidir qué se resuelve en el mostrador y qué necesita valoración médica pronta.',
  ],
  conceptos: [
    { icono: 'Timer', termino: 'Vida media', definicion: 'Tiempo en que la cantidad de un medicamento en la sangre baja a la mitad. La de la amiodarona va de 20 a 100 días, según la persona [1].' },
    { icono: 'Archive', termino: 'Dosis de carga', definicion: 'Dosis más alta de los primeros días. Sirve para llenar pronto los tejidos y no esperar meses a que haga efecto [1].' },
    { icono: 'Wind', termino: 'Neumonitis intersticial', definicion: 'Inflamación del tejido que sostiene los alvéolos, las bolsitas de aire del pulmón. Se nota como falta de aire o tos seca [1].' },
    { icono: 'Activity', termino: 'Tirotoxicosis', definicion: 'Exceso de hormona tiroidea en el cuerpo. En la sangre se ve una TSH muy baja con hormonas altas [2].' },
    { icono: 'Eye', termino: 'Microdepósitos corneales', definicion: 'Acumulación de medicamento y grasa en la superficie transparente del ojo. Es muy frecuente y desaparece al suspender [1].' },
  ],
  mapa: {
    centro: 'Amiodarona',
    ramas: [
      { titulo: 'Se queda', icono: 'Archive', nodos: ['Se guarda en grasa, hígado y pulmón', 'Vida media de semanas a meses', 'No sale con diálisis'] },
      { titulo: 'Puede dañar', icono: 'AlertTriangle', nodos: ['Pulmón', 'Tiroides', 'Hígado', 'Ojos y piel'] },
      { titulo: 'Se vigila', icono: 'CalendarClock', nodos: ['Exámenes antes de empezar', 'Tiroides e hígado cada seis meses', 'Tiroides también al suspender'] },
      { titulo: 'En el mostrador', icono: 'UserCheck', nodos: ['Preguntar por tos y cansancio', 'Preguntar por la fecha del control', 'Enseñar a cuidarse del sol'] },
    ],
  },
  secciones: [
    {
      titulo: 'Un medicamento que se muda a vivir contigo',
      parrafos: [
        'Casi todos los medicamentos están de paso. Entran, actúan y salen en horas o en pocos días. La amiodarona no. Le encanta la grasa, y por eso se va guardando en el tejido adiposo, el hígado y el pulmón [1].',
        'Imagina un tanque enorme que se llena con una manguera delgada. Al principio abres más la llave, y eso es la **dosis de carga**. Según la ficha técnica española, son 600 miligramos al día durante ocho a diez días, a veces más. Después se baja a la dosis mínima que funcione, entre 100 y 400 miligramos diarios [1].',
        '¿Y cuándo se nota? En promedio, a la semana, aunque puede tardar dos [1]. En las arritmias que nacen en los ventrículos, el efecto completo llega hacia la décima semana [3]. Conviene contárselo a la persona. Si no, creerá que la pastilla no sirve.',
        'Un detalle práctico. La comida aumenta lo que se absorbe [1]. Con una comida muy grasosa, la absorción sube entre dos y casi cuatro veces [3]. No hace falta cambiar la dieta. Hace falta tomarla **siempre de la misma manera**, para que la cantidad no suba y baje.',
      ],
    },
    {
      titulo: 'Suspenderla no es apagar la luz',
      parrafos: [
        'Ahora vaciemos el tanque. La vida media va de 20 a 100 días. En un tratamiento largo se acerca a los cien [1]. Sale por la bilis y las heces, casi nada por la orina. Y la diálisis no la retira, porque viaja pegada a las proteínas de la sangre [1].',
        'Eso tiene dos consecuencias. La primera es buena: una tableta olvidada no deja a la persona desprotegida de inmediato. La segunda exige cuidado. Si la amiodarona hace daño, **suspenderla no lo detiene ese día**.',
        'También cambia tu manera de preguntar. No basta con «¿qué está tomando?». Pregunta además: «¿tomó amiodarona en los últimos meses?». Sus interacciones pueden aparecer mucho después de la última caja [1]. De ellas nos ocupamos en la clase que sigue.',
      ],
    },
    {
      titulo: 'El pulmón: la tos que no es gripa',
      parrafos: [
        'Empecemos por el daño que más preocupa. La amiodarona puede inflamar el tejido del pulmón y, con el tiempo, dejar cicatrices. ¿Qué tan seguido pasa? Depende de a quién se mire. En los ensayos fueron cerca de 16 de cada mil personas, frente a 5 de cada mil con placebo [1]. Una revisión habla de 4 a 17 de cada cien, y calcula que muere cerca de una de cada diez afectadas [3].',
        'El riesgo crece con la dosis, la edad y los pulmones que ya estaban enfermos [3]. Pero una dosis baja no es un permiso para dejar de mirar.',
        'Las señales son poco llamativas, y ahí está la trampa. **Tos seca y falta de aire al hacer esfuerzo.** A veces hay cansancio, fiebre o pérdida de peso [1]. Se parecen a una gripa, a una bronquitis o a un corazón que falla. No hay un examen único que lo confirme. Se piensa en él, se toman imágenes y se descartan las otras causas [3].',
        'La parte alentadora es que suele mejorar si se retira temprano. Los síntomas ceden en tres o cuatro semanas, y las imágenes tardan meses [1]. Cada semana de jarabe es una semana perdida.',
      ],
    },
    {
      titulo: 'La tiroides: un golpe de yodo',
      parrafos: [
        'Una tableta de 200 miligramos lleva 75 miligramos de yodo, y unos 6 quedan libres [1]. Compáralo con lo que necesita una persona al día: 150 microgramos [4]. Son unas **cuarenta veces** más, todos los días.',
        'La tiroides puede responder de dos maneras. Si se frena, hay hipotiroidismo: cansancio, frío, aumento de peso y un pulso demasiado lento [1]. Es lo más común. En una cohorte de Israel, con más de 24.000 personas, lo tuvieron 23 de cada cien [5].',
        'Si se acelera, hay tirotoxicosis. Es menos frecuente, cerca de 2 de cada cien en esa misma cohorte [5], y más traicionera. La amiodarona tapa los síntomas clásicos. A menudo la pista es otra: **la arritmia que estaba controlada regresa** [3]. O alguien adelgaza sin proponérselo. Puede aparecer incluso meses después de suspender [1].',
        'Una advertencia para no asustarse de más. En los primeros tres meses la TSH puede subir un poco y volver sola. Si no hay síntomas y la hormona libre está normal, se repite antes de tratar [2]. Y si aparece hipotiroidismo, muchas veces se agrega levotiroxina y la amiodarona continúa [2]. Esa decisión es del médico, con el corazón y la tiroides sobre la misma mesa.',
      ],
    },
    {
      titulo: 'Hígado, ojos, piel y pulso',
      parrafos: [
        'El hígado suele avisar en silencio. Al comienzo es muy frecuente que las transaminasas suban un poco, y muchas veces bajan solas [1]. El problema es cuando siguen subiendo. La ficha técnica pide reducir la dosis o suspender si pasan de **tres veces** el límite normal [1]. Una revisión reciente propone actuar desde dos [3]. Los expertos no se han puesto de acuerdo. Lo que no se discute es que hay que medirlas.',
        'En los ojos, al menos nueve de cada diez personas acumulan depósitos en la córnea [5]. Algunas ven halos de colores alrededor de las luces, y no es grave. Lo que sí es urgente es que la **visión se ponga borrosa o disminuya**. Hay una lesión del nervio óptico, muy rara, que puede terminar en ceguera [1].',
        'La piel se quema con facilidad. Con dosis altas y por mucho tiempo puede volverse gris azulada, y tarda en aclararse [1]. Sombrero, manga larga y protector solar no son un consejo de adorno. Para alguien que trabaja en una lancha, son parte del tratamiento.',
        'Por último, el pulso. La amiodarona vuelve lento el corazón y alarga una medida del electrocardiograma llamada intervalo QT. Con el potasio bajo, ese alargamiento se vuelve más peligroso. Por eso se corrige el potasio **antes** de la primera tableta [1].',
      ],
    },
    {
      titulo: 'El calendario que protege a Evaristo',
      parrafos: [
        'Todo lo anterior cabe en un calendario corto. **Antes de empezar**: función de la tiroides, enzimas del hígado, potasio, radiografía de tórax y electrocardiograma [1]. Esos resultados son la foto inicial. Sin ella, después nadie sabrá qué cambió.',
        '**Cada seis meses**: tiroides e hígado. La radiografía, las pruebas del pulmón y la revisión de los ojos se piden si aparecen síntomas [1]. Y al suspender, la tiroides se sigue vigilando. La guía europea de tiroides, según una revisión, pide hacerlo durante doce meses [2].',
        '¿Se cumple? Poco. En la cohorte de Israel, solo 3 de cada cien personas tenían completos los exámenes del comienzo. Después mejora: cerca de 70 de cada cien se revisaban la tiroides cada seis meses [5]. El hueco más grande está el primer día, justo cuando la fórmula nueva pasa por tus manos.',
        'Volvamos al mostrador. Evaristo no necesita un jarabe. Necesita que un médico lo valore hoy, y que alguien le diga la frase completa: «Esta tos puede venir de la amiodarona, y hay que mirarle el pulmón». Tampoco debe dejar la tableta por su cuenta, porque su arritmia puede volver. Llamas a su médico, anotas las fechas y le entregas una nota. Con eso, la gripa mal curada por fin tiene quien la investigue.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1,
      titulo: 'Cómo se va llenando el tanque',
      alt: 'La amiodarona pasa primero a la sangre, en la primera semana a los órganos y después a la grasa; el efecto completo puede tardar unas diez semanas.',
      hitos: [
        { cuando: 'Primeras 24 horas', titulo: 'La sangre', texto: 'Se reparte por la circulación.', tono: 'normal' },
        { cuando: 'Primera semana', titulo: 'Músculo, cerebro y tiroides', texto: 'Llega a los órganos. En promedio, empieza a notarse el efecto.', tono: 'normal' },
        { cuando: 'Cuatro semanas siguientes', titulo: 'Grasa, pulmón e hígado', texto: 'Se forma la gran reserva.', tono: 'alerta' },
        { cuando: 'Unas 10 semanas', titulo: 'Efecto completo', texto: 'En las arritmias de los ventrículos.', tono: 'bien' },
        { cuando: 'Después de suspender', titulo: 'Meses de salida', texto: 'Se vacía en el orden contrario.', tono: 'alerta' },
      ],
      fuente: 'revisión de Șorodoc y colaboradores [3] y ficha técnica [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Amiodarona más tos seca o falta de aire',
      texto: 'No se despacha un jarabe y ya. Se remite para valoración médica ese mismo día, aunque la dosis sea baja y la persona lleve años sin problemas.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Lo que la persona cuenta y lo que haces',
      alt: 'Falta de aire, visión que disminuye, desmayo o piel amarilla necesitan atención el mismo día; cansancio con frío o pérdida de peso, exámenes de tiroides pronto.',
      columnas: ['Lo que cuenta', 'Lo que sospechas', 'Qué haces'],
      filas: [
        ['Tos seca, se cansa más que antes', 'Daño del pulmón [1]', '**Valoración el mismo día.** Urgencias si le falta el aire en reposo.'],
        ['Ve borroso o ve menos', 'Lesión del nervio óptico [1]', '**Valoración el mismo día** y examen completo de los ojos.'],
        ['Se desmaya o tiene el pulso muy lento', 'Bloqueo del corazón [1]', '**Urgencias.**'],
        ['Piel u ojos amarillos, orina oscura', 'Daño del hígado [1]', '**Valoración el mismo día** y transaminasas.'],
        ['Adelgaza sin razón o vuelve la arritmia', 'Tiroides acelerada [3]', 'Contactar al médico ese día para pedir TSH y hormona libre.'],
        ['Cansancio, frío, aumento de peso', 'Tiroides lenta [1]', 'Contactar al médico para pedir TSH pronto.'],
        ['Halos alrededor de las luces', 'Depósitos en la córnea [1]', 'Explicar, y contarlo en el próximo control. Si ve menos, es otra fila.'],
      ],
      nota: 'La amiodarona no se suspende desde el mostrador. Reporta la sospecha al programa de farmacovigilancia de tu institución o al INVIMA.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Qué examen toca y cuándo',
      alt: 'Tiroides y transaminasas van antes de empezar y cada seis meses; radiografía, electrocardiograma y ojos se repiten según síntomas.',
      columnas: ['Examen', 'Antes de empezar', 'Durante', 'Al suspender'],
      filas: [
        ['TSH y hormona libre', 'Sí', '**Cada 6 meses**', 'Seguir varios meses; hasta 12 según la guía europea [2]'],
        ['Transaminasas', 'Sí', '**Cada 6 meses**', 'Según el caso'],
        ['Potasio', 'Sí, y corregirlo', 'Si toma diuréticos o tiene diarrea', 'No de rutina'],
        ['Radiografía de tórax', 'Sí', 'Si hay síntomas', 'Si hay síntomas'],
        ['Electrocardiograma', 'Sí', 'Si hay síntomas; cada año según una revisión [3]', 'Lo decide el médico'],
        ['Revisión de los ojos', 'Si ya tenía problemas de visión', 'Pronto, si cambia la visión', 'Si persisten los síntomas'],
      ],
      nota: 'Si los anticuerpos contra la tiroides salen positivos, una revisión propone mirar la TSH cada tres meses durante el primer año [2]. Confirma siempre con el protocolo de tu institución.',
      fuente: 'adaptado de la ficha técnica española [1]. El potasio durante el tratamiento, los ojos al inicio y las casillas sin cita son criterio de esta clase.',
    },
    {
      tipo: 'grafico', despuesDe: 6,
      titulo: 'El primer día es el más descuidado',
      alt: 'De cada cien personas que empezaron amiodarona, 58 tenían potasio, 43 tiroides, 21 radiografía, 15 electrocardiograma y solo 3 todos los exámenes.',
      eje: 'Personas con el examen hecho al comenzar, de cada 100.',
      barras: [
        { etiqueta: 'Electrolitos, como el potasio', valor: 58.3, rotulo: '58,3 %', tono: 'normal' },
        { etiqueta: 'Hígado', valor: 48.6, rotulo: '48,6 %', tono: 'normal' },
        { etiqueta: 'Tiroides', valor: 43.4, rotulo: '43,4 %', tono: 'normal' },
        { etiqueta: 'Radiografía de tórax', valor: 20.6, rotulo: '20,6 %', tono: 'alerta' },
        { etiqueta: 'Electrocardiograma', valor: 14.9, rotulo: '14,9 %', tono: 'alerta' },
        { etiqueta: 'Todos', valor: 3.1, rotulo: '3,1 %', tono: 'alto' },
      ],
      nota: 'Se contaron los exámenes hechos desde un mes antes hasta un mes después de la primera compra. Son datos de Israel: en Colombia puede ser distinto.',
      fuente: 'cohorte de 24.094 personas, 2013 a 2021 [5].',
    },
    {
      tipo: 'flujo', despuesDe: 6,
      titulo: 'Tres preguntas antes de entregar la caja',
      alt: 'Antes de entregar la amiodarona descartas señales de alarma, revisas la fecha de los exámenes y confirmas que no haya medicamentos nuevos.',
      preguntas: [
        { pregunta: '¿Tiene tos seca, falta de aire, visión borrosa, desmayos o piel amarilla?', respuestas: [
          { cuando: 'Sí', hacer: 'Remitir para valoración médica ese mismo día y avisar a quien la formuló.', tono: 'alto' },
          { cuando: 'No', hacer: 'Preguntar por la fecha de los últimos exámenes.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Se revisó la tiroides y el hígado en los últimos seis meses?', respuestas: [
          { cuando: 'No, o no sabe', hacer: 'Entregar, escribir una nota para el médico y acordar una fecha para los exámenes.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Preguntar qué medicamentos cambiaron desde la última vez.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Empezó o dejó algún medicamento?', respuestas: [
          { cuando: 'Sí', hacer: 'Revisar las interacciones antes de entregar.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Entregar, recordar el cuidado del sol y anotar el próximo control.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con la ficha técnica [1].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'A una mujer le suspendieron la amiodarona hace tres semanas. Pregunta si ya puede olvidarse de ella. ¿Qué le dices?',
      opciones: [
        { texto: 'Sí, a las tres semanas ya no queda nada en el cuerpo.', correcta: false, retro: 'Con una vida media de 20 a 100 días, a las tres semanas todavía queda buena parte guardada en los tejidos.' },
        { texto: 'Todavía no: sigue saliendo durante meses y hay que contarlo.', correcta: true, retro: 'Sus efectos y sus interacciones pueden continuar. Debe mencionarla en cada consulta y mantener el control de la tiroides.' },
        { texto: 'Depende del riñón: si funciona bien, ya la eliminó toda.', correcta: false, retro: 'El riñón casi no participa. Sale por la bilis y las heces, muy despacio.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 2,
      pregunta: 'Un hombre llevaba dos años con el ritmo controlado con amiodarona. Vuelven las palpitaciones y ha bajado cinco kilos sin dieta. ¿Qué piensas primero?',
      opciones: [
        { texto: 'Que se le aceleró la tiroides y hay que pedir una TSH.', correcta: true, retro: 'El regreso de la arritmia y la pérdida de peso son pistas de tirotoxicosis, aunque falten el temblor o el sudor.' },
        { texto: 'Que la dosis se quedó corta y conviene aumentarla pronto.', correcta: false, retro: 'Más amiodarona es más yodo. Antes de tocar la dosis hay que mirar la tiroides.' },
        { texto: 'Que dejó de tomarla y por eso regresaron los síntomas.', correcta: false, retro: 'Vale la pena preguntarlo, pero no explica los cinco kilos.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Practica con un paciente completo', texto: 'Un caso de fibrilación auricular con preguntas y la explicación de cada respuesta.', boton: 'Resolver el caso', ruta: '/casos-clinicos/fibrilacion-auricular' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de nivel avanzado sobre los medicamentos del corazón, con respuestas razonadas.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'La primera fórmula de doña Amparo',
    enunciado: 'Doña Amparo tiene 66 años. Hoy le formularon amiodarona por primera vez: 600 miligramos diarios durante ocho días y luego 200. Toma hidroclorotiazida. Trae exámenes de esta semana: TSH normal, anticuerpos contra la tiroides positivos, transaminasas normales y potasio de 3,1. Tiene electrocardiograma. No tiene radiografía de tórax.',
    pasos: [
      { titulo: 'Mira primero lo que puede hacer daño hoy', accion: 'El potasio está bajo. Llamas al médico antes de entregar la primera tableta.', porque: 'Con potasio bajo, el alargamiento del intervalo QT se vuelve más peligroso. La ficha pide corregirlo antes de empezar [1].' },
      { titulo: 'Busca la causa', accion: 'Le cuentas al médico que toma hidroclorotiazida y preguntas si la mantiene.', porque: 'Es un diurético que baja el potasio. Si sigue igual, el problema vuelve en pocas semanas.' },
      { titulo: 'Completa la foto inicial', accion: 'Pides que se ordene la radiografía de tórax.', porque: 'Si en un año aparece tos, habrá con qué comparar.' },
      { titulo: 'Escribe el calendario', accion: 'Propones TSH a los tres meses, y transaminasas a los seis.', porque: 'Los anticuerpos positivos aumentan el riesgo de hipotiroidismo. Por eso se vigila más de cerca durante el primer año [2].' },
      { titulo: 'Enseña lo que no puede esperar', accion: 'Le explicas tres alarmas: tos seca o falta de aire, cambios en la visión y desmayos. Hablas también del sol.', porque: 'Entre un control y otro, la única vigilancia es la de ella.' },
    ],
    conclusion: 'La dosis estaba bien. Lo que faltaba era el terreno: un potasio corregido, una radiografía y tres fechas anotadas. El médico cambió el diurético y la amiodarona empezó cuando el potasio llegó a lo normal.',
  },
  practica: {
    titulo: 'Don Rubén ya no la toma', objetivo: [1, 2, 4],
    enunciado: 'A don Rubén, de 63 años, le suspendieron la amiodarona hace dos meses, después de tres años. Hoy cuenta que duerme mal, que adelgazó cuatro kilos y que el corazón «se le dispara» por las tardes. Quiere algo natural para los nervios. Cuando le mencionas la amiodarona, responde: «Esa ya la dejé, no puede ser eso».',
    preguntas: ['¿Tiene razón en descartar la amiodarona?', '¿Qué órgano sospechas y qué examen lo aclara?', '¿Qué haces hoy?'],
    pistas: ['Recuerda cuánto tarda en vaciarse el tanque.', 'Peso que baja y corazón que se acelera: piensa en una glándula que usa yodo.', 'Un producto para los nervios puede tapar la pista y retrasar el examen.'],
    solucion: [
      '**No se puede descartar.** Con una vida media de hasta cien días, a los dos meses todavía queda medicamento en los tejidos [1].',
      '**La tiroides.** El hipertiroidismo puede aparecer varios meses después de suspender. Se aclara con TSH y hormona libre [1].',
      '**Hoy.** No le vendes nada para los nervios. Llamas a su médico, pides que lo valoren pronto y escribes en la nota la fecha en que dejó la amiodarona. Si hay dolor en el pecho, desmayo o falta de aire, va a urgencias.',
    ],
  },
  caso: {
    titulo: 'Una TSH un poco alta', objetivo: [3, 4],
    contexto: 'Nubia tiene 58 años y empezó amiodarona hace siete semanas. Trae su primer control: TSH de 7,8, cuando el máximo del laboratorio es 4,5. La hormona libre está normal. Se siente bien, sin frío ni cansancio, y su pulso es de 68. Leyó en internet que la pastilla «le dañó la tiroides» y quiere dejarla hoy.',
    pregunta: '¿Qué le propones?',
    opciones: [
      { texto: 'Suspender la amiodarona hoy mismo, porque la TSH ya salió del rango normal.', correcta: false, retro: 'El cambio puede ser pasajero, y la arritmia puede volver. Además, dejarla no arregla la TSH ese día.' },
      { texto: 'Empezar levotiroxina en dosis baja, para que la tiroides no se siga frenando.', correcta: false, retro: 'Sin síntomas y con la hormona libre normal, en los primeros tres meses se recomienda repetir antes de tratar [2].' },
      { texto: 'Seguir igual, avisar al médico y repetir TSH y hormona libre en unas semanas.', correcta: true, retro: 'En los primeros tres meses la TSH puede subir hasta 10 y volver sola. Se vigila, se explica y se repite [2].' },
      { texto: 'Tranquilizarla y esperar al control de los seis meses, que es el que corresponde.', correcta: false, retro: 'Un resultado alterado cambia el calendario. Esperar tanto puede dejar pasar un hipotiroidismo verdadero.' },
    ],
  },
  errores: [
    { error: 'Vender un jarabe para la tos a quien toma amiodarona, sin preguntar más.', correccion: 'Tos seca o cansancio nuevo obligan a pensar en el pulmón. Se remite ese mismo día [1].' },
    { error: 'Creer que con 200 miligramos al día ya no hay que hacer controles.', correccion: 'El riesgo baja con la dosis, pero no desaparece. El calendario es el mismo.' },
    { error: 'Dejar de vigilar la tiroides cuando se suspende el tratamiento.', correccion: 'El hipertiroidismo puede aparecer meses después [1]. Hay que anotar la fecha de la última tableta.' },
    { error: 'Empezar con el potasio bajo, «porque se corrige en el camino».', correccion: 'Se corrige antes de la primera dosis [1].' },
    { error: 'Alarmar a la persona porque ve halos alrededor de las luces.', correccion: 'Los depósitos en la córnea son muy frecuentes y reversibles. La alarma es ver menos o ver borroso [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué se usa una dosis de carga?', respuesta: 'Porque el medicamento se reparte en tejidos muy grandes, sobre todo en la grasa. Sin la carga, tardaría meses en alcanzar el efecto.' },
    { objetivo: 1, pregunta: '¿Se puede retirar la amiodarona con diálisis?', respuesta: 'No. Viaja unida a las proteínas de la sangre y está guardada en los tejidos.' },
    { objetivo: 2, pregunta: 'Arritmia controlada que regresa sin razón. ¿Qué órgano revisas?', respuesta: 'La tiroides. Puede ser una tirotoxicosis por amiodarona, aunque no haya otros síntomas.' },
    { objetivo: 3, pregunta: '¿Qué cinco cosas se miran antes de la primera tableta?', respuesta: 'Tiroides, enzimas del hígado, potasio, radiografía de tórax y electrocardiograma.' },
    { objetivo: 3, pregunta: '¿Qué se repite cada seis meses aunque la persona se sienta bien?', respuesta: 'La función de la tiroides y las transaminasas.' },
    { objetivo: 4, pregunta: 'Toma amiodarona y desde ayer ve borroso. ¿Puede esperar al control?', respuesta: 'No. Necesita valoración ese mismo día, porque hay que descartar una lesión del nervio óptico.' },
  ],
  resumen: [
    'La amiodarona **se guarda en los tejidos**. Su vida media va de 20 a 100 días, y sigue actuando meses después de suspenderla.',
    '**Tos seca o falta de aire** es daño del pulmón hasta que un médico lo descarte.',
    'La tiroides puede frenarse o acelerarse. Si **la arritmia regresa**, pide una TSH.',
    'Antes de empezar: tiroides, hígado, potasio, radiografía y electrocardiograma. **Cada seis meses**: tiroides e hígado.',
    'No se suspende desde el mostrador: se detecta, se explica y se remite.',
  ],
  referencias: [
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Trangorex 200 mg comprimidos [Internet]. Madrid: AEMPS; 2022 [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/48048/FT_48048.html', url: 'https://cima.aemps.es/cima/dochtml/ft/48048/FT_48048.html' },
    { cita: 'Nagesh S, Maiya S, Kunnath RDN. Amiodarone-Associated Thyroid Dysfunction: Current Evidence and a Practical Approach to Management. Indian Heart J. 2026;78(5):277-83.', url: 'https://doi.org/10.1016/j.ihj.2026.07.010' },
    { cita: 'Șorodoc V, Indrei L, Dobroghii C, Asaftei A, Ceasovschih A, Constantin M, et al. Amiodarone Therapy: Updated Practical Insights. J Clin Med. 2024;13(20):6094.', url: 'https://doi.org/10.3390/jcm13206094' },
    { cita: 'Yan J, Xu Y, Zhu Q. Case Report: Amiodarone-induced multi-organ toxicity. Front Cardiovasc Med. 2024;11:1401049.', url: 'https://doi.org/10.3389/fcvm.2024.1401049' },
    { cita: 'Frenkel A, Smadar Shneyour R, Shiloh A, Morad M, Shimoni-Rachmilev O, Dreiher J. Adherence to monitoring of patients treated with amiodarone: a nationwide study. Front Med (Lausanne). 2024;11:1408799.', url: 'https://doi.org/10.3389/fmed.2024.1408799' },
  ],
  keywords: [
    'amiodarona efectos secundarios', 'amiodarona vida media', 'amiodarona toxicidad pulmonar', 'amiodarona y tiroides',
    'monitorización de amiodarona', 'amiodarona exámenes de control', 'amiodarona TSH', 'amiodarona dosis de carga',
  ],
};
