/**
 * Unidad 3, clase 3. Transferencias de valor y conflictos de interés.
 *
 * Fuentes leídas en esta tarea: Resolución 2881 de 2018, artículos 1, 2, 6,
 * 8, 12, 14 a 17 y 20; Ley 1438 de 2011, artículo 106; Ozieranski y otros,
 * 2023, divulgación de pagos en el Reino Unido y Japón, con su figura 1;
 * Ozieranski y otros, 2021, divulgación en 37 países europeos; Fabbri y
 * otros, 2018, nueve países europeos; Saito y otros, 2019, pagos a autores de
 * guías oncológicas en Japón, con su figura; Brems y otros, 2021, políticas
 * de conflicto de interés de organizaciones que hacen guías clínicas.
 *
 * Zapata y su laboratorio son ficticios.
 */
import { OZIERANSKI2023, RES2881, BREMS, FABBRI, OZIERANSKI2021, SAITO, LEY1438_DADIVAS } from './fuentes.mjs';

export default {
  titulo: 'Transferencias de valor y conflictos de interés',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida a la tercera clase de la unidad 3 del Curso de Publicidad y Promoción Ética de Medicamentos. Pagar a un médico por una conferencia no es ilegal, pero sí crea una relación que el público tiene derecho a conocer. En esta clase vas a ver qué es una transferencia de valor, por qué se reporta y cómo se maneja un conflicto de interés.',
  },
  objetivo: 'Al terminar vas a poder explicar qué es una transferencia de valor, por qué se reporta y cómo se maneja un conflicto de interés.',
  gancho: {
    titulo: 'La conferencista y el comité',
    texto: 'Zapata es oficial de cumplimiento de un laboratorio en Armenia. Una cardióloga dicta charlas pagadas para la empresa desde hace dos años. Ahora el hospital donde trabaja la invitó al comité que elegirá los anticoagulantes de su lista de medicamentos. Ella le pregunta a Zapata si debe decir algo y qué aparecerá publicado con su nombre.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/reglas-practicas-y-datos-de-divulgacion-de-pagos.webp', ancho: 709, alto: 539,
      credito: { fuente: 'Ozieranski P, Saito H, Rickard E, et al. Global Health. 2023;19:14, figura 1', url: 'https://doi.org/10.1186/s12992-022-00902-9', licencia: 'CC BY 4.0' },
      alt: 'Esquema en inglés con tres bloques de la transparencia en pagos de la industria: las reglas de divulgación, las prácticas de divulgación y los datos divulgados, unidos por flechas.',
      pie: 'Tres planos de la transparencia. Las reglas, disclosure rules, definen quién recibe y qué pagos se publican. Las prácticas, disclosure practices, dicen si los datos están disponibles y completos. Y los datos, disclosure data, muestran lo que de verdad se reportó [1].',
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/pagos-a-autores-de-guias-oncologicas.webp', ancho: 780, alto: 351,
      credito: { fuente: 'Saito H, Ozaki A, Sawano T, et al. JAMA Netw Open. 2019;2(4):e192834, figura', url: 'https://doi.org/10.1001/jamanetworkopen.2019.2834', licencia: 'CC BY 4.0' },
      alt: 'Diagrama de cajas en inglés con los pagos de la industria, en dólares, a los autores de seis guías japonesas de cáncer: gástrico, colorrectal, pulmón, hepatocelular, mama y páncreas.',
      pie: 'Cada caja resume los pagos a los autores de una guía de cáncer, o carcinoma; los puntos son autores con pagos muy altos. En la guía de pulmón, lung, y en la hepatocelular hubo autores con más de 150.000 dólares [6].',
    },
  ],
  activacion: [
    { pregunta: 'Si un médico recibe honorarios de un laboratorio, ¿crees que eso lo inhabilita para opinar sobre los productos de esa empresa?', respuesta: 'No necesariamente, pero crea un conflicto de interés que debe declararse y manejarse, por ejemplo apartándose de las decisiones sobre esos productos.' },
  ],
  objetivos: [
    'Definir una transferencia de valor y explicar por qué se reporta en Colombia.',
    'Describir los derechos del receptor y el papel del consentimiento.',
    'Comparar la divulgación por autorregulación y por regulación pública.',
    'Proponer cómo manejar un conflicto de interés en un comité o en una guía.',
  ],
  conceptos: [
    { icono: 'ClipboardList', termino: 'Transferencia de valor', definicion: 'Entrega en dinero o en especie de bienes o servicios, por parte de un obligado a reportar, a favor de un receptor del sector salud [2].' },
    { icono: 'Scale', termino: 'Conflicto de interés', definicion: 'Circunstancia que crea el riesgo de que el juicio profesional sobre un interés primario se vea influido de forma indebida por un interés secundario [3].' },
    { icono: 'Eye', termino: 'Divulgación', definicion: 'Publicación de los pagos de la industria con datos que permitan saber quién recibió qué [1].' },
    { icono: 'Hand', termino: 'Abstención', definicion: 'Retiro de quien tiene un conflicto de interés de la redacción o la votación de la recomendación relacionada [3].' },
  ],
  mapa: {
    centro: 'Transparencia',
    ramas: [
      { titulo: 'Transferencia', icono: 'ClipboardList', nodos: ['Dinero o especie', 'Once modalidades', 'Reporte semestral'] },
      { titulo: 'Receptor', icono: 'Users', nodos: ['Consentimiento', 'Consulta', 'Corrección'] },
      { titulo: 'Divulgación', icono: 'Globe', nodos: ['Regulación pública', 'Autorregulación', 'Datos abiertos'] },
      { titulo: 'Conflicto', icono: 'Scale', nodos: ['Declarar', 'Abstenerse', 'Mayoría sin conflictos'] },
    ],
  },
  secciones: [
    {
      titulo: 'Qué es una transferencia de valor',
      parrafos: [
        'En Colombia, la Resolución 2881 de 2018 creó el Registro de Transferencias de Valor del Sector Salud [2]. Su objetivo es contribuir a la transparencia en las relaciones entre los actores del sector y facilitar políticas públicas basadas en esos datos [2].',
        'La norma define la transferencia de valor como la entrega en dinero o en especie de bienes o servicios, por parte de un obligado a reportar, a favor de un receptor [2]. Lo que se entrega en especie cuenta igual que el dinero. Cada entrega se clasifica en una de once modalidades, desde comidas hasta honorarios por contratos de servicios [2].',
        'No todo se reporta. La transferencia se reporta cuando, sumadas sus modalidades, supera un salario mínimo mensual entregado a un mismo receptor en un semestre [2]. Para comidas y material impreso solo cuentan las entregas de más de tres salarios mínimos diarios cada una [2].',
        'Tampoco son transferencias de valor los pagos a los propios empleados, los destinados a estudios de mercado ni las licencias de software que hacen parte de un equipo biomédico [2].',
      ],
    },
    {
      titulo: 'Por qué se publica y qué derechos tiene el receptor',
      parrafos: [
        'El Ministerio de Salud publica los datos impersonales, los datos personales de naturaleza pública y las cifras reportadas [2]. Lo hace en formato abierto, para que los datos se puedan procesar y reutilizar [2].',
        'Para publicar el valor pagado a nombre de una persona, la empresa debe obtener antes su consentimiento previo, expreso e informado [2]. El documento debe dejar claro qué datos se publicarán, que se reportará el valor de la transferencia y para qué se publica [2].',
        'El receptor tiene derechos. Puede consultar con su número de identificación lo que la industria reportó a su nombre [2]. Y puede pedir que se corrija, actualice o suprima la información [2]. Es un derecho, no un favor de la empresa.',
        'El reporte es semestral: de enero a junio y de julio a diciembre, dentro de los tres meses siguientes [2]. El primer reporte obligatorio cubrió el segundo semestre de 2019 y se entregó en los tres primeros meses de 2020 [2]. Quien no reporte incumple la Ley 1438 de 2011 y se expone a sus sanciones [2].',
      ],
    },
    {
      titulo: 'Cómo lo hacen otros países',
      parrafos: [
        'Europa ofrece un buen contraste. Un análisis de nueve países encontró que solo tres tenían leyes de divulgación: Francia, desde 2011, y Portugal y Letonia, desde 2013 y 2014 [4]. Los demás dependían de códigos de la industria [4].',
        'Los vacíos eran comunes. En muchos casos, el profesional podía negarse a que su nombre apareciera, y regalos tan influyentes como las comidas y bebidas quedaban por fuera [4]. En varios países los datos solo estaban en archivos PDF separados de cada empresa [4]. Los autores proponen estándares mínimos: incluir todos los pagos, obligar a todas las industrias de la salud y garantizar que los datos se puedan usar [4].',
        'Una revisión posterior amplió la mirada a 37 países europeos [5]. De 30 países con autorregulación, solo cinco tenían bases de datos centralizadas [5]. En otros 23, las empresas publicaban los pagos en PDF en sus propias páginas, lo que impide ver los patrones [5].',
        'Había regulación pública en 15 países, sola o combinada con la de la industria [5]. La base francesa, Transparence Santé, tuvo la mayor accesibilidad y calidad, por encima de la base británica de la industria [5]. Una base independiente que integra los datos de la industria coincidió con los totales oficiales entre el 56 % y el 100 %, según el país [5].',
      ],
    },
    {
      titulo: 'Autorregulación frente a regulación pública',
      parrafos: [
        'La figura de portada resume cómo evaluar la transparencia. No basta con tener reglas: hay que mirar también las prácticas de las empresas y los datos que de verdad se publican [1].',
        'Con ese marco, un estudio comparó el Reino Unido y Japón, quizá los casos más fuertes de autorregulación en Europa y Asia [1]. En el Reino Unido, los pagos con nombre del receptor fueron el 21,7 % del total; en Japón, el 59,9 % [1]. Las prácticas británicas eran más transparentes, con datos más disponibles y fáciles de consultar [1]. Aun así, ninguno de los dos gremios revelaba por defecto quién recibía ciertos pagos [1].',
        'Una razón pesa mucho. En el Reino Unido, la publicación de algunos pagos dependía del consentimiento del receptor, y solo cerca de dos tercios de las personas lo daban [1]. Los autores encontraron poca evidencia de las ventajas que se atribuyen a la autorregulación, y a menudo la vieron inferior a la regulación pública [1].',
        'Colombia eligió un registro público a cargo del Ministerio. Pero también exige consentimiento para publicar el valor a nombre de cada persona [2]. Por eso el reporte completo y el consentimiento bien explicado son parte del trabajo de cumplimiento.',
      ],
    },
    {
      titulo: 'Qué es un conflicto de interés',
      parrafos: [
        'Un conflicto de interés es una circunstancia que crea el riesgo de que el juicio profesional sobre un interés primario se vea influido de forma indebida por un interés secundario [3]. El interés primario es, por ejemplo, la salud del paciente o una guía clínica de calidad. El secundario puede ser un pago, un cargo o una relación.',
        'Tener un conflicto no prueba que el juicio esté sesgado. Pero sí crea un riesgo. Los demás tienen derecho a conocerlo, y quien lo tiene debe manejarlo.',
        'Las guías clínicas muestran por qué importa. En Japón, un estudio revisó a 326 autores de seis guías de cáncer [6]. El 78,2 % había recibido al menos un pago de la industria, el 25,8 % más de 10.000 dólares y tres autores más de 100.000 [6].',
        'En total fueron 3947 pagos por 3,44 millones de dólares [6]. El 78,3 % fue por conferencias, el 16,1 % por consultorías y el 5,3 % por escritos [6]. En Japón, las empresas del gremio publican sus pagos desde 2013, pero cada una en su propia plataforma, lo que dificulta analizarlos [6]. Los autores concluyen que los métodos de declaración de conflictos de esas guías parecían insuficientes [6].',
      ],
    },
    {
      titulo: 'Cómo se maneja un conflicto',
      parrafos: [
        'Declarar es el primer paso, pero no el único. Un estudio revisó las políticas de 46 organizaciones que publican guías clínicas; 36 tenían una política de conflictos [3]. El 92 % exigía declararlos, pero solo el 6 % exigía desprenderse del interés financiero [3].',
        'Las estrategias de manejo variaban. El 33 % exigía que la persona con conflicto no redactara la sección relacionada, y el 39 % que no votara la recomendación relacionada [3]. El 47 % no decía cómo manejar los conflictos [3].',
        'También importa quién decide. Algunas políticas exigían que la mayoría del panel no tuviera conflictos, y otras que no los tuviera quien lo preside [3]. Aun así, el 75 % y el 67 % de esas organizaciones incumplieron su propia regla en al menos una guía [3]. En conjunto, el 86 % cumplía cuatro o menos de las siete normas de referencia sobre conflictos de interés [3].',
        'Para Zapata, el consejo a la cardióloga es concreto. Debe declarar sus honorarios al hospital y abstenerse de votar sobre los anticoagulantes de la empresa. Sus pagos deben responder a un contrato real. Cualquier prebenda sin ese vínculo está prohibida [7]. Así, la decisión del comité gana credibilidad, y ella también.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 5, titulo: 'Seis formas de manejar un conflicto de interés',
      alt: 'Tabla con seis estrategias para manejar un conflicto de interés en un comité o una guía clínica y qué tan frecuentes eran en las políticas revisadas.',
      columnas: ['Estrategia', 'Qué significa', 'Políticas que la exigían'],
      filas: [
        ['Declarar', 'Informar los pagos y relaciones', '92 %'],
        ['No redactar', 'No escribir la sección relacionada', '33 %'],
        ['No votar', 'Abstenerse en la recomendación relacionada', '39 %'],
        ['Desprenderse', 'Renunciar al interés financiero', '6 %'],
        ['Mayoría sin conflictos', 'La mayoría del panel no tiene conflictos', '44 %'],
        ['Presidencia sin conflictos', 'Quien preside no tiene conflictos', '42 %'],
      ],
      fuente: 'Brems y otros, 2021 [3].',
    },
    {
      tipo: 'grafico', despuesDe: 4, titulo: 'Autores de guías japonesas de cáncer con pagos de la industria',
      alt: 'Barras con el porcentaje de 326 autores de guías de cáncer que recibieron pagos: 78,2 % al menos uno, 25,8 % más de 10.000 dólares, 5,2 % más de 50.000 y 0,9 % más de 100.000.',
      eje: 'Autores, en %',
      barras: [
        { etiqueta: 'Al menos un pago', valor: 78.2, rotulo: '78,2 %', tono: 'alerta' },
        { etiqueta: 'Más de 10.000 dólares', valor: 25.8, rotulo: '25,8 %', tono: 'alerta' },
        { etiqueta: 'Más de 50.000 dólares', valor: 5.2, rotulo: '5,2 %', tono: 'normal' },
        { etiqueta: 'Más de 100.000 dólares', valor: 0.9, rotulo: '0,9 %', tono: 'normal' },
      ],
      nota: 'Seis guías de cáncer de Japón; 326 autores.',
      fuente: 'Saito y otros, 2019 [6].',
    },
    {
      tipo: 'flujo', despuesDe: 1, titulo: '¿Esta entrega se reporta?',
      alt: 'Flujo de dos preguntas para saber si una entrega a un profesional de la salud se reporta al Registro de Transferencias de Valor.',
      preguntas: [
        {
          pregunta: '¿Es a un empleado propio o para un estudio de mercado?',
          respuestas: [
            { cuando: 'Sí', hacer: 'No es una transferencia de valor [2].', tono: 'normal' },
            { cuando: 'No', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
          ],
        },
        {
          pregunta: '¿Lo entregado al mismo receptor en el semestre supera un salario mínimo mensual?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Se reporta en su modalidad, con soporte y consentimiento [2].', tono: 'alerta' },
            { cuando: 'No', hacer: 'No se reporta, pero se guarda el soporte [2].', tono: 'bien' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'alerta',
      titulo: 'Declarar no basta',
      texto: 'Un conflicto de interés se maneja: se declara, quien lo tiene se aparta de las decisiones relacionadas y la mayoría de quienes deciden no deben tenerlo.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuándo se reporta una transferencia de valor en Colombia?',
      opciones: [
        { texto: 'Siempre, sin importar el monto, la modalidad ni el receptor.', correcta: false, retro: 'Hay un umbral por receptor y semestre.' },
        { texto: 'Si a un receptor le entregan más de un salario mínimo por semestre.', correcta: true, retro: 'Correcto [2].' },
        { texto: 'Solo cuando el receptor lo pide por escrito a la empresa que paga.', correcta: false, retro: 'El reporte es una obligación de la empresa.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 2,
      pregunta: '¿Qué puede hacer un médico con la información reportada a su nombre?',
      opciones: [
        { texto: 'Nada, porque la información la maneja solo la empresa.', correcta: false, retro: 'La norma da derechos al receptor.' },
        { texto: 'Consultarla y pedir que se corrija, actualice o suprima.', correcta: true, retro: 'Exacto [2].' },
        { texto: 'Exigir que nunca se publique ningún dato de la transferencia.', correcta: false, retro: 'Los datos impersonales y las cifras se publican.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 4,
      pregunta: '¿Qué estrategia de manejo exigía la mayor parte de las políticas de conflictos de interés revisadas?',
      opciones: [
        { texto: 'Desprenderse del interés financiero, en el 6 % de ellas.', correcta: false, retro: 'Fue la menos exigida.' },
        { texto: 'Declarar los conflictos, en el 92 % de ellas.', correcta: true, retro: 'Correcto [3].' },
        { texto: 'Abstenerse de votar, en todas las políticas revisadas.', correcta: false, retro: 'Solo el 39 % lo exigía.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 3, titulo: 'Piensa en una guía', texto: 'Mira el caso clínico de asma y pregúntate quién escribió la guía que se usa para tratarla y si declaró sus conflictos.', boton: 'Ver el caso', ruta: '/casos-clinicos/asma' },
    { titulo: 'Repasa la regulación', texto: 'El examen de asuntos regulatorios incluye preguntas sobre normas del sector salud en Colombia.', boton: 'Ir al examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'Zapata responde a la cardióloga',
    enunciado: 'La cardióloga recibe honorarios por charlas y fue invitada al comité que elegirá los anticoagulantes del hospital.',
    pasos: [
      { titulo: 'Contrato', accion: 'Verifica que los honorarios respondan a un contrato de servicios real.', porque: 'Una prebenda sin relación contractual formal está prohibida [7].' },
      { titulo: 'Reporte', accion: 'Confirma que los pagos se reportan como honorarios por contratos de servicios.', porque: 'Es una de las once modalidades del registro [2].' },
      { titulo: 'Consentimiento', accion: 'Le explica qué datos se publicarán y que puede consultarlos y pedir correcciones.', porque: 'El consentimiento debe ser previo, expreso e informado [2].' },
      { titulo: 'Conflicto', accion: 'Le recomienda declarar la relación al hospital y no votar sobre los anticoagulantes de la empresa.', porque: 'Abstenerse de votar es una estrategia reconocida de manejo [3].' },
    ],
    conclusion: 'La cardióloga participa en el comité con su relación declarada y se aparta de la decisión en la que tiene un interés secundario.',
  },
  practica: {
    titulo: 'El comité de la sociedad científica',
    objetivo: [3, 4],
    enunciado: 'Una sociedad científica va a escribir una guía sobre diabetes. Siete de sus once panelistas reciben pagos de laboratorios, incluido quien preside.',
    preguntas: [
      '¿Qué problema de composición tiene el panel?',
      '¿Qué estrategias de manejo recomiendas?',
      '¿Por qué no basta con publicar las declaraciones?',
    ],
    pistas: [
      'Piensa en la mayoría y en quien preside.',
      'Revisa la tabla de estrategias.',
      'Recuerda lo que pasó con las guías japonesas.',
    ],
    solucion: [
      'La mayoría tiene conflictos y quien preside también; algunas políticas exigen lo contrario [3].',
      'Una presidencia sin conflictos, una mayoría sin conflictos y la abstención de redactar o votar en las secciones relacionadas [3].',
      'Porque declarar no elimina el riesgo; en Japón los métodos de declaración de las guías parecían insuficientes [6].',
    ],
  },
  caso: {
    titulo: 'El médico que no quiere aparecer',
    objetivo: [2],
    contexto: 'Un médico acepta dictar una conferencia pagada, pero pide que su nombre no aparezca en ningún registro.',
    pregunta: '¿Qué le responde Zapata?',
    opciones: [
      { texto: 'Que no hay problema, porque la empresa puede omitir el reporte.', correcta: false, retro: 'El reporte es obligatorio si se supera el umbral.' },
      { texto: 'Que se reporta igual, y su nombre se publica solo si consiente.', correcta: true, retro: 'Correcto. Se reporta, y la publicación a su nombre requiere consentimiento [2].' },
      { texto: 'Que se le pague en especie, así no queda ningún registro del pago.', correcta: false, retro: 'Los pagos en especie también son transferencias de valor.' },
    ],
  },
  errores: [
    { error: 'Pensar que reportar un pago lo vuelve aceptable.', correccion: 'Las dádivas sin relación contractual están prohibidas aunque se reporten [7].' },
    { error: 'Pagar en especie para evitar el registro.', correccion: 'La transferencia de valor incluye entregas en dinero o en especie [2].' },
    { error: 'Creer que declarar un conflicto lo resuelve.', correccion: 'Las políticas también piden abstenerse de redactar o votar, y paneles con mayoría sin conflictos [3].' },
    { error: 'Suponer que la autorregulación da la misma transparencia.', correccion: 'En el Reino Unido, solo el 21,7 % de los pagos se publicaba con nombre del receptor [1].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuál es el objetivo del Registro de Transferencias de Valor?', respuesta: 'Contribuir a la transparencia en las relaciones del sector salud y facilitar políticas públicas basadas en esos datos.' },
    { objetivo: 2, pregunta: '¿Qué requiere la empresa para publicar el valor pagado a nombre de una persona?', respuesta: 'Su consentimiento previo, expreso e informado.' },
    { objetivo: 3, pregunta: '¿Qué país tenía la base pública de pagos de mayor accesibilidad en la revisión europea?', respuesta: 'Francia, con Transparence Santé.' },
    { objetivo: 4, pregunta: '¿Qué porcentaje de autores de seis guías japonesas de cáncer recibió pagos de la industria?', respuesta: 'El 78,2 %.' },
  ],
  resumen: [
    'Una transferencia de valor es una entrega en dinero o en especie a un receptor del sector salud, y se reporta al superar el umbral semestral [2].',
    'El receptor da su consentimiento para la publicación a su nombre y puede consultar y corregir lo reportado [2].',
    'La divulgación varía mucho entre países, y la autorregulación suele dar menos transparencia que la regulación pública [1,4,5].',
    'Un conflicto de interés se declara y se maneja con abstención y paneles con mayoría sin conflictos [3,6].',
  ],
  referencias: [OZIERANSKI2023, RES2881, BREMS, FABBRI, OZIERANSKI2021, SAITO, LEY1438_DADIVAS],
  keywords: ['transferencias de valor', 'conflictos de interés', 'Resolución 2881 de 2018', 'transparencia', 'guías clínicas', 'promoción ética'],
};
