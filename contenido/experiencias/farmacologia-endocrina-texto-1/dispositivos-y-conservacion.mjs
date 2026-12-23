/**
 * El caso de Yeison es ficticio, construido para estudiar. También los de la práctica y el caso corto.
 *
 * Texto completo: guía EADSG 2019 (África oriental), Fagihi 2022, Zhou 2024, Hrudka 2023, consenso ADA/EASD de tipo 1 de 2026.
 * Solo resumen: revisión Cochrane 2023 (Richter) y recomendaciones de inyección de 2016 (Frid).
 *
 * Diferencia con el curso de Diabetes: allá se enseña la pluma, la lipohipertrofia y la rotación. Aquí se explica qué le pasa a la
 *   molécula con el hielo, la agitación y el calor, y se enseña el frasco con jeringa. El bulto de esta clase es el amiloide.
 *
 * Las fuentes no coinciden en las vasijas de barro: Cochrane las menciona como ayuda para bajar la temperatura y la guía EADSG
 *   pide evitarlas por contaminación. Se muestran las dos.
 *
 * Cálculos propios:
 *   Frasco de 10 mL U-100 = 1.000 unidades. 18 + 10 = 28 al día. 1.000 / 28 = 35,7 días. En 28 días gasta 784 y sobran 216.
 *   Con 20 unidades al día en 28 días gasta 560 y sobran 440.
 */
import { FAGIHI, FIBRAS, EADSG, COCHRANE, T1D26, AMILOIDE, FRID } from './fuentes.mjs';

export default {
  titulo: 'Dispositivos, técnica de inyección y conservación de la insulina',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Endocrina. La insulina sale perfecta de la fábrica y llega perfecta a la farmacia. Después empieza un viaje que no controla nadie con bata: un bus, una lancha, un morral, una cocina. Hoy vas a seguir a la molécula en ese viaje y a entender qué la daña, para que puedas explicarlo sin recitar una lista de prohibiciones.' },
  objetivo: 'El objetivo de esta clase es que entiendas por qué la insulina se daña con el hielo, con los golpes y con el calor, que sepas enseñar el uso del frasco con jeringa y que reconozcas cuándo una glucosa alta se explica por el camino que recorrió el medicamento.',
  gancho: {
    titulo: 'El frasco que viajaba con los pescados',
    texto: 'Yeison maneja una lancha en Puerto Carreño, donde el Meta se encuentra con el Orinoco. Sale a las cuatro de la mañana y vuelve con el sol encima. Usa 24 unidades de insulina NPH al desayuno, de frasco, con jeringa. Hasta el mes pasado amanecía en 135. Hoy trae un registro con 262, 281 y 290. «Me la estoy cuidando más que nunca», dice, y pone el frasco en el mostrador. Está húmedo, sin etiqueta y huele a pescado. Miras contra la luz. En las paredes del vidrio hay unos granitos blancos pegados, como arena.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Dos personas de un servicio farmacéutico reciben cajas de medicamentos y leen un código con un lector.',
      pie: 'La cadena de frío se mide hasta la puerta de la farmacia. Desde ahí la sigue quien se lleva la insulina.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/fibras-de-insulina-en-ocho-horas.webp', ancho: 566, alto: 373,
      alt: 'Seis imágenes de microscopía con fondo oscuro. En la primera hay puntos; en las siguientes aparecen hilos cada vez más largos y gruesos.',
      pie: 'Insulina incubada en un laboratorio para hacer que se dañe, vista con microscopio de fuerza atómica. Al comienzo hay puntos sueltos. Ocho horas después, la superficie está llena de fibras. No es lo que ocurre en una pluma en ocho horas: aquí se buscó acelerar el proceso.',
      credito: { fuente: 'Zhou J, Assenza S, Tatli M, et al. Adv Sci (Weinh). 2024;11(32):2402740, figura 1', url: 'https://doi.org/10.1002/advs.202402740', licencia: 'CC BY 4.0', cambios: 'Recorte: panel B.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/amiloide-de-insulina-en-el-abdomen.webp', ancho: 754, alto: 283,
      alt: 'Dos imágenes de microscopio. A la izquierda, manchas verdes brillantes sobre fondo oscuro. A la derecha, un depósito teñido de color café.',
      pie: 'Masa retirada del abdomen de una mujer de 45 años con diabetes tipo 1, en la zona donde se inyectaba. A la izquierda, el verde que da el amiloide con una tinción especial y luz polarizada. A la derecha, el café marca que ese depósito está hecho de insulina.',
      credito: { fuente: 'Hrudka J, Sticová E, Krbcová M, et al. Diagnostics (Basel). 2023;13(14):2415, figura 1', url: 'https://doi.org/10.3390/diagnostics13142415', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles C y D.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Bates una clara de huevo hasta que queda blanca y firme. No usaste calor. ¿Puedes devolverla a como estaba?',
      respuesta: 'No. Batirla bastó para que sus proteínas se desdoblaran y se pegaran entre sí. La insulina también es una proteína.',
    },
  ],
  objetivos: [
    'Explicar qué le ocurre a la molécula de insulina con el congelamiento, la agitación y el calor.',
    'Indicar cómo transportar y guardar la insulina cuando no hay nevera cerca.',
    'Enseñar los pasos del frasco con jeringa y elegir la jeringa por su escala.',
    'Reconocer un depósito de amiloide como causa rara de mala absorción y saber remitirlo.',
  ],
  conceptos: [
    { icono: 'Network', termino: 'Fibra de amiloide', definicion: 'Insulina que se desdobló y se apiló en hilos. No se disuelve ni vuelve a servir.' },
    { icono: 'Snowflake', termino: 'Cadena de frío', definicion: 'Mantener el medicamento entre 2 y 8 grados desde la fábrica hasta quien lo usa.' },
    { icono: 'Syringe', termino: 'Escala de la jeringa', definicion: 'Cuántas unidades vale cada rayita. En unas vale una y en otras, dos.' },
    { icono: 'Hand', termino: 'Aire de reemplazo', definicion: 'El aire que se mete al frasco antes de sacar la insulina, en la misma cantidad que la dosis.' },
    { icono: 'Clock', termino: 'Insulina en uso', definicion: 'La que ya se abrió. Tiene su propia cuenta de días, que no es la fecha de vencimiento.' },
  ],
  mapa: {
    centro: 'El viaje de la insulina',
    ramas: [
      { titulo: 'Lo que la daña', icono: 'AlertTriangle', nodos: ['Hielo', 'Golpes y agitación', 'Calor sostenido'] },
      { titulo: 'El transporte', icono: 'Truck', nodos: ['Caja plástica', 'Hielo separado', 'Sin sol ni guantera'] },
      { titulo: 'El frasco', icono: 'FlaskConical', nodos: ['Aire primero', 'Aguja sumergida', 'Sin burbujas'] },
      { titulo: 'La piel', icono: 'Search', nodos: ['Mirar y tocar', 'Bulto duro: remitir', 'Cambiar de sitio con aviso'] },
    ],
  },
  secciones: [
    {
      titulo: 'Una proteína con la forma prestada',
      parrafos: [
        'La insulina funciona porque está doblada de cierta manera. Pierde esa forma y deja de encajar en su receptor. En el frasco va protegida: de a seis, agarradas al zinc. **Así, en grupo, es más estable. Suelta, se desarma con facilidad** [1].',
        '¿Qué la desarma? El frío que congela, el calor, los golpes y hasta el roce con algunas superficies. Cuando una molécula se desdobla, deja a la vista partes pegajosas. Otra se le pega. Y otra. Así nacen las fibras [1]. En un laboratorio que quiso provocarlas, bastaron ocho horas [2].',
        'Con la clara de huevo pasa algo parecido. La bates, se vuelve espuma firme y ya no hay camino de regreso. La diferencia es que el merengue se ve. Una insulina dañada, a veces, se ve igual.',
        'Lo que sí se nota es el resultado: una parte de la dosis se pierde [1]. La persona se inyecta 24 unidades y le llegan menos. ¿Cuántas menos? No hay forma de saberlo.',
      ],
    },
    {
      titulo: 'Por qué el hielo es peor que el calor',
      parrafos: [
        'Yeison lo explica tranquilo: «Mi vecina me dijo que la insulina va en frío. Y lo más frío que tengo es la cava del pescado». Llevaba tres semanas metiendo el frasco entre los cubos de hielo.',
        'Al congelarse, la insulina se agrupa. Al descongelarse, quedan grumos [1]. Esos eran los granitos del vidrio. Una guía hecha en África oriental, donde también faltan neveras, pone esa escena como el error frecuente: el frasco directo sobre el hielo. Lo prohíbe, igual que el congelador. Y tampoco deja llevarla sumergida en agua, porque se borra la etiqueta [3].',
        '¿Y el calor? Hace daño, pero más despacio. En datos de un fabricante, la insulina regular cerrada perdió cerca de 2 % de actividad tras tres meses a 25 grados. A 37 grados perdió entre 8,3 y 8,6 % en el mismo tiempo. Otros dos estudios encontraron más: hasta 18 % en menos de un mes a 37 grados [4].',
        'Entonces hay margen para un día caluroso y no lo hay para una noche en el congelador. Eso cambia la conversación. A quien vive lejos de una nevera se le puede ayudar. **A quien la congeló hay que cambiarle el frasco.**',
      ],
    },
    {
      titulo: 'Una nevera que cabe en la lancha',
      parrafos: [
        'La solución no era quitarle la cava. Era poner algo en medio. La guía propone una caja plástica con capas de algodón: el hielo de un lado, la insulina del otro, dentro de su empaque. El algodón enfría parejo y además amortigua los golpes [3].',
        'Sin abrir, la insulina va en la nevera, entre 2 y 8 grados. El frasco en uso puede estar afuera, lejos del sol. Esa guía da seis semanas entre 20 y 25 grados, y cuatro si el sitio llega a 30. Por encima de 32, no [3]. El inserto de cada producto manda sobre estos números, porque los días cambian de una insulina a otra.',
        '¿Y la vasija de barro, que tanta gente usa en tierra caliente? Aquí las fuentes no están de acuerdo. La revisión Cochrane la menciona como una forma sencilla de bajar la temperatura [4]. La guía africana pide evitarla, porque es difícil de limpiar y puede contaminar el frasco [3]. Si alguien la usa, al menos que la insulina vaya en una bolsa cerrada y seca.',
        'Quedan los olvidos de siempre: la guantera, el carro cerrado, la maleta que va en la bodega del avión, donde se puede congelar [3].',
      ],
    },
    {
      titulo: 'Frasco y jeringa, paso a paso',
      parrafos: [
        'Mucha gente usa pluma. Es cómoda, marca de unidad en unidad y algunas marcan medias [5]. Pero el frasco sigue ahí, y casi nadie lo enseña completo. Pídele a Yeison que te muestre.',
        'Manos limpias. Si la insulina es turbia, se mezcla con suavidad. Se limpia el caucho. Luego viene el paso que se olvida: **meter primero aire, tanto como la insulina que se va a sacar** [3]. Sin ese aire el frasco hace vacío, y el émbolo no sube.',
        'Ahora se inclina el frasco y se deja la punta de la aguja dentro del líquido. Si queda por encima, entra aire en lugar de insulina. Se sacan las burbujas. Se clava derecho, se empuja despacio y se espera antes de sacar. La guía dice entre 5 y 30 segundos, y prefiere enseñar a contar hasta treinta porque es fácil de recordar [3].',
        'Y mira la escala. En jeringas de 0,3 y de 0,5 mililitros, cada rayita suele valer una unidad. En la de 1 mililitro suele valer dos [3]. Si la dosis es impar, esa jeringa no la puede marcar.',
        'Una última pregunta para Yeison: «¿Y dónde se la pone?». En el muslo, antes de empujar la lancha al agua. Sirve saberlo, porque el sitio también cambia la velocidad. En el abdomen entra más rápido que en el muslo. Y si justo después se hace fuerza con esa pierna, o le da mucho calor, se absorbe más rápido de lo previsto [3]. No es un error. Pero si un día aparece una baja sin explicación, ya sabes qué revisar.',
      ],
    },
    {
      titulo: 'Cuando las fibras se forman adentro',
      parrafos: [
        'Hay un lugar más donde la insulina puede volverse fibra: debajo de la piel. Se llama amiloide por insulina, y es raro. Aparece en la zona donde alguien se inyectó durante años [6].',
        'Se parece a un bulto de grasa, pero al tacto es otra cosa. El de grasa cede cuando se aprieta, aunque se sienta más firme que la piel de al lado. **El de amiloide es duro.** Y no se va con dejarlo descansar: suele necesitar cirugía [6]. En una serie citada en ese reporte, la insulina puesta ahí se absorbía apenas en un 34 % [6].',
        'La mujer de la imagen tenía una masa de catorce centímetros. Después de la operación su glicosilada mejoró, y al año volvió a subir [6]. Quitar el bulto ayudó, pero no resolvió todo.',
        '¿Qué haces tú? Le pides a la persona que se toque antes de inyectarse. Ningún bulto recibe insulina, ni el de grasa ni el duro [7]. Si es duro, se remite. Y si va a empezar a usar una zona sana, primero se avisa a quien la trata, porque la misma dosis puede entrar mucho mejor y bajar la glucosa de más [3].',
      ],
    },
    {
      titulo: 'Lo que casi pasa con el frasco nuevo',
      parrafos: [
        'Falta un detalle, y es el más importante. Mientras buscas otro frasco, Yeison cuenta algo: «Como no me bajaba, me subí yo mismo a 32».',
        'Treinta y dos unidades de una insulina a medio dañar no hacían mucho. Treinta y dos de un frasco bueno, con el almuerzo tarde y manejando una lancha, son otra historia. Una insulina en mal estado se cambia. **Pero la dosis que alguien subió para compensarla no puede viajar al frasco nuevo.**',
        'Llamas al médico ahí mismo. Confirma las 24 de siempre, y pide mediciones más seguidas esa semana. Yeison se va con el frasco en su caja, una bolsa seca, la fecha de apertura escrita y una caja plástica con doble fondo que armaron entre los dos [3].',
        'A los quince días manda una foto. En la lancha, junto a la cava, hay una lonchera azul con un letrero a marcador: «Esto no es carnada». Amaneció en 141.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Cuánta actividad perdió la insulina regular cerrada',
      alt: 'Barras de pérdida de actividad: 1,8 % a 25 grados por tres meses; hasta 3,5 % a 25 grados por seis meses; hasta 2,8 % a 37 grados por un mes; 5,7 % por dos meses y hasta 8,6 % por tres meses.',
      eje: 'Porcentaje de actividad perdida; en los rangos, la barra llega al valor más alto',
      barras: [
        { etiqueta: '25 °C, tres meses', valor: 1.8, rotulo: '1,8 %', tono: 'bien' },
        { etiqueta: '25 °C, seis meses', valor: 3.5, rotulo: '3,2 a 3,5 %', tono: 'bien' },
        { etiqueta: '37 °C, un mes', valor: 2.8, rotulo: '2,2 a 2,8 %', tono: 'normal' },
        { etiqueta: '37 °C, dos meses', valor: 5.7, rotulo: '5,7 %', tono: 'alerta' },
        { etiqueta: '37 °C, tres meses', valor: 8.6, rotulo: '8,3 a 8,6 %', tono: 'alto' },
      ],
      nota: 'Son datos de un fabricante para insulina humana sin abrir. No sirven para las demás insulinas ni para un frasco abierto.',
      fuente: 'Revisión Cochrane de Richter y colaboradores, 2023; datos de Novo Nordisk.',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Dónde va la insulina en cada momento',
      alt: 'Tabla con cinco situaciones, qué hacer y por qué.',
      columnas: ['Momento', 'Qué hacer', 'Por qué'],
      filas: [
        ['Sin abrir, en casa', 'Nevera, entre 2 y 8 °C, lejos del congelador', 'Es lo que pide la guía para la insulina cerrada [3]'],
        ['En uso', 'Afuera, bajo 30 °C y sin sol, con la fecha de apertura', 'Fría duele más, y los días se cuentan desde que se abre [3]'],
        ['En un viaje con hielo', 'Caja plástica, con algo grueso entre el hielo y la insulina', 'Evita que se congele [3]'],
        ['En avión', 'En el equipaje de mano, con la fórmula', 'La bodega puede congelarla [3]'],
        ['Se congeló', 'No usarla; conseguir otra el mismo día', 'Al descongelarse quedan grumos [1]'],
      ],
      nota: 'Los días de uso dependen del producto: mira el inserto.',
      fuente: 'Elaborada con la guía EADSG de 2019 y con Fagihi 2022.',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: 'La glucosa subió y la dosis es la misma',
      alt: 'Preguntas para revisar la insulina: si se congeló, si pasó calor, cómo se carga la dosis y cómo está la piel.',
      preguntas: [
        { pregunta: '¿Estuvo en contacto con hielo o en el congelador?', respuestas: [
          { cuando: 'Sí, o no está segura', hacer: 'Cambiar el frasco. Preguntar si subió la dosis y avisar a quien la trata.', tono: 'alto' },
          { cuando: 'No', hacer: 'Revisa el calor y las fechas.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿Pasó días por encima de 30 °C o lleva más tiempo abierta del que dice el inserto?', respuestas: [
          { cuando: 'Sí', hacer: 'Cambiarla y buscar juntos un lugar más fresco.', tono: 'alerta' },
          { cuando: 'No', hacer: 'Pídele que te muestre cómo carga la dosis.', sigue: true, tono: 'normal' },
        ] },
        { pregunta: '¿La dosis queda bien medida y la piel está sin bultos?', respuestas: [
          { cuando: 'No', hacer: 'Corregir la técnica. Si hay un bulto, remitir antes de cambiar de sitio.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Remitir: la causa puede ser otra, como una infección o un medicamento.', tono: 'bien' },
        ] },
      ],
      nota: 'Glucosa muy alta con vómito, dolor abdominal o respiración agitada: urgencias, sin esperar.',
      fuente: 'Elaborado con la guía EADSG de 2019, Fagihi 2022 y Hrudka 2023.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta', titulo: 'Frasco nuevo, pregunta obligada',
      texto: '«¿Se ha subido la dosis por su cuenta?». Si la insulina anterior estaba dañada, esa dosis con una insulina en buen estado puede causar una hipoglucemia.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'La pluma de una señora pasó la noche en el congelador. Ya se descongeló y se ve transparente. ¿Qué le dices?',
      opciones: [
        { texto: 'Que la use, porque si se dañara tendría grumos a la vista', correcta: false, retro: 'Los grumos no siempre se ven. No hay forma de saber cuánta actividad le queda.' },
        { texto: 'Que no la use y que consigan otra hoy mismo', correcta: true, retro: 'Correcto. Y revisen qué se aplica mientras llega, para que no quede sin insulina.' },
        { texto: 'Que la use con unas unidades más, para compensar', correcta: false, retro: 'Compensar a ciegas es adivinar. Puede quedarse corta o pasarse.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Alguien no logra subir el émbolo: el frasco «chupa» de regreso. ¿Qué paso faltó?',
      opciones: [
        { texto: 'Meter aire en el frasco, en la misma cantidad de la dosis', correcta: true, retro: 'Eso es. Sin aire se forma vacío y la insulina no sale.' },
        { texto: 'Sacar el frasco de la nevera una hora antes de cargar', correcta: false, retro: 'Eso ayuda a que duela menos, pero no evita el vacío.' },
        { texto: 'Agitar el frasco con fuerza antes de meter la aguja', correcta: false, retro: 'Agitar no quita el vacío, y además maltrata la insulina.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Un hombre con veinte años de insulina tiene en el abdomen un bulto duro como una piedra. ¿Qué sigue?',
      opciones: [
        { texto: 'Pedirle que se inyecte ahí, porque esa zona le duele menos', correcta: false, retro: 'Ahí la insulina se absorbe mal. Ningún bulto debe recibirla.' },
        { texto: 'Pasarlo hoy mismo al muslo con la misma dosis de siempre', correcta: false, retro: 'En piel sana la misma dosis puede entrar mejor y causar una hipoglucemia. Primero se avisa.' },
        { texto: 'Remitirlo y acordar con su médico el cambio de sitio', correcta: true, retro: 'Correcto. Un bulto duro necesita que lo examinen, y el cambio de sitio necesita vigilancia.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 5, titulo: '¿Sabes entrevistar sin regañar?',
      texto: 'Yeison no habría contado lo de la dosis si la charla empieza con un sermón. Practica con preguntas de atención farmacéutica.',
      boton: 'Practicar ahora', ruta: '/examenes/examen-de-atencion-farmaceutica',
    },
    {
      titulo: 'Un medicamento que falla también se reporta',
      texto: 'Repasa qué se notifica, a quién y con qué datos cuando sospechas de la calidad de un producto.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-de-farmacovigilancia',
    },
  ],
  ejemploResuelto: {
    titulo: '¿Alcanza el frasco de Porfirio?',
    enunciado: 'Porfirio, de 70 años, usa insulina NPH: 18 unidades en la mañana y 10 en la noche. Su frasco trae 10 mililitros, con 100 unidades por mililitro. En su casa el termómetro llega a 30 grados. Él lo usa «hasta la última gota».',
    pasos: [
      { titulo: 'Cuenta lo que trae', accion: '10 × 100 = 1.000 unidades.', porque: 'La etiqueta da unidades por mililitro. Hay que llegar al total.' },
      { titulo: 'Cuenta lo que gasta', accion: '18 + 10 = 28 unidades al día.', porque: 'Las dos dosis salen del mismo frasco.' },
      { titulo: 'Calcula cuánto duraría', accion: '1.000 ÷ 28 = 35,7 días.', porque: 'Ese sería el día de la última gota.' },
      { titulo: 'Compara con el límite', accion: 'A 30 grados, cuatro semanas: 28 días.', porque: 'El frasco cumple su tiempo antes de acabarse.' },
      { titulo: 'Mira lo que sobra', accion: '28 × 28 = 784 unidades usadas; quedan 216.', porque: 'Va a ver insulina en el frasco y le dolerá botarla. Hay que decírselo antes.' },
    ],
    conclusion: 'Escribe dos fechas en la caja: la de apertura y la de descarte. Y cuenta con ese frasco de más cuando programes la entrega.',
  },
  practica: {
    titulo: 'Tres insulinas y un apagón', objetivo: [2, 3],
    enunciado: 'En la casa de Elisa se fue la luz tres días. Tiene en la nevera un frasco de NPH sin abrir, que siguió frío al tacto. Tiene una pluma en uso sobre la mesa, abierta hace diez días, a 28 grados. Y tiene otro frasco que su hijo pasó al congelador «para salvarlo». Además, le recetaron 17 unidades y solo encontró jeringas de 1 mililitro con rayitas de dos en dos.',
    preguntas: [
      '¿Cuál de las tres no debe usar?',
      '¿Qué hace con el frasco cerrado y con la pluma?',
      '¿Puede medir 17 unidades con esa jeringa?',
    ],
    pistas: [
      'Piensa cuál cambió de estado.',
      'Mira la temperatura y los días.',
      'Haz la cuenta de dos en dos.',
    ],
    solucion: [
      'La del congelador. No importa si ya se descongeló.',
      'El frasco cerrado puede seguir su camino en la nevera; conviene anotar el apagón y vigilar la glucosa. La pluma está bajo 30 grados y lleva diez días: sigue hasta los días que diga su inserto.',
      'No. Puede marcar 16 o 18, pero no 17. Necesita una jeringa de 0,3 o de 0,5 mililitros, con rayitas de una en una.',
    ],
  },
  caso: {
    titulo: 'Con prisa y con sol', objetivo: [1, 2],
    contexto: 'Gladis tiene 33 años y diabetes tipo 1. Reparte almuerzos en moto y lleva la pluma de rápida en el bolsillo del pantalón. Al mediodía corrige y la glucosa casi no baja. En la noche, con la pluma que deja en casa, sí le baja. Las dos plumas son de la misma insulina.',
    pregunta: '¿Qué explica mejor la diferencia?',
    opciones: [
      { texto: 'Que la insulina rápida funciona peor al mediodía que en la noche.', correcta: false, retro: 'No hay por qué suponer eso. Antes de culpar al cuerpo, compara el camino de las dos plumas.' },
      { texto: 'Que la pluma del bolsillo pasa horas con calor y golpes, y pudo dañarse.', correcta: true, retro: 'Correcto. Se cambia esa pluma, se busca una funda aislante y se comprueba con mediciones.' },
      { texto: 'Que su cuerpo se acostumbró a la dosis y hay que subirle el mediodía.', correcta: false, retro: 'Si se sube la dosis y luego se cambia la pluma, puede terminar en hipoglucemia.' },
    ],
  },
  errores: [
    { error: 'Decir «guárdela en frío» sin explicar dónde.', correccion: 'Entre 2 y 8 grados, sin congelador y sin tocar el hielo.' },
    { error: 'Confiar en que una insulina dañada se nota a simple vista.', correccion: 'Puede verse igual. Si se congeló, se cambia.' },
    { error: 'Entregar un frasco nuevo sin preguntar por la dosis actual.', correccion: 'Si la persona la subió para compensar, hay que hablar con quien la trata antes de la próxima inyección.' },
    { error: 'Dar cualquier jeringa de insulina.', correccion: 'La escala debe permitir marcar la dosis: de una en una o de dos en dos.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué la insulina congelada no se recupera al descongelarse?', respuesta: 'Porque las moléculas se agrupan y quedan grumos. Una parte de la dosis se pierde y no se sabe cuánta.' },
    { objetivo: 1, pregunta: '¿Qué protege a la insulina dentro del frasco?', respuesta: 'Ir en grupos de seis, unida al zinc. Suelta es menos estable.' },
    { objetivo: 2, pregunta: '¿Cómo se lleva insulina en un viaje con hielo?', respuesta: 'En una caja plástica, dentro de su empaque, con una capa gruesa que la separe del hielo.' },
    { objetivo: 3, pregunta: '¿Cuánto aire se mete al frasco?', respuesta: 'Tanto como la insulina que se va a sacar.' },
    { objetivo: 4, pregunta: '¿En qué se diferencia al tacto el amiloide de un bulto de grasa?', respuesta: 'El de amiloide es duro. El de grasa cede al apretarlo.' },
  ],
  resumen: [
    'La insulina es una proteína: si pierde su forma, no trabaja.',
    'El hielo la daña de una vez; el calor, más despacio.',
    'En un viaje, el hielo enfría la caja y no toca la insulina.',
    'Con frasco: aire primero, aguja sumergida y jeringa con la escala correcta.',
    'Al cambiar una insulina dañada, pregunta si la dosis se subió.',
  ],
  referencias: [FAGIHI, FIBRAS, EADSG, COCHRANE, T1D26, AMILOIDE, FRID],
  keywords: ['conservación de la insulina', 'insulina congelada', 'técnica de inyección', 'jeringa de insulina', 'pluma de insulina', 'cadena de frío', 'amiloide por insulina', 'transporte de insulina'],
};
