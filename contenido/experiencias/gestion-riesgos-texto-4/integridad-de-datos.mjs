/**
 * Clase 28. Fuentes abiertas el 22 y el 23-dic-2026 (detalle en fuentes.mjs).
 *
 * Leído en el texto oficial descargado: Resolución 1160 de 2016, Anexo 1, numerales 15.4 a 15.9,
 * 15.27 y 15.30; Anexo 3, numerales 15.19 a 15.21, los tres marcados como críticos. De ahí salen
 * el registro en el momento en que se toma cada acción, la firma y fecha de toda modificación
 * dejando legible el dato original, el registro de cambios y supresiones, el acceso restringido
 * por contraseña, la comprobación independiente de la entrada de datos críticos, la validación de
 * los sistemas informáticos, las copias de seguridad y la disponibilidad durante la retención.
 * Leído en el texto oficial: ICH Q9(R1), Anexo II.4, sobre sistemas computarizados y confiabilidad
 * de los registros y firmas electrónicos.
 * Leído en lo que se cita: ICH Q10, sección 3.2.1.
 *
 * ALCOA y ALCOA+ son una regla mnemotécnica de la industria, no una figura de la norma colombiana.
 * La clase lo dice y mapea cada letra contra el numeral que sí existe.
 * La guía de integridad de datos de la OMS no se pudo abrir desde aquí y no se cita.
 *
 * El laboratorio de Circasia, sus sistemas y sus personas son inventados. Los puntajes, los tiempos
 * de revisión y los pesos son un ejemplo: las escalas las decide cada empresa.
 * Cuentas comprobadas con /tmp/claude-0/s/420642701064/scratchpad/rie4/cuentas28.py.
 */
import { R1160, Q9, Q10, HOGEKAMP, CAO } from './fuentes.mjs';

export default {
  titulo: 'Gestión de riesgos aplicada a la integridad de datos',
  estiloCitas: 'vancouver',
  duracion: 27,
  bienvenida: { texto: 'Bienvenida, bienvenido a la última clase del Curso de Gestión de Riesgos en la Calidad Farmacéutica. Cerramos con el tema que sostiene a todos los demás. Si el dato no es confiable, ninguna de las decisiones de esta unidad lo es. Vamos a puntuar los sistemas de un laboratorio y a armar un plan de revisión que quepa en el mes.' },
  objetivo: 'El objetivo de esta clase es que sepas priorizar los riesgos de integridad de datos de tus sistemas y diseñar una revisión proporcional al riesgo.',
  gancho: {
    titulo: 'La inyección que no aparece',
    texto: 'En un laboratorio de Circasia, Quindío, Yenny analiza un lote de jarabe. El primer resultado le sale alto, fuera de especificación. Repite la inyección, sale bien, e informa el segundo valor. No borró nada a propósito: así le enseñaron a trabajar. Bartolomé, el jefe del laboratorio, abre el rastro de auditoría del equipo tres semanas después y ve las dos inyecciones. Y ve algo más incómodo: en otros tres equipos del laboratorio no hay nada que abrir.',
  },
  ilustraciones: [
    {
      tipo: 'foto', despuesDe: 0, src: '/img/fotos/profesionales-estudiando-con-laptop.webp', ancho: 1440, alto: 811,
      alt: 'Dos profesionales revisando datos en un computador portátil sobre una mesa de trabajo.',
      pie: 'La integridad de datos no se resuelve con un software. Se resuelve decidiendo qué datos sostienen decisiones y cuánto cuesta cambiarlos sin que se note.',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/conteo-manual-y-conteo-automatico.webp', ancho: 750, alto: 773,
      alt: 'Montaje en tres filas: fotografías de cajas de cultivo, las mismas con marcas manuales de conteo y abajo la detección automática de las colonias.',
      pie: 'Arriba la placa, en el medio el conteo marcado a mano y abajo el automático. El mismo objeto produce números distintos según quién y cómo cuente. Por eso importa guardar el dato crudo y no solo el resultado [4].',
      credito: { fuente: 'Hogekamp L, Hogekamp SH, Stahl MR. PLoS One. 2020;15(6):e0232869, figura 5', url: 'https://doi.org/10.1371/journal.pone.0232869', licencia: 'CC BY 4.0', cambios: '' },
    },
    {
      tipo: 'revista', despuesDe: 4, src: '/img/clases/del-dato-crudo-al-resultado.webp', ancho: 781, alto: 553,
      alt: 'Secuencia de tres imágenes: la foto original de una caja de cultivo, la misma con el borde resaltado y finalmente la región de interés recortada para el análisis.',
      pie: 'De la imagen original al recorte que se analiza. Cada paso transforma el dato, y cada transformación debe poder rehacerse desde el original [6].',
      credito: { fuente: 'Cao L, Zeng L, Wang Y, et al. Microorganisms. 2024;12(1):201, figura 5', url: 'https://doi.org/10.3390/microorganisms12010201', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],
  activacion: [
    {
      pregunta: 'Si un analista repite una inyección y reporta la segunda, ¿eso es fraude?',
      respuesta: 'No necesariamente. Puede ser una práctica aprendida sin procedimiento que la regule. El problema es el mismo: el expediente no cuenta lo que pasó.',
    },
    {
      pregunta: '¿Cuál es el sistema con más riesgo de integridad en un laboratorio?',
      respuesta: 'Pocas veces es el equipo grande. Suele ser la hoja de cálculo donde se transcriben datos, porque cualquiera la edita y nada queda registrado.',
    },
  ],
  objetivos: [
    'Mapear las letras de ALCOA contra los numerales que sí exige la norma colombiana.',
    'Puntuar los sistemas de un laboratorio por su riesgo de integridad de datos.',
    'Diseñar una revisión de rastros de auditoría proporcional al riesgo y al tiempo disponible.',
    'Reconocer las brechas que no se arreglan con software, sino con procedimiento y práctica.',
  ],
  conceptos: [
    { icono: 'Database', termino: 'Dato crudo', definicion: 'El primer registro que produce el equipo o la persona, antes de cualquier cálculo. Es lo que permite rehacer el resultado desde el principio.' },
    { icono: 'History', termino: 'Rastro de auditoría', definicion: 'El registro automático de cambios y supresiones. La norma lo exige para los sistemas electrónicos, con esas palabras [1].' },
    { icono: 'KeyRound', termino: 'Acceso individual', definicion: 'Que cada persona entre con su propia credencial. Sin eso, ningún registro es atribuible a nadie en concreto [1].' },
    { icono: 'CheckCheck', termino: 'Comprobación independiente', definicion: 'La verificación por otra persona de la entrada de datos críticos. La norma la pide expresamente para el procesamiento electrónico [1].' },
    { icono: 'Save', termino: 'Copia de seguridad', definicion: 'El respaldo de los registros electrónicos. La guía de inspección lo califica como ítem crítico, junto con la disponibilidad durante la retención [2].' },
  ],
  mapa: {
    centro: 'Integridad de datos con enfoque de riesgo',
    ramas: [
      { titulo: 'Qué exige la norma', icono: 'Scale', nodos: ['Registro en el momento', 'Cambios trazables', 'Acceso restringido'] },
      { titulo: 'Dónde está el riesgo', icono: 'Search', nodos: ['Decisión que sostiene', 'Facilidad de cambio', 'Falta de rastro'] },
      { titulo: 'Sistemas', icono: 'Cpu', nodos: ['Equipos con software', 'Hojas de cálculo', 'Registros en papel'] },
      { titulo: 'Revisión', icono: 'Eye', nodos: ['Rastro completo', 'Muestreo', 'Durante la liberación'] },
      { titulo: 'Cultura', icono: 'Users', nodos: ['Procedimiento de repeticiones', 'Reporte sin castigo', 'Formación'] },
    ],
  },
  secciones: [
    {
      titulo: 'La norma ya lo dice, con otras palabras',
      parrafos: [
        'ALCOA es una regla para acordarse de las propiedades de un buen dato. No es una figura de la norma colombiana. Pero casi todo lo que nombra sí está escrito en la Resolución 1160.',
        'Atribuible. La norma pide que toda modificación a un documento sea firmada y fechada [1]. Y en el procesamiento electrónico, que solo las personas autorizadas puedan ingresar o modificar datos [1].',
        'Legible. Los formatos y los registros deben ser claros, legibles e indelebles [1].',
        'Contemporáneo. Durante la fabricación, la información debe registrarse en el momento en que se toma cada acción, y luego quedar fechada y firmada [1].',
        'Original. Cuando se modifica un dato, la alteración debe permitir la lectura de la información original, y donde sea apropiado se registra el motivo [1].',
        'Exacto. La entrada de los datos críticos se debe comprobar de forma independiente [1].',
        'Hay una letra que no aparece en la mnemotecnia y decide casi todo. Es la que pregunta qué decisión se toma con ese dato. Un registro de temperatura de una nevera de reactivos y un resultado de valoración no pesan igual.',
        'Y lo que viene después del más: completo, consistente, perdurable y disponible. La norma pide registro de los cambios y supresiones, copias de seguridad de los registros electrónicos y disponibilidad fácil durante todo el periodo de retención [1].',
      ],
    },
    {
      titulo: 'Lo que pregunta un inspector',
      parrafos: [
        'La guía de inspección convierte eso en tres preguntas, y las tres están marcadas como críticas.',
        'Si los sistemas informáticos están validados, y si existe un procedimiento que indique qué hacer ante una falla del sistema [2].',
        'Si los registros de lotes almacenados electrónicamente están protegidos con copias de seguridad [2].',
        'Y si esos registros y datos están fácilmente disponibles durante el periodo de retención [2].',
        'La guía ICH Q9 aporta el enfoque: al decidir la extensión de la validación de un sistema computarizado, nombra entre los criterios la confiabilidad de los registros y las firmas electrónicas [3].',
        'Conviene traducir cada pregunta a evidencia concreta. Para la validación, el protocolo y el informe firmados. Para el respaldo, el registro de la última restauración probada. Para la disponibilidad, la prueba de que un archivo de hace tres años todavía abre.',
        'Nada de esto obliga a comprar un sistema nuevo. Obliga a saber, sistema por sistema, qué tan fácil es cambiar un dato sin que quede rastro.',
      ],
    },
    {
      titulo: 'El puntaje que sorprendió a Bartolomé',
      parrafos: [
        'El laboratorio tiene seis sistemas que producen datos. Bartolomé los puntuó con cuatro criterios, cada uno de 1 a 5, donde más alto significa más riesgo.',
        'Importancia de la decisión que sostiene el dato, con peso 3. Posibilidad de cambiar el dato sin dejar rastro, con peso 2. Acceso compartido o fácil de eludir, también con peso 2. Y respaldo deficiente, con peso 1.',
        'El cromatógrafo con su sistema de datos sumó 35 puntos. Es el equipo que todos miran, y tiene rastro de auditoría.',
        'Puntuar obliga a mirar sistemas que nadie mira. Esa es la mitad del valor del ejercicio.',
        'La sorpresa fue el espectrofotómetro, que entrega una lectura y el cálculo final se hace en una hoja de cálculo compartida en una carpeta de red. Sumó 37 puntos: el más alto del laboratorio.',
        'Nadie lo había considerado un sistema. No tiene usuario, no tiene rastro, cualquiera abre el archivo y una fórmula cambiada no deja huella. Y el resultado que sale de ahí se usa para liberar.',
        'Detrás quedaron la balanza analítica con impresora en 31, el titulador en 27, el monitoreo ambiental en 21 y la estufa con registrador en 20.',
        'Bartolomé hizo el ejercicio en una reunión de una hora. Cada criterio se discutió en voz alta y se anotó la razón del número. Esa justificación escrita es la que después sostiene la decisión ante un auditor.',
        'El criterio del rastro no es un invento del laboratorio. En el procesamiento electrónico debe existir un registro de los cambios y las supresiones [1].',
        'La lección del ejercicio es sencilla de enunciar y difícil de aceptar. El riesgo de integridad no vive donde está el equipo más caro. Vive donde el dato es más fácil de tocar.',
      ],
    },
    {
      titulo: 'Arreglar sin comprar',
      parrafos: [
        'Para la hoja de cálculo, la primera acción fue mover el cálculo al software del propio equipo, que ya lo hacía y nadie usaba.',
        'Mientras eso ocurría, aplicaron lo que la norma exige desde hace años: comprobación independiente de la entrada de los datos críticos, firmada por una segunda persona [1].',
        'Ese cálculo final ya existía dentro del instrumento. Se había dejado de usar años atrás, cuando alguien armó la hoja para un reporte y la costumbre se quedó.',
        'Para la balanza, el respaldo pasó de semanal a diario. Con 18 análisis por día, un respaldo semanal deja hasta 90 resultados expuestos ante una falla; uno diario, hasta 18.',
        'Para los equipos con usuario compartido, se crearon credenciales individuales. Es gratis y es lo que convierte un registro en atribuible [1].',
        'El orden de las acciones también se decidió por riesgo. Primero lo que afecta datos de liberación. Después lo que afecta datos de monitoreo. Y de último lo que solo afecta registros internos.',
        'Y para el laboratorio entero, se escribió el procedimiento que faltaba: cuándo se puede repetir una inyección, quién lo autoriza y cómo se documenta la primera.',
        'Esa última acción es la que resuelve el caso de Yenny. No fue mala fe: fue una práctica sin regla. La guía ICH Q10 pide que los procesos del sistema de calidad estén documentados y que el personal esté entrenado en ellos [5].',
      ],
    },
    {
      titulo: 'Revisar rastros sin dedicar el mes entero',
      parrafos: [
        'Queda la pregunta más práctica. ¿Cada cuánto se revisan los rastros de auditoría y cuántos?',
        'En el laboratorio de Circasia, cada sistema genera unas 40 secuencias al mes y revisar el rastro de una secuencia toma unos ocho minutos.',
        'Revisar todo, en los seis sistemas, son 1.920 minutos: 32 horas al mes. Es una persona casi una semana entera, todos los meses.',
        'El plan por riesgo fue otro. Los dos sistemas de mayor puntaje se revisan al cien por ciento: 640 minutos. De los otros cuatro se revisa una muestra del 10 por ciento, que son 16 secuencias y 128 minutos.',
        'El total queda en 768 minutos, es decir 12,8 horas al mes. Se liberan 19,2 horas y la atención se concentra donde el dato decide.',
        'La norma no fija cada cuánto se revisa. Sí exige que ese registro exista y que los datos estén disponibles durante la retención [1].',
        'Hay una tentación que conviene nombrar. Revisar rastros al azar, sin criterio escrito, da sensación de control sin darlo. Si no está escrito qué se revisa y por qué, cada mes se termina revisando otra cosa.',
        'Dos advertencias para cerrar. La primera: la muestra del 10 por ciento es una decisión propia que debe quedar escrita y revisarse si aparecen hallazgos.',
        'Y conviene medir el resultado del muestreo. Si en seis meses la muestra no arroja hallazgos, se puede bajar. Si arroja, se sube y se investiga.',
        'La segunda: parte de esa revisión no es una tarea aparte. Cuando el rastro se mira al momento de revisar el expediente del lote, el hallazgo llega antes de que el producto salga.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'tabla', despuesDe: 1,
      titulo: 'Cada letra de ALCOA y el numeral colombiano que la respalda',
      alt: 'Tabla que relaciona las propiedades de ALCOA con el requisito concreto de la Resolución 1160 que lo exige.',
      columnas: ['Propiedad', 'Qué significa', 'Lo que exige la norma'],
      filas: [
        ['Atribuible', 'Se sabe quién lo hizo', 'Modificaciones firmadas y fechadas; solo personal autorizado ingresa o modifica datos'],
        ['Legible', 'Se puede leer y seguir leyendo', 'Formatos y registros claros, legibles e indelebles'],
        ['Contemporáneo', 'Se registra cuando ocurre', 'La información se registra en el momento en que se toma cada acción'],
        ['Original', 'El primer registro se conserva', 'La alteración debe permitir leer la información original'],
        ['Exacto', 'El dato refleja lo que pasó', 'La entrada de datos críticos se comprueba de forma independiente'],
        ['Completo y perdurable', 'Nada falta y nada se pierde', 'Registro de cambios y supresiones; copias de seguridad; disponibilidad en la retención'],
      ],
      nota: 'ALCOA es una regla mnemotécnica de la industria. Los requisitos de la derecha son los que están escritos en la norma.',
      fuente: 'Resolución 1160 de 2016, Anexo 1, numerales 15.6 a 15.9, 15.27 y 15.30 [1].',
    },
    {
      tipo: 'tabla', despuesDe: 3,
      titulo: 'Puntaje de riesgo de integridad de los seis sistemas',
      alt: 'Tabla con seis sistemas del laboratorio puntuados en decisión, falta de rastro, acceso y respaldo, con su puntaje total.',
      columnas: ['Sistema', 'Decisión por 3', 'Sin rastro por 2', 'Acceso por 2', 'Respaldo', 'Total'],
      filas: [
        ['Espectrofotómetro con hoja de cálculo', '4', '5', '5', '5', '**37**'],
        ['Cromatógrafo con sistema de datos', '5', '5', '4', '2', '**35**'],
        ['Balanza analítica con impresora', '4', '5', '3', '3', '31'],
        ['Titulador automático', '4', '3', '3', '3', '27'],
        ['Monitoreo ambiental', '3', '3', '2', '2', '21'],
        ['Estufa con registrador', '3', '2', '2', '3', '20'],
      ],
      nota: 'Escalas y pesos de ejemplo, decididos por el laboratorio. Más alto significa más riesgo. El rango posible va de 8 a 40.',
      fuente: 'Cálculo propio sobre los requisitos de registros electrónicos de la Resolución 1160 [1].',
    },
    {
      tipo: 'flujo', despuesDe: 3,
      titulo: '¿Este sistema entra en la lista de remediación?',
      alt: 'Flujo de tres preguntas que decide si un sistema del laboratorio entra en la lista de remediación de integridad de datos.',
      preguntas: [
        {
          pregunta: '¿El dato que produce sostiene una liberación o una decisión de calidad?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue con la siguiente pregunta: es candidato.', tono: 'alerta', sigue: true },
            { cuando: 'No', hacer: 'Déjalo en vigilancia y revísalo en el próximo ciclo.', tono: 'normal' },
          ],
        },
        {
          pregunta: '¿Se puede cambiar ese dato sin que quede registro?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Entra a la lista. Es el criterio de mayor peso después de la decisión.', tono: 'alto', sigue: true },
            { cuando: 'No, hay rastro activo', hacer: 'Comprueba que alguien lo revise y con qué frecuencia.', tono: 'bien', sigue: true },
          ],
        },
        {
          pregunta: '¿Cada persona entra con su propia credencial?',
          respuestas: [
            { cuando: 'No', hacer: 'Crea usuarios individuales. Suele ser gratis y es lo que hace atribuible el registro.', tono: 'alto' },
            { cuando: 'Sí', hacer: 'Pasa al respaldo: frecuencia, prueba de restauración y disponibilidad.', tono: 'bien' },
          ],
        },
      ],
      nota: 'Ruta de ejemplo. El orden de las preguntas refleja los pesos que eligió el laboratorio.',
    },
    {
      tipo: 'clave', despuesDe: 4, variante: 'alerta',
      titulo: 'La hoja de cálculo es un sistema',
      texto: 'Un archivo compartido sin usuario, sin rastro y sin control de versiones puede sostener resultados de liberación. En el ejemplo quedó con el puntaje más alto del laboratorio, por encima del cromatógrafo. Mientras se corrige, la norma ya ofrece la red: la entrada de datos críticos se comprueba de forma independiente [1].',
    },
    {
      tipo: 'tabla', despuesDe: 5,
      titulo: 'Revisión de rastros de auditoría: todo contra por riesgo',
      alt: 'Tabla que compara revisar todos los rastros de auditoría con revisar al cien por ciento los dos sistemas críticos y una muestra del diez por ciento de los demás.',
      columnas: ['Plan', 'Qué se revisa', 'Minutos al mes', 'Horas'],
      filas: [
        ['Todo', '240 secuencias de seis sistemas', '1.920', '32,0'],
        ['Por riesgo, críticos', '80 secuencias de dos sistemas', '640', '10,7'],
        ['Por riesgo, muestra', '16 secuencias de cuatro sistemas', '128', '2,1'],
        ['Por riesgo, total', '96 secuencias', '**768**', '**12,8**'],
      ],
      nota: 'Ocho minutos por secuencia y 40 secuencias por sistema al mes. Números de ejemplo. El ahorro es de 19,2 horas al mes.',
      fuente: 'Cálculo propio.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: 'Un analista corrige un dato en un registro de papel y lo tacha hasta que no se lee. ¿Qué requisito incumple?',
      opciones: [
        { texto: 'Ninguno, siempre que firme y feche la corrección junto al dato nuevo que escribió en el espacio disponible.', correcta: false, retro: 'Firmar y fechar es necesario, pero no suficiente: falta algo más.' },
        { texto: 'El de que la alteración permita leer la información original.', correcta: true, retro: 'Exacto. La norma pide que el dato original siga siendo legible después de la corrección.' },
        { texto: 'El de legibilidad, porque la norma exige que los registros se diligencien en letra imprenta y con tinta de color azul.', correcta: false, retro: 'La norma pide registros claros, legibles e indelebles, no un tipo de letra ni un color.' },
      ],
    },
    {
      despuesDe: 5, objetivo: 3,
      pregunta: 'Revisar todos los rastros cuesta 32 horas al mes y no hay quien las ponga. ¿Qué haces?',
      opciones: [
        { texto: 'Dejar de revisar rastros hasta que se apruebe la contratación de una persona dedicada a esa tarea en el laboratorio.', correcta: false, retro: 'No revisar nada deja ciego justo al sistema que más decide.' },
        { texto: 'Revisar al cien por ciento los sistemas de mayor riesgo y una muestra escrita de los demás.', correcta: true, retro: 'Eso es. En el ejemplo baja de 32 a 12,8 horas sin soltar lo que importa.' },
        { texto: 'Revisar una muestra igual del diez por ciento en los seis sistemas, para repartir el esfuerzo de manera equitativa.', correcta: false, retro: 'Repartir parejo suena justo y deja el sistema crítico con la misma cobertura que la estufa.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: '¿Quieres repasar los principios ALCOA?', texto: 'Este artículo recorre la integridad de datos y los errores más frecuentes en el día a día.', boton: 'Leer sobre ALCOA', ruta: '/articulos/principios-alcoa-integridad-datos' },
    { titulo: 'Cierra el curso midiendo lo que sabes', texto: 'El examen de calidad farmacéutica recoge los temas de toda la unidad.', boton: 'Hacer el examen', ruta: '/examenes/examen-de-calidad-farmaceutica' },
  ],
  ejemploResuelto: {
    titulo: 'Puntuar la hoja de cálculo',
    enunciado: 'El espectrofotómetro entrega una lectura y el cálculo final se hace en una hoja de cálculo guardada en una carpeta de red. El resultado se usa para liberar lotes. No hay usuario, no hay rastro de cambios y el respaldo depende de que alguien copie el archivo. Los pesos son 3, 2, 2 y 1.',
    pasos: [
      { titulo: 'Puntuar la decisión que sostiene', accion: 'Sostiene una liberación, pero no es el único dato que la sustenta. Se puntúa 4, por peso 3, da 12.', porque: 'La primera pregunta siempre es qué decisión depende de ese dato.' },
      { titulo: 'Puntuar la falta de rastro', accion: 'Una fórmula cambiada no deja huella. Se puntúa 5, por peso 2, da 10.', porque: 'La norma exige registro de cambios y supresiones en el procesamiento electrónico [1].' },
      { titulo: 'Puntuar el acceso', accion: 'La carpeta es compartida y no hay credencial individual. Se puntúa 5, por peso 2, da 10.', porque: 'Sin acceso individual, ningún registro es atribuible a una persona.' },
      { titulo: 'Puntuar el respaldo', accion: 'Depende de que alguien se acuerde de copiar. Se puntúa 5, por peso 1, da 5.', porque: 'El respaldo de registros electrónicos es ítem crítico en la guía de inspección [2].' },
      { titulo: 'Sumar y comparar', accion: '12 más 10 más 10 más 5 son 37 puntos, por encima de los 35 del cromatógrafo.', porque: 'Comparar en la misma escala es lo que permite discutir prioridades sin pelear por impresiones.' },
    ],
    conclusion: 'La hoja de cálculo queda primera en la lista de remediación del laboratorio. No por lo que cuesta el equipo, sino por lo barato que resulta cambiar su dato sin que nadie lo sepa.',
  },
  practica: {
    titulo: 'Tres hallazgos de una autoinspección', objetivo: 4,
    enunciado: 'Una autoinspección del laboratorio encuentra tres cosas. A) Tres analistas comparten el usuario del cromatógrafo. B) El registro de temperatura de la nevera de reactivos se diligencia los viernes con los valores de toda la semana. C) El rastro de auditoría del titulador está activo, pero nadie lo ha abierto en dos años.',
    preguntas: [
      '¿Qué propiedad del dato falla en cada hallazgo?',
      '¿Cuál de las tres correcciones no cuesta dinero?',
      '¿Cuál de los tres hallazgos es más grave y por qué?',
    ],
    pistas: [
      'Piensa en quién, cuándo y con qué evidencia se produjo cada dato.',
      'Dos de los tres se resuelven con procedimiento y configuración, no con compras.',
      'Pregúntate en cuál el dato que sustenta una liberación puede estar mal sin que nadie lo note.',
    ],
    solucion: [
      '**Hallazgo A:** falla lo atribuible. Con usuario compartido, ningún registro apunta a una persona.',
      '**Hallazgo B:** falla lo contemporáneo. La norma pide registrar en el momento en que se toma cada acción, y además esos valores del lunes no existen.',
      '**Hallazgo C:** falla lo completo en la práctica. Tener rastro y no revisarlo equivale a no tener alertas.',
      '**Sin costo:** crear usuarios individuales en el cromatógrafo y abrir la revisión del rastro con una muestra escrita.',
      '**El más grave:** el A, porque afecta al sistema que sostiene las decisiones de liberación y borra la trazabilidad de quién hizo qué.',
    ],
  },
  caso: {
    titulo: 'La segunda inyección', objetivo: 4,
    contexto: 'Bartolomé confirma lo que vio en el rastro: Yenny repitió una inyección cuyo primer resultado estaba fuera de especificación y reportó el segundo. No hay procedimiento sobre repeticiones. Otros analistas reconocen que trabajan igual desde hace años. El lote ya se liberó y está en el mercado.',
    pregunta: '¿Por dónde empieza?',
    opciones: [
      { texto: 'Abre una investigación sobre el lote, escribe el procedimiento de repeticiones y revisa el rastro de los lotes anteriores del mismo producto.', correcta: true, retro: 'Correcto. El producto, la regla que faltaba y el alcance hacia atrás son las tres puntas del mismo problema.' },
      { texto: 'Sanciona a la analista, porque el primer resultado fuera de especificación debió reportarse y el procedimiento de buenas prácticas es claro al respecto.', correcta: false, retro: 'Sancionar una práctica generalizada y sin procedimiento escrito garantiza que el próximo hallazgo no se reporte.' },
      { texto: 'Escribe el procedimiento de repeticiones y entrena al equipo, sin tocar los lotes ya liberados porque los resultados finales cumplían.', correcta: false, retro: 'La regla hacia adelante es necesaria, pero deja sin evaluar el producto que ya está en el mercado.' },
      { texto: 'Desactiva el rastro de auditoría mientras se ordena la práctica, para evitar hallazgos durante la próxima visita de inspección.', correcta: false, retro: 'Eso convierte un problema de procedimiento en uno de integridad deliberada, que es otra categoría de gravedad.' },
    ],
  },
  errores: [
    { error: 'Tratar la integridad de datos como un asunto de informática.', correccion: 'Es de calidad. Empieza por qué decisión sostiene cada dato y qué tan fácil es cambiarlo.' },
    { error: 'No considerar sistema a una hoja de cálculo.', correccion: 'Si sostiene un resultado que libera producto, es un sistema. Y suele ser el de menos controles.' },
    { error: 'Diligenciar registros al final de la semana.', correccion: 'La norma pide registrar en el momento en que se toma cada acción [1].' },
    { error: 'Tachar un dato hasta que no se lea.', correccion: 'La alteración debe permitir leer la información original, con firma, fecha y motivo [1].' },
    { error: 'Tener rastro de auditoría y no revisarlo nunca.', correccion: 'Define qué revisas, cada cuánto y con qué muestra, y hazlo durante la revisión del expediente del lote.' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿ALCOA es una exigencia de la norma colombiana?', respuesta: 'No. Es una regla mnemotécnica de la industria, aunque casi todo lo que nombra está exigido en numerales concretos de la Resolución 1160.' },
    { objetivo: 1, pregunta: '¿Qué pide la norma cuando se modifica un dato?', respuesta: 'Que la modificación esté firmada y fechada, que la alteración permita leer la información original y, donde sea apropiado, que se registre el motivo.' },
    { objetivo: 2, pregunta: '¿Qué cuatro criterios se usaron para puntuar los sistemas?', respuesta: 'La importancia de la decisión que sostiene el dato, la posibilidad de cambiarlo sin rastro, el acceso compartido y la calidad del respaldo.' },
    { objetivo: 2, pregunta: '¿Por qué la hoja de cálculo superó al cromatógrafo en el puntaje?', respuesta: 'Porque no tiene usuario ni rastro, cualquiera la edita y el respaldo depende de que alguien lo recuerde, y aun así su resultado libera lotes.' },
    { objetivo: 3, pregunta: '¿Cómo se reduce la revisión de rastros sin perder cobertura donde importa?', respuesta: 'Revisando al cien por ciento los sistemas de mayor riesgo y una muestra escrita de los demás, con el criterio documentado.' },
    { objetivo: 4, pregunta: '¿Qué hace falta, además de tecnología, para cerrar una brecha de integridad?', respuesta: 'Procedimientos que regulen prácticas como las repeticiones, formación del personal y un ambiente donde reportar no se castigue.' },
  ],
  resumen: [
    'Casi todo lo que nombra **ALCOA** ya está exigido en numerales de la Resolución 1160 [1].',
    'La guía de inspección marca como **críticos** la validación, el respaldo y la disponibilidad [2].',
    'El mayor riesgo suele estar en la **hoja de cálculo**, no en el equipo más caro.',
    'Muchas brechas se cierran **sin comprar nada**: usuarios individuales y procedimiento escrito.',
    'Revisar rastros **por riesgo** bajó de 32 a 12,8 horas al mes en el ejemplo.',
  ],
  referencias: [
    R1160('Anexo 1, numerales 15.4 a 15.9, 15.27 y 15.30'),
    R1160('Anexo 3, numerales 15.19 a 15.21'),
    Q9('Anexo II.4'),
    HOGEKAMP,
    Q10('Sección 3.2.1'),
    CAO,
  ],
  keywords: [
    'integridad de datos farmacéutica', 'ALCOA principios registros', 'rastro de auditoría revisión por riesgo', 'hoja de cálculo validación laboratorio',
    'Resolución 1160 registros electrónicos', 'copias de seguridad registros de lote', 'acceso individual sistemas de laboratorio', 'repetición de inyecciones procedimiento',
  ],
};
