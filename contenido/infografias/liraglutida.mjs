/**
 * Infografías de liraglutida. Cuatro piezas para pacientes y dos para la
 * carpeta de visita médica.
 *
 * Los datos vienen de las clases ya escritas y verificadas del curso de
 * liraglutida para visitadores médicos: `contenido/experiencias/
 * liraglutida-visita-2/` y `liraglutida-visita-3/`. Las fichas técnicas son
 * las europeas publicadas por la AEMPS; en Colombia manda la información del
 * registro sanitario de cada producto, y esa comprobación está pendiente
 * (`docs/cursos-de-producto/DISENO.md`).
 *
 * Reglas que cumplen estas piezas:
 *  - nombran la molécula, nunca una marca comercial;
 *  - no comparan productos ni prometen resultados;
 *  - las de pacientes no indican, no cambian dosis y remiten al equipo de salud;
 *  - las de profesionales llevan el aviso de distribución restringida.
 *
 * Estado: BORRADOR. Falta la revisión clínica de Karla antes de publicarlas.
 */

const FICHA_DIABETES = 'Ficha técnica de liraglutida 6 mg/mL para diabetes tipo 2. AEMPS, CIMA, consultada el 26-dic-2026.';
const FICHA_PESO = 'Ficha técnica de liraglutida 6 mg/mL para manejo del peso. AEMPS, CIMA, consultada el 26-dic-2026.';

export default {
  producto: 'liraglutida',
  revision: 'pendiente',
  piezas: [
    {
      slug: 'como-actua',
      tema: 'menta',
      resalta: 'en tu cuerpo',
      publico: 'pacientes',
      canal: 'abierto',
      formatos: ['web', 'cuadrado', 'vertical'],
      kicker: 'Entender tu tratamiento',
      titulo: 'Cómo actúa la liraglutida en tu cuerpo',
      bajada: 'Se parece a una hormona que tu intestino produce cuando comes. Por eso trabaja sobre el azúcar y sobre el apetito al mismo tiempo.',
      bloques: [
        {
          tipo: 'tarjetas',
          items: [
            { titulo: 'Insulina cuando hace falta', texto: 'Ayuda al páncreas a liberar insulina solo cuando el azúcar está alto.' },
            { titulo: 'Menos azúcar del hígado', texto: 'Frena la hormona que le ordena al hígado soltar más azúcar.' },
            { titulo: 'El estómago se vacía más lento', texto: 'La comida pasa más despacio y la sensación de llenura dura más.' },
            { titulo: 'Menos apetito', texto: 'Actúa en los centros del cerebro que regulan el hambre y la saciedad.' },
          ],
        },
        {
          tipo: 'datos',
          items: [
            { valor: '13', unidad: 'horas', texto: 'Dura en tu cuerpo cerca de medio día.' },
            { valor: '1', unidad: 'vez al día', texto: 'A cualquier hora, con o sin comida.' },
            { valor: '2 a 3', unidad: 'días', texto: 'Tarda en alcanzar su nivel estable.' },
          ],
        },
        {
          tipo: 'regla',
          titulo: 'No es insulina',
          texto: 'Tu dosis no se sube ni se baja según la glucometría del día. Solo tu médico la cambia.',
        },
      ],
      fuentes: [FICHA_DIABETES, 'Revisión de farmacocinética de los agonistas del receptor de GLP-1, 2024.'],
    },

    {
      slug: 'pluma-paso-a-paso',
      tema: 'crema',
      resalta: 'paso a paso',
      publico: 'pacientes',
      canal: 'abierto',
      formatos: ['web', 'cuadrado', 'vertical'],
      kicker: 'Usar bien la pluma',
      titulo: 'Tu pluma, paso a paso',
      bajada: 'Seis pasos para aplicar la dosis completa y cuidar tu piel. Si algo no coincide con lo que te explicaron, pregunta antes de inyectarte.',
      bloques: [
        {
          tipo: 'pasos',
          items: [
            { titulo: 'Revisa la pluma', texto: 'Confirma el nombre y la etiqueta de color. Usar el medicamento equivocado hace daño.' },
            { titulo: 'Aguja nueva', texto: 'Una aguja nueva en cada aplicación. Nunca compartas pluma ni agujas.' },
            { titulo: 'Prueba de flujo', texto: 'Con cada pluma nueva: gira al símbolo de flujo y presiona hasta que salga una gota.' },
            { titulo: 'Marca la dosis', texto: 'Lee la dosis en la ventana. Los clics y la escala del cartucho no sirven para contarla.' },
            { titulo: 'Inyecta y cuenta', texto: 'En abdomen, muslo o brazo. Mantén el botón y la aguja al menos seis segundos.' },
            { titulo: 'Guarda sin aguja', texto: 'Tapa la aguja, deséchala y guarda la pluma sin ella.' },
          ],
        },
        {
          tipo: 'regla',
          titulo: 'Cambia el sitio cada día',
          texto: 'Rotar el sitio de inyección evita bultos en la piel. Si aparece uno, cuéntale a tu equipo de salud y no te inyectes ahí.',
        },
      ],
      fuentes: [FICHA_DIABETES, 'Instrucciones de uso de la pluma precargada incluidas en la ficha técnica.'],
    },

    {
      slug: 'frio-y-viaje',
      tema: 'lavanda',
      resalta: 'conservación',
      publico: 'pacientes',
      canal: 'abierto',
      formatos: ['web', 'cuadrado', 'vertical'],
      kicker: 'Usar bien la pluma',
      titulo: 'Frío, viaje y conservación',
      bajada: 'La liraglutida es una proteína: el calor y el congelador la dañan sin que se note a simple vista.',
      bloques: [
        {
          tipo: 'tarjetas',
          items: [
            { titulo: 'Antes de abrirla', texto: 'En la nevera, entre 2 y 8 grados, lejos del congelador.', tono: 'bien' },
            { titulo: 'Ya en uso', texto: 'Hasta un mes por debajo de 30 grados o en la nevera, con el capuchón puesto.', tono: 'bien' },
            { titulo: 'Nunca', texto: 'No la congeles. Si se congeló, no la uses aunque se haya descongelado.', tono: 'alerta' },
            { titulo: 'Míra la solución', texto: 'Si no está transparente e incolora, no la uses.', tono: 'alerta' },
          ],
        },
        {
          tipo: 'datos',
          items: [
            { valor: '2 a 8', unidad: 'grados', texto: 'La nevera, antes del primer uso.' },
            { valor: '30', unidad: 'días', texto: 'Lo que dura una pluma ya empezada.' },
            { valor: '30', unidad: 'meses', texto: 'Vida útil de la pluma sin abrir.' },
          ],
        },
        {
          tipo: 'alerta',
          titulo: 'En la calle y de viaje',
          items: [
            'La guantera del carro y el sol directo pasan de 30 grados en pocas horas.',
            'Lleva la pluma contigo en una nevera portátil o en un termo, sin contacto con el hielo.',
            'Compra siempre con fórmula médica y en un sitio autorizado: hay plumas falsificadas en venta por internet.',
          ],
        },
      ],
      fuentes: [FICHA_DIABETES, FICHA_PESO, 'Alerta de la Agencia Europea de Medicamentos sobre medicamentos ilegales vendidos como agonistas del receptor de GLP-1, septiembre de 2025.'],
    },

    {
      slug: 'senales-de-alarma',
      tema: 'salmon',
      resalta: 'cuándo consultar',
      publico: 'pacientes',
      canal: 'abierto',
      formatos: ['web', 'cuadrado', 'vertical'],
      kicker: 'Vivir con el tratamiento',
      titulo: 'Qué puedes sentir y cuándo consultar',
      bajada: 'Las molestias digestivas son frecuentes en las primeras semanas y suelen bajar. Hay señales que no esperan.',
      bloques: [
        {
          tipo: 'tarjetas',
          items: [
            { titulo: 'Frecuente', texto: 'Náuseas, vómito, diarrea o estreñimiento, sobre todo al subir la dosis.', tono: 'normal' },
            { titulo: 'Cuida la hidratación', texto: 'Con vómito o diarrea, toma líquidos. La deshidratación puede afectar el riñón.', tono: 'alerta' },
          ],
        },
        {
          tipo: 'alerta',
          titulo: 'Consulta de urgencia si tienes',
          tono: 'peligro',
          items: [
            'Dolor fuerte y persistente en la boca del estómago, que puede llegar a la espalda, con o sin vómito.',
            'Dolor intenso en la parte alta derecha del abdomen, con fiebre o con la piel amarilla.',
            'Sudor frío, temblor, confusión o mareo si además usas insulina o pastillas para el azúcar.',
            'Hinchazón de cara, labios o lengua, ronchas o dificultad para respirar.',
          ],
        },
        {
          tipo: 'regla',
          titulo: 'Si olvidaste una dosis',
          texto: 'Si pasaron menos de 12 horas, aplícala apenas te acuerdes. Si faltan menos de 12 horas para la siguiente, salta la olvidada. Nunca apliques una dosis extra.',
        },
        {
          tipo: 'regla',
          titulo: 'Antes de una cirugía',
          texto: 'Avisa que usas liraglutida: el estómago puede conservar contenido durante la anestesia.',
        },
      ],
      fuentes: [FICHA_DIABETES, FICHA_PESO],
    },

    {
      slug: 'dos-esquemas-de-dosis',
      tema: 'crema',
      resalta: 'dos esquemas',
      publico: 'profesionales',
      canal: 'restringido',
      formatos: ['a4', 'web'],
      kicker: 'Visita médica · información científica',
      titulo: 'Una molécula, dos esquemas de dosis',
      bajada: 'La misma concentración de 6 mg/mL con dos fichas técnicas distintas. Confundirlas es el principal riesgo de error de medicación.',
      bloques: [
        {
          tipo: 'tabla',
          columnas: ['', 'Diabetes tipo 2', 'Manejo del peso'],
          filas: [
            ['Inicio', '0,6 mg al día', '0,6 mg al día'],
            ['Escalada', 'A 1,2 mg tras al menos una semana', 'De 0,6 en 0,6 mg, una semana por escalón'],
            ['Máximo de la ficha', '1,8 mg al día', '3,0 mg al día'],
            ['Dosis por pluma', '30 de 0,6 · 15 de 1,2 · 10 de 1,8', 'Marca de 0,6 a 3,0 mg'],
            ['Regla de suspensión', 'No aplica', 'A las 12 semanas en 3,0 mg sin bajar el 5 % del peso'],
          ],
        },
        {
          tipo: 'escalera',
          titulo: 'Escalada en manejo del peso',
          pasos: [
            { etiqueta: 'Semana 1', valor: '0,6 mg' },
            { etiqueta: 'Semana 2', valor: '1,2 mg' },
            { etiqueta: 'Semana 3', valor: '1,8 mg' },
            { etiqueta: 'Semana 4', valor: '2,4 mg' },
            { etiqueta: 'Semana 5', valor: '3,0 mg', nota: 'Mantenimiento' },
          ],
        },
        {
          tipo: 'alerta',
          titulo: 'Lo que no se puede omitir en la visita',
          items: [
            'Con sulfonilurea o insulina, considerar bajar la dosis de esos medicamentos por el riesgo de hipoglucemia.',
            'Si no se tolera un escalón durante dos semanas seguidas, considerar suspender.',
            'No se ajusta la liraglutida con el automonitoreo: ese ajuste es de la insulina o la sulfonilurea.',
            'Hablar siempre en miligramos y nombrar la indicación. Los clics de la pluma no miden la dosis.',
          ],
        },
      ],
      fuentes: [FICHA_DIABETES, FICHA_PESO, 'Las indicaciones y dosis válidas en Colombia son las del registro sanitario de cada producto; verificación pendiente en el CUM del INVIMA.'],
    },

    {
      slug: 'errores-de-medicacion',
      tema: 'lavanda',
      resalta: 'Errores de medicación',
      publico: 'profesionales',
      canal: 'restringido',
      formatos: ['a4', 'web'],
      kicker: 'Visita médica · información científica',
      titulo: 'Errores de medicación con agonistas del receptor de GLP-1',
      bajada: 'Lo que reportaron los centros toxicológicos de Estados Unidos entre 2017 y 2022, y qué hacer con ese dato en la visita.',
      bloques: [
        {
          tipo: 'datos',
          items: [
            { valor: '5713', unidad: 'casos', texto: 'Con un solo agonista del receptor de GLP-1.' },
            { valor: '79,9', unidad: '%', texto: 'Fueron errores terapéuticos, no sobredosis intencionales.' },
            { valor: '85,6', unidad: '%', texto: 'Proporción de errores en los casos de liraglutida.' },
          ],
        },
        {
          tipo: 'tabla',
          columnas: ['Error más reportado', 'Proporción'],
          filas: [
            ['Aplicar la dosis dos veces por descuido', '29,8 %'],
            ['Otra dosis incorrecta', '21,9 %'],
            ['Dosis demasiado seguidas', '17,7 %'],
          ],
        },
        {
          tipo: 'tarjetas',
          ancho: 'completo',
          items: [
            { titulo: 'Nombra la indicación', texto: 'Una dosis de 3 mg es correcta en manejo del peso y no lo es en el esquema de diabetes.', tono: 'alerta' },
            { titulo: 'Miligramos, no clics', texto: 'Las instrucciones de la pluma advierten que los clics no sirven para contar la dosis.', tono: 'alerta' },
            { titulo: 'Anota el lote', texto: 'Es un medicamento biológico: el reporte de seguridad necesita nombre y número de lote.', tono: 'normal' },
            { titulo: 'Reporta el mismo día', texto: 'El evento serio se comunica al INVIMA dentro de los 15 días calendario siguientes.', tono: 'normal' },
          ],
        },
      ],
      fuentes: [
        'Análisis de casos de agonistas del receptor de GLP-1 en centros toxicológicos de Estados Unidos, 2017 a 2022.',
        FICHA_PESO,
        'Colombia. Resolución 1403 de 2007, programa de farmacovigilancia y plazos de reporte.',
      ],
    },
  ],
};
