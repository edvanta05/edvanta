/**
 * Leonilde, don Belarmino y las demás personas de los ejercicios son ficticios.
 *
 * Fuentes abiertas el 22-dic-2026, en PubMed y PubMed Central:
 *   texto completo: estudio colombiano de humo de leña (Torres-Duque 2024) y cortes
 *     de gravedad GOLD frente a STAR (Nishimura 2024).
 *   leídos en sus partes clave (definición, diagnóstico y evaluación): GOLD 2026
 *     (Cazzola, revisión en Drugs), resumen ejecutivo de GOLD 2023 (Agustí) y
 *     estándar de espirometría (Graham 2019).
 * Solo resumen: PREPOCOL (Caballero 2008), guía canadiense de alfa-1 (Hernandez 2025),
 * Lung Health Study (Anthonisen 2005).
 *
 * El informe original de GOLD 2026 no se pudo abrir. Lo de 2026 sale de la revisión de
 * Cazzola; la definición y los factores de riesgo, del resumen oficial de 2023.
 *
 * Donde las fuentes no coinciden:
 *   - Grupo E: GOLD 2023 pedía dos moderadas o una grave; 2026, una moderada o grave.
 *   - Suspender inhaladores antes de soplar: el estándar ATS/ERS lo pide para la prueba
 *     diagnóstica; GOLD 2026 no lo aconseja en personas ya tratadas y estables. No se
 *     contradicen: son momentos distintos. La clase lo explica así.
 *   - Relación fija 0,70 frente a límite inferior de lo normal: GOLD prefiere la fija.
 *
 * Cálculos propios: 1,12 ÷ 1,78 = 0,63. 1,10 ÷ 1,76 = 0,625. 1,12 ÷ 1,65 = 68 %.
 * 35 de 1.140 personas sin exposición con EPOC = 3,1 % (Torres-Duque no lo calcula).
 * 1,30 ÷ 2,60 = 0,50; 1,30 ÷ 2,90 = 45 %.
 */
import { GOLD23, GOLD26, LENA, PREPOCOL, HERNANDEZ, ESPIROMETRIA, NISHIMURA, ANTHONISEN } from './fuentes.mjs';

export default {
  titulo: 'EPOC: definición, factores de riesgo y diagnóstico espirométrico según GOLD 2026',
  estiloCitas: 'vancouver',
  duracion: 28,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. Hoy vas a entender un informe de espirometría sin haber visto nunca uno. Para lograrlo no empezaremos por el pulmón, sino por la puerta de un coliseo lleno. Si alguna vez saliste apretado de un concierto, ya tienes la mitad de la clase.' },
  objetivo: 'El objetivo de esta clase es que reconozcas a quién hay que pedirle una espirometría, leas el número que define la EPOC y sepas qué dice y qué no dice ese número.',
  gancho: {
    titulo: '«Pero si yo nunca fumé»',
    texto: 'Leonilde tiene sesenta y siete años y las mejores empanadas de añejo de Pasto. Cocinó con leña cuarenta años, en un cuarto donde el humo salía por donde podía. Ahora para dos veces entre la plaza y su casa, y culpa a la edad. En la farmacia pide un jarabe para «una tos de años». Le preguntas si alguien le ha revisado los pulmones. Se ríe. «¿A mí para qué, si yo nunca he fumado?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/taller-educativo-con-pacientes.webp', ancho: 1440, alto: 811,
      alt: 'Una farmacéutica explica el uso de un pastillero a un grupo de adultos mayores sentados en semicírculo.',
      pie: 'Una charla sobre medicamentos también sirve para encontrar a quien nunca ha soplado en un espirómetro. Basta preguntar quién se ahoga al subir una cuadra.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/pulmones-muy-inflados-en-radiografia.webp', ancho: 551, alto: 522,
      alt: 'Radiografía de tórax con los pulmones muy grandes y oscuros y los músculos de la base aplanados.',
      pie: 'Radiografía de un hombre de sesenta y ocho años con una obstrucción muy grave. Los pulmones se ven enormes y oscuros porque el aire entró y no logró salir. El diafragma, que debería verse como una cúpula, quedó casi plano. También hay una neumonía en la base derecha. La radiografía sugiere y ayuda a descartar otras cosas, pero no confirma la EPOC.',
      credito: { fuente: 'Ragnoli B, Pochetti P, Veselagu X, et al. Diagnostics (Basel). 2026;16(9):1329, figura 1', url: 'https://doi.org/10.3390/diagnostics16091329', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/bronquio-ennegrecido-por-humo-de-lena.webp', ancho: 600, alto: 485,
      alt: 'Interior de un bronquio visto con una cámara: la pared tiene manchas negras de carbón.',
      pie: 'El bronquio de una agricultora de sesenta y siete años que nunca fumó. Las manchas negras son hollín de años de cocinar y calentarse con fuego dentro de la casa. Su espirometría salió dentro de lo normal, así que esta foto no muestra una EPOC. Muestra hasta dónde llega el humo.',
      credito: { fuente: 'Gonlugur U, Gonlugur T, Ozer S. Acta Med Litu. 2020;27(2):100–3, figura 3', url: 'https://doi.org/10.15388/Amed.2020.27.2.8', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Un coliseo lleno se vacía por una puerta ancha. ¿Qué cambia si le cierras media puerta?',
      respuesta: 'Sale la misma gente, pero mucho más despacio. En el primer minuto salen pocos. Eso es una obstrucción, y así de simple es lo que mide el examen.',
    },
    {
      pregunta: '¿Qué le preguntas a una persona que tose hace años, además de si fuma?',
      respuesta: 'Con qué cocinó, en qué trabajó, si tuvo tuberculosis y cómo respiraba de niña. En Colombia esas respuestas encuentran a mucha gente que el cigarrillo no explica.',
    },
  ],
  objetivos: [
    'Definir la EPOC y explicar por qué el aire sale despacio y queda atrapado.',
    'Identificar los factores de riesgo distintos al cigarrillo que pesan en Colombia.',
    'Interpretar la relación VEF1/CVF y decidir cuándo repetir la prueba.',
    'Diferenciar la gravedad de la obstrucción de los grupos A, B y E.',
  ],
  conceptos: [
    { icono: 'Wind', termino: 'EPOC', definicion: 'Condición pulmonar diversa con síntomas crónicos, ahogo, tos, flema o crisis, por daño de bronquios o alvéolos que deja una obstrucción persistente y a menudo progresiva [1].' },
    { icono: 'Gauge', termino: 'Relación VEF1/CVF', definicion: 'Del aire total que la persona logra botar, la parte que sale en el primer segundo. Por debajo de 0,70 después del broncodilatador hay obstrucción [2].' },
    { icono: 'Flame', termino: 'Biomasa', definicion: 'Leña, estiércol, residuos de cosecha y carbón que se queman para cocinar o calentarse, casi siempre en fogones que ventilan mal [1].' },
    { icono: 'Activity', termino: 'Exacerbación', definicion: 'Crisis que obliga a tratar más. Moderada, si necesita corticoide o antibiótico. Grave, si lleva a urgencias o a hospitalización [2].' },
    { icono: 'ClipboardCheck', termino: 'CAAT y mMRC', definicion: 'Dos cuestionarios de síntomas. El primero suma puntos por tos, flema, ahogo y sueño. El segundo gradúa solo el ahogo [2].' },
  ],
  mapa: {
    centro: 'EPOC',
    ramas: [
      { titulo: 'Sospechar', icono: 'Search', nodos: ['Ahogo, tos o flema de años', 'Tabaco', 'Leña', 'Tuberculosis, trabajo, infancia'] },
      { titulo: 'Confirmar', icono: 'Gauge', nodos: ['Relación menor de 0,70', 'Después del broncodilatador', 'Repetir entre 0,60 y 0,80'] },
      { titulo: 'Medir', icono: 'BarChart3', nodos: ['Obstrucción: GOLD 1 a 4', 'Síntomas: CAAT y mMRC', 'Crisis del último año'] },
      { titulo: 'Agrupar', icono: 'Layers', nodos: ['A: pocos síntomas', 'B: muchos síntomas', 'E: una crisis o más'] },
      { titulo: 'Cortar el daño', icono: 'Leaf', nodos: ['Dejar de fumar', 'Sacar el humo de la cocina'] },
    ],
  },
  secciones: [
    {
      titulo: 'La puerta del coliseo',
      parrafos: [
        'Imagina el coliseo de tu ciudad con mil personas adentro. Se acaba el concierto y todos salen a la vez. Con la puerta abierta de par en par, en el primer minuto salió la mayoría. Ahora cierra media puerta. Al final salen los mismos, pero en ese primer minuto salieron muchos menos.',
        'La espirometría mide eso. La persona toma todo el aire que puede y lo bota con fuerza, hasta vaciarse. El aparato anota cuánto salió en total: esa es la capacidad vital forzada, o CVF. Y anota cuánto salió en el primer segundo: ese es el VEF1. Al dividir el segundo número por el primero, sabes qué parte logró salir rápido.',
        'Si sale menos de siete décimas partes en ese primer segundo, la puerta está estrecha. **Ese es el número de la EPOC: una relación por debajo de 0,70 después del broncodilatador** [2]. Después, para darle al bronquio la oportunidad de abrirse. Lo que no se abre con el medicamento es lo que persiste.',
        'Pero el número no viaja solo. Hacen falta también síntomas y una exposición que los explique [2]. Un papel con 0,68 no es un diagnóstico. Es una pregunta para la persona que lo trae.',
      ],
    },
    {
      titulo: 'Un aire que entra y no sale',
      parrafos: [
        '¿Qué estrechó la puerta? Dos daños que suelen ir juntos. Uno está en los bronquios pequeños: paredes engrosadas, inflamadas, con moco. El otro está en los alvéolos, los saquitos del fondo. El enfisema destruye sus paredes [1].',
        'Ese segundo daño tiene una consecuencia menos obvia. Las paredes de los alvéolos funcionan como tensores: jalan los bronquios pequeños y los mantienen abiertos. Si desaparecen, el bronquio se cierra al botar el aire. La persona no alcanza a vaciarse y ya necesita volver a respirar.',
        'Haz la prueba. Toma aire, bota solo la mitad y vuelve a tomar. Hazlo tres veces seguidas. Esa sensación de estar lleno y ahogado a la vez es la que tiene Leonilde al subir una cuadra. Por eso el broncodilatador le ayuda a caminar aunque su VEF1 casi no cambie: le permite vaciarse un poco más.',
        'Nadie amanece así. En cerca de la mitad de las personas, la función pulmonar cae más rápido de lo normal. La otra mitad **nunca llegó a tener un pulmón de tamaño completo**, y con la caída normal de los años le alcanzó [1]. Un bebé que nació antes de tiempo, una niñez con infecciones o mala nutrición, dejan huella a los sesenta.',
      ],
    },
    {
      titulo: 'El humo no pregunta si fumas',
      parrafos: [
        'El cigarrillo sigue siendo el primer culpable, y aun así menos de la mitad de quienes fuman mucho desarrollan la enfermedad [1]. Algo más cuenta: los genes, la infancia, el trabajo, el aire. En países de ingresos bajos y medios, los que nunca fumaron pueden ser hasta seis o siete de cada diez casos.',
        'En Colombia hay datos propios. Un equipo comparó a personas de cinco ciudades según el humo que habían respirado. De cada cien que solo habían cocinado con leña, casi siete tenían EPOC. De cada cien que solo fumaron, casi ocho. **Con las dos exposiciones, dieciséis** [3]. Y con leña por treinta años o más, veintitrés.',
        'La mayoría de los casos por leña eran mujeres, y con una obstrucción más leve que la del tabaco. Es un estudio de un solo momento: muestra que van juntas, no la historia de cada una. Pero alcanza para cambiar la pregunta del mostrador. No es «¿usted fuma?». Es **«¿con qué cocinaba?»**.',
        'Pregunta también por la tuberculosis. En otro análisis de las mismas ciudades se asoció a la EPOC, igual que ser hombre, pasar de los sesenta y haber estudiado muy poco [4]. Y queda una causa heredada, la falta de alfa-1 antitripsina, una proteína que protege al pulmón. Es poco frecuente. Una guía canadiense sugiere buscarla en toda persona con EPOC al momento del diagnóstico [5]. Se busca con un examen de sangre.',
      ],
    },
    {
      titulo: 'La letra pequeña del examen',
      parrafos: [
        'GOLD simplificó el primer paso. Ahora se puede empezar soplando sin broncodilatador. Si la relación sale normal, por lo general se descarta la EPOC. Si sale baja, se repite después del medicamento para confirmar. Y si con él se normaliza, la persona queda en riesgo y se le hace seguimiento [2].',
        'Hay una zona gris. **Si la relación quedó entre 0,60 y 0,80, hay que repetir la prueba otro día**. Alrededor del corte, la misma persona puede caer hoy de un lado y mañana del otro. Por debajo de 0,60 es muy difícil que vuelva a subir de 0,70 [1].',
        'También sabemos dónde se equivoca el corte. Con los años la relación baja sola, así que en una persona muy mayor puede dar EPOC donde no hay. En alguien joven puede pasar lo contrario. GOLD lo mantiene porque es sencillo y porque nadie se diagnostica solo con el número [1].',
        '¿Y los inhaladores antes de soplar? Depende de para qué es la prueba. Si es para diagnosticar, el estándar pide esperar: de cuatro a seis horas para el salbutamol, dos días para algunos de acción larga [6]. Si la persona ya está en tratamiento y estable, GOLD no aconseja quitárselos solo para medir [2]. Es una orden médica. Tu parte es que ella sepa cuál de las dos situaciones es la suya.',
        'Por último, un mito. Que el VEF1 suba con el broncodilatador no significa que sea asma. Entre la gente con EPOC, alrededor de una de cada cinco tiene esa mejoría [2].',
      ],
    },
    {
      titulo: 'Dos escalas que se confunden',
      parrafos: [
        'Confirmada la EPOC, vienen dos preguntas distintas. La primera: ¿qué tan estrecha está la puerta? Se responde con el VEF1, comparado con el esperado para alguien de su edad, sexo y talla. Va de GOLD 1, la más leve, a GOLD 4, cuando queda menos del treinta por ciento [7].',
        'La segunda: ¿cómo vive esa persona y cuántas crisis tuvo? Ahí entran las letras. A, si tiene pocos síntomas. B, si tiene muchos. **E, si tuvo una crisis moderada o grave en el último año**, sin importar lo demás [2]. Ese corte es nuevo. Hasta hace poco se pedían dos moderadas.',
        'No van juntas. Hay quien tiene la puerta casi cerrada y vive tranquilo, y quien la tiene a medias y pasó dos veces por urgencias. El tratamiento inicial lo guían las letras. Lo verás completo cuando lleguemos al tratamiento de la EPOC. Por ahora basta con que no leas «GOLD 2» como si fuera el grupo B.',
      ],
    },
    {
      titulo: 'Leonilde sopla dos veces',
      parrafos: [
        'La remitiste con una frase: «ahogo que progresa, tos con flema de años, cuarenta años de humo de leña, sin espirometría». Con el broncodilatador puesto botó 1,78 litros en total, y 1,12 en el primer segundo. Divide. Da 0,63. Es menos de 0,70, pero cae en la zona gris. La médica no se apresuró y la citó un mes después. Volvió a dar 0,63.',
        'Ahora sí: síntomas, exposición y una obstrucción que se repite. Leonilde tiene EPOC, sin haber fumado nunca. Su VEF1 es el sesenta y ocho por ciento de lo esperado, o sea GOLD 2. Tiene muchos síntomas y ninguna crisis en el año. Es del grupo B, y salió con dos broncodilatadores de acción larga en un solo aparato [2].',
        'En la farmacia queda lo que el aparato no resuelve. Cómo lo carga, cómo lo aspira, qué hacer si amanece peor. Y el fogón, que sigue encendido todos los días. «¿Y mis empanadas?», pregunta. No le pides que cierre el negocio. Buscan la manera de cocinar afuera, con salida para el humo, mientras el nieto averigua lo del gas.',
        'A quien fuma le dirías lo equivalente, y con más pruebas. En un ensayo con personas que ya tenían la obstrucción, aunque todavía sin síntomas, un programa para dejar el cigarrillo **redujo las muertes a lo largo de catorce años** [8]. Con la leña no tenemos un ensayo así. Pero nadie recupera una puerta mientras la siguen cerrando.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'EPOC según el humo que respiró cada persona, cinco ciudades de Colombia',
      alt: 'Gráfico de barras: EPOC en 3,1 por ciento sin exposición, 6,7 con leña, 7,8 con tabaco, 16 con las dos y 23,2 con leña por treinta años o más.',
      eje: 'Porcentaje con EPOC por espirometría',
      barras: [
        { etiqueta: 'Sin leña ni tabaco', valor: 3.1, rotulo: '3,1 %', tono: 'bien' },
        { etiqueta: 'Solo leña', valor: 6.7, rotulo: '6,7 %', tono: 'alerta' },
        { etiqueta: 'Solo tabaco', valor: 7.8, rotulo: '7,8 %', tono: 'alerta' },
        { etiqueta: 'Leña y tabaco', valor: 16, rotulo: '16,0 %', tono: 'alto' },
        { etiqueta: 'Leña, 30 años o más', valor: 23.2, rotulo: '23,2 %', tono: 'alto' },
      ],
      nota: 'Adultos de 40 años o más. Estudio transversal: muestra asociación. La primera barra se calculó con los datos del artículo, 35 de 1.140 personas.',
      fuente: 'Torres-Duque et al., 2024 [3].',
    },
    {
      tipo: 'flujo', despuesDe: 4, titulo: 'De la sospecha a la confirmación',
      alt: 'Flujo: con síntomas y exposición se sopla sin broncodilatador; si la relación es menor de 0,70 se repite con broncodilatador, y si queda entre 0,60 y 0,80 se confirma otro día.',
      preguntas: [
        { pregunta: '¿Tiene ahogo, tos o flema crónica, o respiró humo por años?', respuestas: [
          { cuando: 'No, ninguna', hacer: 'No se hace espirometría de rutina.', tono: 'normal' },
          { cuando: 'Sí', hacer: 'Espirometría sin broncodilatador.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿La relación VEF1/CVF es menor de 0,70?', respuestas: [
          { cuando: 'No', hacer: 'Por lo general no es EPOC. Si el riesgo es alto, seguimiento y otras causas.', tono: 'normal' },
          { cuando: 'Sí', hacer: 'Repetir después del broncodilatador.', sigue: true, tono: 'alerta' },
        ] },
        { pregunta: '¿Y después del broncodilatador?', respuestas: [
          { cuando: 'Menor de 0,60', hacer: 'EPOC, si los síntomas y la exposición calzan.', tono: 'alto' },
          { cuando: 'De 0,60 a 0,80', hacer: 'Repetir otro día antes de confirmar o descartar.', tono: 'alerta' },
          { cuando: 'Mayor de 0,80', hacer: 'No hay obstrucción fija. Persona en riesgo: seguimiento.', tono: 'bien' },
        ] },
      ],
      nota: 'La decisión es médica. Desde la farmacia se detecta, se remite y se explica para qué es cada soplido.',
      fuente: 'Elaborado con las referencias 1 y 2.',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Los números miden la puerta; las letras, la vida diaria',
      alt: 'Tabla con dos escalas: GOLD 1 a 4 según el VEF1 y los grupos A, B y E según síntomas y crisis.',
      columnas: ['Escala', 'Categoría', 'Qué significa'],
      filas: [
        ['Obstrucción', 'GOLD 1', 'VEF1 de 80 % del esperado o más'],
        ['Obstrucción', 'GOLD 2', 'Entre 50 % y menos de 80 %'],
        ['Obstrucción', 'GOLD 3', 'Entre 30 % y menos de 50 %'],
        ['Obstrucción', 'GOLD 4', 'Menos de 30 %'],
        ['Síntomas y crisis', 'A', 'Sin crisis; CAAT menor de 10 y mMRC de 0 a 1'],
        ['Síntomas y crisis', 'B', 'Sin crisis; CAAT de 10 o más, o mMRC de 2 o más'],
        ['Síntomas y crisis', 'E', 'Una crisis moderada o grave, o más, en 12 meses'],
      ],
      nota: 'Los números solo se usan cuando la relación ya es menor de 0,70. El CAAT es el cuestionario que antes se llamaba CAT.',
      fuente: 'Nishimura et al., 2024 [7]; Cazzola et al., 2026 [2].',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: 'Tres piezas o no hay EPOC',
      texto: 'Síntomas, exposición y una relación menor de 0,70 después del broncodilatador. Si falta una, todavía es una sospecha.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una persona con EPOC dice que con el inhalador «camina más», aunque su VEF1 casi no cambió. ¿Cómo se explica?',
      opciones: [
        { texto: 'Es sugestión, porque el número no mejoró', correcta: false, retro: 'El VEF1 no cuenta todo. Lo que siente la persona también es un resultado.' },
        { texto: 'Queda menos aire atrapado y puede vaciarse mejor', correcta: true, retro: 'Así es. Botar un poco más le deja espacio para la siguiente respiración, y eso se nota al caminar.' },
        { texto: 'El inhalador reparó una parte de los alvéolos', correcta: false, retro: 'Ningún broncodilatador reconstruye el alvéolo. Abre el bronquio que queda.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un hombre de 79 años, sin síntomas y que nunca respiró humo, trae una relación de 0,68 de un chequeo. ¿Qué concluyes?',
      opciones: [
        { texto: 'Tiene EPOC, porque está por debajo de 0,70', correcta: false, retro: 'Faltan dos piezas: los síntomas y la exposición. A esa edad la relación baja sola.' },
        { texto: 'El aparato falló, porque nunca respiró humo', correcta: false, retro: 'No hay razón para culpar al aparato. El número puede ser correcto y no significar enfermedad.' },
        { texto: 'Con ese dato solo no se puede decir que tenga EPOC', correcta: true, retro: 'Correcto. Ese hombre no debe salir con un inhalador. El médico decidirá si vale la pena repetir.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Interpreta un caso con espirometría',
      texto: 'Un paciente, sus síntomas y sus números. Decide qué tiene y qué sigue.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/epoc',
    },
    {
      titulo: 'Sube la dificultad',
      texto: 'Preguntas de asma y EPOC con espirometrías, grupos y decisiones.',
      boton: 'Hacer el examen', ruta: '/examenes/examen-avanzado-de-asma-y-epoc',
    },
  ],
  ejemploResuelto: {
    titulo: 'Un informe, cinco renglones',
    enunciado: 'Don Belarmino, 70 años, carpintero, fumó cuarenta años. Después del broncodilatador: VEF1 1,30 litros, CVF 2,60 litros, VEF1 esperado 2,90 litros. CAAT de 14. En agosto, en una consulta, le dieron prednisona y antibiótico por una crisis. No fue a urgencias ni lo hospitalizaron.',
    pasos: [
      { titulo: 'Divide VEF1 por CVF', accion: '1,30 ÷ 2,60 = 0,50.', porque: 'Es menor de 0,60. No está en la zona gris: es muy poco probable que otro día pase de 0,70 [1].' },
      { titulo: 'Junta las tres piezas', accion: 'Síntomas, cuarenta años de tabaco y obstrucción. EPOC confirmada.', porque: 'El número solo no bastaba [2].' },
      { titulo: 'Compara con lo esperado', accion: '1,30 ÷ 2,90 = 0,45. Es GOLD 3.', porque: 'Está entre 30 % y menos de 50 % [7]. Mide la obstrucción, no toda la enfermedad.' },
      { titulo: 'Clasifica la crisis', accion: 'Corticoide y antibiótico, sin urgencias ni hospital: moderada.', porque: 'Una sola moderada en el último año ya cuenta [2].' },
      { titulo: 'Asigna la letra', accion: 'Grupo E.', porque: 'La crisis pesa más que el puntaje. Con el corte anterior, de dos moderadas, habría quedado en B.' },
    ],
    conclusion: 'GOLD 3, grupo E. Dos datos distintos, y los dos van en la nota. El que cambia el tratamiento inicial es la letra.',
  },
  practica: {
    titulo: 'La maestra de la vereda', objetivo: [2, 3, 4],
    enunciado: 'Una maestra rural de 58 años tuvo tuberculosis a los treinta y creció en una casa con fogón. Tose con flema todas las mañanas. En su primera espirometría, después del broncodilatador, la relación fue 0,66. No ha tenido crisis. Camina más despacio que sus compañeras y tiene un CAAT de 12.',
    preguntas: [
      '¿Qué factores de riesgo tiene, si nunca fumó?',
      '¿Ya se puede confirmar la EPOC?',
      'Si se confirma, ¿en qué grupo quedaría?',
    ],
    pistas: [
      'Hay dos en la historia. Uno pasó hace casi treinta años.',
      'Mira en qué franja cayó la relación.',
      'No ha tenido crisis. Mira entonces los síntomas.',
    ],
    solucion: [
      'La tuberculosis y el humo de la cocina. Las dos se asociaron a EPOC en ciudades colombianas [3,4].',
      'Todavía no. 0,66 está entre 0,60 y 0,80, y se repite otro día [1].',
      'En el grupo B: sin crisis, con un CAAT de 10 o más [2].',
    ],
  },
  caso: {
    titulo: 'El jarabe de siempre', objetivo: [2, 3],
    contexto: 'Una lavandera de 63 años compra cada mes un jarabe para la tos. Hoy cuenta que se cansa al colgar la ropa. Cocinó con leña desde niña. No tiene fiebre, no ha perdido peso y habla sin parar.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'La remito para espirometría, con sus años de humo por escrito', correcta: true, retro: 'Eso es. Tiene síntomas de años y una exposición clara. Sin ese dato escrito, es fácil que la consulta termine en otro jarabe.' },
      { texto: 'Le recomiendo un inhalador de salbutamol y la espero en un mes', correcta: false, retro: 'Podría aliviarla y retrasar el diagnóstico otro año. Además, no se sabe qué tiene.' },
      { texto: 'Le cambio el jarabe por uno que ayude mejor con la flema', correcta: false, retro: 'Es lo que ha pasado cada mes. La tos no es el problema, es el aviso.' },
    ],
  },
  errores: [
    { error: 'Descartar la EPOC porque la persona nunca fumó.', correccion: 'La leña, la tuberculosis, el trabajo y una infancia difícil también cuentan. Se pregunta por todos.' },
    { error: 'Leer GOLD 2 como si fuera el grupo B.', correccion: 'El número mide la obstrucción. La letra mide síntomas y crisis. Pueden no coincidir.' },
    { error: 'Confirmar con una sola relación de 0,68.', correccion: 'Entre 0,60 y 0,80 se repite otro día [1].' },
    { error: 'Decir que es asma porque mejoró con el broncodilatador.', correccion: 'Cerca de una de cada cinco personas con EPOC también mejora [2]. Eso no las separa.' },
    { error: 'Diagnosticar EPOC con la radiografía.', correccion: 'La radiografía ayuda a descartar otras causas. La obstrucción se demuestra soplando [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué se atrapa el aire en el enfisema?', respuesta: 'Porque se destruyen las paredes de los alvéolos, que mantienen abiertos los bronquios pequeños. Al botar el aire, el bronquio se cierra antes de vaciarse.' },
    { objetivo: 2, pregunta: 'Nombra tres factores de riesgo de EPOC distintos al cigarrillo.', respuesta: 'Humo de leña, tuberculosis previa y exposiciones del trabajo. También la infancia difícil y la falta de alfa-1 antitripsina.' },
    { objetivo: 3, pregunta: '¿Cuál es el número de la EPOC y cuándo se mide?', respuesta: 'Una relación VEF1/CVF menor de 0,70, después del broncodilatador.' },
    { objetivo: 3, pregunta: '¿En qué franja hay que repetir la prueba otro día?', respuesta: 'Entre 0,60 y 0,80.' },
    { objetivo: 4, pregunta: '¿Qué lleva a una persona al grupo E en 2026?', respuesta: 'Una sola exacerbación moderada o grave, o más, en los últimos doce meses.' },
    { objetivo: 4, pregunta: 'VEF1 de 45 % del esperado. ¿Qué GOLD es?', respuesta: 'GOLD 3: entre 30 % y menos de 50 %.' },
  ],
  resumen: [
    'La EPOC necesita tres piezas: síntomas, una exposición y una relación menor de 0,70 después del broncodilatador.',
    'Entre 0,60 y 0,80 se repite otro día antes de confirmar.',
    'En Colombia, preguntar «¿con qué cocinaba?» encuentra casos que el cigarrillo no explica.',
    'Los números de GOLD miden la obstrucción; las letras A, B y E, los síntomas y las crisis.',
    'Desde 2026, una sola crisis moderada o grave en el año lleva al grupo E.',
  ],
  referencias: [GOLD23, GOLD26, LENA, PREPOCOL, HERNANDEZ, ESPIROMETRIA, NISHIMURA, ANTHONISEN],
  keywords: ['EPOC', 'GOLD 2026', 'espirometría', 'VEF1/CVF', 'humo de leña', 'biomasa', 'tuberculosis', 'alfa-1 antitripsina', 'grupos ABE', 'enfisema'],
};
