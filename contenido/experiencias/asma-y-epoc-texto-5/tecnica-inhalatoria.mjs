/**
 * El caso de Monsalve es ficticio, construido para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, desde PubMed y PubMed Central:
 *   texto completo: Rigby 2024 (los siete pasos y los errores por aparato) y
 *     resumen oficial de GINA 2026 (Reddel 2026).
 * Solo resumen: Sanchis 2016, Price 2017 (CRITIKAL), Usmani 2018, Qaqish 2021,
 *   Piérart 1999, Zar 1999, Marko 2025 y Al-Kharouf 2023.
 * De Talavera-López 2023 y Sanders 2015 se usan las figuras y sus leyendas.
 *
 * Diferencias entre fuentes: Usmani encontró 299 maneras de describir un
 * «error crítico», así que los porcentajes de errores no se comparan entre
 * estudios. Rigby pide de 5 a 10 segundos de aire sostenido y al menos 5 en la
 * EPOC; la clase usa «cinco segundos, o diez si se puede». El lavado de la
 * cámara con jabón de loza se midió en ocho adultos sanos: es una prueba
 * pequeña y la clase lo dice.
 *
 * Cálculos propios: 0,28 → los errores críticos bajan a cerca de la cuarta
 * parte; 45,6 ÷ 11,5 = unas cuatro veces; 93 − 67 = 26 puntos.
 */
import { RIGBY, USMANI, CRITIKAL, SANCHIS, GINA, QAQISH, MARKO, ALKHAROUF, PIERART, ZAR } from './fuentes.mjs';

export default {
  titulo: 'Enseñanza y verificación de la técnica inhalatoria: pMDI con cámara y polvo seco',
  estiloCitas: 'vancouver',
  duracion: 24,
  bienvenida: { texto: 'Antes de empezar, respira. Una vez lento, como si olieras una flor. Otra vez rápido y hondo, como cuando te asustas. Esas dos aspiraciones son casi toda la clase. Te doy la bienvenida de nuevo al Curso de Farmacoterapia del Asma y la EPOC. Hoy vas a enseñar con las manos, así que si tienes un inhalador vacío cerca, tráelo.' },
  objetivo: 'El objetivo de esta clase es que puedas enseñar en cinco minutos a usar un aerosol con cámara y un inhalador de polvo seco, que reconozcas el error que más importa en cada uno y que compruebes que la persona aprendió, hoy y dentro de unas semanas.',
  gancho: {
    titulo: 'El hombre que sabía soplar',
    texto: 'Monsalve sopla vidrio en Cogua. Hace floreros, lámparas y unos pájaros que se venden solos. Tiene cincuenta y tres años y asma. Usa un polvo seco mañana y noche, y un aerosol de salbutamol cuando se aprieta. Este mes lo ha usado casi a diario. Le propones revisar cómo inhala, y se ofende un poco. «Vea, yo llevo treinta años viviendo del aire. ¿Usted me va a enseñar a respirar a mí?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Una profesional explica algo a un grupo pequeño de pacientes, con material sobre la mesa.',
      pie: 'Enseñar una técnica se parece más a un taller que a una charla. Alguien muestra, alguien repite y se vuelve a intentar.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/perro-con-camara-espaciadora-y-mascarilla.webp', ancho: 742, alto: 560,
      alt: 'Un perro blanco y negro sentado, con una mascarilla en el hocico unida a una cámara transparente y a un aerosol que sostiene una persona.',
      pie: 'Un perro recibe su aerosol con cámara y mascarilla, en un artículo de veterinaria. Nadie le puede explicar que coordine. Respira tranquilo y la cámara le guarda la nube. Por la misma razón se usa con bebés. La foto muestra el principio, y no reemplaza las instrucciones para personas.',
      credito: { fuente: 'Talavera-López J, Sáez-Mengual O, Fernández-del-Palacio MJ. Vet Sci. 2023;10(9):548, figura 1', url: 'https://doi.org/10.3390/vetsci10090548', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/camara-espaciadora-de-carton.webp', ancho: 610, alto: 400,
      alt: 'Cámara espaciadora con forma de vaso azul de cartón y dos tapas blancas, una con entrada para el aerosol y otra con boquilla.',
      pie: 'Una cámara de cartón que se arma y se desarma. Sirve para llevarla en un bolso o para los sitios donde no hay de plástico. La imagen la publicaron personas vinculadas a su desarrollo. Que exista no significa que se consiga en tu ciudad.',
      credito: { fuente: 'Sanders M, Bruin R. Pulm Med. 2015;2015:176194, figura 3', url: 'https://doi.org/10.1155/2015/176194', licencia: 'CC BY 3.0', cambios: 'Recorte: solo la cámara armada.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Aprendiste a montar en bicicleta. ¿Fue leyendo, mirando o intentándolo con alguien al lado?',
      respuesta: 'Intentándolo. Con el inhalador ocurre igual. Un folleto informa, y lo que enseña es hacerlo mientras otro mira.',
    },
    {
      pregunta: '¿Cuál de estos dos se aspira despacio: el aerosol o el polvo seco?',
      respuesta: 'El aerosol. Si dudaste, no te preocupes: es la confusión más común, y también la que más vas a corregir.',
    },
  ],
  objetivos: [
    'Demostrar los pasos del aerosol con cámara.',
    'Demostrar los pasos del inhalador de polvo seco.',
    'Reconocer el error que más pesa en cada aparato.',
    'Verificar lo aprendido y programar una nueva revisión.',
    'Explicar el cuidado de la cámara y qué hacer cuando no hay una.',
  ],
  conceptos: [
    { icono: 'Container', termino: 'Cámara espaciadora', definicion: 'Un tubo entre el aerosol y la boca. Guarda la nube un momento, frena las gotas y quita el afán de coordinar [1].' },
    { icono: 'AlertTriangle', termino: 'Error crítico', definicion: 'Una falla que reduce mucho lo que llega al pulmón. No hay una lista única: una revisión halló 299 maneras de describirlo [2].' },
    { icono: 'Repeat', termino: 'Enseñar de vuelta', definicion: 'La persona te muestra lo que entendió. Si algo falla, se corrige y lo repite hasta que sale completo.' },
    { icono: 'Timer', termino: 'Aire sostenido', definicion: 'Quedarse sin botar el aire entre cinco y diez segundos, para que el medicamento alcance a depositarse [1].' },
  ],
  mapa: {
    centro: 'Dos maneras de aspirar',
    ramas: [
      { titulo: 'Aerosol', icono: 'Container', nodos: ['Agitar justo antes', 'Un disparo cada vez', 'Lento, de 3 a 5 segundos'] },
      { titulo: 'Polvo seco', icono: 'Wind', nodos: ['Cargar', 'No soplar adentro', 'Fuerte y hondo'] },
      { titulo: 'Los dos', icono: 'CheckCircle2', nodos: ['Botar el aire antes', 'Labios sellados', 'Sostener', 'Enjuagar si lleva corticoide'] },
      { titulo: 'Enseñar', icono: 'GraduationCap', nodos: ['Muéstreme', 'Le muestro', 'Muéstreme otra vez', 'Nueva fecha'] },
      { titulo: 'La cámara', icono: 'Droplets', nodos: ['Lavar con jabón de loza', 'Secar sola', 'Botella, si no hay otra'] },
    ],
  },
  secciones: [
    {
      titulo: '«Muéstreme»',
      parrafos: [
        'No discutes. Un maestro no se convence con palabras. «Tiene razón, de aire sabe usted. Muéstreme cómo hace con el aerosol».',
        'Lo saca del bolsillo, se lo pone en la boca, oprime y toma el aire de un golpe, como un sorbo de agua fría. Después agarra el de polvo. Lo carga y lo aspira con suavidad, casi con respeto. «Este es el del día a día. Hay que tomarlo con calma».',
        'Los tiene al revés. Al aerosol le dio el golpe y al polvo la caricia. En su oficio, el aire entra rápido y sale lento. Nadie le había dicho que inhalar un medicamento era otro oficio.',
        'No es un caso raro. En más de tres mil seiscientos adultos con asma, **uno de cada tres que usaban polvo seco aspiraba con poca fuerza**. De quienes usaban aerosol, uno de cada cuatro lo disparaba antes de empezar a aspirar. Los dos errores iban de la mano con un asma peor controlada [3].',
        'Fíjate en lo que hiciste primero: pedir que mostrara. Si hubieras preguntado «¿sabe usarlo?», hoy se iría igual que llegó.',
      ],
    },
    {
      titulo: 'El aerosol: agitar, disparar, sorber lento',
      parrafos: [
        'Empiezas por el aerosol, y le pones una cámara. Con ella, el disparo queda atrapado en el tubo y él puede aspirarlo sin afán. Se recomienda para todos, no solo para niños o ancianos [1].',
        'Lo dices en voz alta mientras lo haces. Destapar. Mirar el contador. **Agitar.** Encajar en la cámara. Botar todo el aire hacia un lado. Sellar los labios. Disparar una vez. Aspirar lento, contando hasta cuatro o cinco. Sostener el aire cinco segundos, o diez si se puede. Soltar.',
        'Si toca otra inhalación, se agita otra vez. Suena exagerado y no lo es. El medicamento se separa del gas en segundos, como el pulpo del jugo. GINA lo advierte con el salbutamol: si pasa medio minuto entre agitar y disparar, un frasco nuevo puede soltar **tres o cuatro veces la dosis**, y uno viejo, mucho menos. Con budesonida y formoterol sucede lo contrario. Para no enredarse, se agita siempre, justo antes de cada disparo [5].',
        'Un disparo por aspiración, nunca dos juntos. Y hay una excepción a lo lento y sostenido. Cuando alguien está muy ahogado, o es un niño pequeño, respira normal dentro de la cámara, varias veces por cada disparo [5]. A quien se está ahogando no se le pide que contenga el aire.',
      ],
    },
    {
      titulo: 'El polvo: cargar, botar el aire lejos, jalar con ganas',
      parrafos: [
        'Con el polvo, Monsalve descubre que su sorbo de agua fría sí servía. Solo que era para este.',
        'Los pasos cambian. Se abre y se carga, hasta oír o sentir el clic. Se bota todo el aire, **lejos del aparato**, porque el vapor de la boca humedece el polvo. Se sellan los labios. Y se aspira fuerte y hondo desde el primer instante, dos o tres segundos. Se saca de la boca, se sostiene el aire, se cierra [1].',
        'Lo de «desde el primer instante» importa. El polvo se levanta al comienzo. Quien arranca suave y aprieta al final llegó tarde.',
        'Adviértele algo que confunde a muchos. Con el polvo casi no se siente nada: ni gas, ni frío, a veces ni sabor. La tentación es repetir la dosis «por si acaso». La prueba de que salió es el contador, no la lengua.',
        'Y un paso que comparten los dos aparatos cuando el inhalador de mantenimiento lleva corticoide: enjuagarse la boca y botar el agua [5].',
      ],
    },
    {
      titulo: 'Que lo devuelva bien hecho',
      parrafos: [
        '«Ya entendí», dice. Todos dicen eso. Le entregas la cámara. «Ahora usted me enseña a mí».',
        'La primera vez se salta botar el aire. La segunda, no sostiene. A la tercera sale completo. Eso, repetir hasta que salga, tiene nombre en la investigación y también pruebas. Al juntar los estudios, **enseñar bajó los errores graves a cerca de la cuarta parte**, con cualquier aparato [7].',
        '¿Un video ayuda? En un ensayo con ciento tres personas, a unas las instruyeron con palabras y a otras con un video, y todas practicaron hasta lograrlo. Tres meses después usaba bien el inhalador el noventa y tres por ciento del grupo del video. En el otro, el sesenta y siete [8]. El estudio es pequeño, pero la idea cuesta poco. Con permiso de Monsalve, lo grabas haciéndolo bien, en su propio celular. Cuando dude en la casa, se verá a sí mismo.',
        'Tampoco te confíes. Una técnica aprendida puede dañarse en uno o dos meses [1]. Por eso la clase tiene segunda parte, y es una fecha.',
      ],
    },
    {
      titulo: 'La cámara también se cuida',
      parrafos: [
        'Él levanta la cámara contra la luz, como hace con sus floreros. «Está opaca. Eso es que tiene carga», comenta. Tiene ojo. El plástico se carga de electricidad y las gotas se le pegan a la pared, en vez de seguir hacia la boca.',
        'El remedio está en la cocina: jabón líquido de loza. En ocho adultos sanos midieron cuánto salbutamol llegaba al pulmón. Con una cámara recién sacada del empaque llegó cerca de una décima parte. Con una cubierta de jabón, casi la mitad. El efecto duró al menos cuatro semanas [9]. Son ocho personas y salbutamol. Aun así, lavar es barato, y hay que hacerlo de todos modos.',
        'Entonces: una vez al mes, agua tibia y unas gotas de jabón, y que escurra sola. Con el trapo no, porque frotar es justo lo que carga el plástico. Si el fabricante pide enjuagar la boquilla, se hace.',
        '¿Y donde no hay cámara? En una crisis, una botella plástica de medio litro, con el aerosol bien sellado en el fondo, dilató los bronquios de los niños de forma parecida a una cámara comercial. Un vaso desechable, en cambio, casi no sirvió [10]. Es una salida para la urgencia. No reemplaza la que hay que conseguir.',
      ],
    },
    {
      titulo: 'Un oficio nuevo a los cincuenta y tres',
      parrafos: [
        'Antes de que se vaya, anotas qué falló hoy: aerosol rápido y sin agitar, polvo con poca fuerza. Es la única forma de saber, la próxima vez, si aprendió o si solo te cayó en gracia. Ese renglón también le sirve a su médica. Un mes de salbutamol casi diario ya era motivo de consulta, y ahora ella sabrá que el polvo no estaba llegando.',
        'No le prometes que con esto baste. Quienes estudian los errores lo dicen con cuidado: se asocian con más crisis [2]. Una asociación no dice cuánto va a mejorar él al corregirlos. Si en unas semanas sigue apretado, el tratamiento se revisa.',
        'Vuelve a los quince días. Trae una caja envuelta en periódico. «Muéstreme», le dices, y él lo hace: agita, bota el aire, sorbe lento. Con el polvo, jala como si se le fuera la vida. Este mes ha usado el salbutamol dos veces.',
        'En la caja hay un pájaro de vidrio azul. «Para hacerlo, uno sopla lento y parejo», explica. «Yo creía que con eso ya sabía de aire». Se queda pensando. «Pero soplar es la mitad. Nadie me había enseñado la otra».',
        'GINA pide revisar la técnica de forma regular, no una sola vez [5]. Queda el pájaro sobre la vitrina, para que no se te olvide volver a preguntar.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Los dos aparatos, paso a paso',
      alt: 'Tabla que compara los pasos del aerosol con cámara y del polvo seco, desde revisar el contador hasta enjuagar la boca.',
      columnas: ['Paso', 'Aerosol con cámara', 'Polvo seco'],
      filas: [
        ['1. Revisar', 'Contador y tapa', 'Contador y tapa'],
        ['2. Preparar', 'Agitar y encajar en la cámara', 'Cargar hasta el clic; no agitar'],
        ['3. Botar el aire', 'Todo, hacia un lado', 'Todo, lejos del aparato'],
        ['4. Boca', 'Sellar los labios, mentón arriba', 'Sellar los labios, mentón arriba'],
        ['5. Aspirar', 'Un disparo; lento, 3 a 5 segundos', 'Fuerte y hondo, 2 a 3 segundos'],
        ['6. Sostener', '5 a 10 segundos', '5 a 10 segundos'],
        ['7. Terminar', 'Tapar; agitar otra vez si hay segunda dosis', 'Cerrar; cargar otra vez si hay segunda dosis'],
      ],
      nota: 'Si el inhalador de mantenimiento lleva corticoide, enjuagar y botar el agua. En la EPOC se sostiene el aire cinco segundos o lo que se pueda.',
      fuente: 'Elaborada con Rigby, 2024 [1], y el resumen de GINA 2026 [5].',
    },
    {
      tipo: 'grafico', despuesDe: 1, titulo: 'Errores que más se repiten',
      alt: 'Gráfico de barras con errores frecuentes: en aerosol, 45 % coordina mal, 44 % aspira a velocidad equivocada y 46 % no sostiene el aire. En polvo seco, 29 % prepara mal, 46 % no bota el aire y 37 % no sostiene.',
      eje: 'Porcentaje de personas observadas',
      barras: [
        { etiqueta: 'Aerosol: coordina mal', valor: 45, rotulo: '45 %', tono: 'alto' },
        { etiqueta: 'Aerosol: velocidad equivocada', valor: 44, rotulo: '44 %', tono: 'alto' },
        { etiqueta: 'Aerosol: no sostiene el aire', valor: 46, rotulo: '46 %', tono: 'alto' },
        { etiqueta: 'Polvo: prepara mal la dosis', valor: 29, rotulo: '29 %', tono: 'alerta' },
        { etiqueta: 'Polvo: no bota el aire antes', valor: 46, rotulo: '46 %', tono: 'alerta' },
        { etiqueta: 'Polvo: no sostiene el aire', valor: 37, rotulo: '37 %', tono: 'alerta' },
      ],
      nota: '144 artículos publicados entre 1975 y 2014, con más de 54.000 personas. Una misma persona puede cometer varios.',
      fuente: 'Sanchis et al., 2016 [4].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 4, titulo: 'Una enseñanza de cinco minutos',
      alt: 'Línea de tiempo con cinco momentos: mirar, demostrar, repetir, anotar y volver a mirar en unas semanas.',
      hitos: [
        { cuando: 'Minuto 1', titulo: '«Muéstreme»', texto: 'Mira sin corregir. Escoge el error que más pesa.', tono: 'normal' },
        { cuando: 'Minuto 2', titulo: '«Le muestro»', texto: 'Hazlo tú con un aparato vacío, diciendo cada paso.', tono: 'normal' },
        { cuando: 'Minutos 3 y 4', titulo: '«Muéstreme otra vez»', texto: 'Repite hasta que salga completo una vez. Suele tomar dos o tres intentos.', tono: 'bien' },
        { cuando: 'Minuto 5', titulo: 'Anotar y grabar', texto: 'Qué falló, qué se corrigió. Un video en su propio celular, si quiere.', tono: 'normal' },
        { cuando: 'De 2 a 8 semanas', titulo: 'Volver a mirar', texto: 'La técnica puede deteriorarse en uno o dos meses [1].', tono: 'alerta' },
      ],
      nota: 'Los minutos son una guía práctica. El plazo de la nueva cita depende del riesgo de cada persona.',
      fuente: 'Elaborada con las referencias [1] y [7].',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta', titulo: 'Agitar y disparar, sin pausa en medio',
      texto: 'Agitar, contestar el teléfono y disparar no es lo mismo que agitar y disparar. Con el salbutamol, esa pausa puede multiplicar la dosis en un frasco nuevo y reducirla en uno viejo [5,6].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer agita el aerosol una vez y dispara dos inhalaciones seguidas en la cámara. ¿Qué corriges?',
      opciones: [
        { texto: 'Nada: la cámara guarda las dos y las puede aspirar juntas con calma', correcta: false, retro: 'Se pierde medicamento en la cámara y el segundo disparo sale sin agitar.' },
        { texto: 'Que agite antes de cada disparo y aspire uno a la vez', correcta: true, retro: 'Correcto. Agita, dispara, aspira, sostiene. Y vuelve a empezar para la segunda.' },
        { texto: 'Que espere medio minuto después de agitar para que se asiente', correcta: false, retro: 'Al revés. Esa espera es la que altera la dosis.' },
      ],
    },
    {
      despuesDe: 3, objetivo: [2, 3],
      pregunta: '¿Cuál es el error que más te preocupa en alguien que usa polvo seco?',
      opciones: [
        { texto: 'Que olvide agitarlo muy bien', correcta: false, retro: 'El polvo no se agita. Eso es del aerosol.' },
        { texto: 'Que aspire suave y despacio', correcta: true, retro: 'Eso es. Sin fuerza, el polvo no se levanta. Se vio en uno de cada tres usuarios y con peor control del asma.' },
        { texto: 'Que no sienta ningún sabor', correcta: false, retro: 'Es normal no sentir casi nada. Se mira el contador.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'Un papá seca la cámara con un trapo para que quede brillante. ¿Qué le dices?',
      opciones: [
        { texto: 'Que la deje escurrir sola, porque al frotarla el plástico se carga', correcta: true, retro: 'Correcto. La capa de jabón seca ayuda a que el medicamento no se pegue a la pared.' },
        { texto: 'Que mejor no la lave nunca, para que el plástico no se desgaste', correcta: false, retro: 'Una cámara sin lavar retiene más medicamento y ensucia la boquilla.' },
        { texto: 'Que la hierva cada semana, que es la única manera de limpiarla', correcta: false, retro: 'El calor puede deformarla. Agua tibia y jabón de loza alcanzan.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Practica en voz alta',
      texto: 'Explica los siete pasos del aerosol a alguien de tu casa y pídele que te los devuelva. Después mide lo que sabes con el examen de asma y EPOC.',
      boton: 'Ir al examen', ruta: '/examenes/examen-de-asma-y-epoc',
    },
    {
      titulo: 'Un niño que respira rápido',
      texto: 'Entra al caso de bronquiolitis y fíjate en cuándo un inhalador no es la respuesta, por bien que se use.',
      boton: 'Ver el caso', ruta: '/casos-clinicos/bronquiolitis',
    },
  ],
  ejemploResuelto: {
    titulo: 'La abuela que inhala por la nieta',
    enunciado: 'Una niña de 4 años usa fluticasona en aerosol, con una cámara de boquilla. La abuela se la da mientras ve televisión. La niña mastica la boquilla, bota el aire por la nariz y la abuela dispara dos veces seguidas. Tose todas las noches.',
    pasos: [
      { titulo: 'Mira completo', accion: 'Dejas que la abuela lo haga entero, sin interrumpir.', porque: 'Si corriges en el primer segundo, no ves los otros errores.' },
      { titulo: 'Escoge lo que más pesa', accion: 'La niña no sella los labios. Casi nada le llega.', porque: 'De todos los errores, este deja sin efecto a los demás pasos.' },
      { titulo: 'Cambia el sistema, no a la niña', accion: 'Propones una mascarilla que selle nariz y boca, y respiración tranquila, varias veces por disparo.', porque: 'En niños pequeños se respira normal, con mascarilla hasta que puedan usar la boquilla [5].' },
      { titulo: 'Ajusta el disparo', accion: 'Uno cada vez, agitando antes de cada uno.', porque: 'Así cada nube sale con su dosis.' },
      { titulo: 'Que te lo devuelva', accion: 'La abuela lo hace con la mascarilla. La niña lo hace con su muñeca.', porque: 'Los errores bajan cuando la persona practica frente a quien enseña [7].' },
      { titulo: 'Avisa y cita', accion: 'Cuentas a quien la trata lo de la tos nocturna. Nueva revisión en dos semanas.', porque: 'La tos puede ser por la técnica o por otra causa. Alguien tiene que volver a mirar.' },
    ],
    conclusion: 'A Monsalve hubo que enseñarle dos respiraciones. A la niña, ninguna: se cambió el aparato para que le bastara la suya.',
  },
  practica: {
    titulo: 'Tres videos de celular', objetivo: [1, 2, 3, 4],
    enunciado: 'Tres personas te mandan un video. Primera: agita el aerosol, dispara al aire para probar, lo encaja en la cámara, bota el aire, dispara, aspira en un segundo y suelta. Segunda: carga el polvo, bota el aire dentro de la boquilla, aspira fuerte y sostiene. Tercera: hace todo bien con el polvo y repite la dosis porque «no sentí nada».',
    preguntas: [
      '¿Cuál es el error que más pesa en cada video?',
      '¿Qué frase corta le mandarías a cada uno?',
      '¿Cómo vas a saber que aprendieron?',
    ],
    pistas: [
      'En el primero hay más de un error. Busca la velocidad.',
      'Botar el aire está bien. Importa dónde.',
      'Piensa en qué reemplaza al sabor.',
    ],
    solucion: [
      'Primera: aspira muy rápido y no sostiene. Segunda: sopla dentro del aparato y humedece el polvo. Tercera: duplica la dosis.',
      'Primera: «Lento, contando hasta cuatro, y aguante hasta cinco». Segunda: «Bote el aire hacia el hombro, no en la boquilla». Tercera: «Si el contador bajó un número, la dosis salió. No la repita».',
      'Pides un segundo video después de la corrección, y otro dentro de un mes.',
      'La tercera necesita además una pregunta: desde cuándo la duplica. Se le cuenta a quien formula, porque ha recibido el doble.',
    ],
  },
  caso: {
    titulo: 'Se le acabó el tiempo a la fila', objetivo: 4,
    contexto: 'Hay nueve personas esperando. Un hombre de 66 años con EPOC recibe su primer inhalador de polvo seco. Dice que ya vio un video y que entendió. Trae los dedos firmes y buen ánimo.',
    pregunta: '¿Qué haces con un minuto disponible?',
    opciones: [
      { texto: 'Le entregas el folleto, le subrayas los pasos importantes y le deseas suerte', correcta: false, retro: 'Se irá con papel y sin que nadie lo haya visto aspirar. Si hay un error, lo repetirá todos los días.' },
      { texto: 'Le pides que lo haga una vez, corriges un solo error y lo citas mañana con calma', correcta: true, retro: 'Correcto. Un minuto alcanza para ver y corregir lo que más pesa. Lo demás va en una cita que sí existe.' },
      { texto: 'Le pides que vuelva otro día por el inhalador, cuando haya tiempo para enseñarle', correcta: false, retro: 'Se queda sin tratamiento por un problema de la fila. Empieza hoy, y se completa mañana.' },
    ],
  },
  errores: [
    { error: 'Corregir siete cosas a la vez.', correccion: 'Se escoge la que más pesa: en el polvo, la fuerza; en el aerosol, agitar y aspirar lento. Las demás van después.' },
    { error: 'Enseñar igual el aerosol y el polvo.', correccion: 'Uno se aspira lento y el otro con fuerza [1]. Quien usa los dos necesita practicarlos juntos.' },
    { error: 'Agitar una vez para dos disparos.', correccion: 'Se agita justo antes de cada uno [5].' },
    { error: 'Dar por terminada la enseñanza el día de la entrega.', correccion: 'La técnica puede deteriorarse en uno o dos meses [1]. Se pone fecha para volver a mirar.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cómo se aspira un aerosol con cámara?', respuesta: 'Un disparo, y aspirar lento entre tres y cinco segundos. Después se sostiene el aire de cinco a diez.' },
    { objetivo: 2, pregunta: '¿Dónde se bota el aire antes de usar el polvo seco?', respuesta: 'Lejos del aparato, porque el vapor de la boca humedece el polvo.' },
    { objetivo: 3, pregunta: '¿Por qué importa agitar justo antes de disparar?', respuesta: 'Porque el medicamento se separa del gas en segundos y la dosis puede salir multiplicada o muy baja.' },
    { objetivo: 4, pregunta: '¿Qué frase reemplaza a «¿entendió?»?', respuesta: '«Muéstreme cómo lo va a hacer en la casa».' },
    { objetivo: 5, pregunta: '¿Cómo se lava una cámara de plástico?', respuesta: 'Con agua tibia y jabón líquido de loza, y se deja escurrir y secar sola.' },
  ],
  resumen: [
    'Aerosol: agitar justo antes, un disparo, aspirar lento. Polvo seco: cargar, botar el aire lejos, aspirar fuerte.',
    'La cámara sirve a todas las edades. En una crisis o en niños pequeños se respira normal dentro de ella.',
    'Primero se mira, después se muestra y al final la persona lo devuelve bien hecho.',
    'La enseñanza baja los errores graves, y se gasta en uno o dos meses. Necesita una segunda fecha.',
    'La cámara se lava con jabón de loza y se seca sola.',
  ],
  referencias: [RIGBY, USMANI, CRITIKAL, SANCHIS, GINA, QAQISH, MARKO, ALKHAROUF, PIERART, ZAR],
  keywords: ['técnica inhalatoria', 'pMDI con cámara espaciadora', 'inhalador de polvo seco', 'errores en el uso de inhaladores', 'agitar el inhalador', 'enseñanza de la técnica inhalatoria', 'lavado de la cámara espaciadora', 'inhalador en niños pequeños'],
};
