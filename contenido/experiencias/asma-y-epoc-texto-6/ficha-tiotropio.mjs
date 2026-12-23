/**
 * Fuentes abiertas el 22-dic-2026.
 *   Texto completo o las partes que se citan: GINA 2026 (resumen ejecutivo), Oba
 *     2008, Zhang 2020, Dhand 2019, Dusser 2019, Ekici 2021 y Kawada 2018.
 *   Solo el resumen: Keam 2004, Timmer 2009, Chapman 2011, TIOSPIR 2013, Afonso
 *     2011, Stephenson 2011 y Türck 2004. GOLD 2026, por la revisión de Cazzola.
 *
 * NO se pudieron abrir las fichas técnicas ni la consulta del INVIMA. La clase no
 * dice qué presentaciones están vigentes en Colombia. Los días que dura el cartucho
 * salen de Dhand; la fecha límite después de cargarlo se remite al inserto.
 *
 * La dosis. La cápsula de 18 µg trae 22,5 µg de bromuro de tiotropio (Keam). La de
 * niebla es de 5 µg en dos disparos (Timmer y Dusser). No se comparan por número.
 *
 * Diferencia entre fuentes, la orina. Afonso: riesgo 1,40 veces, con un rango que
 * toca el 1 (0,99 a 1,98), y 4,67 en hombres con próstata grande. Stephenson: 1,42
 * en hombres que empiezan y 1,81 con próstata grande. Los dos estudios son de
 * inhalados antimuscarínicos en conjunto. Dusser no vio retención en los ensayos de
 * asma, con gente más joven. La clase da la dirección y el orden de magnitud.
 *
 * Embarazo y lactancia: Dusser resume que hay muy pocos datos.
 *
 * Imágenes. El ojo es de un joven expuesto a una planta y la vejiga, de un hombre
 * que tomaba propiverina y mirabegrón. A ninguno le pasó por tiotropio. Se dice.
 *
 * Cálculos propios: Tunjano, 30 − 6 = 24 cápsulas en 50 días, 48 %.
 */
import { AFONSO, CHAPMAN, DHAND, DUSSER, EKICI, GINA, GOLD, KAWADA, KEAM, OBA08, STEPHENSON, TIMMER, TIOSPIR, TURCK, ZHANG } from './fuentes.mjs';

export default {
  titulo: 'Ficha: Tiotropio (bromuro), inhalado',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. Hoy la ficha es de un medicamento que se usa una sola vez al día. Suena fácil. Verás por qué tanta gente lo recibe durante meses y casi no le llega nada al pulmón.' },
  objetivo: 'El objetivo de esta clase es que al entregar tiotropio enseñes a preparar el aparato que le tocó a esa persona, evites que lo trague o lo use de rescate y preguntes por la orina, los ojos y los riñones.',
  gancho: {
    titulo: 'La pastilla del pulmón',
    texto: 'Useche cuida las motobombas de un distrito de riego en Natagaima. Fumó treinta y seis años y tiene EPOC. Llega con el pantalón embarrado hasta la rodilla y una caja de cápsulas a medio usar. «Vengo a devolver esto. Me las he tomado juicioso, una diaria, con aguapanela. Y nada, sigo igual de ahogado». Saca del bolsillo un aparato gris, todavía en su plástico. «Y esto que venía adentro, ¿para qué es?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/recursos/caso-presion.webp', ancho: 1280, alto: 714,
      alt: 'Una profesional de la salud le toma la presión a un hombre mayor.',
      pie: 'Antes de explicar el aparato, tres preguntas: cómo orina, si tiene glaucoma y cómo están sus riñones. En una persona mayor rara vez sobran.',
    },
    {
      tipo: 'revista', despuesDe: 4,
      src: '/img/clases/vejiga-enorme-por-retencion-de-orina.webp', ancho: 473, alto: 413,
      credito: { fuente: 'Kawada T, Yoshioka T, Araki M, et al. J Med Case Rep. 2018;12:78, figura 1', url: 'https://doi.org/10.1186/s13256-018-1605-3', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Tres cortes de tomografía. En el primero, una vejiga redonda y enorme llena la pelvis; en el segundo, una flecha señala un coágulo en el pulmón.',
      pie: 'La bola gris del primer corte es la vejiga de un hombre de setenta y cinco años que no podía vaciarla. Creció tanto que se formaron coágulos en las venas de la pelvis, y uno llegó al pulmón [12]. No usaba tiotropio. Tenía un daño en los nervios de la vejiga y tomaba dos medicamentos que la relajan. Se recuperó con sonda y anticoagulante.',
    },
    {
      tipo: 'revista', despuesDe: 5,
      src: '/img/clases/pupila-abierta-por-planta-pariente-del-borrachero.webp', ancho: 709, alto: 459,
      credito: { fuente: 'Ekici A, Caglar B, Kara O, et al. North Clin Istanb. 2021;8(6):623–5, figura 1', url: 'https://doi.org/10.14744/nci.2020.26428', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
      alt: 'Dos fotos de los ojos de un joven. En la primera, una pupila está mucho más abierta que la otra; en la segunda son iguales.',
      pie: 'Un joven de diecisiete años podó una mata pariente del borrachero, sin comérsela. A muestra la pupila izquierda abierta y B, los ojos ya parejos; se le quitó en un día [13]. La planta trae atropina y escopolamina, de la misma familia de bloqueo que el tiotropio. No fue por un inhalador, pero así se ve un ojo al que le cayó un antimuscarínico.',
    },
  ],
  activacion: [
    { pregunta: '¿Qué pasa si prendes una motobomba con la manguera de entrada llena de aire?', respuesta: 'El motor suena, pero no sale agua. Primero hay que llenarla. Un inhalador nuevo de niebla necesita algo parecido.' },
    { pregunta: 'Si una persona con EPOC se ahoga de repente, ¿le sirve ponerse otra dosis de tiotropio?', respuesta: 'No. Actúa lento y dura todo el día. Para el ahogo va un broncodilatador rápido.' },
  ],
  objetivos: [
    'Explicar la dosis diaria en cada aparato y por qué no sirve de rescate.',
    'Enseñar a preparar un inhalador de niebla nuevo y a usar el de cápsulas.',
    'Reconocer quién puede dejar de orinar y qué señales piden urgencias.',
    'Preguntar por glaucoma, riñón y otros medicamentos que se suman.',
  ],
  conceptos: [
    { icono: 'Lock', termino: 'Antimuscarínico', definicion: 'Tapa el receptor con el que un nervio le ordena al bronquio cerrarse. En otros órganos seca la boca, afloja la vejiga y abre la pupila.' },
    { icono: 'Droplets', termino: 'Inhalador de niebla suave', definicion: 'Aparato sin gas. Un resorte empuja el líquido y sale una niebla lenta.' },
    { icono: 'Settings', termino: 'Cebar', definicion: 'Disparar al aire antes del primer uso, hasta llenar los conductos y ver salir niebla.' },
    { icono: 'AlertTriangle', termino: 'Retención de orina', definicion: 'La vejiga está llena y no se puede vaciar. Duele y es una urgencia.' },
  ],
  mapa: {
    centro: 'Tiotropio inhalado',
    ramas: [
      { titulo: 'La dosis', icono: 'Clock', nodos: ['Una vez al día', 'Polvo: una cápsula', 'Niebla: dos disparos'] },
      { titulo: 'El aparato', icono: 'Settings', nodos: ['La cápsula no se traga', 'Cebar la niebla', 'Limpiar cada semana'] },
      { titulo: 'La orina', icono: 'Droplets', nodos: ['Próstata grande', 'Primeras semanas', 'Si no sale: urgencias'] },
      { titulo: 'El ojo', icono: 'Eye', nodos: ['No rociar la cara', 'Glaucoma', 'Dolor y halos: urgencias'] },
      { titulo: 'Se suma con', icono: 'Shuffle', nodos: ['Ipratropio', 'Antialérgicos que dan sueño', 'Medicamentos para la vejiga'] },
    ],
  },
  secciones: [
    {
      titulo: 'Diecinueve cápsulas al estómago',
      parrafos: [
        'No te ríes, porque él tampoco. Le preguntas primero cómo se siente. Ahogado al subir el jarillón, como siempre. Nada nuevo, sin fiebre. Se tomó diecinueve cápsulas. ¿Le pasó algo? La boca un poco seca, quizá.',
        'Es lo esperable. El tiotropio **casi no se absorbe por el estómago** [1]. Tragado hace poco daño y ningún bien. Todo lo que Useche necesitaba estaba en ese polvo, y el polvo nunca pasó cerca del bronquio.',
        'Es un error fácil de cometer. La cápsula se ve igual que un antibiótico y viene en un blíster igual. Nadie le abrió el aparato en el mostrador. Le dijeron «una diaria», y él cumplió.',
        'Por eso, con las cápsulas para inhalar, la primera frase no es la dosis. Es otra: **«esto no se traga»**. Dilo antes que nada y escríbelo en la caja con marcador grueso.',
      ],
    },
    {
      titulo: 'Una al día, y no para el ahogo',
      parrafos: [
        '«¿Y no será que una es muy poquita?», pregunta. No. El tiotropio se pega fuerte al receptor y dura el día entero. Se usa **una vez al día, a la misma hora** [2]. La hora la escoge él. En su caso, a las cinco, cuando enciende la primera motobomba.',
        'Hay dos aparatos, y los números confunden. El de polvo usa una cápsula de dieciocho microgramos [2]. El de niebla entrega cinco microgramos, repartidos en dos disparos seguidos [3]. No es que uno sea más flojo. La niebla aprovecha mejor lo que sale. Cuando se compararon en más de diecisiete mil personas con EPOC, no hubo más muertes con uno que con otro [4].',
        'Lo que no hace es rescatar. Si Useche se ahoga a media mañana, otra cápsula no le abre el pecho y sí le seca la boca. Para eso lleva salbutamol. Muéstrale los dos juntos y que él te diga cuál es cuál.',
        'En la EPOC es un tratamiento de base, solo o junto con otro broncodilatador largo [5]. En el asma también se usa, pero llega al final de la escalera y **nunca sin corticoide inhalado** [6]. Si alguien con asma solo tiene tiotropio, llama.',
      ],
    },
    {
      titulo: 'Cebar la bomba',
      parrafos: [
        'El médico le cambia las cápsulas por el inhalador de niebla. «Con esto no se enreda». Quizá. Lo armas frente a él, metes el cartucho y Useche ya se lo lleva a la boca. «Espere. ¿Usted prende la motobomba así, recién puesta?». Se queda quieto. «No, qué va. Se quema. Toca cebarla».',
        'Ahí lo tiene. El aparato nuevo viene con los conductos llenos de aire. Se apunta al piso y se dispara hasta que salga niebla. Y después, **tres veces más**. Desde ahí cada disparo trae su dosis.',
        'Es lo que más se hace mal. En China revisaron a personas con EPOC que lo usaban hacía más de tres meses. **Tres de cada cuatro** fallaban en esa preparación, casi siempre porque no lo dispararon tres veces. Les parecía un desperdicio. Solo dos personas, de setenta y cuatro, hicieron todo bien [7].',
        'Después viene lo de cada día. Se gira la base, se abre la tapa y se bota el aire despacio. Se cierran los labios alrededor de la boquilla, sin tapar los huequitos de los lados. Se aspira lento mientras se oprime el botón, y se aguanta hasta diez segundos si se puede. Se repite una vez.',
        'Una vez por semana se limpia la boquilla con un trapo húmedo. El cartucho alcanza para treinta días, y cuando se acaba el aparato se bloquea solo [9]. Nadie tiene que agitarlo para adivinar.',
      ],
    },
    {
      titulo: '«A poquitos, pero eso es la edad»',
      parrafos: [
        'Falta una pregunta que a nadie le gusta hacer junto a la caja registradora. Lo llevas a un lado. «Señor Useche, ¿cómo le sale la orina?». Mira hacia la calle. «A poquitos. Me levanto cuatro veces. Pero eso es la edad, ¿no?».',
        'A veces es la próstata, que crece y aprieta el tubo de salida. La vejiga compensa empujando más duro. El tiotropio puede aflojar ese empuje. En la mayoría de la gente no pasa nada. En quien ya orina con dificultad, puede faltar justo lo que faltaba.',
        '¿Cuánto riesgo? Poco, pero no parejo. Con inhalados de esta familia, un estudio holandés encontró más retención sobre todo **en las primeras semanas** y en hombres con próstata grande [10]. En Canadá pasó lo mismo, con números más bajos [11]. No es razón para quitarle el medicamento a quien lo necesita. Es razón para avisar.',
        'Le das una señal concreta. Si tiene ganas y pasan horas sin que salga, o le duele la parte baja de la barriga, se va a urgencias. No se acuesta a esperar. Y mientras, le escribes a su médico lo de las cuatro levantadas. Nadie lo había anotado.',
      ],
    },
    {
      titulo: 'La boca, el ojo y el riñón',
      parrafos: [
        'La boca seca es lo más común. En los estudios de EPOC la tuvo una de cada seis personas. Suele ser leve, aparece en el primer mes y casi nadie lo deja por eso [1]. Sirven los sorbos de agua y cuidar los dientes. También puede dar estreñimiento.',
        'El ojo es menos común y más serio. Useche vive entre matas de borrachero y sabe de sobra que con ellas no se juega. «Eso abre los ojos y vuelve loca a la gente». Pues el tiotropio es un pariente manso. Si la niebla cae en un ojo, puede **abrir la pupila** y dejar la vista borrosa. En personas con glaucoma de ángulo cerrado puede subir la presión de golpe [13]. Por eso se apunta siempre a la boca. Y si se usan cápsulas, se lavan las manos.',
        'Queda el riñón, que saca del cuerpo buena parte de lo que se absorbe. Con el riñón muy dañado, la cantidad en la sangre **casi se duplica** [14]. No siempre hay que quitarlo. Se vigilan más la boca, la orina y el estreñimiento.',
        'Y lo que se suma. El ipratropio es de la misma familia, así que juntos dan más sequedad y poco más de aire. También suman los antialérgicos que dan sueño, algunas gotas para el cólico y varios medicamentos para la vejiga. Cada uno parece pequeño. La vejiga los recibe todos.',
        'En el embarazo hay muy pocos datos, y se prefiere evitarlo si hay otra salida. Tampoco se sabe si pasa a la leche [15]. Es una consulta para quien la trata, no una respuesta de mostrador.',
      ],
    },
    {
      titulo: 'Sale agua',
      parrafos: [
        'Useche ceba el inhalador él mismo, afuera, apuntando al andén. Sale una niebla lenta que el viento se lleva. Uno. Dos. Tres. «Agua», dice, como quien revisa una manguera.',
        'Luego hace los dos disparos de verdad. En el primero oprime tarde. En el segundo le sale. Le pones fecha al cartucho, que le alcanza para treinta días [9], y le pides la caja de cápsulas para el recipiente de medicamentos. Le cuesta soltarla. Pagó el pasaje para reclamarla.',
        'Vuelve al mes. No dice que esté curado, porque la EPOC no se cura. Dice que llegó a la tercera compuerta sin sentarse. El médico le está viendo la próstata, con un examen pendiente. Orina igual que antes, no peor. «¿Y la aguapanela?», preguntas. La sigue tomando, a las cinco y cinco, después de los dos disparos y antes de prender la primera bomba. Primero ceba el pecho, dice, y después el canal.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Dos aparatos, el mismo medicamento',
      alt: 'Compara el inhalador de cápsulas de polvo y el de niebla suave en dosis, preparación, inhalación y limpieza.',
      columnas: ['Paso', 'Cápsulas de polvo', 'Niebla suave'],
      filas: [
        ['Dosis diaria', '1 cápsula de 18 µg [2]', '2 disparos, 5 µg en total [3]'],
        ['Primera vez', 'No se ceba', 'Disparar al piso hasta ver niebla y 3 veces más [7]'],
        ['Cada día', 'Poner la cápsula, cerrar, perforar y soltar el botón', 'Girar, abrir, aspirar y oprimir'],
        ['Cómo se aspira', 'Hondo, hasta oír vibrar la cápsula', 'Lento y largo'],
        ['Después', 'Mirar si quedó polvo y repetir', 'Segundo disparo'],
        ['Error típico', 'Tragarse la cápsula', 'No cebarlo'],
      ],
      nota: 'La lista de pasos de las cápsulas viene de un estudio con personas que las usaban por primera vez [8]. Cada marca trae su inserto: síguelo.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 3,
      titulo: 'Los primeros treinta días de la niebla',
      alt: 'Día 1: cebar. Cada día: dos disparos. Cada semana: limpiar. Primeras semanas: vigilar la orina. Día 30: cambiar el cartucho.',
      hitos: [
        { cuando: 'Día 1', titulo: 'Cebar', texto: 'Al piso hasta ver niebla y tres veces más. Se anota la fecha.', tono: 'alerta' },
        { cuando: 'Cada día', titulo: 'Dos disparos', texto: 'Seguidos y a la misma hora.', tono: 'bien' },
        { cuando: 'Cada semana', titulo: 'Limpiar', texto: 'La boquilla, con un trapo húmedo.', tono: 'normal' },
        { cuando: 'Primer mes', titulo: 'Preguntar', texto: 'Por la orina, la boca y la vista. Es cuando más se nota.', tono: 'alerta' },
        { cuando: 'Día 30', titulo: 'Cambiar', texto: 'Se acaba el cartucho y el aparato se bloquea.', tono: 'normal' },
      ],
      nota: 'El aparato reutilizable recibe hasta seis cartuchos [9]. Si pasa varios días sin usarse, se vuelve a cebar como diga el inserto.',
    },
    {
      tipo: 'grafico', despuesDe: 3,
      titulo: 'Llevaban meses usándolo',
      alt: 'De 100 personas con inhalador de niebla, 77 fallaron la preparación, 66 no lo sostuvieron de pie y cerrado, y 49 no aguantaron la respiración.',
      eje: 'De cada 100 personas, cuántas se equivocaron en ese paso',
      barras: [
        { etiqueta: 'Preparar el nuevo', valor: 77, rotulo: '77 %', tono: 'alto' },
        { etiqueta: 'De pie y con tapa', valor: 66.2, rotulo: '66,2 %', tono: 'alerta' },
        { etiqueta: 'Aguantar 10 segundos', valor: 48.6, rotulo: '48,6 %', tono: 'alerta' },
        { etiqueta: 'Oprimir y aspirar juntos', valor: 17.6, rotulo: '17,6 %', tono: 'normal' },
      ],
      nota: 'Son 74 personas con EPOC en China. Lo que más se teme, oprimir y aspirar a la vez, fue lo que menos falló.',
      fuente: 'Zhang y colaboradores, referencia 7.',
    },
    {
      tipo: 'clave', despuesDe: 1, variante: 'alerta',
      titulo: 'Esta cápsula no se traga',
      texto: 'Va dentro del aparato, se perfora y se aspira. Dilo antes de decir la dosis.',
    },
    {
      tipo: 'tabla', despuesDe: 6,
      titulo: 'Tiotropio de un vistazo',
      alt: 'Resumen de uso, dosis, efectos, precauciones, cruces, embarazo y señales de urgencia.',
      columnas: ['Qué necesitas saber', 'Respuesta corta'],
      filas: [
        ['Para qué', 'EPOC, de base. En asma, solo sumado a un corticoide inhalado [6]'],
        ['Cuándo', 'Una vez al día, misma hora. No es rescate'],
        ['Si se olvida', 'La de hoy, cuando se acuerde. Mañana no se dobla'],
        ['Más común', 'Boca seca. También estreñimiento'],
        ['Preguntar antes', 'Próstata, glaucoma y riñón'],
        ['Se suma con', 'Ipratropio, antialérgicos que dan sueño, medicamentos para la vejiga'],
        ['Embarazo y lactancia', 'Muy pocos datos: consultar [15]'],
        ['Urgencias por orina', 'Ganas y dolor, y no sale'],
        ['Urgencias por ojo', 'Rojo, con dolor, halos o náuseas'],
        ['Urgencias por aire', 'No puede hablar de corrido, aun con el rescate'],
      ],
      nota: 'El registro, las indicaciones y las presentaciones vigentes se confirman en la consulta del INVIMA.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una mujer con EPOC usa tiotropio en cápsulas a las siete de la mañana. A las tres de la tarde se ahoga subiendo a un bus. ¿Qué usa?',
      opciones: [
        { texto: 'Otra cápsula de tiotropio, porque la de la mañana ya pasó.', correcta: false, retro: 'La de la mañana sigue actuando. Otra no abre rápido y suma efectos.' },
        { texto: 'Nada. Se sienta y espera hasta la dosis del día siguiente.', correcta: false, retro: 'Sentarse ayuda, pero necesita un broncodilatador rápido.' },
        { texto: 'Su inhalador de rescate, como el salbutamol, y descansa.', correcta: true, retro: 'Eso es. El tiotropio cuida el día y el salbutamol atiende el momento. Si lo necesita cada vez más, lo cuenta en consulta.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre de setenta y cuatro años con próstata grande empezó tiotropio hace ocho días. Llama a las diez de la noche: no orina desde el mediodía y le duele el bajo vientre. ¿Qué le dices?',
      opciones: [
        { texto: 'Que se vaya a urgencias ahora y lleve sus medicamentos.', correcta: true, retro: 'Correcto. Es una vejiga llena que no puede vaciarse. Necesita una sonda, y esa noche se decide qué hacer con el tiotropio.' },
        { texto: 'Que tome mucha agua para que la vejiga empuje mejor.', correcta: false, retro: 'Con la salida cerrada, más agua es más presión y más dolor.' },
        { texto: 'Que se salte la dosis de mañana y pida cita con urología.', correcta: false, retro: 'No puede esperar una cita. Diez horas con dolor ya es una urgencia.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Compáralo con el rescate', texto: 'Mira la monografía del salbutamol y fíjate en cuánto tarda y cuánto dura cada uno.', boton: 'Ver salbutamol', ruta: '/vademecum/salbutamol' },
    { titulo: 'Sube el nivel', texto: 'Preguntas de EPOC en las que dos medicamentos se estorban o se suman.', boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-asma-y-epoc' },
  ],
  ejemploResuelto: {
    titulo: 'Tres sequías en una bolsa',
    enunciado: 'Valbuena, de sesenta y nueve años, vende lotería en Neiva. Tiene EPOC y usa tiotropio hace dos años sin problema. Hoy dice que tiene la boca «como lija», que lleva cinco días sin ir al baño y que orina a gotas. En la bolsa trae oxibutinina para las ganas de orinar, desde hace tres semanas, y un jarabe con clorfeniramina para la gripa.',
    pasos: [
      { titulo: 'Descarta la urgencia', accion: '«¿Tiene ganas ahora y no le sale? ¿Le duele?». Orinó hace una hora, poquito y sin dolor.', porque: 'Si no pudiera, no se analiza la bolsa: se va a urgencias.' },
      { titulo: 'Pon fechas', accion: 'Tiotropio, dos años. Oxibutinina, tres semanas. Jarabe, cuatro días.', porque: 'Lo que cambió es lo nuevo. El inhalador no es el primer sospechoso.' },
      { titulo: 'Busca lo que tienen en común', accion: 'Los tres bloquean el mismo tipo de receptor.', porque: 'La boca, el intestino y la vejiga reciben la suma.' },
      { titulo: 'Quita lo que no hace falta', accion: 'El jarabe no está formulado. Le propones dejarlo y tratar la gripa con otras medidas.', porque: 'Es lo más sencillo y tú puedes aconsejarlo.' },
      { titulo: 'Llama por lo formulado', accion: 'Avisas hoy a quien mandó la oxibutinina: orina a gotas desde que la toma.', porque: 'Puede que esté reteniendo y que el medicamento lo empeore. Decide el médico.' },
    ],
    conclusion: 'El tiotropio se queda, porque le ayuda y no fue lo que cambió. Se va con la señal de urgencias escrita detrás de una fracción de lotería vieja.',
  },
  practica: {
    titulo: 'Las seis que sobraron',
    objetivo: [1, 2, 4],
    enunciado: 'Tunjano, de setenta y un años, arregla relojes en Ubaté. Tiene EPOC y el riñón muy dañado. Hace cincuenta días reclamó una caja de treinta cápsulas de tiotropio, y le quedan seis. «Me la pongo cuando amanezco mal». Esos días, además, se hace una nebulización de ipratropio que le regaló una cuñada. Se queja de la boca seca y de que las piernas no le dan.',
    preguntas: ['¿Qué parte de las dosis usó?', '¿Qué le explicas del «cuando amanezco mal»?', '¿Qué haces con el ipratropio y con el dato del riñón?'],
    pistas: ['Cuenta las que usó, no las que quedan. Luego compáralas con los días.', 'Piensa cuál de sus medicamentos sirve para un día malo.', 'Dos medicamentos de la misma familia, y un riñón que saca menos.'],
    solucion: [
      'Usó veinticuatro en cincuenta días. Es menos de la mitad.',
      'El tiotropio no arregla un día malo: evita que haya tantos. Se usa todos los días, también cuando amanece bien. Para el ahogo necesita un rescate rápido, y hay que confirmar que lo tenga y lo sepa usar.',
      'El ipratropio de la cuñada se deja, porque es de la misma familia. Avisas a su médico de las tres cosas: usaba la mitad, sumaba otro parecido y tiene el riñón muy dañado. Con el riñón así, la cantidad en la sangre puede llegar al doble.',
      'La boca seca de esos días tiene explicación. Cuando use solo el tiotropio, a diario, le preguntas otra vez por la boca y por la orina.',
    ],
  },
  caso: {
    titulo: 'Un disparo a la cara',
    objetivo: [4],
    contexto: 'La señora Pastrana tiene sesenta y ocho años y restaura santos de madera en Mompox. Empezó tiotropio en niebla hace cuatro días. Anoche se le fue un disparo a la cara. Hoy tiene el ojo derecho rojo, le duele, ve círculos de colores alrededor del bombillo y tiene náuseas. Pide unas gotas «para la irritación».',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le vendes lágrimas artificiales y que vuelva si mañana sigue igual.', correcta: false, retro: 'Irritación sola no da halos ni náuseas. Un día de espera puede costarle visión.' },
      { texto: 'Le das gotas con vasoconstrictor, que quitan el rojo en minutos.', correcta: false, retro: 'Pueden abrir más la pupila y empeorar justo lo que está pasando.' },
      { texto: 'La mandas ya a urgencias, por un posible glaucoma agudo.', correcta: true, retro: 'Correcto. Ojo rojo con dolor, halos y náuseas después de un antimuscarínico en el ojo es una urgencia. Lleva el inhalador para que vean qué fue. El tiotropio se decide allá.' },
      { texto: 'Le explicas que se le pasa en un día, como a quien toca borrachero.', correcta: false, retro: 'Una pupila grande sin dolor puede pasar sola. Con dolor, halos y náuseas no se espera.' },
    ],
  },
  errores: [
    { error: 'Entregar las cápsulas sin abrir el aparato frente a la persona.', correccion: 'Se las puede tragar. Se muestra completo y se dice primero «esto no se traga».' },
    { error: 'No cebar el inhalador de niebla para «no botar medicina».', correccion: 'Sin cebarlo, las primeras dosis salen incompletas. Se dispara al piso hasta ver niebla y tres veces más.' },
    { error: 'Usar otra dosis cuando hay ahogo.', correccion: 'No actúa a tiempo. Para eso está el inhalador de rescate.' },
    { error: 'Suspenderlo solo porque la persona tiene la próstata grande.', correccion: 'Se avisa a quien lo trata y se dan señales claras. La mayoría lo tolera.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuántas veces al día se usa?', respuesta: 'Una, a la misma hora. Una cápsula en el de polvo o dos disparos seguidos en el de niebla.' },
    { objetivo: 1, pregunta: '¿Qué pasa si alguien se traga la cápsula?', respuesta: 'Casi no se absorbe. No suele hacer daño, pero tampoco le llega al pulmón.' },
    { objetivo: 2, pregunta: '¿Cómo se ceba un inhalador de niebla nuevo?', respuesta: 'Se apunta al piso, se dispara hasta que salga niebla y se repite tres veces más.' },
    { objetivo: 3, pregunta: '¿Quién tiene más riesgo de quedarse sin orinar y cuándo?', respuesta: 'Los hombres con próstata grande, sobre todo en las primeras semanas.' },
    { objetivo: 4, pregunta: '¿Por qué importa el riñón?', respuesta: 'Porque lo elimina. Si está muy dañado, la cantidad en la sangre casi se duplica y se vigilan más los efectos.' },
    { objetivo: 4, pregunta: '¿Qué señales del ojo piden urgencias?', respuesta: 'Ojo rojo con dolor, círculos de colores alrededor de las luces, vista borrosa o náuseas.' },
  ],
  resumen: [
    'Una vez al día, a la misma hora. No sirve para el ahogo.',
    'La cápsula se aspira, no se traga.',
    'El inhalador de niebla se ceba antes del primer uso: hasta ver niebla y tres veces más.',
    'Se pregunta por la próstata, el glaucoma y el riñón, y por otros medicamentos que secan.',
    'Si hay ganas y no sale la orina, o el ojo duele y se ve borroso, es urgencia.',
  ],
  referencias: [OBA08, KEAM, TIMMER, TIOSPIR, GOLD, GINA, ZHANG, CHAPMAN, DHAND, AFONSO, STEPHENSON, KAWADA, EKICI, TURCK, DUSSER],
  keywords: ['tiotropio', 'tiotropio para qué sirve', 'tiotropio cápsulas para inhalar', 'tiotropio dosis EPOC', 'tiotropio Respimat cómo usar', 'inhalador de niebla suave', 'tiotropio próstata', 'tiotropio glaucoma', 'tiotropio efectos secundarios', 'cebar inhalador'],
};
