/**
 * Clase 3. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído completo: ICH Q9(R1) y OMS TRS 981 Anexo 2. Leído en lo que se cita: OMS TRS 986
 * (1.8 y 1.9), Gillings 2022 (guía europea de radiofármacos) y Hollá 2024 (escala de
 * seguridad en el trabajo).
 *
 * ISO 31000 es de pago y NO se leyó. Solo se dicen hechos de su página pública: edición,
 * fecha, que sirve para cualquier organización y que no se usa para certificar. La tercera
 * edición está en elaboración; un borrador no es norma y no se cuenta qué trae.
 *
 * El caso de Cajicá y sus personas son inventados.
 */
import { HOLLA, Q9, GILLINGS, TRS981, ISO31000, ISO31000B, TRS986 } from './fuentes.mjs';

export default {
  titulo: 'Marco internacional: ICH Q9(R1), OMS TRS 981 Anexo 2 e ISO 31000',
  estiloCitas: 'vancouver',
  duracion: 23,
  bienvenida: { texto: 'Bienvenida a quien empieza y a quien ya tiene la oficina llena de guías. Esta clase del Curso de Gestión de Riesgos en la Calidad Farmacéutica presenta los tres documentos internacionales que vas a oír nombrar en cualquier planta. No tienes que memorizarlos. Tienes que saber quién escribió cada uno, para quién y cuándo abrirlo. Con eso ya no te asusta ninguna sigla.' },
  objetivo: 'El objetivo de esta clase es que reconozcas qué aporta cada documento internacional sobre gestión de riesgos, qué edición está vigente y cuál conviene usar según el problema que tengas al frente.',
  gancho: {
    titulo: 'Cuatro documentos y una semana',
    texto: 'Maritza acaba de llegar a una planta de tabletas en Cajicá. Le dan una semana para escribir el primer procedimiento de gestión de riesgos. Sobre el escritorio le dejan tres carpetas: una dice ICH, otra dice OMS y la tercera dice ISO. Entonces entra Edgardo, de seguridad en el trabajo, con una cuarta hoja: «No sufras. Usa nuestra matriz, que ya está aprobada». Es una escala con colores, del uno al ciento veinticinco. Se ve lista para usar. ¿Con cuál empieza?',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Dos profesionales estudian juntas frente a un computador portátil.',
      pie: 'Antes de escribir un procedimiento conviene leer el documento original, y no la copia que alguien resumió.',
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/escala-de-riesgo-de-seguridad-en-el-trabajo.webp', ancho: 767, alto: 329,
      alt: 'Tabla de cinco niveles de riesgo con colores del verde al rojo. Cada nivel tiene un rango de puntos entre 1 y 125 y una acción recomendada.',
      pie: 'Una escala real de seguridad en el trabajo, publicada en 2024. El nivel más bajo llega hasta cuatro puntos y el rojo empieza en ciento uno. Fíjate en el último nivel: habla de peligro permanente de lesión y pide parar la actividad. La persona protegida es quien trabaja, no quien toma el medicamento [4].',
      credito: { fuente: 'Hollá K, Kuricová A, Kočkár S, et al. Front Public Health. 2024;12:1381879, figura 6', url: 'https://doi.org/10.3389/fpubh.2024.1381879', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/proceso-de-gestion-de-riesgos-ich-q9.webp', ancho: 749, alto: 820,
      alt: 'Diagrama vertical en inglés. Empieza con el inicio del proceso y sigue con evaluación, control, resultado y revisión del riesgo. A los lados van la comunicación y las herramientas.',
      pie: 'El recorrido de la guía Q9, dibujado en una guía europea para radiofármacos de 2022. De arriba hacia abajo: evaluar, controlar, entregar un resultado y revisar. La comunicación acompaña todo el camino. Un detalle para detectives: el primer paso dice «identificación del riesgo». La revisión de 2023 lo cambió por «identificación del peligro» [1,5].',
      credito: { fuente: 'Gillings N, Hjelstuen O, Behe M, et al. Eur J Nucl Med Mol Imaging. 2022;49(10):3353–64, figura 1', url: 'https://doi.org/10.1007/s00259-022-05738-4', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'La matriz de Edgardo está aprobada y funciona. ¿Qué le preguntarías antes de copiarla?',
      respuesta: 'A quién protege. Si la respuesta es «al trabajador», no sirve tal cual para decidir sobre una tableta que tomará un paciente.',
    },
    {
      pregunta: '¿Un documento internacional es automáticamente obligatorio en Colombia?',
      respuesta: 'No. Obliga cuando una norma colombiana lo adopta o lo exige. Si no, es una recomendación, aunque venga de un organismo muy respetado.',
    },
  ],
  objetivos: [
    'Identificar quién publica cada documento, para quién y con qué alcance.',
    'Distinguir una recomendación internacional de una obligación legal en Colombia.',
    'Verificar qué edición está vigente antes de citarla en un procedimiento.',
    'Escoger el documento que conviene según el problema.',
  ],
  conceptos: [
    { icono: 'Globe', termino: 'ICH', definicion: 'El Consejo Internacional de Armonización. Reúne autoridades sanitarias e industria para acordar guías técnicas sobre medicamentos. Su guía de gestión de riesgos es la Q9 [1].' },
    { icono: 'Landmark', termino: 'OMS', definicion: 'La Organización Mundial de la Salud. Publica guías para fabricantes y también para las autoridades que los vigilan [2].' },
    { icono: 'Layers', termino: 'ISO 31000', definicion: 'La norma de ISO con directrices para gestionar riesgos en cualquier organización, desde un banco hasta un hospital [3].' },
    { icono: 'FileCheck', termino: 'Edición vigente', definicion: 'La última versión publicada como definitiva. Un borrador en consulta todavía no lo es, aunque circule por correo.' },
  ],
  mapa: {
    centro: 'Marco internacional',
    ramas: [
      { titulo: 'ICH Q9(R1)', icono: 'Pill', nodos: ['Medicamentos', 'Principios, proceso y herramientas', 'Revisada en 2023'] },
      { titulo: 'OMS TRS 981', icono: 'Landmark', nodos: ['Fabricantes y autoridades', 'Un informe por evaluación', 'Publicada en 2013'] },
      { titulo: 'ISO 31000', icono: 'Layers', nodos: ['Cualquier organización', 'No se certifica', 'Edición de 2018'] },
      { titulo: 'Antes de usarlos', icono: 'Search', nodos: ['A quién protege', 'Qué edición es', 'Si obliga o recomienda'] },
    ],
  },
  secciones: [
    {
      titulo: 'La hoja que ya estaba aprobada',
      parrafos: [
        'La tentación de Maritza era enorme. La hoja de Edgardo tenía colores, puntajes, firmas y hasta logo. Solo faltaba cambiarle el título, y el viernes parecía estar a la vuelta de la esquina.',
        'Pero ella hizo algo sencillo. Tomó una falla de su planta, una tableta con el doble del fármaco, e intentó ponerle puntaje. La escala le preguntó por cortes, caídas y golpes. No encontró dónde poner a una señora que se marea en su casa tres días después.',
        'No es que la hoja fuera mala. Existe una para cada mundo, y esa estaba hecha para otro. Las escalas de **seguridad en el trabajo** combinan probabilidad y consecuencia, igual que las nuestras, pero la consecuencia le ocurre al trabajador [4]. Los números se parecen tanto que uno puede pasar de una a otra sin darse cuenta.',
        'Ahí quedó la primera regla de la semana. Antes de mirar los colores, pregunta **a quién protege** el documento. Con esa pregunta en la mano, Maritza abrió las tres carpetas.',
      ],
    },
    {
      titulo: 'ICH Q9, la guía de la casa',
      parrafos: [
        'La primera carpeta era la más corta y la más útil. La guía **ICH Q9** trata solo de una cosa: los riesgos para la calidad de los medicamentos, desde que se desarrollan hasta que se distribuyen [1]. Habla de principios activos, de productos terminados, de biológicos, de envases y de etiquetas. O sea, de lo que Maritza ve todos los días.',
        'Trae tres piezas. Los **principios**, que ya conoces: ciencia, paciente y esfuerzo a la medida. El **proceso**, con sus pasos en orden. Y las **herramientas**, desde una lluvia de causas hasta un árbol de fallas. La guía aclara que son ejemplos y no una lista obligatoria.',
        'Piensa en ella como en un libro de cocina. Te enseña a preparar, a probar y a saber cuándo está listo. No decide qué vas a servir esta noche. Esa parte sigue siendo tuya, porque nadie en Ginebra conoce tu mezcladora ni a tu proveedor de lactosa.',
        'Se aprobó en noviembre de 2005. Diecisiete años después, en enero de 2023, salió la primera revisión. Por eso su nombre termina en **R1**. Entre otras cosas, la revisión habla de la subjetividad, de cuánta formalidad usar y de los medicamentos que faltan [1]. Les dedicaremos una clase completa.',
        'La guía también dice lo que no pretende. No quiere crear exigencias nuevas por encima de la norma de cada país [1]. Es una recomendación técnica. Muy influyente, porque la usan autoridades e industria de muchas partes, pero recomendación.',
        'Un consejo de Maritza: revisa la fecha del archivo. En internet circula todavía la versión de 2005, y a simple vista son gemelas. La que tiene **R1** en la portada es la que vale.',
      ],
    },
    {
      titulo: 'La OMS y la mirada del inspector',
      parrafos: [
        'La segunda carpeta tenía un nombre de placa de carro: **TRS 981, Anexo 2**. Las letras significan Serie de Informes Técnicos. Es de 2013.',
        'Su historia es curiosa. Durante años, la guía de la OMS para medicamentos se apoyó en un método que nació en los **alimentos**: buscar los puntos críticos y vigilarlos. Seguramente lo has oído por sus siglas, **HACCP**. Después aparecieron guías hechas para la industria farmacéutica, con una mirada más amplia, y la OMS actualizó la suya [2].',
        'Comparte los dos principios de la guía Q9. Entonces, ¿para qué leer las dos? Porque esta le habla a alguien más: a la **autoridad**. Explica cómo un inspector puede usar el riesgo para decidir qué planta visitar primero. Da un ejemplo: cada seis, doce, dieciocho o veinticuatro meses, según el riesgo del sitio, y nunca más de treinta y seis [2]. Es un ejemplo de la OMS, no el calendario del INVIMA.',
        'También cuenta qué va a mirar ese inspector. Si el equipo puso la probabilidad demasiado baja. Si confió demasiado en que alguien detectaría la falla. Y pide algo muy concreto: que **cada evaluación tenga un informe**, corto o largo según el riesgo [2].',
        'Maritza subrayó esa parte. Leer lo que buscará quien te revisa es una forma barata de mejorar. Tomó una evaluación vieja de la planta y la leyó como si fuera ajena. En la columna de la probabilidad decía «baja» once veces seguidas, sin un solo dato al lado.',
        'Un año más tarde, la OMS llevó la gestión de riesgos a su guía de buenas prácticas de manufactura. Quedó como parte del sistema de calidad, con los mismos principios [6].',
      ],
    },
    {
      titulo: 'ISO 31000, el idioma común',
      parrafos: [
        'La tercera carpeta era la más amplia. **ISO 31000** da directrices para manejar riesgos en cualquier organización [3]. Sirve para un banco, una alcaldía o un colegio. No habla de tabletas, ni tiene por qué.',
        'Una aclaración antes de seguir: es una norma de pago, y aquí no te vamos a contar lo que dice por dentro. Quédate con lo que ISO publica en su página. La edición vigente es la segunda, de **2018**. Contiene directrices y no requisitos, así que **no se usa para certificar** [3]. Si alguien te ofrece certificar tu planta en ISO 31000, desconfía.',
        'Hay un detalle de calendario. ISO está trabajando en una tercera edición, que por ahora es un **borrador** [7]. Mientras no se publique, manda la de 2018. Poner un borrador en un procedimiento es como citar una ley que todavía están discutiendo.',
        '¿Le sirve a Maritza? Sí, para una conversación concreta. La gerencia habla de riesgos financieros, legales y de reputación. Un idioma común ayuda a que el riesgo de una tableta también se siente en esa mesa. Pero para decidir sobre la tableta, vuelve a la Q9.',
      ],
    },
    {
      titulo: 'Cada carpeta en su estante',
      parrafos: [
        'El viernes, Maritza presentó dos páginas. No copió ningún documento. Escribió para qué usaría cada uno.',
        'La **guía Q9** sería el esqueleto del procedimiento: los principios, los pasos y las palabras [1]. La **guía de la OMS** serviría para revisar el trabajo con ojos de inspector [2]. **ISO 31000** quedaría como referencia para hablar con la gerencia. Y la matriz de Edgardo seguiría donde estaba, cuidando a la gente de la planta.',
        'Edgardo preguntó si no era demasiado trabajo tener dos escalas. Maritza le mostró un caso: el polvo de un antibiótico. Para él, el problema es el operario que lo respira. Para ella, el problema es la tableta del turno siguiente, que puede quedar contaminada. **El mismo polvo, dos personas distintas.** Edgardo soltó la risa y le pidió copia.',
        'Al final, la gerente hizo la pregunta que siempre llega: «¿Y todo esto es obligatorio?». Maritza respondió con cuidado. Las tres son recomendaciones internacionales. Lo que obliga en Colombia está en nuestras resoluciones y decretos, y hay que leerlos para saber qué piden de verdad. Esa es la clase que sigue.',
        'La lista que se llevó la gerente cabía en una tarjeta. A quién protege, quién lo publica, qué edición es y si obliga. Cuatro preguntas para cualquier documento que aterrice en tu escritorio.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'linea_de_tiempo', despuesDe: 4,
      titulo: 'Cómo llegamos a los documentos de hoy',
      alt: 'ICH aprobó la Q9 en 2005; la OMS publicó su guía en 2013 y la llevó a las buenas prácticas en 2014; ISO publicó la edición vigente en 2018; ICH revisó la Q9 en 2023, e ISO trabaja en un borrador en 2026.',
      hitos: [
        { cuando: '2005', titulo: 'ICH Q9', texto: 'Primera guía de ICH sobre riesgos de calidad en medicamentos [1].', tono: 'normal' },
        { cuando: '2013', titulo: 'OMS TRS 981, Anexo 2', texto: 'La OMS actualiza su guía, que antes se apoyaba en un método de alimentos [2].', tono: 'bien' },
        { cuando: '2014', titulo: 'OMS TRS 986, Anexo 2', texto: 'La gestión de riesgos entra en las buenas prácticas de manufactura de la OMS [6].', tono: 'normal' },
        { cuando: '2018', titulo: 'ISO 31000, segunda edición', texto: 'Es la edición vigente [3].', tono: 'bien' },
        { cuando: '2023', titulo: 'ICH Q9(R1)', texto: 'Primera revisión de la guía. Es la versión vigente [1].', tono: 'bien' },
        { cuando: '2026', titulo: 'Borrador de ISO 31000', texto: 'La tercera edición está en elaboración. Todavía no reemplaza a la de 2018 [7].', tono: 'alerta' },
      ],
      nota: 'Hoy se citan la Q9(R1), los dos anexos de la OMS e ISO 31000 de 2018. Estado revisado en diciembre de 2026.',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Tres documentos frente a frente',
      alt: 'ICH Q9 se dirige a medicamentos, la OMS a fabricantes y autoridades, e ISO 31000 a cualquier organización; ninguno es por sí mismo una obligación legal en Colombia.',
      columnas: ['Pregunta', 'ICH Q9(R1)', 'OMS TRS 981, Anexo 2', 'ISO 31000:2018'],
      filas: [
        ['¿Para quién?', 'Industria y autoridades de medicamentos', 'Fabricantes y autoridades', 'Cualquier organización'],
        ['¿A quién protege?', '**Al paciente**', '**Al paciente**', 'Depende de la organización'],
        ['¿Qué trae?', 'Principios, proceso y ejemplos de herramientas', 'Proceso, papel de la autoridad y qué revisa el inspector', 'Directrices generales'],
        ['¿Cuándo abrirlo?', 'Al escribir el procedimiento y evaluar', 'Al revisar tu trabajo antes de una inspección', 'Al hablar de riesgos con toda la empresa'],
        ['¿Es gratis?', 'Sí', 'Sí', 'No'],
        ['¿Obliga por sí solo?', 'No', 'No', 'No'],
      ],
      fuente: 'ICH Q9(R1) [1], OMS TRS 981 [2] y página pública de ISO [3].',
    },
    {
      tipo: 'clave', despuesDe: 5, variante: 'idea',
      titulo: 'Cuatro preguntas para cualquier guía',
      texto: '¿A quién protege? ¿Quién la publica? ¿Qué edición es la vigente? ¿Obliga o recomienda? Si no puedes contestar las cuatro, todavía no la cites en tu procedimiento.',
    },
  ],
  pausas: [
    {
      despuesDe: 2, objetivo: 1,
      pregunta: '¿Por qué la matriz de seguridad en el trabajo no le servía a Maritza para evaluar una tableta?',
      opciones: [
        { texto: 'Porque mide el daño al trabajador, y no el daño al paciente.', correcta: true, retro: 'Exacto. Las dos usan probabilidad y consecuencia. Cambia la persona a la que se cuida, y con ella cambia toda la escala.' },
        { texto: 'Porque usa puntajes, y ICH Q9 no permite usar números.', correcta: false, retro: 'La guía acepta números y palabras. El problema no es que haya puntajes, sino lo que cada puntaje describe.' },
        { texto: 'Porque no la había aprobado una autoridad sanitaria.', correcta: false, retro: 'Las escalas las define cada empresa. Aunque alguien la aprobara, seguiría midiendo cortes y caídas.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 3,
      pregunta: 'Un colega quiere citar en el procedimiento «ISO 31000:2026». En diciembre de 2026, ¿qué le dices?',
      opciones: [
        { texto: 'Que está bien, porque la edición nueva ya reemplazó a la de 2018.', correcta: false, retro: 'Todavía no. Lo que hay es un borrador en elaboración. La edición de 2018 sigue vigente hasta que se publique la siguiente.' },
        { texto: 'Que cite la de 2018 y revise de nuevo cuando publiquen la tercera.', correcta: true, retro: 'Correcto. Se cita lo publicado y se deja una fecha para volver a mirar. Un borrador puede cambiar.' },
        { texto: 'Que cite las dos, para que el documento no se desactualice.', correcta: false, retro: 'Citar un borrador crea confusión: nadie sabe cuál se aplica. Mejor una sola edición y una revisión programada.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 4, titulo: '¿Cómo cambian las normas ISO?', texto: 'Este artículo compara la edición de 2015 y la de 2026 de ISO 9001. Te ayuda a ver qué pasa cuando una norma se renueva.', boton: 'Ver la comparación', ruta: '/articulos/iso-9001-2015-vs-2026' },
    { titulo: 'Practica con preguntas de regulación', texto: 'El examen de asuntos regulatorios te pone a distinguir normas, guías y autoridades. Te tomará pocos minutos.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-asuntos-regulatorios' },
  ],
  ejemploResuelto: {
    titulo: 'La primera página del procedimiento',
    enunciado: 'Maritza tiene que escribir el alcance y las referencias de su procedimiento. Un compañero le pasó un borrador que dice: «Este procedimiento cumple con ICH Q9 de 2005 e ISO 31000 certificada, exigidas por la ley». Hay cuatro problemas en una línea.',
    pasos: [
      { titulo: 'Corregir la edición', accion: 'Cambia «ICH Q9 de 2005» por «ICH Q9(R1), de 2023».', porque: 'La versión de 2005 fue revisada. Citar la anterior deja por fuera las definiciones nuevas.' },
      { titulo: 'Quitar la certificación', accion: 'Borra la palabra «certificada».', porque: 'ISO 31000 no se usa para certificar [3]. Dejarla ahí le quita credibilidad a todo lo demás.' },
      { titulo: 'Separar lo que obliga', accion: 'Mueve las guías a una lista llamada «Referencias técnicas» y abre otra que dice «Normas de obligatorio cumplimiento».', porque: 'Son recomendaciones. Decir que las exige la ley es un error que un inspector nota en segundos.' },
      { titulo: 'Decir a quién protege', accion: 'Escribe en el alcance: «Aplica a los riesgos que afectan la calidad del medicamento y a la persona que lo usa. No aplica a la seguridad de los trabajadores, que tiene su propio procedimiento».', porque: 'Así nadie mezcla las dos escalas.' },
    ],
    conclusion: 'La página nueva tiene más renglones y ninguna afirmación falsa. El procedimiento todavía no evalúa nada, pero ya sabe dónde está parado.',
  },
  practica: {
    titulo: 'Cuatro llamadas en una mañana', objetivo: 4,
    enunciado: 'Trabajas en calidad y recibes cuatro llamadas. La primera: producción quiere evaluar si una tableta puede contaminarse con el producto anterior. La segunda: la dirección quiere comparar el riesgo de calidad con el riesgo de perder un cliente grande. La tercera: en un mes viene una inspección, y quieres revisar si tus evaluaciones resisten preguntas. La cuarta: alguien de mantenimiento se quemó con vapor.',
    preguntas: [
      '¿Qué documento abrirías primero en cada llamada?',
      '¿En cuál de las cuatro no te sirve ninguno de los tres?',
      '¿Qué te falta por buscar en todas?',
    ],
    pistas: [
      'Empieza siempre por preguntar a quién se protege.',
      'Una de las guías le dedica varias páginas a lo que mira un inspector.',
      'Ninguno de los tres es una norma colombiana.',
    ],
    solucion: [
      '**Primera llamada:** ICH Q9(R1). Es un riesgo de calidad que termina en el paciente.',
      '**Segunda:** ISO 31000 puede dar un idioma común para comparar riesgos de tipos distintos. El dato de calidad se sigue evaluando con la Q9.',
      '**Tercera:** OMS TRS 981, Anexo 2. Cuenta qué revisa quien inspecciona, por ejemplo si la probabilidad quedó demasiado baja.',
      '**Cuarta:** ninguno de los tres. Es seguridad en el trabajo, con sus propias normas y su propia matriz.',
      'En todas falta lo mismo: buscar qué **obliga** la norma colombiana. Las guías orientan, pero no la reemplazan.',
    ],
  },
  caso: {
    titulo: 'El consultor con prisa', objetivo: 2,
    contexto: 'Un consultor visita la planta de Cajicá. Mira el procedimiento de Maritza y dice: «Esto no pasa una inspección. La guía Q9 es ley en todo el mundo y ustedes no tienen un comité para cada riesgo. Yo les vendo el paquete completo». La gerente mira a Maritza.',
    pregunta: '¿Qué debería contestar?',
    opciones: [
      { texto: 'Que contraten el paquete, porque tener más comités y más documentos siempre ayuda a pasar una inspección.', correcta: false, retro: 'La propia guía pide un esfuerzo a la medida del riesgo. Un comité para un rayón en una caja gasta el tiempo que necesita lo grave.' },
      { texto: 'Que la guía recomienda, que no pide un comité para todo y que lo obligatorio se busca en la norma colombiana.', correcta: true, retro: 'Bien contestado. Corrige el error sin despreciar la guía, y manda a la fuente correcta para saber qué obliga.' },
      { texto: 'Que la guía es extranjera, así que se puede dejar de usar sin que eso cambie nada en la planta.', correcta: false, retro: 'Que no sea ley no la vuelve inútil. Recoge lo que autoridades e industria consideran una buena forma de trabajar.' },
      { texto: 'Que van a cambiar la guía Q9 por ISO 31000, porque es más general y así cubre todas las exigencias.', correcta: false, retro: 'Más general no quiere decir mejor para una tableta. Además, ISO 31000 tampoco es una obligación legal ni se certifica.' },
    ],
  },
  errores: [
    { error: 'Escribir «según la norma ICH Q9».', correccion: 'Es una guía. Escribe «según la guía ICH Q9(R1)» y deja la palabra norma para lo que obliga.' },
    { error: 'Usar una sola matriz para seguridad en el trabajo y para calidad.', correccion: 'Pueden compartir el formato, pero no la escala. Cada una protege a una persona distinta.' },
    { error: 'Citar un documento que solo viste en una presentación.', correccion: 'Ábrelo. La guía Q9 y la de la OMS son gratuitas y están en internet. Revisa la edición en la portada.' },
    { error: 'Anunciar que la empresa está certificada en ISO 31000.', correccion: 'Esa norma da directrices y no se usa para certificar [3].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Cuál de los tres documentos se escribió solo para medicamentos y también lo usa la industria?', respuesta: 'La guía ICH Q9, que hoy va en su primera revisión, la R1.' },
    { objetivo: 1, pregunta: '¿Qué aporta la guía de la OMS que la hace distinta?', respuesta: 'Le habla también a la autoridad sanitaria. Explica cómo usar el riesgo para planear inspecciones y qué mirar en las evaluaciones.' },
    { objetivo: 2, pregunta: '¿ICH Q9 es una obligación legal en Colombia por sí sola?', respuesta: 'No. Es una recomendación técnica. Obliga lo que digan las normas colombianas.' },
    { objetivo: 3, pregunta: '¿Cómo sabes si tienes la versión vigente de la guía Q9?', respuesta: 'Debe decir Q9(R1) y ser de 2023 o traer sus correcciones posteriores. La de 2005 ya fue revisada.' },
    { objetivo: 4, pregunta: 'Quieres revisar tus evaluaciones antes de una inspección. ¿Qué abres?', respuesta: 'La guía de la OMS, TRS 981, Anexo 2, porque cuenta lo que examina quien inspecciona. Y la norma colombiana, que es lo que se verifica.' },
  ],
  resumen: [
    '**ICH Q9(R1)** es la guía propia de los medicamentos. Trae principios, proceso y herramientas [1].',
    'La **OMS** suma la mirada de la autoridad y pide un informe por cada evaluación [2].',
    '**ISO 31000** sirve a cualquier organización. La vigente es la de 2018 y no se certifica [3].',
    'Los tres son **recomendaciones**. Lo que obliga está en la norma colombiana.',
    'Antes de usar un documento, pregunta **a quién protege, quién lo publica, qué edición es y si obliga**.',
  ],
  referencias: [
    Q9('Secciones 1 a 4, 7 y anexos'),
    TRS981('Secciones 1, 3.8, 5.1 y 5.2.3'),
    ISO31000('Página pública. La norma completa es de pago'),
    HOLLA,
    GILLINGS,
    TRS986('Numerales 1.8 y 1.9'),
    ISO31000B('Página pública. Es un borrador y todavía no es norma'),
  ],
  keywords: [
    'ICH Q9(R1) en español', 'OMS TRS 981 Anexo 2', 'ISO 31000 versión vigente', 'marco internacional gestión de riesgos farmacéutica',
    'diferencia entre ICH Q9 e ISO 31000', 'guía de gestión de riesgos de calidad', 'ISO 31000 se certifica', 'HACCP en medicamentos',
  ],
};
