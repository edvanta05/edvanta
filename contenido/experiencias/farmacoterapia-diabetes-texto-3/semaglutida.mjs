/**
 * Fuentes: ver fuentes.mjs. En esta clase, completos: Kane 2021 (semaglutida oral),
 * la revisión sobre FLOW en atención primaria (pedagogos), Min 2025, el metanálisis
 * de neuropatía óptica y el consenso 2026. Solo el resumen: SUSTAIN-6, PIONEER 6,
 * SOUL, FLOW, SELECT, STEP-HFpEF DM, el análisis de ensayos sobre neuropatía óptica
 * y el estudio de plumas compradas en internet.
 *
 * Cálculos propios: FLOW 331 / 1.767 = 18,7 % y 410 / 1.766 = 23,2 %; diferencia 4,48
 * puntos; 1 / 0,0448 = 22,3, es decir 23 personas en 3,4 años.
 *
 * No se abrió la ficha técnica. La tableta de 1,5, 4 y 9 mg no se pudo comprobar y no
 * se menciona como dato: la clase pide mirar la presentación.
 */
import { min, kane, pedagogos, falsificados, flow, sustain6, pioneer6, soul, select, stepHf, consenso, naionMeta } from './fuentes.mjs';

export default {
  titulo: 'Semaglutida subcutánea y oral: dosificación, evidencia cardiorrenal y seguridad',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Bienvenida, bienvenido de nuevo al Curso de Farmacoterapia de la Diabetes. Hoy toca el medicamento del que todo el mundo habla: la semaglutida. Lo conocen en el gimnasio, en las redes y en la fila del banco. Tú vas a conocerlo de otra manera. Vas a saber por qué una misma molécula puede ser una inyección semanal o una pastilla diaria con reglas muy estrictas, qué protege de verdad y qué hay detrás de lo que se dice de los ojos.' },
  objetivo: 'El objetivo de esta clase es que puedas explicar cómo se usa cada forma de la semaglutida, contar con cifras lo que protege en el corazón y el riñón, y reconocer las dos alertas de los ojos sin exagerarlas ni callarlas.',
  gancho: {
    titulo: 'La pastilla que no hacía nada',
    texto: 'Cecilia tiene 67 años y toma semaglutida en tabletas desde hace cuatro meses. Está en 14 miligramos y su hemoglobina glicosilada no se ha movido: 8,4 antes, 8,3 ahora. El médico está pensando en ponerle insulina. Tú le pides que te cuente su mañana, paso a paso. Se levanta, prepara el café con leche y saca del pastillero la dosis del día. Se toma juntas la levotiroxina, el losartán, la vitamina y la semaglutida, con el café. «Todo de una vez, para que no se me olvide nada», dice con orgullo. No falló el medicamento. ¿Cuántos errores alcanzas a contar?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/pacientes-taller.webp', ancho: 1200, alto: 800,
      alt: 'Una profesional de la salud explica unas láminas a un grupo de personas sentadas alrededor de una mesa redonda.',
      pie: 'Pedirle a alguien que cuente su mañana, paso a paso, revela más que preguntarle si toma bien el medicamento.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/retinopatia-diabetica-proliferativa.webp', ancho: 800, alto: 735,
      alt: 'Foto del fondo de un ojo. Sobre el nervio óptico y alrededor hay una maraña de vasos finos y desordenados, con manchas de sangre y depósitos amarillos.',
      pie: 'Retinopatía diabética avanzada. Los vasos finos y enredados son nuevos, frágiles y sangran. La paciente tenía 30 años, diabetes tipo 1 mal controlada y un embarazo; no usaba semaglutida. Una retina así debe conocerse y tratarse antes de bajar la glucosa con rapidez.',
      credito: { fuente: 'Abdelaal AM, Alqahtani AS. Cureus. 2020;12(10):e11239, figura 2', url: 'https://doi.org/10.7759/cureus.11239', licencia: 'CC BY 3.0', cambios: 'Recorte: panel A.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/edema-del-disco-optico.webp', ancho: 791, alto: 440,
      alt: 'Cuatro fotos del nervio óptico a lo largo de un mes y, debajo, tres mapas de visión en los que la parte superior aparece en negro.',
      pie: 'Un infarto del nervio óptico. En A, el nervio meses antes. En B, al día siguiente del daño, el borde inferior está hinchado y pálido; en D, un mes después, ya se deshinchó. Los mapas E, F y G muestran en negro la zona que esta mujer de 59 años dejó de ver. El nervio se ve mejor, pero parte de la visión no volvió. Le ocurrió tras un cateterismo del cerebro, no por la semaglutida.',
      credito: { fuente: 'Yoon K, Chae SY, Kim K. Medicina (Kaunas). 2021;57(6):567, figura 3', url: 'https://doi.org/10.3390/medicina57060567', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles A a G.' },
    },
  ],
  activacion: [
    {
      pregunta: 'De cada 100 miligramos de semaglutida que alguien traga, ¿cuántos crees que llegan a la sangre?',
      respuesta: 'Menos de uno. Por eso un café, una vitamina o un sorbo de más pueden llevarse casi todo lo que se iba a absorber.',
    },
    {
      pregunta: 'Alguien te pregunta: «¿Es cierto que esa inyección deja ciego?». ¿Qué le contestarías hoy?',
      respuesta: 'Ni «eso es mentira» ni «sí, mejor no la use». Hay dos asuntos distintos, uno frecuente en la diabetes y otro muy raro. Al terminar vas a poder explicarlos por separado.',
    },
  ],
  objetivos: [
    'Enseñar la toma correcta de la semaglutida oral y descubrir por qué no funciona.',
    'Describir la subida de dosis de la forma inyectable y con qué medicamentos hay que tener cuidado.',
    'Contar con cifras lo que mostró en corazón, riñón e insuficiencia cardíaca.',
    'Explicar el riesgo de retinopatía y de neuropatía óptica, y saber cuándo es una urgencia.',
  ],
  conceptos: [
    { icono: 'Percent', termino: 'Biodisponibilidad', definicion: 'Parte de la dosis que llega a la sangre. En la semaglutida inyectada es del 89 %. En la tableta, del 0,8 % [1].' },
    { icono: 'Shuffle', termino: 'Potenciador de la absorción', definicion: 'Sustancia que acompaña a la semaglutida en la tableta y la ayuda a pasar por la pared del estómago.' },
    { icono: 'Target', termino: 'MACE', definicion: 'Sigla en inglés de evento cardiovascular mayor: infarto, ataque cerebrovascular o muerte de causa cardiovascular.' },
    { icono: 'Eye', termino: 'Retinopatía diabética', definicion: 'Daño de los vasos de la retina por años de glucosa alta. Puede avanzar mucho sin dar síntomas.' },
    { icono: 'AlertTriangle', termino: 'Neuropatía óptica isquémica anterior no arterítica', definicion: 'Falta súbita de riego en la entrada del nervio óptico. Quita la visión de un ojo de repente y sin dolor. Se abrevia NAION.' },
  ],
  mapa: {
    centro: 'Semaglutida',
    ramas: [
      { titulo: 'Tableta diaria', icono: 'Pill', nodos: ['En ayunas', 'Agua, y poca', 'Media hora de espera', 'Se guarda en su blíster'] },
      { titulo: 'Inyección semanal', icono: 'Syringe', nodos: ['0,25 mg', '0,5 mg', '1 mg', 'Cuatro semanas por paso'] },
      { titulo: 'Qué protege', icono: 'ShieldCheck', nodos: ['Corazón y arterias', 'Riñón: FLOW', 'Síntomas con obesidad'] },
      { titulo: 'Los ojos', icono: 'Eye', nodos: ['Retinopatía previa', 'Fondo de ojo antes', 'Pérdida súbita: urgencias'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una molécula, dos vidas muy distintas',
      parrafos: [
        'La semaglutida hace lo mismo que la liraglutida, pero se queda mucho más. Su vida media ronda los **siete días** [1]. Por eso una sola inyección alcanza para la semana.',
        'Esa permanencia tiene dos caras. Si a alguien se le olvida la hora, no pasa nada. Pero si le cae mal, la molestia no se va de un día para otro, porque el medicamento tampoco se va.',
        'La gran novedad fue convertirla en tableta. No era fácil. El estómago destruye las proteínas, y esta es una proteína pequeña. La solución fue ponerle al lado un ayudante que la protege y le abre paso por la pared del estómago.',
        'Funciona, aunque a duras penas. De la tableta llega a la sangre el **0,8 %**; de la inyección, el 89 % [1]. Imagina que llevas agua en las manos desde el río hasta la casa. Llega un poco, y con eso basta. Pero si en el camino alguien te empuja, no llega nada. El café con leche de Cecilia es ese empujón.',
      ],
    },
    {
      titulo: 'La pastilla que exige puntualidad',
      parrafos: [
        'La rutina se cuenta en una frase. **Al despertar, con el estómago vacío, entera, con poca agua y nada más durante media hora** [2].',
        'Cada palabra importa. Poca agua quiere decir hasta 120 mililitros, menos de medio vaso. Solo agua: ni café, ni jugo, ni aromática. Y la media hora incluye los demás medicamentos, no solo el desayuno. Más agua o más pastillas en el estómago diluyen al ayudante, y sin él la semaglutida se pierde.',
        'Hay un detalle que casi nadie cuenta. La tableta se guarda en su blíster **hasta el momento de tomarla**. No va en el pastillero [2].',
        'La dosis clásica sube así: 3 miligramos durante 30 días, luego 7, y después de otros 30 días, 14 si hace falta [2]. La de 3 no controla la glucosa; solo prepara el terreno. Mira siempre qué presentación tienes en la mano, porque los números de una marca o formulación nueva pueden ser otros.',
        '¿Y la **levotiroxina**, que también pide ayunas? Tomadas juntas, la exposición a la hormona tiroidea subió un 33 % en un estudio [2]. Se avisa al médico, se separan y se controla la TSH. Una salida que se ha propuesto es pasar la levotiroxina a la noche, lejos de la cena, pero no se ha estudiado junto con esta tableta.',
      ],
    },
    {
      titulo: 'La inyección que se sube mes a mes',
      parrafos: [
        'La forma inyectable tiene otro ritmo. Se empieza con **0,25 miligramos** una vez por semana. A las cuatro semanas se pasa a 0,5, y cuatro semanas más tarde, si hace falta, a 1 [3]. En diabetes existe también la dosis de 2 miligramos [1].',
        'El día se escoge pensando en la vida de la persona, y se respeta. No hay que ajustar la dosis por el riñón ni por el hígado [3]. Eso la hace muy cómoda en gente mayor con varios diagnósticos.',
        'Antes de la primera dosis, repasa la lista de medicamentos. La **gliptina** se retira, porque las dos trabajan por la misma vía. La sulfonilurea y la insulina se revisan, porque ahí nace la hipoglucemia [3].',
        'Y pregunta dónde la compró. Un grupo de investigadores pidió semaglutida sin fórmula a sitios ilegales de internet. Tres vendedores nunca enviaron nada. Los otros tres mandaron frascos con una pureza de **8 a 14 %**, cuando la etiqueta prometía 99, y con más cantidad de la anunciada [4]. El problema de comprar por ahí no es solo perder la plata. Es no saber qué se inyecta uno.',
      ],
    },
    {
      titulo: 'Lo que protege, contado en personas',
      parrafos: [
        'Los estudios de la semaglutida tienen nombres que vas a oír mucho. No hace falta memorizarlos todos. Basta con saber qué pregunta contestó cada uno.',
        '¿Protege las arterias? La inyección, sí. En SUSTAIN-6 los eventos mayores bajaron de 8,9 a 6,6 % en dos años [6]. ¿Y la tableta? El primer estudio, PIONEER 6, fue corto y solo demostró que era segura [7]. Hubo que esperar a SOUL, con 9.650 personas y cuatro años, para confirmarlo: 12 % contra 13,8 % [8]. La inyección ayudó incluso a personas sin diabetes, con sobrepeso y una enfermedad del corazón: 6,5 % contra 8 % [9].',
        '¿Protege el riñón? Aquí está la gran noticia. **FLOW** reunió a 3.533 personas con diabetes, enfermedad renal y albúmina en la orina. Con 1 miligramo semanal, el daño renal grave y las muertes de causa renal o cardiovascular bajaron un 24 % [5]. En números redondos, se evita un caso por cada 23 personas tratadas durante algo más de tres años. Fue con la inyección. Con la tableta, en SOUL, los resultados renales no fueron distintos del placebo [8].',
        '¿Ayuda en la insuficiencia cardíaca? Si la fracción de eyección está conservada y hay obesidad, mejora los síntomas y la distancia que la persona camina [10]. No es lo mismo que un corazón que se contrae poco. Ahí la historia de la liraglutida obliga a ir con cuidado.',
      ],
    },
    {
      titulo: 'Los ojos: dos preguntas que se confunden',
      parrafos: [
        'La primera es la **retinopatía**. En SUSTAIN-6 hubo más complicaciones de la retina con semaglutida que con placebo, un 76 % más en términos relativos [6]. La explicación más probable es que la glucosa bajó muy rápido en personas que ya tenían la retina enferma [11]. El problema parece ser la velocidad, más que la molécula.',
        'De ahí sale una regla sencilla. **Fondo de ojo antes de empezar** y controles después [11]. Si hay retinopatía avanzada, primero opina el oftalmólogo, y la dosis sube sin prisa.',
        'La segunda es más rara y más alarmante. Se llama neuropatía óptica isquémica anterior no arterítica. En palabras simples, es un infarto de la entrada del nervio óptico. La persona despierta sin ver una parte del campo de un ojo, y **no le duele**.',
        'Los estudios de seguimiento encontraron cerca del doble de casos con semaglutida [12]. ¿Asusta? Pongámoslo en personas. Es más o menos **un caso extra por cada 7.000 tratados en un año**. Además, quienes la usan suelen tener los mismos factores que causan el problema, como hipertensión, diabetes y apnea del sueño. Por eso todavía no se sabe con certeza cuánto se debe al medicamento.',
        'La conducta, en cambio, sí está clara. Pérdida súbita de visión: a urgencias ese mismo día. Si se confirma, la semaglutida se suspende [12].',
      ],
    },
    {
      titulo: 'La nueva mañana de Cecilia',
      parrafos: [
        'Contemos juntos. Tomaba café con leche en lugar de agua. Mezclaba cuatro medicamentos. No esperaba media hora. Y sacaba las tabletas del blíster los domingos para llenar el pastillero. **Cuatro errores, y ninguno por descuido**. Nadie se los había explicado.',
        'Le escribiste una rutina nueva y la probaron en voz alta. Al abrir los ojos, semaglutida con dos sorbos de agua. Después se baña, se viste y riega las matas. A la media hora, café y el resto. La levotiroxina quedó pendiente de una llamada al médico.',
        'También le pediste al doctor que esperara antes de formular insulina. Tenía sentido: el tratamiento anterior, en la práctica, **nunca había empezado** [2]. A los tres meses se vuelve a medir, y ahí sí se decide.',
        'Le advertiste algo más. Como ahora sí va a absorber la dosis, pueden aparecer las náuseas que nunca tuvo. Con 14 miligramos de golpe, el médico prefirió que volviera a 3 y subiera de nuevo.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Tableta e inyección, frente a frente',
      alt: 'La inyección es semanal y se absorbe casi por completo; la tableta es diaria, se absorbe en menos del 1 % y exige ayuno.',
      columnas: ['Aspecto', 'Inyección', 'Tableta'],
      filas: [
        ['Con qué frecuencia', 'Una vez por semana, el mismo día', 'Todos los días, al despertar'],
        ['Cuánto llega a la sangre', '89 %', '0,8 %'],
        ['Con comida', 'Da igual', 'Ayuno y media hora de espera'],
        ['Subida en diabetes', '0,25, 0,5 y 1 mg, cada cuatro semanas', '3, 7 y 14 mg, cada 30 días'],
        ['Protección del corazón', 'Demostrada', 'Demostrada en SOUL'],
        ['Protección del riñón', 'Demostrada en FLOW', 'Sin diferencia en SOUL'],
      ],
      nota: 'Pasar de una a otra no es cambiar miligramo por miligramo. Quien toma 14 mg al día pasa a 0,5 mg por semana [2].',
      fuente: 'elaborada con las referencias 1, 3, 2, 8 y 5.',
    },
    {
      tipo: 'flujo', despuesDe: 2,
      titulo: 'La tableta «no le hace nada»: qué preguntar',
      alt: 'Si la semaglutida oral no funciona, se revisa si la toma en ayunas, con agua sola, esperando media hora y sacándola del blíster en el momento.',
      preguntas: [
        { pregunta: '¿La toma al despertar, antes de cualquier otra cosa?', respuestas: [
          { cuando: 'No', hacer: 'Cambiar la hora. Con el estómago lleno casi no se absorbe.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Preguntar con qué la pasa.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Con agua sola, menos de medio vaso?', respuestas: [
          { cuando: 'Con café, jugo o un vaso lleno', hacer: 'Corregirlo y volver a medir en tres meses.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Preguntar qué hace después.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿Espera media hora para comer y para los otros medicamentos?', respuestas: [
          { cuando: 'No', hacer: 'Armar la rutina con algo que ya haga, como bañarse.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Preguntar dónde la guarda.', tono: 'bien', sigue: true },
        ] },
        { pregunta: '¿La saca del blíster en el momento?', respuestas: [
          { cuando: 'Usa pastillero', hacer: 'Dejar esa tableta fuera del pastillero.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'La técnica es buena. Hablar con el médico sobre la dosis u otra opción.', tono: 'normal' },
        ] },
      ],
      fuente: 'elaborado con las instrucciones de la referencia 2.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Los primeros tres meses de la inyección',
      alt: 'La semaglutida inyectable sube de 0,25 a 0,5 y a 1 mg por semana, con cuatro semanas en cada paso.',
      hitos: [
        { cuando: 'Antes', titulo: 'Preparar', texto: 'Fondo de ojo, antecedente de cáncer medular, retirar la gliptina y revisar insulina o sulfonilurea.', tono: 'alerta' },
        { cuando: 'Semanas 1 a 4', titulo: '0,25 mg', texto: 'Dosis de adaptación. No esperes que la glucosa cambie mucho.', tono: 'normal' },
        { cuando: 'Semanas 5 a 8', titulo: '0,5 mg', texto: 'Aquí suelen aparecer las náuseas. Porciones pequeñas y líquidos a sorbos.', tono: 'normal' },
        { cuando: 'Desde la semana 9', titulo: '1 mg', texto: 'Es la dosis que protegió el riñón en FLOW [5].', tono: 'bien' },
      ],
      nota: 'Si hay molestias, cada paso se puede alargar o devolver [3].',
    },
    {
      tipo: 'grafico', despuesDe: 4,
      titulo: 'Cuántas personas tuvieron el evento, en cada estudio',
      alt: 'En los cuatro estudios hubo menos eventos con semaglutida que con placebo; la diferencia mayor se vio en FLOW, de 23,2 a 18,7 %.',
      eje: 'Porcentaje de participantes con el evento principal de cada estudio.',
      barras: [
        { etiqueta: 'SUSTAIN-6, inyección: placebo', valor: 8.9, rotulo: '8,9 %', tono: 'alerta' },
        { etiqueta: 'SUSTAIN-6: semaglutida', valor: 6.6, rotulo: '6,6 %', tono: 'bien' },
        { etiqueta: 'SOUL, tableta: placebo', valor: 13.8, rotulo: '13,8 %', tono: 'alerta' },
        { etiqueta: 'SOUL: semaglutida', valor: 12.0, rotulo: '12,0 %', tono: 'bien' },
        { etiqueta: 'SELECT, sin diabetes: placebo', valor: 8.0, rotulo: '8,0 %', tono: 'alerta' },
        { etiqueta: 'SELECT: semaglutida', valor: 6.5, rotulo: '6,5 %', tono: 'bien' },
        { etiqueta: 'FLOW, riñón: placebo', valor: 23.2, rotulo: '23,2 %', tono: 'alerta' },
        { etiqueta: 'FLOW: semaglutida', valor: 18.7, rotulo: '18,7 %', tono: 'bien' },
      ],
      nota: 'Las personas, la duración y el evento son distintos en cada estudio. Compara cada pareja, no un estudio con otro.',
      fuente: 'referencias 6, 8, 9 y 5. Los porcentajes de FLOW se calcularon con el número de eventos.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Un ojo que deja de ver de repente',
      texto: 'Aunque no duela y aunque sea solo una sombra, va a urgencias el mismo día y no se aplica la siguiente dosis hasta que un oftalmólogo lo examine [12].',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Un señor toma la semaglutida oral a las 6, en ayunas, con un vaso grande de agua. Espera media hora y desayuna. ¿Qué corriges?',
      opciones: [
        { texto: 'La cantidad de agua, que debe ser menos de medio vaso.', correcta: true, retro: 'Hasta 120 mililitros. Más agua diluye al ayudante que hace posible la absorción.' },
        { texto: 'La hora, porque conviene tomarla después del desayuno.', correcta: false, retro: 'Al contrario. Con comida en el estómago casi no se absorbe.' },
        { texto: 'Nada, porque el agua no afecta a ningún medicamento.', correcta: false, retro: 'A este sí. Es una de las pocas tabletas en las que el volumen de agua cuenta.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una mujer con diabetes y albúmina alta en la orina quiere tableta porque le teme a la aguja. Su médico busca proteger el riñón. ¿Qué le cuentas?',
      opciones: [
        { texto: 'Que la tableta protege el riñón igual, porque es la misma molécula.', correcta: false, retro: 'Es la misma molécula, pero en SOUL los resultados renales no mejoraron con la tableta.' },
        { texto: 'Que ninguna de las dos formas sirve cuando el riñón ya está dañado.', correcta: false, retro: 'FLOW se hizo justamente en personas con enfermedad renal, y la inyección redujo el daño grave.' },
        { texto: 'Que la prueba renal es de la inyección, y le muestras la aguja para que la conozca.', correcta: true, retro: 'La evidencia de FLOW es con 1 mg semanal inyectado. Muchas personas pierden el miedo al ver lo corta que es la aguja.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿A quién le pides el fondo de ojo con más afán antes de empezar?',
      opciones: [
        { texto: 'A quien usa gafas para leer y tiene hemoglobina glicosilada de 6,8 %.', correcta: false, retro: 'También necesita su control anual, pero su glucosa no va a caer mucho y el riesgo es menor.' },
        { texto: 'A quien tiene 11 % de hemoglobina glicosilada y nunca se ha hecho el examen.', correcta: true, retro: 'Años de glucosa alta, retina desconocida y una bajada rápida por delante. Es la combinación de cuidado.' },
        { texto: 'A quien tuvo cirugía de cataratas el año pasado y ve muy bien.', correcta: false, retro: 'La catarata es del lente. Lo que preocupa aquí es la retina.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Ten la ficha de la semaglutida a la mano', texto: 'Cuando alguien pregunte por la dosis o por la tableta, contesta con la ficha abierta.', boton: 'Ver semaglutida', ruta: '/vademecum/semaglutida' },
    { titulo: 'Aplícalo en un caso de diabetes tipo 2', texto: 'Decide qué falta en el tratamiento de una persona y defiende tu recomendación.', boton: 'Ir al caso', ruta: '/casos-clinicos/diabetes-tipo-2' },
  ],
  ejemploResuelto: {
    titulo: '«Si mi azúcar está bien, ¿para qué?»',
    enunciado: 'Octavio, de 64 años, tiene diabetes tipo 2 y enfermedad renal: TFG de 44 y RAC de 620 mg/g. Su hemoglobina glicosilada es de 7,1 %. Toma metformina de 1.000 mg al día, dapagliflozina, losartán, atorvastatina y sitagliptina. La nefróloga le formuló semaglutida inyectable. Él no entiende por qué, si su azúcar está bien. ¿Cómo preparas ese inicio?',
    pasos: [
      { titulo: 'Contesta su pregunta primero', accion: 'Le dices que esta inyección no es por el azúcar, sino por la albúmina en la orina.', porque: 'Con su TFG y su RAC se parece a las personas de FLOW, donde se redujo el daño renal grave [5].' },
      { titulo: 'Quita lo que sobra', accion: 'Propones suspender la sitagliptina el mismo día.', porque: 'Las dos usan la vía del GLP-1. Juntas suman costo, no beneficio.' },
      { titulo: 'Busca al causante de bajones', accion: 'Confirmas que no toma sulfonilurea ni insulina.', porque: 'Con los demás medicamentos de su lista, la hipoglucemia es poco probable.' },
      { titulo: 'Pregunta por los ojos', accion: 'Pides la fecha del último fondo de ojo. Fue hace tres años, así que se programa.', porque: 'Un riñón enfermo por diabetes suele venir con una retina enferma.' },
      { titulo: 'Protege el riñón de las náuseas', accion: 'Le explicas que, si vomita y no retiene líquidos, debe pausar la dapagliflozina y llamar.', porque: 'La deshidratación daña el riñón que se quiere cuidar.' },
    ],
    conclusion: 'Octavio empezó con 0,25 mg, sin sitagliptina y con cita de oftalmología. La meta es llegar a 1 mg, la dosis del estudio, al paso que su estómago permita.',
  },
  practica: {
    titulo: 'Las manchas de Pilar', objetivo: [4, 2],
    enunciado: 'Pilar tiene 52 años y diabetes desde hace catorce. Nunca le han examinado la retina. Hace cuatro meses empezó semaglutida inyectable con una hemoglobina glicosilada de 11,2 %. Subió cada cuatro semanas, sin saltarse pasos, y ya está en 7,3 %. Todos la felicitan. Hoy te cuenta, de pasada, que desde ayer ve «como hilitos negros flotando» con el ojo izquierdo. No le duele.',
    preguntas: [
      '¿Qué te preocupa y por qué justamente ahora, si su control mejoró?',
      '¿Con qué rapidez debe verla un oftalmólogo?',
      '¿Qué se pudo hacer distinto antes de empezar?',
    ],
    pistas: [
      'Fíjate en cuánto bajó y en qué tiempo.',
      'Unos hilos flotando de repente pueden ser sangre dentro del ojo.',
      'Catorce años de diabetes sin un examen de retina es un dato, no un detalle.',
    ],
    solucion: [
      '**Qué preocupa.** Una retinopatía que ya estaba y que empeoró con una bajada rápida de la glucosa. Los hilos pueden ser una hemorragia.',
      '**Cuándo.** Hoy, por urgencias. Que no espere la cita de control.',
      '**La semaglutida.** No se retira por cuenta propia. El oftalmólogo y el médico deciden si se frena la subida mientras tratan la retina.',
      '**Antes de empezar.** Fondo de ojo. Con retinopatía avanzada, primero se trata y después se sube la dosis más despacio [11].',
      'No es una razón para dejar mal controlada la diabetes. A largo plazo, bajar la glucosa protege la retina.',
    ],
  },
  caso: {
    titulo: 'Un lunes por la mañana', objetivo: [4],
    contexto: 'Rubén tiene 58 años, hipertensión, apnea del sueño y diabetes tipo 2. Usa semaglutida de 1 mg los domingos desde hace un año. Hoy lunes despertó viendo «una cortina gris» en la mitad inferior del ojo derecho. No le duele, no tiene el ojo rojo y con el izquierdo ve perfecto. Viene por unas gotas lubricantes, porque cree que es resequedad.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Lo envías hoy a urgencias con oftalmología y le pides no aplicarse más dosis hasta que lo valoren.', correcta: true, retro: 'Pérdida súbita, de un solo ojo y sin dolor. Puede ser una neuropatía óptica isquémica. Si se confirma, la semaglutida se suspende y el caso se reporta.' },
      { texto: 'Le vendes las gotas y le pides que vuelva si en tres días sigue viendo la cortina gris.', correcta: false, retro: 'La resequedad arde y molesta en los dos ojos. No borra la mitad de la visión de uno.' },
      { texto: 'Le explicas que es una retinopatía por la bajada de la glucosa y pides cita con oftalmología.', correcta: false, retro: 'No se puede distinguir desde el mostrador, y una cita puede tardar semanas. Es una urgencia.' },
      { texto: 'Le dices que la semaglutida le dañó el nervio óptico y que no puede volver a usarla nunca.', correcta: false, retro: 'Es una sospecha, no un diagnóstico. Él tiene hipertensión y apnea, que también lo explican.' },
    ],
  },
  errores: [
    { error: 'Tomar la semaglutida oral con el café o con las demás pastillas.', correccion: 'Agua sola, menos de medio vaso, y media hora antes de todo lo demás [2].' },
    { error: 'Pasar las tabletas al pastillero de la semana.', correccion: 'Se dejan en el blíster hasta el momento de tomarlas. Una marca en el calendario ayuda a no olvidarlas.' },
    { error: 'Cambiar de tableta a inyección con el mismo número de miligramos.', correccion: 'No son equivalentes. Quien toma 14 mg diarios pasa a 0,5 mg por semana [2].' },
    { error: 'Callar el riesgo de los ojos para no asustar.', correccion: 'Se explica con cifras. Es muy raro, y saber la señal permite actuar el mismo día.' },
    { error: 'Dejar la gliptina «porque ya la venía tomando».', correccion: 'Actúan por la misma vía. Cuando entra la semaglutida, la gliptina sale.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cómo se toma la semaglutida oral?', respuesta: 'Al despertar, en ayunas, entera, con menos de medio vaso de agua, y media hora antes de comer o tomar otros medicamentos.' },
    { objetivo: 1, pregunta: '¿Por qué un café puede anular la dosis?', respuesta: 'Porque se absorbe menos del 1 %. Cualquier cosa en el estómago estorba ese poquito.' },
    { objetivo: 2, pregunta: '¿Cuáles son los primeros pasos de la inyección?', respuesta: '0,25 mg por semana durante cuatro semanas, 0,5 mg otras cuatro y luego 1 mg si hace falta.' },
    { objetivo: 3, pregunta: '¿Qué demostró FLOW?', respuesta: 'Que la inyección de 1 mg semanal redujo un 24 % el daño renal grave y las muertes renales o cardiovasculares en personas con diabetes y enfermedad renal.' },
    { objetivo: 3, pregunta: '¿La tableta protege el corazón?', respuesta: 'Sí. SOUL lo confirmó: 12 % de eventos contra 13,8 % con placebo.' },
    { objetivo: 4, pregunta: '¿Qué tan común es la neuropatía óptica?', respuesta: 'Muy rara: cerca de un caso extra por cada 7.000 personas tratadas en un año, y la relación aún no está cerrada.' },
    { objetivo: 4, pregunta: '¿Qué examen se pide antes de empezar?', respuesta: 'Un fondo de ojo, sobre todo si la hemoglobina glicosilada está muy alta o la diabetes es de muchos años.' },
  ],
  resumen: [
    'La inyección es **semanal**: 0,25, 0,5 y 1 mg, con cuatro semanas en cada paso.',
    'La tableta se toma **al despertar, con poca agua y media hora de ayuno**. Se guarda en su blíster.',
    'Protege el corazón en sus dos formas. La prueba en el **riñón** es de la inyección, en FLOW.',
    '**Fondo de ojo** antes de empezar. La retinopatía previa puede empeorar si la glucosa baja muy rápido.',
    'Pérdida súbita de visión en un ojo, sin dolor: **urgencias el mismo día**.',
  ],
  referencias: [min, kane, pedagogos, falsificados, flow, sustain6, pioneer6, soul, select, stepHf, consenso, naionMeta],
  keywords: [
    'semaglutida oral cómo se toma', 'semaglutida dosis semanal', 'FLOW semaglutida riñón', 'SOUL semaglutida oral',
    'semaglutida retinopatía', 'semaglutida neuropatía óptica NAION', 'semaglutida levotiroxina', 'semaglutida falsificada',
  ],
};
