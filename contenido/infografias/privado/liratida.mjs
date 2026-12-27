/**
 * Piezas de marca de LIRATIDA® para la visita médica.
 *
 * MATERIAL RESTRINGIDO. Esta carpeta está en `.gitignore`: no entra al
 * repositorio, que es público. Las piezas se rinden en `salida/infografias/`,
 * que tampoco se versiona, y se entregan por el canal del titular o por el
 * aula de la empresa.
 *
 * Imitan el material aprobado de Pharmarket AI S.A.S. recibido el
 * 27-dic-2026: ficha comercial PM-CO-000001, tríptico PM-CO-000002 y guía
 * rápida de medicina general PM-CO-000005. No se añade ningún dato que no
 * esté en ese material.
 *
 * Pendiente del titular: en todo el material el registro aparece como
 * «Reg. San. INVIMA [N.º]», y el código de cada pieza nueva está por
 * asignar. Mientras no se completen, el material no puede circular.
 */

const AVISO = 'LIRATIDA® (liraglutida) 6 mg/mL · Reg. San. INVIMA [N.º] · Material exclusivo para profesionales de la salud facultados para prescribir.';
const REFERENCIA = '1. Pharmarket AI S.A.S. LIRATIDA® (liraglutida) 6 mg/mL: información para prescribir. Medellín: Pharmarket; 2026.';
const EMPAQUE = 'salida/marca-liratida/empaque.webp';

/** Identidad del titular: se registra al cargar, sin pasar por el repositorio. */
const TEMA = {
    fondo: '#F6F5FB', textura: 'puntos', trama: 'rgba(51,40,119,0.08)',
    chip: '#332877', chipTexto: '#FFFFFF', familia: 'titular',
    titulo: '#332877', tinta: '#2F3446', tinta2: '#4A4F5C', linea: '#E2E0EE',
    cabeza: 'linear-gradient(120deg, #5A1F6E 0%, #332877 52%, #0371B0 100%)',
  };
const PRODUCTO = {
    molecula: 'LIRATIDA® (liraglutida) 6 mg/mL',
    titulo: 'LIRATIDA',
    titular: 'Pharmarket AI S.A.S.',
    linea: 'Línea metabólica',
    contacto: {
      rotulo: 'Atención al profesional y farmacovigilancia',
      telefono: '+57 315 310 6663',
      sitio: 'pharmarket.co',
      ciudad: 'Medellín, Colombia · Reg. San. INVIMA [N.º]',
    },
    acento: {
      nombre: 'LIRATIDA',
      origen: 'Tokens del sitio de marca de LIRATIDA y ficha comercial PM-CO-000001 de Pharmarket AI S.A.S., recibidas el 27-dic-2026.',
      fuerte: '#332877',
      medio: '#72277A',
      suave: '#22C3B8',
    },
    nota: 'Reg. San. INVIMA por definir en el material del titular: las piezas llevan el pie tal como lo trae la ficha.',
  };

export default {
  producto: 'liratida',
  marca: { tema: TEMA, producto: PRODUCTO },
  revision: 'pendiente',
  piezas: [
    {
      slug: 'haga-de-su-rutina',
      tema: 'liratida',
      publico: 'profesionales',
      canal: 'restringido',
      formatos: ['a4', 'web'],
      kicker: 'Ficha comercial',
      codigo: 'por asignar',
      imagen: EMPAQUE,
      titulo: 'Haga de su rutina',
      tituloLigero: 'su tratamiento.',
      bajada: 'Una aplicación al día, a la hora que su paciente elija, con o sin comidas.',
      chips: ['Liraglutida 6 mg/mL', '1 vez al día', 'Pluma precargada'],
      aviso: AVISO,
      bloques: [
        {
          tipo: 'tarjetas',
          etiqueta: 'Por qué LIRATIDA®',
          titulo: 'Cuatro razones.',
          titulo2: 'Cualquier rutina.',
          items: [
            { titulo: 'A la hora que elija', texto: 'Una vez al día, en el momento que mejor encaje en su día.' },
            { titulo: 'Con o sin comidas', texto: 'La aplicación no depende del horario de alimentación.' },
            { titulo: '1 pluma, 2 indicaciones', texto: 'Diabetes tipo 2 y manejo crónico del peso con el mismo dispositivo.' },
            { titulo: 'Más que glucemia', texto: 'En diabetes tipo 2 de alto riesgo, reduce el riesgo de muerte cardiovascular.', tono: 'bien' },
          ],
        },
        {
          tipo: 'tarjetas',
          etiqueta: '¿Para quién?',
          titulo: 'Dos perfiles.',
          titulo2: 'Una sola referencia.',
          items: [
            { titulo: 'El paciente sin horario fijo', texto: 'Adultos con diabetes tipo 2 que no llegan a su meta con dieta, ejercicio y otros antidiabéticos.' },
            { titulo: 'El paciente listo para cambiar', texto: 'Adultos con IMC de 30 o más, o de 27 con una comorbilidad, junto con dieta y actividad física.' },
          ],
        },
        {
          tipo: 'regla',
          titulo: 'Su próximo paciente empieza con 0,6 mg',
          texto: 'Inicio suave y pasos claros: al menos una semana por paso, según respuesta.',
        },
      ],
      fuentes: [REFERENCIA, 'Ficha comercial PM-CO-000001.'],
    },

    {
      slug: 'un-momento-al-dia',
      tema: 'liratida',
      publico: 'profesionales',
      canal: 'restringido',
      formatos: ['a4'],
      kicker: 'Así de fácil',
      codigo: 'por asignar',
      titulo: 'Un momento al día.',
      tituloLigero: 'Cuatro pasos.',
      bajada: 'Cualquier momento funciona. Idealmente, siempre el mismo.',
      chips: ['0,6 mg de inicio', '2 a 8 °C', '30 días en uso'],
      aviso: AVISO,
      bloques: [
        {
          tipo: 'momentos',
          items: ['Al despertar', 'Antes del trabajo', 'Al almuerzo', 'Al llegar a casa', 'Antes de dormir'],
          nota: 'Una vez al día · Con o sin comidas · El paciente elige la hora',
        },
        {
          tipo: 'pasos',
          items: [
            { titulo: 'Elija su momento', texto: 'A la hora que prefiera, con o sin comidas.' },
            { titulo: 'Verifique la dosis', texto: 'Lea las marcas antes de aplicar.' },
            { titulo: 'Aplique', texto: 'Bajo la piel: abdomen, muslo o brazo.' },
            { titulo: 'Rote el sitio', texto: 'Cambie de zona en cada aplicación.' },
          ],
        },
        {
          tipo: 'esquema',
          etiqueta: 'Dos esquemas, una pluma',
          titulo: 'Inicio suave.',
          titulo2: 'Pasos claros.',
          filas: [
            {
              etiqueta: 'Diabetes tipo 2',
              titulo: '3 pasos · tope 1,8 mg al día',
              texto: 'Al menos una semana por paso, según respuesta.',
              dosis: ['0,6 mg', '1,2 mg', '1,8 mg'],
            },
            {
              etiqueta: 'Manejo del peso',
              titulo: '5 semanas · 3,0 mg al día',
              texto: 'Más 0,6 mg cada semana hasta la dosis de mantenimiento. Suspenda si tras 12 semanas con 3,0 mg no bajó el 5 % del peso.',
              dosis: ['0,6', '1,2', '1,8', '2,4', '3,0 mg'],
              degradado: 'arcoiris',
            },
          ],
        },
        {
          tipo: 'datos',
          etiqueta: 'Rinde más de lo que parece',
          items: [
            { valor: '30', unidad: 'dosis', texto: 'De 0,6 mg por pluma. 15 dosis de 1,2 mg o 10 de 1,8 mg.' },
            { valor: '2 a 8', unidad: '°C', texto: 'Refrigerada y sin congelar antes del primer uso.' },
            { valor: '30', unidad: 'días', texto: 'De uso una vez abierta.' },
          ],
        },
      ],
      fuentes: [REFERENCIA, 'Ficha comercial PM-CO-000001 y guía rápida PM-CO-000005.'],
    },

    {
      slug: 'funcion-renal',
      tema: 'liratida',
      publico: 'profesionales',
      canal: 'restringido',
      formatos: ['a4'],
      kicker: 'Continuo de la función renal',
      codigo: 'por asignar',
      titulo: 'Pacientes con DM2',
      tituloLigero: 'y enfermedad renal crónica.',
      bajada: 'En diabetes tipo 2, sin ajuste de dosis de ERC 1 a ERC 4. En manejo del peso, solo con aclaramiento de 30 mL/min o más.',
      chips: ['Diabetes tipo 2: hasta 15 mL/min', 'Manejo del peso: hasta 30 mL/min'],
      aviso: AVISO,
      bloques: [
        {
          tipo: 'tabla',
          etiqueta: 'Umbrales de cada información para prescribir',
          titulo: 'Hasta dónde llega',
          titulo2: 'cada opción.',
          columnas: ['Medicamento', 'ERC 1 y 2', 'ERC 3a', 'ERC 3b', 'ERC 4', 'ERC 5'],
          filas: [
            ['TFGe', '60 o más', '59 a 45', '44 a 30', '29 a 15', 'Menos de 15'],
            ['LIRATIDA® · diabetes tipo 2', 'Sin ajuste', 'Sin ajuste', 'Sin ajuste', 'Sin ajuste', 'No recomendado'],
            ['LIRATIDA® · manejo del peso', 'Sin ajuste', 'Sin ajuste', 'Sin ajuste', 'No recomendado', 'No recomendado'],
            ['Metformina', 'Hasta 3.000 mg al día', 'Máx. 2.000 mg', 'Máx. 1.000 mg', 'Contraindicada', 'Contraindicada'],
            ['Sitagliptina', '100 mg al día', '100 mg al día', '50 mg', '25 mg', '25 mg, incluida diálisis'],
            ['Dapagliflozina', 'Se puede iniciar', 'Se puede iniciar', 'Se puede iniciar', 'Inicio hasta 25 mL/min', 'No iniciar'],
            ['Empagliflozina', 'Se puede iniciar', 'Se puede iniciar', 'Se puede iniciar', 'Inicio hasta 20 mL/min', 'No iniciar'],
          ],
        },
        {
          tipo: 'regla',
          titulo: 'Lo que se dice y lo que no',
          texto: 'El dato es el umbral de función renal de cada información para prescribir, no una comparación de eficacia entre productos.',
        },
      ],
      fuentes: [
        REFERENCIA,
        'Umbrales y dosis de los comparadores tomados de sus fichas técnicas, consultadas el 26-oct-2026, según la ficha comercial PM-CO-000001.',
      ],
    },

    {
      slug: 'alertas-y-frases',
      tema: 'liratida',
      publico: 'profesionales',
      canal: 'restringido',
      formatos: ['a4'],
      kicker: 'Guía rápida',
      codigo: 'por asignar',
      titulo: 'Cuatro alertas.',
      tituloLigero: 'Cinco frases.',
      bajada: 'Lo que el médico vigila y lo que le puede decir al paciente en la misma consulta.',
      chips: ['Seguridad', 'Consulta de 5 minutos'],
      aviso: AVISO,
      bloques: [
        {
          tipo: 'tarjetas',
          etiqueta: 'Qué vigilar',
          titulo: 'Cuatro alertas.',
          titulo2: 'Fáciles de reconocer.',
          items: [
            { titulo: 'Náuseas y diarrea', texto: 'Son las más comunes. Insista en tomar suficiente agua.', tono: 'alerta' },
            { titulo: 'Dolor abdominal intenso', texto: 'Sospeche pancreatitis: suspenda de inmediato.', tono: 'alerta' },
            { titulo: 'Hipoglucemia', texto: 'Con sulfonilurea, insulina o iSGLT2, considere bajar la dosis de estos.', tono: 'alerta' },
            { titulo: 'Vesícula', texto: 'Puede causar cálculos biliares, sobre todo al bajar mucho de peso.', tono: 'alerta' },
          ],
        },
        {
          tipo: 'alerta',
          etiqueta: 'Frases para su paciente',
          titulo: 'Cinco frases.',
          titulo2: 'Para la consulta.',
          items: [
            '«Aplíquela una vez al día, a la hora que mejor le quede.»',
            '«Puede hacerlo antes o después de comer.»',
            '«Cambie el sitio cada día: abdomen, muslo o brazo.»',
            '«Guárdela en la nevera. Abierta, úsela hasta 30 días.»',
            '«Tome suficiente agua, sobre todo las primeras semanas.»',
          ],
        },
        {
          tipo: 'prescribir',
          etiqueta: 'Información para prescribir',
          campos: [
            { campo: 'LIRATIDA®', texto: 'liraglutida 6 mg/mL, solución inyectable en pluma precargada de 18 mg en 3 mL.' },
            { campo: 'Indicaciones', texto: 'DM2 en adultos, en monoterapia o combinación, y para reducir el riesgo de muerte cardiovascular en DM2 con alto riesgo cardiovascular; manejo crónico del peso en adultos con IMC de 30 kg/m² o más, o de 27 kg/m² con al menos una comorbilidad, con dieta y actividad física.' },
            { campo: 'Posología', texto: 'DM2: 0,6 mg al día por una semana, luego 1,2 mg; hasta 1,8 mg. Peso: aumentar 0,6 mg por semana hasta 3,0 mg al día; suspender si a las 12 semanas no se perdió el 5 % del peso o más.' },
            { campo: 'Contraindicaciones', texto: 'hipersensibilidad; antecedente personal o familiar de carcinoma medular de tiroides o NEM 2; embarazo y lactancia.' },
            { campo: 'Advertencias', texto: 'no sustituye a la insulina; pancreatitis aguda; colelitiasis y colecistitis; enfermedad tiroidea; aumento de la frecuencia cardiaca; deshidratación; hipoglucemia con sulfonilurea, insulina o iSGLT2; aspiración pulmonar en anestesia; verificar la dosis según la indicación; registrar marca y lote.' },
            { campo: 'Reacciones adversas frecuentes', texto: 'náuseas, vómito, diarrea, estreñimiento, hipoglucemia, disminución del apetito, cefalea, mareo, dispepsia, reacciones en el sitio de inyección.' },
            { campo: 'Conservación', texto: '2 a 8 °C; 30 días tras el primer uso. Consulte la información completa en el inserto aprobado.' },
          ],
        },
      ],
      fuentes: [REFERENCIA, 'Guía rápida de medicina general PM-CO-000005.'],
    },
  ],
};
