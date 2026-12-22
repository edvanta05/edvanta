/**
 * El caso de Uriel, el de Mélida y el de la práctica son ficticios.
 *
 * Fuentes abiertas el 22-dic-2026:
 *   texto completo: resumen ejecutivo de GINA 2026 (Reddel 2026), Nwaru 2020
 *     (SABINA, Suecia), Ekici 2021 y Elgassim 2022;
 *   leídas en sus partes clave, en PubMed Central: SABINA III Colombia (Pedrozo-Pupo
 *     2022), Najout 2020, Tashkin 2010, revisión de GOLD 2026 (Cazzola 2026) y
 *     Warraich 2023.
 * Solo resumen: Spitzer 1992, Sears 1990, Qaqish 2021, Kirkland 2017, Stephenson
 *   2011, Liedtke 2019, MANDALA (Papi 2022) y Novel START (Beasley 2019).
 *
 * GINA y GOLD 2026 no se abrieron en su página: se citan por esos artículos.
 *
 * Cálculos propios: 200 inhalaciones ÷ 45 días = 4,4 al día; 365 ÷ 45 = 8,1
 * envases al año. Uriel: 400 inhalaciones en unos 80 días = 5 al día.
 *
 * Diferencias entre fuentes: Nwaru agrupa «once o más envases al año» y mide
 * muerte por cualquier causa. GINA 2026 cita, para ese mismo consumo, una razón
 * mucho más alta de muerte por asma, que no se encontró en el texto de Nwaru; por
 * eso esa cifra no se da en la clase. Son estudios observacionales: el consumo
 * alto puede ser causa, señal de un asma más grave, o las dos cosas.
 */

import { GINA, NWARU, LIEDTKE, STEPHENSON, EKICI, TASHKIN, MANDALA, GOLD, KIRKLAND, NAJOUT, ELGASSIM, SEARS, SPITZER, COLOMBIA, QAQISH, WARRAICH, NOVEL } from './fuentes.mjs';

export default {
  titulo: 'SABA y SAMA: salbutamol e ipratropio, uso de rescate y riesgos del sobreuso',
  estiloCitas: 'vancouver',
  duracion: 26,
  bienvenida: { texto: 'Qué bueno tenerte otra vez. Bienvenido y bienvenida al Curso de Farmacoterapia del Asma y la EPOC. Hoy le toca el turno al inhalador más famoso, el que todo el mundo lleva en el bolsillo y casi nadie cuenta: el salbutamol. Lo acompaña el ipratropio, su socio menos conocido. Vamos a aprender a leer un número que está a la vista en cada mostrador: cada cuánto vuelve la persona por otro.' },
  objetivo: 'El objetivo de esta clase es que expliques cómo alivian el salbutamol y el ipratropio, que reconozcas sus efectos indeseables y que conviertas las compras de rescate en una alerta útil.',
  gancho: {
    titulo: '«Con este la moto prende»',
    texto: 'Uriel es mototaxista en Quibdó. Tiene veintiocho años y parquea frente a la droguería con el casco puesto. «Un salbutamol, y rápido, que tengo pasajero». Es el tercero que te compra desde julio, y apenas va terminando septiembre. Le preguntas cómo va el asma. «Bien. Yo me echo dos y arranco». Se ríe y señala la moto. «Es como esta: con un empujón prende». Tú también la conoces, porque varias veces la has visto prender así, empujada por la bajada. Y piensas en algo que Uriel no ha pensado: una moto que hay que empujar todas las mañanas no está bien.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800,
      alt: 'Una profesional de bata blanca muestra una cartilla ilustrada a cuatro personas sentadas alrededor de una mesa redonda.',
      pie: 'Hablar del rescate con calma, sentados, cambia más cosas que una advertencia de afán en el mostrador.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/pupila-dilatada-por-ipratropio.webp', ancho: 710, alto: 567,
      alt: 'Dos fotografías de los ojos de una persona. En la primera, la pupila izquierda está muy dilatada y la derecha normal. En la segunda, las dos pupilas son iguales.',
      pie: 'Esta persona recibía ipratropio nebulizado con una mascarilla que dejaba escapar la niebla hacia el ojo. La pupila izquierda se dilató. Le hicieron una tomografía del cerebro, que salió normal, y doce horas después de suspenderlo los ojos se veían iguales [5].',
      credito: { fuente: 'Ekici A, Caglar B, Kara O, et al. North Clin Istanb. 2021;8(6):623–5, figura 3', url: 'https://doi.org/10.14744/nci.2020.26428', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/electrocardiograma-salbutamol-taquicardia.webp', ancho: 706, alto: 336,
      alt: 'Trazado de electrocardiograma con latidos muy seguidos, de una niña o niño de dos años que tomó una cantidad grande de salbutamol.',
      pie: 'Electrocardiograma de una criatura de dos años que se tomó noventa y siete miligramos de salbutamol en solución. El corazón va muy rápido y el potasio estaba en 2,7. Se recuperó [11]. Un frasco de salbutamol al alcance de la mano no es un jarabe inofensivo.',
      credito: { fuente: 'Elgassim M, Abdelrahman A, Saied ASS, et al. Cureus. 2022;14(2):e21904, figura 1', url: 'https://doi.org/10.7759/cureus.21904', licencia: 'CC BY 3.0', cambios: 'Recorte: se quitaron el encabezado y los datos del equipo.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si un envase trae doscientas inhalaciones y dura mes y medio, ¿cuántas se aplica esa persona cada día?',
      respuesta: 'Cerca de cuatro y media. Guarda la cuenta: en esta clase la vas a usar para convertir una compra en una pregunta.',
    },
    {
      pregunta: '¿El salbutamol cura algo del asma?',
      respuesta: 'No. Relaja el músculo del bronquio por unas horas. La inflamación sigue ahí cuando pasa el efecto.',
    },
  ],
  objetivos: [
    'Explicar cómo abren el bronquio el salbutamol y el ipratropio, y cuánto dura el alivio.',
    'Decidir cuándo tiene lugar cada uno en el asma, en la EPOC y en una crisis.',
    'Reconocer los efectos indeseables de los dos, incluido el que se disfraza de más ahogo.',
    'Calcular el consumo de rescate y relacionarlo con el riesgo de crisis y de muerte.',
    'Conversar con quien usa mucho rescate y remitir sin quitarle el alivio.',
  ],
  conceptos: [
    { icono: 'Zap', termino: 'Medicamento de rescate', definicion: 'El que se usa solo cuando hay síntomas. En el asma, GINA 2026 pide que el rescate vaya siempre acompañado de un corticoide inhalado [1].' },
    { icono: 'Repeat', termino: 'Sobreuso', definicion: 'En los estudios, retirar tres envases o más de salbutamol en un año. Desde ahí empiezan a subir las crisis [2].' },
    { icono: 'Activity', termino: 'Lactato por salbutamol', definicion: 'Con dosis altas, el cuerpo produce más ácido láctico y la persona respira más rápido para compensar. Parece asma que empeora, y no lo es [3].' },
    { icono: 'Eye', termino: 'Efecto antimuscarínico', definicion: 'Lo que pasa al bloquear la acetilcolina fuera del pulmón: boca seca, dificultad para orinar, pupila dilatada si cae en el ojo [4,5].' },
  ],
  mapa: {
    centro: 'El rescate',
    ramas: [
      { titulo: 'Salbutamol', icono: 'Zap', nodos: ['Empieza en cinco minutos', 'Dura de cuatro a seis horas', 'Temblor y palpitaciones'] },
      { titulo: 'Ipratropio', icono: 'Wind', nodos: ['Bloquea la acetilcolina', 'Se suma en crisis graves', 'Boca seca, orina, ojos'] },
      { titulo: 'El conteo', icono: 'Calculator', nodos: ['Envases en un año', 'Tres o más: alerta', 'Doscientas dosis por envase'] },
      { titulo: 'El riesgo', icono: 'AlertTriangle', nodos: ['Más crisis', 'Más muertes', 'Falta el antiinflamatorio'] },
      { titulo: 'La conversación', icono: 'Users', nodos: ['Preguntar sin regañar', 'No quitar el alivio', 'Remitir con el dato'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos formas de soltar el nudo',
      parrafos: [
        'Imagina el músculo del bronquio como una mano cerrada sobre una manguera. Hay una señal que le dice «abre» y otra que le dice «aprieta». El salbutamol imita la primera: se pega al receptor beta-2 y el músculo se suelta. El ipratropio tapa la segunda: no deja que la acetilcolina dé la orden de apretar.',
        'El salbutamol empieza a hacer efecto en unos cinco minutos y dura entre cuatro y seis horas [6]. Por eso enamora. Pocas cosas en farmacia dan una recompensa tan clara y tan pronta. La persona estaba ahogada, aspiró dos veces, y el aire volvió.',
        'Pero fíjate en lo que no hizo. **El salbutamol abre la puerta; no apaga lo que se está quemando adentro.** La pared sigue hinchada y el moco sigue ahí. Cuando pasa el efecto, el bronquio vuelve a donde estaba. Uriel empujó la moto. No le cambió la batería.',
      ],
    },
    {
      titulo: 'Dónde tiene lugar cada uno',
      parrafos: [
        'En el asma, el salbutamol dejó de ser tratamiento por sí solo. GINA, la estrategia mundial del asma, pide en su resumen de 2026 que toda persona reciba algo con corticoide inhalado, aunque tenga pocos síntomas [1]. Puede ser todos los días o puede ir pegado al rescate. Lo que ya no se acepta es el bolsillo con un solo inhalador, y que ese sea el azul.',
        '¿Por qué tanta insistencia? Porque hay alternativas probadas. En más de tres mil personas con asma que ya usaban tratamiento diario, un rescate que juntaba salbutamol con budesonida redujo las crisis graves en una cuarta parte, frente al salbutamol solo [7]. Cada vez que la persona buscaba alivio, recibía también el antiinflamatorio que le estaba faltando.',
        'En la EPOC la historia cambia. Una persona con pocos síntomas y sin crisis puede empezar con salbutamol o ipratropio cuando lo necesite. Si lo necesita seguido, la revisión de GOLD recomienda pasar a uno de acción larga [8].',
        'El ipratropio tiene su mejor momento en urgencias. En adultos con crisis de asma, sumarlo al salbutamol bajó las hospitalizaciones, y el beneficio se vio en las crisis graves [9]. GINA lo ubica en las primeras una o dos horas, y no recomienda seguirlo de rutina después [1]. En casa, para el asma de todos los días, no reemplaza a nadie.',
      ],
    },
    {
      titulo: 'Lo que el cuerpo cobra',
      parrafos: [
        'Hay receptores beta-2 fuera del pulmón. En el músculo de las manos, y por eso tiemblan. En el corazón, y por eso galopa. También empujan el potasio hacia adentro de las células, así que con dosis altas el potasio de la sangre baja. En una dosis normal eso suele ser una molestia. En una noche entera de inhalaciones puede ser un problema.',
        'Hay un efecto más traicionero. Con mucho salbutamol, el cuerpo fabrica ácido láctico. Para sacarlo, la persona respira más rápido. ¿Y qué ve la familia? Más ahogo. Entonces le da más salbutamol. En un caso publicado, un hombre de cuarenta y dos años en cuidados intensivos seguía con falta de aire aunque sus bronquios ya sonaban mejor. Era el lactato, y se resolvió al reducir el medicamento [10].',
        'No es una rareza. En una revisión con cuatrocientos veintiséis pacientes, unos con asma y otras con amenaza de parto prematuro, casi uno de cada cuatro tuvo el lactato alto [3]. Quédate con la idea práctica: **si el pecho silba menos y la respiración va más rápida, hay que mirar otra cosa, no repetir la dosis.** Eso se resuelve en urgencias, no en casa.',
        'El ipratropio cobra en otra moneda. Seca la boca. Puede frenar la orina: en hombres mayores con EPOC, empezar un antimuscarínico inhalado se asoció con más retención urinaria, sobre todo si la próstata estaba grande [4]. Y si la niebla cae en un ojo, la pupila se dilata. Por eso la mascarilla debe ajustar bien y, si se puede, se cambia por boquilla.',
      ],
    },
    {
      titulo: 'Cuando el rescate se vuelve rutina',
      parrafos: [
        'En 1990, un grupo de Nueva Zelanda hizo una pregunta incómoda. ¿Qué pasa si alguien con asma usa el broncodilatador a horas fijas, en vez de solo cuando lo necesita? Lo probaron con fenoterol. De cincuenta y siete personas con una diferencia clara, cuarenta estuvieron mejor cuando lo usaron solo a demanda [12]. Usarlo más las dejó peor.',
        'Treinta años después, Suecia lo miró en grande: más de trescientas sesenta y cinco mil personas con asma. Casi una de cada tres retiraba más de dos envases al año. Comparadas con quienes retiraban dos o menos, las que iban por tres a cinco tuvieron más crisis y murieron más. Con once o más, el riesgo de morir fue más del doble [2].',
        'Ahora la duda honesta. ¿El salbutamol las mató, o usaban mucho porque estaban más graves? Estos estudios no lo pueden separar del todo. Ya en 1992, un trabajo de Canadá lo dejó escrito: sea causa o sea señal, el consumo alto obliga a volver a evaluar a la persona [13]. **Para tu mostrador, la respuesta no cambia lo que debes hacer.**',
        'Y en Colombia pasa. En siete centros del país revisaron a doscientos cincuenta pacientes con asma. A cuatro de cada diez les habían formulado tres envases o más en el año, y a uno de cada cuatro, diez o más [14]. Además, algunos compraban por su cuenta. Uriel no es una excepción. Es uno de muchos, con casco.',
      ],
    },
    {
      titulo: 'Contar, preguntar y acompañar',
      parrafos: [
        'El envase trae un dato que nadie lee: cuántas inhalaciones contiene. Muchos de salbutamol traen doscientas. Si divides eso entre los días que duró, sabes cuántas usa al día. Es una resta de fechas y una división. No necesitas espirómetro.',
        'Con el número en la mano, pregunta sin acusar. «Uriel, ¿cuántas veces la usó esta semana? ¿Se ha levantado ahogado? ¿Ha dejado de subir a alguien por falta de aire?». GINA considera que algo anda mal si hay síntomas de día o rescate más de dos veces por semana, un despertar nocturno o alguna limitación [1].',
        'Mira también el aparato. El aerosol de salbutamol se asienta. Si la persona agita, conversa medio minuto y luego dispara, la dosis cambia: sale más cargada cuando el envase está nuevo y más pobre cuando va terminando [15]. **Se agita justo antes de cada disparo, no una sola vez para los dos.**',
        'Lo que no haces es negarle el inhalador. Un asma mal tratada y sin rescate es peor que un asma mal tratada. Se lo entregas, le explicas y le consigues la cita. El rescate es la puerta para hablar de lo que falta.',
      ],
    },
    {
      titulo: 'De vuelta al andén',
      parrafos: [
        'Le pides a Uriel dos minutos y sacas la calculadora. «Desde julio se acabó dos y ya va por el tercero. Son unas cinco inhalaciones diarias». Él frunce el ceño. «¿Tantas?». Se despierta ahogado dos veces por semana, y para GINA un solo despertar ya cuenta [1]. Ya no sube la loma de su barrio con parrillero. En la casa guarda un inhalador de beclometasona que le dieron hace un año. «Ese no me hacía nada».',
        'Entonces usas su propia frase. «Uriel, usted lleva tres meses empujando la moto. Este azul es el empujón. El otro es la batería. No se siente cuando la cambian, pero a los pocos días la moto prende sola».',
        'Le vendes el salbutamol, porque esta tarde lo puede necesitar. Le escribes en una hoja los tres envases, las fechas y los despertares, y llamas al centro de salud. Hay cupo para mañana a las siete. Le explicas cuándo no esperar: si el azul no le ayuda, si el alivio dura menos de lo de siempre, si no puede decir una frase completa. Ahí es urgencias, y con el inhalador en la mano.',
        'Uriel guarda la hoja dentro del casco. Mira la moto, mira la calle en bajada y, por primera vez, le da al encendido. No prende. «Bueno», dice, muerto de la risa. «Mañana las dos al taller».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Soltar por un lado, no dejar apretar por el otro',
      alt: 'Esquema: el salbutamol activa el receptor beta-2 y el ipratropio bloquea el receptor muscarínico. Los dos relajan el músculo del bronquio; ninguno baja la inflamación.',
      origen: 'Músculo del bronquio apretado',
      nodos: [
        { dibujo: 'musculo', titulo: 'Salbutamol', efecto: 'Activa el receptor beta-2', texto: 'Empieza en cinco minutos y dura de cuatro a seis horas.', tono: 'bien' },
        { dibujo: 'pulmon', titulo: 'Ipratropio', efecto: 'Bloquea la acetilcolina', texto: 'Se suma al anterior en las crisis graves.', tono: 'bien' },
        { dibujo: 'celula', titulo: 'Inflamación de la pared', efecto: 'Sigue igual', texto: 'Ninguno de los dos la baja. Para eso está el corticoide inhalado.', tono: 'alto' },
      ],
      resultado: 'El aire vuelve por unas horas. El problema de fondo espera.',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Salbutamol e ipratropio, lado a lado',
      alt: 'Tabla que compara salbutamol e ipratropio: mecanismo, lugar en asma, lugar en EPOC, efectos indeseables y a quién vigilar más.',
      columnas: ['Qué mirar', 'Salbutamol', 'Ipratropio'],
      filas: [
        ['Cómo abre', 'Activa el receptor beta-2', 'Bloquea el receptor muscarínico'],
        ['En el asma', 'Rescate, siempre con un tratamiento que lleve corticoide', 'Solo en crisis moderada o grave, las primeras horas'],
        ['En la EPOC', 'A demanda, con pocos síntomas o en una crisis', 'A demanda; no se suma a un antimuscarínico largo sin consultar'],
        ['Lo que se nota', 'Temblor, palpitaciones, nervios', 'Boca seca, sabor amargo'],
        ['Lo que preocupa', 'Potasio bajo, arritmia, lactato alto', 'Orina retenida, pupila dilatada, glaucoma'],
        ['A quién vigilar', 'Cardiopatía, diurético que baja el potasio', 'Próstata grande, glaucoma de ángulo cerrado'],
      ],
      fuente: 'Elaboración propia con datos de Reddel 2026, Cazzola 2026, Stephenson 2011, Ekici 2021 y Liedtke 2019.',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Riesgo de morir según los envases de rescate retirados en un año',
      alt: 'Gráfico de barras: con tres a cinco envases el riesgo relativo de muerte fue 1,26; con seis a diez, 1,67; con once o más, 2,35, comparado con dos o menos.',
      eje: 'Riesgo de muerte por cualquier causa, comparado con dos envases o menos',
      barras: [
        { etiqueta: '3 a 5 envases', valor: 1.26, min: 1.14, max: 1.39, rotulo: '1,26', tono: 'normal' },
        { etiqueta: '6 a 10 envases', valor: 1.67, min: 1.49, max: 1.87, rotulo: '1,67', tono: 'alerta' },
        { etiqueta: '11 o más', valor: 2.35, min: 2.02, max: 2.72, rotulo: '2,35', tono: 'alto' },
      ],
      referencia: { valor: 1, texto: 'Dos envases o menos' },
      nota: '365.324 personas con asma en Suecia, de doce a cuarenta y cinco años. Es un estudio observacional: muestra que van juntos, no que uno cause al otro.',
      fuente: 'Nwaru BI, et al. Eur Respir J. 2020;55(4):1901872.',
    },
    {
      tipo: 'flujo', despuesDe: 5, titulo: 'Alguien pide otro salbutamol',
      alt: 'Diagrama de decisión para el mostrador: primero se descarta una crisis, luego se cuentan los envases del año y por último se busca si hay un inhalador con corticoide.',
      preguntas: [
        { pregunta: '¿Está ahogado ahora mismo?', respuestas: [
          { cuando: 'No puede decir una frase, labios morados o el rescate no le ayuda', hacer: 'Urgencias ya, con salbutamol y cámara en el camino.', tono: 'alto' },
          { cuando: 'Habla bien y está tranquilo', hacer: 'Sigue con la cuenta.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Cuántos envases lleva en doce meses?', respuestas: [
          { cuando: 'Uno o dos, y no se despierta de noche', hacer: 'Entrega, revisa la técnica y pregunta por su tratamiento diario.', tono: 'bien' },
          { cuando: 'Tres o más, o lo usa más de dos veces por semana', hacer: 'Entrega, anota fechas y sigue.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Tiene un inhalador con corticoide y lo usa?', respuestas: [
          { cuando: 'Sí, todos los días', hacer: 'Revisa técnica y exposición. Remite: algo falla.', tono: 'alerta' },
          { cuando: 'No lo tiene o lo dejó', hacer: 'Remite pronto. Es el asma con más riesgo.', tono: 'alto' },
        ] },
      ],
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'Más rescate no es más tratamiento',
      texto: 'Tres envases en un año ya son una razón para revisar todo. No niegues el inhalador ni regañes. Entrégalo, cuenta, pregunta por el corticoide y consigue la cita.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: [1, 2],
      pregunta: 'Una persona con asma leve usa solo salbutamol, «porque casi nunca me da». ¿Qué le explicas según GINA 2026?',
      opciones: [
        { texto: 'Que está bien, porque con pocos síntomas no hay inflamación que tratar.', correcta: false, retro: 'La inflamación existe aunque los síntomas sean pocos, y las crisis graves también les pasan a personas con asma leve.' },
        { texto: 'Que cambie el salbutamol por ipratropio, que es más suave para el corazón.', correcta: false, retro: 'El ipratropio no es tratamiento del asma en casa. Tampoco baja la inflamación.' },
        { texto: 'Que consulte para recibir un esquema con corticoide, aunque lo use poco.', correcta: true, retro: 'Eso es. Puede ser diario o ir junto con el rescate; lo decide quien formula.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'En urgencias, un paciente recibió muchas dosis de salbutamol. Silba mucho menos, pero respira más rápido y dice que se ahoga. ¿Qué piensas?',
      opciones: [
        { texto: 'Que puede tener el lactato alto y hay que medirlo.', correcta: true, retro: 'Bien pensado. El bronquio mejoró y la respiración no. Seguir subiendo el salbutamol puede empeorarlo.' },
        { texto: 'Que se acostumbró y necesita el doble de dosis.', correcta: false, retro: 'Es la reacción más común y puede ser la equivocada. Si el pecho ya silba menos, busca otra explicación.' },
        { texto: 'Que está nervioso y conviene dejarlo solo un rato.', correcta: false, retro: 'Puede haber ansiedad, pero nunca se asume sin medir. Una respiración rápida después de mucho salbutamol se estudia.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'Una mujer retira su cuarto salbutamol del año. ¿Cuál frase abre mejor la conversación?',
      opciones: [
        { texto: '«Usted está abusando de este medicamento y eso es peligroso».', correcta: false, retro: 'Es verdad a medias y suena a regaño. La próxima vez lo comprará en otro lado.' },
        { texto: '«Cuénteme, ¿cuántas veces lo ha necesitado esta semana?».', correcta: true, retro: 'Pregunta abierta, sin juicio, y te da el dato que necesitas para remitir.' },
        { texto: '«No se lo puedo entregar hasta que traiga una fórmula nueva».', correcta: false, retro: 'La dejas sin alivio en plena falta de control. Se entrega y se remite.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 5, titulo: 'Revisa la ficha del salbutamol', texto: 'Busca cuántas inhalaciones trae el envase y repite la cuenta con un paciente que conozcas.', boton: 'Ver salbutamol', ruta: '/vademecum/salbutamol' },
    { titulo: 'Pon a prueba lo aprendido', texto: 'Resuelve el examen de asma y EPOC. Fíjate en las preguntas donde el rescate aparece solo.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asma-y-epoc' },
  ],
  ejemploResuelto: {
    titulo: 'De una compra a un riesgo',
    enunciado: 'Un hombre de treinta y tres años compra un salbutamol de 200 inhalaciones cada 45 días. Dice que lo usa «a veces». Quieres saber cuánto es «a veces» y qué significa.',
    pasos: [
      { titulo: 'Divide el envase entre los días', accion: '200 entre 45 son 4,4 inhalaciones al día.', porque: 'Es un promedio. Habrá días de cero y días de diez, pero la cifra ya no cabe en la palabra «a veces».' },
      { titulo: 'Proyecta el año', accion: '365 entre 45 son 8 envases al año.', porque: 'Los estudios miden envases por año. Así puedes comparar.' },
      { titulo: 'Ubícalo en la gráfica', accion: 'Queda en el grupo de 6 a 10 envases: el riesgo de morir fue 1,67 veces el de quienes retiran dos o menos.', porque: 'Es una asociación en un grupo grande. No es una predicción para este hombre.' },
      { titulo: 'Descarta explicaciones simples', accion: 'Pregunta si alguien más lo usa, si pierde envases o si dispara al aire para probarlo.', porque: 'Un inhalador compartido o perdido cambia la cuenta. Conviene saberlo antes de alarmar.' },
    ],
    conclusion: 'Si las 4,4 inhalaciones son suyas, su asma no está controlada. El mensaje para el médico cabe en una línea: ocho envases al año, sin corticoide diario, con o sin despertares.',
  },
  practica: {
    titulo: 'La pupila de Mélida',
    objetivo: [2, 3],
    enunciado: 'Mélida tiene sesenta y seis años, EPOC y vive en Sincelejo. Está hospitalizada por una crisis y le nebulizan salbutamol con ipratropio por mascarilla. Por la mañana, la auxiliar nota que la pupila derecha está grande y la izquierda no. Mélida está despierta, conversa y mueve bien los brazos. La mascarilla le queda floja del lado derecho.',
    preguntas: [
      '¿Cuál de los dos medicamentos puede explicar la pupila y por qué?',
      '¿Se puede dar por hecho que es eso?',
      '¿Qué dos preguntas haces sobre sus antecedentes?',
      '¿Qué le propones al equipo?',
    ],
    pistas: [
      'Recuerda qué hace la acetilcolina en el músculo que cierra la pupila.',
      'Una pupila distinta también puede venir del cerebro.',
      'Piensa en la presión del ojo y en la vejiga.',
    ],
    solucion: [
      'El ipratropio. Al bloquear la acetilcolina, la pupila no se puede cerrar. La mascarilla floja deja escapar la niebla justo hacia ese ojo.',
      'No. Una pupila dilatada de un solo lado obliga a que el médico la valore de inmediato y descarte una causa neurológica, aunque la explicación del medicamento sea razonable.',
      'Preguntas si tiene glaucoma y si le cuesta orinar. Las dos cosas pueden empeorar con un antimuscarínico. Dolor de ojo, ojo rojo o visión borrosa hacen más urgente la valoración.',
      'Propones cambiar a boquilla o ajustar la mascarilla, revisar si el ipratropio todavía hace falta y anotar el evento como sospecha de reacción adversa.',
    ],
  },
  caso: {
    titulo: 'La noche larga',
    objetivo: [3, 5],
    contexto: 'Un padre te llama a las nueve de la noche. Su hija de once años tiene asma. Desde las cinco le ha dado salbutamol con cámara cada media hora. Mejora un momento y vuelve a ahogarse. Ahora habla de a dos palabras y le tiemblan las manos.',
    pregunta: '¿Qué le dices?',
    opciones: [
      { texto: 'Que siga cada media hora hasta medianoche y llame si no mejora.', correcta: false, retro: 'Lleva cuatro horas con alivio cada vez más corto y ya no completa frases. Esperar es perder el tiempo que ella necesita.' },
      { texto: 'Que suspenda el salbutamol, porque el temblor demuestra intoxicación.', correcta: false, retro: 'El temblor es frecuente y no decide. Dejarla sin broncodilatador camino a urgencias la pone en peligro.' },
      { texto: 'Que salga ya para urgencias, lleve el inhalador y cuente cuántas dosis le dio.', correcta: true, retro: 'Correcto. Habla entrecortado y el alivio no dura: es una crisis grave. El número de dosis le sirve al equipo para vigilar potasio, ritmo y lactato.' },
    ],
  },
  errores: [
    { error: 'Mandar a casa con salbutamol a horas fijas después de una crisis.', correccion: 'Autores británicos revisaron esa costumbre en niños y no hallaron prueba de beneficio. Puede esconder que la crisis vuelve [16]. Tras el alta se usa a demanda y se asegura el corticoide.' },
    { error: 'Agitar una vez y disparar dos.', correccion: 'Se agita justo antes de cada disparo. Medio minuto de espera ya cambia la dosis [15].' },
    { error: 'Creer que el asma leve no necesita antiinflamatorio.', correccion: 'En un ensayo con asma leve, budesonida con formoterol a demanda dejó la mitad de crisis que el salbutamol solo [17].' },
    { error: 'Negar la venta para «corregir» el sobreuso.', correccion: 'La persona se queda sin rescate y sin conversación. Se entrega, se cuenta y se remite.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué hace el salbutamol y qué no hace?', respuesta: 'Relaja el músculo del bronquio en unos cinco minutos, por cuatro a seis horas. No baja la inflamación.' },
    { objetivo: 2, pregunta: '¿Cuándo se suma ipratropio en el asma?', respuesta: 'En las crisis moderadas y graves, durante las primeras una o dos horas. No es tratamiento de todos los días.' },
    { objetivo: 3, pregunta: '¿Por qué el salbutamol en dosis muy altas puede parecer un asma que empeora?', respuesta: 'Porque sube el ácido láctico y la persona respira más rápido para compensar. El pecho puede silbar menos mientras el ahogo crece.' },
    { objetivo: 3, pregunta: '¿Qué preguntas antes de que alguien use ipratropio?', respuesta: 'Si le cuesta orinar, si tiene la próstata grande, si tiene glaucoma y si ya usa otro antimuscarínico.' },
    { objetivo: 4, pregunta: '¿Desde cuántos envases al año se habla de sobreuso y qué se observó?', respuesta: 'Desde tres. En Suecia, a más envases, más crisis y más muertes; con once o más, el riesgo de morir fue más del doble.' },
    { objetivo: 5, pregunta: '¿Qué haces cuando alguien compra otro rescate demasiado pronto?', respuesta: 'Lo entregas, cuentas los envases, preguntas por síntomas y despertares, averiguas si usa corticoide y remites con esos datos por escrito.' },
  ],
  resumen: [
    'El salbutamol y el ipratropio abren el bronquio por unas horas. Ninguno trata la inflamación.',
    'En el asma, el rescate nunca va solo: siempre debe haber corticoide inhalado en el esquema.',
    'Más ahogo con menos silbido, después de mucho salbutamol, hace pensar en lactato alto.',
    'Tres envases de rescate en un año son una alerta. Se cuenta, se pregunta y se remite.',
    'Nunca se le quita el alivio a quien está mal controlado.',
  ],
  referencias: [GINA, NWARU, LIEDTKE, STEPHENSON, EKICI, TASHKIN, MANDALA, GOLD, KIRKLAND, NAJOUT, ELGASSIM, SEARS, SPITZER, COLOMBIA, QAQISH, WARRAICH, NOVEL],
  keywords: ['salbutamol', 'ipratropio', 'sobreuso de SABA', 'inhalador de rescate', 'lactato por salbutamol', 'SABINA Colombia'],
};
