/**
 * Lecturas de las 12 clases de cosméticos para visitadores médicos, en orden.
 * Explican lo que la clase corta dice: el porqué, el límite de cada cifra y su
 * relación con el paciente. Las claves [c1] salen de ../fuentes/cosmeticos.mjs
 * y [r1] de ../norma.mjs.
 *
 * - Los límites y advertencias que vienen de medicamentos o de otro país se
 *   dicen así; no reemplazan la etiqueta del producto.
 * - No se nombra marca, titular ni número de NSO.
 */
export default [
  // 1. Un aceite, dos historias
  [
    { titulo: 'Tres categorías en el mismo estante', parrafos: [
      'En una droguería conviven frascos muy parecidos que no son lo mismo. Hay cosméticos, medicamentos y fitoterapéuticos, que son productos de plantas con un uso en salud. La diferencia no está en el envase ni en si el ingrediente viene de una hoja. Está en para qué se ofrece el producto.',
      'La definición andina de cosmético combina dos preguntas: dónde se pone y con qué fin. Basta con fallar en una para salir de la categoría. Un jarabe que perfuma el aliento no es cosmético, porque se traga. Una crema que se unta para tratar una enfermedad tampoco, aunque se ponga por fuera [c1].',
      'El fitoterapéutico confunde más, porque «natural» suena inofensivo. En Colombia, la norma de publicidad de medicamentos también lo cubre a él, y no nombra a los cosméticos [c17]. Así que un aceite con plantas no se vuelve fitoterapéutico por su origen, ni gana permiso para hablar de salud.',
    ] },
    { titulo: 'Por qué una frase cambia el producto', parrafos: [
      'Parece raro que el mismo líquido cambie de categoría por una frase. Tiene lógica: quien promete tratar una enfermedad debe demostrarlo antes, con estudios y con un registro. El cosmético no pasa por ese examen. Si se le deja prometer lo mismo, el paciente cree que alguien ya comprobó algo que nadie comprobó.',
      'Por eso la norma colombiana cataloga como medicamento al cosmético con actividad terapéutica [c16]. Y por eso los ingredientes compartidos engañan. Que el mentol esté en un gel medicinal habla de ese gel, con su cantidad y sus estudios. No dice nada del aceite que tú presentas.',
    ] },
    { titulo: 'Lo que la médica tiene en la cabeza', parrafos: [
      'Cuando una dermatóloga pregunta para qué dolor sirve, no te está poniendo una trampa. Piensa en una paciente que podría cambiar su tratamiento por un frasco, o tardar meses en consultar. Tu respuesta corta la protege a ella y a esa paciente.',
      'También oirás historias de personas que se sintieron mejor después de un masaje. Puede ser verdad, y aun así no prueba que el aceite lo causó: el masaje, el descanso o el paso de los días también cuentan. Escuchar con respeto y no convertirlo en promesa es parte de tu oficio.',
    ] },
  ],

  // 2. La piel es una puerta
  [
    { titulo: 'Cómo está hecha la barrera', parrafos: [
      'Imagina una pared de ladrillo muy delgada. Los ladrillos son células aplanadas, y entre ellas hay grasa que las sella. Esa capa de afuera se llama estrato córneo, y es la principal barrera del cuerpo [c39]. Una sustancia que quiera entrar tiene que buscar camino por esa grasa.',
      'De ahí se entiende quién pasa mejor: lo pequeño y lo que se lleva bien con la grasa. El tamaño se mide en Dalton, y la regla de los 500 resume lo que se ha visto con muchas sustancias [c38]. Es una guía, no una ley. Que una molécula sea pequeña indica que puede pasar, no cuánto pasará.',
      'La pared tampoco es igual en todo el cuerpo. Cambia con la zona, con la edad y con el tipo de piel [c39]. Por eso la misma cantidad no se comporta igual en el antebrazo que en un párpado.',
    ] },
    { titulo: 'Por qué los estudios no coinciden', parrafos: [
      'Un estudio encontró niveles bajos en la sangre y otro habló de una cantidad considerable. No se contradicen: midieron cosas distintas. El primero usó parches, con dosis baja y por un tiempo largo [c32]. El segundo usó pomada al 12,5 %, repetida, en 12 voluntarios [c33]. Cambian el producto, la cantidad y las veces.',
      'El calor y el ejercicio abren los vasos de la piel, y la sangre se lleva más rápido lo que entró. Eso ayuda a explicar el aumento que se vio en 6 voluntarios sanos [c31]. Son pocas personas: la dirección del efecto importa más que el número exacto.',
    ] },
    { titulo: 'La paciente que tiene la médica al frente', parrafos: [
      'Una dermatóloga ve justo a quienes tienen esa pared rota. En un eccema, o en una piel raspada, la grasa que sella ya no está completa. En ese terreno, una cantidad pequeña deja de ser pequeña.',
      'Piensa también en la piel sensible: la persona siente ardor o picor, y a simple vista puede no haber nada [c46]. No está exagerando. Si te lo cuentan, la respuesta útil es lavar, no volver a ponerlo y consultar si continúa. Insistir para que se acostumbre es un mal consejo.',
    ] },
  ],

  // 3. Lee la fórmula
  [
    { titulo: 'Cada ingrediente está ahí por algo', parrafos: [
      'Una fórmula parece un trabalenguas hasta que te preguntas qué hace cada parte. Suele haber una base, que ocupa casi todo el frasco. En un aceite corporal es la grasa que lubrica y hace que la mano resbale. Luego vienen los que dan aroma o una sensación en la piel, y los que ayudan a que el producto no se dañe.',
      'Esa función no la inventa cada empresa. Los listados internacionales dicen qué ingredientes se pueden usar, para qué función y con qué restricciones [c1]. El mismo nombre puede tener un límite en un producto que se deja puesto y otro en uno que se enjuaga.',
    ] },
    { titulo: 'Lo que el orden dice y lo que esconde', parrafos: [
      'El orden sirve para comparar, no para calcular. Si un nombre va antes de otro, hay más de él, siempre que ninguno esté por debajo del 1 %. En ese tramo final el orden ya no informa: ahí puede ir primero el que menos tiene [c9]. Por eso «está de último» no es una respuesta.',
      'Tampoco sirve la nariz. Un aroma fuerte puede venir de muy poca cantidad. Y un ingrediente discreto en la lista puede ser el que le importa al médico. Un ejemplo es el salicilato de metilo, pariente cercano de la aspirina, porque los dos se convierten en ácido salicílico [c19].',
      'El dato exacto sí existe. La regla vigente desde 2025 pide a quien notifica declarar cuánto lleva de cada sustancia restringida y de los ingredientes que hacen el efecto cosmético [c3]. No le pides un favor a tu empresa cuando pides esos porcentajes. Le pides un dato que debe tener.',
    ] },
    { titulo: 'Para qué lo usa el médico', parrafos: [
      'Un alergólogo no lee la etiqueta por curiosidad. Busca el nombre al que su paciente ya reaccionó. Por eso ayuda que sea un nombre internacional: se escribe igual en un frasco de Pasto y en un informe de Alemania.',
      'Las fragancias son el punto ciego. Suelen aparecer bajo una sola palabra, aunque dentro haya una mezcla. Y son un motivo frecuente de alergia de contacto, solo por detrás del níquel [c41]. Si te preguntan qué hay en ese «parfum», anota la pregunta y llévala a tu empresa.',
    ] },
  ],

  // 4. Notificado no es registrado
  [
    { titulo: 'Avisar no es pedir permiso', parrafos: [
      'Hay dos maneras de controlar un producto. En una, la autoridad estudia las pruebas y después deja venderlo. En la otra, el responsable avisa, jura que cumple y la autoridad vigila cuando el producto ya está en la calle. La NSO pertenece a la segunda [c1].',
      'La razón es el riesgo esperado. Un labial no se examina como un antibiótico, porque no debería actuar dentro del cuerpo ni tratar nada. Ese trato más ágil tiene una condición: que el producto se quede en su terreno. Si se sale de la definición de cosmético, la notificación se puede suspender [c1].',
    ] },
    { titulo: 'Quién la tiene y qué lo obliga', parrafos: [
      'La NSO tiene un titular, que es quien notifica y responde. No es un sello que gana el frasco. Es una firma que alguien puso, con consecuencias si lo que declaró no era cierto.',
      'Por eso cambiar el producto importa. Si cambia su función o su naturaleza, aquella firma ya no describe lo que se vende, y hace falta otra notificación [c1]. También hay un límite para los ingredientes restringidos: pasar la concentración permitida es motivo de suspensión [c1].',
      'Para notificar se entregan los datos del producto y los estudios que apoyan sus beneficios. Esos estudios no pueden atribuirle un efecto terapéutico [c3]. Es decir, ni con un estudio en la mano se consigue un cosmético que «trata».',
    ] },
    { titulo: 'Cómo leer el dato cuando lo consultas', parrafos: [
      'La vigencia de siete años se cuenta desde que se asigna el código [c1]. Dos fechas se confunden con facilidad: el vencimiento de la NSO y el del frasco. La primera habla del permiso para venderlo; la segunda, del estado de lo que hay adentro.',
      'Para una farmacéutica, esa diferencia es dinero y es seguridad. Con la notificación vencida, lo que ya está fabricado tiene un plazo para salir [c11]. Con el frasco vencido no hay plazo que valga: no se vende. Si te pregunta por una fecha, aclara primero de cuál de las dos hablan.',
      'Un médico puede sacar la conclusión contraria y pensar que lo notificado no vale nada. Tampoco es así. Hay un responsable con nombre, reglas de fabricación y una autoridad que puede actuar. Lo que no hay es una prueba oficial de que funcione.',
    ] },
  ],

  // 5. Limpio por dentro
  [
    { titulo: 'Qué significa un límite', parrafos: [
      'Un cosmético se fabrica limpio, pero no se esteriliza como una inyección. La piel sana ya convive con millones de microbios y sabe manejarlos. Lo que se busca es que el producto no sume demasiados ni traiga a los peligrosos.',
      'Las unidades del límite se llaman UFC: unidades formadoras de colonias. El laboratorio pone una muestra en un medio de cultivo y cuenta cuántas manchas crecen. El tope es diez veces más bajo en productos para niños hasta 3 años, ojos y mucosas: 500 frente a 5.000 [c5]. Ahí la defensa es menor.',
      'La ausencia de ciertas bacterias se pide aparte. Una Pseudomonas en un frasco puede no notarse en una piel sana. Pero cosméticos contaminados para los ojos y lociones usadas en hospitales ya causaron infecciones serias [c55].',
    ] },
    { titulo: 'Las buenas prácticas, por dentro', parrafos: [
      'El análisis del final mira unas pocas muestras del lote. Si el problema quedó en un frasco que nadie abrió, el análisis no lo ve. Por eso las buenas prácticas cuidan todo el camino: el agua, los equipos, el personal, los papeles y la limpieza entre un lote y otro.',
      'El número de lote es el hilo de esa historia. Permite saber con qué materia prima se hizo, qué día y a dónde se despachó. Cuando llega una queja, la norma pide revisarla, investigarla y, si toca, seguir el lote afectado [c6]. Sin ese número, investigar es adivinar.',
      'Que el certificado sea voluntario no quiere decir que fabricar bien sea opcional. Para tener el permiso de fabricar hay que cumplir el reglamento [c6]. El certificado es un documento adicional que algunas empresas piden.',
    ] },
    { titulo: 'Lo que pasa cuando el frasco sale', parrafos: [
      'Un aceite casi no tiene agua, y sin agua los microbios crecen mal. La norma presume libres de contaminación a los productos que cumplen esas condiciones [c5]. Eso no los protege de un gotero apoyado en una herida ni de una tapa que quedó abierta en el baño.',
      'Por eso un cambio de olor o de color te interesa, aunque parezca un detalle. Puede ser aceite rancio, un frasco que se quedó al sol o algo peor. No te toca averiguarlo en el mostrador. Te toca recogerlo, con su lote y su historia.',
    ] },
  ],

  // 6. La etiqueta también habla
  [
    { titulo: 'La etiqueta es para quien no te tiene al lado', parrafos: [
      'Tú explicas el producto durante tres minutos. La etiqueta lo explica el resto del tiempo, a las once de la noche y en el baño de una casa. Por eso la norma no la trata como un adorno: pide ingredientes, precauciones y las advertencias del fabricante [c9].',
      'Esas advertencias suelen ir en letra pequeña, y son lo más útil que lleva el frasco. La guía del INVIMA pone como ejemplo mantenerlo fuera del alcance de los niños [c10]. En un aceite con alcanfor, esa línea vale más que todo el frente de la caja.',
    ] },
    { titulo: 'Por qué también se mira el dibujo', parrafos: [
      'Una persona con dolor entiende una rodilla roja antes de leer una palabra. Si el dibujo promete alivio, el texto de atrás ya no lo corrige. De ahí que la guía hable de percepción terapéutica, y no solo de frases [c10].',
      'El nombre funciona igual. «Musclerelax» no dice que cure nada, pero le cuenta al comprador dónde actúa. Y un cosmético no puede indicar acción sobre músculos, huesos ni articulaciones [c10]. El beneficio tiene que quedarse en la superficie: suavidad, aroma, aspecto.',
      'Hay una duda que este curso deja abierta. No encontramos un texto oficial que diga si «relajante», sola, se puede usar. La palabra puede hablar del rato agradable de un masaje o de un músculo tenso. Lo prudente es no resolverla en el mostrador, sino con el área regulatoria y la notificación en la mano.',
    ] },
    { titulo: 'Dos etiquetas distintas pueden estar bien', parrafos: [
      'Marta puede tener dos frascos del mismo aceite con etiquetas diferentes. Antes de sospechar, mira las fechas. Lo notificado antes, sin cambios ni renovación, sigue con la etiqueta de su norma hasta que venza la NSO [c7].',
      'Con el código pasa algo parecido. Su ausencia no prueba que el producto sea falso, porque el INVIMA permite que no aparezca [c10]. Lo que sí debe preocupar es que tampoco aparezca al buscarlo en la página del INVIMA. En ese caso no lo defiendas: llévalo a tu empresa ese mismo día.',
    ] },
  ],

  // 7. Cuando la piel protesta
  [
    { titulo: 'Daño directo o memoria', parrafos: [
      'La irritación es un daño directo. El producto lastima la piel, como un jabón fuerte en unas manos que se lavan todo el día. Puede pasarle a cualquiera si la cantidad, el tiempo o la piel no ayudan. Por eso suele aparecer pronto y quedarse donde se puso.',
      'La alergia es memoria. Las defensas conocieron una sustancia, la marcaron como enemiga y responden cada vez que vuelve. Eso explica dos cosas que confunden: que alguien reaccione a una crema que usó durante años, y que le baste una cantidad mínima.',
      'A simple vista, las dos se parecen: rojo, picor, ardor. Los médicos las separan con la historia y, si hace falta, con pruebas de parche. Reconocer la causa importa, porque evitarla es parte del tratamiento [c40].',
    ] },
    { titulo: 'Cómo leer los porcentajes', parrafos: [
      'El 20,1 % de la revisión no significa que una de cada cinco personas viva con la piel brotada. Significa que reaccionó a algo en una prueba [c41]. Muchas nunca tendrán un problema si no se cruzan con esa sustancia.',
      'El estudio de Bogotá cuenta otra historia: allí solo entraron personas que ya tenían sospecha [c44]. Su porcentaje no sirve para la población general, y menos para tu producto. Si alguien usa cualquiera de los dos números para asustar o para vender, está usando mal el dato.',
      'Con el sol hay que distinguir. Del salicilato de metilo no hay señales de que cause problemas con la luz [c19]. Aun así, un medicamento español que lo combina con otros ingredientes pide evitar el sol en la zona [c22]. La fórmula completa puede portarse distinto que un ingrediente solo.',
    ] },
    { titulo: 'Prevenir es más fácil que tratar', parrafos: [
      'La prevención cabe en pocas acciones: piel sana, poca cantidad, probar antes en una zona pequeña y no sumar varios productos perfumados. Quien da masajes necesita algo más, porque sus manos tocan el aceite todo el día. La dermatitis de las manos está descrita en ese oficio [c43].',
      'Y hay un orden que no se negocia: primero la gravedad, después el diagnóstico. Con salicilato de metilo se han descrito reacciones anafilácticas, que comprometen todo el cuerpo [c36]. Preguntar por la respiración antes que por el lote no es un formalismo.',
    ] },
  ],

  // 8. Tres ingredientes con respeto
  [
    { titulo: 'Por qué se sienten tanto', parrafos: [
      'Los tres avisan apenas tocan la piel: frío, calor u hormigueo. En los medicamentos, ese efecto tiene nombre: contrairritante. Irritan un poco la superficie, y esa sensación compite con la del dolor [c21]. En un cosmético, la misma sensación existe, pero no se puede ofrecer como alivio.',
      'Ahí hay un riesgo de fondo. Sentir algo se confunde con estar mejorando, y entonces la persona se pone más, más seguido y en más zonas. El exceso sobre la piel también intoxica: aparecen sed, mareo y zumbido en los oídos [c22].',
    ] },
    { titulo: 'Los niños no son adultos pequeños', parrafos: [
      'Una dosis se reparte en el peso. Los mismos mililitros que en un adulto se diluyen en setenta kilos, en un niño se quedan en doce o quince. Además, la esencia concentrada huele a dulce o a chicle, y el olor atrae a los niños [c30].',
      'El riesgo sobre la piel es distinto. En los más pequeños, el mentol puede disparar un reflejo que detiene la respiración o cierra la garganta [c26]. No depende de cuánto llegue a la sangre, sino de una vía respiratoria que reacciona de golpe. Por eso «solo un poquito en el pecho» no es una precaución.',
      'Las edades no coinciden entre países. En Estados Unidos, el rótulo de esos medicamentos avisa por debajo de los 2 años [c21]. En dos medicamentos de España, la prohibición cubre a los menores de 12 [c22,c23]. No es que una esté mal: son productos y autoridades distintas. Este curso toma la más prudente, y tu etiqueta puede pedir otra cosa.',
    ] },
    { titulo: 'La paciente anticoagulada', parrafos: [
      'La warfarina tiene un margen estrecho: poca no protege y mucha hace sangrar. El INR es el examen que mide ese punto. Cuando el salicilato entra por la piel, puede empujarlo hacia el sangrado [c22].',
      'La prueba viene de pocos pacientes. En once que usaron mucha pomada, el INR subió en todos [c34]. Hay también un caso con dosis más bajas [c35]. Esto no dice con qué frecuencia ocurre, pero sí que ocurre. Para una médica es suficiente: preguntar por cremas y aceites, y no solo por pastillas.',
    ] },
  ],

  // 9. Reportar también es cuidar
  [
    { titulo: 'Qué es la cosmetovigilancia', parrafos: [
      'Antes de venderse, un cosmético lo prueban pocas personas. Después lo usan miles, con pieles, edades y costumbres que nadie ensayó. La cosmetovigilancia es escuchar lo que pasa en ese momento. Junta avisos sueltos para ver si forman un patrón.',
      'Un solo aviso casi nunca demuestra nada. Tres avisos del mismo lote en dos ciudades ya son una pista. Por eso se reporta aunque no estés seguro: a ti te toca contar lo que supiste, y a otros les toca investigar si el producto tuvo que ver.',
    ] },
    { titulo: 'Quién hace qué en Colombia', parrafos: [
      'El titular recibe, investiga e informa a la autoridad los efectos comprobados [c1]. Las secretarías de salud vigilan en su territorio y pasan los casos al INVIMA y al titular [c12]. El profesional o el consumidor también pueden avisarle al INVIMA, por su formulario de PQRSD. La opción dice «reacciones adversas comprobadas», pero el INVIMA pide reportar cualquier efecto no esperado [c53]. Tú eres la primera persona que se entera, y por eso tu parte es la rapidez.',
      'La norma de cosméticos no dice en cuántos días [c1]. Ese silencio tiene un riesgo: que cada quien rellene el hueco con el plazo de los medicamentos, que es de otra norma. Entregarlo el mismo día resuelve la duda sin inventar una regla.',
    ] },
    { titulo: 'El reporte que sirve', parrafos: [
      'Un buen reporte cuenta una historia en orden. Qué producto y qué lote. En qué parte del cuerpo, cuánto y durante cuántos días. Qué apareció, cuánto tardó y qué pasó al dejar de usarlo. Si la persona usa warfarina u otros productos, eso también se escribe.',
      'La identidad se cuida. Basta con la edad, el sexo y un dato de contacto que la persona acepte dar. Las fotos de la piel ayudan, pero se piden con permiso y no circulan por grupos de WhatsApp.',
      'En una intoxicación, los papeles esperan. La línea de toxicología orienta a la familia y también al médico [c47]. Los síntomas tempranos por salicilatos parecen poca cosa: vómito, sueño, zumbido [c48]. Un niño quieto y con sueño después de un trago no «ya está mejor»: necesita urgencias.',
    ] },
  ],

  // 10. La frontera de las promesas
  [
    { titulo: 'Tres preguntas para cualquier frase', parrafos: [
      'No hace falta aprenderse una lista de palabras prohibidas. Sirve más hacerle tres preguntas a la frase. ¿De qué parte del cuerpo habla? ¿Menciona un malestar o una enfermedad? ¿Está en la notificación? Si habla de algo más hondo que la superficie, o de un malestar, ya cruzó la línea.',
      'Prueba con «piernas descansadas». Parece amable, pero describe cansancio, que es algo que se siente por dentro. «Piernas suaves» se queda en la piel. La diferencia es de una palabra, y es toda la diferencia.',
      'La tercera pregunta atrapa un error silencioso: la promesa cosmética correcta que nadie notificó. «Hidrata todo el día» puede ser un beneficio válido y, aun así, no se puede usar si no quedó en la NSO [c11].',
    ] },
    { titulo: 'Por qué el estrés y el sueño quedaron por fuera', parrafos: [
      'Un aroma agradable puede acompañar un rato tranquilo. Pero prometer menos estrés o mejor sueño es prometer un cambio en todo el cuerpo, y el INVIMA lo dejó claro en una alerta [c12]. En Estados Unidos la lógica es la misma: decir que un aroma ayuda a dormir convierte el producto en medicamento [c25].',
      'Hay una razón clínica detrás. Detrás del insomnio puede haber una depresión, un problema de tiroides o el efecto de un medicamento [c54]. Una promesa bonita retrasa esa consulta.',
    ] },
    { titulo: 'Reescribir sin perder la fuerza', parrafos: [
      'Muchos visitadores temen que sin la promesa no quede nada que decir. Queda bastante: la textura, el aroma, cómo se extiende, qué ingredientes lleva y a quién no se le pone. Un médico agradece más una advertencia honesta que un adjetivo.',
      'Que la publicidad no necesite permiso previo pone la revisión en tus manos y en las de tu empresa [c11]. La autoridad llega después, y puede parar la publicidad en cualquier canal, también en los catálogos de WhatsApp [c12]. Por eso un mensaje reenviado sin mirar compromete igual que un folleto impreso.',
      'Cuidado con las historias de clientes. Si tú compartes un testimonio que habla de dolor, la promesa pasa a ser tuya. Agradécelo en privado, no lo publiques y avisa.',
    ] },
  ],

  // 11. Las preguntas difíciles
  [
    { titulo: 'Lo que hay detrás del cannabis', parrafos: [
      'La palabra junta cosas distintas. La planta tiene flores, donde se concentra el THC, que es lo que altera la mente. El aceite de la semilla sale de otra parte y se usa por su grasa. En un cosmético, la norma acepta la semilla procesada y no acepta la flor [c11].',
      'El tope de THC protege, pero no es cero. Por eso no respondas de memoria si te preguntan por una prueba de drogas. Quien pregunta puede ser un conductor o un deportista que se juega el trabajo. Merece una respuesta por escrito, con el análisis del producto.',
    ] },
    { titulo: 'Un ensayo no es una indicación', parrafos: [
      'Un médico puede sacar el ensayo de la artrosis de rodilla y decir que ahí está la prueba. Mira sus detalles. Fueron 90 personas repartidas en tres grupos, durante dos meses [c49]. Es un solo estudio, hecho en un país, con un aceite que no es el tuyo.',
      'Una revisión oficial de Estados Unidos juntó lo disponible en 2025 y concluyó que la evidencia no alcanza [c50]. Insuficiente no significa que no sirva. Significa que todavía no se sabe. Y aunque mañana se supiera, un cosmético seguiría sin poder decirlo.',
      'Con el límite europeo del salicilato pasa algo parecido. Es una buena referencia para preguntar, porque una autoridad ya lo estudió [c18]. Pero cuando las listas no coinciden, la norma andina toma la menos restrictiva [c1]. No afirmes que tu producto incumple ni que cumple: averigua la cifra.',
    ] },
    { titulo: 'Cada persona pregunta por una razón distinta', parrafos: [
      'El médico pregunta por el riesgo de su paciente: edad, embarazo, warfarina, piel. La farmacéutica pregunta por el papel y por el lote. El consumidor pregunta si le va a servir y si le va a hacer daño, y casi siempre lo hace con pena.',
      'A cada uno le respondes lo mismo, con otras palabras. Si alguien te cuenta que el aceite reemplazó su tratamiento, no opines sobre las pastillas. Dile que lo hable con su médico esa semana.',
      'Decir «no lo sé» no te quita autoridad. La pierdes cuando vuelves sin la respuesta. Escribe la pregunta delante de la persona, di qué día regresas y cumple.',
    ] },
  ],

  // 12. Tu visita de tres minutos
  [
    { titulo: 'Un plan antes de tocar la puerta', parrafos: [
      'Una visita corta se gana antes de empezar. Escribe para quién es, qué pacientes ve y qué riesgo le importa más. A una pediatra le interesa la edad. A un internista, los anticoagulantes. A una dermatóloga, la piel dañada y las fragancias.',
      'Después elige un solo mensaje y una sola advertencia. Tres minutos no dan para más. Lo que no quepa va por escrito, y así la médica lo lee cuando pueda.',
      'Deja un minuto para escuchar. La mejor pregunta tuya es sencilla: «¿Ha visto algún problema con aceites de este tipo?». Si la respuesta es sí, la visita cambia: ya no presentas, recoges un reporte.',
    ] },
    { titulo: 'La revisión que nadie ve', parrafos: [
      'Antes de usar cualquier pieza, pásala por una revisión regulatoria. Son cuatro miradas. Que la NSO esté vigente y sea la de ese producto. Que cada beneficio esté en ella [c11]. Que ninguna imagen sugiera un efecto terapéutico [c10]. Y que las advertencias coincidan con las de la etiqueta.',
      'Guarda la versión aprobada, con su fecha y con quién la aprobó. Si cambias una frase o una foto, la revisión empieza de nuevo. Esto incluye el guion que llevas en el teléfono y el mensaje con el que pides la cita.',
      'Hay asuntos que no decides tú: los regalos, las muestras y las comidas. La ley que prohíbe las dádivas al personal de salud no nombra los cosméticos, y ese vacío no es un permiso [r4]. Se consulta antes, no después.',
    ] },
    { titulo: 'Qué se sabe de las visitas', parrafos: [
      'La evidencia pide humildad. La visita que ha mostrado mejorar la práctica es la académica, hecha sin intereses de venta, y su efecto es modesto [r6]. La información de la industria se asocia probablemente con más fórmulas, y quizá con fórmulas menos adecuadas [r7].',
      'No es un motivo para esconderse. Es un motivo para decir los límites sin que te los pregunten. Si al salir la médica recuerda a quién no se le pone el aceite, tu visita ya cuidó a alguien.',
    ] },
  ],
];
