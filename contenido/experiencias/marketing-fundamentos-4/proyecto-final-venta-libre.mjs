/**
 * Unidad 4, clase 3. Proyecto final: plan de marketing para un producto de
 * venta libre.
 *
 * Fuentes leídas en esta tarea: Tan y otros, 2017, compradores con síntomas
 * nasales en farmacias de Sídney, con su figura 3; Lourenço y otros, 2020,
 * guía ARIA para la rinitis alérgica en la farmacia, con su figura 1; Smith
 * y otros, 2020, ensayo piloto Help for Hay Fever en farmacias de Escocia;
 * Michie y otros, 2011; Glasgow y otros, 2019; Kite y otros, 2024;
 * Resolución 886 de 2004, artículo 1; Resolución 1896 de 2023, artículos 14
 * y 15; Decreto 334 de 2022, artículo 12.
 *
 * Tovar, su laboratorio de Palmira y el antihistamínico son ficticios.
 */
import { LOURENCO, RES886, TAN, RES1896, MICHIE, SMITHHF, KITE, GLASGOW, DEC334 } from './fuentes.mjs';

export default {
  titulo: 'Proyecto final: plan de marketing para un producto de venta libre',
  estiloCitas: 'vancouver',
  duracion: 30,
  bienvenida: {
    texto: 'Te damos la bienvenida al proyecto final del Curso de Fundamentos del Marketing Farmacéutico. Vas a presentar un plan completo para un producto de venta libre: diagnóstico, objetivo, estrategia, táctica, presupuesto, indicadores y revisión regulatoria. En esta clase lo construimos paso a paso con un ejemplo, para que luego hagas el tuyo.',
  },
  objetivo: 'Al terminar vas a poder presentar un plan completo para un producto de venta libre, con su revisión regulatoria.',
  gancho: {
    titulo: 'El encargo',
    texto: 'Tovar es gerente de producto en un laboratorio de Palmira. Le encargan el plan del año para un antihistamínico oral de venta libre. La primera idea del equipo es clara: más pauta y más descuentos para vender más cajas. Tovar sospecha que el plan puede hacer más, por las ventas y por la salud de quien lo compra.',
  },
  ilustraciones: [
    {
      tipo: 'revista', despuesDe: 0, src: '/img/clases/reconocer-la-rinitis-alergica-en-la-farmacia.webp', ancho: 746, alto: 538,
      credito: { fuente: 'Lourenço O, Bosnic-Anticevich S, Costa E, et al. Pharmacy (Basel). 2020;8(2):85, figura 1', url: 'https://doi.org/10.3390/pharmacy8020085', licencia: 'CC BY 4.0' },
      alt: 'Diagrama en inglés de tres columnas para distinguir en la farmacia la rinitis alérgica, el resfriado común y los síntomas que deben remitirse al médico.',
      pie: 'A la izquierda, síntomas que sugieren rinitis alérgica, allergic rhinitis; en el centro, resfriado común, common cold; a la derecha, síntomas que no suelen deberse a ninguno de los dos. Esa columna termina en remitir al médico, refer the patient to a physician [1].',
    },
    {
      tipo: 'revista', despuesDe: 2, src: '/img/clases/productos-comprados-para-sintomas-nasales-en-farmacia.webp', ancho: 567, alto: 246,
      credito: { fuente: 'Tan R, Cvetkovski B, Kritikos V, et al. Asthma Res Pract. 2017;3:8, figura 3', url: 'https://doi.org/10.1186/s40733-017-0036-z', licencia: 'CC BY 4.0' },
      alt: 'Barras horizontales en inglés con la forma en que los compradores obtuvieron cada tipo de producto para síntomas nasales en farmacias de Sídney.',
      pie: 'Cada barra es un tipo de producto; el verde oscuro es la proporción elegida por el propio comprador, self-selected. El 71 % de los antihistamínicos orales, oral antihistamines, se eligió sin consultar [3].',
    },
  ],
  activacion: [
    { pregunta: 'Si la mayoría de quienes compran un antihistamínico lo eligen solos, ¿qué oportunidad tiene un plan de marketing además de vender más?', respuesta: 'Ayudar a que elijan bien: que el comprador reciba la pregunta correcta y que quien debe consultar sea remitido.' },
  ],
  objetivos: [
    'Verificar la condición de venta libre del producto y hacer un diagnóstico con datos.',
    'Formular objetivo, estrategia y táctica coherentes con el diagnóstico.',
    'Definir indicadores de resultado con una comparación.',
    'Revisar el plan y sus piezas contra la norma de publicidad de venta libre.',
  ],
  conceptos: [
    { icono: 'BadgeCheck', termino: 'Venta libre', definicion: 'Condición de un medicamento que el consumidor puede adquirir sin la mediación del prescriptor, para síntomas leves que reconoce bien [2].' },
    { icono: 'Search', termino: 'Autoselección', definicion: 'Compra en la que el cliente elige el producto sin pedir consejo; fue la forma más común en farmacias de Sídney [3].' },
    { icono: 'Route', termino: 'Criterios de remisión', definicion: 'Señales que indican que el comprador debe consultar al médico en lugar de automedicarse [1].' },
    { icono: 'FileCheck', termino: 'Notificación previa', definicion: 'Aviso al Invima de las piezas y los medios antes de publicar un anuncio de venta libre [4].' },
  ],
  mapa: {
    centro: 'Plan de un producto de venta libre',
    ramas: [
      { titulo: 'Producto', icono: 'Pill', nodos: ['Registro sanitario', 'Criterios de venta libre', 'Indicaciones aprobadas'] },
      { titulo: 'Diagnóstico', icono: 'Search', nodos: ['Autoselección', 'Síntomas', 'Remisión'] },
      { titulo: 'Plan', icono: 'Layers', nodos: ['Objetivo', 'Estrategia', 'Táctica y presupuesto'] },
      { titulo: 'Control', icono: 'ShieldCheck', nodos: ['Indicadores', 'Notificación', 'Leyendas'] },
    ],
  },
  secciones: [
    {
      titulo: 'El encargo y el producto',
      parrafos: [
        'Tu proyecto es un plan para un medicamento de venta libre real o ficticio. Debe tener siete partes: producto, diagnóstico, objetivo, estrategia, táctica con presupuesto, indicadores y revisión regulatoria. Cada parte cabe en una página.',
        'Empieza por el producto. Verifica en su registro sanitario que la condición de venta es libre. La publicidad debe ajustarse a lo aprobado en ese registro [4].',
        'En Colombia, un medicamento de venta libre debe cumplir criterios definidos [2]. Debe tener efectividad probada y un margen de seguridad amplio, con al menos cinco años en el mercado [2]. Debe servir para síntomas o enfermedades leves que el usuario reconoce bien [2]. Y no debe enmascarar síntomas de enfermedades serias [2]. Además, sus efectos adversos deben ser poco frecuentes y leves, y no debe generar dependencia [2]. La Comisión Revisora del Invima evalúa los estudios de seguridad y eficacia antes de clasificarlo [2].',
        'Este último criterio es central para el plan. Si el producto alivia síntomas que a veces anuncian algo más grave, el plan debe ayudar a reconocer cuándo consultar. Ese es el primer filtro de tu proyecto: si no puedes explicar cuándo no usar el producto, el plan no está listo.',
      ],
    },
    {
      titulo: 'Diagnóstico con datos',
      parrafos: [
        'Tovar busca datos sobre quién compra productos para la nariz. Un estudio en ocho farmacias de Sídney, Australia, invitó a 419 compradores de productos para síntomas nasales [3]. De ellos, 296 cumplieron los criterios y aceptaron participar [3]. El 69,9 % se trataba con productos de venta libre [3].',
        'El 68 % tenía síntomas de rinitis alérgica, pero solo el 44,3 % de ellos tenía un diagnóstico médico [3]. El síntoma más común era la congestión nasal, en el 73,6 % [3]. Aun así, el producto más comprado era el antihistamínico oral, en el 44,3 % [3].',
        'Los autores ven en ese patrón un manejo poco óptimo [3]. Un tercio de los compradores, el 36,5 %, tenía síntomas moderados a graves y persistentes que afectaban su vida diaria [3].',
        'El 48 % eligió el producto según su propia percepción de eficacia [3]. Solo el 15,5 % lo eligió tras hablar con el farmacéutico [3]. Otros se guiaron por el precio, las instrucciones del empaque, la familia o la publicidad [3]. Entre quienes sí hablaron con el farmacéutico, casi la mitad pidió un producto concreto y solo un tercio describió sus síntomas [3].',
        'Los autores notaron otro problema: los compradores solían mencionar un solo síntoma y callaban los demás hasta que se les preguntaba [3]. Por eso las preguntas del mostrador importan tanto como el producto. Un estudio australiano no describe al comprador colombiano, así que tu diagnóstico debe buscar o recoger datos locales.',
        'Con el modelo COM-B, el diagnóstico es claro. Falta capacidad, porque muchos no saben qué tienen ni qué producto les sirve [5]. Y falta oportunidad de consejo, porque casi nadie pregunta [5].',
      ],
    },
    {
      titulo: 'Objetivo y estrategia',
      parrafos: [
        'El objetivo de Tovar no es solo vender más cajas. Es que, durante el año, más compradores con síntomas nasales reciban en la droguería dos o tres preguntas clave antes de elegir. Y que quienes tengan señales de alarma sean remitidos.',
        'La guía ARIA para farmacias da el contenido de esas preguntas. Los farmacéuticos comunitarios son los profesionales de salud más accesibles para el público [1]. Para confirmar la rinitis alérgica, deben verificar los síntomas y descartar otras causas, como el resfriado común [1].',
        'La guía pide remitir al médico a quien tenga síntomas de un solo lado o sangrado nasal repetido [1]. También a quien tenga secreción purulenta, sobre todo con fiebre [1]. Y hay que pensar en rinitis causada por otros medicamentos, como algunos antiinflamatorios, que no mejora con el tratamiento [1]. La guía también recuerda que la rinitis alérgica suele acompañarse de asma o de conjuntivitis [1]. Si la rinitis no se controla, el asma puede empeorar [1].',
        'La estrategia se dirige a dos públicos: el comprador con síntomas nasales y el personal de la droguería. El intercambio es un consejo rápido y útil. La competencia es comprar lo de siempre sin preguntar.',
      ],
    },
    {
      titulo: 'Táctica y presupuesto',
      parrafos: [
        'La táctica sigue al diagnóstico. Si falta consejo, la acción principal es capacitar al personal de las droguerías con una guía breve de preguntas y de remisión. El material del mostrador invita al comprador a preguntar.',
        'Hay un antecedente. En Escocia, un ensayo piloto llevó a 12 farmacias un servicio para ayudar a manejar la rinitis alérgica intermitente [6]. Se basaba en un programa australiano adaptado al Reino Unido y trabajaba con metas que el cliente se fijaba [6]. Los autores advierten que un programa probado en un país no garantiza los mismos beneficios en otro [6]. El personal entrenado atendió a 60 clientes y otros 65 recibieron la atención habitual [6].',
        'La satisfacción de los clientes con el servicio fue alta [6]. El efecto en la calidad de vida fue pequeño, y los autores piden un ensayo más grande para confirmarlo [6]. Su calidad de vida mejoró al menos en el cambio mínimo que se considera importante en el 52 % del grupo con el servicio y el 40 % del grupo con atención habitual [6]. Es un buen recordatorio: un servicio bien recibido todavía debe demostrar su efecto.',
        'El presupuesto cubre todo el año, no solo un mes de pauta. Las campañas cortas o con fondos insuficientes están entre las fallas más comunes [7]. Incluye la capacitación, el material, la pauta, la medición y el tiempo de revisión regulatoria.',
      ],
    },
    {
      titulo: 'Indicadores',
      parrafos: [
        'Cada objetivo lleva un indicador de resultado y una comparación. Antes de empezar, Tovar mide la línea de base: cuántos compradores reciben hoy las preguntas clave en las droguerías participantes. Sin ese dato no sabrá si el plan cambió algo. Luego elige las dimensiones de RE-AIM que más le sirven [8].',
        'Para el alcance, mide cuántas droguerías y cuántos compradores participan, y quiénes quedan por fuera [8]. Para la efectividad, mide la proporción de compradores que reciben las preguntas clave y la de remisiones adecuadas [8]. Para la adopción, mide cuántos regentes usan la guía [8].',
        'Las ventas siguen en el tablero, pero ajustadas por la época del año y comparadas con zonas sin campaña. Seis meses después, Tovar vuelve a medir para saber si el cambio se mantiene [8].',
      ],
    },
    {
      titulo: 'Revisión regulatoria y entrega',
      parrafos: [
        'Las piezas del plan se informan al Invima antes de publicarlas, junto con los medios que se usarán [4,9]. El Invima no las aprueba antes: hace control posterior con enfoque de riesgo [4].',
        'Cada pieza lleva el número de identificación que recibe al ser notificada [4]. Debe incluir leyendas como «Es un medicamento», «No exceder su consumo» y «Si los síntomas persisten, consultar al médico» [4].',
        'La pieza no puede inducir al uso indiscriminado ni generar miedo por no usar el producto [4]. Tampoco puede atraer a menores de edad [4]. Debe indicar los usos aprobados con lenguaje claro [4].',
        'Tu entrega incluye el documento del plan, una presentación de diez minutos y una autoevaluación con la lista de esta clase. Antes de entregar, pregúntate en cada página si la decisión responde al diagnóstico y si se puede medir.',
      ],
    },
  ],
  figuras: [
    {
      tipo: 'grafico', despuesDe: 2, titulo: 'Quiénes compran productos para síntomas nasales',
      alt: 'Barras con el porcentaje de compradores de productos nasales en Sídney: 69,9 % se trataba con venta libre, 68 % tenía síntomas de rinitis alérgica y 36,5 % tenía síntomas moderados a graves persistentes.',
      eje: 'Compradores, en %',
      barras: [
        { etiqueta: 'Se trataba con venta libre', valor: 69.9, rotulo: '69,9 %', tono: 'normal' },
        { etiqueta: 'Síntomas de rinitis alérgica', valor: 68, rotulo: '68 %', tono: 'normal' },
        { etiqueta: 'Síntomas moderados a graves persistentes', valor: 36.5, rotulo: '36,5 %', tono: 'alerta' },
      ],
      nota: '296 compradores en ocho farmacias de Sídney, Australia.',
      fuente: 'Tan y otros, 2017 [3].',
    },
    {
      tipo: 'tabla', despuesDe: 6, titulo: 'Lista de chequeo del proyecto final',
      alt: 'Tabla con las siete partes del plan, qué debe incluir cada una y la pregunta para autoevaluarla.',
      columnas: ['Parte', 'Debe incluir', 'Pregunta de autoevaluación'],
      filas: [
        ['Producto', 'Registro sanitario y condición de venta', '¿Verifiqué que es de venta libre?'],
        ['Diagnóstico', 'Datos del comprador y del uso', '¿Sé qué falta: capacidad, oportunidad o motivación?'],
        ['Objetivo', 'Quién, qué y para cuándo', '¿Responde a las causas del diagnóstico?'],
        ['Estrategia', 'Públicos, intercambio y competencia', '¿Incluye cuándo remitir al médico?'],
        ['Táctica y presupuesto', 'Acciones en las cuatro P y costos del año', '¿Alcanza para todo el periodo?'],
        ['Indicadores', 'Resultado, comparación y seguimiento', '¿Sabré si el plan cambió algo?'],
        ['Revisión regulatoria', 'Notificación, número, leyendas y requisitos', '¿Cada pieza cumple la norma?'],
      ],
      fuente: 'Resoluciones 886 de 2004 [2] y 1896 de 2023 [4]; Michie y otros, 2011 [5]; Glasgow y otros, 2019 [8].',
    },
    {
      tipo: 'flujo', despuesDe: 6, titulo: 'Revisión regulatoria de una pieza de venta libre',
      alt: 'Flujo de tres preguntas para revisar una pieza publicitaria de un medicamento de venta libre antes de publicarla.',
      preguntas: [
        {
          pregunta: '¿El registro sanitario aprueba el producto como de venta libre?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'No se puede anunciar al público.', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿La pieza y sus medios se informaron antes al Invima?',
          respuestas: [
            { cuando: 'Sí', hacer: 'Sigue a la siguiente pregunta.', tono: 'bien', sigue: true },
            { cuando: 'No', hacer: 'Notifícala antes de publicarla [4,9].', tono: 'alerta' },
          ],
        },
        {
          pregunta: '¿Lleva el número de identificación, las leyendas y solo los usos aprobados?',
          respuestas: [
            { cuando: 'Sí', hacer: 'La pieza puede salir.', tono: 'bien' },
            { cuando: 'No', hacer: 'Corrígela antes de publicarla [4].', tono: 'alerta' },
          ],
        },
      ],
    },
    {
      tipo: 'clave', despuesDe: 3, variante: 'alerta',
      titulo: 'El plan no vende a quien debe consultar',
      texto: 'Un plan responsable incluye las señales de alarma. Si el comprador tiene síntomas de un solo lado, sangrado repetido o secreción purulenta con fiebre, la recomendación es consultar al médico, no comprar.',
    },
  ],
  pausas: [
    {
      despuesDe: 1, objetivo: 1,
      pregunta: '¿Cuál de estos es un criterio para que un medicamento sea de venta libre en Colombia?',
      opciones: [
        { texto: 'Que sea el producto más vendido de su categoría.', correcta: false, retro: 'Las ventas no son un criterio sanitario.' },
        { texto: 'Que no enmascare síntomas de enfermedades serias.', correcta: true, retro: 'Correcto [2].' },
        { texto: 'Que tenga menos de cinco años en el mercado.', correcta: false, retro: 'Se pide una trayectoria de al menos cinco años.' },
      ],
    },
    {
      despuesDe: 2, objetivo: 1,
      pregunta: 'En el estudio de Sídney, ¿cómo eligió la mayoría de los compradores su producto?',
      opciones: [
        { texto: 'Por recomendación del médico tratante.', correcta: false, retro: 'Solo el 13,5 % lo eligió así.' },
        { texto: 'Por su propia percepción de eficacia.', correcta: true, retro: 'Correcto: el 48 % [3].' },
        { texto: 'Tras una consulta con el farmacéutico.', correcta: false, retro: 'Solo el 15,5 % lo eligió así.' },
      ],
    },
    {
      despuesDe: 6, objetivo: 4,
      pregunta: '¿Qué debe hacerse con una pieza de venta libre antes de publicarla?',
      opciones: [
        { texto: 'Esperar la aprobación previa del Invima.', correcta: false, retro: 'No requiere aprobación: el control es posterior.' },
        { texto: 'Informarla al Invima con los medios que se usarán.', correcta: true, retro: 'Correcto [4,9].' },
        { texto: 'Publicarla y notificarla si alguien se queja.', correcta: false, retro: 'La notificación es previa.' },
      ],
    },
  ],
  acciones: [
    { despuesDe: 2, titulo: 'Revisa la loratadina', texto: 'Abre la ficha de la loratadina y anota sus indicaciones, su dosis y sus precauciones. Te servirán para el diagnóstico de tu plan.', boton: 'Ver la loratadina', ruta: '/vademecum/loratadina' },
    { titulo: 'Practica con un caso de rinitis alérgica', texto: 'Antes de diseñar el consejo de la droguería, resuelve el caso clínico de rinitis alérgica.', boton: 'Ir al caso', ruta: '/casos-clinicos/rinitis-alergica' },
  ],
  ejemploResuelto: {
    titulo: 'El plan de Tovar en siete pasos',
    enunciado: 'Tovar debe presentar el plan anual del antihistamínico oral de venta libre.',
    pasos: [
      { titulo: 'Producto', accion: 'Verifica en el registro sanitario la condición de venta libre y las indicaciones aprobadas.', porque: 'La publicidad se sujeta a lo aprobado en el registro [4].' },
      { titulo: 'Diagnóstico', accion: 'Usa datos de compradores: la mayoría elige solo y muchos no tienen diagnóstico.', porque: 'Así lo mostró el estudio en farmacias de Sídney [3].' },
      { titulo: 'Objetivo', accion: 'Define que más compradores reciban preguntas clave y que se remita a quien lo necesite.', porque: 'El objetivo responde a la falta de capacidad y de consejo [5].' },
      { titulo: 'Estrategia y táctica', accion: 'Capacita al personal con la guía de preguntas y remisión, y apoya con material de mostrador.', porque: 'La guía ARIA define qué verificar y cuándo remitir [1].' },
      { titulo: 'Presupuesto', accion: 'Financia todo el año, incluidos medición y revisión regulatoria.', porque: 'Las campañas cortas o sin fondos suelen fallar [7].' },
      { titulo: 'Indicadores', accion: 'Mide alcance, efectividad y adopción, con comparación y seguimiento a seis meses.', porque: 'RE-AIM orienta qué medir [8].' },
      { titulo: 'Revisión', accion: 'Notifica cada pieza y sus medios al Invima y verifica número y leyendas.', porque: 'Es requisito para la publicidad de venta libre [4,9].' },
    ],
    conclusion: 'Un plan que vende mejor porque ayuda a elegir bien, y que se puede medir y defender ante la autoridad.',
  },
  practica: {
    titulo: 'Tu propio plan',
    objetivo: [1, 2, 3],
    enunciado: 'Elige un medicamento de venta libre de una categoría distinta, por ejemplo un analgésico o un antiácido, y prepara la primera versión de tu plan.',
    preguntas: [
      '¿Qué verificas primero sobre el producto?',
      '¿Qué dato necesitas para el diagnóstico?',
      '¿Qué indicador de resultado propones y contra qué lo comparas?',
    ],
    pistas: [
      'Piensa en el registro sanitario y los criterios de venta libre.',
      'Busca cómo eligen hoy los compradores y qué les falta.',
      'Usa RE-AIM y una línea de base.',
    ],
    solucion: [
      'Su condición de venta en el registro sanitario y sus indicaciones aprobadas [4].',
      'Cómo eligen los compradores y qué capacidad, oportunidad o motivación les falta [5].',
      'Por ejemplo, la proporción de compradores que reciben consejo, comparada con el periodo anterior [8].',
    ],
  },
  caso: {
    titulo: 'La pieza con miedo',
    objetivo: [2, 4],
    contexto: 'La agencia propone un video: un niño no puede dormir por la alergia y la voz dice «no dejes que la alergia le arruine la vida». La pieza no lleva leyendas.',
    pregunta: '¿Qué decide Tovar?',
    opciones: [
      { texto: 'Aprobarla porque emociona y vende.', correcta: false, retro: 'La norma prohíbe generar miedo y atraer a menores.' },
      { texto: 'Rechazarla y pedir una pieza sin miedo, con leyendas.', correcta: true, retro: 'Correcto: la pieza incumple varios requisitos [4].' },
      { texto: 'Aprobarla y agregar solo el número de registro.', correcta: false, retro: 'Faltarían las demás leyendas y seguiría el miedo.' },
    ],
  },
  errores: [
    { error: 'Planear sin verificar la condición de venta en el registro.', correccion: 'La publicidad debe ajustarse a lo aprobado en el registro sanitario [4].' },
    { error: 'Suponer que el comprador sabe qué tiene.', correccion: 'Más de la mitad de quienes tenían síntomas de rinitis no tenían diagnóstico [3].' },
    { error: 'Dejar por fuera los criterios de remisión.', correccion: 'La guía ARIA define cuándo remitir al médico [1].' },
    { error: 'Dar por probado un servicio porque gustó.', correccion: 'En el piloto escocés, la satisfacción fue alta y el efecto pequeño [6].' },
    { error: 'Usar mensajes que generan miedo.', correccion: 'La norma los prohíbe en la publicidad de venta libre [4].' },
  ],
  comprueba: [
    { objetivo: 1, pregunta: '¿Qué proporción de compradores con síntomas de rinitis alérgica tenía diagnóstico médico en Sídney?', respuesta: 'El 44,3 %.' },
    { objetivo: 2, pregunta: '¿Qué señales indican que el comprador debe consultar al médico según la guía ARIA?', respuesta: 'Síntomas de un solo lado, sangrado nasal repetido o secreción purulenta, sobre todo con fiebre.' },
    { objetivo: 2, pregunta: '¿Qué mostró el piloto Help for Hay Fever en Escocia?', respuesta: 'Alta satisfacción de los clientes y un efecto pequeño en la calidad de vida.' },
    { objetivo: 3, pregunta: '¿Qué tres dimensiones de RE-AIM usa Tovar para medir su plan?', respuesta: 'Alcance, efectividad y adopción, con seguimiento a seis meses.' },
    { objetivo: 4, pregunta: '¿Qué leyendas debe llevar la publicidad de un medicamento de venta libre?', respuesta: 'Entre otras, «Es un medicamento», «No exceder su consumo» y «Si los síntomas persisten, consultar al médico».' },
  ],
  resumen: [
    'El plan empieza por verificar que el producto es de venta libre y qué indicaciones tiene aprobadas [2,4].',
    'El diagnóstico usa datos: en Sídney, la mayoría elegía sola y muchos no tenían diagnóstico [3].',
    'Un buen plan de venta libre ayuda a elegir bien e incluye cuándo remitir al médico [1].',
    'Los indicadores miden resultados con comparación y seguimiento [8].',
    'Las piezas se notifican antes al Invima con sus medios y cumplen requisitos y leyendas [4,9].',
  ],
  referencias: [LOURENCO, RES886, TAN, RES1896, MICHIE, SMITHHF, KITE, GLASGOW, DEC334],
  keywords: ['plan de marketing de venta libre', 'proyecto final de marketing', 'rinitis alérgica en farmacia', 'publicidad de venta libre', 'indicadores de marketing', 'marketing farmacéutico'],
};
