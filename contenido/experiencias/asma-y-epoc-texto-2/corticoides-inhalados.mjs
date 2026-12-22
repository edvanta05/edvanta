/**
 * El caso de Rigoberto y Marcial, el de Wálter y el de Sigifredo son ficticios.
 *
 * Fuentes abiertas el 22-dic-2026:
 *   texto completo: resumen ejecutivo de GINA 2026 (Reddel 2026), Tiruneh 2017 y
 *     Kiakojuri 2015;
 *   leídas en sus partes clave, en PubMed Central: revisión de GOLD 2026 (Cazzola
 *     2026), Barnes 2010 y Beasley 2019.
 * Solo resumen: Suissa 2000, Kelly 2012, Pu 2026, Kew 2014 (Cochrane), IMPACT
 *   (Lipson 2018), WISDOM (Magnussen 2014), Chalmers 2020 y Pinto 2013.
 *
 * GINA y GOLD 2026 no se abrieron en su página: se citan por esos artículos.
 *
 * Cálculos propios: 18 neumonías graves más por cada 1.000 → 1.000 ÷ 18 = 55,6;
 * una por cada 56 personas tratadas 18 meses. IMPACT: 1,21 − 0,91 = 0,30 crisis
 * por persona y año → 30 por cada 100.
 *
 * Diferencias entre fuentes: Kew no halló diferencia entre budesonida y
 * fluticasona en neumonía grave, pero sí en neumonía de cualquier gravedad, con
 * comparación indirecta. Pu (2026) ve algo más de riesgo con fluticasona. La clase
 * lo presenta como señal, no como regla.
 *
 * La persona de las imágenes de laringe tenía candidiasis; el artículo no dice que
 * usara corticoide inhalado, y así se advierte en el pie.
 */

import { BARNES, GOLD, PU, TIRUNEH, SUISSA, BEASLEY, GINA, IMPACT, WISDOM, CHALMERS, PINTO, KIAKOJURI, KEW, KELLY } from './fuentes.mjs';

export default {
  titulo: 'Corticoides inhalados: mecanismo, uso en asma y EPOC y efectos adversos',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Bienvenidas y bienvenidos a la clase de los corticoides inhalados, en el Curso de Farmacoterapia del Asma y la EPOC. Son los medicamentos que más vidas cuidan en el asma y también los que más se abandonan. Hoy vas a conocer a un cantante llanero que tuvo que escoger entre su voz y sus bronquios, y a su compañero de arpa, a quien el mismo medicamento le hizo otra cosa.' },
  objetivo: 'El objetivo de esta clase es que expliques cómo actúa un corticoide inhalado, que distingas para qué sirve en el asma y a quién le sirve en la EPOC, y que sepas prevenir y reconocer sus efectos indeseables.',
  gancho: {
    titulo: 'La voz de Rigoberto',
    texto: 'Rigoberto canta joropo en Villavicencio. El viernes tiene festival. El lunes entra a la droguería y, cuando abre la boca, sale un hilo ronco. «Fue el inhalador», susurra. «El de fluticasona. Me estaba dejando sin voz, así que lo boté hace dos meses». Compra salbutamol. Es el segundo de este mes. A su lado está Marcial, el arpista, que tiene EPOC. «A mí me lo quitaron», dice, «porque me dieron dos neumonías. Y yo sin él estoy lo más de bien». Los dos te miran. «Usted que sabe, ¿entonces esa vaina es buena o es mala?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/farmacia-clinica-quimica-farmaceutica.webp', ancho: 1440, alto: 811,
      alt: 'Una química farmacéutica muestra un pastillero a un hombre mayor, sentados los dos a una mesa.',
      pie: 'Quien abandona un corticoide inhalado casi siempre tuvo una razón. Vale la pena oírla antes de insistir.',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/laringe-con-candida-antes.webp', ancho: 706, alto: 599,
      alt: 'Imagen de la laringe vista con cámara: las cuerdas vocales están cubiertas por placas blanquecinas e irregulares.',
      pie: 'La laringe de un hombre de setenta y nueve años que llevaba diecisiete meses ronco. Las placas blancas parecían un cáncer y eran un hongo, cándida. El artículo no dice que usara corticoide inhalado. Lo mostramos porque es la misma infección que esos medicamentos pueden favorecer, y porque una ronquera larga siempre hay que mirarla [12].',
      credito: { fuente: 'Kiakojuri K, Dehghan M, Hasanjani Roushan MR, et al. Caspian J Intern Med. 2015;6(4):248–50, figura 1', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4649277/', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/laringe-con-candida-despues.webp', ancho: 781, alto: 553,
      alt: 'La misma laringe después del tratamiento: las cuerdas vocales se ven lisas y claras.',
      pie: 'La misma laringe, dos semanas después de un antifúngico por boca. Las cuerdas quedaron limpias. Una voz que se pierde por esta causa se puede recuperar.',
      credito: { fuente: 'Kiakojuri K, Dehghan M, Hasanjani Roushan MR, et al. Caspian J Intern Med. 2015;6(4):248–50, figura 3', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4649277/', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/fractura-vertebral-fluticasona-ritonavir.webp', ancho: 600, alto: 621,
      alt: 'Imagen de la columna lumbar vista de lado: una de las vértebras se ve aplastada.',
      pie: 'Una vértebra aplastada en una persona con VIH. Llevaba más de quince años con ritonavir y fluticasona inhalada, en una dosis que por sí sola no era alta. El ritonavir frenó la eliminación del corticoide, y su propio cortisol estaba bajo [4].',
      credito: { fuente: 'Tiruneh F, Awan A, Didana A, et al. Cureus. 2017;9(7):e1484, figura 2', url: 'https://doi.org/10.7759/cureus.1484', licencia: 'CC BY 3.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si dos personas usan el mismo inhalador y a una le salva la vida y a la otra le da neumonía, ¿el medicamento es bueno o malo?',
      respuesta: 'La pregunta está mal hecha. Hay que preguntar: ¿para quién, para qué enfermedad y en qué dosis? Al final de la clase vas a poder responderla así.',
    },
    {
      pregunta: '¿Por qué crees que una persona deja un medicamento que la protege?',
      respuesta: 'Porque el beneficio no se siente y la molestia sí. Con el corticoide inhalado, la crisis que no llega es invisible; la ronquera se oye.',
    },
  ],
  objetivos: [
    'Describir cómo el corticoide inhalado apaga la inflamación del bronquio.',
    'Explicar por qué en el asma es la base del tratamiento y qué pasa cuando se suspende.',
    'Reconocer a quién le sirve y a quién no en la EPOC, con los eosinófilos y la historia de neumonía.',
    'Prevenir la ronquera y la candidiasis con técnica, cámara y enjuague.',
    'Identificar los riesgos en el resto del cuerpo y las interacciones que los multiplican.',
  ],
  conceptos: [
    { icono: 'Flame', termino: 'Corticoide inhalado', definicion: 'Antiinflamatorio que llega directo al bronquio: budesonida, fluticasona, beclometasona, mometasona, ciclesonida. En inglés lo abrevian ICS. Actúa sobre los genes, por eso tarda [1].' },
    { icono: 'Activity', termino: 'Eosinófilos', definicion: 'Glóbulos blancos que se cuentan en un hemograma. En la EPOC ayudan a predecir si el corticoide inhalado va a servir [2].' },
    { icono: 'Eye', termino: 'Candidiasis', definicion: 'Hongo que aprovecha el corticoide que se queda en la boca y la garganta. Deja placas blancas, ardor o ronquera. En adultos, el riesgo es algo más del doble [3].' },
    { icono: 'ShieldCheck', termino: 'Supresión suprarrenal', definicion: 'El cuerpo deja de fabricar su propio cortisol porque recibe mucho de afuera. Es rara con dosis bajas y más probable con ciertas interacciones [4].' },
  ],
  mapa: {
    centro: 'Corticoide inhalado',
    ramas: [
      { titulo: 'Cómo actúa', icono: 'Flame', nodos: ['Entra a la célula', 'Apaga genes de inflamación', 'Tarda días'] },
      { titulo: 'En el asma', icono: 'ShieldCheck', nodos: ['Base del tratamiento', 'Menos muertes', 'Dosis baja basta casi siempre'] },
      { titulo: 'En la EPOC', icono: 'Split', nodos: ['Solo para algunos', 'Eosinófilos altos: sí', 'Neumonías: cuidado'] },
      { titulo: 'En la garganta', icono: 'Droplets', nodos: ['Ronquera', 'Hongos', 'Cámara y enjuague'] },
      { titulo: 'En el cuerpo', icono: 'AlertTriangle', nodos: ['Talla en niños', 'Ojos y huesos', 'Ritonavir y azoles'] },
    ],
  },
  secciones: [
    {
      titulo: 'El director que hace callar',
      parrafos: [
        'Piensa en un parrando donde todos tocan a la vez y muy duro. No hace falta echar a nadie. Hace falta un director que levante la mano y le diga a cada uno: tú, más bajito. El corticoide hace eso adentro de la célula.',
        'Atraviesa la membrana, se une a su receptor y viaja hasta el núcleo. Allá están encendidos los genes que fabrican las sustancias de la inflamación. El corticoide llama a una enzima que vuelve a cerrar ese material y los genes se callan [1]. Menos señales, menos células inflamadas, menos moco, menos hinchazón.',
        '**Por eso no alivia en minutos: no abre un tubo, cambia una orden.** Hacen falta días para sentir el cambio y semanas para verlo completo. También por eso el efecto no se nota el día que lo dejas. La música vuelve a subir de a poco, y cuando la oyes ya está muy alta.',
        'Hay lugares donde el director pierde la voz. En la EPOC, y en quienes fuman, esa enzima está disminuida, y el corticoide consigue mucho menos [1]. Guarda este dato. Es la primera pista de por qué Rigoberto y Marcial no son el mismo caso.',
      ],
    },
    {
      titulo: 'En el asma, el que no puede faltar',
      parrafos: [
        'En Canadá siguieron a más de treinta mil personas que usaban medicamentos para el asma. Por cada envase adicional de corticoide inhalado en el año, la muerte por asma bajaba una quinta parte. Y en los tres meses después de suspenderlo, volvía a subir [5]. Es un estudio de observación, pero coincide con todo lo que vino después.',
        'Una revisión de ciento veintinueve ensayos lo resume con un número: en adultos con asma, las crisis bajaron a menos de la tercera parte [3]. Pocos medicamentos de uso diario consiguen algo así.',
        'Y no hace falta mucho. Entre el ochenta y el noventa por ciento del beneficio se alcanza con una dosis que hoy llamamos baja [6]. Subirla agrega poco efecto y bastante molestia. Cuando alguien «no mejora», antes de pedir más, revisa cómo lo inhala y cuántos días lo olvida.',
        'GINA, en su resumen de 2026, es tajante con el final del camino. Si el asma lleva al menos tres meses controlada, se puede bajar la dosis. Lo que no se hace es quitar el corticoide del todo [7]. Rigoberto lo quitó del todo. Y a los dos meses ya compra salbutamol cada quince días.',
      ],
    },
    {
      titulo: 'En la EPOC, un invitado con condiciones',
      parrafos: [
        'En la EPOC el mismo medicamento baja las crisis apenas una décima parte, en promedio [3]. Ese promedio esconde dos grupos. A unos les ayuda bastante. A otros casi nada, y les deja el riesgo.',
        '¿Cómo saber quién es quién? Con la sangre. Si los eosinófilos están en trescientos o más, es probable que el corticoide sirva. Si están por debajo de cien, es poco probable. En la mitad, se decide caso por caso. La revisión de GOLD aconseja medirlos dos o tres veces, en momentos estables, porque cambian de un día a otro [2].',
        'Cuando hace falta, no llega solo: se suma a los dos broncodilatadores largos. En más de diez mil personas con EPOC y crisis previas, la terapia triple dejó menos crisis que la doble sin corticoide. También dejó más neumonías [8]. Las dos cosas son ciertas al mismo tiempo.',
        'Y a veces se puede retirar. En pacientes con EPOC grave que seguían con sus dos broncodilatadores, quitar la fluticasona de a poco no aumentó las crisis de forma clara, aunque perdieron algo de flujo de aire [9]. La sociedad europea aconseja considerarlo si no hay crisis frecuentes, y pide no hacerlo si los eosinófilos están altos [10]. Eso fue lo que hicieron con Marcial. A él se lo retiró su neumóloga, con exámenes. No lo botó en un caño.',
      ],
    },
    {
      titulo: 'Lo que se queda en la garganta',
      parrafos: [
        'Vamos a la queja del cantante, porque es real. En un centro especializado de Salvador, en Brasil, preguntaron a doscientas personas con asma moderada o grave que usaban corticoide inhalado. Ocho de cada diez tenían al menos una molestia en la garganta o en la voz [11]. No es capricho. Es una cifra enorme que casi nadie cuenta al formular.',
        'Hay dos culpables distintos. Uno es el corticoide que cae sobre las cuerdas vocales y afecta su músculo. El otro es el hongo, que crece donde el corticoide bajó las defensas. El primero deja la voz ronca y nada que ver. El segundo puede dejar placas blancas y ardor al tragar.',
        '¿Qué se hace? Tres cosas sencillas. Usar cámara espaciadora si el inhalador es de aerosol, para que la parte gruesa se quede en el plástico y no en la garganta. **Enjuagarse, hacer gárgaras y escupir después de la dosis diaria.** Y aspirar despacio. GINA pide el enjuague después de las dosis de mantenimiento; después de un rescate con corticoide no es indispensable [7].',
        'Si aun así la voz no vuelve, no se abandona: se consulta. El médico puede revisar la laringe, bajar la dosis, cambiar el aparato o cambiar de corticoide. La ciclesonida, por ejemplo, causó menos hongos que las demás en los ensayos [3]. Hay salidas antes de botarlo.',
      ],
    },
    {
      titulo: 'Lo que llega más lejos',
      parrafos: [
        'Una parte pasa a la sangre, y con dosis altas o muchos años eso importa. En la EPOC, el riesgo que más pesa es la neumonía. Con fluticasona hubo dieciocho neumonías graves más por cada mil personas en año y medio. Con budesonida también hubo un aumento, en estudios más cortos [13]. Varias revisiones sugieren que la fluticasona pesa un poco más, pero casi nunca las compararon de frente.',
        'En la niñez, el miedo de las familias es la estatura. Hay un dato muy bueno. Niños que recibieron budesonida durante cuatro a seis años quedaron, ya adultos, poco más de un centímetro más bajos que los que recibieron un inhalador vacío. La diferencia apareció en los primeros dos años y no siguió creciendo [14]. Se les mide cada año. Y se recuerda que un asma sin control tampoco deja crecer ni jugar.',
        'Lo más peligroso puede ser otro medicamento. El ritonavir, el ketoconazol y el itraconazol frenan la enzima del hígado que elimina varios de estos corticoides [7]. Entonces una dosis normal se comporta como una enorme. Hay personas que terminaron con la cara redonda, los huesos frágiles y el cortisol propio apagado, sin haber tomado nunca una tableta de prednisona [4].',
        '**Pregunta siempre qué más toma, y pregunta también por el VIH y los hongos con respeto y en privado.** Es una pregunta de treinta segundos que puede evitar una fractura.',
      ],
    },
    {
      titulo: 'Dos músicos, dos respuestas',
      parrafos: [
        'Vuelves con ellos. «No es buena ni mala», les dices. «Depende de quién la toca». Marcial tiene EPOC, sus eosinófilos salieron en setenta y tuvo dos neumonías. Con esos datos, la revisión de GOLD se inclina por los dos broncodilatadores sin corticoide [2]. Su neumóloga hizo bien.',
        'Rigoberto tiene asma. «A usted le hace falta», le dices. «Y lo de la voz tiene arreglo». Le pides que te muestre cómo lo usaba. Dispara directo en la boca, aspira duro, guarda el aparato y sale a ensayar. Sin cámara. Sin agua. Toda esa fluticasona quedaba donde nace el canto.',
        'Le enseñas con una cámara. Un disparo, aire lento, una pausa. Agua, gárgaras, escupir. Llamas al médico, le cuentas de los dos meses sin corticoide y de los dos salbutamol del mes. Él lo cita para mañana, reinicia el tratamiento y pide que le miren la garganta. Le aclaras algo más: si esta semana el salbutamol no le alcanza, el festival espera y urgencias no.',
        'El viernes te llega un audio. Se oye el arpa de Marcial y, encima, una voz todavía un poco áspera que aguanta un verso largo sin respirar. Al final se oye un vaso, unas gárgaras y una carcajada.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'De la inhalación al silencio de los genes',
      alt: 'Esquema: el corticoide inhalado entra a la célula del bronquio, llega al núcleo y apaga genes de inflamación; el resultado es menos moco e hinchazón. En la EPOC y en quien fuma el efecto es menor.',
      origen: 'Corticoide inhalado que llega al bronquio',
      nodos: [
        { dibujo: 'celula', titulo: 'Entra a la célula', efecto: 'Se une a su receptor', texto: 'Atraviesa la membrana sin ayuda.', tono: 'normal' },
        { dibujo: 'celula', titulo: 'Llega al núcleo', efecto: 'Cierra el material genético', texto: 'Los genes de la inflamación dejan de leerse.', tono: 'bien' },
        { dibujo: 'pulmon', titulo: 'Cambia el bronquio', efecto: 'Menos moco e hinchazón', texto: 'Se nota en días y se completa en semanas.', tono: 'bien' },
        { dibujo: 'pulmon', titulo: 'EPOC o cigarrillo', efecto: 'Respuesta menor', texto: 'Falta parte de la enzima que cierra los genes.', tono: 'alerta' },
      ],
      resultado: 'No abre el bronquio hoy. Evita que se cierre mañana.',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'El mismo medicamento, dos enfermedades',
      alt: 'Gráfico de barras del riesgo de crisis con corticoide inhalado comparado con no usarlo: 0,30 en asma y 0,90 en EPOC.',
      eje: 'Riesgo de crisis con corticoide, comparado con no usarlo',
      barras: [
        { etiqueta: 'Asma', valor: 0.3, min: 0.2, max: 0.45, rotulo: '0,30', tono: 'bien' },
        { etiqueta: 'EPOC', valor: 0.9, min: 0.86, max: 0.94, rotulo: '0,90', tono: 'alerta' },
      ],
      referencia: { valor: 1, texto: 'Sin corticoide' },
      nota: 'Adultos, 129 ensayos, 120.900 personas en total. Mientras más corta la barra, menos crisis. Los controles no eran iguales en todos los ensayos.',
      fuente: 'Pu X, et al. BMJ Evid Based Med. 2026;31(1):23-35.',
    },
    {
      tipo: 'flujo', despuesDe: 3, titulo: '¿Corticoide inhalado en esta persona?',
      alt: 'Diagrama de decisión: si hay asma, el corticoide siempre va. Si es EPOC sin asma, se miran las crisis, los eosinófilos y las neumonías antes de proponerlo.',
      preguntas: [
        { pregunta: '¿Tiene asma, aunque también tenga EPOC?', respuestas: [
          { cuando: 'Sí', hacer: 'El corticoide se queda. Se ajusta la dosis, no se quita.', tono: 'bien' },
          { cuando: 'No, solo EPOC', hacer: 'Mira las crisis del último año.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Tiene crisis a pesar de dos broncodilatadores largos?', respuestas: [
          { cuando: 'No', hacer: 'No hace falta agregarlo. Si ya lo usa, el médico puede revisar el retiro.', tono: 'normal' },
          { cuando: 'Sí', hacer: 'Mira los eosinófilos.', tono: 'alerta', sigue: true },
        ] },
        { pregunta: '¿Cómo están los eosinófilos, medidos en calma?', respuestas: [
          { cuando: '300 o más', hacer: 'Es quien más gana. Habla a favor de la terapia triple.', tono: 'bien' },
          { cuando: 'De 100 a 299', hacer: 'Puede servir. Pesa las neumonías previas.', tono: 'alerta' },
          { cuando: 'Menos de 100', hacer: 'Poco beneficio esperado. Se prefiere no usarlo.', tono: 'alto' },
        ] },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Efectos indeseables: dónde aparecen y qué se hace',
      alt: 'Tabla de efectos indeseables del corticoide inhalado: ronquera, candidiasis, neumonía, talla, ojos y huesos, y cortisol bajo, con quién tiene más riesgo y qué hacer.',
      columnas: ['Efecto', 'Quién tiene más riesgo', 'Qué se hace'],
      filas: [
        ['Ronquera', 'Quien usa la voz; aerosol sin cámara', 'Cámara, aspirar lento, revisar la dosis'],
        ['Candidiasis en boca o garganta', 'Dosis alta, prótesis dental, sin enjuague', 'Enjuagar y escupir; tratar el hongo'],
        ['Neumonía', 'EPOC, neumonías previas, dosis alta', 'Revisar si de verdad lo necesita'],
        ['Talla', 'Niñas y niños antes de la pubertad', 'Medir cada año; usar la dosis más baja que controle'],
        ['Catarata y hueso frágil', 'Muchos años, dosis alta, tabletas de corticoide', 'Preguntar por visión y fracturas'],
        ['Cortisol propio bajo', 'Ritonavir, ketoconazol, itraconazol', 'Avisar antes de combinar'],
      ],
      fuente: 'Elaboración propia con datos de Reddel 2026, Pu 2026, Kew 2014, Kelly 2012 y Tiruneh 2017.',
    },
    {
      tipo: 'clave', despuesDe: 2, variante: 'alerta', titulo: 'En el asma se baja, no se bota',
      texto: 'Si alguien con asma dejó el corticoide inhalado, trátalo como una alerta aunque se sienta bien. Averigua por qué lo dejó, resuelve esa razón y consigue que lo reinicien pronto. Los primeros meses sin él son de más riesgo.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: [1, 2],
      pregunta: 'Una señora con asma dice: «Llevo cuatro días con el corticoide y no me abre el pecho; no sirve». ¿Qué le respondes?',
      opciones: [
        { texto: '«Duplique la dosis esta semana y verá que sí abre».', correcta: false, retro: 'Más dosis no lo convierte en broncodilatador. Agrega poco beneficio y más molestias.' },
        { texto: '«No está hecho para abrir, sino para que no se cierre. Démosle unas semanas».', correcta: true, retro: 'Eso es. Y revisas que tenga con qué aliviarse mientras tanto.' },
        { texto: '«Si no siente nada, es que su asma no necesita ese medicamento».', correcta: false, retro: 'No sentir alivio inmediato es lo esperado. No dice nada sobre si lo necesita.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 3,
      pregunta: 'Una mujer con EPOC, sin asma, usa sus dos broncodilatadores bien y tuvo dos crisis este año. Eosinófilos: 340 y 360. ¿Qué esperas del corticoide inhalado?',
      opciones: [
        { texto: 'Que probablemente le ayude, vigilando la neumonía.', correcta: true, retro: 'Correcto. Con eosinófilos altos y crisis, es de quienes más ganan.' },
        { texto: 'Que no le sirva, porque en la EPOC nunca funciona.', correcta: false, retro: 'En promedio sirve poco, pero hay un grupo al que le ayuda. Ella parece estar ahí.' },
        { texto: 'Que reemplace a los dos broncodilatadores.', correcta: false, retro: 'Se suma a ellos. En la EPOC no va solo.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'Una profesora usa beclometasona en aerosol y pierde la voz al final del día. ¿Qué propones primero?',
      opciones: [
        { texto: 'Que lo use un día sí y otro no, para descansar.', correcta: false, retro: 'Pierde protección y no resuelve por qué el medicamento se queda en su garganta.' },
        { texto: 'Que lo suspenda hasta las vacaciones.', correcta: false, retro: 'El riesgo de una crisis sube justo cuando lo deja.' },
        { texto: 'Que use cámara y se enjuague; si sigue, consulta.', correcta: true, retro: 'Bien. Primero se quita lo que sobra en la garganta. Si no basta, el médico tiene otras opciones.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Decide con un paciente', texto: 'Entra al caso de asma y busca el corticoide inhalado: ¿está, lo usa y lo usa bien?', boton: 'Ir al caso de asma', ruta: '/casos-clinicos/asma' },
    { titulo: 'Compara con la tableta', texto: 'Mira la ficha de prednisolona. Fíjate en cuántos efectos aparecen cuando el corticoide pasa por todo el cuerpo.', boton: 'Ver prednisolona', ruta: '/vademecum/prednisolona' },
  ],
  ejemploResuelto: {
    titulo: 'Dieciocho más por mil: ¿es mucho?',
    enunciado: 'Una revisión encontró que, en la EPOC, la fluticasona causa 18 neumonías graves más por cada 1.000 personas tratadas durante 18 meses. Un paciente te pregunta si eso es mucho.',
    pasos: [
      { titulo: 'Dale la vuelta al número', accion: '1.000 entre 18 son 55,6. Se redondea hacia arriba: una neumonía grave adicional por cada 56 personas.', porque: 'Es más fácil imaginar cincuenta y seis personas en una sala que una razón de riesgo.' },
      { titulo: 'Ponle tiempo', accion: 'Es en año y medio, no en toda la vida.', porque: 'Un riesgo sin tiempo no se puede comparar con nada.' },
      { titulo: 'Busca el otro lado', accion: 'En otro ensayo, la terapia triple dejó 0,91 crisis por persona y año, y la doble sin corticoide 1,21. Son 30 crisis menos por cada 100 personas en un año.', porque: 'El daño se pesa con el beneficio. Son estudios distintos: sirve para orientar, no para restar uno de otro.' },
      { titulo: 'Vuelve a la persona', accion: 'Si nunca ha tenido crisis, no hay beneficio que compense. Si tuvo tres y sus eosinófilos son altos, puede valer la pena.', porque: 'El mismo 18 por mil cambia de significado según quién lo recibe.' },
    ],
    conclusion: 'Es un riesgo real y no es enorme. Se acepta cuando el corticoide evita crisis, y no se acepta por costumbre.',
  },
  practica: {
    titulo: 'La fórmula de Wálter',
    objetivo: 5,
    enunciado: 'Wálter tiene cuarenta y cuatro años, asma y VIH bien controlado. Su esquema incluye ritonavir. Hace un año usa fluticasona inhalada en dosis media. Ha subido de peso en la cara y el abdomen, le salen morados y se cansa mucho. Viene a la droguería de Montería por su inhalador y te pide discreción.',
    preguntas: [
      '¿Qué puede estar pasando?',
      '¿Por qué una dosis media hace tanto?',
      '¿Le dices que suspenda la fluticasona hoy?',
      '¿A quién llamas y qué propones?',
    ],
    pistas: [
      'Esos signos se parecen a los de quien toma prednisona por meses.',
      'Piensa en la enzima del hígado que elimina la fluticasona.',
      'Si su cuerpo dejó de fabricar cortisol, ¿qué pasa si se quita de golpe?',
    ],
    solucion: [
      'Un exceso de corticoide causado por la interacción. La cara llena, los morados y el cansancio encajan, aunque hay que confirmarlo con exámenes.',
      'El ritonavir frena la eliminación de la fluticasona. Se acumula en la sangre como si la dosis fuera mucho mayor.',
      'No. Su cuerpo puede haber dejado de producir cortisol, y quitarlo de golpe es peligroso. Además tiene asma y quedaría sin protección. Se cambia con plan médico.',
      'Llamas al médico tratante y al programa de VIH, con permiso de Wálter. Informas la combinación y los signos, sugieres medir el cortisol y revisar otro corticoide con menos interacción. En el caso publicado, los autores proponen la beclometasona [4]. Si aparece vómito, desmayo o mucha debilidad, va a urgencias.',
    ],
  },
  caso: {
    titulo: 'La medida en la pared',
    objetivo: [2, 5],
    contexto: 'Sigifredo mide a su hija de ocho años en la pared de la cocina. Leyó que el inhalador de budesonida «no los deja crecer». Ella lleva seis meses sin crisis y duerme bien. Antes iba a urgencias cada dos meses. Él quiere quitárselo hoy.',
    pregunta: '¿Cuál respuesta es más honesta y más segura?',
    opciones: [
      { texto: 'Que eso es un mito de internet y no afecta en nada la estatura.', correcta: false, retro: 'Hay un efecto, pequeño y medido. Si lo niegas y él encuentra el estudio, dejará de creerte.' },
      { texto: 'Que puede costar cerca de un centímetro, y se vigila talla y dosis.', correcta: true, retro: 'Correcto. Le das el dato real, el tamaño real y un plan: medirla cada año y pedir al médico la dosis más baja que la mantenga así de bien.' },
      { texto: 'Que tiene razón y conviene usarlo solo cuando empiece la tos fuerte.', correcta: false, retro: 'La hija dejó de ir a urgencias gracias a ese tratamiento. Cualquier cambio lo decide el médico con ella controlada.' },
    ],
  },
  errores: [
    { error: 'Usar el corticoide inhalado diario «cuando me siento mal».', correccion: 'Si fue formulado de mantenimiento, va todos los días. Existe un esquema a demanda, pero es con formoterol y lo define el médico [7].' },
    { error: 'Subir la dosis antes de mirar la técnica.', correccion: 'Con dosis bajas ya se alcanza casi todo el beneficio [6]. Primero técnica, olvidos y exposición.' },
    { error: 'Mantenerlo en toda persona con EPOC «por si acaso».', correccion: 'Sin crisis y con eosinófilos bajos aporta poco y deja el riesgo de neumonía. El médico puede revisar si se retira [10].' },
    { error: 'Enjuagarse y tragar el agua.', correccion: 'Se escupe. Lo que se traga puede pasar a la sangre.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Por qué el corticoide inhalado no alivia un ahogo?', respuesta: 'Porque actúa apagando genes de inflamación dentro de la célula. Eso toma días. No relaja el músculo del bronquio.' },
    { objetivo: 2, pregunta: '¿Qué se observó al suspenderlo en el asma?', respuesta: 'La muerte por asma fue más alta en los tres meses siguientes que en quienes continuaron.' },
    { objetivo: 3, pregunta: '¿Qué número de la sangre orienta su uso en la EPOC?', respuesta: 'Los eosinófilos. Con trescientos o más, es probable que ayude. Con menos de cien, es poco probable. Conviene medirlos más de una vez.' },
    { objetivo: 4, pregunta: 'Nombra tres maneras de cuidar la garganta.', respuesta: 'Usar cámara con el aerosol, aspirar lento, y enjuagar, hacer gárgaras y escupir después de la dosis diaria.' },
    { objetivo: 5, pregunta: '¿Qué medicamentos obligan a revisar la fórmula?', respuesta: 'Ritonavir, ketoconazol e itraconazol. Frenan la eliminación de varios corticoides inhalados y pueden causar efectos en todo el cuerpo.' },
    { objetivo: 5, pregunta: '¿Qué le dices a una familia que teme por la estatura?', respuesta: 'Que el efecto existe y es pequeño, cerca de un centímetro en la talla adulta; que aparece al comienzo y no se acumula; y que se controla midiendo y usando la dosis más baja que funcione.' },
  ],
  resumen: [
    'El corticoide inhalado apaga genes de inflamación. Protege, pero no se siente el primer día.',
    'En el asma es la base: se puede bajar, no se bota.',
    'En la EPOC es para algunos: crisis frecuentes y eosinófilos altos, pesando la neumonía.',
    'La ronquera tiene arreglo: cámara, aire lento, enjuagar y escupir. Si sigue, se consulta.',
    'Con ritonavir o ciertos antifúngicos, una dosis normal puede volverse enorme.',
  ],
  referencias: [BARNES, GOLD, PU, TIRUNEH, SUISSA, BEASLEY, GINA, IMPACT, WISDOM, CHALMERS, PINTO, KIAKOJURI, KEW, KELLY],
  keywords: ['corticoides inhalados', 'budesonida', 'fluticasona', 'candidiasis oral', 'neumonía en EPOC', 'eosinófilos', 'ritonavir fluticasona'],
};
