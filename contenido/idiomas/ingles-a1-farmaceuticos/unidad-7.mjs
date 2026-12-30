/**
 * Unidad 7: Take one tablet. Explicar una indicación YA escrita en la fórmula
 * o la etiqueta. Las etiquetas son de práctica: no llevan nombre de producto
 * ni sirven como indicación para nadie.
 */
import { cierre } from './comun.mjs';

export const UNIDAD = {
  numero: 7, titulo: 'Take one tablet',
  meta: 'Al terminar la unidad explicas en inglés sencillo una indicación ya escrita en la fórmula: cuánto, cuántas veces, cuándo y qué evitar, y compruebas que la persona entendió.',
};

export const CLASES = [
  {
    n: 1, titulo: 'Take one tablet', es: 'Di cuánto y cómo se usa',
    puedo: ['Leer en voz alta la cantidad que dice la fórmula.', 'Elegir el verbo según la forma: take, apply, use.'],
    recuerda: 'Sin mirar: atiende a una persona y haz las preguntas de seguridad. Después graba 30 segundos explicando una etiqueta de práctica, como te salga. En la clase 6 comparas.',
    escena: 'Laura le entrega a la señora Hall los medicamentos de su fórmula.',
    dialogo: [
      ['Laura', 'Here is your medicine, Ms. Hall.', 'Aquí está su medicamento, señora Hall.'],
      ['Ms. Hall', 'Thank you. How do I take it?', 'Gracias. ¿Cómo lo tomo?'],
      ['Laura', 'The prescription says: take one tablet with water.', 'La fórmula dice: tome una tableta con agua.'],
      ['Ms. Hall', 'Can I chew it?', '¿La puedo masticar?'],
      ['Laura', 'No. The label says: swallow it whole.', 'No. La etiqueta dice: tráguela entera.'],
      ['Ms. Hall', 'And the cream?', '¿Y la crema?'],
      ['Laura', 'Apply a thin layer to your arm.', 'Aplique una capa delgada en el brazo.'],
      ['Ms. Hall', 'OK, one tablet with water, and a thin layer of cream.', 'Bien, una tableta con agua y una capa delgada de crema.'],
    ],
    preguntas: [['¿Con qué se toma la tableta?', 'Con agua.'], ['¿Se puede masticar?', 'No, se traga entera.'], ['¿Dónde se aplica la crema?', 'En el brazo.']],
    frases: [
      ['How do I take it?', '¿Cómo lo tomo?', 'jau du ai TÉIK it'],
      ['Take one tablet with water.', 'Tome una tableta con agua.', 'téik uán TÁB-let uíd UÓ-ter'],
      ['Swallow it whole.', 'Tráguela entera.', 'SUÓ-lou it JÓUL'],
      ['Apply a thin layer.', 'Aplique una capa delgada.', 'a-PLÁI a zín LÉI-er'],
      ['The prescription says…', 'La fórmula dice…', 'de pris-CRÍP-shon SES'],
    ],
    cambia: ['two capsules: dos cápsulas', 'five milliliters: cinco mililitros', 'one drop in each eye: una gota en cada ojo', 'Don’t chew it: no la mastique', 'Shake the bottle: agite el frasco'],
    fijate: { regla: 'Los medicamentos se toman con take.', mal: 'Drink one tablet.', bien: 'Take one tablet.', porque: 'drink es beber: agua, jugo. Para tabletas, cápsulas y jarabes se dice take. Las cremas, apply; las gotas, use.' },
    sonido: {
      oido: 'Oyes una de las dos y dices cuál fue.',
      pares: [['tablet', 'table', 'tableta / mesa'], ['thin', 'thing', 'delgado / cosa'], ['take', 'talk', 'tomar / hablar']],
      voz: 'Di el número con fuerza y haz una pausa: take ONE… tablet. En whole la w no suena.',
    },
    guiada: [
      ['La fórmula dice «2 cápsulas con agua». Dilo.', 'Take two capsules with water.'], ['Corrige: Drink one tablet.', 'Take one tablet.'], ['Es una crema. ¿Qué verbo usas?', 'Apply'],
      ['Di que agite el frasco.', 'Shake the bottle.'], ['Di que no la mastique.', "Don't chew it."],
    ],
    conversa: [
      ['Hi. This is my medicine. How do I take it?', 'The prescription says: take …'], ['Can I chew it?', "No. …"], ['And this syrup?', 'Shake … Take … milliliters.'],
      ['OK. And the cream?', 'Apply …'], ['Thank you. That is very clear.', 'You are welcome.'],
    ],
    vueltas: ['Explicas dos etiquetas de práctica, con el texto a la vista.', 'Explicas otras tres (tableta, jarabe y crema), solo con la etiqueta en español.', 'La persona pregunta y tú respondes leyendo la etiqueta, en frases cortas.'],
    otra: {
      escena: 'Otra persona recibe unas gotas.',
      dialogo: [['Man', 'How do I use these drops?'], ['Clerk', 'The label says: one drop in each eye.'], ['Man', 'Do I shake the bottle?'], ['Clerk', 'Yes, the label says so. But wash your hands first.']],
      pregunta: ['¿Cuántas gotas y dónde?', 'Una gota en cada ojo.'],
    },
    tarea: 'Toma tres etiquetas reales y di en inglés solo lo que dicen, sin agregar nada. Grábalo.',
    repaso: [['¿Cómo lo tomo?', 'How do I take it?'], ['Tome una tableta con agua.', 'Take one tablet with water.'], ['Tráguela entera.', 'Swallow it whole.'], ['Aplique una capa delgada.', 'Apply a thin layer.'], ['De la unidad 6: ¿Qué le pasa?', "What's the matter?"]],
  },
  {
    n: 2, titulo: 'Twice a day', es: 'Di cuántas veces y por cuánto tiempo',
    puedo: ['Decir cada cuánto se toma.', 'Decir por cuántos días.'],
    recuerda: 'Sin mirar: di cómo se toma una tableta y cómo se aplica una crema. Después intenta decir «cada ocho horas».',
    escena: 'La señora Hall pregunta por los horarios que trae su fórmula.',
    dialogo: [
      ['Ms. Hall', 'How often do I take it?', '¿Cada cuánto lo tomo?'],
      ['Laura', 'Twice a day. One in the morning and one at night.', 'Dos veces al día. Una en la mañana y una en la noche.'],
      ['Ms. Hall', 'Every twelve hours?', '¿Cada doce horas?'],
      ['Laura', "Yes, that's right. For example, at eight in the morning and at eight at night.", 'Sí, así es. Por ejemplo, a las ocho de la mañana y a las ocho de la noche.'],
      ['Ms. Hall', 'And for how long?', '¿Y por cuánto tiempo?'],
      ['Laura', 'For seven days. The prescription says seven days.', 'Por siete días. La fórmula dice siete días.'],
      ['Ms. Hall', 'I feel better now. Can I stop?', 'Ya me siento mejor. ¿Puedo parar?'],
      ['Laura', "Please take it for all seven days. Talk to your doctor before you stop.", 'Por favor, tómelo los siete días. Hable con su médico antes de parar.'],
    ],
    preguntas: [['¿Cuántas veces al día lo toma?', 'Dos.'], ['¿Por cuánto tiempo?', 'Siete días.'], ['¿Qué debe hacer antes de parar?', 'Hablar con su médico.']],
    frases: [
      ['Take it twice a day.', 'Tómelo dos veces al día.', 'téik it TUÁIS a dei'],
      ['Every eight hours.', 'Cada ocho horas.', 'É-vri ÉIT ÁU-ers'],
      ['For seven days.', 'Por siete días.', 'for SÉ-ven déis'],
      ['For how long?', '¿Por cuánto tiempo?', 'for jau LÓNG'],
      ['Talk to your doctor first.', 'Hable primero con su médico.', 'tók tu ior DÁC-tor ferst'],
    ],
    cambia: ['once a day: una vez al día', 'three times a day: tres veces al día', 'every six hours: cada seis horas', 'for two weeks: por dos semanas', 'at bedtime: al acostarse'],
    fijate: { regla: 'Una vez, once; dos veces, twice o two times; desde tres, times.', mal: 'Twice in the day during seven days.', bien: 'Twice a day for seven days.', porque: 'La duración va con for: for seven days. Y ojo: once en inglés es «una vez», no el número once. Confundirlo cambia la dosis.' },
    sonido: {
      oido: 'Oyes una de las dos y dices cuál fue.',
      pares: [['once a day', 'twice a day', '1 vez / 2 veces'], ['every six hours', 'every eight hours', 'cada 6 / cada 8'], ['seven days', 'eleven days', '7 días / 11 días']],
      voz: 'once suena «uáns». En hours la h no suena: áuers. Separa las tres ideas: twice a day… for seven days.',
    },
    guiada: [
      ['La etiqueta dice «once a day». ¿Cuántas veces?', 'Una vez al día.'], ['Di: tres veces al día por cinco días', 'Three times a day for five days.'], ['Completa: ___ eight hours.', 'Every'],
      ['Corrige: Take it during ten days.', 'Take it for ten days.'], ['Cada 12 horas, empezando a las 7 a. m. ¿A qué horas?', 'At seven in the morning and at seven in the evening.'],
    ],
    conversa: [
      ['How often do I take this?', 'The prescription says …'], ['What time is good?', 'For example, at … and at …'], ['For how long?', 'For …'],
      ['Can I stop when I feel better?', "Please don't … Talk to …"], ['OK. Once a day is eleven times, right?', 'No! Once is one time. …'],
    ],
    vueltas: ['Explicas tres horarios, con las palabras a la vista.', 'Explicas otros tres, solo con relojes dibujados.', 'La persona repite mal un horario y tú lo aclaras con las horas.'],
    otra: {
      escena: 'En el hospital, antes de la salida.',
      dialogo: [['Nurse', 'Take this once a day, at bedtime.'], ['Patient', 'For how long?'], ['Nurse', 'For two weeks. Then see your doctor.'], ['Patient', 'OK, once a day, for two weeks.']],
      pregunta: ['¿Cuándo se toma?', 'Una vez al día, al acostarse.'],
    },
    tarea: 'Escribe cinco horarios en español como aparecen en las fórmulas y dilos en inglés con frecuencia, horas y días.',
    repaso: [['Tómelo dos veces al día.', 'Take it twice a day.'], ['Cada ocho horas.', 'Every eight hours.'], ['Por siete días.', 'For seven days.'], ['Una vez al día.', 'Once a day.'], ['De la clase 1: Tome una tableta con agua.', 'Take one tablet with water.']],
  },
  {
    n: 3, titulo: 'Before or after meals?', es: 'Di en qué momento se toma',
    puedo: ['Usar before, after y with.', 'Explicar qué hacer si se olvida una toma: leer el prospecto y preguntar.'],
    recuerda: 'Sin mirar: di «dos veces al día por siete días» con sus horas. Después intenta decir «después de comer».',
    escena: 'El señor Brooks tiene dos medicamentos y se confunde.',
    dialogo: [
      ['Mr. Brooks', 'Do I take this before or after meals?', '¿Tomo este antes o después de comer?'],
      ['Laura', 'After meals. The label says «after meals».', 'Después de comer. La etiqueta dice «después de las comidas».'],
      ['Mr. Brooks', 'And the other one?', '¿Y el otro?'],
      ['Laura', 'Before breakfast, on an empty stomach.', 'Antes del desayuno, con el estómago vacío.'],
      ['Mr. Brooks', 'How long before?', '¿Cuánto antes?'],
      ['Laura', 'Thirty minutes before. The label says so.', 'Treinta minutos antes. Lo dice la etiqueta.'],
      ['Mr. Brooks', 'What if I forget one?', '¿Y si olvido una?'],
      ['Laura', "Don't take two. Read the leaflet and call us.", 'No tome dos. Lea el prospecto y llámenos.'],
    ],
    preguntas: [['¿Cuándo se toma el primero?', 'Después de comer.'], ['¿Cuándo se toma el otro?', '30 minutos antes del desayuno.'], ['¿Qué no debe hacer si olvida una toma?', 'Tomar dos.']],
    frases: [
      ['Take it after meals.', 'Tómelo después de comer.', 'téik it ÁF-ter MÍILS'],
      ['Take it before breakfast.', 'Tómelo antes del desayuno.', 'téik it bi-FÓR BRÉK-fast'],
      ['On an empty stomach.', 'Con el estómago vacío.', 'on an ÉMP-ti STÓ-mak'],
      ['Thirty minutes before.', 'Treinta minutos antes.', 'ZÉR-ti MÍ-nits bi-FÓR'],
      ["Don't take two.", 'No tome dos.', 'dóunt téik TÚ'],
    ],
    cambia: ['with food: con alimentos', 'after dinner: después de la cena', 'two hours after: dos horas después', 'with a glass of water: con un vaso de agua', 'Read the leaflet: lea el prospecto'],
    fijate: { regla: 'before y after van sin to ni of.', mal: 'After of the lunch.', bien: 'After lunch.', porque: 'Las comidas del día van sin the: before breakfast, after lunch, at dinner.' },
    sonido: {
      oido: 'Oyes una de las dos y dices cuál fue.',
      pares: [['before', 'after', 'antes / después'], ['meals', 'mills', 'comidas / molinos'], ['food', 'foot', 'comida / pie']],
      voz: 'La fuerza: be-FORE, AF-ter. stomach empieza con s, sin e, y la ch suena k: STÓ-mak.',
    },
    guiada: [
      ['Di: antes del almuerzo', 'before lunch'], ['La etiqueta dice «with food». ¿Qué dices?', 'Take it with food.'], ['Corrige: After of dinner.', 'After dinner.'],
      ['Di: una hora antes del desayuno', 'one hour before breakfast'], ['Preguntan: What if I forget one?', "Don't take two. Read the leaflet and call us."],
    ],
    conversa: [
      ['When do I take this one?', 'The label says … Take it …'], ['Before or after breakfast?', '…'], ['How long before?', '… minutes before.'],
      ['Can I take it with coffee?', 'Take it with a glass of water. …'], ['And if I forget one?', "Don't … Read … and call us."],
    ],
    vueltas: ['Explicas los dos medicamentos del señor Brooks, con las etiquetas a la vista.', 'Explicas otros dos, solo con dibujos de comidas y relojes.', 'Haces el horario completo de un día para una persona con dos medicamentos, según su fórmula.'],
    otra: {
      escena: 'Una hija llama por su papá.',
      dialogo: [['Daughter', 'Does my father take it before dinner?'], ['Clerk', 'No, after dinner, with food.'], ['Daughter', 'He forgot the one this morning.'], ['Clerk', "Please don't give him two. Let me check the leaflet."]],
      pregunta: ['¿Cuándo lo toma el papá?', 'Después de la cena, con alimentos.'],
    },
    tarea: 'Dibuja un día con sol, comidas y luna, y ubica en él dos etiquetas de práctica. Explícalo en voz alta.',
    repaso: [['Tómelo después de comer.', 'Take it after meals.'], ['Tómelo antes del desayuno.', 'Take it before breakfast.'], ['Treinta minutos antes.', 'Thirty minutes before.'], ['No tome dos.', "Don't take two."], ['De la clase 2: Cada ocho horas.', 'Every eight hours.']],
  },
  {
    n: 4, titulo: "Don't drive", es: 'Explica las advertencias de la etiqueta',
    puedo: ['Decir en inglés las advertencias que trae la etiqueta.', 'Decir cuándo llamar al médico.'],
    recuerda: 'Sin mirar: di dos momentos para tomar un medicamento. Después intenta decir «puede dar sueño».',
    escena: 'Laura lee con la señora Hall las advertencias de la caja.',
    dialogo: [
      ['Laura', "Let's read the warnings together.", 'Leamos juntas las advertencias.'],
      ['Ms. Hall', 'It says «May cause drowsiness». What does that mean?', 'Dice «Puede causar somnolencia». ¿Qué significa?'],
      ['Laura', 'It can make you sleepy. So the label says: do not drive.', 'Le puede dar sueño. Por eso la etiqueta dice: no conduzca.'],
      ['Ms. Hall', 'Can I drink wine?', '¿Puedo tomar vino?'],
      ['Laura', 'No. It says «Do not drink alcohol».', 'No. Dice «No consuma alcohol».'],
      ['Ms. Hall', 'And if I have a rash?', '¿Y si me sale un brote?'],
      ['Laura', "Call your doctor. If you can't breathe well, call emergency services.", 'Llame a su médico. Si no puede respirar bien, llame a emergencias.'],
      ['Ms. Hall', 'I understand. Thank you.', 'Entiendo. Gracias.'],
    ],
    preguntas: [['¿Qué quiere decir «May cause drowsiness»?', 'Que puede dar sueño.'], ['¿Puede tomar vino?', 'No.'], ['¿Qué hace si no puede respirar bien?', 'Llamar a emergencias.']],
    frases: [
      ['It can make you sleepy.', 'Le puede dar sueño.', 'it can méik iu SLÍI-pi'],
      ["Don't drive.", 'No conduzca.', 'dóunt DRÁIV'],
      ["Don't drink alcohol.", 'No consuma alcohol.', 'dóunt drínk ÁL-co-jol'],
      ['What does that mean?', '¿Qué significa eso?', 'uát das dat MÍIN'],
      ['Call your doctor if you have a rash.', 'Llame a su médico si le sale un brote.', 'col ior DÁC-tor if iu jav a RASH'],
    ],
    cambia: ['dizzy: mareado', 'an upset stomach: malestar de estómago', 'Avoid the sun: evite el sol', 'Keep away from children: aleje de los niños', 'side effects: efectos secundarios'],
    fijate: { regla: 'may cause es «puede causar».', mal: '«May» = mayo', bien: '«May cause…» = puede causar', porque: 'En las etiquetas may no es el mes. Para hablar con la persona usa una frase simple: It can make you sleepy.' },
    sonido: {
      oido: 'Oyes una de las dos y dices cuál fue.',
      pares: [['drink', 'drive', 'beber / conducir'], ['rash', 'rush', 'brote / prisa'], ['sleepy', 'slip', 'con sueño / resbalar']],
      voz: 'sleepy empieza con s, sin e. Al decir don’t, mira a la persona y baja la velocidad.',
    },
    guiada: [
      ['La etiqueta: «May cause dizziness». Dilo simple.', 'It can make you dizzy.'], ['Di que evite el sol.', 'Avoid the sun.'], ['Pregunta qué significa eso.', 'What does that mean?'],
      ['La etiqueta: «Do not drink alcohol». Dilo.', "Don't drink alcohol."], ['Di cuándo llamar al médico.', 'Call your doctor if you have a rash.'],
    ],
    conversa: [
      ['The box says «May cause drowsiness». What does that mean?', 'It can …'], ['Oh. Can I drive to work?', 'No. The label says …'], ['Can I have a beer?', 'No. …'],
      ['And if I have a rash?', 'Call …'], ['Is there anything else?', 'Keep …'],
    ],
    vueltas: ['Explicas tres advertencias, con el texto a la vista.', 'Explicas otras tres, solo con los símbolos de la caja.', 'La persona pregunta cosas que no están en la etiqueta: dices que vas a revisar o que hable con su médico.'],
    otra: {
      escena: 'Un padre lee la caja del jarabe.',
      dialogo: [['Father', 'What does «Shake well» mean?'], ['Clerk', 'Move the bottle, like this.'], ['Father', 'Can it make her sleepy?'], ['Clerk', 'Yes, the label says so. Call the doctor if you are worried.']],
      pregunta: ['¿Qué efecto menciona la etiqueta?', 'Que puede dar sueño.'],
    },
    tarea: 'Busca tres advertencias en inglés en cajas o en internet, y escribe cómo las dirías con palabras sencillas.',
    repaso: [['Le puede dar sueño.', 'It can make you sleepy.'], ['No conduzca.', "Don't drive."], ['¿Qué significa eso?', 'What does that mean?'], ['Llame a su médico si le sale un brote.', 'Call your doctor if you have a rash.'], ['De la clase 3: Tómelo después de comer.', 'Take it after meals.']],
  },
  {
    n: 5, titulo: 'Tell me how you take it', es: 'Comprueba que la persona entendió',
    puedo: ['Pedir a la persona que lo explique con sus palabras.', 'Corregir con amabilidad y despedirte.'],
    recuerda: 'Sin mirar: explica dos advertencias. Después piensa: ¿cómo sabes si la persona de verdad entendió?',
    escena: 'Antes de irse, Laura comprueba qué entendió el señor Brooks.',
    dialogo: [
      ['Laura', 'I want to be sure I was clear. Can you tell me how you take it?', 'Quiero estar segura de que fui clara. ¿Me puede decir cómo lo toma?'],
      ['Mr. Brooks', 'Yes. One tablet, three times a day.', 'Sí. Una tableta, tres veces al día.'],
      ['Laura', 'Almost. The prescription says twice a day.', 'Casi. La fórmula dice dos veces al día.'],
      ['Mr. Brooks', 'Oh! Twice a day, after meals.', '¡Ah! Dos veces al día, después de comer.'],
      ['Laura', "That's right. And for how long?", 'Así es. ¿Y por cuánto tiempo?'],
      ['Mr. Brooks', 'For seven days.', 'Por siete días.'],
      ['Laura', 'Perfect. Do you have any questions?', 'Perfecto. ¿Tiene alguna pregunta?'],
      ['Mr. Brooks', 'No, thank you. You are very clear.', 'No, gracias. Usted es muy clara.'],
    ],
    preguntas: [['¿Qué dijo mal el señor Brooks?', 'Que eran tres veces al día.'], ['¿Cuántas veces son?', 'Dos.'], ['¿Por cuánto tiempo?', 'Siete días.']],
    frases: [
      ['Can you tell me how you take it?', '¿Me puede decir cómo lo toma?', 'can iu TEL mi jau iu TÉIK it'],
      ['I want to be sure I was clear.', 'Quiero estar seguro de que fui claro.', 'ai uánt tu bi SHÚR ai uás CLÍIR'],
      ["That's right.", 'Así es.', 'dats RÁIT'],
      ['Almost. The prescription says…', 'Casi. La fórmula dice…', 'ÓL-moust. de pris-CRÍP-shon ses'],
      ['Do you have any questions?', '¿Tiene alguna pregunta?', 'du iu jav é-ni KUÉS-chons'],
    ],
    cambia: ['Let’s see it again: veámoslo otra vez', 'I can write it for you: se lo puedo escribir', 'Here is our number: este es nuestro número', 'Call us any time: llámenos cuando quiera', 'Take care: cuídese'],
    fijate: { regla: 'No preguntes solo «Do you understand?».', mal: 'Do you understand? — Yes.', bien: 'Can you tell me how you take it?', porque: 'Casi todos dicen que sí, por pena. Cuando la persona lo explica, ves qué entendió y corriges a tiempo.' },
    sonido: {
      oido: 'Oyes una de las dos y dices cuál fue.',
      pares: [['right', 'light', 'correcto / luz'], ['clear', 'clean', 'claro / limpio'], ['tell', 'tall', 'decir / alto']],
      voz: 'Almost con voz amable, sin regaño. question suena «kués-chon».',
    },
    guiada: [
      ['Pide que te explique cómo lo toma.', 'Can you tell me how you take it?'], ['Dice «once a day» y es correcto.', "That's right."], ['Dice «for ten days» y son cinco.', 'Almost. The prescription says five days.'],
      ['Ofrece escribirlo.', 'I can write it for you.'], ['Despídete.', 'Take care. Have a good day.'],
    ],
    conversa: [
      ['OK, thank you. Goodbye!', 'One moment. I want to be sure … Can you tell me …?'], ['Yes. Two tablets, once a day.', 'Almost. The prescription says one tablet, twice a day.'], ['Oh! One tablet, twice a day.', "That's right. And for how long?"],
      ['For five days.', '… Do you have any questions?'], ['No. Thank you so much!', 'Take care.'],
    ],
    vueltas: ['Compruebas con el señor Brooks, con la fórmula a la vista.', 'Compruebas con otra persona que se equivoca en dos datos.', 'Haces la entrega completa: explicas, compruebas, corriges y te despides.'],
    otra: {
      escena: 'Una enfermera comprueba con un paciente.',
      dialogo: [['Nurse', 'Can you tell me how you use the cream?'], ['Patient', 'A thin layer, at night.'], ['Nurse', "That's right. And how many days?"], ['Patient', "Sorry, I don't remember."], ['Nurse', 'Ten days. I can write it for you.']],
      pregunta: ['¿Qué no recuerda el paciente?', 'Por cuántos días.'],
    },
    tarea: 'Practica con un familiar: explícale una etiqueta de práctica en inglés o en español y pídele que te la explique. Anota qué entendió distinto.',
    repaso: [['¿Me puede decir cómo lo toma?', 'Can you tell me how you take it?'], ['Así es.', "That's right."], ['Casi. La fórmula dice…', 'Almost. The prescription says…'], ['¿Tiene alguna pregunta?', 'Do you have any questions?'], ['De la clase 4: Le puede dar sueño.', 'It can make you sleepy.']],
  },
];

export const CIERRE = cierre({
  titulo: 'Clear and safe',
  mision: 'Entregas dos medicamentos de una fórmula de práctica. Explicas cuánto, cada cuánto, cuándo y por cuántos días, lees una advertencia y pides a la persona que te lo explique. Se equivoca en un dato y lo corriges. No agregas nada que no esté escrito.',
  completa: 'Dices cantidad, frecuencia, momento y duración, explicas una advertencia y compruebas lo que entendió.',
  formas: 'take con los medicamentos, once y twice, for con los días, before y after sin of, y don’t.',
  escucha: {
    dialogo: [
      ['Clerk', 'This is your medicine. Take one capsule every eight hours.'], ['Woman', 'Before or after meals?'], ['Clerk', 'After meals, with a glass of water.'], ['Woman', 'For how long?'],
      ['Clerk', 'For five days. It can make you dizzy, so the label says: do not drive.'], ['Woman', 'One capsule every eight hours, after meals, for five days.'], ['Clerk', "That's right."],
    ],
    preguntas: [['¿Cuánto toma cada vez?', 'Una cápsula.'], ['¿Cada cuánto?', 'Cada ocho horas.'], ['¿Antes o después de comer?', 'Después.'], ['¿Por cuántos días?', 'Cinco.'], ['¿Qué no debe hacer?', 'Conducir.']],
  },
});
