/**
 * Don Custodio y las demás personas de los ejercicios son ficticios. Sus exámenes se
 * construyeron para que coincidan con las cifras de los artículos citados.
 *
 * Fuentes abiertas el 22-dic-2026, en PubMed y PubMed Central:
 *   texto completo: caso de cáncer de pulmón con enfisema (Wu 2024), caso de dedos en
 *     palillo de tambor (Koliakos 2023) y cortes GOLD 1 a 4 (Nishimura 2024).
 *   leídos en sus partes clave: GOLD 2026 (Cazzola), GOLD 2023 (Agustí) e insuficiencia
 *     cardíaca y EPOC (Cuthbert 2022).
 * Solo resumen: Lung Health Study (Anthonisen 2005) y metanálisis del farmacéutico
 * (Jia 2020).
 *
 * El informe original de GOLD 2026 no se pudo abrir; se cita la revisión de Cazzola.
 *
 * Donde hay discusión:
 *   - Triple terapia inicial en el grupo E con 300 eosinófilos o más: GOLD la presenta
 *     como opción, no como obligación. La clase la deja en manos del médico.
 *   - Propranolol en EPOC: los cardioselectivos se toleran bien en la mayoría; los no
 *     selectivos bajan más el VEF1. No es una prohibición absoluta.
 *   - Tomografía de tamizaje en EPOC por tabaco: GOLD 2023 la recomienda como a la
 *     población general. En este caso no es tamizaje: hay síntomas de alarma.
 *
 * Cálculos propios: 30 cigarrillos al día × 30 años ÷ 20 = 45 paquetes-año.
 * 1,42 ÷ 2,58 = 0,55. 1,42 ÷ 2,73 = 52 %. 1,34 a 1,42 L = +80 mL, 6,0 %.
 * 6 ÷ 71 kg = 8,5 %. 1,05 ÷ 2,30 = 0,46; 1,05 ÷ 2,28 = 46 %. 1,68 ÷ 2,55 = 0,66.
 */
import { GOLD26, GOLD23, NISHIMURA, CUTHBERT, DEDOS, NODULO, ANTHONISEN, JIA } from './fuentes.mjs';

export default {
  titulo: 'Caso: adulto exfumador con disnea y espirometría obstructiva',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Te damos la bienvenida al Curso de Farmacoterapia del Asma y la EPOC. Con esta clase se cierra la primera unidad, y la vamos a cerrar atendiendo a alguien. Trae lo que ya sabes: la relación de la espirometría, los grupos A, B y E, y las preguntas del mostrador. Hoy todo eso llega junto, desordenado y con afán.' },
  objetivo: 'El objetivo de esta clase es que ordenes la historia de una persona con EPOC, encuentres el medicamento que le estorba y no dejes pasar la señal que no es de la EPOC.',
  gancho: {
    titulo: 'Cuatro papeles y un señor que antes subía escaleras',
    texto: 'Don Custodio tiene sesenta y ocho años. Durante treinta proyectó películas en un teatro de Popayán, y durante esos treinta fumó en la cabina. Dejó el cigarrillo hace cuatro. Hoy lo trae su hija, con una bolsa de papeles: una espirometría, un examen de sangre, una fórmula de una cita prioritaria de mayo y otra de neurología. Vienen por el inhalador. «Mi papá ya no sube ni a su cuarto», dice ella. Él se ríe y se sienta. Cuando estira la mano para recibir la caja, le miras los dedos.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/publicos/profesionales.webp', ancho: 1000, alto: 667,
      alt: 'Un equipo de salud revisa junto la información de un paciente en una tableta.',
      pie: 'En la cita prioritaria, en neurología y en la farmacia, cada quien ve una parte. El trabajo de esta clase es poner las partes en orden y mirar qué sale.',
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/dedos-en-palillo-de-tambor.webp', ancho: 750, alto: 505,
      alt: 'Manos de un hombre con las puntas de los dedos ensanchadas y las uñas curvas.',
      pie: 'Las manos de un hombre de sesenta y tres años que había fumado sesenta paquetes-año. Mira las puntas: anchas, con la uña curva como un vidrio de reloj. Se llaman dedos en palillo de tambor. Consultó por dolor en las articulaciones y le encontraron un cáncer de pulmón que se pudo operar. No todos los dedos así son cáncer, pero siempre hay que buscar la causa.',
      credito: { fuente: 'Koliakos E, Chappalley D, Kalogiannis E, et al. Cureus. 2023;15(11):e48991, figura 1', url: 'https://doi.org/10.7759/cureus.48991', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/nodulo-en-pulmon-con-enfisema.webp', ancho: 640, alto: 394,
      alt: 'Tomografía de tórax con zonas oscuras de enfisema y un nódulo blanco en el pulmón izquierdo.',
      pie: 'Tomografía de una mujer de cincuenta y seis años que fumó mucho por treinta. El punto blanco es un cáncer de dos centímetros. Alrededor, las manchas oscuras son enfisema. Ella no sentía nada, y su espirometría era normal. Por eso ni sentirse bien ni soplar bien descartan un tumor.',
      credito: { fuente: 'Wu YS, Chen YT, Chuang JH, et al. Front Oncol. 2024;14:1281211, figura 1', url: 'https://doi.org/10.3389/fonc.2024.1281211', licencia: 'CC BY 4.0', cambios: 'Sin cambios en la figura; se convirtió a formato web.' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si te muestran un solo cuadro de una película, ¿sabes cómo va la historia?',
      respuesta: 'Sabes quién está y dónde. No sabes de dónde viene ni para dónde va. Una espirometría es un cuadro. La película la tienes que armar tú.',
    },
    {
      pregunta: '¿Qué le puede pasar a alguien que usa salbutamol y, a la vez, un medicamento que bloquea los receptores beta?',
      respuesta: 'Que uno empuje la puerta y el otro la sostenga cerrada. Piénsalo mientras lees la fórmula de neurología.',
    },
  ],
  objetivos: [
    'Confirmar o poner en duda una EPOC a partir de la historia y la espirometría.',
    'Clasificar la obstrucción y el grupo A, B o E de una persona concreta.',
    'Detectar un medicamento que empeora el bronquio y comunicarlo sin suspenderlo.',
    'Reconocer las señales de alarma que la EPOC no explica y remitir a tiempo.',
    'Escribir una remisión breve que otra persona pueda usar.',
  ],
  conceptos: [
    { icono: 'Gauge', termino: 'EPOC confirmada', definicion: 'Síntomas, una exposición que los explique y una relación VEF1/CVF menor de 0,70 después del broncodilatador [1].' },
    { icono: 'Layers', termino: 'Grupo E', definicion: 'Persona con una exacerbación moderada o grave, o más, en los últimos doce meses. Los síntomas del día no cambian esa letra [1].' },
    { icono: 'Lock', termino: 'Betabloqueador no selectivo', definicion: 'Bloquea también los receptores del bronquio. Baja el VEF1 unos 100 mL más que los que actúan sobre todo en el corazón [2].' },
    { icono: 'AlertTriangle', termino: 'Señal de alarma', definicion: 'Dato que la enfermedad conocida no explica: sangre en la flema, pérdida de peso sin buscarla, dedos en palillo de tambor.' },
  ],
  mapa: {
    centro: 'Don Custodio',
    ramas: [
      { titulo: 'Es EPOC', icono: 'Gauge', nodos: ['45 paquetes-año', 'Relación de 0,55', 'Sin asma en la historia'] },
      { titulo: 'Qué tanto', icono: 'BarChart3', nodos: ['GOLD 2', 'Muchos síntomas', 'Una crisis: grupo E'] },
      { titulo: 'Qué le estorba', icono: 'Lock', nodos: ['Propranolol', 'Frena al salbutamol', 'No se suspende solo'] },
      { titulo: 'Qué sobra', icono: 'AlertTriangle', nodos: ['Seis kilos menos', 'Dedos anchos', 'Imagen pronto'] },
      { titulo: 'Qué hago', icono: 'FileText', nodos: ['Una nota corta', 'Dos llamadas', 'Técnica y regreso'] },
    ],
  },
  secciones: [
    {
      titulo: 'Poner los cuadros en orden',
      parrafos: [
        'Don Custodio sabía de esto. Una película vieja se rompía en plena función, y él tenía que pegarla a oscuras, rápido, sin invertir los pedazos. «Si uno pega un cuadro al revés», cuenta, «el público no entiende por qué el muerto está saludando».',
        'Con sus papeles pasa lo mismo. Cada uno es cierto y ninguno cuenta la historia. Así que antes de entregar nada, los extiendes sobre el mostrador y preguntas las fechas.',
        'Salen en este orden. Hace seis años, ahogo en las lomas. Hace cuatro, dejó de fumar. **En abril, neurología le formuló propranolol para un temblor.** En mayo, una cita prioritaria: más ahogo, flema amarilla, prednisolona y antibiótico por cinco días. Eso ya cuenta como una exacerbación moderada [1]. En agosto, la espirometría. Y desde el mercado de octubre, los pantalones le quedan grandes.',
        'Ya se ve algo que ningún papel decía solo. Abril y mayo están pegados. Guárdalo. Primero hay que resolver lo más básico: si de verdad tiene lo que dicen que tiene.',
      ],
    },
    {
      titulo: 'Primera escena: ¿es EPOC?',
      parrafos: [
        'Tres piezas, como aprendiste. Los síntomas están: ahogo que avanza y flema todas las mañanas. La exposición también. Fumó treinta cigarrillos al día por treinta años. Son cuarenta y cinco paquetes-año, sin contar el encierro de la cabina.',
        'Falta el número. Después del broncodilatador botó 2,58 litros en total, y 1,42 en el primer segundo. La relación es 0,55. Está por debajo de 0,70. Y está por debajo de 0,60, así que no hace falta repetirla para creerle: es muy difícil que otro día suba tanto [3].',
        '¿Y si fuera asma? Subió ochenta mililitros con el broncodilatador, casi nada. Pero ya sabes que esa cuenta no separa a las dos [1]. La que separa es la historia. Le preguntas por su niñez. Nunca silbó, nunca tuvo rinitis, nadie en la familia. No tiene días buenos.',
        'Es EPOC, y con fundamento. Que haya dejado de fumar no borra lo anterior: el pulmón no se recupera hacia atrás. Lo que sí logró, y conviene decírselo, es bajarle la velocidad a la caída.',
      ],
    },
    {
      titulo: 'Segunda escena: qué tan grave y qué tan frágil',
      parrafos: [
        'Son dos preguntas, y cada una tiene su escala. La obstrucción: su VEF1 es el cincuenta y dos por ciento de lo esperado. Eso es GOLD 2, a un paso de GOLD 3 [4].',
        'La segunda mira la vida diaria. En el cuestionario CAAT marcó diecinueve; desde diez ya es mucho. Camina más despacio que la gente de su edad. Con eso sería del grupo B. **Pero en mayo tuvo una crisis con corticoide y antibiótico, y desde 2026 una sola basta: es del grupo E** [1].',
        '¿Qué cambia? El punto de partida. Para el grupo E, GOLD propone dos broncodilatadores de acción larga. Y si los eosinófilos están en trescientos o más, el médico puede considerar agregar desde el inicio un corticoide inhalado [1]. Los de don Custodio salieron en trescientos veinte. Es un solo examen, y ese valor se mueve. Conviene tener más de uno antes de casarse con él.',
        'Ahora mira la fórmula que trae: salbutamol cada seis horas y nada más. No es un error de nadie en particular. En mayo le resolvieron la crisis, y después ninguna cita juntó las piezas.',
      ],
    },
    {
      titulo: 'Tercera escena: el que sostiene la puerta',
      parrafos: [
        'Vuelve a abril. El propranolol funciona para el temblor. El problema es que es un betabloqueador que no distingue. Bloquea receptores en el corazón y también los del bronquio, que son los mismos que el salbutamol necesita para abrirlo.',
        'Por eso don Custodio dice que el inhalador «ya no le hace». No está gastado. Le están sosteniendo la puerta desde adentro. Los betabloqueadores de este tipo bajan el VEF1 unos cien mililitros más que los que actúan sobre todo en el corazón [2]. En alguien que solo saca 1,42 litros, se siente.',
        '¿Quiere decir que nadie con EPOC puede usar un betabloqueador? No, y este es un error frecuente. Los que actúan sobre todo en el corazón los tolera la mayoría, y a muchas personas con insuficiencia cardíaca les alargan la vida [2]. **La pregunta no es si es un betabloqueador, sino cuál es y para qué se lo dieron.** Aquí es uno no selectivo, y para algo que tiene otras salidas.',
        'No sabemos si causó la crisis de mayo. Coinciden, y eso alcanza para avisar, no para culpar. Tampoco se lo quitas tú. Un betabloqueador que se toma a diario no se suspende de golpe. Llamas a neurología hoy, con una frase: «tiene EPOC confirmada y desde el propranolol el salbutamol le alivia menos».',
      ],
    },
    {
      titulo: 'El cuadro que no es de esta película',
      parrafos: [
        'Hasta ahí todo calza. Ahogo, humo, obstrucción, crisis, un medicamento que estorba. Podrías entregar y despedirte. Pero quedan los pantalones grandes. Y los dedos.',
        'La hija dice que ha bajado seis kilos en tres meses. «Come igual». Y tú viste sus manos: las puntas anchas, las uñas curvas. Los médicos los llaman dedos en palillo de tambor. Le preguntas por la flema y duda. «A veces sale con un hilito rojo. No le dije a ella para no asustarla».',
        'Aquí hay que parar. **Una EPOC de grado moderado no debería explicar todo eso junto.** Los dedos así pueden ser la primera seña de un cáncer de pulmón, incluso en alguien que consulta por otra cosa [5]. Y el tumor puede crecer en silencio sobre un pulmón con enfisema [6].',
        'No es una rareza entre quienes fumaron. En un ensayo que siguió por catorce años a fumadores con obstrucción y todavía sin síntomas, **una de cada tres muertes fue por cáncer de pulmón** [7]. Más que por el corazón, y mucho más que por las demás enfermedades respiratorias. Haber dejado de fumar baja el riesgo. No lo lleva a cero.',
        '¿Se lo dices así? No. No sabes qué tiene, y tu trabajo no es asustar. Le dices la verdad que sí conoces. «Estas tres cosas no me gustan juntas, y se miran con una imagen del tórax. Quiero que lo vean esta semana, no en el control de febrero».',
      ],
    },
    {
      titulo: 'La cinta, pegada y corriendo',
      parrafos: [
        'La nota que escribes cabe en media hoja. «EPOC confirmada, relación 0,55, GOLD 2, grupo E. Usa solo salbutamol. Desde abril toma propranolol. Alarma: seis kilos menos, sangre en la flema y dedos en palillo de tambor. Solicito valoración esta semana». Nada de adjetivos. Quien la lea sabe qué hacer en veinte segundos.',
        'El salbutamol se lo entregas, porque es lo único que tiene hoy. Y le pides que lo use delante de ti. Dispara y después aspira. La mitad se le queda en la boca. Lo corriges, y ese gesto tan pequeño también tiene ensayos a favor: la técnica mejora cuando un farmacéutico la enseña [8].',
        'Dos semanas después vuelve la hija. Neurología cambió el propranolol. Medicina general le formuló dos broncodilatadores de acción larga en un solo aparato, y dejó el corticoide para cuando haya otro examen. Y la tomografía mostró un nódulo de quince milímetros. Lo van a operar en enero.',
        'No siempre es así. A veces la imagen sale limpia, y a veces llega tarde. Lo que está en tus manos no es el final, es que alguien mire. Don Custodio, por su parte, tiene su propia versión. «Yo fui por un inhalador», le cuenta al vecino, «y me revisaron la película completa».',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 1, titulo: 'La historia de don Custodio, con los cuadros en orden',
      alt: 'Línea de tiempo: ahogo desde hace seis años, deja de fumar hace cuatro, propranolol en abril, crisis en mayo, espirometría en agosto y pérdida de peso desde octubre.',
      hitos: [
        { cuando: 'Hace seis años', titulo: 'Se ahoga en las lomas', texto: 'Lo atribuye a la edad.', tono: 'normal' },
        { cuando: 'Hace cuatro años', titulo: 'Deja de fumar', texto: 'Llevaba 45 paquetes-año.', tono: 'bien' },
        { cuando: 'Abril', titulo: 'Empieza propranolol', texto: 'Para un temblor. Nadie sabía del ahogo.', tono: 'alerta' },
        { cuando: 'Mayo', titulo: 'Crisis moderada', texto: 'Cita prioritaria: prednisolona y antibiótico cinco días.', tono: 'alto' },
        { cuando: 'Agosto', titulo: 'Espirometría', texto: 'Relación de 0,55 y VEF1 de 52 %.', tono: 'alerta' },
        { cuando: 'Desde octubre', titulo: 'Adelgaza', texto: 'Seis kilos, flema con sangre y dedos anchos.', tono: 'alto' },
      ],
    },
    {
      tipo: 'tabla', despuesDe: 3, titulo: 'De los datos sueltos a las conclusiones',
      alt: 'Tabla con seis datos del paciente, lo que significa cada uno y a qué obliga.',
      columnas: ['Dato', 'Qué significa', 'A qué obliga'],
      filas: [
        ['VEF1/CVF 0,55 después del broncodilatador', 'Obstrucción que persiste; no hay que repetir', 'EPOC confirmada con la historia'],
        ['VEF1 de 52 % del esperado', 'GOLD 2', 'Seguirlo en el tiempo'],
        ['CAAT 19 y camina más lento que otros', 'Muchos síntomas', 'Broncodilatador de acción larga'],
        ['Una crisis moderada en mayo', 'Grupo E desde 2026', 'Dos broncodilatadores de acción larga'],
        ['Eosinófilos 320 en un examen', 'El corticoide inhalado podría servir', 'Repetir; decide el médico'],
        ['Solo salbutamol', 'No tiene tratamiento de base', 'Remitir para iniciarlo'],
      ],
      nota: 'Con el corte anterior, de dos crisis moderadas, habría quedado en el grupo B.',
      fuente: 'Cazzola et al., 2026 [1]; Agustí et al., 2023 [3]; Nishimura et al., 2024 [4].',
    },
    {
      tipo: 'grafico', despuesDe: 5, titulo: 'De qué murieron los fumadores con obstrucción y sin síntomas, en catorce años',
      alt: 'Gráfico de barras: 33 por ciento por cáncer de pulmón, 22 por enfermedad del corazón y las arterias, y 7,8 por otras enfermedades respiratorias.',
      eje: 'Porcentaje de las 731 muertes',
      barras: [
        { etiqueta: 'Cáncer de pulmón', valor: 33, rotulo: '33 %', tono: 'alto' },
        { etiqueta: 'Corazón y arterias', valor: 22, rotulo: '22 %', tono: 'alerta' },
        { etiqueta: 'Otra enfermedad respiratoria', valor: 7.8, rotulo: '7,8 %', tono: 'normal' },
      ],
      nota: 'Ensayo con 5.887 voluntarios de Estados Unidos y Canadá, publicado en 2005. El resto de las muertes tuvo otras causas.',
      fuente: 'Anthonisen et al., 2005 [7].',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: 'Alguien con EPOC viene por su inhalador',
      alt: 'Flujo: primero señales de alarma, luego tratamiento de base, luego medicamentos que estorban, y al final técnica y regreso.',
      preguntas: [
        { pregunta: '¿Hay sangre en la flema, pérdida de peso o dedos en palillo de tambor?', respuestas: [
          { cuando: 'Sí', hacer: 'Valoración esta semana, con nota escrita. Si sangra mucho o se ahoga en reposo, urgencias.', tono: 'alto' },
          { cuando: 'No', hacer: 'Mira el tratamiento.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Tiene un broncodilatador de acción larga?', respuestas: [
          { cuando: 'No', hacer: 'Remite con el número de crisis del último año.', tono: 'alerta' },
          { cuando: 'Sí', hacer: 'Mira qué más toma.', sigue: true, tono: 'bien' },
        ] },
        { pregunta: '¿Usa un betabloqueador no selectivo, tomado o en gotas?', respuestas: [
          { cuando: 'Sí', hacer: 'Llama hoy a quien lo formuló. No lo suspendas.', tono: 'alto' },
          { cuando: 'No', hacer: 'Revisa la técnica y acuerda cuándo vuelve.', tono: 'bien' },
        ] },
      ],
      nota: 'Las tres preguntas se hacen siempre. Una respuesta afirmativa no ahorra las demás.',
      fuente: 'Elaborado con las referencias 1, 2, 5 y 7.',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta', titulo: 'La EPOC no lo explica todo',
      texto: 'Sangre en la flema, kilos que se van solos o dedos en palillo de tambor en alguien que fumó: imagen del tórax pronto, aunque la espirometría sea la misma de siempre.',
    },
  ],
  pausas: [
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Imagina que la crisis de mayo no existió y todo lo demás es igual. ¿En qué quedaría don Custodio?',
      opciones: [
        { texto: 'GOLD 2 y grupo A, porque ya no fuma', correcta: false, retro: 'Dejar de fumar importa mucho, pero no define la letra. Con un CAAT de 19 tiene demasiados síntomas para el grupo A.' },
        { texto: 'GOLD 1 y grupo B, porque está mejor', correcta: false, retro: 'El número sale del VEF1, y ese no cambió. Sigue en 52 %: GOLD 2.' },
        { texto: 'GOLD 2 y grupo B, porque tiene síntomas', correcta: true, retro: 'Así es. El número mide la obstrucción y no se mueve. La letra pasa a B: sin crisis, con muchos síntomas.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Una mujer con EPOC e insuficiencia cardíaca toma metoprolol y respira igual que siempre. Su hermana leyó que «los betabloqueadores son prohibidos». ¿Qué le dices?',
      opciones: [
        { texto: 'Que siga con él: es selectivo y le protege el corazón', correcta: true, retro: 'Correcto. Actúa sobre todo en el corazón, la mayoría de las personas con EPOC lo tolera, y ella tiene una razón clara para usarlo.' },
        { texto: 'Que lo deje de tomar mientras consulta con el médico', correcta: false, retro: 'Suspenderlo puede descompensar el corazón. Y no hay ninguna señal de que le haga daño.' },
        { texto: 'Que lo cambie por propranolol, que es más conocido', correcta: false, retro: 'Al contrario: el propranolol no distingue y bloquea también el bronquio.' },
      ],
    },
  ],
  acciones: [
    {
      despuesDe: 4, titulo: 'Compara dos betabloqueadores',
      texto: 'Mira por qué el carvedilol no se comporta en el bronquio igual que el metoprolol.',
      boton: 'Ver carvedilol', ruta: '/vademecum/carvedilol',
    },
    {
      titulo: 'Ahora, un caso con crisis respiratoria',
      texto: 'Fiebre, flema y ahogo: decide si es una exacerbación o una neumonía.',
      boton: 'Resolver el caso', ruta: '/casos-clinicos/neumonia-adquirida-en-la-comunidad',
    },
  ],
  ejemploResuelto: {
    titulo: 'La nota de media hoja',
    enunciado: 'Una exoperaria de textiles de 71 años, exfumadora, se ahoga al vestirse. Después del broncodilatador: VEF1 1,05 litros, CVF 2,30, VEF1 esperado 2,28. Dos crisis este año, una con hospitalización. Usa un broncodilatador de acción larga y timolol en gotas para el ojo desde junio. No ha perdido peso ni ha tosido sangre. Escribe la nota.',
    pasos: [
      { titulo: 'Confirma', accion: '1,05 ÷ 2,30 = 0,46. Con síntomas y tabaco: EPOC.', porque: 'Es menor de 0,60 y no hace falta repetir [3].' },
      { titulo: 'Clasifica', accion: '1,05 ÷ 2,28 = 46 %, GOLD 3. Dos crisis: grupo E.', porque: 'La obstrucción y la letra se escriben por separado [1,4].' },
      { titulo: 'Compara el tratamiento con el grupo', accion: 'Tiene uno solo de acción larga. En el grupo E se parte de dos.', porque: 'Es una brecha concreta que el médico puede cerrar en una consulta [1].' },
      { titulo: 'Busca lo que estorba', accion: 'Timolol en gotas: es un betabloqueador no selectivo.', porque: 'Entra a la sangre y llega al bronquio. Se avisa a oftalmología; no se suspende, porque protege la vista.' },
      { titulo: 'Descarta alarmas por escrito', accion: '«Sin sangre en la flema ni pérdida de peso».', porque: 'Decir lo que no hay también ahorra tiempo a quien lee.' },
      { titulo: 'Escribe', accion: '«EPOC, 0,46, GOLD 3, grupo E, dos crisis. Un solo broncodilatador largo. Timolol desde junio. Sin alarmas. Pido revisar tratamiento y gotas».', porque: 'Un dato por frase. Se lee en el pasillo.' },
    ],
    conclusion: 'Seis pasos y seis frases. La nota no diagnostica nada nuevo: ordena lo que ya estaba y dice qué se pide.',
  },
  practica: {
    titulo: 'El profesor que «solo» tose', objetivo: [1, 2, 4],
    enunciado: 'Un profesor jubilado de 64 años, exfumador de 38 paquetes-año, trae su primera espirometría: después del broncodilatador, VEF1 1,68 litros y CVF 2,55. Tose con flema hace años y tiene un CAAT de 8. No ha tenido crisis y camina sin problema. Hace dos meses la voz le cambió, y esta semana la flema salió con sangre dos veces.',
    preguntas: [
      '¿Se confirma la EPOC con esta prueba?',
      'Si se confirmara, ¿en qué grupo quedaría?',
      '¿Qué es lo primero que hay que resolver?',
    ],
    pistas: [
      'Divide y mira en qué franja cae.',
      'Revisa crisis y puntaje.',
      'Hay dos datos que no pertenecen a esta película.',
    ],
    solucion: [
      'Todavía no. 1,68 ÷ 2,55 = 0,66. Está entre 0,60 y 0,80, así que se repite otro día [3].',
      'En el grupo A: sin crisis, con un CAAT menor de 10 y sin ahogo al caminar [1].',
      'La sangre en la flema y el cambio de la voz. En un exfumador obligan a una imagen del tórax pronto, y no esperan a la segunda espirometría.',
    ],
  },
  caso: {
    titulo: 'Un viernes, el propranolol', objetivo: [3, 5],
    contexto: 'Una sastre de 66 años con EPOC viene por su inhalador doble. Está estable. Notas que hace diez días le formularon propranolol para la migraña y que desde entonces usa el salbutamol tres veces al día; antes, casi nunca. Habla bien y no tiene alarmas. Son las cuatro de la tarde.',
    pregunta: '¿Qué haces?',
    opciones: [
      { texto: 'Le digo que deje el propranolol hoy y vuelva a consultar', correcta: false, retro: 'Puede que haya que dejarlo, pero no de golpe ni por tu cuenta. Quien lo formuló decide cómo retirarlo y con qué reemplazarlo.' },
      { texto: 'Llamo hoy a quien lo formuló y le cuento el antes y el después', correcta: true, retro: 'Eso es. Tienes el dato que él no tiene: antes casi nunca usaba el de rescate y ahora tres veces al día. Ella se va sabiendo que, si se ahoga en reposo, va a urgencias.' },
      { texto: 'Le entrego otro salbutamol y anoto que la reviso en el mes', correcta: false, retro: 'Tres usos diarios son el aviso, no la solución. Un mes es mucho tiempo con la puerta sostenida desde adentro.' },
    ],
  },
  errores: [
    { error: 'Entregar el inhalador de alguien con EPOC sin mirar qué más toma.', correccion: 'Un betabloqueador no selectivo puede estar anulando el alivio. Se pregunta también por las gotas para los ojos.' },
    { error: 'Prohibir todos los betabloqueadores en la EPOC.', correccion: 'La mayoría tolera los que actúan sobre todo en el corazón, y a algunos les alargan la vida [2].' },
    { error: 'Atribuirle a la EPOC la pérdida de peso y la sangre.', correccion: 'Pueden ser de un cáncer de pulmón, frecuente en quien fumó [7]. Se pide una imagen pronto.' },
    { error: 'Escribir remisiones largas y sin petición.', correccion: 'Diagnóstico, números, medicamentos, alarmas y qué se pide. En media hoja.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: 'VEF1 de 1,42 litros y CVF de 2,58 después del broncodilatador. ¿Qué relación es y hay que repetirla?', respuesta: '0,55. Es menor de 0,60, así que no hace falta repetirla para confirmar.' },
    { objetivo: 2, pregunta: '¿Por qué una sola crisis moderada lo lleva al grupo E?', respuesta: 'Porque desde 2026 el corte es una exacerbación moderada o grave en doce meses.' },
    { objetivo: 3, pregunta: '¿Por qué el propranolol puede hacer que el salbutamol «no haga nada»?', respuesta: 'Porque bloquea en el bronquio los mismos receptores que el salbutamol necesita activar.' },
    { objetivo: 4, pregunta: 'Nombra tres señales que obligan a pedir una imagen del tórax en un exfumador.', respuesta: 'Sangre en la flema, pérdida de peso sin buscarla y dedos en palillo de tambor.' },
    { objetivo: 5, pregunta: '¿Qué lleva una buena nota de remisión?', respuesta: 'Diagnóstico con sus números, tratamiento actual, lo que estorba, las alarmas que hay y las que no, y qué se pide.' },
  ],
  resumen: [
    'Pon las fechas en orden antes de sacar conclusiones: lo que empezó junto se ve al alinearlo.',
    'La EPOC de don Custodio se confirmó con síntomas, tabaco y una relación de 0,55. GOLD 2 y grupo E.',
    'Un betabloqueador no selectivo frena al salbutamol. Se avisa hoy y no se suspende por cuenta propia.',
    'Sangre, pérdida de peso o dedos en palillo de tambor en un exfumador piden una imagen pronto.',
    'Una nota corta, con números y una petición clara, cambia lo que pasa después.',
  ],
  referencias: [GOLD26, CUTHBERT, GOLD23, NISHIMURA, DEDOS, NODULO, ANTHONISEN, JIA],
  keywords: ['caso clínico', 'EPOC', 'exfumador', 'disnea', 'espirometría', 'propranolol', 'betabloqueador no selectivo', 'cáncer de pulmón', 'dedos en palillo de tambor', 'grupo E', 'GOLD 2026'],
};
