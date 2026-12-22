/**
 * Los casos de Aristóbulo y Nubiola son ficticios, construidos para estudiar.
 *
 * Fuentes abiertas el 22-dic-2026, desde PubMed y PubMed Central:
 *   texto completo: resumen oficial de GINA 2026 publicado en AJRCCM (Reddel
 *     2026), con su figura 7 (elección de biológico). La guía de asma grave de
 *     GINA no se abrió.
 * Solo resumen: Menzies-Gow 2021, Rabe 2018, Bel 2014, Jackson 2024 (los dos),
 *   Alhumaid 2026, Torres-Duque 2022, Aegerter 2026, Limb 2007, Cruz 2007 y
 *   Pera 2023.
 * De Bosma 2026, Sandhu 2026 y Lote 2022 se usan las figuras y sus leyendas.
 *
 * NO SE ABRIÓ y por eso no se afirma: ficha técnica de ningún biológico,
 * registro o indicación en INVIMA, cobertura en Colombia ni precio. La
 * frecuencia de aplicación solo se da cuando aparece en el ensayo citado.
 *
 * Diferencia entre fuentes: el metaanálisis en red de Alhumaid ordena los
 * biológicos, pero no hay ensayos cara a cara; sus autores no proponen una
 * jerarquía única y GINA elige por la persona. La clase no dice «el mejor».
 *
 * Cálculos propios: 2,10 − 0,93 = 1,17 crisis menos por persona y año;
 * 4 crisis al año a 1 en 12 meses = 75 % menos.
 */
import { GINA, NAVIGATOR, VENTURE, SIRIUS, DEPEMO, ALHUMAID, TORRES_DUQUE, AEGERTER, SHAMAL, LIMB, CRUZ, PERA } from './fuentes.mjs';

export default {
  titulo: 'Biológicos en asma grave: anti-IgE, anti-IL-5, anti-IL-4Rα y anti-TSLP',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Nombres largos, siglas con números y cajas que viajan en frío. Si al oír «biológicos» te dan ganas de saltarte el tema, te damos una bienvenida especial al Curso de Farmacoterapia del Asma y la EPOC, porque hoy se te va a quitar. Son cuatro llaves en una misma tubería. Cuando veas qué cierra cada una, los nombres se acomodan solos.' },
  objetivo: 'El objetivo de esta clase es que puedas ubicar qué bloquea cada familia de biológicos, qué datos de la persona orientan la elección, qué resultado es razonable esperar y qué tiene que vigilar la farmacia antes y después de cada aplicación.',
  gancho: {
    titulo: 'La llave que hay que cerrar',
    texto: 'Aristóbulo es el fontanero del acueducto de una vereda en Marinilla. Conoce cada metro de tubo. Tiene cincuenta y dos años, asma desde los cuarenta y pólipos en la nariz. Usa todo bien, está comprobado, y aun así tuvo cuatro crisis en un año. Lleva ocho meses con prednisona diaria. Trae una carpeta con dos nombres que le escribió la neumóloga y una duda de su oficio. «Si es para cerrar el paso, ¿por qué hay varias? ¿Cuál es la llave?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un farmacéutico de bata blanca muestra un frasco a cinco personas de su equipo, en la farmacia.',
      pie: 'Un biológico se elige en la consulta. Que llegue frío, a tiempo y a la persona correcta depende de todo un equipo.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/prueba-cutanea-de-alergia.webp', ancho: 750, alto: 700,
      alt: 'Dos antebrazos con hileras de rayas de tinta. En uno se ve una zona roja e hinchada junto a una de las marcas.',
      pie: 'Prueba cutánea de alergia. Junto a cada raya se puso una gota de algo distinto. La mayoría no dio nada; la zona roja e hinchada indica a qué reacciona esta persona. Para un biológico contra la inmunoglobulina E no basta con una cifra alta en sangre: hay que demostrar alergia a algo del ambiente.',
      credito: { fuente: 'Lote S, Gupta SB, Poulose D, et al. Cureus. 2022;14(2):e21818, figura 2', url: 'https://doi.org/10.7759/cureus.21818', licencia: 'CC BY 3.0', cambios: 'Recorte de los bordes; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/tapon-de-moco-antes-y-despues-de-anti-il5r.webp', ancho: 1400, alto: 938,
      alt: 'Bronquio en tomografía antes y después del tratamiento. Antes, un tapón pintado de rojo ocupa el bronquio; después, el bronquio amarillo queda abierto.',
      pie: 'Una mujer de veinte años, antes y después de un biológico contra el receptor de la interleucina 5. En rojo, el tapón de moco; en amarillo, el bronquio; en azul claro, el aire que entra. Es el caso de una sola persona, elegido porque salió muy bien. No es lo que le ocurre a todo el mundo.',
      credito: { fuente: 'Bosma CB, Aaron SD, Celli BR, et al. Am J Respir Crit Care Med. 2026;212(9):1947–61, figura 4', url: 'https://doi.org/10.1093/ajrccm/aamag309', licencia: 'CC BY 4.0', cambios: 'Recorte: solo el panel superior; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/tapones-de-moco-con-dupilumab-y-control.webp', ancho: 1400, alto: 429,
      alt: 'Cuatro pares de pulmones con puntos de colores: dos de una persona con dupilumab, antes y después, y dos de otra sin él. En la primera los puntos casi desaparecen; en la segunda siguen.',
      pie: 'Cada punto es un tapón de moco. Azul, el que se fue; rojo, el que sigue; amarillo, el nuevo. Con dupilumab, esta persona pasó de veintitrés tapones a tres. Otra, sin él, de veintinueve a veintitrés. Son dos ejemplos de un estudio de treinta y dos personas.',
      credito: { fuente: 'Sandhu E, Ragunayakam N, Mappanasingam AA, et al. Chest. 2026;170(3):675–88, figura 3', url: 'https://doi.org/10.1016/j.chest.2026.03.041', licencia: 'CC BY 4.0', cambios: 'Recorte de la parte superior; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'En un acueducto puedes cerrar una llave junto a la bocatoma o la llave de una sola casa. ¿Qué cambia?',
      respuesta: 'Cerrar cerca de la bocatoma afecta a varias casas. Cerrar la de una casa solo afecta esa, y sirve si el daño está ahí. Los biológicos del asma se entienden igual.',
    },
    {
      pregunta: 'Si un medicamento reduce las crisis a la mitad, ¿quien lo recibe puede dejar el inhalador?',
      respuesta: 'No. Le queda la otra mitad, y el inhalador sigue haciendo su parte. El biológico se suma.',
    },
  ],
  objetivos: [
    'Ubicar el blanco de las cuatro familias de biológicos para el asma.',
    'Relacionar los datos de la persona con la familia que se considera.',
    'Interpretar cuánto bajan las crisis y qué no se puede comparar.',
    'Describir el seguimiento: cuándo se evalúa y qué se reduce primero.',
    'Reconocer los riesgos que la farmacia vigila.',
  ],
  conceptos: [
    { icono: 'Fingerprint', termino: 'Biológico', definicion: 'Anticuerpo fabricado para unirse a un solo blanco. En el asma se suma al inhalador; no lo reemplaza [1].' },
    { icono: 'Filter', termino: 'Inflamación tipo 2', definicion: 'La que deja huellas medibles: eosinófilos en sangre, óxido nítrico alto o alergia. Es la que atacan estos medicamentos [1].' },
    { icono: 'Flag', termino: 'TSLP', definicion: 'Señal de alarma que suelta la superficie del bronquio. Está al comienzo de la cadena [2].' },
    { icono: 'Users', termino: 'Eosinófilo', definicion: 'Glóbulo blanco que participa en esta inflamación. La interleucina 5 lo mantiene vivo y activo.' },
    { icono: 'Repeat', termino: 'Biosimilar', definicion: 'Versión muy parecida de un biológico ya aprobado, hecha por otro fabricante. GINA 2026 incluye el primero de la familia anti-IgE [1].' },
  ],
  mapa: {
    centro: 'Cuatro llaves',
    ramas: [
      { titulo: 'Anti-TSLP', icono: 'Flag', nodos: ['Tezepelumab', 'Cerca de la bocatoma', 'Crisis repetidas'] },
      { titulo: 'Anti-IL-4Rα', icono: 'GitBranch', nodos: ['Dupilumab', 'Eosinófilos u óxido nítrico', 'Prednisona fija'] },
      { titulo: 'Anti-IL-5', icono: 'Target', nodos: ['Mepolizumab, reslizumab, depemokimab', 'Benralizumab, al receptor', 'Eosinófilos altos'] },
      { titulo: 'Anti-IgE', icono: 'Leaf', nodos: ['Omalizumab', 'Alergia demostrada', 'Peso e IgE en rango'] },
      { titulo: 'Seguimiento', icono: 'CalendarClock', nodos: ['3 a 4 meses', 'Primero baja la prednisona', 'El inhalador se queda'] },
      { titulo: 'Vigilancia', icono: 'ShieldCheck', nodos: ['Anafilaxia', 'Parásitos', 'Cadena de frío'] },
    ],
  },
  secciones: [
    {
      titulo: 'De la bocatoma a las casas',
      parrafos: [
        'Le pides a Aristóbulo que te dibuje su acueducto. Hace una raya gruesa que sale de la quebrada, luego dos ramales y al final las casas. Sobre ese mismo dibujo le explicas su asma.',
        'La quebrada es la superficie del bronquio. Cuando llega un virus, humo o polen, suelta una señal de alarma llamada **TSLP** [2]. Esa señal baja y se reparte. Por un ramal van las interleucinas cuatro y trece, que llevan moco e hinchazón. Por otro va la interleucina cinco, que alimenta a los eosinófilos. Y hay un ramal más, el de la alergia, donde trabaja la inmunoglobulina E.',
        'Cada familia de biológicos cierra una llave distinta. El **anti-TSLP** cierra cerca de la bocatoma. El **anti-IL-4Rα** cierra la entrada común de la cuatro y la trece [3]. Los **anti-IL-5** cortan el alimento del eosinófilo. Y el **anti-IgE** cierra el ramal de la alergia.',
        '«Entonces la del nacimiento es la buena», concluye él. Tiene lógica de fontanero, y no siempre se cumple. Cerrar más cerca del origen no garantiza que el daño de esa casa se arregle. Si el tubo roto está en un ramal, la llave de ese ramal puede bastar.',
      ],
    },
    {
      titulo: 'Leer las huellas',
      parrafos: [
        '¿Cómo se sabe por dónde corre el agua? Por las huellas. GINA pide tres cosas antes de hablar de biológicos: que el asma sea grave de verdad, que haya crisis o mal control con dosis alta bien usada, y que haya señales de esta inflamación [1].',
        'El **anti-IgE** se considera con alergia demostrada y con la inmunoglobulina E y el peso dentro del rango de dosificación. Va mejor cuando el asma empezó en la niñez y la alergia la dispara [1].',
        'Los **anti-IL-5** piden eosinófilos altos, por ejemplo de ciento cincuenta o trescientos en adelante. Ayudan más mientras más altos estén, con más crisis, con asma que empezó de adulto y con pólipos [1].',
        'El **anti-IL-4Rα** se considera con eosinófilos de ciento cincuenta o más, con óxido nítrico de veinticinco o más, o con prednisona fija. Hay un freno: si los eosinófilos pasan de mil quinientos, no se empieza sin estudiar por qué [1].',
        'El **anti-TSLP** pide crisis en el último año. Las huellas altas anuncian mejor respuesta, pero no son obligatorias [1].',
        'Fíjate en Aristóbulo: asma de adulto, pólipos, seiscientos veinte eosinófilos, prednisona diaria. Cabe en tres casillas. Eso no es un error de la tabla. Es lo normal.',
      ],
    },
    {
      titulo: 'Cuánto se puede esperar',
      parrafos: [
        'En el ensayo principal del anti-TSLP, las crisis bajaron de dos a menos de una por persona cada año. Y bajaron también en quienes tenían menos de trescientos eosinófilos, aunque no tanto [2].',
        'Con prednisona fija, el dato que importa es otro. ¿Se puede soltar? Con dupilumab, casi la mitad la dejó por completo, contra una cuarta parte con placebo [3]. Con mepolizumab, la dosis bajó a la mitad en la persona del medio, y con placebo no se movió [4].',
        'La novedad de esta edición es el **depemokimab**, de la familia anti-IL-5, que se aplica **dos veces al año**. Bajó las crisis a cerca de la mitad. La calidad de vida, en cambio, no mejoró más que con placebo [5]. Es cómodo, y conviene contar las dos cosas.',
        '¿Cuál es mejor? Una comparación reunió treinta y dos ensayos y más de diecisiete mil personas. Todos bajaron las crisis, y el anti-IgE pareció bajarlas menos [6]. Pero nadie los ha enfrentado cara a cara. Cada uno se probó en gente distinta, contra placebo. Comparar así es como comparar dos llaves instaladas en acueductos diferentes.',
        'En Colombia hay un estudio con omalizumab en ciento cuarenta y tres personas. Las crisis bajaron alrededor de un setenta por ciento al comparar con el año anterior [7]. No hubo grupo de comparación, así que una parte puede deberse al seguimiento más cercano. Sirve para saber que aquí se usa y que se puede medir.',
      ],
    },
    {
      titulo: 'Elegir con la persona delante',
      parrafos: [
        'Si varias llaves sirven, ¿qué desempata? GINA propone un orden. Primero, lo que exige quien paga. Después, las huellas que anuncian buena respuesta. Luego, las otras enfermedades que la misma llave puede aliviar, como los pólipos. Y al final, el costo, la frecuencia y lo que la persona prefiere [1].',
        'Ese final pesa más de lo que parece. A Aristóbulo no le asusta la aguja. Le asusta bajar al pueblo cada quince días y dejar la planta sola. Lo dice bajito, como si no fuera un dato clínico. Lo es.',
        'También hay lo que las imágenes han empezado a mostrar. Algunas personas tienen tapones de moco que los inhaladores no logran mover. Al revisar los estudios, los biológicos los reducen, y en todos quedaron algunos [8].',
        'La neumóloga y él eligen un anti-IL-5: eosinófilos muy altos, asma de adulto, pólipos y una aplicación menos frecuente. Con otra vida, la misma sangre podría haber llevado a otra llave.',
      ],
    },
    {
      titulo: 'Lo que vigila la farmacia',
      parrafos: [
        '**La reacción grave.** Es rara y hay que saber reconocerla. Con omalizumab se revisaron ciento veinticuatro casos de anafilaxia. Muchos empezaron pasadas dos horas, y algunos fueron avanzando despacio [9]. Por eso la persona se queda en observación el tiempo que diga el protocolo y se va sabiendo qué signos mirar: ronchas, hinchazón, mareo, falta de aire.',
        '**Los parásitos.** Esta inflamación es también una defensa contra las lombrices. En Brasil siguieron a ciento treinta y siete personas en zonas de mucho riesgo. Con omalizumab se infectó la mitad, contra cuatro de cada diez con placebo, una diferencia que pudo ser azar, aunque los autores no descartan un aumento pequeño [10]. En los reportes de seguridad de Estados Unidos los casos son pocos [11]. En una vereda, la pregunta «¿de dónde toma el agua?» se hace antes de empezar.',
        '**Los eosinófilos.** Con dupilumab pueden subir por un tiempo; le pasó a una de cada siete personas [3]. Si aparecen fiebre, manchas en la piel, hormigueo o dolor en el pecho, se remite.',
        '**El frío y el calendario.** Estos medicamentos son proteínas. Verifica en la etiqueta la temperatura, cuánto tiempo puede estar fuera de la nevera y si se puede agitar. Anota la fecha de la siguiente.',
        'Y lo que más se olvida: **el inhalador sigue**. Hay quien se siente tan bien con la inyección que lo deja.',
      ],
    },
    {
      titulo: 'Abrir despacio',
      parrafos: [
        'A los cuatro meses se decide. GINA pide mirar la respuesta entre los tres y los cuatro meses, y luego cada tres a seis. Si no es clara, se prolonga la prueba. Si no sirvió, se suspende o se cambia de llave [1].',
        'Aristóbulo no ha tenido crisis. Pregunta si ya puede botar la prednisona. No de golpe: sus glándulas llevan casi un año sin trabajar. **Lo primero que se baja es la prednisona, poco a poco y con vigilancia. El biológico y el inhalador de base se quedan** [1].',
        '¿Y el inhalador se podrá reducir? Con benralizumab hubo un estudio en personas ya controladas. La mayoría bajó su corticoide con formoterol, y más de la mitad llegó a usarlo solo a necesidad [12]. No lo suspendieron. Se hizo por escalones y con citas.',
        'Al año trae la carpeta otra vez. Una crisis, contra cuatro. Dejó la prednisona en el mes ocho. La nariz le huele de nuevo, y eso le pareció lo mejor de todo, porque puede volver a detectar el cloro. No está curado, y lo sabe. GINA reconoce que quedar del todo libre de síntomas lo logra una minoría [1].',
        'Desdobla su dibujo, ya manchado, y señala la raya de un ramal. «Era esta», dice. «Pero para saberlo había que caminar el tubo completo».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'La tubería y sus cuatro llaves',
      alt: 'Esquema de la inflamación tipo 2: la superficie del bronquio libera TSLP; de ahí salen ramales de interleucinas 4 y 13, interleucina 5 e inmunoglobulina E, cada uno con el biológico que lo bloquea.',
      origen: 'Virus, humo o alérgeno en la superficie del bronquio',
      nodos: [
        { icono: 'Flag', titulo: 'TSLP, la alarma', efecto: 'La cierra: tezepelumab', texto: 'Al comienzo de la cadena.', tono: 'alerta' },
        { icono: 'GitBranch', titulo: 'Interleucinas 4 y 13', efecto: 'Las cierra: dupilumab', texto: 'Moco, hinchazón y óxido nítrico alto.', tono: 'normal' },
        { icono: 'Target', titulo: 'Interleucina 5', efecto: 'Mepolizumab, reslizumab, depemokimab, benralizumab', texto: 'Alimenta a los eosinófilos. Benralizumab bloquea el receptor.', tono: 'normal' },
        { icono: 'Leaf', titulo: 'Inmunoglobulina E', efecto: 'La cierra: omalizumab', texto: 'El ramal de la alergia.', tono: 'normal' },
      ],
      resultado: 'Un esquema simplificado. En el cuerpo los ramales se cruzan, y por eso una persona puede responder a más de una llave.',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Qué orienta hacia cada familia',
      alt: 'Tabla de las cuatro familias de biológicos con los medicamentos, los datos que se piden para considerarlos y lo que anuncia mejor respuesta.',
      columnas: ['Familia', 'Medicamentos', 'Se considera con', 'Responde mejor si hay'],
      filas: [
        ['Anti-IgE', 'Omalizumab', 'Alergia demostrada, IgE y peso en rango, crisis en el último año', 'Asma desde la niñez, disparada por alergia'],
        ['Anti-IL-5 y su receptor', 'Mepolizumab, reslizumab, depemokimab; benralizumab', 'Eosinófilos ≥150 o ≥300 por µL, crisis en el último año', 'Eosinófilos más altos, más crisis, inicio de adulto, pólipos'],
        ['Anti-IL-4Rα', 'Dupilumab', 'Eosinófilos ≥150 y ≤1.500, u óxido nítrico ≥25 ppb, o corticoide oral fijo', 'Eosinófilos u óxido nítrico más altos'],
        ['Anti-TSLP', 'Tezepelumab', 'Crisis en el último año', 'Eosinófilos u óxido nítrico más altos, pólipos'],
      ],
      nota: 'Son criterios de GINA, no los de Colombia. La indicación, la edad y los requisitos de cobertura se confirman en el registro sanitario y con la entidad que paga.',
      fuente: 'Elaborada con el resumen oficial de GINA 2026, figura 7 [1].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Crisis con cada biológico, por cada 100 con placebo',
      alt: 'Gráfico de barras de crisis relativas: placebo 100, omalizumab 68, mepolizumab 49, dupilumab 47, benralizumab 47, reslizumab 46 y tezepelumab 34.',
      eje: 'Crisis por cada 100 que habría con placebo',
      barras: [
        { etiqueta: 'Placebo', valor: 100, rotulo: '100', tono: 'alto' },
        { etiqueta: 'Omalizumab', valor: 68, rotulo: '68', tono: 'alerta' },
        { etiqueta: 'Mepolizumab', valor: 49, rotulo: '49', tono: 'bien' },
        { etiqueta: 'Benralizumab', valor: 47, rotulo: '47', tono: 'bien' },
        { etiqueta: 'Dupilumab', valor: 47, rotulo: '47', tono: 'bien' },
        { etiqueta: 'Reslizumab', valor: 46, rotulo: '46', tono: 'bien' },
        { etiqueta: 'Tezepelumab', valor: 34, rotulo: '34', tono: 'bien' },
      ],
      nota: 'No es una tabla de posiciones. Es una comparación indirecta: cada uno se midió contra placebo en personas distintas. Para omalizumab la confianza es baja.',
      fuente: 'Alhumaid et al., 2026 [6]. Riesgos relativos multiplicados por 100.',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 6, titulo: 'El primer año',
      alt: 'Línea de tiempo del primer año con un biológico: antes de empezar, cada aplicación, tres a cuatro meses, después y al año.',
      hitos: [
        { cuando: 'Antes', titulo: 'Punto de partida', texto: 'Crisis, prednisona, control, eosinófilos y riesgo de parásitos.', tono: 'normal' },
        { cuando: 'Cada aplicación', titulo: 'Frío, fecha y observación', texto: 'Y la pregunta de siempre: ¿sigue con su inhalador?', tono: 'normal' },
        { cuando: '3 a 4 meses', titulo: 'Se decide', texto: 'Sigue, se prolonga la prueba, se cambia o se suspende.', tono: 'alerta' },
        { cuando: 'Si respondió', titulo: 'Baja la prednisona', texto: 'De a poco. El inhalador de base se queda.', tono: 'bien' },
        { cuando: 'Cada 3 a 6 meses', titulo: 'Volver a mirar', texto: 'Con los mismos datos del punto de partida.', tono: 'normal' },
      ],
      fuente: 'Elaborada con la referencia 1.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'idea', titulo: 'La pregunta no es cuál es el mejor',
      texto: 'Es cuál le sirve a esta persona, con estas huellas, estas otras enfermedades, esta distancia al hospital y esta entidad que paga.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Qué familia corta la señal más cercana a la superficie del bronquio?',
      opciones: [
        { texto: 'Anti-TSLP', correcta: true, retro: 'Correcto. Es la alarma que suelta la superficie. Que esté al comienzo no la hace la mejor para todo el mundo.' },
        { texto: 'Anti-IL-5', correcta: false, retro: 'Ese es un ramal: el que alimenta a los eosinófilos.' },
        { texto: 'Anti-IgE', correcta: false, retro: 'Es el ramal de la alergia.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Alguien te muestra el gráfico y dice: «Tezepelumab es el doble de bueno que omalizumab». ¿Qué le respondes?',
      opciones: [
        { texto: 'Que tiene razón, porque 34 es la mitad de 68', correcta: false, retro: 'La división está bien y la conclusión no. Las dos cifras vienen de ensayos y personas diferentes.' },
        { texto: 'Que el gráfico está mal, porque todos son iguales', correcta: false, retro: 'Tampoco se puede afirmar que sean iguales. Lo que falta es una comparación directa.' },
        { texto: 'Que se probaron en personas distintas, no uno contra otro', correcta: true, retro: 'Así es. El dato orienta y no alcanza para ordenar. La elección parte de la persona.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 5,
      pregunta: 'Una mujer recibió omalizumab a las 9. A las 12, ya en su casa, tiene ronchas y se siente mareada. ¿Qué haces?',
      opciones: [
        { texto: 'Le dices que tome un antihistamínico y espere hasta mañana', correcta: false, retro: 'Ronchas con mareo pueden ser el comienzo de algo grave. No se esperan en casa.' },
        { texto: 'La mandas ya a urgencias, como posible anafilaxia', correcta: true, retro: 'Correcto. Puede empezar horas después y avanzar despacio. Si tiene adrenalina con un plan, se usa.' },
        { texto: 'La tranquilizas, porque ya pasaron más de dos horas', correcta: false, retro: 'Muchos de los casos revisados empezaron precisamente después de dos horas.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 2, titulo: 'La otra mitad de la alergia',
      texto: 'La nariz y el bronquio comparten tubería. Mira el caso de rinitis alérgica y anota qué huellas de inflamación encuentras.',
      boton: 'Abrir el caso de rinitis', ruta: '/casos-clinicos/rinitis-alergica',
    },
    {
      titulo: 'Pon a prueba las cuatro llaves',
      texto: 'Haz el examen avanzado de asma. En cada pregunta de asma grave, busca primero las huellas y después el nombre del medicamento.',
      boton: 'Hacer el examen avanzado', ruta: '/examenes/examen-avanzado-de-asma',
    },
  ],
  ejemploResuelto: {
    titulo: 'Nubiola: otra tubería',
    enunciado: 'Nubiola tiene 27 años y asma desde los cinco. Empeora al barrer y cuando visita a su tía, que tiene gatos. Usa bien una dosis alta, comprobado. Tuvo tres crisis en el año. Prueba cutánea positiva para ácaros y gato. Eosinófilos: 190 por microlitro. Óxido nítrico: 31 ppb. Peso e IgE dentro del rango de la etiqueta. No toma prednisona fija.',
    pasos: [
      { titulo: 'Comprueba la puerta de entrada', accion: 'Dosis alta bien usada y tres crisis: cumple.', porque: 'Sin asma grave confirmada, no se elige llave.' },
      { titulo: 'Lee las huellas', accion: 'Alergia demostrada, inicio en la niñez y síntomas con lo que la dispara.', porque: 'Son las que anuncian respuesta al anti-IgE.' },
      { titulo: 'Mira qué más cabe', accion: 'Con 190 eosinófilos y 31 ppb también podría considerarse dupilumab; con tres crisis, tezepelumab.', porque: 'Que quepan varias es lo usual.' },
      { titulo: 'Desempata', accion: 'Preguntas por otras enfermedades, distancia, cobertura y lo que prefiere.', porque: 'Si tuviera dermatitis atópica, por ejemplo, la conversación podría cambiar.' },
      { titulo: 'Deja escrito el punto de partida', accion: 'Tres crisis, puntaje de control y cita a los cuatro meses.', porque: 'Sin un «antes», a los cuatro meses nadie sabrá si sirvió.' },
    ],
    conclusion: 'El anti-IgE es una opción razonable para llevar a la consulta. Lo que la hace razonable son sus huellas, no el orden del gráfico.',
  },
  practica: {
    titulo: 'Cuatro meses después', objetivo: [3, 4, 5],
    enunciado: 'Tres personas llegan a su control de los cuatro meses. La primera pasó de dos crisis cada cuatro meses a ninguna y toma prednisona, 7,5 mg al día. La segunda no tuvo cambios: las mismas crisis y el mismo ahogo. La tercera está muy bien y hace dos meses dejó el inhalador «porque ya tengo la inyección».',
    preguntas: [
      '¿Qué propone GINA para la primera?',
      '¿Y para la segunda?',
      '¿Qué le dices a la tercera?',
    ],
    pistas: [
      'Piensa en qué medicamento hace más daño a largo plazo.',
      'Antes de cambiar de llave, vuelve a caminar el tubo.',
      'Estar bien no prueba que el inhalador sobrara.',
    ],
    solucion: [
      'Seguir con el biológico y el inhalador, y empezar a bajar la prednisona con un plan. No se corta de un día para otro.',
      'Revisar otra vez: que las dosis se hayan aplicado, que siga usando el inhalador, que el diagnóstico y las huellas sean correctos. Si no sirvió, se suspende o se cambia de familia.',
      'Que lo retome y lo cuente en la consulta. Hay personas que logran reducirlo, por escalones y con vigilancia. Nadie en ese estudio lo hizo por su cuenta.',
      'En las tres, el dato que permite decidir es el que se anotó antes de la primera aplicación.',
    ],
  },
  caso: {
    titulo: 'La nevera de la vereda', objetivo: [2, 4, 5],
    contexto: 'Un hombre va a empezar un anti-IL-5. Vive a tres horas, la luz se va seguido y toma agua de una quebrada sin tratar. En su último examen de materia fecal, hace un año, había lombrices. Pregunta si puede llevarse seis meses de medicamento de una vez.',
    pregunta: '¿Qué propones?',
    opciones: [
      { texto: 'Entregarle los seis meses, para ahorrarle viajes', correcta: false, retro: 'Con cortes de luz, seis meses de medicamento se pueden perder en una noche. Y queda sin resolver lo de los parásitos.' },
      { texto: 'Rechazarlo, porque con lombrices nunca se puede usar', correcta: false, retro: 'Una infección se trata y se controla. No es un «nunca», y no te corresponde cerrarle la puerta.' },
      { texto: 'Avisar de los parásitos y acordar aplicación en el centro', correcta: true, retro: 'Correcto. Se estudia y se trata la infección antes de empezar, y la aplicación donde haya frío seguro. La distancia también se le cuenta a la especialista, porque puede cambiar la elección.' },
    ],
  },
  errores: [
    { error: 'Presentar los biológicos como una escalera, del menos al más fuerte.', correccion: 'Son llaves distintas. Se escoge por las huellas, las otras enfermedades y la vida de la persona [1].' },
    { error: 'Ordenarlos con una comparación indirecta.', correccion: 'No hay ensayos cara a cara. Los porcentajes orientan y no dan un ganador [6].' },
    { error: 'Dejar el inhalador porque «ya está la inyección».', correccion: 'El corticoide inhalado de base se mantiene. Si se reduce, es por escalones y con el especialista [1].' },
    { error: 'Suspender la prednisona de golpe al mejorar.', correccion: 'Es lo primero que se baja, pero poco a poco, por el riesgo de que las suprarrenales no respondan.' },
    { error: 'Empezar sin preguntar por parásitos ni por el agua que se toma.', correccion: 'En zonas de riesgo se pregunta, se estudia y se trata antes.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué bloquea dupilumab y por qué afecta dos señales?', respuesta: 'La entrada común de las interleucinas 4 y 13. Al cerrarla, ninguna de las dos pasa.' },
    { objetivo: 2, pregunta: 'Asma de adulto, pólipos y 700 eosinófilos. ¿Qué familia se piensa pronto?', respuesta: 'Los anti-IL-5. También pueden considerarse anti-IL-4Rα o anti-TSLP, y se desempata con la persona.' },
    { objetivo: 3, pregunta: '¿Qué mejoró y qué no mejoró depemokimab frente a placebo?', respuesta: 'Bajó las crisis a cerca de la mitad. La calidad de vida no mejoró más que con placebo.' },
    { objetivo: 4, pregunta: '¿Cuándo se evalúa la respuesta y qué se baja primero?', respuesta: 'A los tres o cuatro meses. Primero la prednisona.' },
    { objetivo: 5, pregunta: 'Nombra tres cosas que revisa la farmacia en cada aplicación.', respuesta: 'La cadena de frío, la observación y los signos de reacción, y que la persona siga con su inhalador.' },
  ],
  resumen: [
    'Cuatro familias cierran cuatro llaves: TSLP, interleucinas 4 y 13, interleucina 5 e inmunoglobulina E.',
    'Se piensa en ellas con asma grave confirmada, crisis y huellas de inflamación tipo 2.',
    'Todas bajan las crisis. Ninguna se ha enfrentado directamente con otra.',
    'Se evalúa a los tres o cuatro meses. Baja primero la prednisona y el inhalador se queda.',
    'La farmacia cuida el frío, la fecha, la reacción tardía y la pregunta por los parásitos.',
  ],
  referencias: [GINA, NAVIGATOR, VENTURE, SIRIUS, DEPEMO, ALHUMAID, TORRES_DUQUE, AEGERTER, LIMB, CRUZ, PERA, SHAMAL],
  keywords: ['biológicos para el asma', 'asma grave eosinofílica', 'omalizumab', 'mepolizumab', 'benralizumab', 'depemokimab', 'dupilumab', 'tezepelumab'],
};
