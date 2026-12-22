/**
 * Unidad 4, clase 21. Clasificación ABE y tratamiento inicial de la EPOC.
 *
 * Fuentes: los cortes y las recomendaciones de GOLD 2026 salen de Agustí y otros
 * y de Cazzola y otros, leídos completos, porque el informe no se pudo abrir.
 * GINA 2026 se leyó en su resumen ejecutivo abierto. De ERICA, ECLIPSE (Hurst),
 * EMAX, FLAME y la revisión Cochrane de Oba se leyó el resumen de PubMed.
 * La descripción de los grados de la escala mMRC y del puntaje máximo del
 * cuestionario es la de uso general.
 *
 * Discrepancia declarada: GOLD 2026 prefiere los dos broncodilatadores; la
 * revisión Cochrane de diciembre de 2026 encontró más muertes con esa pareja
 * que con corticoide y LABA en personas de riesgo alto. Se cuenta en la clase.
 *
 * El caso de Villamizar y los demás son ficticios.
 */
import { CAZZOLA, AGUSTI, HURST, ERICA, EMAX, FLAME, GINA, OBA } from './fuentes.mjs';

export default {
  titulo: 'Clasificación ABE y tratamiento inicial de la EPOC según GOLD 2026',
  estiloCitas: 'vancouver',
  duracion: '20 minutos',
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. En esta clase vas a tomarle las medidas a un paciente que apenas empieza. Con dos datos, los síntomas y los episodios del último año, vas a saber si pertenece al grupo A, al B o al E, y con qué inhalador conviene comenzar.',
  },
  objetivo: 'Al terminar vas a poder clasificar a una persona recién diagnosticada, reconocer el tratamiento inicial que propone GOLD 2026 y detectar una fórmula que no le corresponde.',
  gancho: {
    titulo: 'Antes de la tijera, la cinta métrica',
    texto: 'Villamizar cose vestidos de paño en Cúcuta desde los dieciséis. Tiene sesenta y cuatro años y una espirometría que confirmó la EPOC. Nunca ha usado inhaladores. Pone la fórmula sobre el mostrador: salmeterol con fluticasona, dos veces al día. Mientras buscas la caja, comenta que en febrero le dieron prednisona por una «gripa que se bajó al pecho». Se ríe de la prisa: «En mi oficio, el que corta sin medir daña la tela». ¿Le tomaron las medidas a él?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/area-farmacologia.webp', ancho: 920, alto: 815,
      alt: 'Una farmacéutica de bata blanca le muestra una caja de medicamento a un hombre de cabello canoso frente a la estantería.',
      pie: 'La primera fórmula de un inhalador es un buen momento para preguntar. Después, el paciente ya se acostumbró y cuesta más corregir.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/aire-atrapado-al-soltar-en-epoc.webp', ancho: 796, alto: 606,
      credito: { fuente: 'Nauck S, Pohl M, Jobst BJ, et al. Eur Radiol. 2024;34(9):5597–609, figura 2', url: 'https://doi.org/10.1007/s00330-024-10610-0', licencia: 'CC BY 4.0' },
      alt: 'Cuatro imágenes de los pulmones de una misma persona, dos tomando aire y dos soltándolo, con zonas marcadas con asteriscos que siguen oscuras al soltar.',
      pie: 'Una mujer de setenta años con EPOC. En unas imágenes toma aire y en otras lo suelta. Los asteriscos marcan zonas que deberían vaciarse y siguen llenas: ese es el aire atrapado que los broncodilatadores ayudan a sacar. La imagen no muestra el efecto de ningún medicamento.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/bronquio-pequeno-sin-humo-y-con-epoc.webp', ancho: 639, alto: 258,
      credito: { fuente: 'Tam A, Tanabe N, Churg A, et al. Respir Res. 2020;21:46, figura 6', url: 'https://doi.org/10.1186/s12931-020-1311-8', licencia: 'CC BY 4.0', cambios: 'Recorte: solo los paneles G y H de la figura.' },
      alt: 'Dos cortes de pulmón al microscopio. A la izquierda, un bronquio pequeño de pared delgada. A la derecha, uno con pared gruesa y grupos de células teñidas de café.',
      pie: 'Dos bronquios pequeños al microscopio. El de la izquierda es de alguien que no fumó. El de la derecha, de una persona con EPOC: pared gruesa y grupos de células de defensa. Hay inflamación, pero no toda responde al corticoide. Son dos muestras escogidas para comparar, no un promedio.',
    },
  ],
  activacion: [
    { pregunta: 'Villamizar tuvo una sola tanda de prednisona en el año. ¿Con cuántos episodios se llega al grupo E?', respuesta: 'Con uno. En GOLD 2026 basta un episodio moderado o grave en los últimos doce meses, sin importar cuántos síntomas haya hoy.' },
    { pregunta: '¿Un corticoide inhalado debería ir en la primera fórmula de toda persona con EPOC?', respuesta: 'No. La base son los broncodilatadores de acción larga. El corticoide se reserva para situaciones concretas que verás en la quinta sección.' },
  ],
  objetivos: [
    'Medir síntomas con la escala mMRC y el cuestionario CAAT, y contar los episodios del último año.',
    'Clasificar a una persona en los grupos A, B o E con los cortes de GOLD 2026.',
    'Relacionar cada grupo con su tratamiento inicial.',
    'Explicar por qué se juntan dos broncodilatadores y por qué no se empieza con corticoide y un solo broncodilatador.',
    'Detectar una fórmula inicial que no corresponde y comunicarla sin cambiarla por tu cuenta.',
  ],
  conceptos: [
    { icono: 'Ruler', termino: 'mMRC', definicion: 'Escala de ahogo de cero a cuatro. Dos significa caminar más despacio que la gente de la misma edad, o tener que parar en terreno plano.' },
    { icono: 'ClipboardList', termino: 'CAAT', definicion: 'Cuestionario de ocho preguntas, de cero a cuarenta puntos. Pregunta por tos, flema, ahogo, sueño y energía. Diez o más ya pesa en la vida diaria [1].' },
    { icono: 'CalendarClock', termino: 'Episodios del último año', definicion: 'Cuántas veces necesitó corticoide sistémico, antibiótico, urgencias u hospital por la EPOC.' },
    { icono: 'Users', termino: 'Grupos A, B y E', definicion: 'A: pocos síntomas y ningún episodio. B: más síntomas y ningún episodio. E: al menos un episodio [1,2].' },
    { icono: 'Microscope', termino: 'Eosinófilos en sangre', definicion: 'Células de defensa que salen en el cuadro hemático. Un valor alto sugiere que el corticoide inhalado puede ayudar.' },
  ],
  mapa: {
    centro: 'De las medidas a la primera fórmula',
    ramas: [
      { titulo: 'Medir', icono: 'Ruler', nodos: ['Ahogo con mMRC', 'Síntomas con CAAT', 'Episodios en doce meses'] },
      { titulo: 'Grupo A', icono: 'CheckCircle2', nodos: ['Pocos síntomas, sin episodios', 'Un broncodilatador'] },
      { titulo: 'Grupo B', icono: 'Wind', nodos: ['Más síntomas, sin episodios', 'LABA con LAMA'] },
      { titulo: 'Grupo E', icono: 'AlertTriangle', nodos: ['Un episodio o más', 'LABA con LAMA', 'Triple si hay muchos eosinófilos'] },
      { titulo: 'No empezar así', icono: 'XCircle', nodos: ['Corticoide y LABA sin asma', 'Corticoide solo'] },
      { titulo: 'La excepción', icono: 'Split', nodos: ['Asma y EPOC juntas', 'Siempre con corticoide'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos medidas que cuentan cosas distintas',
      parrafos: [
        'La espirometría dijo que hay EPOC. No dice con qué empezar. Dos personas con el mismo número pueden vivir muy distinto: una sube a su casa sin problema, la otra se cansa al bañarse. Por eso GOLD pone el tratamiento inicial sobre otras dos medidas.',
        'La primera es cuánto pesa la enfermedad hoy. La segunda es cuántas veces se descompensó en el último año. Van por caminos separados [1]. Hay quien se ahoga a diario y nunca se exacerba. Y hay quien se siente bien y cae una vez cada invierno.',
        '¿Por qué mirar hacia atrás? Porque el pasado predice. Un estudio siguió tres años a 2138 personas con EPOC. Lo que mejor anunciaba una nueva exacerbación era haber tenido otra, por encima del grado de obstrucción. Y bastaba con lo que el propio paciente recordaba [3].',
        'Esa última frase es para ti. No necesitas la historia clínica completa. Necesitas preguntar bien.',
      ],
    },
    {
      titulo: 'Cómo se toma la medida sin que se corra la cinta',
      parrafos: [
        'Con el ahogo, ofrece escenas y no adjetivos. «¿Camina más despacio que la gente de su edad?» «¿Tiene que parar en lo plano?» Si dice que sí, está en grado dos o más. El que contesta «me ahogo normal» te acaba de dar una medida inservible.',
        'El cuestionario CAAT es más ancho. Pregunta también por la tos, el sueño y la energía. El corte es diez [1]. No siempre coincide con la escala de ahogo. En una cohorte británica de 664 personas, el grupo A era el 22 % si se usaba la escala, y apenas el 7 % si se usaba el cuestionario [4].',
        'Mira lo que eso significa: la misma persona puede ser A con una cinta y B con la otra. Si tienes las dos, manda la que salga más alta. Y anota cuál usaste, para que en la próxima visita nadie compare centímetros con pulgadas.',
        'Con los episodios, la palabra «exacerbación» estorba. Pregunta así: «¿En el último año le dieron pastillas de cortisona para el pecho?» «¿Antibiótico?» «¿Fue a urgencias?» Villamizar no habría dicho que tuvo una exacerbación. Dijo que tuvo una gripa.',
      ],
    },
    {
      titulo: 'Tres grupos y tres comienzos',
      parrafos: [
        'Ahora la clasificación se vuelve sencilla. Primero mira los episodios. Si hubo al menos uno moderado o grave, es grupo E, y ya no importa el puntaje de hoy. Si no hubo ninguno, los síntomas deciden entre A y B [1,2].',
        'Al grupo A le corresponde un broncodilatador. Puede ser de acción corta, solo cuando lo necesite. Si lo usa más de dos o tres veces por semana, conviene pasar a uno de acción larga [1].',
        'Al grupo B le corresponden dos de acción larga desde el principio: un LABA con un LAMA. Uno solo queda como segunda opción, cuando el costo, el acceso o la tolerancia no permiten la pareja [1].',
        'Al grupo E también le corresponde la pareja. Si además los eosinófilos están en 300 o más por microlitro, el médico puede considerar la triple terapia desde el comienzo [1]. Considerar es la palabra exacta. La mayoría de las pruebas viene de personas que ya usaban otros inhaladores, no de quienes empezaban de cero.',
        'Un límite importante. Este esquema sirve para quien nunca ha recibido tratamiento de base. Si la persona ya usa un inhalador de acción larga, no se vuelve a clasificar para elegir: se hace seguimiento, y eso es la próxima clase.',
      ],
    },
    {
      titulo: 'Dos llaves para la misma puerta',
      parrafos: [
        'Alrededor del bronquio hay un anillo de músculo. Se afloja por dos vías. Una es activar los receptores beta-2: eso hace el LABA. La otra es impedir que la acetilcolina lo apriete: eso hace el LAMA. Como son vías distintas, los efectos se suman sin tener que subir la dosis de ninguno.',
        'Lo que gana el paciente no es solo aire que entra. Es aire que sale. En la EPOC el bronquio se cierra antes de tiempo y deja aire preso. Con menos aire atrapado, el diafragma vuelve a moverse y caminar cuesta menos.',
        'En un ensayo de veinticuatro semanas compararon la pareja contra cada uno por separado, en personas con síntomas y pocas crisis. La pareja abrió más, alivió más el ahogo y retrasó el primer empeoramiento. Los efectos adversos fueron parecidos [5]. La ventaja en el ahogo fue real, pero pequeña. No prometas que va a subir corriendo.',
        'Queda una decisión práctica: cuál pareja. Hay varias, en aerosol, en niebla fina y en polvo seco, y entre ellas pesa menos el nombre que la persona. ¿Puede aspirar con fuerza? ¿Coordina el disparo? ¿Lo encuentra en su municipio y lo puede pagar? GOLD pide decidir con esas respuestas, no solo con el grupo [1]. Un sastre lo diría así: la tela es buena, pero el molde es del cliente.',
      ],
    },
    {
      titulo: 'Por qué la fórmula de Villamizar no le quedaba',
      parrafos: [
        'Su receta traía un corticoide con un LABA. Esa mezcla se usó años en la EPOC. Hoy GOLD desaconseja empezar con ella cuando no hay asma: previene menos episodios y trae más neumonías [1].',
        'Un ensayo de un año lo puso a prueba en 3362 personas que habían tenido al menos una crisis. Con indacaterol y glicopirronio hubo menos episodios moderados o graves que con salmeterol y fluticasona. También hubo menos neumonías: 3,2 % contra 4,8 % [6].',
        '¿Entonces el corticoide sobra? No. Le sirve a quien se sigue exacerbando, sobre todo con eosinófilos altos. Y en ese caso GOLD prefiere sumarlo a los dos broncodilatadores, es decir, llegar a la triple, en vez de pasar por la mezcla con uno solo [1].',
        'Hay una excepción que no se negocia: el asma. Si alguien tiene asma y EPOC a la vez, el corticoide inhalado va siempre. Nunca se deja con broncodilatadores de acción larga solos [7]. Por eso, antes de objetar una fórmula, pregunta por asma en la infancia, alergias y silbidos que van y vienen.',
      ],
    },
    {
      titulo: 'Lo que sigue en discusión y lo que tú haces hoy',
      parrafos: [
        'Una revisión Cochrane recién publicada movió la conversación. En personas de riesgo alto, la pareja de broncodilatadores y la mezcla con corticoide previnieron un número parecido de crisis. Pero con la pareja murieron más: unas cinco personas más por cada mil al año [8]. La certeza fue moderada.',
        'No tires la guía por eso. En los grandes ensayos de la EPOC, muchos participantes ya usaban corticoide y lo dejaron de golpe al entrar. Eso puede inclinar la balanza [1]. Tampoco escondas el dato. Sirve para recordar que el grupo E se vigila de cerca, y que los eosinófilos se piden temprano y se repiten.',
        'Volvamos al sastre. No tiene asma ni la tuvo de niño. El cuestionario le da diecisiete. Tuvo un episodio en febrero. Dos cuadros hemáticos muestran eosinófilos de 150 y 180. Es grupo E, y le corresponde LABA con LAMA.',
        'Llamas al médico y le cuentas esas cuatro medidas. No le dices que se equivocó. Le preguntas si hay un motivo para el corticoide, como un asma que no aparezca en la fórmula. Él te dice que no sabía lo de febrero y cambia la receta. Villamizar mira la caja nueva y asiente. «Ahora sí me tomaron el talle».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'flujo', despuesDe: 3, titulo: 'Del diagnóstico al grupo',
      alt: 'Árbol de tres preguntas: si ya usa tratamiento de base, si tuvo un episodio en doce meses y si tiene síntomas importantes. Lleva a los grupos A, B o E.',
      preguntas: [
        { pregunta: '¿Ya recibe un inhalador de acción larga?', respuestas: [
          { cuando: 'Sí', hacer: 'No se clasifica para empezar. Pasa a seguimiento.', tono: 'normal' },
          { cuando: 'No', hacer: 'Sigue con los episodios.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Tuvo un episodio moderado o grave en doce meses?', respuestas: [
          { cuando: 'Sí, uno o más', hacer: 'Grupo E. LABA con LAMA. Considerar triple si hay 300 eosinófilos o más.', tono: 'alto' },
          { cuando: 'Ninguno', hacer: 'Sigue con los síntomas.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿CAAT de diez o más, o mMRC de dos o más?', respuestas: [
          { cuando: 'Sí', hacer: 'Grupo B. LABA con LAMA.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Grupo A. Un broncodilatador.', tono: 'bien' },
        ] },
      ],
      nota: 'Vale para personas sin asma. Elaboración propia con los cortes de GOLD 2026 [1,2].',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Qué se propone para empezar',
      alt: 'Tabla de los grupos A, B y E con sus requisitos, el inicio preferido, la alternativa y lo que se pregunta en la farmacia.',
      columnas: ['Grupo', 'Quién es', 'Inicio preferido', 'Alternativa', 'Pregunta en la farmacia'],
      filas: [
        ['A', 'CAAT menor de 10 y mMRC de 0 o 1, sin episodios', 'Un broncodilatador, corto a demanda o de acción larga', 'Suspender si no trae un beneficio claro, por decisión médica', '¿Cuántas veces por semana usa el de alivio?'],
        ['B', 'CAAT de 10 o más, o mMRC de 2 o más, sin episodios', 'LABA con LAMA', 'Uno solo, si el costo o la tolerancia lo obligan', '¿Qué dejó de hacer por el ahogo?'],
        ['E', 'Un episodio moderado o grave, con cualquier puntaje', 'LABA con LAMA', 'Triple, a considerar con 300 eosinófilos o más', '¿Cuándo fue la última tanda de corticoide o antibiótico?'],
      ],
      fuente: 'GOLD 2026, según Cazzola y otros, 2026 [1]. La columna de preguntas es nuestra.',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'Episodios moderados o graves por persona al año',
      alt: 'Dos barras: 0,98 episodios por año con indacaterol y glicopirronio, y 1,19 con salmeterol y fluticasona.',
      eje: 'Episodios moderados o graves por persona y por año',
      barras: [
        { etiqueta: 'Indacaterol con glicopirronio', valor: 0.98, rotulo: '0,98', tono: 'bien' },
        { etiqueta: 'Salmeterol con fluticasona', valor: 1.19, rotulo: '1,19', tono: 'alerta' },
      ],
      nota: 'Todas las personas habían tenido al menos un episodio el año anterior. Financió el fabricante de la pareja.',
      fuente: 'Ensayo FLAME, 2016 [6].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Asma y EPOC juntas cambian la regla',
      texto: 'Con asma, el corticoide inhalado no puede faltar. Quitarlo para «cumplir GOLD» deja a la persona expuesta a una crisis grave.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Quieres saber si una señora tuvo episodios en el último año. ¿Cuál pregunta te da el mejor dato?',
      opciones: [
        { texto: '¿Ha tenido exacerbaciones de su enfermedad pulmonar crónica?', correcta: false, retro: 'Casi nadie usa esa palabra. Te dirá que no, aunque haya pasado por urgencias.' },
        { texto: '¿Le dieron cortisona o antibiótico para el pecho este año?', correcta: true, retro: 'Pregunta por algo que se recuerda y que define el episodio moderado.' },
        { texto: '¿Diría usted que este año se ha sentido regular o bien?', correcta: false, retro: 'Eso habla del ánimo de hoy, no de los episodios.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un vendedor de lotería tiene CAAT de seis y mMRC de uno. En junio pasó dos noches hospitalizado por la EPOC. ¿Qué grupo es?',
      opciones: [
        { texto: 'Grupo A, porque sus dos puntajes de síntomas son bajos.', correcta: false, retro: 'Los puntajes son bajos, pero solo deciden cuando no hubo episodios.' },
        { texto: 'Grupo B, porque estuvo hospitalizado y eso cuenta como síntoma.', correcta: false, retro: 'La hospitalización es un episodio grave, no un síntoma.' },
        { texto: 'Grupo E, porque tuvo un episodio grave en los últimos doce meses.', correcta: true, retro: 'Exacto. El episodio manda sobre el puntaje de hoy.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: '¿Por qué el LABA y el LAMA suman su efecto?',
      opciones: [
        { texto: 'Porque aflojan el mismo músculo por dos vías diferentes.', correcta: true, retro: 'Uno activa el receptor beta-2 y el otro bloquea la acetilcolina.' },
        { texto: 'Porque el LAMA desinflama la pared mientras el LABA la abre.', correcta: false, retro: 'Los dos son broncodilatadores. Desinflamar es tarea del corticoide.' },
        { texto: 'Porque juntos duplican la dosis del mismo principio activo.', correcta: false, retro: 'Son familias distintas. Duplicar una misma familia sería un error.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Compara con el broncodilatador de alivio', texto: 'Mira cuánto dura el salbutamol y piensa por qué no alcanza como base en el grupo B.', boton: 'Ver salbutamol', ruta: '/vademecum/salbutamol' },
    { titulo: 'Clasifica a un paciente completo', texto: 'Abre el caso de EPOC y busca primero los episodios y después los síntomas. Decide el grupo antes de leer las opciones.', boton: 'Ir al caso de EPOC', ruta: '/casos-clinicos/epoc' },
  ],
  ejemploResuelto: {
    titulo: 'Las medidas de Villamizar, paso a paso',
    enunciado: 'Hombre de sesenta y cuatro años, EPOC confirmada, sin tratamiento de base. CAAT de 17, mMRC de 1. Prednisona en febrero, en consulta externa. Eosinófilos de 150 y 180 por microlitro. Sin asma. Fórmula: salmeterol con fluticasona.',
    pasos: [
      { titulo: 'Confirma que está empezando', accion: 'Pregunta si alguna vez usó un inhalador de acción larga. Responde que no.', porque: 'La clasificación para elegir el inicio solo aplica a quien no ha recibido tratamiento de base [1].' },
      { titulo: 'Busca episodios primero', accion: 'La prednisona de febrero es un episodio moderado. Con uno basta: grupo E.', porque: 'Si empiezas por los síntomas, lo clasificas como B y pierdes el dato que más predice.' },
      { titulo: 'Mira los eosinófilos', accion: 'Los dos valores están por debajo de 300.', porque: 'No hay un argumento fuerte para empezar con triple terapia. Se usan dos valores porque uno solo varía mucho.' },
      { titulo: 'Descarta el asma', accion: 'Sin asma en la infancia, sin alergias y sin variaciones de un día a otro.', porque: 'Si la tuviera, el corticoide sería obligatorio y la objeción cambiaría de sentido.' },
      { titulo: 'Compara y comunica', accion: 'Lo esperado es LABA con LAMA. La fórmula trae corticoide con LABA. Llamas y expones los datos.', porque: 'El médico puede saber algo que tú no. Con los datos en la mano, la conversación dura dos minutos.' },
    ],
    conclusion: 'La clasificación no reemplaza el juicio de quien formula. Le entrega las medidas que quizá no tenía.',
  },
  practica: {
    titulo: 'Tres personas en la fila',
    objetivo: [2, 3],
    enunciado: 'Las tres tienen EPOC confirmada, no tienen asma y nunca han usado un inhalador de base. Zapata, cartero en Tuluá: CAAT de 7, mMRC de 1, sin episodios. Berrío, cocinera en Rionegro: CAAT de 21, mMRC de 3, sin episodios. Epiayú, artesana en Uribia: CAAT de 9, mMRC de 1, y un antibiótico para el pecho en abril. Eosinófilos de Epiayú: 340 y 310.',
    preguntas: [
      '¿A qué grupo pertenece cada persona?',
      '¿Qué inicio propone GOLD 2026 para cada una?',
      '¿A quién le explicarías con más cuidado que sentirse bien no significa riesgo bajo?',
    ],
    pistas: [
      'Mira los episodios antes que los puntajes.',
      'Los cortes son diez en el cuestionario y dos en la escala de ahogo.',
      'Los eosinófilos solo cambian la discusión en uno de los tres grupos.',
    ],
    solucion: [
      'Zapata es A. Berrío es B. Epiayú es E, aunque tenga pocos síntomas, por el episodio de abril.',
      'Zapata: un broncodilatador. Berrío: LABA con LAMA. Epiayú: LABA con LAMA, y el médico puede considerar la triple porque tiene más de 300 eosinófilos en dos mediciones [1].',
      'A Epiayú. Se siente bien, y por eso puede dejar el inhalador. Conviene explicarle que se lo formularon por lo que pasó en abril, no por cómo está hoy.',
    ],
  },
  caso: {
    titulo: 'La fórmula que le quitaba el corticoide',
    objetivo: [4, 5],
    contexto: 'Una maestra jubilada de sesenta años tiene asma desde los nueve y fumó hasta los cincuenta. Su espirometría muestra además obstrucción persistente. Venía usando budesonida con formoterol. Hoy trae una fórmula nueva: solo umeclidinio con vilanterol. En la nota dice «EPOC, grupo B».',
    pregunta: '¿Qué haces antes de entregar?',
    opciones: [
      { texto: 'Entregarla: para el grupo B, LABA con LAMA es el inicio preferido.', correcta: false, retro: 'Es verdad para la EPOC sola. Ella tiene asma, y con asma no puede quedarse sin corticoide inhalado.' },
      { texto: 'Llamar a quien formuló: tiene asma y quedaría sin corticoide inhalado.', correcta: true, retro: 'Correcto. Mientras se aclara, no suspende el inhalador que ya usaba. El riesgo de una crisis pesa más que el orden de los grupos.' },
      { texto: 'Entregarla y sugerirle que guarde el inhalador anterior por si se ahoga.', correcta: false, retro: 'Quedaría con dos LABA en la casa y sin una indicación clara. El problema se resuelve con quien formula.' },
    ],
  },
  errores: [
    { error: 'Clasificar por el porcentaje de la espirometría.', correccion: 'La espirometría confirma y gradúa la obstrucción. El inicio se elige con síntomas y episodios.' },
    { error: 'Mirar primero el puntaje de síntomas.', correccion: 'Empieza por los episodios. Uno solo lleva al grupo E, con cualquier puntaje [2].' },
    { error: 'Volver a clasificar a quien ya usa un inhalador de acción larga.', correccion: 'El esquema inicial es para quien empieza. A los demás se les hace seguimiento según el problema que persiste [1].' },
    { error: 'Tomar los eosinófilos de un solo examen como definitivos.', correccion: 'Cambian de una semana a otra. Conviene tener dos o tres valores, en fase estable [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Desde qué puntaje se consideran importantes los síntomas?', respuesta: 'Desde diez en el cuestionario CAAT o desde dos en la escala mMRC. Basta con uno de los dos.' },
    { objetivo: 1, pregunta: '¿Cómo preguntas por los episodios en lenguaje corriente?', respuesta: 'Preguntas si en el último año le dieron cortisona o antibiótico para el pecho, o si fue a urgencias o al hospital.' },
    { objetivo: 2, pregunta: '¿Qué define al grupo E?', respuesta: 'Al menos un episodio moderado o grave en doce meses, sin importar los síntomas de hoy.' },
    { objetivo: 3, pregunta: '¿Cuál es el inicio preferido en los grupos B y E?', respuesta: 'Un LABA con un LAMA. En el E se puede considerar la triple si hay 300 eosinófilos o más por microlitro.' },
    { objetivo: 4, pregunta: '¿Por qué no se empieza con corticoide y LABA en la EPOC sin asma?', respuesta: 'Porque frente a la pareja de broncodilatadores previno menos episodios y se acompañó de más neumonías.' },
    { objetivo: 5, pregunta: '¿Qué le dices al médico cuando la fórmula no coincide con el grupo?', respuesta: 'Los datos: episodios con fecha, puntaje de síntomas, eosinófilos y si hay asma. Luego preguntas si existe un motivo que no conoces.' },
  ],
  resumen: [
    'Dos medidas deciden el comienzo: los síntomas de hoy y los episodios del último año.',
    'Un episodio moderado o grave lleva al grupo E. Sin episodios, los síntomas separan A de B.',
    'A empieza con un broncodilatador. B y E, con LABA y LAMA.',
    'El corticoide con un solo broncodilatador no es un inicio para la EPOC sin asma. Con asma, el corticoide es obligatorio.',
    'Tu aporte son las medidas bien tomadas y una llamada a tiempo.',
  ],
  referencias: [CAZZOLA, AGUSTI, HURST, ERICA, EMAX, FLAME, GINA, OBA],
  keywords: ['clasificación ABE', 'GOLD 2026', 'tratamiento inicial de la EPOC', 'mMRC y CAAT', 'LABA con LAMA', 'grupo E de la EPOC'],
};
