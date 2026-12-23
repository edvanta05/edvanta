/**
 * Unidad 1, clase 2. El mapa de actores: quién prescribe, quién dispensa,
 * quién paga y quién usa.
 *
 * Fuentes leídas completas en la compilación jurídica del INVIMA: Decreto 2200
 * de 2005, compilado en el Decreto 780 de 2016; Ley 100 de 1993, artículos 156
 * y 177; Resolución 2881 de 2018; Decreto 334 de 2022, capítulo V; Resolución
 * 1896 de 2023. Artículos leídos completos en PMC: Lee y otros, 2024; Londoño
 * Agudelo y otros, 2020; Tulloch-Reid y otros, 2025, que es un preprint.
 * Leídos en el resumen de PubMed: Vacca y otros, 2011; Tsuji y otros, 2022.
 *
 * Doña Rubiela, su hija y el equipo del laboratorio son ficticios.
 */
import { DEC2200, LEY100, RES2881, DEC334, RES1896, LEE, VACCA, TSUJI, LONDONO, CATCH } from './fuentes.mjs';

export default {
  titulo: 'El mapa de actores: quién prescribe, quién dispensa, quién paga y quién usa',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida de nuevo al Curso de Fundamentos del Marketing Farmacéutico. En la clase anterior viste que en el medicamento quien elige no siempre es quien usa ni quien paga. Hoy vas a ponerles nombre y apellido a esos papeles en Colombia. Vas a dibujar el mapa de una decisión real, actor por actor. Ten a mano una fórmula médica, tuya o de alguien de tu casa.',
  },
  objetivo: 'Al terminar vas a poder dibujar el mapa de decisión de un medicamento en Colombia y decir qué necesita cada actor y qué regla limita lo que se le puede decir.',
  gancho: {
    titulo: 'El losartán de doña Rubiela',
    texto: 'Doña Rubiela tiene sesenta y tres años, vive en Bello y es hipertensa. Cada mes recoge su losartán en el punto de entrega de su EPS. El médico general lo formuló por su nombre genérico. La marca que recibe cambia según el contrato del mes. Cuando el punto de entrega no lo tiene, su hija lo compra en la droguería del barrio. Y a veces doña Rubiela se salta la pastilla porque la marea. Mientras tanto, en un laboratorio, un equipo recibe una meta: vender más losartán. La primera pregunta del equipo es la de hoy: ¿a quién le hablamos?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/servicio-farmaceutico-recepcion.webp', ancho: 1200, alto: 800,
      alt: 'Personal de un servicio farmacéutico revisa medicamentos en una tableta y en un lector de códigos, entre estantes con cajas.',
      pie: 'Entre la fórmula y el paciente hay un servicio farmacéutico. Ahí se verifica, se entrega y se explica. También ahí se decide, muchas veces, qué marca sale del estante.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/plan-de-ventas-por-tipo-de-institucion.webp', ancho: 669, alto: 495,
      credito: { fuente: 'Lee C, Tsui A, Xu S, et al. BMC Public Health. 2024;24:2153, figura 1', url: 'https://doi.org/10.1186/s12889-024-19642-z', licencia: 'CC BY 4.0' },
      alt: 'Diapositiva en inglés de una empresa farmacéutica con dos bloques, práctica comunitaria y centros académicos, cada uno con sus objetivos y estrategias de venta.',
      pie: 'Diapositiva interna de 2014 de una empresa que vendía un aerosol de fentanilo, revelada en un juicio en Estados Unidos. Divide el mercado entre consultorios comunitarios y centros académicos. En los académicos pide identificar «campeones» y a los miembros del comité que decide qué medicamentos entran. Es un mapa de actores usado para mal.',
    },
    {
      tipo: 'revista', despuesDe: 3, src: '/img/clases/estante-de-dispensacion-con-medicamentos-parecidos.webp', ancho: 780, alto: 520,
      credito: { fuente: 'Tsuji T, Nagata K, Sasaki K, et al. J Pharm Health Care Sci. 2022;8:23, figura 2', url: 'https://doi.org/10.1186/s40780-022-00254-x', licencia: 'CC BY 4.0' },
      alt: 'Dibujo de varias cuadrículas de un estante de dispensación con cajas de medicamentos japoneses de nombres parecidos y concentraciones distintas, colocadas en casillas vecinas.',
      pie: 'Estantes de un experimento con doce farmacéuticos en Japón. Pusieron juntos medicamentos de nombre parecido y dos concentraciones. Sin foto del producto en la fórmula, se equivocaron en el 11,1 % de las entregas; con foto, en el 2,8 %. Dónde y cómo se ve un empaque también es un asunto de seguridad.',
    },
  ],
  activacion: [
    { pregunta: 'Mira la fórmula que tienes a mano. ¿Aparece una marca o el nombre genérico del medicamento?', respuesta: 'En Colombia la fórmula debe llevar el nombre genérico, la Denominación Común Internacional. Si ves una marca, quien la escribió la agregó. Esa sola regla cambia el mapa de quién elige la marca.' },
    { pregunta: '¿Quién crees que tiene más peso en la marca de losartán que recibe doña Rubiela: su médico, su EPS o ella misma?', respuesta: 'En su caso, la EPS y su red de entrega, por el contrato. El médico eligió el principio activo. Ella decide algo que nadie más puede decidir: si se la toma.' },
  ],
  objetivos: [
    'Nombrar los cuatro papeles de la decisión de un medicamento y quién los ocupa en Colombia.',
    'Explicar qué puede y qué no puede hacer el dispensador según la norma, y lo que ocurre en la práctica.',
    'Reconocer a los actores institucionales que influyen en la decisión: comités, entidades de salud y compradores.',
    'Decidir qué se le puede comunicar a cada actor según la condición de venta y la norma.',
    'Dibujar el mapa de decisión de un producto concreto.',
  ],
  conceptos: [
    { icono: 'FileText', termino: 'Prescripción', definicion: 'La orden escrita de un medicamento, hecha por personal de salud autorizado, después de evaluar al paciente y con el nombre genérico [1].' },
    { icono: 'PackageCheck', termino: 'Dispensación', definicion: 'La entrega de uno o más medicamentos a un paciente con la información sobre su uso adecuado, a cargo del químico farmacéutico o del regente de farmacia [1].' },
    { icono: 'Users', termino: 'Comité de Farmacia y Terapéutica', definicion: 'Grupo permanente de cada institución prestadora que fija sus políticas de prescripción, dispensación y uso de medicamentos [1].' },
    { icono: 'Building2', termino: 'Entidad promotora de salud', definicion: 'La que afilia a las personas y debe garantizarles el plan de salud obligatorio, que incluye medicamentos esenciales [2].' },
    { icono: 'Scale', termino: 'Transferencia de valor', definicion: 'Entrega de dinero, bienes o servicios de la industria a un actor del sector salud. Por encima de un monto, se reporta al registro del Ministerio [3].' },
  ],
  mapa: {
    centro: 'Quién decide un medicamento en Colombia',
    ramas: [
      { titulo: 'Prescribe', icono: 'FileText', nodos: ['Médico u odontólogo', 'Nombre genérico', 'Guías y comité'] },
      { titulo: 'Dispensa', icono: 'PackageCheck', nodos: ['Químico farmacéutico o regente', 'Exige la fórmula', 'No sustituye ni induce'] },
      { titulo: 'Paga', icono: 'Landmark', nodos: ['EPS y su red', 'Gasto de bolsillo', 'Compradores institucionales'] },
      { titulo: 'Usa', icono: 'UserCheck', nodos: ['Paciente', 'Cuidador', 'Decide si lo toma'] },
      { titulo: 'Qué se puede decir', icono: 'Gavel', nodos: ['Según condición de venta', 'Sin incentivos al que vende', 'Transferencias reportadas'] },
    ],
  },
  secciones: [
    {
      titulo: 'Cuatro papeles, a veces cuatro personas',
      parrafos: [
        'La decisión de un medicamento tiene cuatro papeles. Alguien lo prescribe, alguien lo dispensa, alguien lo paga y alguien lo usa. En una compra común, una sola persona hace los cuatro. En salud, rara vez.',
        'La norma colombiana reconoce esos papeles de forma indirecta. La publicidad de un medicamento con fórmula solo puede dirigirse a profesionales de la medicina y la odontología [4]. La resolución vigente habla de los profesionales facultados por la ley para prescribir [5]. Ese es el primer actor.',
        'El segundo es quien dispensa. La norma lo define como la entrega del medicamento con la información sobre su uso adecuado, y se la encarga al químico farmacéutico o al regente de farmacia [1]. El tercero es quien paga. En Colombia, muchas veces es la entidad promotora de salud, que debe garantizar a sus afiliados un plan con medicamentos esenciales [2]. El cuarto es quien lo toma, y con frecuencia quien lo cuida.',
        'Un mapa de actores no es un organigrama. Es la respuesta a tres preguntas para cada papel: quién lo ocupa, qué necesita y qué regla limita lo que se le puede decir. Con esas tres respuestas se planea todo lo demás.',
      ],
    },
    {
      titulo: 'El que firma la fórmula y quienes lo rodean',
      parrafos: [
        'En Colombia, toda prescripción se hace por escrito, después de evaluar al paciente y registrarlo en la historia clínica [1]. Se escribe con la Denominación Común Internacional, es decir, con el nombre genérico [1]. El médico elige el principio activo, la dosis y la duración. La marca, muchas veces, la decide otro.',
        'Ese otro puede ser una institución. Toda institución prestadora debe tener un Comité de Farmacia y Terapéutica [1]. El comité fija las políticas de prescripción, dispensación y uso, y opina sobre las guías de manejo de las enfermedades más frecuentes [1]. Para un producto nuevo, convencer a un médico sirve de poco si el comité de su clínica no lo incluye.',
        'Las empresas lo saben. En los documentos de una empresa de opioides, revelados en un juicio, el plan para los centros académicos pedía identificar campeones y averiguar quiénes eran los miembros del comité que decidía los medicamentos [6]. En los consultorios pequeños, buscaba a enfermeras y a otros profesionales con menos formación en dolor [6].',
        'Ese plan es un ejemplo de lo que no se hace. Su forma, sin embargo, enseña algo. El mapa de un medicamento incluye a quien firma, a quien opina sobre la lista de la institución y a quien influye en ambos.',
      ],
    },
    {
      titulo: 'El que entrega el medicamento',
      parrafos: [
        'La droguería no es un simple punto de venta. La norma le da al dispensador obligaciones concretas. Debe verificar que la fórmula esté hecha por personal autorizado y exigirla cuando la etiqueta diga venta bajo fórmula médica [1].',
        'También le pone prohibiciones que tocan de frente al marketing. No puede cambiar el principio activo, la concentración ni la dosis formulada [1]. No puede recomendar a los usuarios el uso de medicamentos. Y no puede inducir a nadie a comprar un producto que reemplace al prescrito o al que pidió [1].',
        'La práctica no siempre se parece a la norma. En 2011, un grupo de investigadores simuló compras en 263 droguerías de Bogotá. En el 80,3 % les vendieron antibiótico sin fórmula [7]. En una de cada cinco, el vendedor preguntó edad o síntomas, pero para ofrecer otro medicamento o cambiar el antibiótico [7]. Nadie preguntó por alergias.',
        'El dispensador también se equivoca por razones de diseño. En un experimento en Japón, medicamentos de nombre parecido puestos en casillas vecinas aumentaron los errores de entrega [8]. Ver la foto del producto en la fórmula los redujo [8]. El empaque y su lugar en el estante, que suelen pensarse como marketing, también deciden la seguridad.',
      ],
    },
    {
      titulo: 'El que paga, que no siempre es uno solo',
      parrafos: [
        'La Ley 100 de 1993 estableció que todos los afiliados reciben un plan de salud con atención y medicamentos esenciales [2]. Las entidades promotoras de salud deben organizar y garantizar que ese plan llegue a sus afiliados [2]. Ellas contratan, y su red decide qué marca de un genérico se entrega.',
        'Pero el paciente también paga. En un barrio de bajos ingresos de Medellín, se encuestaron 410 hogares con un adulto hipertenso. Tres de cada cuatro pacientes tenían gastos de bolsillo por su hipertensión [9]. La mayor parte se iba en transporte a las citas y en la dieta recomendada. Del gasto médico, la mayor parte era para medicamentos [9].',
        'Hay un tercer pagador menos visible: quien compra para una institución. La norma colombiana lo incluye entre los receptores de transferencias de valor, junto con quienes prescriben, las entidades de salud y las organizaciones de pacientes [3]. Si un laboratorio le entrega dinero o bienes por encima de un salario mínimo en seis meses, debe reportarlo [3].',
        'Para el marketing, esto significa que el pagador también es un público. Pero es un público vigilado. Lo que se le ofrece queda registrado.',
      ],
    },
    {
      titulo: 'El que usa, y quien lo acompaña',
      parrafos: [
        'Al final de la cadena está la persona que se toma el medicamento. Tiene una decisión que nadie le puede quitar: tomarlo o no. Un producto que no se toma no funciona, por bueno que sea.',
        'Un estudio preliminar, todavía sin revisión por pares, comparó pacientes hipertensos de Jamaica y Colombia [10]. En Colombia, el 11,8 % reportó adherencia media o baja, frente al 49,3 % en Jamaica [10]. Los colombianos hablaban más con su médico sobre el plan de tratamiento. Solo el 7,8 % contó que el farmacéutico le habló de cambiar el medicamento [10].',
        'Ese dato muestra una oportunidad. En Colombia el farmacéutico habla poco con el paciente, y el paciente decide en su casa. Para llegarle hay caminos permitidos. La norma admite programas de apoyo a pacientes ya diagnosticados y campañas educativas, siempre sin publicidad ni promoción [5].',
        'El cuidador cuenta tanto como el paciente. La hija de doña Rubiela compra cuando falta el medicamento y le recuerda la dosis. Un buen mapa la incluye, con lo que necesita saber y con el límite de lo que se le puede decir.',
      ],
    },
    {
      titulo: 'Cómo se dibuja el mapa de un producto',
      parrafos: [
        'Vuelve el equipo del laboratorio. Para el losartán, que se vende con fórmula, el mapa queda así. Al médico se le puede llevar evidencia por canales restringidos, con todas las advertencias y la bibliografía [4]. Al comité de la institución, información técnica y de costos. A la entidad de salud, una oferta comercial, sin regalos que no se puedan reportar [3].',
        'A la droguería no se le puede pedir que cambie una marca por otra. Tampoco se le pueden dar incentivos al personal que vende el producto [1,5]. Sí se puede apoyar con información para dispensar mejor. A doña Rubiela y a su hija no se les puede hacer publicidad del losartán. Sí se les puede ofrecer educación sobre la hipertensión que no nombre la marca [5].',
        'El equipo descubre algo incómodo. La meta de vender más losartán se cumple mejor si doña Rubiela no se salta la pastilla. Y eso no depende de una campaña de marca. Depende de que alguien le explique por qué la marea y qué hacer, como lo pide la propia norma al hablar de adherencia [5].',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'esquema', despuesDe: 1, titulo: 'Los cuatro papeles de la decisión',
      alt: 'Cuatro recuadros: prescribe, dispensa, paga y usa. Cada uno dice quién lo ocupa en Colombia y qué necesita.',
      nodos: [
        { icono: 'FileText', titulo: 'Prescribe', efecto: 'Elige el principio activo', texto: 'Médico u odontólogo. Necesita evidencia y advertencias completas.', tono: 'normal' },
        { icono: 'PackageCheck', titulo: 'Dispensa', efecto: 'Entrega y explica', texto: 'Químico farmacéutico o regente. Necesita información para entregar bien.', tono: 'normal' },
        { icono: 'Landmark', titulo: 'Paga', efecto: 'Contrata y elige la marca', texto: 'EPS, institución o el propio paciente. Necesita costo y resultados.', tono: 'alerta' },
        { icono: 'UserCheck', titulo: 'Usa', efecto: 'Decide si lo toma', texto: 'Paciente y cuidador. Necesitan entender para qué y cómo.', tono: 'bien' },
      ],
      resultado: 'Para cada papel se responde: quién lo ocupa, qué necesita y qué regla limita el mensaje.',
      nota: 'Elaboración propia con el Decreto 2200 de 2005 y la Ley 100 de 1993 [1,2].',
    },
    {
      tipo: 'grafico', despuesDe: 3, titulo: 'Compras simuladas de antibiótico en droguerías de Bogotá',
      alt: 'Tres barras. En el 80,3 % de 263 droguerías vendieron antibiótico sin fórmula. En el 19,7 % cumplieron la norma. En el 20,1 % el vendedor preguntó edad o síntomas.',
      eje: 'Porcentaje de las 263 droguerías visitadas',
      barras: [
        { etiqueta: 'Vendieron sin fórmula', valor: 80.3, rotulo: '80,3 %', tono: 'alto' },
        { etiqueta: 'Cumplieron la norma', valor: 19.7, rotulo: '19,7 %', tono: 'bien' },
        { etiqueta: 'Preguntaron edad o síntomas', valor: 20.1, rotulo: '20,1 %', tono: 'normal' },
      ],
      nota: 'El estudio es de 2011. Muestra el peso real del mostrador, no la situación de hoy.',
      fuente: 'Vacca y otros, 2011 [7].',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: '¿Qué le puedo decir a este actor?',
      alt: 'Flujo de tres preguntas: si el producto requiere fórmula, si se le habla al que vende y si se le entrega algo de valor a un actor del sector.',
      preguntas: [
        {
          pregunta: '¿El producto se vende con fórmula?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Publicidad solo a quien prescribe, por canales restringidos. Al paciente, solo información no publicitaria.', tono: 'alerta', sigue: true },
            { cuando: 'No', hacer: 'Se puede anunciar al público con las leyendas obligatorias y avisando antes al INVIMA.', tono: 'normal', sigue: true },
          ],
        },
        {
          pregunta: '¿Le hablas a quien dispensa?',
          respuestas: [
            { cuando: 'Para informar', hacer: 'Información técnica para entregar mejor.', tono: 'bien', sigue: true },
            { cuando: 'Para que cambie la marca', hacer: 'No. El dispensador no puede sustituir lo prescrito ni inducir la compra de otro.', tono: 'alto' },
          ],
        },
        {
          pregunta: '¿Le entregas algo de valor a un actor del sector?',
          respuestas: [
            { cuando: 'Más de un salario mínimo en seis meses', hacer: 'Se reporta al Registro de Transferencias de Valor.', tono: 'alerta' },
            { cuando: 'Al personal que vende un producto de venta libre', hacer: 'No. Están prohibidos los incentivos en dinero o en especie.', tono: 'alto' },
          ],
        },
      ],
      fuente: 'Decreto 334 de 2022, Decreto 2200 de 2005, Resolución 2881 de 2018 y Resolución 1896 de 2023 [4,1,3,5].',
    },
    {
      tipo: 'tabla', despuesDe: 6, titulo: 'El mapa del losartán de doña Rubiela',
      alt: 'Tabla con cinco actores, quién es cada uno en el caso, qué necesita y qué se le puede comunicar.',
      columnas: ['Actor', 'Quién es', 'Qué necesita', 'Qué se le puede comunicar'],
      filas: [
        ['Prescriptor', 'Médico general de la IPS', 'Evidencia y seguridad', 'Publicidad restringida, completa y con bibliografía'],
        ['Comité', 'Comité de Farmacia y Terapéutica', 'Eficacia, seguridad y costo', 'Información técnica'],
        ['Pagador', 'EPS y su red de entrega', 'Precio y abastecimiento', 'Oferta comercial; transferencias reportadas'],
        ['Dispensador', 'Punto de entrega y droguería', 'Información para entregar bien', 'Capacitación, sin pedir cambio de marca'],
        ['Usuaria y cuidadora', 'Doña Rubiela y su hija', 'Entender la dosis y los efectos', 'Educación sin marca'],
      ],
      fuente: 'Elaboración propia con las normas citadas [1,2,3,4,5].',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'El dispensador no es un canal de venta',
      texto: 'La norma le prohíbe cambiar lo formulado, recomendar medicamentos e inducir la compra de un sustituto. Una estrategia que le pida eso lo pone a incumplir.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 3,
      pregunta: 'Un laboratorio logra que varios médicos de una clínica quieran formular su producto nuevo, pero no aparece en la lista de la institución. ¿A quién le faltó tener en cuenta?',
      opciones: [
        { texto: 'Al Comité de Farmacia y Terapéutica de la clínica.', correcta: true, retro: 'Eso es. El comité fija las políticas de uso de medicamentos de la institución.' },
        { texto: 'A los pacientes de la clínica, que podrían pedirlo.', correcta: false, retro: 'Un medicamento con fórmula no se publicita al paciente. Y la lista no la deciden ellos.' },
        { texto: 'A la droguería más cercana a la clínica.', correcta: false, retro: 'La droguería no decide qué entra en la lista de una institución.' },
      ],
    },
    {
      despuesDe: 3, objetivo: 2,
      pregunta: 'Un paciente llega con una fórmula de un antihipertensivo. El dependiente le dice: «Lleve este otro, es mejor y más barato». ¿Qué pasa con la norma?',
      opciones: [
        { texto: 'Está bien, porque le ahorra dinero al paciente.', correcta: false, retro: 'El ahorro no cambia la regla. El dispensador no puede inducir la compra de un sustituto del prescrito.' },
        { texto: 'Está bien si el otro tiene el mismo efecto.', correcta: false, retro: 'Tampoco. La sustitución por iniciativa del que vende está prohibida.' },
        { texto: 'Incumple, porque induce a cambiar lo formulado.', correcta: true, retro: 'Correcto. El dispensador verifica y explica; no reemplaza la decisión del prescriptor.' },
      ],
    },
    {
      despuesDe: 6, objetivo: 4,
      pregunta: 'El equipo del losartán quiere regalar a la hija de doña Rubiela un pastillero con la marca y una frase sobre el producto. ¿Qué le dices?',
      opciones: [
        { texto: 'Que sí, porque el pastillero ayuda a la adherencia.', correcta: false, retro: 'La ayuda puede servir, pero con marca y frase es publicidad de un medicamento con fórmula al público.' },
        { texto: 'Que no con la marca; sí con educación que no la nombre.', correcta: true, retro: 'Exacto. Al paciente y al cuidador se les educa sin publicidad del producto.' },
        { texto: 'Que sí, si antes se lo informan al INVIMA.', correcta: false, retro: 'Avisar no convierte en permitida una publicidad prohibida.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: 'Repasa lo que necesita saber quien usa el losartán', texto: 'Abre el caso clínico de hipertensión y anota qué le explicarías al paciente y qué al médico.', boton: 'Ir al caso de hipertensión', ruta: '/casos-clinicos/hipertension-arterial' },
    { titulo: 'Practica el papel del dispensador', texto: 'Responde el examen de atención farmacéutica y fíjate en las preguntas sobre dispensación.', boton: 'Ir al examen', ruta: '/examenes/examen-de-atencion-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'El mapa de un analgésico de venta libre',
    enunciado: 'Una marca de ibuprofeno de venta libre quiere crecer en droguerías de barrio. El gerente pide el mapa de actores antes de planear la campaña.',
    pasos: [
      { titulo: 'Identifica al que elige', accion: 'Sin fórmula, elige el comprador, muchas veces con consejo del mostrador.', porque: 'La condición de venta libre cambia quién decide y permite hablarle al público [4].' },
      { titulo: 'Define el papel del dispensador', accion: 'Se le ofrece información para orientar bien: a quién no darlo, cuánto tomar y cuándo remitir.', porque: 'Puede informar sobre el uso adecuado, pero no inducir la compra de una marca en particular [1].' },
      { titulo: 'Revisa los incentivos', accion: 'Se descartan bonos o regalos al dependiente por vender la marca.', porque: 'La promoción de venta libre no puede dar incentivos al personal que vende el producto [5].' },
      { titulo: 'Ubica al que paga', accion: 'Paga el propio comprador, de su bolsillo.', porque: 'El precio y la presentación pesan más que en un medicamento cubierto por la EPS.' },
      { titulo: 'Escribe el límite de cada mensaje', accion: 'Al público, anuncio con leyendas obligatorias. Al mostrador, capacitación. Al comprador, consejo sobre uso seguro.', porque: 'Cada actor tiene un canal y una regla. El mapa los pone juntos para no mezclarlos.' },
    ],
    conclusion: 'El mapa de un producto de venta libre pone al comprador en el centro, pero deja al mostrador como orientador, no como vendedor de la marca.',
  },
  practica: {
    titulo: 'El inhalador del colegio',
    objetivo: [1, 5],
    enunciado: 'Un laboratorio vende un inhalador para el asma infantil, con fórmula. El niño lo usa en el colegio. La madre lo recoge en la EPS. La pediatra lo formuló en una clínica que tiene su comité. A veces la droguería del barrio lo vende cuando la EPS no lo entrega a tiempo.',
    preguntas: [
      '¿Quién ocupa cada uno de los cuatro papeles?',
      '¿Qué actor institucional influye en la decisión?',
      '¿Qué le puede comunicar el laboratorio a la madre?',
    ],
    pistas: [
      'Hay más de una persona en el papel de quien usa.',
      'Piensa en la lista de medicamentos de la clínica.',
      'Es un medicamento con fórmula.',
    ],
    solucion: [
      'Prescribe la pediatra. Dispensa el punto de entrega de la EPS o la droguería. Paga la EPS, y a veces la familia. Usa el niño, con la madre y el colegio como apoyo.',
      'El Comité de Farmacia y Terapéutica de la clínica, que fija la política de uso de medicamentos [1].',
      'Educación sobre el asma y la técnica del inhalador, sin publicidad ni marca, por ejemplo dentro de un programa de apoyo a pacientes [5].',
    ],
  },
  caso: {
    titulo: 'La meta trimestral',
    objetivo: [2, 4],
    contexto: 'El equipo del losartán debe subir las ventas un 10 % en tres meses. Tiene presupuesto para una sola acción. Las propuestas sobre la mesa son tres.',
    pregunta: '¿Cuál apruebas?',
    opciones: [
      { texto: 'Un bono para los dependientes que cambien otras marcas por la nuestra.', correcta: false, retro: 'Pide al dispensador inducir la sustitución de lo formulado, y la norma se lo prohíbe.' },
      { texto: 'Un programa educativo sin marca sobre adherencia en hipertensión.', correcta: true, retro: 'Correcto. Es permitido, ayuda al paciente y, si más personas toman su pastilla, también crece la venta.' },
      { texto: 'Anuncios en redes sociales dirigidos a pacientes hipertensos.', correcta: false, retro: 'El losartán se vende con fórmula. Su publicidad está prohibida en redes sociales.' },
    ],
  },
  errores: [
    { error: 'Creer que el médico decide la marca que recibe el paciente.', correccion: 'La fórmula va con nombre genérico. En muchos casos la marca la define el contrato de la EPS o el punto de entrega [1,2].' },
    { error: 'Tratar al dispensador como un vendedor más.', correccion: 'Tiene obligaciones sanitarias. No puede sustituir lo formulado ni inducir la compra de otro producto [1].' },
    { error: 'Olvidar al comité de la institución.', correccion: 'El Comité de Farmacia y Terapéutica fija las políticas de uso. Un producto fuera de su lista llega poco a los pacientes [1].' },
    { error: 'Pensar que los regalos a compradores institucionales son asunto privado.', correccion: 'Por encima de un salario mínimo en seis meses se reportan al Registro de Transferencias de Valor [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los cuatro papeles de la decisión de un medicamento?', respuesta: 'Prescribir, dispensar, pagar y usar.' },
    { objetivo: 1, pregunta: '¿Con qué nombre debe escribirse una fórmula en Colombia?', respuesta: 'Con la Denominación Común Internacional, es decir, el nombre genérico.' },
    { objetivo: 2, pregunta: '¿Qué tres cosas le prohíbe la norma al dispensador que tocan al marketing?', respuesta: 'Cambiar lo formulado, recomendar medicamentos a los usuarios e inducir la compra de un sustituto.' },
    { objetivo: 3, pregunta: '¿Qué hace el Comité de Farmacia y Terapéutica?', respuesta: 'Fija las políticas de prescripción, dispensación y uso de medicamentos de la institución y opina sobre sus guías de manejo.' },
    { objetivo: 4, pregunta: '¿Cuándo se reporta una transferencia de valor?', respuesta: 'Cuando lo entregado a un mismo receptor supera un salario mínimo mensual en un periodo de seis meses.' },
    { objetivo: 5, pregunta: '¿Qué tres preguntas respondes para cada actor del mapa?', respuesta: 'Quién ocupa el papel, qué necesita y qué regla limita lo que se le puede decir.' },
  ],
  resumen: [
    'Un medicamento tiene cuatro papeles: prescribe, dispensa, paga y usa. En Colombia suelen ser personas distintas.',
    'La fórmula va con nombre genérico. La marca la deciden muchas veces la EPS y su red.',
    'El dispensador tiene obligaciones: no sustituye, no recomienda y no induce la compra de otro producto.',
    'Comités, entidades de salud y compradores también deciden, y lo que reciben de la industria se reporta.',
    'El paciente decide si se toma el medicamento. Educarlo sin marca es permitido y suele ser lo que más rinde.',
  ],
  referencias: [DEC2200, LEY100, RES2881, DEC334, RES1896, LEE, VACCA, TSUJI, LONDONO, CATCH],
  keywords: ['mapa de actores', 'prescripción', 'dispensación', 'comité de farmacia y terapéutica', 'EPS', 'transferencias de valor'],
};
