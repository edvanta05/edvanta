/**
 * El caso de Romelia, el de Policarpo y el de Plutarco son ficticios.
 *
 * Fuentes abiertas el 22-dic-2026:
 *   texto completo: resumen ejecutivo de GINA 2026 (Reddel 2026);
 *   leídas en sus partes clave, en PubMed Central: revisión de GOLD 2026 (Cazzola
 *     2026), revisión de dispositivos (Yung 2026), LABA en EPOC (Tashkin 2010),
 *     depósito pulmonar (Usmani 2022) y salbutamol marcado (Usmani 2018).
 * Solo resumen: Usmani 2005, Usmani 2018 (errores críticos), Cates 2013 y
 *   Stephenson 2011.
 *
 * GINA y GOLD 2026 no se abrieron en su página: lo que se dice de ellas sale de
 * esos dos artículos, uno firmado por el comité científico de GINA y otro que es
 * una revisión de autores externos sobre GOLD.
 *
 * Cálculos propios: 2 × 100 µg = 200 µg; 21 % de 200 = 42 µg; 52 % de 200 = 104 µg.
 * Los porcentajes vienen de estudios distintos (Yung, tabla 2): sirven para
 * entender el orden de magnitud, no para comparar marcas.
 *
 * Diferencia entre fuentes: Yung resume estudios donde las partículas de 1 a 5 µm
 * llegan a las vías pequeñas; Usmani 2005 midió más broncodilatación con las de
 * 6 µm. No se contradicen: una cosa es llegar lejos y otra abrir los bronquios.
 */
import { GOLD, TASHKIN, GINA, YUNG, USMANI05, USMANI22, USMANI18, CATES, ERRORES, STEPHENSON } from './fuentes.mjs';

export default {
  titulo: 'Introducción a la unidad: familias de medicamentos y vía inhalada',
  estiloCitas: 'vancouver',
  duracion: 25,
  bienvenida: { texto: 'Te damos la bienvenida a la segunda unidad del Curso de Farmacoterapia del Asma y la EPOC. Hasta aquí hablamos de la enfermedad; ahora vamos a abrir la bolsa de los inhaladores. Hay azules, morados, verdes, redondos y con forma de cohete. Al terminar vas a poder ponerlos en fila sobre una mesa y decir qué hace cada uno, sin mirar el color.' },
  objetivo: 'El objetivo de esta clase es que reconozcas las familias de medicamentos del asma y la EPOC, que entiendas qué le pasa a la dosis entre la boca y el bronquio, y que sepas detectar una bolsa con inhaladores repetidos.',
  gancho: {
    titulo: 'Cuatro inhaladores en una bolsa de semillas',
    texto: 'Romelia cultiva hortensias en La Ceja. Tiene cincuenta y un años, asma desde niña y las botas todavía mojadas. Vacía sobre tu mostrador una bolsa de semillas. Caen cuatro inhaladores. Uno de salbutamol. Uno de salmeterol con fluticasona. Uno de budesonida con formoterol. Uno de tiotropio. «Me los han ido dando», dice. «Uno en urgencias, otro en el control, otro cuando fui a Medellín. Yo uso todos, porque nadie me dijo que dejara ninguno». Luego baja la voz: «¿No serán muchos venenos para una sola mata?».',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/capacitacion-de-equipo-de-farmacia.webp', ancho: 1440, alto: 811,
      alt: 'Un farmacéutico de bata blanca muestra un envase a cinco compañeros del servicio que lo escuchan junto al mostrador.',
      pie: 'Antes de enseñarle a alguien a usar un inhalador, el equipo tiene que saber a qué familia pertenece.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/deposito-pulmonar-y-ventilacion.webp', ancho: 788, alto: 572,
      alt: 'Dos imágenes de medicina nuclear del tórax de una persona sana. En la primera, puntos dispersos en los pulmones y una mancha brillante que baja hacia el estómago. En la segunda, los dos pulmones se ven llenos.',
      pie: 'La misma persona sana, vista dos veces. A la derecha, un gas que llena todo el pulmón. A la izquierda, un medicamento inhalado con marca radiactiva: apenas una nube tenue en los pulmones, y un brillo que baja por el esófago hacia el estómago. Ese brillo es la parte que se tragó.',
      credito: { fuente: 'Usmani OS, Baldi S, Warren S, et al. J Aerosol Med Pulm Drug Deliv. 2022;35(4):179–85, figura 1', url: 'https://doi.org/10.1089/jamp.2021.0046', licencia: 'CC BY 4.0', cambios: 'Recorte: solo los paneles A y B, de la persona sana.' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/particulas-de-salbutamol-en-pulmon.webp', ancho: 567, alto: 293,
      alt: 'Tres imágenes del tórax de una misma persona después de inhalar salbutamol marcado: con partículas de 1,5 micrómetros, de 6 micrómetros y con nebulizador.',
      pie: 'Salbutamol marcado en una misma persona. Primero, con partículas de 1,5 micrómetros: el color ocupa los pulmones. Después, con partículas de 6: brilla la garganta y el centro del pecho. La última es con nebulizador. Esta persona no tenía asma ni EPOC, sino fibrosis pulmonar; la imagen sirve para ver el efecto del tamaño, no para calcular dosis [7].',
      credito: { fuente: 'Usmani OS, Biddiscombe MF, Yang S, et al. Respir Res. 2018;19:25, figura 2', url: 'https://doi.org/10.1186/s12931-018-0732-0', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si riegas una planta con una gota enorme o con una niebla finísima, ¿a dónde va a parar el agua en cada caso?',
      respuesta: 'La gota grande cae en la primera hoja que encuentra. La niebla muy fina flota y se va con el viento. Con el medicamento inhalado pasa algo parecido.',
    },
    {
      pregunta: 'De una inhalación de aerosol, ¿cuánto crees que llega al pulmón: casi todo, la mitad o cerca de la quinta parte?',
      respuesta: 'En los estudios con el aerosol clásico, sin cámara, cerca de la quinta parte. El resto queda en el aparato, en la boca y en la garganta.',
    },
  ],
  objetivos: [
    'Agrupar los medicamentos del asma y la EPOC en broncodilatadores y antiinflamatorios, y decir qué hace cada familia.',
    'Explicar por qué se prefiere la vía inhalada y qué parte de la dosis llega al pulmón.',
    'Relacionar el tamaño de la partícula y la velocidad del aire con el lugar donde cae el medicamento.',
    'Comparar lo que exige cada tipo de inhalador a quien lo usa.',
    'Detectar familias repetidas en una bolsa de inhaladores y decidir a quién avisar.',
  ],
  conceptos: [
    { icono: 'Wind', termino: 'Broncodilatador', definicion: 'Relaja el músculo que rodea el bronquio y lo abre. No apaga la inflamación. Hay dos familias: agonistas beta-2 y antimuscarínicos [1,2].' },
    { icono: 'Flame', termino: 'Antiinflamatorio inhalado', definicion: 'En la práctica, el corticoide inhalado. Reduce la inflamación de la pared del bronquio. GINA 2026 pide que toda persona con asma reciba un tratamiento que lo contenga [3].' },
    { icono: 'Clock', termino: 'Acción corta y acción larga', definicion: 'Los de acción corta duran entre cuatro y seis horas y se usan para aliviar. Los de acción larga duran doce horas o más y se usan todos los días [2].' },
    { icono: 'Target', termino: 'Depósito pulmonar', definicion: 'La parte de la dosis que de verdad queda en el pulmón. Cambia con el aparato, con el tamaño de la partícula y con la forma de aspirar [4,5].' },
  ],
  mapa: {
    centro: 'La bolsa de inhaladores',
    ramas: [
      { titulo: 'Abrir', icono: 'Wind', nodos: ['Agonistas beta-2: SABA y LABA', 'Antimuscarínicos: SAMA y LAMA'] },
      { titulo: 'Desinflamar', icono: 'Flame', nodos: ['Corticoide inhalado', 'Montelukast, menos eficaz'] },
      { titulo: 'El camino', icono: 'Route', nodos: ['Una parte llega al pulmón', 'Otra se queda en la garganta', 'El tamaño y la velocidad deciden'] },
      { titulo: 'El aparato', icono: 'Target', nodos: ['Aerosol: coordinar', 'Polvo seco: aspirar fuerte', 'Niebla fina: despacio'] },
      { titulo: 'La revisión', icono: 'Search', nodos: ['¿Familia repetida?', '¿Quién formuló cada uno?', 'Avisar antes de quitar'] },
    ],
  },
  secciones: [
    {
      titulo: 'Dos trabajos distintos',
      parrafos: [
        'Un bronquio enfermo se cierra por dos razones. El músculo que lo rodea se aprieta, como una manguera pisada. Y la pared se hincha y se llena de moco. De ahí salen los dos trabajos que puede hacer un medicamento: soltar el músculo o calmar la inflamación.',
        '**Los broncodilatadores abren; los antiinflamatorios desinflaman.** Parece un detalle de clasificación, pero explica casi todos los errores que vas a ver en el mostrador. Lo que abre se siente en minutos. Lo que desinflama no se siente ese día. Por eso la gente se encariña con el primero y abandona el segundo.',
        'La diferencia pesa más en una enfermedad que en la otra. Dos documentos mandan aquí: GINA, la estrategia mundial del asma, y GOLD, la de la EPOC. En esta unidad los citamos por dos artículos abiertos de 2026: el resumen ejecutivo de GINA y una revisión del documento de GOLD.',
        'En el asma, GINA pide desde el primer escalón un tratamiento que lleve corticoide inhalado, y desaconseja tratarla solo con un broncodilatador de acción corta [3]. En la EPOC es casi al revés: la base son los broncodilatadores de acción larga, y el corticoide se reserva para algunas personas [1].',
        'Guarda esa frase, porque ordena toda la unidad. **En el asma nunca falta el antiinflamatorio. En la EPOC nunca falta el broncodilatador.**',
      ],
    },
    {
      titulo: 'Los apellidos de cada familia',
      parrafos: [
        'Hay dos maneras de soltar el músculo. La primera es oprimir el botón que lo relaja, el receptor beta-2. Eso hacen el salbutamol, el formoterol y el salmeterol. La segunda es quitar la mano que lo aprieta, la acetilcolina, que actúa sobre el receptor muscarínico. Eso hacen el ipratropio y el tiotropio.',
        'Cada camino tiene una versión corta y una larga. A los agonistas beta-2 de acción corta les dicen SABA, y a los de acción larga, LABA. A los antimuscarínicos de acción corta, SAMA, y a los de acción larga, LAMA. Son siglas en inglés. Cuando las veas en una fórmula, traduce: qué botón tocan y cuánto duran.',
        'La duración define el oficio. El salbutamol empieza a actuar en unos cinco minutos y dura de cuatro a seis horas [2]. Sirve para apagar un ahogo. El salmeterol dura doce horas, pero en la EPOC tardó cerca de dos horas en alcanzar un efecto claro [2]. Sirve para sostener, no para rescatar.',
        'El formoterol es el raro de la familia. Dura doce horas y empieza en menos de cinco minutos [2]. Esa mezcla le abrió una puerta que no tiene ningún otro de acción larga: combinado con un corticoide, también puede usarse como rescate en el asma [3].',
        'Del lado de los antiinflamatorios manda el corticoide inhalado. El montelukast también actúa sobre la inflamación, por otro camino y con menos fuerza, y GINA pide advertir sobre sus efectos en el ánimo y el sueño [3]. Cada uno tendrá su propia clase.',
      ],
    },
    {
      titulo: 'Por qué se inhala y no se traga',
      parrafos: [
        'Romelia no fumiga todo el potrero para curar una mata. Va con el atomizador hasta la hoja enferma. La vía inhalada tiene esa misma lógica: llevar una cantidad pequeña al sitio que la necesita y dejar tranquilo al resto del cuerpo.',
        'Funciona, pero con un desperdicio que sorprende. Con el aerosol clásico, cerca del veintiuno por ciento de la dosis llega a los pulmones, y más de la mitad se queda en otras partes del cuerpo [4]. En otro estudio con un aerosol de partículas muy finas, personas sanas y personas con asma dejaron en el pulmón más o menos una cuarta parte. Alrededor del sesenta por ciento quedó en la boca, la garganta o el estómago [6].',
        '¿Entonces la dosis está mal calculada? No. Los microgramos de la caja ya cuentan con esa pérdida. El problema aparece cuando la técnica es mala y la pérdida crece. **La persona cumple con la fórmula, pero su pulmón no se entera.**',
        'Lo que se queda en la garganta tampoco es inocente. Si es corticoide, puede dejar ronquera y hongos. Si es un agonista beta-2, una parte pasa a la sangre y hace temblar las manos. Por eso GINA desaconseja los broncodilatadores en jarabe o en tableta: hacen el recorrido más largo para llegar al mismo sitio [3].',
      ],
    },
    {
      titulo: 'La gota correcta',
      parrafos: [
        'Vuelve al riego. Una partícula grande, de más de cinco micrómetros, viaja con tanto impulso que no alcanza a doblar la curva de la garganta. Se estrella ahí. Una de entre uno y cinco sigue la corriente y se asienta en las vías pequeñas. Una de menos de uno puede llegar al fondo, o salir otra vez con el aire que exhalas [4].',
        'Un experimento muy elegante lo midió en doce personas con asma. Les dieron salbutamol en partículas de tres tamaños. Con las más pequeñas, quince de cada cien partes quedaron en la garganta. Con las más grandes, cuarenta y tres [5].',
        'Y aquí viene la sorpresa. Las grandes, las que más se perdían, fueron las que más abrieron el bronquio [5]. ¿Cómo puede ser? Porque el músculo que se aprieta está en los tubos medianos y grandes, no en el último alvéolo. Más lejos no siempre es mejor. Depende de dónde esté el blanco.',
        'Ese mismo estudio dejó una lección que puedes enseñar hoy. Cuando las personas aspiraron más rápido, llegó menos al pulmón y se quedó más en la garganta, sobre todo con las partículas grandes [5]. **Con un aerosol, despacio y profundo.** Quien aspira como si apagara una vela al revés está pintándose la garganta.',
      ],
    },
    {
      titulo: 'Cada aparato pide una respiración distinta',
      parrafos: [
        'El inhalador de aerosol dispara solo. La persona tiene que oprimir y aspirar al mismo tiempo, y ahí fallan muchas manos y muchas memorias. La cámara espaciadora resuelve ese momento: retiene la nube, la frena y deja las gotas gruesas en sus paredes. En los estudios, con cámara llegó al pulmón cerca de la mitad de la dosis [4].',
        'El de polvo seco no dispara nada. El polvo sale si la persona lo arranca con su propia fuerza. Pide una aspiración rápida y firme, que suele estar entre treinta y sesenta litros por minuto según el aparato [4]. O sea, lo contrario del aerosol. En plena crisis, esa fuerza puede faltar.',
        'El de niebla fina suelta una nube lenta que da tiempo de aspirar sin afán. Y el nebulizador solo pide respirar tranquilo, aunque pierde muchísimo en el camino. Muchas familias creen que es «el fuerte». No es así: en treinta y nueve ensayos de crisis de asma, el aerosol con cámara sirvió igual que nebulizar, y los niños salieron antes de urgencias [8].',
        'Ningún aparato es el mejor por sí solo. Bien usados, sirven todos [4]. Lo que hace daño es el error: una revisión de más de cien publicaciones encontró que equivocarse con el inhalador se asocia con más crisis [9]. **El mejor inhalador es el que esa persona sabe y puede usar.**',
      ],
    },
    {
      titulo: 'La bolsa, puesta en fila',
      parrafos: [
        'Volvamos a La Ceja. Pones los cuatro inhaladores en fila y lees los nombres en voz alta. «Doña Romelia, ayúdeme a ver qué mata riega cada uno». El salbutamol abre rápido. El tiotropio abre por el otro camino. El de salmeterol con fluticasona abre largo y desinflama. El de budesonida con formoterol también abre largo y también desinflama.',
        'Ella lo ve antes de que se lo digas. «Estos dos hacen lo mismo». Sí. Tiene **dos agonistas beta-2 de acción larga y dos corticoides**, todos los días, por accidente. Y si usara el de budesonida como rescate, tampoco serviría: GINA pide no hacerlo en quien recibe otra combinación de acción larga, porque nadie ha probado que sea seguro ni eficaz [3].',
        'Ahora, lo que no haces. No le quitas ninguno por tu cuenta. No sabes cuál quería dejar el neumólogo, y suspender el que no era la deja sin corticoide. Anotas nombre, dosis, fecha y quién lo formuló. Luego llamas.',
        'El médico contesta desde el hospital del pueblo. La idea era cambiar el morado por el nuevo, no sumarlos. Lo escribe en la fórmula y deja claro cuál se suspende. El tiotropio también lo revisará en el control de la otra semana.',
        'Romelia guarda en la bolsa los que siguen y te deja el que sobra. «Entonces no era veneno», dice desde la puerta. «Era que estaban regando dos veces».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Un bronquio cerrado y las cuatro maneras de ayudarlo',
      alt: 'Esquema: un bronquio estrecho por músculo apretado e inflamación. Los agonistas beta-2 y los antimuscarínicos abren; el corticoide inhalado y el montelukast actúan sobre la inflamación.',
      origen: 'Bronquio estrecho: músculo apretado y pared inflamada',
      nodos: [
        { dibujo: 'musculo', titulo: 'Agonista beta-2', efecto: 'Activa la relajación', texto: 'Salbutamol, corto. Formoterol y salmeterol, largos.', tono: 'bien' },
        { dibujo: 'pulmon', titulo: 'Antimuscarínico', efecto: 'Bloquea la orden de apretar', texto: 'Ipratropio, corto. Tiotropio, largo.', tono: 'bien' },
        { dibujo: 'celula', titulo: 'Corticoide inhalado', efecto: 'Baja la inflamación', texto: 'Budesonida, fluticasona, beclometasona. No se siente el primer día.', tono: 'normal' },
        { dibujo: 'comprimido', titulo: 'Montelukast', efecto: 'Bloquea una sola señal de inflamación', texto: 'Tableta. Menos eficaz que el corticoide inhalado.', tono: 'alerta' },
      ],
      resultado: 'Abrir alivia hoy. Desinflamar evita la crisis del mes que viene.',
    },
    {
      tipo: 'tabla', despuesDe: 2, titulo: 'Las siglas, traducidas',
      alt: 'Tabla con las familias SABA, SAMA, LABA, LAMA y corticoide inhalado: qué hacen, ejemplos y para qué se usan.',
      columnas: ['Sigla', 'Qué es', 'Ejemplos', 'Oficio principal'],
      filas: [
        ['SABA', 'Agonista beta-2 de acción corta', 'Salbutamol, terbutalina', 'Aliviar'],
        ['SAMA', 'Antimuscarínico de acción corta', 'Ipratropio', 'Aliviar; sumar en crisis graves'],
        ['LABA', 'Agonista beta-2 de acción larga', 'Formoterol, salmeterol, indacaterol, vilanterol', 'Sostener. En asma, nunca sin corticoide'],
        ['LAMA', 'Antimuscarínico de acción larga', 'Tiotropio, umeclidinio, glicopirronio', 'Sostener, sobre todo en EPOC'],
        ['ICS', 'Corticoide inhalado', 'Budesonida, fluticasona, beclometasona', 'Desinflamar. Base del asma; en EPOC, para algunos'],
      ],
      nota: 'Los nombres ayudan: casi todos los agonistas beta-2 terminan en «-terol» y casi todos los antimuscarínicos, en «-ropio» o «-nio».',
      fuente: 'Elaboración propia con datos de Reddel 2026, Cazzola 2026 y Tashkin 2010.',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Qué parte de la dosis llega al pulmón',
      alt: 'Gráfico de barras del depósito pulmonar: nebulizador de chorro 3 %, aerosol 21 %, aerosol con cámara 52 %.',
      eje: 'Porcentaje de la dosis que queda en el pulmón',
      barras: [
        { etiqueta: 'Nebulizador de chorro', valor: 3, rotulo: '3 %', tono: 'alerta' },
        { etiqueta: 'Aerosol clásico, sin cámara', valor: 21, rotulo: '21 %', tono: 'normal' },
        { etiqueta: 'Aerosol con cámara de válvula', valor: 52, rotulo: '52 %', tono: 'bien' },
      ],
      nota: 'Son estudios distintos, con métodos distintos. Muestran un orden de magnitud. No sirven para decir que un aparato rinde exactamente tantas veces más que otro. El nebulizador compensa la pérdida porque se le pone una dosis mucho mayor.',
      fuente: 'Yung K, Cheng SL. Biomedicines. 2026;14(10):2184, tabla 2.',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Cuánto se queda en la garganta según el tamaño de la partícula',
      alt: 'Gráfico de barras: con partículas de 1,5 micrómetros queda en la garganta 15 % de la dosis; con 3 micrómetros, 31 %; con 6 micrómetros, 43 %.',
      eje: 'Porcentaje de la dosis en boca y garganta',
      barras: [
        { etiqueta: '1,5 micrómetros', valor: 15, rotulo: '15 %', tono: 'bien' },
        { etiqueta: '3 micrómetros', valor: 31, rotulo: '31 %', tono: 'normal' },
        { etiqueta: '6 micrómetros', valor: 43, rotulo: '43 %', tono: 'alerta' },
      ],
      nota: 'Doce personas con asma, con salbutamol. Con 6 micrómetros quedó más en la garganta y aun así el bronquio se abrió más, porque el músculo está en las vías medianas y grandes.',
      fuente: 'Usmani OS, et al. Am J Respir Crit Care Med. 2005;172(12):1497-504.',
    },
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Lo que cada aparato le pide a la persona',
      alt: 'Tabla que compara el aerosol, el aerosol con cámara, el polvo seco, la niebla fina y el nebulizador: cómo se aspira y qué falla con más frecuencia.',
      columnas: ['Aparato', 'Cómo se aspira', 'Dónde se falla', 'Qué revisar'],
      filas: [
        ['Aerosol solo', 'Lento y profundo, al tiempo con el disparo', 'Disparar antes o después de aspirar', '¿Agitó justo antes de cada disparo?'],
        ['Aerosol con cámara', 'Lento; una respiración con pausa, o varias tranquilas si hay ahogo', 'Varios disparos en la cámara de una vez', '¿Un disparo cada vez?'],
        ['Polvo seco', 'Rápido y con fuerza', 'Soplar dentro o aspirar suave', '¿Tiene fuerza? ¿Lo guarda seco?'],
        ['Niebla fina', 'Lento y profundo', 'No preparar bien la dosis', '¿Sabe cargarlo?'],
        ['Nebulizador', 'Respirar tranquilo', 'Creer que es más potente', '¿De verdad lo necesita?'],
      ],
      nota: 'Quien combina un aerosol y un polvo seco debe aprender dos respiraciones contrarias. Es una fuente frecuente de errores.',
      fuente: 'Elaboración propia con datos de Yung 2026 y Reddel 2026.',
    },
    {
      tipo: 'clave', despuesDe: 6, variante: 'alerta', titulo: 'Dos inhaladores pueden ser el mismo medicamento',
      texto: 'Busca siempre las terminaciones. Dos «-terol» de acción larga, dos corticoides o dos antimuscarínicos en la misma bolsa son una duplicidad hasta que quien formula diga lo contrario. Avisa antes de retirar: el que sobra puede ser el único que lleva corticoide.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'Una persona con asma dice: «El azul me sirve y el naranja no me hace nada, así que lo dejé». El azul es salbutamol; el naranja, beclometasona. ¿Qué le explicas?',
      opciones: [
        { texto: 'Que el naranja actúa sobre la inflamación y por eso no se siente el mismo día.', correcta: true, retro: 'Eso es. Lo que abre se nota en minutos; lo que desinflama se nota en las crisis que no llegan.' },
        { texto: 'Que el naranja es un broncodilatador más lento y hay que esperar dos horas.', correcta: false, retro: 'La beclometasona no abre el bronquio. Es un corticoide: trabaja sobre la inflamación.' },
        { texto: 'Que si no siente alivio puede duplicar el azul y dejar el naranja por ahora.', correcta: false, retro: 'Eso la dejaría solo con el alivio, justo lo que GINA pide evitar en el asma.' },
      ],
    },
    {
      despuesDe: 4, objetivo: [2, 3],
      pregunta: 'Un señor usa bien su aerosol, pero aspira muy rápido, «para que entre todo». ¿Qué es lo más probable?',
      opciones: [
        { texto: 'Que le llegue más medicamento al pulmón, porque empuja con más fuerza.', correcta: false, retro: 'Pasa lo contrario. Con más velocidad, las partículas grandes no doblan la curva de la garganta.' },
        { texto: 'Que no cambie nada, porque el envase siempre entrega la misma dosis.', correcta: false, retro: 'La dosis que sale es la misma. La que llega al pulmón, no.' },
        { texto: 'Que se quede más en la garganta y llegue menos al pulmón.', correcta: true, retro: 'Así lo midieron en doce personas con asma. Con aerosol, la aspiración va lenta y profunda.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: 'Policarpo, de ochenta y dos años, tiene artritis en las manos y EPOC. No logra oprimir el aerosol y aspirar a la vez. ¿Qué pregunta ayuda más a elegir?',
      opciones: [
        { texto: '¿Qué color de inhalador recuerda mejor?', correcta: false, retro: 'El color ayuda a no confundirlos, pero no resuelve la coordinación.' },
        { texto: '¿Puede aspirar con fuerza y tiene quien le ayude con una cámara?', correcta: true, retro: 'Con esas dos respuestas sabes si le sirve un polvo seco o un aerosol con cámara, y puedes proponerlo a quien formula.' },
        { texto: '¿Prefiere que le nebulicen todos los días en la clínica?', correcta: false, retro: 'El nebulizador no es más eficaz que el aerosol con cámara, y depender de la clínica complica el tratamiento diario.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Mira la ficha del salbutamol', texto: 'Compárala con lo que acabas de leer: a qué familia pertenece, cuándo empieza y cuánto dura.', boton: 'Ver salbutamol', ruta: '/vademecum/salbutamol' },
    { titulo: 'Practica con un paciente', texto: 'Resuelve el caso clínico de EPOC y clasifica cada inhalador por familia antes de contestar.', boton: 'Ir al caso de EPOC', ruta: '/casos-clinicos/epoc' },
  ],
  ejemploResuelto: {
    titulo: '¿Cuánto salbutamol llega de verdad?',
    enunciado: 'Una estudiante te pregunta cuánto medicamento alcanza el pulmón cuando alguien se aplica dos inhalaciones de salbutamol de 100 microgramos. Quiere comparar el aerosol solo con el aerosol usado con cámara.',
    pasos: [
      { titulo: 'Calcula lo que sale', accion: 'Dos inhalaciones de 100 microgramos son 200 microgramos.', porque: 'Todo porcentaje necesita un total. Aquí es la dosis nominal, la que dice la caja.' },
      { titulo: 'Aplica el depósito sin cámara', accion: '21 % de 200 son 42 microgramos.', porque: 'Es el valor que la revisión recoge para el aerosol clásico. Los otros 158 no llegaron al pulmón.' },
      { titulo: 'Aplica el depósito con cámara', accion: '52 % de 200 son 104 microgramos.', porque: 'La cámara frena la nube y retiene las gotas gruesas.' },
      { titulo: 'Pon el freno', accion: 'Aclara que las dos cifras vienen de estudios diferentes y no se pueden restar como si fueran del mismo experimento.', porque: 'Un cálculo correcto con datos que no son comparables lleva a una conclusión falsa.' },
    ],
    conclusion: 'La cámara puede cambiar mucho lo que llega. Eso no significa que haya que duplicar la dosis de quien no la usa: significa que vale la pena conseguirle una y enseñarle.',
  },
  practica: {
    titulo: 'La bolsa de Plutarco',
    objetivo: 5,
    enunciado: 'Plutarco tiene sesenta y nueve años, EPOC y la próstata grande. Fue bibliotecario en Tunja. Trae tres inhaladores: indacaterol con glicopirronio, una vez al día; tiotropio, una vez al día; e ipratropio, que usa cuatro veces al día «porque siempre lo he usado». Te cuenta que desde hace un mes orina con dificultad.',
    preguntas: [
      '¿A qué familia pertenece cada componente?',
      '¿Qué familia está repetida y cuántas veces?',
      '¿Qué relación puede tener con la dificultad para orinar?',
      '¿Qué haces hoy y qué no haces?',
    ],
    pistas: [
      'El primer inhalador tiene dos componentes. Sepáralos.',
      'Fíjate en las terminaciones «-ropio» y «-nio».',
      'Piensa en lo que hace la acetilcolina en la vejiga.',
    ],
    solucion: [
      'Indacaterol es un LABA. Glicopirronio y tiotropio son LAMA. Ipratropio es un SAMA. Hay tres antimuscarínicos a la vez.',
      'En la vejiga, la acetilcolina ayuda a vaciar. Si se bloquea, orinar cuesta más, y la próstata grande lo empeora. En un estudio de Canadá, usar juntos un antimuscarínico corto y uno largo se asoció con más retención urinaria aguda que usar uno solo [10].',
      'Hoy llamas a quien formula. Le describes la repetición y el síntoma, y preguntas cuál debe quedar. Si Plutarco no puede orinar o tiene dolor en el bajo vientre, va a urgencias.',
      'No le suspendes por tu cuenta el broncodilatador de base ni le recomiendas que aguante.',
    ],
  },
  caso: {
    titulo: 'Un rescate que no combina',
    objetivo: 5,
    contexto: 'Una mujer de treinta y cuatro años, con asma, recibe todos los días vilanterol con fluticasona. En un viaje le regalaron un inhalador de budesonida con formoterol y le dijeron que «ese nuevo sirve para todo». Quiere usarlo como rescate y botar el salbutamol.',
    pregunta: '¿Qué respuesta la protege mejor?',
    opciones: [
      { texto: 'Que lo use: el formoterol empieza rápido y lleva corticoide, así que es superior al salbutamol.', correcta: false, retro: 'El razonamiento suena bien, pero GINA pide no usarlo como rescate en quien recibe otra combinación de acción larga: no hay pruebas de que sea eficaz ni seguro.' },
      { texto: 'Que guarde el salbutamol para el rescate y consulte si conviene pasar a un solo esquema.', correcta: true, retro: 'Correcto. Con vilanterol y fluticasona, el rescate sigue siendo el de acción corta. Si el médico quiere un esquema con formoterol, cambia los dos inhaladores, no uno.' },
      { texto: 'Que use los dos cada día y deje el salbutamol solo para las noches difíciles.', correcta: false, retro: 'Tendría dos agonistas beta-2 de acción larga y dos corticoides a diario. Es la bolsa de Romelia otra vez.' },
    ],
  },
  errores: [
    { error: 'Clasificar los inhaladores por el color.', correccion: 'El color cambia con el fabricante. Clasifica por el principio activo y por la terminación del nombre.' },
    { error: 'Creer que el nebulizador es el tratamiento fuerte.', correccion: 'En crisis de asma, el aerosol con cámara dio resultados parecidos en adultos y niños [8].' },
    { error: 'Enseñar la misma aspiración para todos.', correccion: 'Aerosol: lento y profundo. Polvo seco: rápido y con fuerza. Si la persona usa los dos, pídele que te muestre los dos.' },
    { error: 'Pasar por alto dos antimuscarínicos porque «son de la próstata del señor».', correccion: 'Juntar uno corto y uno largo se asoció con más retención urinaria aguda que usar uno solo [10]. Se avisa a quien formula antes de retirar.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué diferencia hay entre abrir el bronquio y desinflamarlo?', respuesta: 'Abrir es relajar el músculo: se siente en minutos y lo hacen los broncodilatadores. Desinflamar es bajar la inflamación de la pared: no se siente ese día y lo hace, sobre todo, el corticoide inhalado.' },
    { objetivo: 1, pregunta: '¿Cuál es la base del tratamiento en el asma y cuál en la EPOC?', respuesta: 'En el asma, un tratamiento que contenga corticoide inhalado. En la EPOC, los broncodilatadores de acción larga; el corticoide se reserva para algunas personas.' },
    { objetivo: 2, pregunta: '¿Por qué se prefiere inhalar en vez de tragar?', respuesta: 'Porque una dosis pequeña llega directamente al bronquio y el resto del cuerpo recibe menos. Aun así, con un aerosol sin cámara solo cerca de la quinta parte alcanza el pulmón.' },
    { objetivo: 3, pregunta: '¿Qué pasa con una partícula de más de cinco micrómetros?', respuesta: 'Tiende a estrellarse en la garganta y en las vías grandes, más todavía si se aspira rápido.' },
    { objetivo: 4, pregunta: '¿En qué se oponen la técnica del aerosol y la del polvo seco?', respuesta: 'El aerosol pide una aspiración lenta y coordinada con el disparo. El polvo seco pide una aspiración rápida y con fuerza, porque el aire de la persona es el que arrastra el polvo.' },
    { objetivo: 5, pregunta: '¿Qué buscas cuando alguien vacía su bolsa de inhaladores?', respuesta: 'Familias repetidas: dos agonistas beta-2 de acción larga, dos corticoides o dos antimuscarínicos. Luego averiguas quién formuló cada uno y avisas.' },
  ],
  resumen: [
    'Los broncodilatadores abren y se sienten; los antiinflamatorios desinflaman y casi no se sienten.',
    'En el asma nunca debe faltar el corticoide inhalado. En la EPOC, la base son los broncodilatadores de acción larga.',
    'Solo una parte de la dosis llega al pulmón. La técnica, la cámara y la velocidad deciden cuánta.',
    'Aerosol: lento y profundo. Polvo seco: rápido y con fuerza.',
    'Ante dos inhaladores de la misma familia, avisa primero a quien formula y después se retira el que sobra.',
  ],
  referencias: [GOLD, TASHKIN, GINA, YUNG, USMANI05, USMANI22, USMANI18, CATES, ERRORES, STEPHENSON],
  keywords: ['familias de inhaladores', 'vía inhalada', 'SABA SAMA LABA LAMA', 'depósito pulmonar', 'cámara espaciadora', 'duplicidad terapéutica'],
};
