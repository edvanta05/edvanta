/** Señales de alarma con fuentes de /comunidades/migrana. Evidencia: seo/calidad/evidencia/comunidad-migrana.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'migrana',
  alarma: {
    urgencias: [
      'El dolor de cabeza empezó de golpe, como una explosión, o es el peor de tu vida. También si apareció justo después de hacer fuerza, ejercicio o tener relaciones sexuales [2], o si te golpeaste la cabeza hace poco [1].',
      'Pierdes fuerza en un lado del cuerpo o de la cara, te cuesta hablar o recordar, o dejas de ver, ves borroso o doble [1], o pierdes el equilibrio [2]. Con más razón si es la primera vez [8] o si empezó de golpe: el aura de la migraña suele aparecer poco a poco [9].',
      'Estás en embarazo o tuviste un bebé hace pocas semanas y te da un dolor de cabeza fuerte que no cede con un analgésico simple, ves borroso o con luces, te duele debajo de las costillas, vomitas, o se te hinchan de repente la cara, las manos o los pies. Más aún si te han encontrado la presión alta. Puede ser preeclampsia [6].',
      'El dolor es muy fuerte en un solo ojo y el ojo está rojo [2].',
      'El dolor de cabeza viene con fiebre y cuello rígido, con o sin vómito [1][2], con confusión o mucho sueño, o con una convulsión [1].',
      'Tomaste un triptán, como el sumatriptán, y sientes dolor o presión en el pecho, el cuello o la mandíbula, falta de aire, el corazón muy rápido, o se te duerme un brazo o una pierna [3].',
      'Tomas un triptán junto con un antidepresivo y aparecen agitación o confusión, fiebre, sudor, temblor y corazón muy rápido. Puede ser un síndrome serotoninérgico: sin tratamiento puede causar la muerte [5].',
      'Usas anticonceptivos con estrógeno y te da un dolor de cabeza fuerte y repentino, cambia tu vista, te cuesta hablar, se te duerme o debilita un brazo o una pierna, te falta el aire o te duele el pecho [4].',
    ],
    hoy: [
      'Estás en embarazo o acabas de tener un bebé y te da una crisis como las de siempre, sin ninguna señal de la lista de urgencias [1].',
      'La crisis lleva más de 72 horas, o tu aura de siempre (luces, zigzag, hormigueo) dura más de una hora y ya te había pasado [1]. Si es la primera vez que dura tanto [8], o pierdes fuerza o te cuesta hablar [1], ve a urgencias.',
      'Usas anticonceptivos con estrógeno y te duele o se te hincha una pierna. Puede ser un coágulo. Si además te falta el aire o te duele el pecho, ve a urgencias [7].',
      'Empezaste a tener dolores de cabeza después de los 50 años, o te duele la mandíbula al masticar [2]. También si el dolor es nuevo y has tenido cáncer o tienes las defensas bajas [2].',
      'Tienes migraña con aura y usas anticonceptivos con estrógeno. Pregunta hoy qué método te sirve: con esa combinación suelen desaconsejarse [4].',
      'Tomaste un triptán y, en las mismas 24 horas, otro triptán distinto o un medicamento con ergotamina: no deben juntarse [3].',
    ],
  },
  noEs: 'No es un consultorio: por chat nadie puede saber si un dolor de cabeza distinto es otra crisis o algo grave. Si dudas, busca atención primero y cuéntalo en el grupo después.',
  herramienta: {
    items: [
      'Es el peor dolor de cabeza de tu vida [2].',
      'Empezó de golpe, como una explosión [2].',
      'Viene con fiebre y cuello rígido, con o sin vómito [1][2], o con confusión, mucho sueño o una convulsión [1].',
      'Hay debilidad en un lado del cuerpo o de la cara, o dificultad para hablar [1]. Si tomas un triptán, también si se te duerme un brazo o una pierna [3].',
      'Dejas de ver, ves borroso o ves doble [1].',
      'Empezó después de un golpe en la cabeza [1].',
      'Estás en embarazo o tuviste un bebé hace pocas semanas, y el dolor es fuerte y no cede, o viene con visión borrosa, dolor debajo de las costillas o hinchazón repentina [6].',
    ],
    nota: 'Si marcaste alguno, llama a la línea 123 o ve a urgencias. No conduzcas tú [1] ni esperes a que pase con analgésicos. La única excepción es un aura que ya te diagnosticaron, igual a las de siempre: solo luces, zigzag u hormigueo, que aparecen poco a poco [9] y duran menos de una hora [1]. Si dura más y ya te había pasado, llama hoy [1]; si es la primera vez que dura tanto, ve a urgencias [8]. Aunque tengas aura, ve a urgencias si es la primera vez que te pasa algo así [8], empieza de golpe [9], pierdes fuerza, te cuesta hablar, ves doble o dejas de ver [1]. También si usas anticonceptivos con estrógeno y se te duerme un brazo o una pierna [4]. Esta excepción no vale si estás en embarazo o tuviste un bebé hace poco [6], ni si tomaste un triptán y se te duerme un brazo o una pierna [3].',
  },
  fuentes: [
    {
      texto: 'National Health Service (NHS). Migraine. Londres: NHS; revisado el 10 de marzo de 2026.',
      url: 'https://www.nhs.uk/conditions/migraine/',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Headaches - danger signs. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 27 de octubre de 2025.',
      url: 'https://medlineplus.gov/ency/patientinstructions/000424.htm',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Sumatriptan. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de junio de 2025.',
      url: 'https://medlineplus.gov/druginfo/meds/a601116.html',
    },
    {
      texto: 'MedlinePlus, Información de medicinas. Ethinyl Estradiol and Norethindrone (Oral Contraceptives). Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de mayo de 2025.',
      url: 'https://medlineplus.gov/druginfo/meds/a601050.html',
    },
    {
      texto: 'MedlinePlus, Enciclopedia Médica. Serotonin syndrome. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 13 de abril de 2026.',
      url: 'https://medlineplus.gov/ency/article/007272.htm',
    },
    {
      texto: 'National Health Service (NHS). Pre-eclampsia. Londres: NHS; revisado el 23 de marzo de 2026.',
      url: 'https://www.nhs.uk/conditions/pre-eclampsia/',
    },
    {
      texto: 'National Health Service (NHS). DVT (deep vein thrombosis). Londres: NHS; revisado el 30 de abril de 2026.',
      url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/',
    },
    {
      texto: 'National Institute for Health and Care Excellence (NICE). Headaches in over 12s: diagnosis and management. Clinical guideline CG150. Londres: NICE; 2012, actualizada el 3 de junio de 2025.',
      url: 'https://www.nice.org.uk/guidance/cg150/chapter/recommendations',
    },
    {
      texto: 'International Headache Society. ICHD-3, 6.1.2 Headache attributed to transient ischaemic attack (TIA). Clasificación Internacional de las Cefaleas, 3.ª edición; 2018.',
      url: 'https://ichd-3.org/6-headache-attributed-to-cranial-or-cervical-vascular-disorder/6-1-headache-attributed-to-ischaemic-stroke-or-transient-ischaemic-attack/6-1-2-headache-attributed-to-transient-ischaemic-attack-tia/',
    },
  ],
  cambios: [
    'Las señales de alarma estaban en el test «Cefaleas que requieren urgencia» y en «Lo que no es»: «No es un consultorio. La cefalea súbita e intensa, con fiebre, debilidad o pérdida de visión requiere urgencias». Siguen todas, ahora también en una lista con fuente [1][2].',
    'Se agregaron señales que faltaban: dolor tras esfuerzo, ojo rojo con dolor fuerte [2], confusión y convulsión [1].',
    'Se agregó la preeclampsia, en la lista y en el test: dolor de cabeza fuerte en el embarazo o en las semanas tras el parto [6]. La crisis habitual en esa etapa queda en «llama hoy» [1].',
    'Se agregaron las señales de los medicamentos: dolor en el pecho con triptanes [3], síndrome serotoninérgico al juntar triptán y antidepresivo [5], y coágulo o ataque cerebral con anticonceptivos con estrógeno [4].',
    'Se agregó, para llamar el mismo día: embarazo y posparto, crisis de más de 72 horas y aura de más de una hora [1], dolor nuevo después de los 50 años o con cáncer o defensas bajas [2], aura con anticonceptivos con estrógeno [4], pierna dolorida o hinchada con esos anticonceptivos [7] y triptán con ergotamina [3].',
    'Test, punto 2. Decía: «Empezó de forma súbita, como un golpe». Dice «como una explosión», que es la imagen de la fuente y no se confunde con un golpe en la cabeza [2].',
    'Test, punto 3. Decía: «Viene con fiebre y rigidez de cuello». Aclara que vale con o sin vómito, y agrega confusión, mucho sueño y convulsión [1][2].',
    'Test, punto 4. Decía: «Hay debilidad, adormecimiento o dificultad para hablar». Precisa que la debilidad es de un lado del cuerpo o de la cara [1]. El adormecimiento queda ligado a los triptanes [3], porque en estas fuentes el hormigueo también es parte del aura habitual [1].',
    'Test, puntos 1, 5 y 6. Decían: «Es el peor dolor de cabeza de tu vida», «Hay pérdida de visión o visión doble» y «Empezó después de un golpe en la cabeza». Dicen lo mismo, con fuente; al 5 se le agregó ver borroso [1][2].',
    'Nota del test. Decía: «Si marcaste alguno, busca urgencias. No esperes a que pase con analgésicos». Agrega la línea 123 y no conducir [1]. También aclara una sola excepción: el aura ya diagnosticada, igual a las de siempre, que aparece poco a poco y dura menos de una hora [1][9].',
  ],
};
