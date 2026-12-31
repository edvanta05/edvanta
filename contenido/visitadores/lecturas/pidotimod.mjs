/**
 * Las 12 lecturas del curso de pidotimod para visitadores médicos, en el orden
 * de las clases de ../pidotimod.mjs. La clase trae el diálogo, los cinco datos
 * y los pares; aquí se explica por qué.
 *
 * Las fuentes son p1 a p28 y r1 a r7. Todo lo que se cita de los consensos p13,
 * p14 y p28 está en su lista `dice`, comprobado en el texto completo de PMC el
 * 31 de diciembre de 2026.
 *
 * No repite lo que el temario daba por hecho y las fuentes desmienten: el
 * pidotimod no figura como vital no disponible (p1, p2) y la infección urinaria
 * no está en la indicación colombiana (p3, p4).
 */
export default [
  // 1. Un apoyo, no un antibiótico
  [
    {
      titulo: 'Por qué preocupan las infecciones que se repiten',
      parrafos: [
        'Casi todos los niños pequeños se resfrían varias veces al año. Hablamos de infecciones respiratorias recurrentes cuando los episodios son más de los esperados para la edad. El niño apenas sale de una otitis y ya empieza con dolor de garganta. La familia pierde trabajo y sueño, y llega a la consulta con una pregunta: «¿por qué el mío?».',
        'La buena noticia es que la mayoría son leves y se hacen menos frecuentes con los años [p13]. La mala es que cansan y cuestan. El consenso italiano dice que afectan la calidad de vida del niño y de su familia [p13]. Esa mezcla de cansancio y esperanza explica por qué tantos piden «algo para las defensas». También explica por qué tu mensaje debe ser exacto.',
      ],
    },
    {
      titulo: 'Tres condiciones que van juntas',
      parrafos: [
        'La indicación colombiana cabe en una frase, pero cada palabra cierra una puerta [p3]. «Superiores» deja por fuera los bronquios y los pulmones. «Recurrentes» deja por fuera la gripa aislada. «Componente inmunológico deficiente» deja por fuera al niño que se enferma mucho y tiene sus defensas normales.',
        'Esa última condición es la más olvidada, y tiene un límite que debes conocer. El registro no dice con qué examen se comprueba [p3]. No lo inventes. Quien decide si la condición se cumple es el médico, con la historia y los estudios que considere necesarios.',
        'Que las vías inferiores no estén aprobadas tampoco significa que alguien demostró que no sirve ahí. En 2017 el INVIMA consideró que los estudios no alcanzaban y pidió otros con más casos, más seguimiento y mejor método [p4]. Mientras eso no cambie, ese uso no se propone.',
      ],
    },
    {
      titulo: 'Lo que quiere decir «coadyuvante»',
      parrafos: [
        'Un coadyuvante acompaña a otro tratamiento. Piensa en el casco de un ciclista: ayuda, pero no reemplaza los frenos. Si el niño tiene una infección por bacterias y el médico decide un antibiótico, el pidotimod no ocupa ese lugar. Tampoco ocupa el de una vacuna, que prepara al cuerpo contra un microbio concreto.',
        'El riesgo de la confusión es real. Una familia que lo toma por un antibiótico puede dejar a medias el que sí necesita. Por eso la primera frase de tu visita dice qué es y qué no es.',
      ],
    },
  ],
  // 2. ¿Cuántas son demasiadas?
  [
    {
      titulo: 'Un número que cambia con la edad y con el país',
      parrafos: [
        'Contar infecciones parece fácil y no lo es. Los propios expertos reconocen que no hay una definición única en el mundo [p13,p14]. Cada país mira edades, sitios y meses distintos. Por eso un número suelto, sin edad y sin país, no le sirve al médico.',
        'La definición italiana baja el número a medida que el niño crece [p13]. Tiene lógica: a los dos años el cuerpo apenas conoce los virus del jardín, y a los ocho ya conoce muchos. Seis episodios al año no cuentan lo mismo a los dos que a los ocho.',
        'Fíjate también en a quién excluye. No entra el niño que solo repite otitis o amigdalitis, porque ese caso pide un estudio del sitio [p13]. Tampoco entra quien ya tiene una inmunodeficiencia conocida, que necesita otro manejo [p13].',
      ],
    },
    {
      titulo: 'Qué tan frecuente es',
      parrafos: [
        'El consenso italiano calcula que las tiene cerca del 25 % de los menores de 1 año y el 6 % de los niños en sus primeros 6 años [p13]. Léelo con cuidado. El mismo documento advierte que su definición no se usa antes del primer año [p13]. La cifra de los bebés, entonces, orienta, pero no sale de aplicar esa tabla.',
        'Son cifras de Italia. No encontramos una definición colombiana ni un conteo nacional. Si el médico pregunta por Colombia, dile eso, sin convertir el dato italiano en uno nuestro.',
      ],
    },
    {
      titulo: '¿Y los adultos mayores?',
      parrafos: [
        'También se enferman, y a veces con más gravedad. Pero la tabla que acabas de aprender es solo para niños [p13]. En las fuentes de este curso no hay una definición equivalente para personas mayores, ni una cifra de cuántas la cumplen.',
        'Lo que sí existe es una pauta: la ficha de México incluye a los ancianos y la de Italia da una dosis de adultos [p9,p22]. Una dosis escrita en una ficha no es una prueba de beneficio. Los ensayos reunidos en el análisis grande fueron en niños [p15]. Ante un geriatra, dilo así: hay pauta en otros países, y poca información para esa edad.',
      ],
    },
  ],
  // 3. Primero, lo que sí protege
  [
    {
      titulo: 'Dos equipos que se ayudan',
      parrafos: [
        'Las defensas trabajan en dos equipos. El primero es la inmunidad innata, con la que nacemos [p25]. Empieza por barreras: la piel, el moco que atrapa microbios, la tos y el ácido del estómago. Lo que logra pasar es atacado por otras partes del sistema [p25]. Este equipo no distingue a un intruso de otro.',
        'El segundo es la inmunidad adaptativa, que también verás escrita como adquirida. Se forma cuando el cuerpo conoce cada microbio. Algunas de sus células guardan memoria, y la próxima vez la respuesta es más rápida [p25]. Las vacunas entrenan a este equipo sin que el niño pase primero por la infección [p25].',
      ],
    },
    {
      titulo: 'Por qué unos niños se enferman más',
      parrafos: [
        'En los primeros años las defensas todavía son inmaduras y no logran frenar todo lo que llega [p14]. Un niño que entra al jardín conoce muchos virus en pocos meses. La mayoría de estas infecciones son por virus, y contra muchos de ellos no hay vacuna [p14]. Repetir, a esa edad, suele ser parte de aprender.',
        'Pero la casa también cuenta. La OMS nombra tres cosas del ambiente que favorecen la neumonía: el humo de la leña, el hacinamiento y el cigarrillo de los padres [p21]. Son causas que una familia puede empezar a cambiar sin una fórmula. Por eso van antes que cualquier frasco.',
        'Sé honesto con el límite. El consenso italiano reconoce que las vacunas de influenza y neumococo tienen poca prueba específica en niños con infecciones recurrentes [p13]. Las recomienda igual, por lo que protegen en todos los niños. Decirlo no debilita tu mensaje: lo hace creíble.',
      ],
    },
    {
      titulo: 'Cuando no es cosa de la edad',
      parrafos: [
        'A veces repetir es la señal de otra enfermedad. Los expertos italianos dicen que el diagnóstico es de exclusión: primero se descartan problemas crónicos, como una fibrosis quística o una inmunodeficiencia de nacimiento [p13]. Las infecciones graves o raras, el poco crecimiento y la diarrea crónica piden un estudio a fondo [p13].',
        'Tu papel ahí es no estorbar. Si el médico describe a un niño así, no ofrezcas un inmunomodulador como respuesta. La conversación útil es otra: ese niño necesita que alguien busque la causa.',
      ],
    },
  ],
  // 4. Qué se sabe de cómo actúa
  [
    {
      titulo: 'Un modulador ajusta, no ataca',
      parrafos: [
        'Un antibiótico actúa sobre la bacteria. Un inmunomodulador actúa sobre la persona: busca que sus defensas respondan mejor. El pidotimod pertenece al segundo grupo [p3]. Si lo pones en un plato con bacterias, no esperes que las mate. Esa diferencia responde la mitad de las preguntas del mostrador.',
        'La palabra «modular» también evita una exageración. No es encender las defensas al máximo, porque unas defensas descontroladas enferman. La idea que se investiga es más modesta: que ciertas células reconozcan antes al intruso.',
      ],
    },
    {
      titulo: 'Qué hay detrás de las siglas',
      parrafos: [
        'TLR-2 y HLA-DR son proteínas de las células de defensa. La primera funciona como un sensor que detecta piezas típicas de los microbios. La segunda sirve para mostrarle esas piezas al resto del equipo. En los estudios, el pidotimod se asoció con más cantidad de las dos [p14].',
        '«Se asoció» es la palabra justa. Ver más sensores en una muestra de sangre no es lo mismo que ver menos otitis en un niño. Lo primero es un mecanismo; lo segundo, un resultado. Además falta prueba directa sobre los linfocitos B, los que fabrican anticuerpos [p14]. Y la ficha de México dice que el mecanismo se desconoce, aunque supone que actúa por los linfocitos [p22]. Cuando las fuentes no coinciden, tú lo cuentas.',
      ],
    },
    {
      titulo: 'Del frasco a la sangre',
      parrafos: [
        'Por la boca se aprovecha el 45 % de la dosis [p9]. Es decir, menos de la mitad llega a la sangre, y eso ya está previsto en la pauta. El problema aparece con la comida: el prospecto chino calcula que se aprovecha un 50 % menos [p10]. La mitad de algo que ya era menos de la mitad es muy poco. De ahí nace la regla del horario.',
        'La semivida de 4 horas quiere decir que en ese tiempo la cantidad en sangre baja a la mitad [p9]. No quiere decir que el efecto dure 4 horas. Cuánto dura el efecto no está definido con precisión [p14]. Al final, el cuerpo lo elimina por el riñón sin transformarlo [p14]. Si el paciente tiene una enfermedad renal, el médico querrá saberlo, y tú le llevas lo que diga el inserto.',
      ],
    },
  ],
  // 5. Cómo se toma
  [
    {
      titulo: 'De dónde sale cada esquema',
      parrafos: [
        'Oirás hablar de una «fase aguda» de 15 días y una «profilaxis» de 60. Ese esquema existe y tiene dueño: la ficha de México [p22]. En la primera fase, el niño toma un frasco dos veces al día. En la segunda, uno al día. La idea es apoyar durante la infección y después seguir un tiempo para prevenir la siguiente.',
        'Italia no separa las fases. Da una sola pauta, dos veces al día y por menos de 60 días [p9]. China fija el mismo tope de 60 [p10]. ¿Quién tiene la razón? La pregunta está mal hecha. Cada ficha refleja lo que su autoridad revisó. Ninguna reemplaza a la colombiana.',
      ],
    },
    {
      titulo: 'El vacío colombiano',
      parrafos: [
        'La resolución y el acta del INVIMA que leímos dan la indicación y las contraindicaciones, pero no la dosis, la edad ni los días [p3,p4]. Eso no significa que en Colombia no haya dosis aprobada. Significa que está en otro documento: el inserto vigente de tu producto. Consíguelo antes de la primera visita y léelo completo.',
        'Mientras no lo tengas, la frase honesta es: «en Italia es así; la de aquí se la confirmo». Presentar el esquema de México como si fuera el nuestro es salirse del registro, aunque el número sea el mismo.',
      ],
    },
    {
      titulo: 'Por qué importan los mililitros y la hora',
      parrafos: [
        'Cada 7 ml de la solución traen 400 mg [p3]. En la caja importada, un frasco es una dosis. En la nacional, el frasco trae 120 ml y una jeringa para medir [p2]. «Un frasco» puede ser una toma o el tratamiento de varios días. Una fórmula completa dice mililitros, veces al día y número de días. El registro pide guardarlo a no más de 30 °C, en su empaque original [p3].',
        'El horario es la parte más difícil para la familia. El consenso internacional propone dos horas antes o dos horas después de comer [p14]. Un niño con lonchera, onces y tetero tiene pocas ventanas libres. Ayuda proponerle al médico que pregunte por el día real de ese niño. La mitad de la mañana o la hora de dormir suelen funcionar, si no hay comida cerca.',
        '¿Y si se olvida una toma? El prospecto italiano pide no doblar la siguiente. Si se dio de más, pide hablar con el médico de inmediato [p24].',
        'Una advertencia: el consenso italiano que usas para la definición tiene una frase que dice «con el estómago lleno» [p13]. Más adelante, el mismo texto recomienda darlo lejos de las comidas, como las fichas [p13]. Si te muestran la primera frase, enseña también la segunda.',
      ],
    },
  ],
  // 6. A quién no, y las señales
  [
    {
      titulo: 'Embarazo y lactancia: manda Colombia',
      parrafos: [
        'El registro colombiano contraindica el pidotimod en el embarazo y en la lactancia, sin distinguir meses [p3,p4]. La ficha de Italia lo prohíbe solo en el primer trimestre [p9]. Si un médico te muestra la ficha italiana, no discutas quién tiene razón. En una visita en Colombia rige lo aprobado aquí.',
        '«Contraindicado» no quiere decir que se haya demostrado un daño. Quiere decir que no debe usarse, muchas veces porque faltan datos que den tranquilidad. Si una mujer ya lo tomó, no la asustes: que hable con su médico cuanto antes.',
      ],
    },
    {
      titulo: 'Con qué medicamentos puede chocar',
      parrafos: [
        'La advertencia del registro habla de medicamentos que bloquean o estimulan los linfocitos [p3]. Los linfocitos son glóbulos blancos que dirigen buena parte de las defensas. A una persona trasplantada se los frenan a propósito, para que su cuerpo acepte el órgano. Un producto que busca lo contrario puede estorbar. La ficha de México va más lejos y no permite usarlos juntos [p22].',
        'En la práctica, pregunta siempre qué más toma el paciente. Los corticoides por tiempo largo y los medicamentos para el trasplante o las enfermedades autoinmunes son los que más debe revisar el médico. Italia pide cautela, además, en el síndrome de hiper-IgE, un problema de las defensas con el que se nace [p9,p24].',
      ],
    },
    {
      titulo: 'Leer una mancha',
      parrafos: [
        'La púrpura alérgica aparece como puntos rojos o morados, sobre todo en las piernas [p27]. Es sangre que salió de los vasos pequeños. Por eso no se borra al presionar, mientras que una roncha común sí palidece. La ficha italiana la cuenta entre las reacciones raras [p9], y el consenso italiano recoge un caso sospechoso [p13].',
        'Un caso no prueba que el medicamento sea el culpable. Pero una mancha igual puede venir de una infección grave, como una meningitis [p27], y eso no se aclara por teléfono. De ahí la regla: primero urgencias, después las preguntas.',
        'Reportar tampoco exige estar seguro. Un evento adverso no necesita una relación causal probada para informarse [r1]. En 2017 el INVIMA notó que no había notificaciones de pidotimod en el programa nacional [p4]. Que nadie reporte no quiere decir que nada pase. Cada caso que entregas ayuda a llenar ese vacío.',
      ],
    },
  ],
  // 7. Muchos estudios, pocos buenos
  [
    {
      titulo: 'Qué dice de verdad el 1,59',
      parrafos: [
        'Un metaanálisis junta varios estudios y calcula un resultado común. El de Niu contó cuántos niños tuvieron pocas infecciones en cada grupo. Con pidotimod fueron 1,59 veces los del tratamiento habitual, con un intervalo de 1,45 a 1,74 [p15]. Todo el intervalo está por encima de 1, así que la diferencia no parece azar.',
        'Ahora el matiz. Ese número no dice cuántas infecciones se evitaron por niño. Tampoco dice qué parte de los niños mejora. Y solo leímos el resumen del estudio, de modo que no podemos darle al médico más detalle del que ahí aparece [p15].',
      ],
    },
    {
      titulo: 'Por qué la calidad cambia todo',
      parrafos: [
        'Imagina una mamá que sabe que su hijo recibe «algo para las defensas». Es fácil que cuente menos gripas, sin querer mentir. El doble ciego evita eso: ni la familia ni el médico saben qué toma el niño. Solo 8 de los 29 ensayos lo hicieron con placebo [p15].',
        'Hay otro detalle con nombre difícil: el ocultamiento de la asignación. Consiste en que nadie pueda adivinar a qué grupo va el siguiente niño. Si se adivina, los más sanos pueden terminar en el grupo preferido. Solo 1 ensayo explicó cómo lo evitó [p15].',
        'Cuando los estudios débiles son la mayoría, el resultado común hereda sus defectos. Juntar muchos no los arregla. Por eso los autores no calificaron la prueba como de alta calidad [p15].',
      ],
    },
    {
      titulo: 'Qué hizo el consenso italiano con eso',
      parrafos: [
        'Las sociedades italianas miraron la misma evidencia y separaron dos preguntas. ¿Usarlo de rutina? No. ¿Usarlo en niños escogidos? Puede ser, pesando costo y beneficio [p13]. «Recomendación débil» no es un insulto. Significa que otro grupo serio, con los mismos datos, podría decidir distinto.',
        'También cuenta quién pagó. Un laboratorio ayudó a financiar las reuniones y tres autores declararon vínculos con él [p13]. Eso no anula el documento, pero el médico tiene derecho a saberlo por ti. Otro consenso, de expertos de varios países, fue más prudente: pidió más estudios antes de incluirlo entre las medidas de prevención [p14].',
        'Quizá te muestren uno más nuevo. En 2025, un grupo italiano votó a favor del pidotimod, incluso en neumonía y en infección urinaria, que Colombia no aprueba [p28]. Es una votación de 39 especialistas, no un ensayo. Los propios autores reconocen que eran pocos y que los criterios fueron arbitrarios [p28].',
      ],
    },
  ],
  // 8. Donde no alcanzó
  [
    {
      titulo: 'No superar al placebo: qué quiere decir',
      parrafos: [
        'En los niños sanos que entraban al jardín, la razón de tasas fue de 0,78, con un intervalo de 0,53 a 1,15 [p17]. El punto central sugiere menos infecciones. Pero el intervalo cruza el 1: los datos también son compatibles con ninguna diferencia, o incluso con más infecciones.',
        'Con tan pocos niños, un efecto pequeño se pierde entre el ruido. Así que el estudio no demuestra que no sirva. Demuestra que nadie puede decir que sirve en niños sanos. Para tu visita el resultado es el mismo: ese uso no se propone.',
      ],
    },
    {
      titulo: 'El caso del asma y el de los días buenos',
      parrafos: [
        'En la India agregaron pidotimod al corticoide inhalado, que es el tratamiento que controla el asma. La fuerza para soplar mejoró 13,0 % con pidotimod y 17,7 % con placebo [p19]. Los dos grupos mejoraron, y los dos recibían corticoide. Agregar pidotimod no mostró una diferencia.',
        'El ensayo italiano en niños con infecciones que se repiten es más sutil. El número de infecciones no bajó de forma demostrada, pero hubo más días sin síntomas: 69 contra 44 [p13]. ¿Fracaso o éxito? Depende de qué se midió. Si solo cuentas los días buenos, escondes la mitad. Era un ensayo pequeño, de 55 niños en cuatro grupos. El mismo consenso cita otros dos que sí informaron menos infecciones, y califica ambos de baja calidad [p13]. Se cuenta todo.',
      ],
    },
    {
      titulo: 'La infección urinaria y los adultos',
      parrafos: [
        'La infección urinaria que se repite aparece en las fichas de Italia y de China [p9,p10]. No aparece en el registro ni en el acta de Colombia que leímos [p3,p4]. Tampoco tenemos en este curso un ensayo en esa enfermedad que puedas citar. Son dos razones distintas para callar: no está aprobado aquí y no tienes con qué sostenerlo.',
        'Con los adultos pasa algo parecido. Italia les da una pauta [p9], y el registro colombiano habla de «pacientes» sin aclarar la edad [p3]. Pero los estudios que conocemos son casi todos de niños. No traslades un resultado pediátrico a un adulto mayor.',
        'Si el médico pregunta por un uso no aprobado, tiene derecho a una respuesta científica. La da el área médica, por escrito. Responder esa inquietud no se considera publicidad [r2]. Que tú lo propongas, en cambio, sí sería salirte del registro [p5].',
      ],
    },
  ],
  // 9. ¿Vale lo que cuesta?
  [
    {
      titulo: 'Cómo se arma un modelo',
      parrafos: [
        'Un modelo económico es una hoja de cálculo muy cuidadosa. Nadie sigue pacientes. Los autores toman un riesgo de enfermarse, un efecto del medicamento y unos precios, y calculan qué pasaría. Sirve para decidir en qué gastar, siempre que los datos de entrada sean buenos.',
        'Este tomó los costos de 275 pacientes hospitalizados en Colombia por neumonía o bronquiolitis [p20]. El riesgo y la calidad de vida los tomó de publicaciones de otros países, y el efecto, de los 29 ensayos [p20]. Mira la cadena: si el efecto está inflado, el ahorro también.',
      ],
    },
    {
      titulo: 'Lo que el ahorro no cuenta',
      parrafos: [
        'El resultado fue de 797 dólares por paciente con pidotimod y 1.175 con placebo [p20]. Suena rotundo. Pero la diferencia no sale del precio del frasco: sale de los hospitales que el modelo supone evitados. Y esas hospitalizaciones son por enfermedades de vías inferiores, que en Colombia no están en la indicación [p4].',
        'Luego está la calidad de vida. El modelo la mide con un número en el que 1 es un año con salud plena. Dio 0,95 con pidotimod y 0,94 con placebo [p20]. Es una centésima. En el mejor de los casos, el niño vive casi igual, y así debes contarlo.',
        'Hay además un descuido que conviene conocer. El artículo llama «anual» a ese costo, pero su modelo solo mira 6 meses [p20]. Di «por paciente, en el modelo», y no «al año».',
        'Un punto a favor: los autores pagaron el estudio y declararon no tener conflictos de interés [p20].',
      ],
    },
    {
      titulo: 'El 40 % de Cochrane',
      parrafos: [
        'Cochrane es una red que revisa la evidencia con reglas estrictas. Su revisión encontró un 40 % menos de infecciones, pero juntó todos los inmunoestimulantes [p16]. Es como sacar el promedio de notas de un salón y atribuírselo a un estudiante.',
        'Además, avisó dos cosas: la calidad de los ensayos era mala y el efecto puede estar exagerado [p16]. Citar el 40 % sin esos avisos es usar el prestigio de Cochrane contra lo que Cochrane dijo.',
        'China también quiso mejores pruebas. En 2018 pidió a los fabricantes nuevos ensayos de eficacia, con 3 años de plazo [p11]. No encontramos esos resultados. Cuando aparezcan, este capítulo puede cambiar, y tu respuesta también.',
      ],
    },
  ],
  // 10. ¿Con registro o vital no disponible?
  [
    {
      titulo: 'Para qué existe la figura del vital no disponible',
      parrafos: [
        'Hay medicamentos que salvan la vida de pocas personas y que a nadie le resulta rentable vender. La ley colombiana creó una salida: el vital no disponible puede importarse sin registro sanitario [p6]. A cambio, exige requisitos. Debe ser indispensable, no conseguirse en el país o no alcanzar, y no tener sustitutos en el mercado [p6].',
        'El acceso va paciente por paciente, o por lotes autorizados. Para una sola persona se pide la fórmula y un resumen de la historia clínica, con la dosis y la duración [p6]. La lista la define la Comisión Revisora del INVIMA, y la actualiza [p6]. Ni el laboratorio ni el visitador deciden quién está ahí.',
      ],
    },
    {
      titulo: 'Por qué el pidotimod no encaja',
      parrafos: [
        'Un producto con registro vigente ya tiene permiso para venderse en Colombia. La base abierta muestra registros vigentes para la solución oral y para las tabletas [p2]. Y el listado de noviembre de 2026 no lo nombra, ni entre los incluidos ni entre los excluidos [p1]. Las dos comprobaciones apuntan a lo mismo.',
        'Si un documento viejo de tu empresa dice «vital no disponible», no lo repitas. Avisa a tu área regulatoria y pide que lo corrijan. Y haz tú la consulta: los listados cambian, y uno de los registros aparece con una fecha de vencimiento imposible en la base [p2]. Eso también se le pregunta al INVIMA.',
      ],
    },
    {
      titulo: 'Lo que cambia en tu día',
      parrafos: [
        'La diferencia no es de papel. Un vital no disponible no admite publicidad de ninguna clase [p7]. Uno con registro sí la admite, solo ante quien puede formularlo, con la bibliografía citada y por los medios que el titular le informó al INVIMA [p7]. Si te equivocas de casilla, puedes incumplir la norma sin darte cuenta.',
        'También cambia el reloj de los eventos no serios: 90 días calendario si hay registro y 15 si es un vital no disponible [p8]. Tú no manejas esos plazos. Para ti hay uno solo: contarlo hoy.',
      ],
    },
  ],
  // 11. Las preguntas del pediatra
  [
    {
      titulo: 'Tres clases de «no»',
      parrafos: [
        'El pediatra pregunta rápido y espera una respuesta corta. Ayuda saber qué clase de «no» tienes entre manos. El primero es «no está aprobado», como en vías inferiores [p4]. El segundo es «no se demostró», como en niños sanos [p17]. El tercero es «no lo sé», como los excipientes del producto que visitas si aún no leíste su inserto.',
        'Mezclarlos confunde. «No está aprobado» no significa que haga daño. «No se demostró» no significa que se probó lo contrario. Y «no lo sé» no es una derrota: es una tarea con fecha.',
      ],
    },
    {
      titulo: 'La pregunta que casi nadie hace',
      parrafos: [
        'Un buen pediatra puede notar algo incómodo. La indicación colombiana pide un componente inmunológico deficiente [p3]. La definición italiana de infecciones recurrentes deja por fuera a los niños con inmunodeficiencia conocida [p13]. Entonces, ¿los niños de los estudios son los mismos de la indicación?',
        'No necesariamente, y vale la pena reconocerlo. Entre unas defensas normales y una enfermedad inmune hay una zona gris, propia de los primeros años [p14]. La ficha de Italia pide una inmunodepresión celular documentada [p9]. La frase para la visita es simple: «doctora, cómo se demuestra ese componente lo define usted; el registro no trae un examen».',
      ],
    },
    {
      titulo: 'Prometer menos para que te crean más',
      parrafos: [
        'La cifra rusa enseña a no prometer. En seis meses se enfermó el 92,3 % de los niños con pidotimod y todos los del grupo control [p18]. Los autores lo presentan como favorable, porque vieron menos recurrencia en un periodo de 3 meses, y uno de ellos firma desde un laboratorio que lo produce [p9,p18]. El consenso italiano lo describe como un estudio sin ciego y de muy baja calidad, con un antibiótico en el grupo control [p13]. Una familia que oyó «no se vuelve a enfermar» se sentirá engañada con la primera gripa.',
        'Lo mismo pasa con las guías. No hallamos una de Colombia que lo recomiende, y tampoco una que lo rechace. Dilo así, completo. Y si preguntan dónde se vende, cuenta que en 2020 no estaba autorizado en la mayoría de Europa [p14].',
        'Queda la pregunta por los excipientes. El sorbitol importa en la intolerancia hereditaria a la fructosa, y los colorantes y los parabenos, en personas alérgicas [p9]. Son datos de la solución italiana. La fórmula de aquí puede ser distinta: mira el inserto.',
      ],
    },
  ],
  // 12. Tu plan de visita
  [
    {
      titulo: 'Por qué se empieza por el paciente',
      parrafos: [
        'La primera pregunta de tu visita decide si hay visita. Si el médico no ve niños con infecciones superiores que se repiten y defensas bajas, no tienes paciente [p3]. Agradece y vuelve otro día. Parece una oportunidad perdida, y es lo contrario: el médico aprende que no le haces perder el tiempo.',
        'Hay evidencia sobre qué visitas mejoran la práctica. Una revisión de 118 estudios de visita académica, hecha por profesionales que no venden, encontró una mejora mediana de 4 puntos porcentuales en los más sólidos [r6]. Es un cambio modesto y real. Con la información de la industria la historia es otra: se asocia probablemente con más fórmulas, y quizá menos adecuadas [r7]. Tú decides a cuál te quieres parecer.',
      ],
    },
    {
      titulo: 'El límite va antes de que lo pidan',
      parrafos: [
        'Decir «solo 8 de 29» sin que te lo pregunten da miedo la primera vez [p15]. Pruébalo. El médico que descubre solo un límite escondido deja de creerte todo lo demás. El que lo oye de ti sigue escuchando. Además, la norma pide información equilibrada y completa, con contraindicaciones y advertencias [r2].',
        'Por eso, en tu plan, el paso de los riesgos nunca es opcional. Si te cortan a la mitad, salta el mecanismo y di a quién no se le da.',
      ],
    },
    {
      titulo: 'Antes y después de los tres minutos',
      parrafos: [
        'La visita empieza la víspera. Revisa que el registro siga vigente [p2]. Ten a la mano el inserto colombiano. Confirma que cada pieza pasó por tu área regulatoria. Y prepara una frase por paso, no un discurso.',
        'Al salir, anota tres cosas: qué prometiste enviar, para cuándo y si te contaron algún evento. Lo prometido va por el canal aprobado, porque la mensajería está prohibida para la publicidad de medicamentos con fórmula [r3]. El evento se entrega ese día, aunque no esté claro si fue el medicamento [r1].',
        'Practica con alguien que te interrumpa, porque eso hará la vida real. Y si te piden un regalo para el consultorio, la respuesta es corta: la ley no lo permite [r4]. Un visitador que dice que no a tiempo también cuida al médico.',
      ],
    },
  ],
];
