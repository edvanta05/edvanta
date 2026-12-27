/**
 * Fuentes abiertas el 26-dic-2026.
 *
 * Texto en PubMed Central: Merino 2025 (factores de riesgo de torsades, seguimiento, tratamiento,
 * cifras de sotalol y amiodarona) y Sapkota 2026 (caso completo). Fichas técnicas en CIMA:
 * sotalol Sandoz, claritromicina Cinfa y Trangorex.
 *
 * Discrepancia: el consenso europeo dice que evitar un QTc de más de 525 ms y dosis de más de
 * 320 mg baja la frecuencia de torsades del 5 % a menos del 2 %; la ficha española habla de un 2 %
 * hasta 320 mg al día. La clase usa el rango y no una sola cifra.
 *
 * NO se abrieron: los insertos aprobados por el INVIMA ni crediblemeds.org.
 *
 * Los personajes y sus datos son inventados.
 */
export default {
  titulo: 'Proarritmia y prolongación del QT',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Cardiovascular. Ya conoces las clases de antiarrítmicos y sabes para qué sirve cada una. Hoy toca su lado oscuro: el mismo medicamento que ordena el ritmo puede desordenarlo. Vas a aprender a reconocer a quién le puede pasar, qué combinaciones lo provocan y qué puedes hacer desde donde trabajas. Casi todo esto se previene.' },
  objetivo: 'El objetivo de esta clase es que detectes a las personas con riesgo de torsades de pointes, reconozcas las combinaciones peligrosas y sepas qué proponer antes de que ocurra.',
  gancho: {
    titulo: 'Una receta para la neumonía',
    texto: 'Doña Edelmira tiene 78 años y vive en Sogamoso. Toma sotalol por una arritmia y furosemida para la hinchazón. Hace tres días le diagnosticaron una neumonía y le formularon claritromicina. Su hijo llega con la fórmula a las seis de la tarde, de afán, porque la señora está con fiebre. En la historia hay dos datos de la semana pasada: potasio de 3,3 y una función del riñón reducida, de 35. Todo lo que hay sobre el mostrador es correcto por separado. Junto, es otra cosa.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/qt-muy-largo-con-sotalol-y-amiodarona.webp', ancho: 750, alto: 714,
      alt: 'Dos electrocardiogramas de la misma persona: en el segundo, las ondas T están invertidas y el tramo de recarga es mucho más largo.',
      pie: 'Una mujer de 88 años que tomaba sotalol y recibió amiodarona en la vena, sin esperar a que el sotalol saliera. Arriba, el trazo al llegar. Abajo, seis horas después: el QT llegó a 626 milisegundos y las ondas T se invirtieron. Tuvo latidos anormales y lo manejaron acelerando su marcapasos. No alcanzó a hacer torsades.',
      credito: { fuente: 'Sapkota S, Balasubramanian A, Vishakh P, et al. Cureus. 2026;18(5):e108395, figura 1', url: 'https://doi.org/10.7759/cureus.108395', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/torsades-tras-ondansetron.webp', ancho: 627, alto: 326,
      alt: 'Electrocardiograma con latidos lentos y, después, ondas rápidas que crecen y se encogen girando alrededor de la línea.',
      pie: 'Esto es una torsades de pointes. Mira cómo las ondas giran alrededor de la línea, crecen y se encogen. Le pasó a una mujer de 60 años, con el corazón lento, dos horas después de una tableta de ondansetrón, un medicamento para el vómito. Se detuvo con magnesio en la vena. Ella no tomaba sotalol: la arritmia se ve igual, venga del medicamento que venga.',
      credito: { fuente: 'Patel E, Rosemond D, Afzal A. Clin Case Rep. 2019;7(8):1557–8, figura 1', url: 'https://doi.org/10.1002/ccr3.2251', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/qt-antes-y-despues-de-magnesio.webp', ancho: 578, alto: 370,
      alt: 'Dos electrocardiogramas de la misma persona: en el primero la recarga es más larga que en el segundo.',
      pie: 'La misma mujer de 19 años, en diálisis, antes y después. En el primer trazo su QT corregido era de 505 milisegundos, con el magnesio bajo. En el segundo bajó a 483. También le suspendieron dos medicamentos que alargan el QT, así que la mejoría no es solo del magnesio. Esto es lo que se busca al corregir las sales.',
      credito: { fuente: 'Umapathi KK, Lee S, Jacobson J, et al. Cureus. 2020;12(7):e9132, figura 1', url: 'https://doi.org/10.7759/cureus.9132', licencia: 'CC BY 3.0', cambios: 'Recorte: paneles A y B.' },
    },
  ],
  activacion: [
    { pregunta: '¿Qué parte del latido representa el intervalo QT?', respuesta: 'El tiempo que los ventrículos tardan en dispararse y volver a cargarse. Si la recarga se alarga, el QT se alarga.' },
    { pregunta: 'Si la claritromicina es un antibiótico, ¿por qué tendría que ver con el corazón?', respuesta: 'Porque también alarga la recarga. Sumada a un medicamento que ya lo hace, el riesgo se multiplica.' },
  ],
  objetivos: [
    'Explicar qué es la proarritmia y cómo se produce una torsades de pointes.',
    'Reconocer los factores que aumentan el riesgo en una persona concreta.',
    'Identificar las combinaciones de medicamentos que alargan el QT.',
    'Proponer medidas de prevención y reconocer una urgencia.',
  ],
  conceptos: [
    { icono: 'AlertTriangle', termino: 'Proarritmia', definicion: 'Arritmia nueva, o peor que la anterior, causada por un medicamento [1].' },
    { icono: 'LineChart', termino: 'Intervalo QT', definicion: 'Tramo del electrocardiograma que mide la carga y la recarga de los ventrículos. El QTc es ese valor corregido según la velocidad del corazón.' },
    { icono: 'Activity', termino: 'Torsades de pointes', definicion: 'Taquicardia de los ventrículos en la que las ondas giran alrededor de la línea. Puede parar sola o causar un paro [1].' },
    { icono: 'TestTube', termino: 'Hipopotasemia', definicion: 'Potasio bajo en la sangre, por debajo de 3,5. Alarga la recarga y favorece la torsades [1].' },
    { icono: 'Timer', termino: 'Efecto que crece al ir lento', definicion: 'Propiedad de medicamentos como el sotalol: su efecto es mayor cuando el corazón late despacio [1].' },
  ],
  mapa: {
    centro: 'Riesgo de torsades',
    ramas: [
      { titulo: 'La persona', icono: 'User', nodos: ['Más de 65 años', 'Mujer', 'QT largo de nacimiento', 'Desmayos previos'] },
      { titulo: 'El cuerpo hoy', icono: 'TestTube', nodos: ['Potasio o magnesio bajos', 'Vómito o diarrea', 'Riñón o hígado enfermos', 'Pulso lento'] },
      { titulo: 'Los medicamentos', icono: 'Pill', nodos: ['Antiarrítmicos', 'Macrólidos y quinolonas', 'Antipsicóticos', 'Antieméticos'] },
      { titulo: 'Qué hacer', icono: 'ShieldCheck', nodos: ['Electrocardiograma', 'Corregir las sales', 'Evitar la suma', 'Enseñar las alarmas'] },
    ],
  },
  secciones: [
    {
      titulo: 'El remedio que crea la enfermedad',
      parrafos: [
        'Proarritmia es una palabra incómoda y honesta. Significa que el medicamento que debía ordenar el ritmo causó una arritmia nueva, o empeoró la que había [1].',
        'Ya viste una forma en la clase anterior: la flecainida después de un infarto. Hoy vamos con la otra, la que más vas a encontrar en una droguería o en una sala de hospitalización. Tiene que ver con la recarga.',
        'Recuerda la fase tres. El potasio sale y la célula vuelve a estar lista. Si algo frena esa salida, la recarga se alarga. En el electrocardiograma, eso se ve como un **QT más largo**.',
        'Hasta ahí no hay arritmia. El peligro llega cuando la célula, mientras se recarga despacio, da un salto de más. Ese salto puede disparar una **torsades de pointes**: una taquicardia en la que las ondas giran y cambian de tamaño. A veces se quita sola. A veces no, y se vuelve un paro cardíaco.',
        'Lo importante es esto: **el QT largo es un aviso, no la enfermedad.** Es el momento en el que todavía se puede intervenir.',
        'Y hay una pieza más, fácil de pasar por alto: **la pausa**. Después de un latido adelantado, el corazón se toma un descanso. El latido que viene detrás encuentra la recarga todavía más larga de lo normal. Ahí es donde suele arrancar la torsades. Por eso un pulso lento, o unos latidos sueltos, no son un detalle en alguien que ya tiene el QT alargado.',
      ],
    },
    {
      titulo: 'Quién tiene más riesgo',
      parrafos: [
        'Dos personas con el mismo QT no corren el mismo peligro. El riesgo se arma sumando cosas. El consenso europeo las enumera [1]. Vamos por grupos.',
        'Primero, **lo que la persona trae**: tener más de 65 años, ser mujer, haber nacido con un QT largo, haberse desmayado antes o haber tenido una torsades. La edad y el sexo, solos, no contraindican nada. Obligan a vigilar más de cerca [1].',
        'Segundo, **cómo está el corazón**: una cicatriz, falla cardíaca, paredes gruesas o un pulso lento. Un pulso por debajo de 60 ya es una señal, sobre todo justo después de volver al ritmo normal [1].',
        'Tercero, **cómo está el cuerpo hoy**: potasio por debajo de 3,5, magnesio bajo, calcio bajo, riñón o hígado enfermos, tiroides lenta. Aquí entran el vómito, la diarrea, el sudor por fiebre y los diuréticos [1].',
        'Cuarto, **lo que toma**: medicamentos que alargan el QT, diuréticos e interacciones entre ellos [1].',
        'Mira otra vez a Edelmira. Tiene 78 años, es mujer, su potasio está en 3,3, su riñón funciona poco, toma un diurético, tiene fiebre y toma sotalol. Cuenta: no es un factor. Son siete.',
      ],
    },
    {
      titulo: 'Las sumas que hay que evitar',
      parrafos: [
        'Casi nunca es un solo medicamento. Es la suma. Y la suma ocurre entre especialidades distintas, porque cada médico ve una parte.',
        'Entre los antiarrítmicos, el **sotalol** es el que más preocupa. La ficha española dice que, hasta 320 miligramos al día, cerca de **2 de cada 100 personas** tienen una arritmia grave, y que esa cifra sube con dosis mayores [2]. El consenso europeo lo cuenta distinto: evitar las dosis altas y los QT muy largos baja la frecuencia del 5 por ciento a menos del 2 [1].',
        'La **amiodarona** es la excepción curiosa. Alarga el QT, pero su riesgo de torsades es **menor del 1 por ciento** [1]. Por eso se puede continuar con un QT alargado, aunque no por encima de 550 milisegundos y sin otros factores encima [1].',
        'Fuera del corazón están los sospechosos de siempre. Macrólidos como la **claritromicina**, quinolonas, antipsicóticos, algunos antidepresivos y antieméticos como el ondansetrón. La ficha de la claritromicina es clara: **no se usa en quien tuvo torsades, una arritmia de los ventrículos o un QT largo, ni con el potasio bajo** [3].',
        'El caso de la imagen muestra otra suma, menos obvia. A una mujer de 88 años que tomaba sotalol le pusieron amiodarona en la vena sin esperar a que el primero saliera del cuerpo. En seis horas su QT llegó a 626 milisegundos [4]. Dos antiarrítmicos buenos, uno encima del otro.',
      ],
    },
    {
      titulo: 'Lo que sí se puede medir y corregir',
      parrafos: [
        'La buena noticia es que casi todos los factores de la lista se pueden mirar. Y varios se arreglan.',
        'El **electrocardiograma** es el primero. Después de empezar un antiarrítmico, se repite pronto: en la primera semana, y antes con los de clase III [1]. Con sotalol, el consenso aconseja mantener el QTc por debajo de 500 milisegundos [1].',
        'Las **sales** son lo más corregible de todo. El potasio y el magnesio se miden y se reponen. En quien toma sotalol se vigilan de forma rutinaria, junto con la creatinina [1]. Un potasio de 3,3 no es un detalle de laboratorio: es una parte del riesgo que se puede quitar hoy.',
        'La **dosis según el riñón** es otra pieza. El sotalol se elimina por ahí, y su ficha indica reducirlo cuando la función renal baja, con esquemas distintos según cuánto [2]. Con un valor de 35, la dosis de siempre puede ser demasiada.',
        'Vale la pena también revisar el **pulso**. Con los medicamentos que actúan más cuando el corazón va despacio, una bradicardia no es solo un número bajo: es parte del riesgo [1]. Tomarle el pulso a la persona en el mostrador toma menos de un minuto y da un dato que muchas veces nadie tiene.',
        'Y está lo que no cuesta nada: **enseñar**. El consenso pide que la persona sepa avisar cuando le formulen algo nuevo, y que sepa que la diarrea, el vómito, el sudor por fiebre o un diurético nuevo pueden bajarle el potasio [1]. Edelmira tiene fiebre y un diurético. Ya está en esa frase.',
      ],
    },
    {
      titulo: 'Cuando ya está pasando',
      parrafos: [
        'Supongamos que no se previno. ¿Cómo se ve? Las señales son pocas y hay que tomarlas en serio: **desmayo, casi desmayo, palpitaciones nuevas o mareo fuerte** [1].',
        'Si alguien te dice por teléfono que se le «fue la luz» un momento, o que sintió el corazón como un pájaro, la respuesta no es cambiar una tableta. Es ir a urgencias ese mismo día, con todas las cajas.',
        'En el hospital el tratamiento tiene pasos conocidos. Se **suspenden todos los medicamentos que alargan el QT**. Se pone **magnesio en la vena**. Se corrigen el potasio, el magnesio y el calcio. Si la arritmia no se detiene, se hace cardioversión eléctrica [1].',
        'A veces se acelera el corazón a propósito, con un marcapasos. Suena contrario a la intuición, pero tiene lógica: al ir más rápido, la recarga se acorta y desaparece la pausa que dispara la torsades. Eso hicieron con la mujer de 88 años: subieron su marcapasos de 60 a 80 por minuto y los latidos anormales cesaron [4].',
        'Volvamos a Sogamoso. No entregas la claritromicina. Llamas al médico y le dices tres cosas: toma sotalol, el potasio está en 3,3 y el riñón en 35. Preguntas si hay otro antibiótico para esa neumonía, y si pueden medirle el potasio y tomarle un electrocardiograma hoy. Al hijo le explicas que no le estás negando el tratamiento de su mamá: estás evitando que una neumonía se convierta en un paro. Le pides que, si ella se desmaya o se siente desvanecer, la lleve a urgencias sin esperar la llamada.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Los factores que se suman',
      alt: 'El riesgo de torsades se arma con lo que la persona trae, cómo está su corazón, sus sales y sus medicamentos.',
      columnas: ['Grupo', 'Qué buscar', '¿Se puede cambiar?'],
      filas: [
        ['La persona', 'Más de 65 años, mujer, QT largo de nacimiento, desmayos o torsades previas', 'No, pero obliga a vigilar'],
        ['El corazón', 'Infarto previo, falla cardíaca, paredes gruesas, pulso bajo', 'En parte'],
        ['El cuerpo hoy', 'Potasio menor de 3,5; magnesio o calcio bajos; riñón o hígado enfermos; tiroides lenta; vómito o diarrea', '**Sí, casi siempre**'],
        ['Los medicamentos', 'Antiarrítmicos, macrólidos, quinolonas, antipsicóticos, antieméticos, diuréticos', '**Sí, muchas veces**'],
      ],
      fuente: 'consenso europeo de antiarrítmicos, 2025 [1].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'Un desmayo no se estudia la próxima semana',
      texto: 'Desmayo, casi desmayo o palpitaciones nuevas en alguien que toma un medicamento que alarga el QT: urgencias el mismo día, con todas las cajas. No se espera al control.',
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Qué se vigila con cada uno',
      alt: 'Con sotalol, QTc por debajo de 500 y control del riñón y las sales; con amiodarona, no pasar de 550 y controles cada seis meses.',
      columnas: ['Medicamento', 'Riesgo de torsades', 'Límite de QTc', 'Qué más se controla'],
      filas: [
        ['Sotalol', 'Alrededor del 2 % en las dosis habituales, y más con dosis altas [1,2]', 'Por debajo de **500 ms**', 'Creatinina, potasio y magnesio; dosis según el riñón'],
        ['Amiodarona', 'Menos del 1 % [1]', 'No pasar de **550 ms**', 'Potasio y magnesio dos veces al año; tiroides e hígado'],
        ['Dofetilida', 'Depende de la dosis y del QT [1]', 'Por debajo de 500 ms', 'Creatinina, potasio y magnesio'],
      ],
      nota: 'Los límites son del consenso europeo. La decisión siempre es del médico tratante.',
      fuente: 'consenso europeo [1] y ficha técnica del sotalol [2].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5,
      titulo: 'De la prevención al tratamiento',
      alt: 'Antes de empezar se miden QT y sales; en la primera semana se repite el electrocardiograma; ante un desmayo se va a urgencias; allí se suspenden los medicamentos y se pone magnesio.',
      hitos: [
        { cuando: 'Antes de empezar', titulo: 'Foto inicial', texto: 'Electrocardiograma, potasio, magnesio y función del riñón.', tono: 'bien' },
        { cuando: 'Primera semana', titulo: 'Repetir el trazo', texto: 'Con los de clase III se mira antes y se compara con el inicial.', tono: 'normal' },
        { cuando: 'Cada vez que llega algo nuevo', titulo: 'Revisar la suma', texto: 'Un antibiótico o un antiemético pueden cambiar todo el panorama.', tono: 'alerta' },
        { cuando: 'Si hay desmayo', titulo: 'Urgencias', texto: 'Ese mismo día, sin tomar otra dosis y con todas las cajas.', tono: 'alto' },
        { cuando: 'En el hospital', titulo: 'Tratamiento', texto: 'Suspender lo que alarga el QT, magnesio en la vena, corregir las sales.', tono: 'alto' },
      ],
      fuente: 'consenso europeo de antiarrítmicos, 2025 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Llega una fórmula que alarga el QT',
      alt: 'Primero se descartan síntomas de alarma, luego se busca otro medicamento que alargue el QT y después el potasio y el riñón.',
      preguntas: [
        { pregunta: '¿Tiene desmayos, casi desmayos o palpitaciones nuevas?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias hoy, con todas las cajas.', tono: 'alto' },
          { cuando: 'No', hacer: 'Revisar la lista completa de medicamentos.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Toma ya otro medicamento que alargue el QT?', respuestas: [
          { cuando: 'Sí', hacer: 'Llamar a quien formuló y proponer una alternativa.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Preguntar por el potasio y el riñón.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿El potasio está bajo, hay vómito, diarrea, fiebre o un diurético nuevo?', respuestas: [
          { cuando: 'Sí', hacer: 'Pedir que midan y corrijan las sales antes de seguir.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Entregar, enseñar las alarmas y confirmar el próximo electrocardiograma.', tono: 'bien' },
        ] },
      ],
      fuente: 'elaborado con el consenso europeo [1] y las fichas técnicas [2,3].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 2,
      pregunta: 'Dos personas toman el mismo medicamento que alarga el QT. ¿Cuál tiene más riesgo de torsades?',
      opciones: [
        { texto: 'Un hombre de 40 años, sano, con potasio normal.', correcta: false, retro: 'Tiene menos factores. Igual se le hace su electrocardiograma de control.' },
        { texto: 'Una mujer de 80 años con diarrea hace tres días y un diurético.', correcta: true, retro: 'Edad, sexo, pérdida de sales y diurético se suman. Lo bueno es que el potasio se puede corregir hoy.' },
        { texto: 'Las dos corren el mismo riesgo, porque el medicamento es el mismo.', correcta: false, retro: 'El riesgo no está solo en la tableta. Está en quien la toma y en cómo está hoy.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Alguien con sotalol te cuenta que ayer se le «fue la luz» por unos segundos, estando sentado. Hoy se siente bien. ¿Qué haces?',
      opciones: [
        { texto: 'Le dices que tome más líquido y que lo comente en su control del mes.', correcta: false, retro: 'Un desmayo en alguien con sotalol puede ser la primera torsades. No espera un mes.' },
        { texto: 'Le sugieres saltarse la dosis de hoy y observar.', correcta: false, retro: 'Saltar una dosis por su cuenta no resuelve nada y deja la arritmia de base sin control.' },
        { texto: 'Lo remites hoy mismo a urgencias, con todas sus cajas de medicamentos.', correcta: true, retro: 'Necesita electrocardiograma y sales en la sangre. Sentirse bien ahora no descarta que vuelva a ocurrir.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Revisa la claritromicina', texto: 'Interacciones y contraindicaciones de uno de los antibióticos que más alargan el QT.', boton: 'Consultar la ficha', ruta: '/vademecum/claritromicina' },
    { titulo: 'Mide lo que ya sabes', texto: 'Preguntas de nivel avanzado sobre los medicamentos del corazón, con respuestas razonadas.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-farmacologia-cardiovascular' },
  ],
  ejemploResuelto: {
    titulo: 'La llamada que evitó una torsades',
    enunciado: 'Trabajas en una droguería de barrio. Llega la fórmula de doña Edelmira: claritromicina por diez días. Su hijo trae también las cajas del sotalol y la furosemida, y una copia de exámenes de la semana pasada con potasio de 3,3 y función renal de 35. Son las seis de la tarde.',
    pasos: [
      { titulo: 'Reconoce la suma', accion: 'Anotas que el sotalol y la claritromicina alargan los dos el intervalo QT.', porque: 'La ficha de la claritromicina desaconseja ese escenario, y más con el potasio bajo [3].' },
      { titulo: 'Cuenta los factores', accion: 'Edad, sexo, potasio bajo, riñón reducido, diurético y fiebre.', porque: 'El riesgo de torsades se construye sumando [1].' },
      { titulo: 'Mira la dosis del sotalol', accion: 'Preguntas cuánto toma y revisas si se ajustó a su función renal.', porque: 'Se elimina por el riñón y su ficha indica reducir la dosis cuando baja [2].' },
      { titulo: 'Llama antes de entregar', accion: 'Cuentas en tres frases el sotalol, el potasio y el riñón, y preguntas por otro antibiótico.', porque: 'La decisión es del médico, pero necesita estos datos para tomarla.' },
      { titulo: 'Deja instrucciones claras', accion: 'Explicas al hijo las señales de alarma y la importancia del control del potasio.', porque: 'Entre una consulta y otra, la familia es quien vigila [1].' },
    ],
    conclusion: 'No hiciste un diagnóstico ni cambiaste un tratamiento. Pusiste tres datos juntos en la cabeza de quien podía decidir.',
  },
  practica: {
    titulo: 'El antiemético de la noche', objetivo: [3, 4],
    enunciado: 'Jairo tiene 71 años y toma amiodarona desde hace un año. Lleva dos días con vómito y diarrea. En urgencias le pusieron ondansetrón y lo mandaron a casa con tabletas del mismo medicamento. Su hija te llama porque él está pálido y ya casi no orina.',
    preguntas: ['¿Qué dos riesgos se están sumando aquí?', '¿Qué examen pedirías hoy?', '¿Qué le dices a la hija?'],
    pistas: ['Piensa en el medicamento nuevo y en lo que el vómito le hace al cuerpo.', 'No es solo el electrocardiograma.', 'La deshidratación también importa.'],
    solucion: [
      '**Dos medicamentos que alargan el QT y una pérdida de sales.** La amiodarona y el ondansetrón se suman, y el vómito con diarrea baja el potasio y el magnesio [1].',
      '**Electrocardiograma, potasio, magnesio y función del riñón.** Si no orina, el riñón ya está sufriendo, y eso empeora todo.',
      '**Que lo lleve hoy a urgencias**, con todas las cajas, sin darle otra dosis de ondansetrón hasta que lo valoren. Le explicas que no está exagerando: la combinación de vómito, diarrea y estos dos medicamentos puede alterar el ritmo del corazón.',
    ],
  },
  caso: {
    titulo: 'Un QT de 510 en alguien que se siente bien', objetivo: [2, 3],
    contexto: 'Hermelinda tiene 69 años y toma sotalol hace cuatro meses. Viene por un control de rutina y trae un electrocardiograma de ayer con un QTc de 510 milisegundos. No ha tenido desmayos, mareos ni palpitaciones. Su potasio, de la misma fecha, está en 3,4. Tiene cita con el cardiólogo en seis semanas.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Nada especial, porque no tiene síntomas y ya tiene cita con el cardiólogo.', correcta: false, retro: 'El QT largo es el aviso previo a los síntomas. Esperar seis semanas desperdicia ese aviso.' },
      { texto: 'Le dices que suspenda el sotalol hasta la cita.', correcta: false, retro: 'Suspenderlo de golpe puede empeorar su arritmia y su angina. No se decide en el mostrador.' },
      { texto: 'Contactas al médico: el QTc pasa de 500 y el potasio está bajo.', correcta: true, retro: 'Con sotalol se busca mantener el QTc por debajo de 500 [1]. El potasio bajo es corregible y suma riesgo.' },
      { texto: 'Le recomiendas comer más banano y repetir los exámenes dentro de un mes.', correcta: false, retro: 'La dieta no reemplaza una medición ni un ajuste. Y un mes es demasiado con ese trazo.' },
    ],
  },
  errores: [
    { error: 'Mirar solo el medicamento nuevo.', correccion: 'El riesgo nace de la suma. Se revisa toda la lista, también lo comprado sin fórmula.' },
    { error: 'Tratar un potasio de 3,3 como un dato menor.', correccion: 'Es uno de los factores que más se puede corregir, y en horas.' },
    { error: 'Usar la misma dosis de sotalol sin mirar el riñón.', correccion: 'Se elimina por ahí, y su ficha indica reducirla cuando la función renal baja [2].' },
    { error: 'Creer que sin síntomas no hay riesgo.', correccion: 'El QT largo no se siente. Por eso se mide.' },
    { error: 'Pensar que la amiodarona no alarga el QT porque «es la más segura».', correccion: 'Sí lo alarga. Su riesgo de torsades es menor, pero no se pasa de 550 milisegundos [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué es una torsades de pointes?', respuesta: 'Una taquicardia de los ventrículos con ondas que giran alrededor de la línea. Puede parar sola o causar un paro.' },
    { objetivo: 2, pregunta: 'Menciona tres factores de riesgo corregibles.', respuesta: 'Potasio bajo, magnesio bajo y la suma de medicamentos que alargan el QT.' },
    { objetivo: 2, pregunta: '¿Por qué el pulso lento aumenta el riesgo?', respuesta: 'Porque la recarga se alarga más y aparecen pausas que disparan la arritmia.' },
    { objetivo: 3, pregunta: 'Nombra tres grupos de medicamentos que alargan el QT.', respuesta: 'Macrólidos como la claritromicina, quinolonas y antipsicóticos. También antieméticos como el ondansetrón.' },
    { objetivo: 3, pregunta: '¿Qué límite de QTc se busca con sotalol?', respuesta: 'Por debajo de 500 milisegundos.' },
    { objetivo: 4, pregunta: '¿Cómo se trata una torsades en el hospital?', respuesta: 'Se suspende lo que alarga el QT, se pone magnesio en la vena y se corrigen las sales. Si no cede, cardioversión.' },
  ],
  resumen: [
    'La proarritmia es una arritmia causada por el medicamento. El **QT largo** es su aviso.',
    'El riesgo se **suma**: la persona, su corazón, sus sales y sus medicamentos.',
    'El **potasio y el magnesio bajos** son lo más fácil de corregir, y de los que más pesan.',
    'Un antibiótico o un antiemético pueden cambiar todo el panorama. Revisa la lista completa.',
    'Un **desmayo** va a urgencias el mismo día. En el hospital: suspender, magnesio y corregir las sales.',
  ],
  referencias: [
    { cita: 'Merino JL, Tamargo J, Blomström-Lundqvist C, Boriani G, Crijns HJGM, Dobrev D, et al. Practical compendium of antiarrhythmic drugs: a clinical consensus statement of the European Heart Rhythm Association of the European Society of Cardiology. Europace. 2025;27(8):euaf076.', url: 'https://doi.org/10.1093/europace/euaf076' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Sotalol Sandoz 80 mg comprimidos EFG [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/89413/FT_89413.html', url: 'https://cima.aemps.es/cima/dochtml/ft/89413/FT_89413.html' },
    { cita: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica: Claritromicina Cinfa 500 mg comprimidos recubiertos con película EFG [Internet]. Madrid: AEMPS [citado 26 dic 2026]. Disponible en: https://cima.aemps.es/cima/dochtml/ft/67639/FT_67639.html', url: 'https://cima.aemps.es/cima/dochtml/ft/67639/FT_67639.html' },
    { cita: 'Sapkota S, Balasubramanian A, Vishakh P, Ruck L, Siddiqui T. When Rhythm Control Backfires: A Case of Severe QT Prolongation and Polymorphic Ventricular Tachycardia Following Dual Antiarrhythmic Therapy. Cureus. 2026;18(5):e108395.', url: 'https://doi.org/10.7759/cureus.108395' },
  ],
  keywords: ['proarritmia', 'prolongación del QT', 'torsades de pointes', 'sotalol y QT', 'claritromicina y QT', 'hipopotasemia y arritmia', 'QTc', 'interacciones que alargan el QT'],
};
