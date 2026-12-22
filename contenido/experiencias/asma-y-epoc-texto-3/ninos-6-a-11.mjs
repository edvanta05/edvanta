/**
 * El caso de Saray Lucía, su mamá Yuranis y su hermana es ficticio.
 *
 * Fuentes abiertas el 22-dic-2026, desde PubMed y PubMed Central:
 *   texto completo: resumen oficial de GINA 2026 publicado en AJRCCM (Reddel
 *     2026), con su figura 5 (niños de 6 a 11 años), su figura 8 (crisis) y su
 *     tabla 2. El informe completo de GINA no se abrió.
 * Solo resumen: Hatter 2025 (CARE), Bisgaard 2006, Kelly 2012, Zar 1999, Cates
 *   2013, Amagasa 2025, Lo 2023 y Pantano-Jimenez 2026.
 * De De Rose 2022 (caso 2, un niño de 10 años) y Au 2024 (espaciador) se usan una
 *   figura, su leyenda y la descripción, leídas en PubMed Central.
 *
 * Dosis: el inhalador de esta edad es budesonida-formoterol 80/4,5 µg LIBERADOS,
 * que son 100/6 µg MEDIDOS (tabla 2 de GINA). En CARE se usaron dos disparos de
 * 50/3 µg medidos, o sea 100/6 por cada alivio.
 *
 * Lo que no está resuelto: GINA dice que no se sabe si, en el paso 2, el alivio
 * a necesidad con corticoide y formoterol iguala al corticoide diario. Y la
 * comparación entre esquemas de corticoide oral tiene certeza baja o muy baja.
 *
 * Cálculos propios: 8 × 4,5 = 36 µg liberados; 8 × 6 = 48 µg medidos;
 * 1 + 1 fijas + 5 extra = 7; 4 disparos × 100 µg = 400 µg de salbutamol.
 */
import { GINA, CARE, BISGAARD, LO, PANTANO, KELLY, ZAR, CATES, AMAGASA } from './fuentes.mjs';

export default {
  titulo: 'Asma en niños de 6 a 11 años: pasos de tratamiento, crisis y dispositivos',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: '¡Qué bueno verte de nuevo! Bienvenida, bienvenido al Curso de Farmacoterapia del Asma y la EPOC. Hoy la paciente mide un metro con veinte, tiene los cordones sueltos y contesta ella misma si la dejas. En pediatría hay dos conversaciones a la vez: una con quien respira y otra con quien decide. Vamos a aprender a tener las dos.' },
  objetivo: 'El objetivo de esta clase es que sepas qué recibe un niño de 6 a 11 años con asma en cada paso, qué se hace en una crisis y cómo se usa un espaciador, y que puedas conversar con una mamá asustada sin asustarla más.',
  gancho: {
    titulo: 'El inhalador heredado',
    texto: 'En Bahía Solano, Yuranis vende pescado y cría dos hijas con asma. A la mayor, de quince años, le va bien con budesonida y formoterol. Saray Lucía, la de ocho, tose todas las noches desde que empezó a llover. «Le estoy dando el de la hermana», te cuenta Yuranis, tranquila. «Igual que el uniforme. Le queda grande, pero ahí va creciendo». Saray Lucía levanta la vista de sus cordones y corrige: «A mí el uniforme se me cae».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/contigo-madre-e-hija-con-tableta.webp', ancho: 1440, alto: 811,
      alt: 'Una madre y su hija miran juntas una tableta sobre la mesa de la casa, junto a un organizador de medicamentos.',
      pie: 'El tratamiento de un niño lo sostiene su familia. Si a la familia nadie le explica, se queda en la caja.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/radiografia-de-nino-en-crisis-de-asma.webp', ancho: 756, alto: 802,
      alt: 'Radiografía del tórax de un niño, de frente. En la parte baja del pulmón que queda a la derecha de la imagen hay una zona más blanca y borrosa.',
      pie: 'Un niño de 10 años en una crisis que no lo dejaba hablar. Tenía asma diagnosticada y solo recibía broncodilatador cuando lo necesitaba. La zona borrosa, en la base del pulmón izquierdo, se leyó primero como neumonía. No tenía fiebre ni se halló infección. La ecografía mostró partes del pulmón que se habían quedado sin aire. Es un solo caso, y muestra por qué el alivio solo no basta.',
      credito: { fuente: 'De Rose C, Miceli Sopo S, Valentini P, et al. Medicines (Basel). 2022;9(2):11, figura 2', url: 'https://doi.org/10.3390/medicines9020011', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/espaciador-con-valvulas-paso-a-paso.webp', ancho: 744, alto: 349,
      alt: 'Dos dibujos de un espaciador con válvulas verdes. En el primero, el disparo llena la cámara de puntos naranjas y las válvulas están cerradas. En el segundo, una persona toma aire, una válvula se abre y los puntos entran a la boca.',
      pie: 'La sala de espera, por dentro. En ii, el disparo entra a la cámara y las válvulas están cerradas: el medicamento, los puntos naranjas, espera. En iii, la persona toma aire, se abre la válvula del medio y la nube pasa a la boca. Es un prototipo de investigación llamado Spiromni, que además mide el soplo. Los espaciadores con válvula de la farmacia comparten la idea de la espera, no todas las piezas.',
      credito: { fuente: 'Au CY, Koh KJX, Lim HF, et al. Bioengineering (Basel). 2024;11(6):552, figura 2', url: 'https://doi.org/10.3390/bioengineering11060552', licencia: 'CC BY 4.0', cambios: 'Recorte: solo los dibujos ii y iii. Rótulos explicados en el pie.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si a un niño le queda grande la camisa, ¿basta con que use solo una manga?',
      respuesta: 'Claro que no. La prenda se cortó con otras medidas. Con los inhaladores pasa igual: el de un niño de ocho años no es «medio» inhalador de adulto.',
    },
    {
      pregunta: '¿Qué crees que asusta más a una familia: el asma o el inhalador?',
      respuesta: 'Muchas veces, el inhalador. En un estudio en Bogotá, varios cuidadores temían que sus hijos se volvieran adictos. Si no preguntas, ese miedo decide por ti.',
    },
  ],
  objetivos: [
    'Describir los pasos del tratamiento entre los 6 y los 11 años.',
    'Reconocer la presentación y la señal de alarma que corresponden a esta edad.',
    'Clasificar una crisis y nombrar el tratamiento inicial.',
    'Enseñar el uso del espaciador y qué hacer si no hay uno comercial.',
    'Responder con datos los miedos sobre crecimiento, adicción y montelukast.',
  ],
  conceptos: [
    { icono: 'Users', termino: 'De 6 a 11 años', definicion: 'Grupo con su propia tabla en GINA. No se le aplican los pasos de los adultos ni los de los menores de 6 [1].' },
    { icono: 'Wind', termino: 'Espaciador', definicion: 'Cámara que se pone entre el inhalador presurizado y la boca. Guarda la nube unos segundos y le quita prisa a la respiración.' },
    { icono: 'ClipboardCheck', termino: 'PRAM', definicion: 'Puntaje de 0 a 12 que mide la gravedad de una crisis en niños con signos que se ven y se oyen. GINA pide usar un puntaje así hasta los 17 años [1].' },
    { icono: 'Flame', termino: 'Crisis', definicion: 'Empeoramiento que necesita más que el tratamiento de siempre. Lo grave se ve en cómo habla, cómo respira y cuánto oxígeno lleva.' },
    { icono: 'AlertTriangle', termino: 'Señal de las ocho', definicion: 'En un niño de 6 a 11 años, necesitar más de 8 inhalaciones de budesonida con formoterol en un día obliga a buscar atención [1].' },
  ],
  mapa: {
    centro: 'Asma de los 6 a los 11',
    ramas: [
      { titulo: 'Siempre', icono: 'ShieldCheck', nodos: ['Algo de corticoide inhalado', 'Nunca salbutamol solo'] },
      { titulo: 'Los pasos', icono: 'Layers', nodos: ['1: alivio con corticoide', '2: corticoide diario bajo', '3: tres opciones', '4 y 5: especialista'] },
      { titulo: 'La crisis', icono: 'Flame', nodos: ['¿Habla en frases?', 'Oxígeno', 'Salbutamol con espaciador', 'Corticoide oral'] },
      { titulo: 'El aparato', icono: 'Wind', nodos: ['Agitar antes de cada disparo', 'De a un disparo', 'Botella sellada, si no hay otro'] },
      { titulo: 'La familia', icono: 'Users', nodos: ['Miedo a la adicción', 'Crecimiento', 'Montelukast y ánimo'] },
    ],
  },
  secciones: [
    {
      titulo: 'El uniforme de la hermana',
      parrafos: [
        'Yuranis no está siendo descuidada. Su razonamiento tiene lógica: es la misma enfermedad, el mismo remedio y la misma casa. Le falta un dato que nadie le dio.',
        'El inhalador de la hermana libera ciento sesenta microgramos de budesonida en cada inhalación. El que corresponde entre los seis y los once años **libera ochenta**, con los mismos cuatro coma cinco de formoterol. En dosis medida, la que se cuenta antes de salir del aparato, son cien y seis [1]. También cambia la alarma. En la hermana suena al pasar de doce inhalaciones en un día. **En Saray Lucía, al pasar de ocho** [1].',
        'Los niños tienen su propia tabla porque tienen su propia evidencia. Hay menos estudios que en adultos, y algunas casillas están llenas con lo mejor que se tiene, no con certezas. Cuando una familia pregunta «¿y eso está probado en niños?», la respuesta honesta cambia según el paso.',
      ],
    },
    {
      titulo: 'Los pasos, con sus huecos',
      parrafos: [
        'Hay una regla que no cambia. **Todo niño con asma de esta edad recibe corticoide inhalado, y ninguno se queda solo con salbutamol** [1].',
        'En el **paso 1**, cuando los síntomas son pocos, el corticoide va dentro del alivio. Esto es nuevo. En 2025 se publicó un ensayo con trescientos sesenta niños de cinco a quince años con asma leve. Con budesonida y formoterol a necesidad tuvieron casi la mitad de los ataques que con salbutamol [2]. En el **paso 2** se prefiere un corticoide en dosis baja todos los días. Aquí está el hueco: todavía no se sabe si el alivio a necesidad lo iguala a esta edad [1].',
        'En el **paso 3** hay tres caminos igual de válidos. Corticoide diario en dosis media, corticoide en dosis baja con un broncodilatador largo, o MART con una inhalación al día y otra cuando la necesite. El último tiene un estudio llamativo: con MART hubo ocho crisis por cada cien niños en un año, contra veintiocho y cuarenta con las otras dos opciones [3]. Si el primero que se intenta no funciona, se revisa la técnica y se prueba otro antes de subir [1].',
        'En el **paso 4**, MART pasa a dos inhalaciones fijas al día, o se usa una combinación en dosis media, y conviene que lo vea un especialista. En el **paso 5** lo tiene que ver, y ya no se recomienda MART [1].',
        'Queda el montelukast, esa tableta masticable que a las familias les encanta porque no es un inhalador. Sirve menos, y puede causar pesadillas, irritabilidad, tristeza o ideas de hacerse daño. Los estudios no se ponen de acuerdo en cuánto aumenta el riesgo [4]. GINA es clara en lo que hay que hacer: **avisarle a la familia antes de empezar** [1].',
      ],
    },
    {
      titulo: 'Lo que Yuranis no preguntó',
      parrafos: [
        'Le ofreces una silla y le haces la pregunta que casi nadie hace. «¿Qué es lo que más le preocupa de este tratamiento?». Mira a la niña y baja la voz. «Que se me envicie. Y que no crezca».',
        'No es la única. En Bogotá reunieron a dieciséis cuidadores de niños con asma. Aparecieron el miedo a la adicción, el de usar inhalador toda la vida y la duda entre el remedio y la planta medicinal [5].',
        'Empieza por la adicción. El inhalador no produce dependencia. Si el niño lo pide, es porque le falta el aire, igual que pide agua cuando tiene sed. Pedirlo mucho no es vicio. Es una señal de que el asma está mal controlada.',
        'Lo del crecimiento merece un dato, no un «tranquila». Hay un efecto y es pequeño. En un estudio que siguió a niños hasta la edad adulta, quienes recibieron budesonida durante varios años terminaron midiendo **un poco más de un centímetro menos** [6]. Se perdió en los primeros años y no se fue acumulando. Por eso se mide la talla al menos una vez al año y se busca la dosis más baja que funcione [1]. El asma sin control, y la prednisona repetida, tampoco dejan crecer tranquilo a nadie.',
        'Yuranis hace una cuenta con los dedos. «Un centímetro», dice. «Por dormir». Saray Lucía opina que ella ya es alta.',
      ],
    },
    {
      titulo: 'La noche del jueves',
      parrafos: [
        'Dos días después llueve sin parar y no ha llegado la cita. A las once de la noche entran al puesto de salud. Saray Lucía está sentada, inclinada hacia adelante. Habla en pedacitos: «Mami… dile que… no puedo dormir».',
        'Antes de tocar un aparato, el equipo mira cuatro cosas: cómo habla, cómo respira, cuánto oxígeno lleva y qué dice el puntaje. Con frases cortas, oxígeno de noventa y tres por ciento y un puntaje de cinco, **es una crisis moderada** [1].',
        'Le dan salbutamol con espaciador, de cuatro a seis disparos, de a uno. Suman cuatro de ipratropio. Le dan también el corticoide por boca, porque en una crisis moderada se empieza temprano. Y a los veinte o treinta minutos la vuelven a mirar, que es lo que más se olvida. Se puede repetir hasta tres veces [1].',
        '¿No era mejor nebulizarla? Es lo que casi todas las familias esperan. Una revisión con casi mil novecientos niños encontró que **el espaciador funciona igual de bien**. Además, los niños salieron de urgencias media hora antes y temblaron menos [7]. El nebulizador se deja para cuando la vida está en peligro [1].',
        '¿Prednisolona cinco días o dexametasona uno o dos? Al comparar seis esquemas en más de dos mil niños y jóvenes, ninguno previno mejor las recaídas, aunque la certeza es baja [8]. La dexametasona tiene una ventaja casera: menos tomas que escupir. La dosis la calcula el médico, por peso.',
        'Hay signos que cambian todo. Somnolencia, confusión, labios morados o un pecho que ya no suena. Eso es riesgo de muerte. Un pecho callado no es un pecho que mejoró: es uno por el que ya casi no pasa aire [1].',
      ],
    },
    {
      titulo: 'Una sala de espera para el aire',
      parrafos: [
        'El espaciador es una sala de espera. El disparo sale muy rápido. La nube entra a la cámara, se calma, y la niña la respira cuando está lista. Sin él, mucho medicamento se estrella contra la lengua.',
        'Se enseña así. Agitar el inhalador. Ponerlo en el espaciador. Un solo disparo. Respirar lento y profundo y sostener el aire unos segundos. Si está ahogada, no le pidas eso: que respire normal varias veces dentro de la cámara. Agitar otra vez antes del siguiente [1]. De a un disparo, siempre: juntar varios no suma como parece.',
        'En Bahía Solano no siempre hay espaciadores a la venta. En Sudáfrica probaron los caseros en niños con crisis. Una botella plástica de medio litro, **con el inhalador bien sellado en el fondo**, abrió los bronquios casi igual que el comercial. Sin sellar, funcionó a medias. Un vaso de icopor fue el peor [9]. Sirve para una emergencia, mientras llega el de verdad.',
      ],
    },
    {
      titulo: 'Un uniforme a la medida',
      parrafos: [
        'Saray Lucía responde. Después de varias horas habla de corrido y se queja de que la bata pica. Antes de irse hay que dejar tres cosas resueltas, porque la crisis no termina en la puerta: corticoide inhalado para todos los días, un plan escrito y un control **entre los dos y los cinco días** [1].',
        'El médico le deja MART con el inhalador de su edad: una inhalación en la mañana, una en la noche y una más cuando la necesite. Es el paso 4, por ahora, mientras la ve el especialista. Tú le pones a cada caja una cinta. Verde para la hermana, amarilla para ella. En la hoja de Saray Lucía dibujas ocho cuadritos. Cada inhalación del día tapa uno. Si se acaban los cuadritos y necesita otra, la llevan al puesto.',
        'A la semana vuelve con la hoja y un espaciador lleno de calcomanías. El miércoles tapó tres cuadritos. Los demás días, dos. «Durmió», dice Yuranis, como quien da una noticia grande. Luego te cuenta que la niña le explicó el plan a la abuela, y a la vecina, y al señor de la lancha.',
        'Le preguntas a ella cómo le queda el inhalador nuevo. Lo piensa en serio. «Este sí es de mi talla», contesta. Y se agacha a amarrarse los cordones.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'De los 6 a los 11 años, paso a paso',
      alt: 'Tabla con los cinco pasos del tratamiento del asma entre 6 y 11 años, la opción preferida y otras opciones.',
      columnas: ['Paso', 'Preferido', 'Otras opciones, con menos respaldo'],
      filas: [
        ['1', 'A necesidad: budesonida-formoterol, o corticoide cada vez que se usa salbutamol', '—'],
        ['2', 'Corticoide en dosis baja todos los días', 'Alivio con corticoide a necesidad; montelukast'],
        ['3', 'Corticoide en dosis media, o dosis baja + LABA, o MART: 1 al día + 1 a necesidad', 'Corticoide en dosis baja + montelukast'],
        ['4', 'Dosis media + LABA, o MART: 1 dos veces al día + 1 a necesidad. Considerar remisión', 'Agregar tiotropio o montelukast'],
        ['5', 'Especialista: dosis más alta, LAMA o biológico. MART no se recomienda', '—'],
      ],
      nota: 'Budesonida-formoterol de esta edad: 80/4,5 µg liberados = 100/6 µg medidos por inhalación. Alarma: más de 8 inhalaciones en 24 horas, con las fijas incluidas.',
      fuente: 'Elaborada con el resumen oficial de GINA 2026, figura 5 y tabla 2 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Un mismo corticoide, usado de otra manera',
      alt: 'Gráfico de barras con las crisis por niño y por año: 0,08 con MART, 0,28 con budesonida en dosis más alta y 0,40 con la combinación fija.',
      eje: 'Crisis que necesitaron atención, por niño y por año',
      barras: [
        { etiqueta: 'MART, 80/4,5 al día y a necesidad', valor: 0.08, rotulo: '0,08', tono: 'bien' },
        { etiqueta: 'Budesonida 320 al día', valor: 0.28, rotulo: '0,28', tono: 'alerta' },
        { etiqueta: 'Combinación fija 80/4,5 al día', valor: 0.4, rotulo: '0,40', tono: 'alto' },
      ],
      nota: '341 niños de 4 a 11 años, durante 12 meses. Dosis en microgramos liberados. Los otros dos grupos se aliviaban con terbutalina. Es un solo estudio.',
      fuente: 'Bisgaard et al., 2006 [3].',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'La crisis: qué se mira y con qué se empieza',
      alt: 'Tabla que compara crisis leve, moderada, grave y con riesgo de muerte según el habla, el oxígeno, el puntaje PRAM y el tratamiento inicial.',
      columnas: ['Qué se mira', 'Leve', 'Moderada', 'Grave'],
      filas: [
        ['Habla', 'Oraciones', 'Frases cortas', 'No logra hablar, beber ni acostarse'],
        ['Oxígeno', '94 % o más', '92 % o más', 'Menos de 92 %'],
        ['PRAM', '1 a 3', '4 a 7', '8 a 10'],
        ['Salbutamol, 100 µg por disparo', '4 disparos', '4 a 6 disparos', '6 a 10 disparos'],
        ['Ipratropio', 'No', '4 disparos', '4 disparos'],
        ['Corticoide por boca o vena', 'Según respuesta', 'Sí, temprano', 'Sí, de inmediato'],
        ['Volver a mirar', '30 a 60 minutos', '20 a 30 minutos', 'Sin apartarse'],
      ],
      nota: 'Somnolencia, confusión, labios morados, pecho en silencio o PRAM de 11 o 12: riesgo de muerte, reanimación. Meta de oxígeno: 92 a 95 %. En ciudades altas y en piel oscura el oxímetro se interpreta con cuidado. Es material de estudio; en urgencias manda el protocolo del servicio.',
      fuente: 'Elaborada con el resumen oficial de GINA 2026, figura 8 [1].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'Un disparo con espaciador',
      alt: 'Línea de tiempo con los cinco momentos de un disparo con espaciador: agitar, encajar, disparar, respirar y repetir.',
      hitos: [
        { cuando: '1', titulo: 'Agitar', texto: 'Justo antes, no un rato antes.', tono: 'normal' },
        { cuando: '2', titulo: 'Encajar y sellar', texto: 'La boca rodea la boquilla, sin escapes.', tono: 'normal' },
        { cuando: '3', titulo: 'Un solo disparo', texto: 'Dos juntos se estorban.', tono: 'alerta' },
        { cuando: '4', titulo: 'Respirar', texto: 'Lento y sostener. Si está ahogada, varias respiraciones normales.', tono: 'bien' },
        { cuando: '5', titulo: 'Volver a empezar', texto: 'Agitar otra vez antes del siguiente.', tono: 'normal' },
      ],
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'El pecho que deja de sonar',
      texto: 'Si un niño que pitaba deja de pitar y está agotado, confundido o morado, no mejoró. Casi no le entra aire. Pide ayuda de emergencia en ese momento.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un niño de 9 años tiene síntomas dos veces al mes y solo usa salbutamol. ¿Qué dice GINA 2026?',
      opciones: [
        { texto: 'Que así está bien, mientras los síntomas sean pocos', correcta: false, retro: 'Ningún niño de esta edad con asma debería tratarse solo con salbutamol, aunque tenga pocos síntomas.' },
        { texto: 'Que cada alivio debe llevar también corticoide', correcta: true, retro: 'Correcto. Puede ser budesonida con formoterol a necesidad, o corticoide cada vez que use salbutamol.' },
        { texto: 'Que empiece montelukast, porque no se inhala', correcta: false, retro: 'Protege menos y hay que advertir de cambios de ánimo y de sueño. No reemplaza al corticoide inhalado.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 5,
      pregunta: 'Un papá dice: «Mejor no le pongo el corticoide, porque se queda enano». ¿Qué respuesta es más útil?',
      opciones: [
        { texto: '«Eso es un mito. El corticoide inhalado no afecta la talla»', correcta: false, retro: 'No es cierto, y si lo descubre después dejará de creerte. El efecto existe y es pequeño.' },
        { texto: '«Entonces úselo solo los días en que lo vea muy mal»', correcta: false, retro: 'Eso cambia el tratamiento por miedo y deja al niño sin protección.' },
        { texto: '«Puede perder cerca de un centímetro, y le medimos la talla»', correcta: true, retro: 'Así es. Un dato, un plan de vigilancia y una comparación justa con lo que le hace el asma sin control.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un niño de 10 años en crisis dice frases cortas, tiene oxígeno de 93 % y PRAM de 6. ¿Qué recibe primero?',
      opciones: [
        { texto: 'Salbutamol e ipratropio con espaciador, y corticoide', correcta: true, retro: 'Eso es. Es una crisis moderada. Y se vuelve a mirar a los 20 o 30 minutos.' },
        { texto: 'Solo salbutamol, y se espera una hora para decidir', correcta: false, retro: 'Eso se acerca a la crisis leve. Aquí falta ipratropio, falta corticoide y sobra espera.' },
        { texto: 'Oxígeno al máximo, y nada más hasta tener rayos X', correcta: false, retro: 'Con 93 % no necesita oxígeno a chorro, y la radiografía no es de rutina. Lo urgente es abrir y desinflamar.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'El corticoide de la crisis',
      texto: 'Repasa la prednisolona: presentaciones, efectos de un curso corto y qué se le advierte a la familia.',
      boton: 'Ver prednisolona', ruta: '/vademecum/prednisolona',
    },
    {
      titulo: 'Antes de entregar montelukast',
      texto: 'Lee la ficha y prepara, en dos frases, lo que le dirías a una familia sobre el sueño y el ánimo.',
      boton: 'Ver montelukast', ruta: '/vademecum/montelukast',
    },
  ],
  ejemploResuelto: {
    titulo: 'La cuenta de los cuadritos',
    enunciado: 'Un niño de 7 años usa MART con 80/4,5 liberados: una inhalación en la mañana y una en la noche. Tiene gripa. Son las 6 de la tarde y ya usó la de la mañana y cinco de alivio. La mamá pregunta si puede darle la de la noche y si debe preocuparse.',
    pasos: [
      { titulo: 'Suma lo de hoy', accion: '1 fija + 5 de alivio = 6.', porque: 'Las fijas también tapan cuadritos.' },
      { titulo: 'Agrega lo que falta', accion: 'Con la de la noche serán 7. No pasa de 8.', porque: 'La dosis fija no se omite por haber usado alivio.' },
      { titulo: 'Mira el ritmo', accion: 'Preguntas cuándo fueron las cinco. Tres fueron en las últimas dos horas.', porque: 'El total no cuenta que se está acelerando. El ritmo sí.' },
      { titulo: 'Decide', accion: 'Lo valoran esta tarde, sin esperar a la octava.', porque: 'Si empeora rápido se busca atención con el número que sea.' },
      { titulo: 'Deja la señal clara', accion: 'Si no habla de corrido, se le hunden las costillas, está morado o muy dormido, va de emergencia.', porque: 'Una mamá en la madrugada necesita signos que se vean, no números.' },
    ],
    conclusion: 'Siete es menor que ocho y aun así había que ir. El número ayuda. El niño manda.',
  },
  practica: {
    titulo: 'La enfermería del colegio', objetivo: [2, 4, 5],
    enunciado: 'Una profesora te pide ayuda. En el colegio hay un inhalador de salbutamol y ningún espaciador. Un niño de 8 años con asma se ahoga en educación física. Los compañeros dicen que «está enviciado». La mamá mandó, además, el inhalador del hermano de 16 años.',
    preguntas: [
      '¿Qué pueden usar mientras consiguen un espaciador comercial?',
      '¿Qué haces con el inhalador del hermano?',
      '¿Qué les dices a los compañeros, con el permiso del niño?',
    ],
    pistas: [
      'Recuerda el estudio de las botellas y en qué detalle estaba la diferencia.',
      'Compara los microgramos y la alarma de cada edad.',
      'Piensa en qué se parece pedir aire a pedir agua.',
    ],
    solucion: [
      'Una botella plástica limpia de 500 mililitros, con un hueco en el fondo donde el inhalador entre justo y quede sellado. Un vaso de icopor no sirve. Es una salida temporal, y se consigue el espaciador.',
      'Vuelve a la casa. Es de 160/4,5 liberados y a él le corresponde el de 80/4,5, si su médico le formula esa combinación. Se lo explicas a la mamá sin regaño y revisas qué tiene formulado el niño.',
      'Que el inhalador le abre los bronquios, igual que unas gafas ayudan a ver. Que lo pida no es un vicio: le falta el aire.',
      'También avisas a la familia que ahogarse en educación física es un síntoma. Puede estar mal controlado, o necesitar una inhalación antes del ejercicio según su plan.',
    ],
  },
  caso: {
    titulo: 'La tableta que no se inhala', objetivo: [1, 5],
    contexto: 'Un niño de 6 años usa beclometasona en dosis baja. La mamá quiere cambiarla por montelukast, «que es una pastillita y no es corticoide». Hace un mes el niño tuvo pesadillas y estuvo muy irritable cuando se lo dieron para la rinitis. El asma está controlada.',
    pregunta: '¿Qué le recomiendas llevar a la cita?',
    opciones: [
      { texto: 'El cambio a montelukast, porque el asma controlada admite algo más suave', correcta: false, retro: 'Protege menos que el corticoide inhalado, y este niño ya tuvo una reacción que hay que tomar en serio.' },
      { texto: 'La suspensión de los dos, porque lleva un mes sin síntomas', correcta: false, retro: 'Está bien porque usa el corticoide. Dejarlo sin nada lo devuelve al salbutamol solo.' },
      { texto: 'La historia de las pesadillas, y seguir con el corticoide mientras tanto', correcta: true, retro: 'Correcto. Ese antecedente pesa contra el montelukast y debe quedar escrito. Si lo que molesta es el inhalador, se revisa la técnica o se busca otro dispositivo.' },
    ],
  },
  errores: [
    { error: 'Darle a un niño el inhalador de un hermano mayor.', correccion: 'De 6 a 11 años se usa el de 80/4,5 µg liberados, y la alarma suena al pasar de ocho inhalaciones, no de doce [1].' },
    { error: 'Disparar dos o tres veces seguidas dentro del espaciador.', correccion: 'Un disparo, respirar, agitar y volver a disparar [1].' },
    { error: 'Pensar que sin nebulizador no hay tratamiento de verdad.', correccion: 'El espaciador funciona igual en la mayoría de las crisis y los niños salen antes [7].' },
    { error: 'Negar el efecto sobre la talla.', correccion: 'Existe y es de poco más de un centímetro en la edad adulta [6]. Dilo, y cuenta cómo se vigila.' },
    { error: 'Entregar montelukast sin hablar del ánimo y del sueño.', correccion: 'La familia debe saberlo antes de empezar y consultar si nota cambios [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son las tres opciones preferidas del paso 3?', respuesta: 'Corticoide en dosis media, corticoide en dosis baja con un broncodilatador largo, o MART con una inhalación al día y otra a necesidad.' },
    { objetivo: 2, pregunta: '¿Qué libera el inhalador de budesonida-formoterol de esta edad y cuál es su alarma?', respuesta: 'Ochenta y cuatro coma cinco microgramos, que son cien y seis medidos. Más de ocho inhalaciones en un día.' },
    { objetivo: 3, pregunta: '¿Qué distingue a simple vista una crisis moderada de una grave?', respuesta: 'En la moderada dice frases cortas. En la grave no logra hablar, beber ni acostarse, y el oxígeno baja de 92 %.' },
    { objetivo: 4, pregunta: '¿Qué detalle hace que una botella sirva de espaciador?', respuesta: 'Que el inhalador quede sellado en el fondo. Sin sellar funciona a medias.' },
    { objetivo: 5, pregunta: '¿Qué le dices a quien teme que el inhalador envicie?', respuesta: 'Que no crea dependencia. Pedirlo seguido indica que el asma está mal controlada y que hay que revisarla.' },
  ],
  resumen: [
    'De los 6 a los 11 años hay una tabla propia, un inhalador propio y una alarma propia: más de ocho en un día.',
    'Siempre hay corticoide inhalado. Desde el paso 1 puede ir dentro del alivio.',
    'En una crisis, el espaciador funciona tan bien como el nebulizador, y lo que más se olvida es volver a mirar.',
    'La talla baja poco más de un centímetro con años de budesonida. Se dice, se mide y se compara.',
    'Pregunta qué le preocupa a la familia. Ahí suele estar la razón por la que no se usa.',
  ],
  referencias: [GINA, CARE, BISGAARD, LO, PANTANO, KELLY, CATES, AMAGASA, ZAR],
  keywords: ['asma infantil', 'asma de 6 a 11 años', 'GINA 2026 niños', 'espaciador casero', 'PRAM', 'crisis asmática en niños', 'montelukast', 'talla y corticoides inhalados'],
};
