/**
 * Fuentes abiertas entre el 21 y el 22-dic-2026.
 *   texto completo en PubMed Central: guía AGA de probióticos (Preidis 2020),
 *     Schnadower 2018, Fadhel 2018, Sherid 2016 y Grudzien 2020 (imagen).
 *   solo resumen en PubMed: Esmaeili 2025, Guo 2019 y Collinson 2020
 *     (revisiones Cochrane), ESPGHAN 2023 (Szajewska), Viswanathan 2026 y Tolia
 *     2026 (prematuros). El artículo de Tolia tiene una corrección publicada
 *     que no se pudo abrir.
 *
 * Desacuerdos que la clase cuenta:
 *   - Diarrea aguda en niños: la guía europea de 2023 mantiene recomendaciones
 *     para cepas concretas; la guía AGA, la revisión Cochrane de 2020 y el
 *     ensayo de Schnadower no ven beneficio.
 *   - Prematuros: advertencia de la FDA en 2023 frente a los ensayos y al
 *     aumento de casos después de suspenderlos (observacional).
 *
 * El resumen de Esmaeili escribe una reducción absoluta de 9 % para la diarrea
 * por antibióticos que no corresponde a sus propias cifras (23 y 27,4 %). La
 * clase usa las cifras y no ese 9 %.
 *
 * Que un antibiótico no afecta a una levadura y un antifúngico sí es
 * farmacología general y no lleva cita.
 *
 * Cálculos propios: niños, 19 − 8 = 11 puntos, 100 ÷ 11 = 9. C. difficile,
 * 3,2 − 1,6 = 1,6 puntos, 100 ÷ 1,6 = 62; la revisión informa 65. El precio de
 * 40.000 pesos del ejemplo es inventado y así se dice.
 */
import { PREIDIS, SZAJEWSKA, GRUDZIEN, GUO, ESMAEILI, SCHNADOWER, COLLINSON, FADHEL, SHERID, VISWANATHAN, TOLIA } from './fuentes.mjs';

export default {
  titulo: 'Probióticos: lo que dice la evidencia',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacología Gastrointestinal. Pocas cosas se venden con tanta simpatía como un probiótico: son bichitos buenos, son naturales, ¿qué daño van a hacer? Hoy vas a mirar esa caja como miras cualquier otra. Para qué sirve, a cuántas personas les sirve, cuál cepa trae y a quién podría hacerle daño. Hay sorpresas en las dos direcciones.' },
  objetivo: 'El objetivo de esta clase es que decidas en qué situaciones un probiótico tiene respaldo, expliques cuánto ayuda de verdad y reconozcas a quién no se le debe ofrecer.',
  gancho: {
    titulo: '«Con cada antibiótico, un probiótico»',
    texto: 'Lunes, siete y media de la mañana, en una cadena de seis droguerías de Bucaramanga. La jefa comercial, Marcela, reúne al equipo y levanta un frasco. «Desde hoy, el que lleve antibiótico lleva probiótico. Es salud para el cliente y meta para nosotros». Todos anotan. Tú diriges la parte técnica y sientes que falta algo. Camilo, el auxiliar más joven, alza la mano: «¿Y sí sirve para todo el mundo?». Marcela te mira. Tienes hasta el viernes para llevarle una hoja, una sola, con la respuesta.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Una farmacéutica sostiene un frasco frente a su equipo, todos de uniforme azul, durante una reunión.',
      pie: 'Una frase dicha en una reunión de cinco minutos se repite después cientos de veces en el mostrador.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/lactobacillus-rhamnosus-gg-microscopia.webp', ancho: 736, alto: 256,
      alt: 'Dos imágenes de microscopio electrónico: bacterias en forma de bastón amontonadas sobre una superficie.',
      pie: 'Lactobacillus rhamnosus GG, una de las cepas más estudiadas, después de 48 horas sobre dos láminas de oro. El apellido «GG» no es adorno. Otra bacteria de la misma especie, con otro apellido, puede comportarse de otra manera [3].',
      credito: { fuente: 'Grudzień J, Jarosz M, Kamiński K, et al. Nanomaterials (Basel). 2020;10(12):2499, figura 3', url: 'https://doi.org/10.3390/nano10122499', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles a y b.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/absceso-hepatico-por-lactobacillus.webp', ancho: 567, alto: 231,
      alt: 'Tomografía del abdomen: en el hígado se ve una zona oscura, irregular y dividida en varias partes.',
      pie: 'La zona oscura es un absceso en el hígado de una mujer de 82 años, con diabetes y diálisis. En el cultivo creció un Lactobacillus. Había tomado un probiótico con ese grupo de bacterias. No se comprobó que fuera la misma cepa, y estuvo tres semanas en el hospital [9].',
      credito: { fuente: 'Sherid M, Samo S, Sulaiman S, et al. BMC Gastroenterol. 2016;16:138, figura 1', url: 'https://doi.org/10.1186/s12876-016-0552-y', licencia: 'CC BY 4.0', cambios: 'Recorte: paneles c y d.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si un probiótico baja a la mitad el riesgo de una complicación, ¿a cuántas personas les evita el problema?',
      respuesta: 'Depende de cuántas lo iban a tener. La mitad de algo raro es muy poco. En esta clase vas a hacer esa cuenta dos veces, con resultados muy distintos.',
    },
  ],
  objetivos: [
    'Explicar por qué el efecto de un probiótico depende de la cepa y no del nombre del grupo.',
    'Calcular a cuántas personas hay que darles un probiótico para evitar una diarrea por antibióticos.',
    'Distinguir las situaciones con respaldo de las que no lo tienen, y contar los desacuerdos.',
    'Reconocer a quién no se le debe ofrecer un probiótico.',
  ],
  conceptos: [
    { icono: 'Bug', termino: 'Probiótico', definicion: 'Microorganismo vivo que, en cantidad suficiente, produce un beneficio comprobado. Si no hay beneficio comprobado, es solo un microorganismo.' },
    { icono: 'Target', termino: 'Cepa', definicion: 'El apellido de la bacteria o la levadura. Es lo que se estudia, y lo que debería decir la etiqueta.' },
    { icono: 'Calculator', termino: 'Número necesario a tratar', definicion: 'Cuántas personas deben recibir algo para que una se beneficie. Entre más pequeño, mejor.' },
    { icono: 'AlertTriangle', termino: 'Diarrea por C. difficile', definicion: 'Colitis que puede aparecer después de usar antibióticos, cuando esa bacteria encuentra espacio para crecer.' },
    { icono: 'Leaf', termino: 'Saccharomyces boulardii', definicion: 'Probiótico que no es una bacteria sino una levadura. Los antibióticos no la afectan; los antifúngicos sí.' },
  ],
  mapa: {
    centro: 'La hoja para Marcela',
    ramas: [
      { titulo: 'Tiene respaldo', icono: 'CheckCircle2', nodos: ['Niños que toman antibiótico: 1 de cada 9 se beneficia', 'Riesgo alto de C. difficile, con criterio'] },
      { titulo: 'Se discute', icono: 'Scale', nodos: ['Diarrea aguda en niños', 'Bebés prematuros: solo en el hospital'] },
      { titulo: 'Faltan pruebas', icono: 'Search', nodos: ['Intestino irritable', 'Uso diario por bienestar'] },
      { titulo: 'No ofrecer', icono: 'XCircle', nodos: ['Defensas bajas', 'Catéter central', 'Enfermedad crítica'] },
    ],
  },
  secciones: [
    {
      titulo: 'Martes: no existe «el» probiótico',
      parrafos: [
        'Empiezas por la vitrina. Cuentas once productos. Unos traen una bacteria, otros siete, uno trae una levadura. En las cajas dice «probiótico» con la misma letra grande.',
        'Decir probiótico es como decir perro. Hay perros que guían a personas ciegas y perros que se asustan con su sombra. Si un estudio demuestra que un labrador entrenado guía bien, eso no sirve para vender un chihuahua. **El efecto pertenece a la cepa**, no a la familia. La guía de la asociación estadounidense de gastroenterología se negó a sumar en una sola cuenta productos distintos por esa razón [1].',
        'Entonces la primera línea de tu hoja no es una respuesta. Es una pregunta para la caja: ¿qué cepa trae, en qué cantidad y para qué se estudió? De los once productos, cinco no dicen la cepa. A esos no les puedes atribuir ningún estudio.',
        'El grupo europeo de pediatría lo dice sin rodeos: el uso de un probiótico sin beneficio documentado **se debe desaconsejar** [2].',
      ],
    },
    {
      titulo: 'Miércoles: la cuenta que cambia la conversación',
      parrafos: [
        'Marcela no pregunta por cepas. Pregunta si sirve con los antibióticos. Aquí hay buenas noticias para ella, y hay que darlas completas.',
        'En **niños** que toman antibiótico, diecinueve de cada cien tienen diarrea. Con probiótico, ocho. La diferencia son once. Hay que dárselo a nueve niños para evitarle la diarrea a uno. Funciona mejor con cinco mil millones de unidades al día o más [4].',
        'En **personas adultas y niños juntos**, la revisión más reciente encontró una ventaja menor: de veintisiete a veintitrés de cada cien. ¿Y la complicación que de verdad asusta, la diarrea por C. difficile? Se redujo a la mitad [5]. Marcela subrayaría esa frase. Tú subrayas la siguiente.',
        'La mitad de algo raro es muy poco. Pasó de tres a menos de dos de cada cien. **Hay que darle probiótico a unas sesenta y cinco personas para evitar un caso.** La certeza es baja, y más de la mitad de los estudios tenían lazos con las empresas que los venden [5]. No es mentira que sirva. Es mentira que le sirva a cada cliente.',
      ],
    },
    {
      titulo: 'Jueves en la mañana: donde los expertos no se ponen de acuerdo',
      parrafos: [
        'Una mamá le pregunta a Camilo por el probiótico «para la diarrea del niño». Él te busca. ¿Qué le dice?',
        'Durante años esa fue la indicación estrella. Después llegó un ensayo grande en urgencias de Estados Unidos. Novecientos setenta y un niños recibieron una de las cepas más famosas o un placebo. La diarrea duró **cincuenta horas en los dos grupos** [6]. Una revisión que se quedó solo con los estudios más cuidadosos tampoco vio diferencia en las diarreas de dos días o más [7].',
        'Y, con todo, la guía europea de 2023 mantiene recomendaciones para algunas cepas en niños con gastroenteritis [2]. ¿Cómo leen los mismos estudios y llegan a otro lado? Pesan distinto los trabajos pequeños y antiguos, casi todos favorables. Cuando un tratamiento luce mejor en los estudios flojos que en los fuertes, la prudencia dice que el efecto es pequeño o no está.',
        'Camilo vuelve al mostrador con una respuesta que puede sostener: «Hay dudas de que le acorte la diarrea. El suero oral, en cambio, sí lo protege. Si va a gastar en uno, que sea en ese».',
        'Para el **intestino irritable** pasa algo más simple. Se han hecho decenas de ensayos con cuarenta y cuatro productos o mezclas diferentes. Casi ninguno se repitió, y la guía concluyó que faltan datos para recomendar uno [1].',
      ],
    },
    {
      titulo: 'Jueves en la tarde: ¿qué daño va a hacer?',
      parrafos: [
        'A las cuatro llega don Evaristo, que hace diálisis tres veces por semana por un catéter en el cuello. Lleva amoxicilina. La cajera, obediente, ya le puso el frasco en la bolsa. Lo alcanzas en la puerta.',
        'Un probiótico está vivo. En un intestino sano eso no es problema. En alguien con defensas bajas, una pared intestinal lesionada o un catéter que llega cerca del corazón, puede pasar a la sangre. Un hombre de setenta y cuatro años que tomaba Saccharomyces boulardii desde hacía siete terminó en cuidados intensivos por una infección de la vía biliar. En su sangre creció **la misma especie de levadura** [8].',
        'Son casos raros. Nadie sabe bien cuántos hay, porque pocas veces se pregunta por el probiótico. Pero mira a quiénes les ocurren: personas mayores, en diálisis, con catéter, muy enfermas. Las mismas a las que más antibióticos les formulan. **Una regla que ofrece probiótico con cada antibiótico se lo ofrece, justamente, a ellas.**',
        'La revisión más reciente también lo advierte: sus resultados no valen para personas con las defensas comprometidas [5]. Sacas el frasco de la bolsa de don Evaristo y le explicas por qué. Él se ríe: «Y yo que pensaba que era yogur en pastillas».',
      ],
    },
    {
      titulo: 'Una historia sin final: los prematuros',
      parrafos: [
        'Para tu hoja no la necesitas, pero esta historia enseña más que las otras.',
        'Los bebés muy prematuros pueden sufrir una enfermedad terrible, la enterocolitis necrosante: una parte del intestino se muere. Los ensayos mostraron que ciertos probióticos la reducían. Fue de los pocos usos donde la guía estadounidense vio pruebas de mejor calidad [1].',
        'En 2023 la agencia de medicamentos de Estados Unidos hizo una advertencia. Señaló riesgos de infección, falta de control de calidad y que ninguno de esos productos estaba aprobado como medicamento [10]. Los hospitales los suspendieron casi de un día para otro. En los que más los usaban, la enterocolitis pasó de menos de tres a más de cuatro de cada cien bebés. En los que casi no los usaban, siguió igual [11].',
        'Eso no demuestra que la advertencia fuera un error. Es un estudio de observación, y los dos riesgos son reales. Demuestra que **suspender también es una decisión con consecuencias**. Y que «natural» no significa nada cuando de verdad importa: lo que importa es la cepa, la calidad del frasco y quién lo recibe.',
      ],
    },
    {
      titulo: 'Viernes: una sola hoja',
      parrafos: [
        'Entras a la oficina de Marcela con la hoja. Tiene cuatro renglones. Ella la lee en voz alta.',
        '«Uno. Se le ofrece a niños sanos que toman antibiótico, con una cepa escrita en la caja, explicando que ayuda a uno de cada nueve. Dos. A personas adultas se les cuenta que la ventaja es pequeña y ellas deciden. Tres. **No se ofrece a nadie con defensas bajas, catéter, diálisis u hospitalización reciente.** Cuatro. No se vende para la diarrea en lugar del suero».',
        'Marcela suspira. «Esto vende menos». Sí, le dices. Y vende sin que un día nos llamen de un hospital. Ella se queda mirando el tercer renglón. Su papá, te cuenta entonces, está en quimioterapia, y ella misma le había llevado un frasco la semana pasada.',
        'El lunes siguiente la hoja estaba pegada en las seis cajas registradoras. Debajo, con otra letra, alguien había escrito: «Preguntar siempre por el catéter». Era la letra de Camilo. Los datos de esa hoja van a cambiar, porque la investigación sigue [5]. La pregunta de Camilo, no.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'La misma promesa, dos tamaños de ayuda',
      alt: 'Gráfico de barras: diarrea por antibióticos en niños, 19 % sin probiótico y 8 % con él; diarrea por C. difficile, 3,2 % sin probiótico y 1,6 % con él.',
      eje: 'Personas que tuvieron el problema, %',
      barras: [
        { etiqueta: 'Niños, diarrea: sin probiótico', valor: 19, rotulo: '19 %', tono: 'alto' },
        { etiqueta: 'Niños, diarrea: con probiótico', valor: 8, rotulo: '8 %', tono: 'bien' },
        { etiqueta: 'C. difficile: sin probiótico', valor: 3.2, rotulo: '3,2 %', tono: 'alerta' },
        { etiqueta: 'C. difficile: con probiótico', valor: 1.6, rotulo: '1,6 %', tono: 'bien' },
      ],
      nota: 'En los dos casos el riesgo baja a la mitad. Lo que cambia es a cuántas personas les sirve: 1 de cada 9 en el primero y 1 de cada 65 en el segundo.',
      fuente: 'Guo et al., 2019; Esmaeili et al., 2025.',
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'Para qué piden un probiótico y qué se sabe',
      alt: 'Tabla con cinco situaciones, lo que dicen los estudios y una respuesta posible en el mostrador.',
      columnas: ['Situación', 'Qué se sabe', 'Respuesta posible'],
      filas: [
        ['Niño sano con antibiótico', 'Reduce la diarrea', 'Es razonable, con cepa conocida'],
        ['Persona adulta sana con antibiótico', 'Ventaja pequeña', 'Se cuenta y ella decide'],
        ['Niño con diarrea aguda', 'Las guías no coinciden', 'Primero el suero oral'],
        ['Intestino irritable', 'Faltan datos', 'No prometer nada'],
        ['Bebé prematuro', 'Reduce una enfermedad grave; hay advertencia', 'Solo en el hospital'],
      ],
      fuente: 'Guía AGA, 2020; ESPGHAN, 2023; revisiones Cochrane.',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: '¿Le ofrezco el probiótico?',
      alt: 'Flujo de tres preguntas: riesgo de infección, motivo del uso y cepa en la etiqueta.',
      preguntas: [
        { pregunta: '¿Tiene catéter, diálisis, quimioterapia, trasplante u otra causa de defensas bajas?', respuestas: [
          { cuando: 'Sí', hacer: 'No se ofrece.', tono: 'alto' },
          { cuando: 'No', hacer: 'Seguir.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Es para acompañar un antibiótico?', respuestas: [
          { cuando: 'No', hacer: 'Explicar que las pruebas no alcanzan para recomendarlo.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Seguir.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿La caja dice la cepa y la cantidad?', respuestas: [
          { cuando: 'No', hacer: 'Buscar otro producto o no llevarlo.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Contar cuánto ayuda y dejar que la persona decida.', tono: 'bien' },
        ] },
      ],
      fuente: 'Elaborado con las guías AGA, 2020, y ESPGHAN, 2023.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'dato', dato: '50 horas', titulo: 'Con probiótico y sin él',
      texto: 'Eso duró la diarrea en los dos grupos del ensayo con 971 niños. La cepa era de las más famosas del mundo.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un vendedor dice: «Este lactobacilo sirve; hay un estudio con Lactobacillus rhamnosus GG». La caja solo dice «lactobacilos». ¿Qué concluyes?',
      opciones: [
        { texto: 'Que sirve, porque los dos son del mismo grupo', correcta: false, retro: 'El grupo tiene muchísimos integrantes. El estudio habla de uno con nombre y apellido.' },
        { texto: 'Que ese estudio no se puede aplicar a esa caja', correcta: true, retro: 'Exacto. Sin cepa no hay cómo saber si es lo que se estudió.' },
        { texto: 'Que es mejor, porque trae varios a la vez', correcta: false, retro: 'Más bacterias no es más efecto. Cada mezcla tendría que probarse.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una mujer recibe quimioterapia y le formularon un antibiótico. Pide un probiótico «para cuidarse la flora». ¿Qué haces?',
      opciones: [
        { texto: 'No se lo ofreces y le explicas que son microorganismos vivos', correcta: true, retro: 'Correcto. Con las defensas bajas, lo que se busca cuidar puede volverse una infección.' },
        { texto: 'Le das uno con levadura, que no es una bacteria', correcta: false, retro: 'Una levadura también puede pasar a la sangre, y está descrito.' },
        { texto: 'Le das media dosis para que el cuerpo se acostumbre', correcta: false, retro: 'No hay una dosis segura conocida para alguien con las defensas bajas.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 2, titulo: 'Repasa la bacteria que aparece después del antibiótico',
      texto: 'Un caso de diarrea para decidir qué preguntar y cuándo remitir.',
      boton: 'Ver el caso de diarrea', ruta: '/casos-clinicos/diarrea-aguda',
    },
    {
      titulo: 'Mide tu criterio en el mostrador',
      texto: 'Preguntas sobre recomendar, explicar y decir que no, que también es atención farmacéutica.',
      boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica',
    },
  ],
  ejemploResuelto: {
    titulo: 'Del porcentaje a la persona',
    enunciado: 'Camilo quiere explicarle a una mamá cuánto ayuda el probiótico con el antibiótico de su hija de cinco años, que es sana. Tiene dos números: 19 % de diarrea sin él y 8 % con él. Supón que la caja cuesta 40.000 pesos; es un precio inventado para la cuenta.',
    pasos: [
      { titulo: 'Resta', accion: '19 − 8 = 11 puntos.', porque: 'La diferencia dice cuántos niños de cada cien se libran de la diarrea.' },
      { titulo: 'Convierte', accion: '100 ÷ 11 = 9 niños por cada uno que se beneficia.', porque: 'Es el número necesario a tratar. Se entiende mejor que un porcentaje.' },
      { titulo: 'Mira a los otros ocho', accion: 'De los 9, unos 7 no iban a tener diarrea y 1 la tendrá de todos modos.', porque: '19 % de 9 son casi 2 niños que se enfermarían. El probiótico salva a uno.' },
      { titulo: 'Ponle precio', accion: '9 × 40.000 = 360.000 pesos para evitar una diarrea.', porque: 'La familia paga una caja; el sistema, o la cadena de droguerías, debería conocer la cuenta completa.' },
      { titulo: 'Dilo en una frase', accion: '«De cada nueve niños que lo toman, a uno le evita la diarrea. ¿Quiere llevarlo?».', porque: 'Con eso la mamá decide. No necesita más, y merece por lo menos eso.' },
    ],
    conclusion: 'El mismo dato se puede decir como «reduce la diarrea a menos de la mitad» o como «le sirve a uno de cada nueve». Las dos frases son ciertas. Solo una ayuda a decidir.',
  },
  practica: {
    titulo: 'Haz la cuenta de la otra complicación', objetivo: 2,
    enunciado: 'En la reunión, Marcela proyecta una diapositiva del laboratorio: «Reduce 50 % la diarrea por C. difficile en personas que toman antibiótico». Los datos de la revisión son 3,2 % sin probiótico y 1,6 % con él.',
    preguntas: [
      '¿La diapositiva miente?',
      '¿Cuántas personas deben tomarlo para evitar un caso?',
      '¿Cómo escribirías la frase de la diapositiva para que ayude a decidir?',
    ],
    pistas: [
      'Divide 1,6 entre 3,2.',
      'Resta los dos porcentajes y divide 100 entre el resultado.',
      'Incluye las dos cifras y la certeza de la prueba.',
    ],
    solucion: [
      'No miente: 1,6 es la mitad de 3,2. Pero esconde que el riesgo ya era bajo.',
      '3,2 − 1,6 = 1,6. Luego 100 ÷ 1,6 = 62. La revisión, con decimales más finos, informa 65.',
      'Por ejemplo: «De cada 100 personas con antibiótico, 3 tienen esta diarrea; con probiótico, menos de 2. La certeza es baja».',
      'Y falta un renglón: ese resultado no se aplica a personas con las defensas bajas.',
    ],
  },
  caso: {
    titulo: 'El frasco en la mesa de noche', objetivo: [3, 4],
    contexto: 'Visitas en su casa a Gladys, de 58 años, que recibe nutrición por un catéter central después de una cirugía del intestino. Su hermana le trajo un probiótico de Saccharomyces boulardii «para que le reciba mejor la comida» y se lo da abriendo la cápsula junto a la cama, donde también le limpian el catéter. Gladys se siente bien y no tiene fiebre.',
    pregunta: '¿Qué recomiendas?',
    opciones: [
      { texto: 'Que siga, porque se siente bien y no ha tenido fiebre', correcta: false, retro: 'El riesgo no avisa. La levadura puede entrar por el catéter o por el intestino, y el primer síntoma puede ser una infección grave.' },
      { texto: 'Que lo tome entero, sin abrir la cápsula cerca del catéter', correcta: false, retro: 'Abrir la cápsula ahí empeora las cosas, es verdad. Pero tomarla entera tampoco es seguro para ella.' },
      { texto: 'Que lo suspenda, y avisar a su equipo que lo estuvo tomando', correcta: true, retro: 'Correcto. Catéter central e intestino operado son dos razones para no usarlo. Y si aparece fiebre, ese dato orienta el cultivo y el tratamiento.' },
      { texto: 'Que lo cambie por un lactobacilo, que es una bacteria', correcta: false, retro: 'También se han descrito infecciones por lactobacilos en personas frágiles. El problema es que está vivo.' },
    ],
  },
  errores: [
    { error: 'Ofrecer un probiótico con todos los antibióticos, por regla.', correccion: 'Las personas más frágiles son las que más antibióticos reciben. Se pregunta por catéter, diálisis y defensas antes de ofrecer.' },
    { error: 'Decir «reduce a la mitad» sin decir la mitad de cuánto.', correccion: 'De 3,2 a 1,6 de cada cien es la mitad, y le sirve a una persona de cada 65.' },
    { error: 'Usar el estudio de una cepa para vender otra.', correccion: 'El efecto es de la cepa. Si la caja no la dice, no hay estudio que la respalde.' },
    { error: 'Recomendarlo en vez del suero oral en un niño con diarrea.', correccion: 'El suero evita la deshidratación. El probiótico, en el mejor ensayo, no acortó la diarrea.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué no basta con que la caja diga «lactobacilos»?', respuesta: 'Porque el efecto depende de la cepa. Sin ella no se puede saber si es el microorganismo que se estudió.' },
    { objetivo: 2, pregunta: 'En niños con antibiótico la diarrea baja de 19 a 8 de cada cien. ¿A cuántos hay que tratar?', respuesta: 'A nueve, porque la diferencia es de once puntos y cien dividido once da nueve.' },
    { objetivo: 3, pregunta: '¿Qué le dices a quien quiere un probiótico para la diarrea aguda de su hijo?', respuesta: 'Que las guías no coinciden y que en un ensayo grande no la acortó. Lo que lo protege es el suero oral.' },
    { objetivo: 3, pregunta: '¿Qué enseña la historia de los bebés prematuros?', respuesta: 'Que usar y suspender tienen riesgos. Los probióticos reducían una enfermedad grave, había dudas de seguridad y calidad, y al suspenderlos la enfermedad aumentó en los centros que más los usaban.' },
    { objetivo: 4, pregunta: '¿A quién no se le ofrece un probiótico?', respuesta: 'A quien tiene las defensas bajas, un catéter central, diálisis por catéter o una enfermedad grave, porque el microorganismo puede pasar a la sangre.' },
  ],
  resumen: [
    'El efecto de un probiótico es de la cepa, no del grupo. Sin cepa en la etiqueta, no hay respaldo.',
    'En niños con antibiótico evita una diarrea por cada nueve que lo toman; la de C. difficile, una por cada 65 personas.',
    'En la diarrea aguda de los niños las guías no coinciden; el suero oral va primero.',
    'Para el intestino irritable y el uso diario faltan pruebas.',
    'No se ofrece a personas con defensas bajas, catéter o enfermedad grave: está vivo y puede llegar a la sangre.',
  ],
  referencias: [PREIDIS, SZAJEWSKA, GRUDZIEN, GUO, ESMAEILI, SCHNADOWER, COLLINSON, FADHEL, SHERID, VISWANATHAN, TOLIA],
  keywords: ['probióticos', 'diarrea por antibióticos', 'Clostridioides difficile', 'Lactobacillus rhamnosus GG', 'Saccharomyces boulardii', 'número necesario a tratar', 'microbiota', 'enterocolitis necrosante'],
};
