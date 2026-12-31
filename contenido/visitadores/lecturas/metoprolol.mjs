/**
 * Lecturas de las 12 clases de metoprolol para visitadores médicos, en el orden
 * de las clases de ../metoprolol.mjs. Explican los datos de la clase; no los
 * repiten. Las citas son las del expediente: m1 a m20 y r1 a r7 (norma.mjs).
 *
 * Las dosis van en equivalente de tartrato, como las nombra el INVIMA en m1.
 */
export default [
  /* 1. Introducción: el metoprolol y la carga cardiovascular */
  [
    {
      titulo: 'Por qué empezamos por las arterias',
      parrafos: [
        'La enfermedad cardiovascular reúne los daños del corazón y de las arterias. La OMS calcula que en 2022 causó cerca de 19,8 millones de muertes, el 32 % del total mundial [m9]. Es una estimación mundial. No sirve para decir cuántas personas mueren en Colombia ni en la ciudad que visitas.',
        'Casi todas esas muertes, el 85 %, tienen dos nombres: infarto y accidente cerebrovascular [m9]. En ambos casos falla el riego de un órgano que no aguanta sin sangre. La presión alta gasta las arterias durante años y sin avisar, así que el médico trata hoy un daño que se vería mucho después.',
        'Ojo con el uso de esa cifra en una visita. Describe el tamaño del problema, no lo que logra un fármaco. Decir «murieron tantos, por eso formule esto» mezcla dos cosas. El beneficio de cada medicamento se prueba con sus propios estudios, y los de este los verás en las dos clases de evidencia.',
      ],
    },
    {
      titulo: 'Qué hace la molécula en el corazón',
      parrafos: [
        'Cuando corres o te asustas, el cuerpo suelta adrenalina. El corazón late más rápido y con más fuerza, y por eso gasta más oxígeno. El metoprolol ocupa el sitio donde esa señal se conecta y le baja el volumen, tanto en el esfuerzo como en la tensión emocional [m5].',
        'El resultado se mide con tres cosas: baja el pulso, baja la sangre que el corazón mueve por minuto y baja la presión [m5]. Eso explica por qué una misma molécula aparece en enfermedades tan distintas. También explica sus riesgos: si el freno es demasiado, el pulso queda muy lento.',
      ],
    },
    {
      titulo: 'Por qué la lista cambia de un país a otro',
      parrafos: [
        'Un uso aprobado es el que una autoridad revisó y aceptó para un producto. En Colombia la lista del metoprolol incluye arritmias, infarto y prevención de la migraña [m1]. En la ficha del succinato en Estados Unidos esos tres usos no figuran [m6]. No significa que allá se haya demostrado que no sirve: significa que ese producto no los tiene aprobados.',
        'Para ti la regla es práctica. Hablas de lo aprobado en el registro sanitario del producto que llevas [r3]. Los conceptos del INVIMA orientan, pero el registro vigente y el inserto son los que mandan. Si el médico leyó otra ficha, dile de qué país es y vuelve a la de aquí.',
      ],
    },
  ],

  /* 2. Hipertensión, cardiopatía isquémica y arritmias: lo esencial */
  [
    {
      titulo: 'Tres enfermedades, un mismo motor',
      parrafos: [
        'La hipertensión es una presión alta sostenida dentro de las arterias. El corazón empuja contra una resistencia mayor y las paredes se dañan poco a poco. Suele no doler. Por eso muchos pacientes llegan sin síntomas y les cuesta entender para qué toman una tableta diaria.',
        'La cardiopatía isquémica aparece cuando las arterias del propio corazón se estrechan. Llega menos sangre de la que necesita. Si el dolor aparece al subir escaleras y cede con el reposo, se llama angina. Si una arteria se tapa y muere parte del músculo, es un infarto. Un pulso más lento ayuda en la angina porque el corazón pide menos oxígeno.',
        'Una arritmia es un ritmo demasiado rápido, demasiado lento o desordenado. El INVIMA aprueba el metoprolol en arritmias e incluye las taquicardias supraventriculares, las que nacen por encima de los ventrículos [m1]. No sirve para toda arritmia: si el problema es un pulso lento o un bloqueo de segundo o tercer grado, está contraindicado [m1].',
      ],
    },
    {
      titulo: 'Qué quiere decir «no es de primera línea»',
      parrafos: [
        'Primera línea es lo que una guía propone para empezar en la mayoría. En hipertensión sin otra enfermedad, la guía de Estados Unidos de 2025 no ubica ahí a los betabloqueadores [m13]. La europea da una razón: previenen menos el accidente cerebrovascular que otras clases y más personas los dejan por efectos adversos [m12].',
        'Eso no dice que no bajen la presión. Con dosis estándar, las cinco clases principales la bajan de forma parecida, cerca de 9/5 mmHg en el consultorio [m12]. La diferencia está en lo que se previene y en cuánta gente continúa. Es un matiz que un internista agradece, porque muestra que leíste la guía completa.',
        'Cambia el panorama cuando el paciente trae dos problemas. Si además de la presión tiene angina, un infarto previo o falla cardíaca, una sola molécula atiende ambos frentes, y las guías lo reconocen [m12,m13].',
      ],
    },
    {
      titulo: 'Leer bien el dato colombiano',
      parrafos: [
        'El 39,2 % con hipertensión sale de una cohorte de 3745 adultos, es decir, de un grupo seguido por investigadores [m20]. No es una encuesta nacional y no debe presentarse como «cuatro de cada diez colombianos». Sirve para mostrar que el tema es frecuente en la consulta. Nada más.',
      ],
    },
  ],

  /* 3. Falla cardíaca con fracción de eyección reducida */
  [
    {
      titulo: 'Un corazón que compensa y se cansa',
      parrafos: [
        'En la falla cardíaca el corazón no logra mover la sangre que el cuerpo necesita. No es que se haya parado. La persona se ahoga al caminar, se le hinchan los pies y se cansa con tareas que antes hacía sin pensar.',
        'El cuerpo responde como si hubiera una emergencia: sube la adrenalina para que el corazón apure. Al principio ayuda. El problema es que la emergencia nunca termina, y un músculo débil obligado a correr se deteriora más. De ahí sale una idea que parece al revés: frenar ese estímulo puede protegerlo. Lo sostiene lo que mostraron los ensayos, no solo la teoría [m11].',
      ],
    },
    {
      titulo: 'Qué mide la fracción de expulsión',
      parrafos: [
        'El ventrículo nunca se vacía del todo. La fracción de expulsión, o de eyección, dice qué parte de la sangre sale en cada latido y se mide casi siempre con una ecografía del corazón. Si sale la mitad, no quiere decir que el corazón funcione a medias, porque uno sano tampoco expulsa el total.',
        'El límite de «reducida» se movió. MERIT-HF incluyó pacientes con 0,40 o menos [m8] y la guía europea de 2026 llama reducida a la menor de 50 % [m11]. El grupo que nombra la guía es más amplio que el que se estudió con succinato. Si el paciente está entre los dos límites, dilo así: la recomendación lo incluye, pero ese estudio no.',
      ],
    },
    {
      titulo: 'El momento de empezar',
      parrafos: [
        'Quitarle de repente la adrenalina a un corazón que se apoya en ella puede empeorar los síntomas por un tiempo [m1]. Por eso se empieza con el paciente estable y con poca dosis. En la falla descompensada, con el paciente ahogado e hinchado, está contraindicado [m1].',
        'Sobre qué es «estable» las fuentes no coinciden. El concepto del INVIMA pide 6 semanas sin insuficiencia aguda y las últimas 2 casi sin cambios en el tratamiento de base [m1]. La guía europea de 2026 recomienda empezar pronto en el hospitalizado ya estabilizado, antes del alta [m11]. No escondas la diferencia: cuenta ambas y deja que el médico decida.',
        'La sal también cuenta. Las guías escriben «metoprolol succinato», no metoprolol a secas [m11,m13]. No es una preferencia comercial: es la forma que se probó contra placebo en esta enfermedad.',
      ],
    },
  ],

  /* 4. Farmacología de los betabloqueadores y selectividad beta-1 */
  [
    {
      titulo: 'Cerraduras parecidas en sitios distintos',
      parrafos: [
        'Un receptor es como una cerradura en la superficie de la célula. La adrenalina es la llave. Los receptores beta-1 están sobre todo en el corazón; los beta-2, en los vasos y los bronquios, donde ayudan a mantener abierto el paso del aire.',
        'Un betabloqueador entra en la cerradura y no la abre, pero impide que entre la llave. Si es selectivo, prefiere los beta-1. En el metoprolol eso significa que alcanza el efecto en el corazón con dosis menores que las necesarias para tocar los beta-2 [m5]. Prefiere, no excluye: ahí está toda la clase.',
      ],
    },
    {
      titulo: 'Por qué la selectividad depende de la cantidad',
      parrafos: [
        'A mayor concentración en la sangre, más cerraduras se ocupan, incluidas las que no se buscaban. La ficha de Estados Unidos pone el cambio por encima de 300 nmol/L [m6]. Ese número es de laboratorio. El médico no lo mide en la consulta y no debe usarse para prometer que cierta dosis es segura en un asmático.',
        'La forma de la tableta influye. Al liberar despacio, el pico en sangre es más bajo y la selectividad se conserva mejor que con la misma dosis en tableta común [m5]. Hay otra manera de subir la concentración sin cambiar la dosis: los fármacos que frenan la enzima CYP2D6, que elimina el metoprolol. Paroxetina y fluoxetina la duplicaron [m6].',
      ],
    },
    {
      titulo: 'Asma y EPOC no se responden igual',
      parrafos: [
        'En el asma los bronquios se cierran con facilidad y el tratamiento de rescate usa justo los beta-2. Bloquearlos puede provocar un ataque y restarle efecto al inhalador. Por eso el INVIMA lo contraindica en el asma grave y dice que, en general, no se use en enfermedades broncoespásticas [m1].',
        'Las fuentes no son idénticas. El concepto de 2015 contraindica el asma bronquial sin hablar de gravedad [m2] y el de 2021 deja una puerta estrecha para casos leves o moderados sin otra opción [m1]. En EPOC, la guía europea de 2026 prefiere los cardioselectivos [m11]. Que haya diferencias no te autoriza a escoger la más cómoda. Di qué dice cada una y remite al inserto.',
        'Un buen cierre para el neumólogo o el internista es una pregunta: ¿su paciente tiene asma, EPOC o ambas? La respuesta cambia lo que se puede afirmar.',
      ],
    },
  ],

  /* 5. Succinato de liberación prolongada frente a tartrato */
  [
    {
      titulo: 'La misma molécula con distinto acompañante',
      parrafos: [
        'El metoprolol se une a otra sustancia para poder hacerse tableta. Esa unión se llama sal. Con ácido succínico es succinato; con ácido tartárico, tartrato. En la sangre actúa la misma molécula. Lo que cambia es la velocidad con que sale de la tableta y, por eso, cuántas veces se toma.',
        'El metoprolol se elimina rápido: la ficha del tartrato habla de una vida media de 3 a 4 horas, el tiempo en que la cantidad en sangre baja a la mitad [m7]. Si la tableta lo soltara todo de una vez, el efecto se iría apagando durante el día. Según la ficha europea, la de succinato lo entrega durante unas 20 horas y así cubre las 24 [m5].',
      ],
    },
    {
      titulo: 'Por qué 47,5 es igual a 50',
      parrafos: [
        'Las dos sales no pesan lo mismo. Para tener la misma cantidad de metoprolol se necesitan 47,5 mg de succinato o 50 mg de tartrato [m4]. Piensa en dos cajas del mismo tamaño, una de cartón y otra de madera: pesan distinto y guardan lo mismo.',
        'En Colombia la dosis se nombra por el equivalente en tartrato, aunque la tableta tenga succinato [m1]. De ahí nace la confusión en el mostrador: el médico escribe 50 y la caja puede decir 47,5 [m4]. No falta medicamento. El error grave es otro: creer que, como equivalen en cantidad, se pueden cambiar en la mano del paciente.',
        'Equivaler no es ser intercambiable. Con liberación prolongada el pico es de una cuarta parte a la mitad del que da la forma convencional [m6]. Si alguien recibe tableta común y la toma una vez al día pensando que es la otra, el efecto será más brusco y menos parejo. El cambio lo hace el médico, con dosis y horario nuevos.',
      ],
    },
    {
      titulo: 'Partir, triturar, masticar',
      parrafos: [
        'Triturar o masticar una tableta prolongada rompe el sistema que la libera despacio. En poco tiempo puede salir lo que estaba previsto para un día entero. En eso coinciden la ficha europea y la información de otro producto que evaluó el INVIMA [m3,m5].',
        'Partirla es distinto. La ficha europea permite dividirla en mitades [m5]; otro producto evaluado por el INVIMA pide no romperla [m3]. Depende de cómo se fabricó cada una. Si te preguntan, abre el inserto de tu producto delante de quien pregunta. Una respuesta de memoria aquí puede cambiar la dosis de una persona.',
      ],
    },
  ],

  /* 6. Posología y titulación por indicación */
  [
    {
      titulo: 'Una dosis para cada uso',
      parrafos: [
        'Posología es cuánto y cada cuánto. En Colombia no hay una sola dosis: depende de para qué se formula. En hipertensión, el INVIMA indica de 50 a 100 mg una vez al día. Si no alcanza, el médico combina con otro antihipertensivo o sube a 200 mg [m1].',
        'En angina, en arritmias y en prevención de la migraña el rango es de 100 a 200 mg una vez al día. Después de un infarto, el mantenimiento es de 200 mg [m1]. Todas son dosis de la liberación prolongada y se nombran en equivalente de tartrato. Si comparas con una caja que dice succinato, el número impreso será un poco menor.',
        'Hay un detalle fácil de pasar por alto. El concepto del INVIMA pide iniciar y ajustar con tabletas regulares, y deja la liberación prolongada para el mantenimiento, por la comodidad de una toma al día [m1]. La falla cardíaca es la excepción: ahí el esquema empieza con la prolongada [m1].',
      ],
    },
    {
      titulo: 'Titular es subir mirando al paciente',
      parrafos: [
        'Titular significa ajustar por escalones hasta la dosis que sirve y se tolera. En la falla cardíaca se empieza muy bajo porque el corazón todavía se apoya en la adrenalina. En clases III y IV, cuando la persona se ahoga con poco esfuerzo o en reposo, el inicio es de 12,5 mg [m1].',
        'Entre un escalón y otro pasan dos semanas; en esas clases, el primero puede durar de 1 a 2 [m1]. Ese tiempo permite ver si aparecen mareo, más hinchazón o un pulso demasiado lento. La guía europea habla de subir cada 1 a 2 semanas según síntomas, signos vitales y laboratorio [m11]. El calendario propone; la tolerancia del paciente marca el ritmo.',
      ],
    },
    {
      titulo: 'La meta y el freno',
      parrafos: [
        'La meta de 200 mg viene del esquema del estudio y del concepto del INVIMA [m1,m8]. Es un destino, no una obligación. Al final de MERIT-HF el promedio fue de 159 mg al día [m6]. Un paciente estable con menos no es un fracaso del médico.',
        'También está escrito cuándo retroceder. Con un pulso por debajo de 50 a 55 latidos, el INVIMA indica reducir poco a poco o suspender lentamente [m1]. Si un médico te cuenta un caso así, no calcules tú el escalón. Muéstrale el texto, pregunta si hubo síntomas y, si los hubo, recoge los datos para farmacovigilancia.',
      ],
    },
  ],

  /* 7. La evidencia en falla cardiaca */
  [
    {
      titulo: 'Cómo se lee el resultado',
      parrafos: [
        'En MERIT-HF un sorteo definió quién recibía succinato y quién placebo, una tableta sin fármaco. El sorteo importa porque hace parecidos a los dos grupos. Si al final uno muere menos, la explicación más probable es el tratamiento.',
        'El 34 % es una reducción relativa: compara un riesgo con otro [m6]. Para saber cuánto pesa hay que ver los números de fondo. Por cada cien pacientes seguidos un año, murieron 11,0 con placebo y 7,2 con succinato [m8]. La diferencia absoluta ronda 4 personas por cada cien al año. Las dos cifras son ciertas; dar solo la primera agranda el efecto.',
        'El intervalo de confianza muestra qué tan fina es la medida. Para la muerte por cualquier causa va de 0,53 a 0,81 [m6,m8]. Como no llega a 1, el beneficio no se explica con facilidad por azar.',
      ],
    },
    {
      titulo: 'Lo que el estudio no dice',
      parrafos: [
        'Se detuvo antes de tiempo por recomendación del comité de seguridad, cuando ya había menos muertes con el fármaco [m6,m8]. Es una decisión ética. También tiene un costo: los estudios que paran temprano podrían mostrar un beneficio algo mayor que el real, y el seguimiento medio fue de un año [m8]. No responde qué pasa a los diez.',
        'Los pacientes ya recibían su tratamiento de base para la falla [m6]. El succinato se sumó, no reemplazó nada. Y solo entraron personas con fracción de 0,40 o menos [m8]. Usar el dato en quien tiene fracción conservada es salirse del estudio.',
      ],
    },
    {
      titulo: 'La trampa de COMET',
      parrafos: [
        'COMET comparó carvedilol con metoprolol tartrato, a una meta de 50 mg dos veces al día [m10]. Murieron más personas con el tartrato: 40 % frente a 34 % [m10]. Un médico puede recordar solo «el metoprolol perdió».',
        'Tu respuesta tiene dos partes honestas. La primera: esa comparación no se hizo con succinato ni con su dosis. La segunda: tampoco existe en este curso un ensayo que enfrente succinato y carvedilol, así que nadie puede afirmar que empatan o que uno gana. La guía europea de 2026 recomienda los dos, junto con el bisoprolol [m11]. Escoger entre ellos es del médico.',
      ],
    },
  ],

  /* 8. La evidencia en hipertensión, cardiopatía isquémica, arritmias y migraña */
  [
    {
      titulo: 'Un fármaco, pruebas de distinto peso',
      parrafos: [
        'Que un uso esté aprobado y que esté muy bien probado no es lo mismo. En hipertensión se midió la presión: en 1092 pacientes el succinato bajó la sistólica de 6 a 8 mmHg más que el placebo [m6]. Eso demuestra que baja un número. Que evite un accidente cerebrovascular mejor que otras clases no se ha visto; más bien lo contrario [m12].',
        'En angina, los ensayos se hicieron con la tableta de liberación inmediata. La prolongada se apoya en que bloquea los receptores de forma parecida [m6]. Es un puente razonable, y hay que llamarlo así: un puente.',
        'En arritmias toca ser claro. El INVIMA aprueba el uso [m1] y la ficha de Estados Unidos del succinato no lo incluye [m6]. Las fuentes de este curso no traen un ensayo con succinato en arritmias. Si el cardiólogo lo pide, responde que lo buscas; no llenes el vacío con otro estudio.',
      ],
    },
    {
      titulo: 'Qué cambió después del infarto',
      parrafos: [
        'Durante años casi todo paciente salía del infarto con un betabloqueador. El estudio que apoyó al tartrato, por ejemplo, es anterior a la época en que se abre la arteria de rutina [m7]. El tratamiento cambió y la pregunta volvió a hacerse.',
        'La respuesta depende de cómo quedó el corazón. Con fracción de 50 % o más y sin otra razón para usarlo, un metaanálisis no vio menos muertes, infartos ni falla: 8,1 % de eventos con él y 8,3 % sin él [m17]. Con fracción de 40 a 49 %, en personas sin falla cardíaca, sí hubo beneficio [m18]. Un metaanálisis junta varios ensayos para ver lo que cada uno, solo, no alcanza a mostrar.',
        'Los ensayos no fueron unánimes. REBOOT no encontró diferencia [m15]. En BETAMI-DANBLOCK hubo menos eventos, sobre todo infartos, sin que cambiara casi la muerte [m16]. Se usaron varios betabloqueadores, así que el resultado es de la clase, no de tu producto.',
        'Queda el paciente con una fracción más baja. Los autores del metaanálisis dan por conocido el beneficio después de un infarto con fracción reducida [m18]. Con succinato, MERIT-HF mostró menos muertes en falla crónica [m8], pero no incluyó infartos de los últimos 28 días [m6].',
      ],
    },
    {
      titulo: 'Migraña: útil y con certeza baja',
      parrafos: [
        'La guía de Estados Unidos acepta empezar la prevención con metoprolol o propranolol, y califica su propia recomendación de condicional [m19]. Certeza baja no quiere decir que no sirva. Quiere decir que estudios futuros podrían cambiar la conclusión. Además, no aclara la sal. Así se dice y así se deja.',
      ],
    },
  ],

  /* 9. Seguridad, contraindicaciones e interacciones */
  [
    {
      titulo: 'Las contraindicaciones tienen lógica',
      parrafos: [
        'No hay que memorizar la lista como un rezo. Si el fármaco frena el corazón, no se da a quien ya lo tiene muy lento o con la señal eléctrica bloqueada. Si baja la presión, no se da a quien la tiene en el piso. Si puede cerrar bronquios, no se da en asma grave [m1].',
        'El embarazo y la lactancia son contraindicaciones en Colombia [m1]. En Europa la ficha deja la puerta abierta cuando se considera esencial [m5]. Un médico puede conocer esa ficha y preguntarte. Le cuentas la diferencia sin discutir y dejas claro cuál rige aquí. Si una paciente ya lo toma y queda embarazada, el mensaje es consultar pronto, no parar por su cuenta.',
      ],
    },
    {
      titulo: 'Qué pasa cuando se deja de golpe',
      parrafos: [
        'Mientras el receptor está bloqueado, el corazón puede volverse más sensible a la adrenalina. Si el bloqueo desaparece de un día para otro, la señal vuelve entera y lo sorprende. Eso pesa más en quien tiene estrechas las arterias del corazón [m1]. La ficha europea advierte más riesgo de infarto y de muerte súbita [m5].',
        'Por eso el retiro es una escalera hacia abajo. El INVIMA habla de 1 a 3 semanas [m1], la ficha europea de al menos dos, si se puede [m5], y la de Estados Unidos de 1 a 2 con vigilancia [m6]. Los plazos varían; la idea es la misma. Pregunta siempre si el paciente tiene cómo conseguir la siguiente caja: quedarse sin tabletas también es suspender de golpe.',
      ],
    },
    {
      titulo: 'Interacciones que se entienden',
      parrafos: [
        'Unas suman el mismo efecto. El verapamilo y los digitálicos también frenan el corazón; el verapamilo por vena está vetado en quien toma metoprolol [m1]. El diltiazem también suma ese efecto [m1]. Otras suben la concentración: la paroxetina y la fluoxetina la duplicaron [m6]. Con esas, una dosis que caía bien puede empezar a dar mareo semanas después de iniciar el antidepresivo.',
        'La clonidina, otro fármaco para la presión, tiene un orden de salida. Si hay que retirarla, el betabloqueador se interrumpe varios días antes [m1,m6]. Al revés, la presión puede subir de rebote [m6]. Ese retiro lo dirige el médico.',
        'La tercera forma es esconder una alarma. En una persona con diabetes, el corazón acelerado avisa que el azúcar bajó. El metoprolol puede tapar ese aviso, mientras que el sudor y el mareo pueden seguir [m1]. Es un dato que cambia lo que el médico le enseña al paciente, y por eso vale la pena decirlo sin que lo pregunten.',
      ],
    },
  ],

  /* 10. Medicamentos genéricos y equivalencia terapéutica */
  [
    {
      titulo: 'Qué compara la bioequivalencia',
      parrafos: [
        'Un genérico tiene el mismo principio activo, la misma cantidad y la misma forma que el producto de referencia. La duda válida es otra: ¿llega igual a la sangre? El estudio de bioequivalencia la responde midiendo cuánto fármaco aparece y a qué velocidad en las mismas personas.',
        'La lógica es sencilla. Si la molécula es la misma y llega en cantidad y tiempo similares, se espera el mismo efecto. No hace falta repetir un ensayo con miles de pacientes. Tampoco se puede afirmar que se hizo: el genérico se apoya en parecerse al producto de referencia, no en un estudio propio de muertes.',
      ],
    },
    {
      titulo: 'Por qué aquí importa la comida',
      parrafos: [
        'Una tableta de liberación prolongada pasa horas en el tubo digestivo. La comida cambia el ambiente y podría alterar la entrega, incluso soltar el contenido antes de lo previsto. Por eso, para un succinato, el INVIMA pidió el estudio también después de comer [m4]. En una tableta que se deshace en minutos esa duda pesa menos.',
        'Las concentraciones no siempre se prueban todas. Si una ya tiene un estudio aprobado, las otras pueden quedar con bioexención, es decir, sin repetirlo en personas [m4]. En un caso, el INVIMA aceptó los estudios de la tableta de 100 mg y autorizó la bioexención de las de 50 y 25 mg con pruebas de disolución [m3]. No es un atajo escondido: es una regla con requisitos.',
      ],
    },
    {
      titulo: 'Lo que puedes afirmar y lo que no',
      parrafos: [
        'Con el concepto del INVIMA en la mano puedes decir qué producto y qué concentración se evaluaron. No puedes decir que el tuyo «hace más efecto». Tampoco sembrar la duda con frases como «ese otro es más barato por algo». El decreto prohíbe las comparaciones peyorativas y las falsas expectativas [r3].',
        'Hay una pregunta que sí le sirve al paciente: ¿es la misma sal y la misma liberación? Un genérico de succinato prolongado se compara con otro succinato prolongado. El tartrato común no es su genérico: es otra sal y otra forma de tableta. Si alguien dice «el genérico no me sirvió», revisa primero que no le hayan cambiado la sal.',
        'Si alguien reporta que un producto no funcionó, tampoco lo discutas. Un fallo terapéutico se notifica como cualquier evento adverso, aunque no haya causa probada [r1].',
      ],
    },
  ],

  /* 11. Preguntas frecuentes del médico y límites de la indicación */
  [
    {
      titulo: 'Tres respuestas posibles',
      parrafos: [
        'Casi todas las preguntas caen en uno de tres cajones. El primero: está en el concepto o en el inserto, y lo dices con su fuente. El segundo: está en la ficha de otro país, y aclaras cuál. El tercero: no lo sabes. Reconocerlo no te quita autoridad; inventar sí.',
        'La edad es un buen ejemplo del segundo cajón. En Estados Unidos hay dosis para hipertensión desde los 6 años, aunque el estudio que se hizo en niños no alcanzó su objetivo principal [m6]. En Colombia el INVIMA dice que no se han establecido la seguridad ni la eficacia en pacientes pediátricos [m1]. «No establecido» no es «peligroso» ni «permitido». Es que no hay datos suficientes para recomendarlo aquí.',
      ],
    },
    {
      titulo: 'Riñón, hígado y edad',
      parrafos: [
        'El metoprolol lo elimina sobre todo el hígado, con la enzima CYP2D6. Eso explica dos respuestas del INVIMA que parecen contradictorias: no pide ajustar en la disfunción renal y sí considera reducir cuando la función hepática está muy dañada [m1]. En los mayores no exige otra dosis, pero vigilar mareo y caídas es sentido común clínico.',
        'También explica diferencias entre personas. Quien tiene poca actividad de esa enzima lo elimina más lento: la vida media del tartrato pasa de 3 o 4 horas a 7 o 9 [m7]. Un paciente puede sentirse muy cansado con una dosis que otro tolera bien. No es imaginación, y el médico lo ajusta.',
      ],
    },
    {
      titulo: 'La cirugía, una pregunta con dos caras',
      parrafos: [
        'La primera cara es empezarlo. En 8351 pacientes, iniciar una dosis alta pocas horas antes de una cirugía no vascular se asoció con más muertes y más accidentes cerebrovasculares que el placebo [m6]. Una explicación posible es que un corazón frenado de golpe se defiende peor si en la operación hay sangrado o baja la presión.',
        'La segunda cara es quitarlo. Quien ya lo toma no debe perderlo por rutina antes de una cirugía mayor; el anestesiólogo tiene que saberlo [m1]. Si juntas ambas, queda una sola idea: los cambios bruscos son el problema, hacia arriba y hacia abajo.',
        'Cuando la pregunta sea sobre un paciente concreto, para. Tú informas; no opinas sobre un caso. Ofrece el texto de la fuente y, si es una inquietud científica, la respuesta por escrito de tu área médica. Eso no cuenta como publicidad [r2].',
      ],
    },
  ],

  /* 12. Proyecto final: plan de visita y su revisión regulatoria */
  [
    {
      titulo: 'Por qué un solo mensaje',
      parrafos: [
        'Un médico que sale de una visita con una idea clara puede usarla esa tarde. Con seis, lo más probable es que no recuerde ninguna. Por eso el plan empieza con una pregunta sobre sus pacientes y termina eligiendo un uso aprobado. Lo demás queda para otra ocasión.',
        'Hay datos que invitan a la modestia. Las visitas académicas, hechas por profesionales sin interés comercial, mejoraron la formulación en una mediana de 4 puntos porcentuales en los 36 estudios con menor riesgo de sesgo [r6]. La información de la industria se asocia probablemente con más fórmulas, y quizá menos adecuadas [r7]. Lo que inclina la balanza a favor del paciente es lo completa que sea tu información.',
      ],
    },
    {
      titulo: 'La revisión regulatoria, paso a paso',
      parrafos: [
        'Antes de imprimir o proyectar algo, pásale cuatro filtros. Uno: el uso está en el registro sanitario vigente, y no solo en una ficha de otro país [r3]. Dos: aparecen indicaciones, contraindicaciones, efectos adversos y advertencias [r2]. Tres: cada cifra lleva su fuente y dice con qué sal se obtuvo. Cuatro: no hay comparación que desacredite a otro.',
        'El quinto filtro es el canal. Los medicamentos con fórmula no se anuncian en redes sociales ni en aplicaciones de mensajería [r3]. Que el médico te pida el archivo por chat no cambia la norma. Usa el canal aprobado por tu empresa.',
        'Tampoco se compra la atención. La ley prohíbe dar prebendas o dádivas al personal de salud, con multas que se duplican si se repite [r4]. Lo permitido, como un evento académico, puede tener que reportarse cuando supera cierto valor en seis meses [r5]. Ante la duda, pregunta a tu área legal antes, no después.',
      ],
    },
    {
      titulo: 'Tu plan, listo para probar',
      parrafos: [
        'Escribe cinco líneas: la pregunta inicial, el uso elegido, el dato con su límite, los riesgos y lo que enviarás. Un ejemplo de límite: «en MERIT-HF el riesgo de morir fue 34 % menor que con placebo, en pacientes con fracción de 0,40 o menos» [m6,m8]. La segunda mitad de la frase vale tanto como la primera.',
        'Deja una línea extra para lo que te cuenten al salir. Si oyes de un desmayo, un pulso muy lento o una hospitalización, eso es un evento adverso y no necesita causa probada. La empresa tiene 15 días calendario para reportar los serios [r1]; tú lo entregas el mismo día para que alcance.',
      ],
    },
  ],
];
