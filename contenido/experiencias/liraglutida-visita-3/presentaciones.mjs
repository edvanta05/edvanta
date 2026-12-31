/**
 * Diapositivas de las clases de la unidad 3 del curso de liraglutida para
 * visitadores médicos. Cada dato sale del texto de su clase o de las fuentes
 * que esa clase cita; las fuentes son los números de las referencias de la
 * misma clase.
 */

const AVISO_DE_FICHA = 'Datos de las fichas técnicas europeas del producto de referencia. En Colombia manda la información aprobada en el registro sanitario de cada producto.';

export const CARDIOVASCULAR = [
  {
    tipo: 'clase',
    titulo: 'La evidencia cardiovascular de la liraglutida',
    descripcion: 'El estudio LEADER y lo que permite afirmar, en diez diapositivas.',
    diapositivas: [
      {
        titulo: 'Ocho estudios, un mismo desenlace',
        imagen: '/img/clases/mace-en-ocho-estudios-de-agonistas-de-glp-1.webp',
        puntos: [
          'Ocho estudios de agonistas del receptor de GLP-1 frente a placebo, con 60 080 adultos con diabetes tipo 2.',
          'Desenlace principal: muerte cardiovascular, infarto no fatal o ataque cerebrovascular no fatal.',
          'El de la liraglutida se llama LEADER.',
        ],
        fuentes: [1],
      },
      {
        titulo: 'Cómo se diseñó LEADER',
        dato: { valor: '9340', texto: 'adultos con diabetes tipo 2 asignados al azar a liraglutida o placebo' },
        puntos: [
          'Liraglutida de hasta 1,8 mg al día o placebo, sumados al cuidado estándar.',
          'Observación de 3,5 a 5 años; desenlace conocido en más del 99 % de cada grupo.',
          'Primero se probó la no inferioridad y después la superioridad.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Quiénes entraron',
        puntos: [
          'Edad media de 64 años, índice de masa corporal de 32,5 y 12,8 años de diabetes.',
          'El 72,4 % tenía enfermedad cardiovascular establecida.',
          '4329 personas de 65 años o más y 224 con insuficiencia renal grave.',
        ],
        fuentes: [1, 2],
      },
      {
        titulo: 'El resultado principal',
        dato: { valor: '0,87', texto: 'cociente de riesgo de eventos cardiovasculares mayores, de 0,78 a 0,97' },
        puntos: [
          '13,0 % de pacientes con eventos con liraglutida frente a 14,9 % con placebo.',
          '3,41 frente a 3,90 eventos por cada 100 pacientes al año.',
        ],
        fuentes: [2, 3],
      },
      {
        titulo: 'La mortalidad',
        tono: 'bien',
        puntos: [
          'Muerte cardiovascular: de 6,0 % a 4,7 %, con un cociente de 0,78.',
          'Muerte por cualquier causa: de 9,6 % a 8,2 %, con un cociente de 0,85.',
          'Los dos intervalos de confianza quedaron por debajo de 1.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Lo que no fue significativo por separado',
        tono: 'alerta',
        puntos: [
          'Infarto no fatal: 0,88, de 0,75 a 1,03.',
          'Ataque cerebrovascular no fatal: 0,89, de 0,72 a 1,11.',
          'Hospitalización por insuficiencia cardíaca: 0,87, de 0,73 a 1,05.',
        ],
        nota: 'El beneficio está en el desenlace combinado y en la mortalidad, no en cada componente por separado.',
        fuentes: [2],
      },
      {
        titulo: 'En números absolutos',
        dato: { valor: '1,9 puntos', texto: 'menos de eventos mayores: unas 53 personas tratadas para evitar uno en el seguimiento' },
        puntos: [
          'Muerte cardiovascular: 1,3 puntos menos, unas 13 por cada 1000 tratados.',
          'Muerte por cualquier causa: 1,4 puntos menos, unas 14 por cada 1000 tratados.',
        ],
        nota: 'Son cálculos con los porcentajes de la ficha. Dichos así, el médico los compara con su paciente.',
        fuentes: [2],
      },
      {
        titulo: 'Con y sin enfermedad cardiovascular previa',
        imagen: '/img/clases/mace-con-y-sin-enfermedad-cardiovascular-previa.webp',
        puntos: [
          'LEADER con enfermedad previa: 0,83, de 0,74 a 0,93.',
          'LEADER solo con factores de riesgo: 1,20, de 0,86 a 1,67, no significativo.',
          'La diferencia entre los dos grupos no fue significativa, pero el beneficio solo se demostró con enfermedad previa.',
        ],
        fuentes: [1],
      },
      {
        titulo: 'Lo que dicen los metaanálisis de la clase',
        puntos: [
          'Ocho estudios: 14 % menos eventos mayores, 12 % menos muerte por cualquier causa.',
          'Once estudios con 85 373 participantes: cociente de 0,87 en eventos mayores y de 0,84 en falla renal.',
          'Sin más eventos adversos serios, pero con un 51 % más de abandonos por efectos adversos.',
        ],
        nota: 'Son datos de toda la clase de agonistas, no de la liraglutida sola.',
        fuentes: [4, 5],
      },
      {
        titulo: 'Riñón, retina y frecuencia cardiaca',
        imagen: '/img/clases/albuminuria-con-liraglutida-en-leader.webp',
        puntos: [
          'Primer evento renal: 0,78. Albuminuria un 23 % menor a los dos años.',
          'Retinopatía: 1,15, sin diferencia demostrada.',
          'Frecuencia cardiaca: 2 a 3 latidos por minuto más, sin más eventos en LEADER.',
        ],
        fuentes: [2, 6],
      },
    ],
  },
  {
    tipo: 'criterios',
    despuesDe: 6,
    titulo: 'Qué decir del corazón y qué no',
    descripcion: AVISO_DE_FICHA,
    diapositivas: [
      {
        titulo: 'Sí se puede decir',
        tono: 'bien',
        puntos: [
          'En diabetes tipo 2 con alto riesgo cardiovascular, redujo un 13 % los eventos cardiovasculares mayores.',
          'Redujo la muerte cardiovascular y la muerte por cualquier causa.',
          'Siempre con la población, la dosis de hasta 1,8 mg y el seguimiento de 3,5 a 5 años.',
          'Indicación del INVIMA: reducir el riesgo de muerte cardiovascular en adultos con diabetes tipo 2 y alto riesgo, junto con otras medidas.',
        ],
        fuentes: [2, 7],
      },
      {
        titulo: 'No se puede decir',
        tono: 'alerta',
        puntos: [
          'Que reduce los infartos o los ataques cerebrovasculares no fatales: el INVIMA aclara que no se ha demostrado.',
          'Que el beneficio es igual en todo paciente con diabetes, tenga o no enfermedad cardiovascular.',
          'Que protege la retina.',
        ],
        fuentes: [1, 2, 7],
      },
      {
        titulo: 'El producto para el peso es otra historia',
        tono: 'alerta',
        dato: { valor: '6 frente a 10', texto: 'eventos mayores con liraglutida y placebo en todo el programa de manejo del peso' },
        puntos: [
          'LEADER usó hasta 1,8 mg en diabetes tipo 2: no se traslada a 3,0 mg.',
          'Con tan pocos eventos, el dato del programa de peso es exploratorio.',
        ],
        fuentes: [3],
      },
      {
        titulo: 'Una advertencia del corazón',
        puntos: [
          'No hay experiencia en insuficiencia cardíaca clase IV: ahí no se recomienda.',
          'La frecuencia cardiaca sube de 2 a 3 latidos por minuto en promedio.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'La frase completa',
        puntos: [
          'Población: adultos con diabetes tipo 2 y alto riesgo cardiovascular.',
          'Resultado: cociente de 0,87 en eventos mayores; 1,9 puntos menos en absoluto.',
          'Límite: el infarto y el ataque cerebrovascular no fatales, por separado, no fueron significativos.',
        ],
        nota: 'Una frase con población, número y límite es verificable. Es la que un médico respeta.',
        fuentes: [2],
      },
    ],
  },
];

export const PESO = [
  {
    tipo: 'procedimiento',
    despuesDe: 3,
    titulo: 'La evaluación de las 12 semanas, paso a paso',
    descripcion: AVISO_DE_FICHA,
    diapositivas: [
      {
        titulo: 'Paso 1. Ubicar el punto de partida',
        puntos: [
          'Cuatro semanas de escalada: 0,6, 1,2, 1,8 y 2,4 mg.',
          'Las 12 semanas se cuentan desde que el paciente adulto está en 3,0 mg.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Paso 2. Calcular la respuesta',
        puntos: [
          'Adultos: porcentaje de peso perdido frente al peso inicial.',
          'Menores de 18 años: la dosis de 3,0 mg no está aprobada en Colombia.',
        ],
        nota: 'Ejemplo: de 100 a 97 kilos es un 3 %.',
        fuentes: [2, 3],
      },
      {
        titulo: 'Paso 3. Comparar con el umbral',
        tono: 'alerta',
        puntos: [
          'Adultos: menos del 5 % del peso, la ficha indica suspender.',
          'El INVIMA fija la misma regla en Colombia.',
        ],
        fuentes: [2, 3],
      },
      {
        titulo: 'Paso 4. Explicar lo que predice',
        dato: { valor: '11,2 %', texto: 'pérdida media prevista al año en los respondedores tempranos' },
        puntos: [
          'De los respondedores, el 86,2 % llegaría al 5 % y el 51 % al 10 % al año.',
          'De quienes no llegan al 5 % a las 12 semanas, el 93,4 % no alcanza el 10 % al año.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Paso 5. Devolver la decisión',
        tono: 'bien',
        puntos: [
          'El visitador da la regla completa: cuándo se cuenta, qué umbral aplica y qué predice.',
          'Seguir o suspender lo decide el médico tratante.',
        ],
        fuentes: [2],
      },
    ],
  },
  {
    tipo: 'clase',
    titulo: 'La evidencia en el manejo del peso',
    descripcion: 'Los estudios de la liraglutida de 3,0 mg y lo que pasa al suspender, en diez diapositivas.',
    diapositivas: [
      {
        titulo: 'Cuatro ensayos en adultos',
        dato: { valor: '5358', texto: 'adultos en cuatro ensayos de fase 3, doble ciego y contra placebo' },
        puntos: [
          'Siempre con dieta baja en calorías y más actividad física.',
          'Obesidad y prediabetes, diabetes tipo 2, apnea del sueño y mantenimiento.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'El estudio principal',
        dato: { valor: '8,0 % y 2,6 %', texto: 'de peso perdido con liraglutida y con placebo a las 56 semanas' },
        puntos: [
          '3731 adultos con obesidad, o sobrepeso con dislipidemia o hipertensión.',
          'El 63,5 % perdió al menos el 5 %; el 32,8 % más del 10 %.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Las otras poblaciones',
        puntos: [
          'Diabetes tipo 2: 5,9 % frente a 2,0 %.',
          'Apnea del sueño: 5,7 % frente a 1,6 % en 32 semanas; 12,2 apneas por hora menos frente a 6,1.',
          'Mantenimiento: el 81,4 % conservó la pérdida previa, frente al 48,9 %.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Prediabetes a 160 semanas',
        tono: 'bien',
        dato: { valor: '3 % y 11 %', texto: 'con diabetes tipo 2 al final, con liraglutida y con placebo' },
        puntos: [
          'El tiempo hasta el diagnóstico fue 2,7 veces más largo.',
          'La pérdida de peso se sostuvo: 6,2 % frente a 1,8 %.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Adolescentes: uso no aprobado en Colombia',
        tono: 'alerta',
        puntos: [
          'El INVIMA limitó la dosis de 3,0 mg a mayores de 18 años. La ficha europea sí los incluye.',
          '251 adolescentes de 12 a 17 años, 56 semanas.',
          'El 43,25 % redujo su índice al menos un 5 %, frente al 18,73 %.',
          'Sin efectos sobre el crecimiento ni la pubertad; al suspender, el índice volvió a subir.',
        ],
        fuentes: [2, 3],
      },
      {
        titulo: 'Niños de 6 a 11 años: uso no aprobado en Colombia',
        tono: 'alerta',
        puntos: [
          'SCALE Kids: 82 niños, 56 semanas.',
          'Índice de masa corporal: menos 5,8 % con liraglutida y más 1,6 % con placebo.',
          'Efectos digestivos en el 80 % frente al 54 %; eventos serios en el 12 % frente al 8 %.',
        ],
        nota: 'Es evidencia para entender una pregunta, no un uso para ofrecer.',
        fuentes: [3, 4],
      },
      {
        titulo: 'Frente a la semaglutida',
        puntos: [
          'STEP 8, 68 semanas: semaglutida semanal 15,8 % y liraglutida diaria 6,4 %.',
          'El 10 % o más lo perdieron el 70,9 % frente al 25,6 %.',
          'Efectos digestivos parecidos; abandonaron el 13,5 % y el 27,6 %.',
        ],
        fuentes: [5],
      },
      {
        titulo: 'El lugar en la clase',
        imagen: '/img/clases/efectos-cardiometabolicos-de-terapias-basadas-en-glp-1.webp',
        puntos: [
          'Índice de masa corporal frente a placebo: liraglutida menos 2,00; semaglutida menos 4,20; tirzepatida menos 6,50.',
          'La OMS recomienda de forma condicional estas terapias a largo plazo en adultos, excepto en el embarazo.',
        ],
        fuentes: [1, 7],
      },
      {
        titulo: 'Al suspender, el peso vuelve',
        imagen: '/img/clases/recuperacion-de-peso-al-suspender-agonistas-de-glp-1.webp',
        tono: 'alerta',
        puntos: [
          'Unos 0,4 kilos al mes en promedio, más rápido que tras un programa conductual.',
          'El 60 % de lo perdido vuelve al año; se estabilizaría en el 75,3 %.',
          'La curva fue parecida con liraglutida, semaglutida y tirzepatida.',
        ],
        fuentes: [9, 10],
      },
      {
        titulo: 'La respuesta honesta',
        puntos: [
          'La liraglutida baja menos peso que la semaglutida y la tirzepatida.',
          'Su efecto depende de seguir el tratamiento, como en toda la clase.',
          'La regla de las 12 semanas evita seguir un tratamiento que no sirve.',
        ],
        nota: 'Reconocer el lugar real del medicamento es lo que hace creíble al visitador.',
        fuentes: [2, 5, 10],
      },
    ],
  },
];

export const SEGURIDAD = [
  {
    tipo: 'clase',
    titulo: 'Seguridad de la liraglutida',
    descripcion: 'Contraindicación, advertencias y la evidencia sobre los riesgos que más preguntan, en nueve diapositivas.',
    diapositivas: [
      {
        titulo: 'Una sola contraindicación',
        tono: 'alerta',
        puntos: [
          'Hipersensibilidad a la liraglutida o a cualquiera de sus excipientes.',
          'Lo demás son advertencias y poblaciones en las que no se recomienda.',
        ],
        fuentes: [2, 3],
      },
      {
        titulo: 'Quién no debe usarla',
        puntos: [
          'Embarazo y lactancia; suspender si la paciente quiere quedar embarazada o queda embarazada.',
          'Diabetes tipo 1 o cetoacidosis: no reemplaza a la insulina.',
          'No recomendada en insuficiencia cardíaca clase IV, enfermedad inflamatoria intestinal o gastroparesia diabética.',
        ],
        fuentes: [2, 3],
      },
      {
        titulo: 'Lo digestivo',
        imagen: '/img/clases/vaciamiento-gastrico-con-liraglutida.webp',
        puntos: [
          'Náusea en el 20,7 % con metformina y el 9,1 % con sulfonilurea; leve o moderada y pasajera.',
          'Reacciones digestivas en el 67,9 % de los estudios de peso.',
          'Riesgo a vigilar: deshidratación y falla renal aguda; tomar líquidos.',
        ],
        fuentes: [1, 2, 3],
      },
      {
        titulo: 'Páncreas',
        tono: 'alerta',
        puntos: [
          'Informar al paciente los síntomas de pancreatitis.',
          'Si se sospecha, suspender; si se confirma, no reiniciar.',
          'LEADER: 0,4 % con liraglutida y 0,5 % con placebo.',
        ],
        fuentes: [2],
      },
      {
        titulo: 'Vesícula',
        dato: { valor: '1,37', texto: 'riesgo relativo de enfermedad biliar con la clase en 76 ensayos' },
        puntos: [
          'LEADER: cálculos biliares 1,5 % frente a 1,1 %; colecistitis 1,1 % frente a 0,7 %.',
          'En ensayos para bajar de peso, el riesgo relativo fue de 2,29.',
        ],
        fuentes: [2, 6],
      },
      {
        titulo: 'Anestesia y sedación profunda',
        puntos: [
          'Se han reportado aspiraciones pulmonares: considerar el contenido gástrico residual.',
          'Contenido retenido en endoscopia: 13,6 % con estos medicamentos y 2,3 % sin ellos.',
          'Consenso del Reino Unido de 2025: no suspender de rutina, evaluar el riesgo y usar técnicas que reduzcan la aspiración.',
        ],
        fuentes: [1, 2, 7],
      },
      {
        titulo: 'Tiroides',
        imagen: '/img/clases/cancer-de-tiroides-con-agonistas-de-glp-1.webp',
        puntos: [
          'Tumores de células C en roedores; relevancia en humanos probablemente baja, sin poder descartarse.',
          'Cohorte nórdica: cociente de 0,93. Estudio francés: 1,58 tras uno a tres años.',
          'Precaución en enfermedad tiroidea previa.',
        ],
        fuentes: [2, 8, 9],
      },
      {
        titulo: 'Frecuencia cardiaca y ánimo',
        puntos: [
          'Frecuencia cardiaca: 2,5 latidos por minuto más en los estudios de peso; suspender si sube de forma sostenida y relevante.',
          'Suicidio: cociente de 1,25 sin significancia en una cohorte de Suecia y Dinamarca.',
          'El comité europeo de farmacovigilancia no halló relación causal en 2024.',
        ],
        fuentes: [3, 10, 11],
      },
      {
        titulo: 'Hipoglucemia, anticuerpos y trazabilidad',
        puntos: [
          'Hipoglucemia sobre todo con sulfonilurea o insulina; bajar esas dosis la reduce.',
          'Anticuerpos en el 8,6 % en diabetes y el 2,5 % en peso, sin menos eficacia.',
          'Registrar el nombre y el lote del producto aplicado.',
        ],
        fuentes: [2, 3],
      },
    ],
  },
  {
    tipo: 'procedimiento',
    despuesDe: 6,
    titulo: 'Qué hacer cuando te cuentan un evento adverso',
    descripcion: 'Pasos del visitador según la Resolución 2024015321 de 2024 del INVIMA. El procedimiento interno de cada empresa los concreta.',
    diapositivas: [
      {
        titulo: 'Paso 1. Escuchar sin diagnosticar',
        puntos: [
          'Un evento adverso no necesita relación causal demostrada para reportarse.',
          'No opines sobre la causa ni recomiendes suspender: eso es del médico.',
        ],
        fuentes: [12],
      },
      {
        titulo: 'Paso 2. Reconocer si es serio',
        tono: 'alerta',
        puntos: [
          'Muerte, riesgo vital, hospitalización o su prolongación.',
          'Discapacidad persistente, anomalía congénita o un evento médicamente significativo.',
        ],
        fuentes: [12],
      },
      {
        titulo: 'Paso 3. Recoger lo esencial',
        puntos: [
          'El producto y su número de lote.',
          'La fecha de aplicación, la fecha del evento y un relato de lo que pasó.',
          'Quién informa y cómo contactarlo para el seguimiento.',
        ],
        fuentes: [2, 12],
      },
      {
        titulo: 'Paso 4. Entregar el mismo día',
        dato: { valor: '15 días', texto: 'calendario tiene la empresa para reportar un evento serio desde el día siguiente a su conocimiento' },
        puntos: [
          'Eventos no serios: 90 días calendario.',
          'Seguimiento: 15 días para un caso serio y 30 para uno no serio.',
        ],
        fuentes: [12],
      },
      {
        titulo: 'Paso 5. Saber por dónde llega al INVIMA',
        puntos: [
          'El titular reporta por eReporting Industria, en español y con MedDRA y WHODrug.',
          'Los profesionales de la salud reportan por VigiFlow.',
          'Un reporte puede ayudar a construir una señal.',
        ],
        fuentes: [12, 13],
      },
    ],
  },
];
