/**
 * Fuentes abiertas el 31-dic-2026.
 *   Texto completo (partes usadas): Ofer 2022, Montero-Crespo 2020, Wallert
 *     2022, Ghit 2021, Salahudeen 2015, guías de farmacología de receptores
 *     acoplados a proteína G (2025) y de canales iónicos (2023), y las fichas
 *     de metoclopramida, diazepam y sertralina en DailyMed (Estados Unidos).
 *   Solo resumen: Azevedo 2009, Özçete 2024, Zhang 2021, Park 2015, Dahan 2005,
 *     Siafis 2023, Lorente 2025, Tsai 2018, Conn 2024, Stewart 2021 y Palermo 2019.
 *
 * Límites de la metoclopramida: en Europa se restringió a 30 mg al día y 5 días
 * (Tsai 2018 los evalúa); la ficha de Estados Unidos admite hasta 12 semanas.
 * La clase muestra los dos y no afirma cuál rige en Colombia: no se verificó.
 * Los pacientes de los casos son ficticios. Sin cálculos propios.
 */
import {
  AZEVEDO, CONN, DAHAN, FDIAZ, FMETO, FSERT, GHIT, GTOPGPCR, GTOPION, LORENTE, MONTERO, OFER,
  OZCETE, PALERMO, PARK, SALAHUDEEN, SIAFIS, STEWART, TSAI, WALLERT, ZHANG,
} from './fuentes.mjs';

export default {
  titulo: 'Neurotransmisores y receptores: dianas de los fármacos del SNC',
  estiloCitas: 'vancouver',
  duracion: 24,

  bienvenida: {
    texto: 'Te damos la bienvenida al Curso de Farmacología del Sistema Nervioso Central. En la primera clase aprendiste a preguntar qué toca un medicamento. Hoy vas a ver qué es eso que toca: un receptor, un canal, un transportador. Son piezas diminutas, pero explican por qué una pastilla para las náuseas puede dejar a alguien temblando.',
  },
  objetivo: 'Al final de esta clase vas a poder mirar un fármaco del sistema nervioso central, nombrar la pieza que toca y, desde ahí, adivinar qué alivia y qué puede dañar.',
  gancho: {
    titulo: 'La firma de don Hernando',
    texto: 'Don Hernando manejó bus en Ibagué durante treinta años. Tiene 68. Hoy llegó a reclamar una fórmula nueva: levodopa con carbidopa, para el Parkinson. Al firmar el recibo, la letra le salió chiquita y apretada, como de hormiga. La mano derecha le tiembla en reposo. La hija cuenta que empezó hace mes y medio. Revisas su historial y ves otra cosa: metoclopramida, tres veces al día, desde hace cuatro meses, «para el reflujo». ¿Tiene Parkinson don Hernando?',
  },

  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/espinas-dendriticas-neurona-humana.webp', ancho: 1136, alto: 1084,
      alt: 'Un tallo verde fluorescente cruza un fondo negro. De él salen botones con cuello delgado y cabeza redonda, como pequeños hongos.',
      pie: 'Un pedazo de neurona humana, visto con microscopio y teñido de verde. Cada botón es una espina: una pequeña antena donde otra neurona viene a dejar su mensaje. La raya blanca mide el cuello de una de ellas, poco más de una milésima de milímetro. La muestra es de la corteza de personas ya fallecidas [1]. Se ve la forma de la antena, no los receptores que lleva encima.',
      credito: { fuente: 'Ofer N, Benavides-Piccione R, DeFelipe J, et al. eNeuro. 2022;9(3):ENEURO.0039-22.2022, figura 1', url: 'https://doi.org/10.1523/ENEURO.0039-22.2022', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestra solo el panel K.' },
    },
    {
      tipo: 'revista', despuesDe: 1, src: '/img/clases/sinapsis-humana-microscopia-electronica.webp', ancho: 769, alto: 470,
      alt: 'Corte en gris lleno de compartimientos pegados. Uno central está pintado de azul y de él salen tres prolongaciones lila. Flechas blancas señalan los puntos de contacto.',
      pie: 'El mismo lugar, muchísimo más cerca, en el hipocampo de un cerebro humano. En azul, la rama que recibe (en inglés, «dendritic shaft»). En lila, sus espinas. La flecha «AS» marca un contacto que casi siempre excita. La flecha «SS», uno que casi siempre frena [5]. Todo está apretado: la rendija entre las dos neuronas apenas se distingue.',
      credito: { fuente: 'Montero-Crespo M, Dominguez-Alvaro M, Rondon-Carrillo P, et al. eLife. 2020;9:e57013, figura 4', url: 'https://doi.org/10.7554/eLife.57013', licencia: 'CC BY 4.0', cambios: 'Recorte: se muestra solo el panel a.' },
    },
    {
      tipo: 'revista', despuesDe: 5, src: '/img/clases/gammagrafia-transportador-de-dopamina.webp', ancho: 760, alto: 794,
      alt: 'Dos grupos de cortes del cerebro en tonos rojos sobre negro. En el grupo superior brillan dos comas amarillas. En el inferior, las comas se acortan hasta parecer dos puntos.',
      pie: 'Dos personas con un temblor difícil de clasificar. El brillo amarillo muestra las terminales que sueltan dopamina, corte por corte. En el grupo superior hay dos comas completas: las terminales están vivas. En el inferior la cola de la coma se apagó, como ocurre en el Parkinson [21]. «Left» y «posterior» indican el lado izquierdo y la parte de atrás. El artículo no dice que la primera persona tomara un fármaco.',
      credito: { fuente: 'Wallert ED, van de Giessen E, Knol RJJ, et al. J Nucl Med. 2022;63(Suppl 1):27S–32S, figura 2', url: 'https://doi.org/10.2967/jnumed.121.263197', licencia: 'CC BY 4.0', cambios: '' },
    },
  ],

  activacion: [
    { pregunta: 'La metoclopramida se usa para las náuseas. ¿Qué receptor bloquea? Si no lo recuerdas, arriesga una respuesta.', respuesta: 'El receptor D2 de la dopamina. Bloquearlo cerca del centro del vómito quita la náusea. El problema es que ese mismo receptor también está donde se afina el movimiento.' },
    { pregunta: '¿Una benzodiacepina abre por sí sola el freno del cerebro, o necesita ayuda?', respuesta: 'Necesita ayuda: solo refuerza lo que ya hace el GABA. En la parte del acelerador y el freno verás por qué ese detalle importa tanto.' },
  ],

  objetivos: [
    'Describir el recorrido de un mensaje entre dos neuronas y los puntos donde actúan los fármacos.',
    'Diferenciar un receptor que es canal de uno acoplado a proteína G.',
    'Relacionar cada neurotransmisor con un beneficio y un efecto adverso esperable.',
    'Distinguir agonista, agonista parcial, antagonista y modulador, con un ejemplo de cada uno.',
    'Reconocer un parkinsonismo que puede venir de un medicamento y decidir a quién avisar.',
  ],

  conceptos: [
    { icono: 'Zap', termino: 'Neurotransmisor', definicion: 'La sustancia que una neurona suelta para hablarle a otra. Los que más verás en el curso son glutamato, GABA, dopamina, serotonina, noradrenalina y acetilcolina.' },
    { icono: 'Lock', termino: 'Receptor', definicion: 'Proteína que reconoce al neurotransmisor y responde. Es la cerradura. El neurotransmisor y muchos fármacos son llaves que compiten por ella.' },
    { icono: 'RefreshCw', termino: 'Transportador de recaptación', definicion: 'La bomba que recoge el neurotransmisor ya usado y lo devuelve a la neurona. La sertralina bloquea la bomba de la serotonina [2].' },
    { icono: 'Settings', termino: 'Modulador alostérico', definicion: 'Sustancia que se une a un sitio distinto del de la llave principal y cambia cuánto responde el receptor. Las benzodiacepinas lo hacen sobre el receptor GABA-A [3].' },
    { icono: 'Activity', termino: 'Parkinsonismo', definicion: 'Conjunto de temblor, lentitud, rigidez y paso corto. La enfermedad de Parkinson es una de sus causas; algunos medicamentos son otra.' },
  ],

  mapa: {
    centro: 'Un mensaje entre neuronas',
    ramas: [
      { titulo: 'Cerraduras rápidas', icono: 'Zap', nodos: ['Receptor NMDA', 'Receptor GABA-A'] },
      { titulo: 'Cerraduras lentas', icono: 'Clock', nodos: ['D2 de dopamina', 'Opioide mu', 'Muscarínicos'] },
      { titulo: 'Recogida', icono: 'RefreshCw', nodos: ['Bomba de serotonina', 'Bomba de dopamina'] },
      { titulo: 'Tipos de llave', icono: 'Lock', nodos: ['Agonista', 'Agonista parcial', 'Antagonista', 'Modulador'] },
    ],
  },

  secciones: [
    {
      titulo: 'Un mensaje que cruza un hueco',
      parrafos: [
        'Tu cerebro tiene unos 86.000 millones de neuronas [4]. Ninguna está soldada a la siguiente. Entre una y otra queda un hueco diminuto, y para cruzarlo hay que lanzar algo. Ese algo es el neurotransmisor.',
        'Imagina dos balcones, uno frente al otro, con la calle en medio. La vecina de allá quiere avisarte que está lloviendo. No puede tocarte. Entonces lanza una bolita de papel. Si tú la agarras, el mensaje llegó. Luego alguien barre la calle, para que la bolita de hoy no se confunda con la de mañana.',
        'Así funciona una sinapsis, que es el nombre de ese encuentro. La primera neurona fabrica el neurotransmisor y lo guarda en paqueticos. Cuando le llega la señal eléctrica, los suelta. La segunda neurona los recibe en sus receptores. Y después una bomba recoge lo que sobró, o una enzima lo destruye.',
        'Cada paso es una oportunidad para un fármaco. Puede hacer que se fabrique más. Puede tapar el receptor. Puede atascar la bomba para que el papelito dure más tiempo en la calle. **Casi toda la farmacología del SNC es meterse en alguno de esos pasos.**',
      ],
    },
    {
      titulo: 'Dos clases de cerradura',
      parrafos: [
        'No todas las cerraduras funcionan igual. Unas son puertas. Al entrar la llave, la puerta se abre y pasan partículas con carga eléctrica. Se llaman receptores que son canal, y responden en milésimas de segundo.',
        'Otras son más parecidas a un timbre. La llave no abre nada directamente. Suena adentro, y una proteína mensajera, la proteína G, corre a dar órdenes: baja esto, sube aquello. La respuesta tarda más, pero cambia el ánimo de toda la célula. La dopamina, los opioides y los receptores muscarínicos funcionan con timbre [8]. Uno de cada tres medicamentos aprobados actúa sobre esta familia [9].',
        'También cambia la forma de repartir el mensaje. En la sinapsis clásica, el papelito va de un balcón al de enfrente. La dopamina, la serotonina y la noradrenalina suelen repartirse de otra manera: se riegan por el barrio y las capta quien tenga el receptor [10].',
        'Esto explica algo que verás todos los días. Un fármaco que bloquea la dopamina no puede bloquearla «solo donde molesta». Llega a todos los barrios donde haya esa cerradura. Quita la náusea en uno y enreda el movimiento en otro.',
        'Con la serotonina pasa algo parecido. La sertralina atasca la bomba que la recoge, y no solo en el circuito del ánimo. También lo hace en las plaquetas de la sangre, que usan la misma bomba. Por eso su ficha avisa que puede aumentar el sangrado, sobre todo si la persona toma antiinflamatorios o anticoagulantes [2]. Nadie diría que un antidepresivo y un ibuprofeno tienen algo que ver. La diana compartida lo explica.',
      ],
    },
    {
      titulo: 'El acelerador y el freno',
      parrafos: [
        'Dos neurotransmisores mandan en el tráfico general. El glutamato acelera. El GABA frena. Cuando un grupo de científicos contó los contactos en una zona del hipocampo humano, que ayuda a formar recuerdos, encontró cerca de 95 que aceleran por cada 5 que frenan [5]. En otras zonas la proporción cambia. Los frenos son pocos, pero están bien ubicados.',
        'Uno de los receptores del glutamato se llama NMDA. Es una puerta, y la ketamina se le atraviesa por dentro, como un palo en el riel [12]. Por eso anestesia y quita el dolor. También por eso puede dar la sensación de estar mirando todo desde lejos.',
        'El receptor GABA-A también es una puerta. Deja entrar cloro, y con el cloro adentro la neurona se calma. Sobre él actúan los barbitúricos, el alcohol, el propofol, el etomidato y las benzodiacepinas, cada uno agarrado de su propio rincón [3].',
        'Aquí hay un detalle que vale oro. La benzodiacepina no se sienta en el sitio del GABA. Se sienta al lado, y hace que el freno responda más cuando el GABA llega. El flumazenil le quita ese puesto, y por eso sirve de antídoto [3]. Pero no toca a los opioides, que frenan por otro camino.',
        'Dos frenos distintos suman. El diazepam trabaja en el receptor GABA-A y el opioide en el receptor mu, y los dos pueden apagar la respiración [7]. En veteranos de Estados Unidos que recibían opioides, quienes tenían además una benzodiacepina murieron por sobredosis casi cuatro veces más [13]. El estudio no prueba que la mezcla fuera la única causa. Aun así, nadie debería entregarla sin preguntar.',
      ],
    },
    {
      titulo: 'No todas las llaves giran igual',
      parrafos: [
        'Una llave puede hacer tres cosas. Entrar y girar completa: es un agonista. Entrar y no girar, pero estorbar: es un antagonista. O entrar y girar solo hasta la mitad: es un agonista parcial.',
        'El ejemplo más claro está en la respiración. A voluntarios sanos les pusieron dosis crecientes de dos opioides. Con el fentanilo, que gira completo, a más dosis respiraron menos, hasta dejar de hacerlo. Con la buprenorfina, la respiración bajó cerca de la mitad y ahí se quedó, aunque subieran la dosis [14]. Ese tope se llama efecto techo. Se midió en gente sana y sin otros medicamentos: con una benzodiacepina al lado, no te confíes.',
        'Y con los antagonistas importa cuántas cerraduras tapan. Los antipsicóticos bloquean el receptor D2 de la dopamina. Una revisión de 110 estudios calculó cuándo empiezan los problemas de movimiento. El riesgo sube mucho al pasar del 75 al 85 % de los receptores ocupados [15].',
        '**La dosis, entonces, es una cuenta de cerraduras.** Muy pocas tapadas, y no hay efecto. Demasiadas, y aparece el daño. Entre una cosa y otra queda una franja angosta, distinta para cada fármaco y para cada persona.',
      ],
    },
    {
      titulo: 'Volver a mirar la firma',
      parrafos: [
        'Volvamos donde don Hernando. La metoclopramida es un antagonista del receptor D2 [6]. Tapó las cerraduras de la dopamina, no solo cerca del centro del vómito, sino también donde se afina el movimiento. La dopamina seguía ahí. Lanzaba el papelito y nadie lo agarraba.',
        'Por fuera, eso se ve igual que un Parkinson. Temblor, lentitud, pasos cortos: los especialistas dicen que a simple vista no se distinguen [18]. La diferencia está del otro lado de la calle. En el Parkinson se van muriendo las neuronas que lanzan. En el parkinsonismo por fármacos, las que lanzan están vivas. Un examen de imagen que marca sus terminales suele salir normal [19].',
        '¿Qué tan frecuente es? Poco. En Taiwán siguieron por un año a casi 219.000 personas que empezaron metoclopramida, y 122 desarrollaron parkinsonismo. Pero el riesgo fue el doble que en quienes no la tomaron, y mayor cuando pasaba de cinco días o de 30 mg diarios [20]. Don Hernando llevaba cuatro meses.',
        'El químico farmacéutico no entregó la levodopa de una vez, ni le dijo que el médico se había equivocado. Llamó al consultorio y contó dos fechas: metoclopramida hace cuatro meses, temblor hace mes y medio. Y leyó la ficha en voz alta. Pide no usarla en personas con Parkinson ni junto con sus medicamentos, porque se estorban [6].',
        'El médico suspendió la metoclopramida, dejó la levodopa en espera y lo citó pronto. No era una certeza. A veces el fármaco solo destapa un Parkinson que venía en camino, y por eso hay que seguir mirando. Según la ficha, el cuadro suele ceder en dos o tres meses [6].',
        'A las diez semanas don Hernando volvió a la farmacia por otra cosa. Firmó el recibo. La hache ya ocupaba todo el renglón.',
      ],
    },
  ],

  figuras: [
    {
      tipo: 'esquema', despuesDe: 1,
      titulo: 'Cuatro paradas del mensaje y un fármaco en cada una',
      alt: 'El neurotransmisor se fabrica, se suelta, toca el receptor y se recoge. La levodopa, la metoclopramida, el diazepam y la sertralina actúan en pasos distintos.',
      nodos: [
        { icono: 'FlaskConical', titulo: 'Se fabrica', efecto: 'Más materia prima', texto: 'La levodopa se convierte en dopamina dentro del cerebro.', tono: 'bien' },
        { icono: 'Lock', titulo: 'Toca el receptor', efecto: 'Cerradura tapada', texto: 'La metoclopramida ocupa el D2 y la dopamina no puede entrar [6].', tono: 'alto' },
        { icono: 'Settings', titulo: 'El receptor responde', efecto: 'Freno reforzado', texto: 'El diazepam potencia lo que hace el GABA en su receptor [7].', tono: 'alerta' },
        { icono: 'RefreshCw', titulo: 'Se recoge', efecto: 'Bomba atascada', texto: 'La sertralina impide recoger la serotonina, que se queda más tiempo [2].', tono: 'normal' },
      ],
      resultado: 'El mismo mensaje se puede subir, bajar o alargar según la parada que toque el fármaco.',
    },
    {
      tipo: 'tabla', despuesDe: 2,
      titulo: 'Puerta o timbre: dos formas de recibir el mensaje',
      alt: 'Tabla que compara los receptores que son canal con los acoplados a proteína G en velocidad, efecto y ejemplos.',
      columnas: ['Aspecto', 'Receptor que es canal (puerta)', 'Acoplado a proteína G (timbre)'],
      filas: [
        ['Qué pasa al entrar la llave', 'Se abre un poro y pasan iones [11]', 'Se activa una proteína mensajera por dentro [8]'],
        ['Velocidad', 'Milésimas de segundo', 'Más lenta y más larga'],
        ['Ejemplos', 'NMDA del glutamato, GABA-A', 'D2 de dopamina, opioide mu, muscarínicos'],
        ['Fármacos que lo tocan', 'Ketamina, diazepam, propofol', 'Metoclopramida, morfina, antipsicóticos'],
      ],
    },
    {
      tipo: 'tabla', despuesDe: 4,
      titulo: 'Si toca esto, espera esto',
      alt: 'Tabla con cinco neurotransmisores, un fármaco que actúa sobre cada uno, lo que alivia y lo que puede causar.',
      columnas: ['Sistema', 'Fármaco de ejemplo', 'Lo que se busca', 'Lo que puede aparecer'],
      filas: [
        ['GABA', 'Diazepam, refuerza', 'Calmar ansiedad y crisis', 'Sueño, caídas; con opioides, depresión respiratoria [7]'],
        ['Glutamato', 'Ketamina, bloquea NMDA', 'Anestesia y alivio del dolor', 'Sensación de estar fuera del cuerpo; se verá en la clase de anestésicos'],
        ['Dopamina', 'Metoclopramida, bloquea D2', 'Quitar náuseas', 'Contracturas, inquietud, parkinsonismo, más prolactina [6]'],
        ['Serotonina', 'Sertralina, frena la recogida', 'Mejorar ánimo y ansiedad', 'Problemas sexuales; con otros serotoninérgicos, síndrome serotoninérgico [2]'],
        ['Acetilcolina', 'Amitriptilina, la bloquea sin ser su objetivo', 'Ninguno: es un efecto de más', 'Boca seca, estreñimiento, confusión y caídas en mayores [16,17]'],
      ],
      nota: 'Un fármaco puede tocar varios sistemas a la vez. La tabla muestra el que más pesa en cada ejemplo.',
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'idea',
      titulo: 'El antídoto va con la cerradura, no con el síntoma',
      texto: 'El flumazenil desplaza a la benzodiacepina. La naloxona desplaza al opioide. Dos personas pueden estar igual de dormidas y necesitar antídotos distintos. Por eso en urgencias la pregunta útil es qué tomó, y tu lista de medicamentos puede responderla.',
    },
    {
      tipo: 'flujo', despuesDe: 5,
      titulo: 'Temblor o lentitud nuevos en alguien que toma medicamentos',
      alt: 'Primero se descarta una urgencia, después se busca un bloqueador de dopamina y luego se avisa a quien formuló.',
      preguntas: [
        { pregunta: '¿Empezó de repente, con debilidad de un lado, fiebre alta o confusión?', respuestas: [
          { cuando: 'Sí', hacer: 'Urgencias ahora, con la lista de medicamentos.', tono: 'alto' },
          { cuando: 'No', hacer: 'Pasa a la siguiente pregunta.', tono: 'normal', sigue: true },
        ] },
        { pregunta: '¿Toma algo que bloquee la dopamina?', respuestas: [
          { cuando: 'Sí: metoclopramida, haloperidol, risperidona u otro antipsicótico', hacer: 'Anota fecha de inicio, dosis y fecha del temblor.', tono: 'alerta', sigue: true },
          { cuando: 'No', hacer: 'Remite a consulta. Otras causas necesitan examen médico.', tono: 'normal' },
        ] },
        { pregunta: '¿Quién lo formuló y para qué?', respuestas: [
          { cuando: 'Para náuseas o reflujo', hacer: 'Llama hoy: quizá ya no lo necesite o haya alternativa.', tono: 'bien' },
          { cuando: 'Para una enfermedad mental', hacer: 'Llama hoy, y que nadie lo suspenda por su cuenta. El psiquiatra puede bajar la dosis o cambiarlo.', tono: 'alerta' },
        ] },
      ],
    },
  ],

  pausas: [
    {
      despuesDe: 2, objetivo: [1, 2],
      pregunta: 'Una joven toma sertralina hace dos días y dice que no siente nada distinto. Según el paso que toca, ¿qué le explicas?',
      opciones: [
        { texto: 'Que la sertralina fabrica serotonina nueva y el cuerpo demora unos días en producirla.', correcta: false, retro: 'No fabrica nada. Impide que se recoja la serotonina que ya se soltó.' },
        { texto: 'Que tapa el receptor de la serotonina, así que primero debe acostumbrarse a no tenerla.', correcta: false, retro: 'Es al revés: el receptor queda libre. Lo que se atasca es la bomba de recogida.' },
        { texto: 'Que atasca la bomba que recoge la serotonina, y que el ánimo tarda semanas en cambiar.', correcta: true, retro: 'La bomba se bloquea pronto, pero el alivio llega después, cuando el cerebro se ajusta. Decirlo evita que abandone la primera semana.' },
      ],
    },
    {
      despuesDe: 4, objetivo: 4,
      pregunta: 'En una sala hay un paciente muy dormido que recibió morfina y midazolam. Alguien pide flumazenil «para despertarlo de todo». ¿Qué falla en esa idea?',
      opciones: [
        { texto: 'El flumazenil solo desplaza al midazolam; el freno de la morfina sigue puesto.', correcta: true, retro: 'Cada antídoto va con su cerradura. Si deja de respirar por la morfina, se necesita apoyo para respirar y naloxona.' },
        { texto: 'El flumazenil funciona únicamente si se inyecta antes de aplicar la benzodiacepina.', correcta: false, retro: 'Se usa después: le quita el puesto a la benzodiacepina que ya está unida.' },
        { texto: 'El flumazenil es otra benzodiacepina, y por eso sumaría más sueño al que ya tiene.', correcta: false, retro: 'Ocupa el mismo sitio, pero no refuerza el freno. Es una llave que entra y no gira.' },
      ],
    },
  ],

  acciones: [
    { despuesDe: 5, titulo: 'Revisa la ficha de la metoclopramida', texto: 'Dosis, duración y a quién no dársela. Tenla a mano para la próxima fórmula de reflujo.', boton: 'Ver metoclopramida', ruta: '/vademecum/metoclopramida' },
    { titulo: 'Resuelve un caso de Parkinson', texto: 'Una consulta completa para practicar horarios, interacciones y preguntas.', boton: 'Abrir el caso', ruta: '/casos-clinicos/parkinson' },
  ],

  ejemploResuelto: {
    titulo: 'Doña Elvia y las tres cajas que secan',
    enunciado: 'Doña Elvia, de 79 años, vive en Duitama con su nieto. Toma amitriptilina para dormir. Hace una semana sumó clorfeniramina para la alergia, y anteayer, hidroxizina para la rasquiña. Ahora está confundida por las tardes, tiene la boca seca y no va al baño hace cuatro días. El nieto cree que es el principio de un alzhéimer.',
    pasos: [
      { titulo: 'Busca lo que tienen en común', accion: 'Escribes las tres cajas y te preguntas qué cerradura comparten. Las tres aparecen en listas de medicamentos con efecto anticolinérgico, es decir, que bloquean la acetilcolina [17].', porque: 'Ninguna se vende como «bloqueador de acetilcolina». Ese efecto viene de más, y por eso pasa inadvertido.' },
      { titulo: 'Une el receptor con el síntoma', accion: 'La boca seca, el estreñimiento y la confusión encajan con ese bloqueo.', porque: 'La acetilcolina ayuda a producir saliva, a mover el intestino y a mantener la atención. Si se tapa, fallan las tres cosas.' },
      { titulo: 'Mira el calendario', accion: 'La confusión empezó después de la segunda caja y empeoró con la tercera.', porque: 'Una demencia no aparece en una semana. Una confusión que llega en días es otra cosa y hay que buscarle causa.' },
      { titulo: 'Decide con quién hablar', accion: 'La remites hoy para que la valore un médico, y llamas para sugerir que revisen las tres. No le dices al nieto que las bote.', porque: 'Una confusión nueva en una persona mayor también puede venir de una infección o de sales bajas en la sangre. Hay que examinarla.' },
    ],
    conclusion: 'Cada caja, por separado, parecía inofensiva. Sumadas, taparon la misma cerradura tres veces.',
  },

  practica: {
    titulo: 'Tres cajas, tres cerraduras', objetivo: [3, 4],
    enunciado: 'Un practicante te muestra tres fórmulas y pide que le enseñes a adivinar los efectos. La primera es diazepam para una contractura, en un hombre que ya usa tramadol. La segunda es haloperidol en gotas, para una señora de 81 años. La tercera es sertralina, para un joven que toma sumatriptán cuando le da migraña.',
    preguntas: ['¿Qué pieza toca cada fármaco nuevo?', '¿Qué efecto vigilarías primero en cada persona?', '¿Cuál de las tres no entregarías sin llamar antes?'],
    pistas: ['Pregúntate si es una puerta, un timbre o una bomba.', 'Mira el fármaco que la persona ya tenía. ¿Frena por otro camino o empuja por el mismo?'],
    solucion: [
      '**El diazepam** refuerza el receptor GABA-A, y el tramadol frena por el receptor opioide. Vigilas sueño profundo y respiración lenta. **Esta es la que no se entrega sin llamar**: su ficha advierte de sedación profunda y muerte cuando se combinan [7].',
      '**El haloperidol** bloquea el D2. Vigilas rigidez, temblor y pasos cortos, y anotas la fecha de inicio. En la revisión de antipsicóticos fue uno de los que más problemas de movimiento causó a dosis altas [15].',
      '**La sertralina** atasca la bomba de la serotonina, y los triptanes aparecen en su ficha entre los que suman riesgo de síndrome serotoninérgico [2]. Se usan juntos con frecuencia. Explicas las señales de alarma y confirmas que quien formuló sepa del sumatriptán.',
    ],
  },

  caso: {
    titulo: 'Tiembla, suda y no para quieto', objetivo: [3, 5],
    contexto: 'Camilo tiene 34 años y toma sertralina hace un año, sin problemas. Ayer le formularon tramadol por un esguince. Esta mañana despertó sudando, con diarrea, muy inquieto y con temblor en las piernas. La esposa llama a la farmacia. Dice que los pies le brincan solos y que está caliente. Pregunta si le da un antigripal.',
    pregunta: '¿Qué le respondes?',
    opciones: [
      { texto: 'Que es una gripa con cuerpo cortado: antigripal, líquidos y reposo hasta mañana.', correcta: false, retro: 'Los pies que brincan solos, el sudor y la diarrea, un día después de sumar tramadol, apuntan a otra cosa. Esperar puede ser peligroso.' },
      { texto: 'Que suspenda la sertralina hoy mismo y siga con el tramadol para el dolor.', correcta: false, retro: 'El tramadol fue lo último que llegó, y también sube la serotonina. Además, esto no se maneja por teléfono.' },
      { texto: 'Que no tome más tramadol y vaya a urgencias ya, con las dos cajas en la mano.', correcta: true, retro: 'El tramadol figura en la ficha de la sertralina entre los que pueden causar síndrome serotoninérgico. Temblor, fiebre, agitación y diarrea lo hacen sospechar, y necesita valoración inmediata.' },
      { texto: 'Que le dé metoclopramida para el estómago y me llame si el temblor no se quita.', correcta: false, retro: 'No trata la causa y añade otro fármaco que altera el movimiento. Confundiría más el cuadro.' },
    ],
  },

  errores: [
    { error: 'Pensar que un temblor nuevo en una persona mayor es siempre Parkinson.', correccion: 'Busca antes un bloqueador de dopamina en la lista. A simple vista los dos cuadros no se distinguen [18].' },
    { error: 'Renovar la metoclopramida mes tras mes porque «le cae bien».', correccion: 'En Estados Unidos, la ficha no permite pasar de 12 semanas en el reflujo [6]. En Europa el límite es más corto: cinco días y 30 mg diarios [20].' },
    { error: 'Creer que dos sedantes distintos no se suman porque tocan receptores diferentes.', correccion: 'Se suman justamente por eso: son dos frenos sobre la misma respiración [7].' },
    { error: 'Confiar en que la buprenorfina nunca deprime la respiración.', correccion: 'Tiene un techo, pero en voluntarios sanos la bajó a cerca de la mitad [14]. Con otros sedantes, el riesgo cambia.' },
  ],

  comprueba: [
    { objetivo: 1, pregunta: '¿Cuáles son los pasos de una sinapsis donde puede actuar un fármaco?', respuesta: 'Al fabricar el neurotransmisor, al soltarlo, al tocar el receptor y al recogerlo o destruirlo.' },
    { objetivo: 2, pregunta: '¿Qué diferencia hay entre una cerradura de puerta y una de timbre?', respuesta: 'La puerta es un canal: se abre y pasan iones en milésimas de segundo. El timbre activa la proteína G y la respuesta es más lenta y más larga.' },
    { objetivo: 4, pregunta: '¿Por qué la benzodiacepina es un modulador y no un agonista?', respuesta: 'Porque no ocupa el sitio del GABA. Se une al lado y hace que el receptor responda más cuando el GABA llega.' },
    { objetivo: 3, pregunta: 'Un fármaco bloquea el receptor D2. ¿Qué alivia y qué puede causar?', respuesta: 'Puede quitar náuseas o síntomas de psicosis. Puede causar contracturas, inquietud, temblor, rigidez y aumento de la prolactina.' },
    { objetivo: 5, pregunta: '¿Por qué el examen del transportador de dopamina suele salir normal en el parkinsonismo por fármacos?', respuesta: 'Porque las neuronas que producen la dopamina siguen vivas. Lo que está tapado es el receptor del otro lado.' },
  ],

  resumen: [
    'Un fármaco del SNC se mete en un paso del mensaje: fabricarlo, soltarlo, recibirlo o recogerlo.',
    'Las puertas responden en milésimas de segundo; los timbres tardan más y duran más.',
    '**Dos frenos distintos se suman.** Benzodiacepina con opioide se consulta siempre antes de entregar.',
    'La dosis es una cuenta de receptores ocupados. En el D2, el riesgo sube al pasar del 75 al 85 % [15].',
    'Ante un temblor nuevo, busca primero un bloqueador de dopamina y sus fechas.',
  ],

  referencias: [
    OFER, FSERT, GHIT, AZEVEDO, MONTERO, FMETO, FDIAZ, GTOPGPCR, LORENTE, OZCETE, GTOPION,
    ZHANG, PARK, DAHAN, SIAFIS, STEWART, SALAHUDEEN, CONN, PALERMO, TSAI, WALLERT,
  ],

  keywords: [
    'curso de farmacología del sistema nervioso central', 'curso para químicos farmacéuticos', 'capacitación en farmacología', 'neurotransmisores y receptores',
    'receptor GABA-A', 'receptor D2 dopamina', 'parkinsonismo por medicamentos', 'metoclopramida y Parkinson', 'agonista parcial', 'síndrome serotoninérgico',
    'benzodiacepinas y opioides',
  ],
};
