/**
 * Unidad 1, clase 1. Introducción al curso: por qué se regula la promoción de
 * medicamentos.
 *
 * Fuentes leídas completas: criterios éticos de la OMS de 1988, en IRIS;
 * Resolución 1896 de 2023, Decreto 334 de 2022 y Ley 9 de 1979, artículos 458
 * y 577, en la compilación jurídica del INVIMA. Artículos leídos en el texto
 * completo de PMC: Vargesson, 2015; O'Hagan y Runefelt, 2026; Francer y otros,
 * 2014. Leído en el resumen de PubMed: Othman y otros, 2009.
 *
 * El anuncio sueco de 1935 se tradujo del original que reproduce la figura 2
 * de O'Hagan y Runefelt. El cálculo de riesgo relativo y absoluto usa cifras
 * supuestas y así se dice en la clase. Vélez y la agencia son ficticios.
 */
import { FRANCER, RES1896, OMS1988, DEC334, OHAGAN, VARGESSON, OTHMAN, LEY9, LEY9_SANCIONES } from './fuentes.mjs';

export default {
  titulo: 'Introducción al curso: por qué se regula la promoción de medicamentos',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Publicidad y Promoción Ética de Medicamentos. En esta primera clase vas a entender por qué un anuncio de medicamentos tiene reglas que no tiene un anuncio de zapatos. Vas a conocer dos historias que cambiaron la regulación. Vas a ver qué encuentra la investigación cuando revisa la promoción. Y vas a saber quién responde hoy en Colombia por una pieza.',
  },
  objetivo: 'Al terminar vas a poder explicar por qué se regula la promoción de medicamentos y reconocer en una pieza los riesgos que esas reglas buscan evitar.',
  gancho: {
    titulo: 'Tan seguro que lo puede tomar toda la familia',
    texto: 'Vélez coordina la comunicación de un laboratorio en Medellín. La agencia le presenta la campaña de un analgésico de venta libre. El eslogan dice: «Tan seguro que lo puede tomar toda la familia. Sin efectos secundarios». La agencia defiende la idea con un argumento simple: es lo que la gente quiere oír. Vélez duda. Ha visto una caja de hace más de sesenta años que prometía casi lo mismo. ¿Qué tiene de malo decir que un medicamento es seguro?',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/codigos-y-normas-de-promocion-por-nivel.webp', ancho: 600, alto: 432,
      credito: { fuente: 'Francer J, Izquierdo JZ, Music T, et al. Philos Ethics Humanit Med. 2014;9:7, figura 1', url: 'https://doi.org/10.1186/1747-5341-9-7', licencia: 'CC BY 2.0' },
      alt: 'Esquema en inglés de tres franjas, internacional, regional y nacional, con los códigos de la industria, los códigos de las compañías y las leyes que rigen la promoción de medicamentos.',
      pie: 'Las reglas de la promoción en tres niveles. Arriba, los criterios éticos de la OMS de 1988, que influyen en todos los demás. En el medio, códigos regionales de la industria, como el de la federación centroamericana. Abajo, los códigos nacionales y las leyes de cada país, o national laws and regulations [1].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/anuncio-de-tonico-para-los-nervios-1935.webp', ancho: 744, alto: 1346,
      credito: { fuente: 'O’Hagan LA, Runefelt L. J Hist Med Allied Sci. 2024;81(3):255–81, figura 2', url: 'https://doi.org/10.1093/jhmas/jrae033', licencia: 'CC BY 4.0' },
      alt: 'Anuncio de prensa de 1935 con el dibujo de un hombre de gafas que piensa en su escritorio, bajo un título en sueco y un texto largo que termina con la marca Phospho-Energon.',
      pie: 'Anuncio de Phospho-Energon publicado en un diario sueco en febrero de 1935. El título dice: «Una responsabilidad pesada debe descansar sobre una base segura». No nombra ninguna enfermedad. Promete nervios fuertes a los hombres que dirigen empresas y asegura que el producto se fabrica con sustancia de cerebro y de nervios.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/empaque-de-muestra-medica-de-talidomida.webp', ancho: 533, alto: 386,
      credito: { fuente: 'Vargesson N. Birth Defects Res C Embryo Today. 2015;105(2):140–56, figura 1', url: 'https://doi.org/10.1002/bdrc.21096', licencia: 'CC BY 4.0' },
      alt: 'Figura en dos partes. Arriba, las estructuras químicas de dos formas de la talidomida. Abajo, el frente y el reverso de una caja de muestra médica de Distaval de 25 miligramos.',
      pie: 'Abajo, una caja de muestra médica de talidomida vendida en el Reino Unido como Distaval. En el reverso se lee que era «particularmente adecuada para niños y ancianos» y «libre de efectos secundarios indeseados». Arriba, la estructura química de la molécula.',
    },
  ],
  activacion: [
    { pregunta: '¿Recuerdas algún anuncio de un medicamento que te prometiera algo que te pareció exagerado?', respuesta: 'Esa sensación es justo lo que la norma intenta prevenir. En Colombia, un anuncio de medicamentos no puede exagerar las bondades del producto ni crear falsas expectativas.' },
    { pregunta: 'Si un influenciador publica un anuncio engañoso de un medicamento, ¿quién crees que responde?', respuesta: 'Él también. Si tiene contrato con el laboratorio, asume la misma responsabilidad del titular del registro. Si no lo tiene, responde a título propio.' },
  ],
  objetivos: [
    'Distinguir promoción, publicidad e información no publicitaria según la norma colombiana.',
    'Explicar con dos casos históricos qué daños motivaron la regulación de la promoción.',
    'Describir qué ha encontrado la investigación sobre la calidad de la promoción dirigida a médicos.',
    'Identificar quién responde por una pieza y qué sanciones prevé la ley colombiana.',
  ],
  conceptos: [
    { icono: 'Target', termino: 'Promoción', definicion: 'Todas las actividades informativas y de persuasión que buscan inducir la prescripción, la dispensación, la compra o el uso de un medicamento [2].' },
    { icono: 'FileText', termino: 'Publicidad', definicion: 'Toda comunicación que promueve, de forma directa o indirecta, la venta de un medicamento con información que influye en las decisiones de consumo [2].' },
    { icono: 'BookOpen', termino: 'Información no publicitaria', definicion: 'La información técnica y científica del medicamento aprobada por la autoridad y consignada en su registro sanitario [2].' },
    { icono: 'Scale', termino: 'Afirmación promocional', definicion: 'Lo que una pieza asegura sobre un producto. Debe ser confiable, exacta, veraz, equilibrada, actualizada y comprobable [3].' },
    { icono: 'Eye', termino: 'Control posterior', definicion: 'La revisión que hace la autoridad después de que la pieza circula, en lugar de aprobarla antes [4].' },
  ],
  mapa: {
    centro: 'Por qué se regula la promoción',
    ramas: [
      { titulo: 'Qué se regula', icono: 'Target', nodos: ['Promoción', 'Publicidad', 'Información no publicitaria'] },
      { titulo: 'Lecciones de la historia', icono: 'Archive', nodos: ['Tónicos sin control', 'Talidomida', 'Seguro, con matices'] },
      { titulo: 'Lo que muestra la evidencia', icono: 'Search', nodos: ['Afirmaciones sin respaldo', 'Riesgo relativo inflado', 'Problema global'] },
      { titulo: 'Las reglas', icono: 'Gavel', nodos: ['Criterios de la OMS', 'Decreto 334 de 2022', 'Resolución 1896 de 2023'] },
      { titulo: 'Quién responde', icono: 'ShieldCheck', nodos: ['Titular del registro', 'Terceros e influenciadores', 'Sanciones de la Ley 9'] },
    ],
  },
  secciones: [
    {
      titulo: 'Promover un medicamento no es vender cualquier producto',
      parrafos: [
        'En 1988, la Organización Mundial de la Salud definió la promoción de medicamentos. Es toda actividad informativa y persuasiva de fabricantes y distribuidores cuyo efecto sea inducir la prescripción, el suministro, la compra o el uso de un medicamento [3]. La definición no pregunta por la intención. Le basta el efecto.',
        'La norma colombiana usa una idea parecida y la extiende a más actores. Incluye a titulares, importadores, distribuidores, droguerías, grandes superficies y terceros autorizados [2]. Además separa tres cosas. La promoción abarca todas esas actividades. La publicidad es la comunicación que busca influir en lo que la gente consume. La información no publicitaria es la técnica y científica aprobada en el registro sanitario [2].',
        '¿Por qué tanto cuidado? Porque quien recibe el mensaje rara vez puede comprobarlo. Un zapato que aprieta se nota el primer día. Un medicamento que no sirve, o que hace daño, puede tardar meses en mostrarlo. Y el daño no siempre lo sufre quien hizo la compra.',
        'La OMS lo resumió en una frase. Sus criterios existen para apoyar la mejora de la atención en salud mediante el uso racional de los medicamentos [3]. Esa es la vara con la que se mide toda pieza en este curso.',
      ],
    },
    {
      titulo: 'Cuando anunciar no tenía reglas: los tónicos para los nervios',
      parrafos: [
        'En 1912 salió al mercado sueco una píldora llamada Phospho-Energon. Contenía fósforo orgánico extraído de cerebros de ternero [5]. Se vendía como un remedio que fortalecía los nervios y daba energía. Para 1925 se fabricaban un millón de píldoras al mes [5].',
        'Su fabricante la anunció en la prensa sueca durante casi cuatro décadas [5]. La ley de la época controlaba los productos clasificados como fármacos. Los demás se podían vender y anunciar con libertad, aunque se hubiera probado que no servían. Solo se prohibían los que hacían daño directo y demostrado [5].',
        'Los autores describen que muchos tónicos de entonces eran placebos o no tenían efecto alguno. Otros contenían sustancias adictivas o peligrosas, como arsénico, estricnina, morfina u opio [5]. Para esquivar las críticas, los fabricantes describían sus tónicos como productos «químico técnicos» y no como medicinas [5]. La etiqueta decidía qué reglas aplicaban.',
        'El anuncio de 1935 que acompaña esta sección muestra el método. No habla de una enfermedad. Habla del peso que cargan los hombres que dirigen empresas y de los nervios fuertes que necesitan. El producto aparece como la base segura del éxito. Es una necesidad creada por el mismo anuncio.',
      ],
    },
    {
      titulo: 'La talidomida: una promesa de seguridad que costó caro',
      parrafos: [
        'La talidomida salió al mercado a finales de los años cincuenta. Era un sedante que no pertenecía a los barbitúricos, fabricado por la empresa alemana Chemie Grünenthal [6]. Pronto se usó también contra las náuseas del embarazo [6].',
        'Se comercializó en 46 países con distintos nombres. Se promocionó con fuerza y se anunció como completamente segura [6]. Los médicos recibían paquetes de muestra para repartirlos gratis entre mujeres con náuseas [6].',
        'En 1961, dos médicos, uno en Alemania y otro en Australia, confirmaron que causaba malformaciones. Más de diez mil niños nacieron con defectos graves [6]. El producto salió del Reino Unido en noviembre de 1961 y de casi todo el mundo en 1962 [6].',
        'En Estados Unidos nunca se aprobó en esos años. Frances Kelsey, médica de la agencia reguladora, frenó la licencia por sus dudas sobre la seguridad [6]. El caso cambió la forma de probar los medicamentos [6]. Y dejó una lección para quien comunica: un medicamento no es seguro en abstracto.',
        'La molécula no desapareció. Hoy la talidomida se usa contra la lepra, el mieloma múltiple y otros cánceres [6]. Se receta dentro de programas que vigilan que las pacientes no estén embarazadas [6]. El mismo producto puede ser útil o devastador. Lo que cambia es la información, el control y la forma de comunicarlo.',
      ],
    },
    {
      titulo: 'Lo que encuentra la investigación cuando revisa la promoción',
      parrafos: [
        '¿Son casos de otra época? Una revisión sistemática reunió 24 estudios sobre anuncios de medicamentos con fórmula publicados en revistas médicas y farmacéuticas de 26 países [7].',
        'Los anuncios solían traer la marca, el nombre genérico y las indicaciones. Pero menos del 67 % de sus afirmaciones se apoyaba en una revisión sistemática, un metanálisis o un ensayo aleatorizado [7]. Todos los estudios que buscaron afirmaciones engañosas encontraron al menos una [7].',
        'Hay un detalle técnico que conviene dominar. La mayoría de los anuncios con cifras presentaba el beneficio como reducción del riesgo relativo [7]. Esa forma de contar agranda el efecto. Piensa en un caso con cifras supuestas: un riesgo que baja del 2 % al 1 % se puede anunciar como una reducción del 50 %. La diferencia real es de un punto.',
        'Los autores concluyen que la baja calidad de la publicidad en revistas es un problema global. Piden más formación sobre promoción y un sistema regulador activo y eficaz [7].',
      ],
    },
    {
      titulo: 'La respuesta: de los criterios de la OMS a la norma colombiana',
      parrafos: [
        'La Asamblea Mundial de la Salud aprobó en 1968 unos primeros criterios éticos y científicos para la promoción [3]. Tras una conferencia de expertos en Nairobi, en 1985, la OMS los actualizó. La Asamblea respaldó la nueva versión el 13 de mayo de 1988 [3].',
        'Esos criterios no son obligaciones legales. Son principios generales que cada gobierno puede adaptar [3]. Se aplican a medicamentos con fórmula y de venta libre, a medicinas tradicionales y a cualquier producto que se promueva como medicamento [3]. Y se dirigen a todos: gobiernos, industria, agencias de publicidad, profesionales, universidades y medios [3]. Por eso cada país escribe sus reglas. La industria, por su lado, redactó códigos voluntarios. El primero para medicamentos con fórmula nació en el Reino Unido en 1958 [1].',
        'En Colombia, la Ley 9 de 1979 encargó al Ministerio de Salud de reglamentar la publicidad de los medicamentos [8]. Hoy la base es el Decreto 334 de 2022 y la Resolución 1896 de 2023 [2,4]. El decreto eliminó la aprobación previa de la publicidad y dejó un control posterior [4].',
        'La resolución arranca con principios. Uno es la responsabilidad social: favorecer el uso racional, promover la consulta al profesional y la lectura del inserto, y advertir sobre el uso indiscriminado [2]. Otro es la veracidad. El mensaje no puede usar mal datos técnicos ni citas de investigaciones, ni abusar de las estadísticas para exagerar [2]. Esa última regla responde a lo que encontró la investigación.',
      ],
    },
    {
      titulo: 'Quién responde y qué recorrerás en este curso',
      parrafos: [
        'La responsabilidad no es solo del laboratorio. Responden el titular del registro, los terceros, los influenciadores, los importadores, los distribuidores y las droguerías que hagan promoción o publicidad [2]. Un influenciador con contrato asume la misma responsabilidad del titular [2].',
        'Si una pieza incumple, el INVIMA puede exigir que se rectifique ante el público y ordenar su retiro [2]. También puede aplicar las sanciones de la Ley 9: amonestación, multas sucesivas de hasta 10.000 salarios mínimos mensuales, decomiso, suspensión o cancelación del registro y cierre del establecimiento [9].',
        'Este curso tiene cuatro unidades. En esta primera verás también los criterios de la OMS, los códigos de la industria y qué se puede anunciar al público en Colombia. La segunda entra a la publicidad de venta libre. La tercera trata la promoción a profesionales: material, muestras, eventos y transferencias de valor. La cuarta cierra con canales digitales, vigilancia y una auditoría completa de una campaña.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'La palabra seguro necesita contexto',
      texto: 'Los criterios de la OMS piden usar la palabra seguro solo con las precisiones debidas [3]. Ningún medicamento es seguro para cualquier persona, dosis o situación.',
    },
    {
      tipo: 'tabla', despuesDe: 4, titulo: 'El mismo resultado contado de dos formas',
      alt: 'Tabla que compara cómo se lee un beneficio expresado como riesgo relativo y como riesgo absoluto, con cifras supuestas.',
      columnas: ['Forma de contarlo', 'Lo que dice la pieza', 'Lo que entiende el lector'],
      filas: [
        ['Riesgo relativo', 'Reduce el riesgo en un 50 %', 'Que el beneficio es enorme'],
        ['Riesgo absoluto', 'El riesgo baja del 2 % al 1 %', 'Que de cada cien personas, una evita el problema'],
        ['Las dos juntas', 'Baja del 2 % al 1 %, la mitad del riesgo inicial', 'El tamaño real del beneficio'],
      ],
      fuente: 'Cálculo con cifras supuestas. La revisión de Othman y otros halló que la mayoría de anuncios usa solo la primera forma [7].',
    },
    {
      tipo: 'linea_de_tiempo', despuesDe: 5, titulo: 'De los tónicos sin control a la norma vigente',
      alt: 'Línea de tiempo desde el lanzamiento de un tónico sueco en 1912 hasta la Resolución 1896 de 2023.',
      hitos: [
        { cuando: '1912', titulo: 'Phospho-Energon', texto: 'Sale un tónico para los nervios que se anuncia durante casi cuatro décadas [5].', tono: 'alerta' },
        { cuando: '1958', titulo: 'Primer código de la industria', texto: 'El Reino Unido inicia un código voluntario para medicamentos con fórmula [1].', tono: 'normal' },
        { cuando: '1961', titulo: 'Retiro de la talidomida', texto: 'Sale del Reino Unido tras confirmarse que causaba malformaciones [6].', tono: 'alto' },
        { cuando: '1968', titulo: 'Primeros criterios de la OMS', texto: 'La Asamblea Mundial de la Salud aprueba criterios para la promoción [3].', tono: 'normal' },
        { cuando: '1979', titulo: 'Ley 9', texto: 'Colombia encarga al Ministerio de Salud de reglamentar la publicidad [8].', tono: 'normal' },
        { cuando: '1988', titulo: 'Criterios éticos vigentes de la OMS', texto: 'La Asamblea respalda la versión actualizada [3].', tono: 'bien' },
        { cuando: '2022', titulo: 'Decreto 334', texto: 'Elimina la aprobación previa y deja el control posterior [4].', tono: 'normal' },
        { cuando: '2023', titulo: 'Resolución 1896', texto: 'Regula hoy la promoción, la publicidad y la información de medicamentos [2].', tono: 'bien' },
      ],
    },
    {
      tipo: 'esquema', despuesDe: 6, titulo: 'Quién responde por una pieza',
      alt: 'Esquema con cuatro actores que responden por una pieza publicitaria de medicamentos y el resultado común.',
      nodos: [
        { icono: 'Building2', titulo: 'Titular del registro', efecto: 'Responde siempre', texto: 'Es el primer responsable de lo que se publica sobre su producto [2].', tono: 'alto' },
        { icono: 'Users', titulo: 'Agencia o tercero', efecto: 'Responde por lo que difunde', texto: 'Cualquier persona que haga publicidad responde por sus transgresiones [2].', tono: 'alerta' },
        { icono: 'UserCheck', titulo: 'Influenciador', efecto: 'Con o sin contrato', texto: 'Con contrato, igual que el titular. Sin autorización, a título propio [2].', tono: 'alerta' },
        { icono: 'Package', titulo: 'Droguería y comercializador', efecto: 'Responde al publicar', texto: 'Si promociona o publicita, responde como los demás [2].', tono: 'normal' },
      ],
      resultado: 'Ante el INVIMA no hay intermediarios inocentes: quien difunde, responde.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un laboratorio publica en su sitio web oficial la información técnica aprobada de su medicamento, sin mensajes de venta. ¿Qué es según la norma?',
      opciones: [
        { texto: 'Publicidad dirigida al público general.', correcta: false, retro: 'No busca influir en decisiones de consumo. Por eso no es publicidad.' },
        { texto: 'Información no publicitaria.', correcta: true, retro: 'Correcto. Es la información técnica y científica aprobada en el registro sanitario.' },
        { texto: 'Una promoción en el punto de venta.', correcta: false, retro: 'No ocurre en una droguería ni ofrece ningún incentivo de compra.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: '¿Qué lección dejó la talidomida para quien comunica sobre medicamentos?',
      opciones: [
        { texto: 'Que llamar completamente seguro a un medicamento puede ocultar riesgos aún desconocidos.', correcta: true, retro: 'Exacto. Se anunció como completamente segura y causó defectos graves en más de diez mil niños.' },
        { texto: 'Que entregar muestras médicas a los profesionales está prohibido en todos los países.', correcta: false, retro: 'Las muestras no están prohibidas en todas partes. El problema fue la promesa de seguridad.' },
        { texto: 'Que un sedante nunca puede anunciarse, ni siquiera a médicos y odontólogos.', correcta: false, retro: 'La lección no se refiere a un grupo de medicamentos sino a cómo se comunica el riesgo.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un anuncio para médicos dice que un fármaco reduce a la mitad el riesgo de infarto. ¿Qué dato falta para valorar el beneficio?',
      opciones: [
        { texto: 'El nombre y la dirección del fabricante.', correcta: false, retro: 'Es un dato útil, pero no dice cuánto beneficio hay.' },
        { texto: 'El riesgo absoluto: de cuánto a cuánto baja.', correcta: true, retro: 'Correcto. Sin el riesgo de partida, la mitad puede ser un punto o puede ser veinte.' },
        { texto: 'El precio de venta en la droguería.', correcta: false, retro: 'El precio importa al pagador, pero no mide el efecto del fármaco.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Repasa cómo se vigila un medicamento después de salir al mercado', texto: 'La talidomida cambió la forma de probar y vigilar los medicamentos. Pon a prueba lo que sabes de farmacovigilancia.', boton: 'Ir al examen', ruta: '/examenes/examen-de-farmacovigilancia' },
    { titulo: 'Compara un anuncio con una ficha completa', texto: 'Abre la ficha del ibuprofeno y mira cuántas advertencias tiene. Luego piensa qué se pierde si un anuncio solo dice que es seguro.', boton: 'Ver ibuprofeno', ruta: '/vademecum/ibuprofeno' },
  ],
  ejemploResuelto: {
    titulo: 'Revisar el eslogan de Vélez',
    enunciado: 'La agencia propone para un analgésico de venta libre: «Tan seguro que lo puede tomar toda la familia. Sin efectos secundarios». Vélez tiene que decir qué falla y proponer otra versión.',
    pasos: [
      { titulo: 'Contrastar con el inserto', accion: 'Revisar el inserto aprobado. Si lista efectos adversos, «sin efectos secundarios» lo contradice.', porque: 'La publicidad debe corresponder con lo aprobado en el registro sanitario y su inserto [2].' },
      { titulo: 'Matizar «seguro»', accion: 'Quitar la palabra o acompañarla de las condiciones de uso aprobadas.', porque: 'La OMS pide usar esa palabra solo con las precisiones debidas [3].' },
      { titulo: 'Revisar «toda la familia»', accion: 'Comprobar para qué edades está aprobado. Si hay límites, la frase exagera.', porque: 'Exagerar las bondades o crear falsas expectativas está prohibido [2].' },
      { titulo: 'Reescribir', accion: 'Proponer un mensaje sobre el alivio del dolor leve, con las leyendas obligatorias y la invitación a leer la etiqueta.', porque: 'La norma pide promover la lectura del inserto y la consulta al profesional [2].' },
    ],
    conclusion: 'La campaña puede ser atractiva sin prometer lo que ningún medicamento cumple. El trabajo no es apagar la creatividad: es ponerla dentro de lo que se puede demostrar.',
  },
  practica: {
    titulo: 'El jarabe en las redes de la droguería',
    objetivo: [1, 4],
    enunciado: 'Una cadena de droguerías contrata a una creadora de contenido para mostrar en sus redes un jarabe para la tos de venta libre. La pieza dice que es «el único que de verdad funciona». El laboratorio titular no sabía nada del acuerdo.',
    preguntas: [
      '¿Es publicidad, promoción o información no publicitaria?',
      '¿Quién responde por la pieza?',
      '¿Qué puede hacer el INVIMA?',
    ],
    pistas: [
      'Piensa si la pieza busca influir en una decisión de compra.',
      'Revisa qué dice la norma de los influenciadores sin autorización del titular y de las droguerías.',
      'La autoridad no aprueba antes, pero sí actúa después.',
    ],
    solucion: [
      'Es publicidad, porque busca influir en la decisión de consumo, y forma parte de la promoción del producto [2].',
      'Responde la creadora a título propio, porque no tiene autorización del titular. Y responde la droguería, que hizo la publicidad [2].',
      'Puede exigir la rectificación, ordenar el retiro y abrir un proceso con las sanciones de la Ley 9 [2,9]. Además, «el único» atribuye como exclusiva una característica general, algo que la norma prohíbe [2].',
    ],
  },
  caso: {
    titulo: 'La respuesta de Vélez al comité',
    objetivo: [2, 3],
    contexto: 'La agencia insiste: «Si no decimos seguro, no vendemos». El gerente le pide a Vélez una recomendación para el comité de la próxima semana.',
    pregunta: '¿Qué propone Vélez?',
    opciones: [
      { texto: 'Mantener «seguro», porque el producto ya es de venta libre y pasó los criterios.', correcta: false, retro: 'Ser de venta libre no autoriza a decir seguro sin matices. La OMS y la norma piden precisión.' },
      { texto: 'Cambiarlo por un mensaje veraz sobre el alivio, con advertencias y leyendas.', correcta: true, retro: 'Correcto. Es veraz, corresponde con el registro y sigue siendo comunicación comercial.' },
      { texto: 'Quitar «seguro» pero dejar «sin efectos secundarios», que suena más técnico.', correcta: false, retro: 'Si el inserto lista efectos adversos, la frase contradice el registro y engaña.' },
    ],
  },
  errores: [
    { error: 'Creer que, sin aprobación previa, nadie revisa la pieza.', correccion: 'El INVIMA ejerce control posterior y puede ordenar el retiro y sancionar [2,4].' },
    { error: 'Usar «seguro» o «sin efectos secundarios» como argumento de venta.', correccion: 'La OMS pide matizar la palabra seguro, y la pieza debe coincidir con el inserto aprobado [2,3].' },
    { error: 'Presentar el beneficio solo como reducción del riesgo relativo.', correccion: 'Muestra también el riesgo absoluto. Usar mal las estadísticas para exagerar está prohibido [2].' },
    { error: 'Pensar que el influenciador no responde porque solo da su opinión.', correccion: 'Responde por lo que difunde. Con contrato, asume la misma responsabilidad del titular [2].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué diferencia hay entre publicidad e información no publicitaria?', respuesta: 'La publicidad busca influir en decisiones de consumo. La información no publicitaria es la técnica y científica aprobada en el registro, sin fines de venta.' },
    { objetivo: 2, pregunta: '¿Qué permitía la ley sueca de comienzos del siglo veinte con los productos que no eran fármacos?', respuesta: 'Venderlos y anunciarlos con libertad, aunque se hubiera probado que no servían. Solo se prohibían si hacían daño directo.' },
    { objetivo: 2, pregunta: '¿Cuántos niños nacieron con defectos graves por la talidomida?', respuesta: 'Más de diez mil, según la revisión de Vargesson.' },
    { objetivo: 3, pregunta: 'Según la revisión de Othman, ¿qué parte de las afirmaciones de anuncios a médicos se apoyaba en la mejor evidencia?', respuesta: 'Menos del 67 %.' },
    { objetivo: 4, pregunta: '¿Qué sanciones prevé la Ley 9 de 1979?', respuesta: 'Amonestación, multas sucesivas de hasta 10.000 salarios mínimos mensuales, decomiso, suspensión o cancelación del registro y cierre del establecimiento.' },
    { objetivo: 4, pregunta: '¿Qué responsabilidad tiene un influenciador que publica bajo contrato con el laboratorio?', respuesta: 'La misma que el titular del registro sanitario.' },
  ],
  resumen: [
    'La promoción abarca toda actividad que busca inducir la prescripción, la compra o el uso de un medicamento [2].',
    'Los tónicos sin control y la talidomida mostraron el costo de anunciar sin reglas y de prometer seguridad [5,6].',
    'La investigación encuentra afirmaciones poco respaldadas y beneficios inflados con el riesgo relativo [7].',
    'En Colombia responde todo el que difunde, y el INVIMA vigila después de publicar [2].',
  ],
  referencias: [FRANCER, RES1896, OMS1988, DEC334, OHAGAN, VARGESSON, OTHMAN, LEY9, LEY9_SANCIONES],
  keywords: ['promoción de medicamentos', 'publicidad de medicamentos', 'talidomida', 'criterios éticos de la OMS', 'Resolución 1896 de 2023', 'regulación farmacéutica'],
};
