/**
 * Datos de las figuras de los artículos (ver scripts/figuras-articulos.mjs).
 * Cada número viene del estudio o la guía de `fuente`, con su PMID al lado.
 */
const coma = (n, d = 1) => n.toFixed(d).replace('.', ',');
const pct = (d = 1) => (n) => `${coma(n, d)} %`;

export const FIGURAS = {
  // Mills KT, et al. Circulation 2024. PMID 39027934
  'hipertension-reduccion-por-profesional': {
    forma: 'barras', max: 7.3, formato: (n) => `−${coma(n)}`,
    titulo: 'Quién lidera la intervención cambia el resultado',
    sub: 'Reducción de la presión sistólica (mm Hg) frente a la atención habitual',
    datos: [['Farmacéuticos', 7.3], ['Agentes comunitarios', 7.1], ['Educadores en salud', 5.2], ['Varios profesionales', 4.2], ['Enfermería', 3.0], ['Médicos', 2.4]],
    fuente: 'Datos: Mills et al., 2024. 100 ensayos',
  },
  // PMID 40811497 y 30354828
  'hipertension-ruta-farmaceutica': {
    forma: 'pasos', titulo: 'La presión no llega a la meta: ¿qué reviso primero?',
    datos: [
      ['Confirmar la medición', 'Técnica, brazalete y promedio de lecturas en casa'],
      ['Revisar la adherencia', 'Dosis olvidadas en las últimas dos semanas'],
      ['Buscar sustancias que suben la presión', 'Antiinflamatorios, descongestionantes, anticonceptivos, regaliz'],
      ['Revisar el esquema', 'Grupos, dosis y duplicidades'],
      ['Proponer por escrito al médico', 'Cifras, hallazgo, sugerencia y fecha de control'],
    ],
    fuente: 'A partir de AHA/ACC 2025 y AHA 2018',
  },
  // COMBINE AF. PMID 34985309
  'anticoagulacion-acod-warfarina': {
    forma: 'pares', max: 9.2, formato: pct(2), series: ['ACOD, dosis estándar', 'Warfarina'],
    titulo: 'ACOD frente a warfarina en fibrilación auricular',
    sub: 'Pacientes que presentaron cada desenlace',
    datos: [['ACV o embolia sistémica', 3.01, 3.69], ['Muerte por cualquier causa', 7.76, 8.42], ['Sangrado intracraneal', 0.63, 1.40]],
    fuente: 'Datos: COMBINE AF, 2022. 71.683 pacientes',
  },
  // Guía ACC/AHA 2023. PMID 38033089
  'anticoagulacion-interacciones-warfarina': {
    forma: 'barras', max: 90, formato: (n) => `+${n} %`,
    titulo: 'Qué medicamentos aumentan el sangrado con warfarina',
    sub: 'Aumento de la posibilidad (odds) de sangrado frente a tomar warfarina sola',
    datos: [['Antiinflamatorios (AINE)', 83], ['Antiagregantes', 74], ['Antimicrobianos', 63], ['Antidepresivos ISRS', 62]],
    fuente: 'Datos citados en la guía ACC/AHA 2023',
  },
  // ADA 2026, sección 9. PMID 41358900
  'diabetes-eleccion-farmaco': {
    forma: 'tarjetas', titulo: '¿Qué condición pesa más al elegir el medicamento?',
    sub: 'Diabetes tipo 2, además de hábitos y metas individuales',
    datos: [
      ['Enfermedad cardiovascular', 'Agonista de GLP-1 o inhibidor de SGLT2', 'Con beneficio cardiovascular demostrado'],
      ['Falla cardiaca', 'Inhibidor de SGLT2'],
      ['Enfermedad renal', 'Inhibidor de SGLT2 o agonista de GLP-1', 'Con filtración menor de 30, se prefiere el agonista de GLP-1'],
      ['Exceso de peso', 'Semaglutida o tirzepatida', 'Son los de mayor efecto sobre el peso'],
      ['Costo como barrera', 'Metformina, sulfonilurea, pioglitazona o insulina humana', 'Vigilar hipoglucemia y peso'],
    ],
    fuente: 'A partir de los estándares ADA 2026',
  },
  // ADA 2026, sección 6. PMID 41358894
  'diabetes-hipoglucemia-pasos': {
    forma: 'pasos', titulo: 'Hipoglucemia en una persona consciente',
    sub: 'Glucosa menor de 70 mg/dL, o síntomas si no se puede medir',
    datos: [
      ['Tomar azúcar de absorción rápida', 'Unos 15 gramos. No sirven chocolate ni galletas'],
      ['Esperar 15 minutos y medir', 'Sin dejar sola a la persona'],
      ['Repetir si sigue baja', 'La misma cantidad'],
      ['Comer y buscar la causa', 'Anotar hora, valor y qué pudo provocarla'],
    ],
    aviso: ['Si no responde o no puede tragar', 'Nada por la boca. Aplicar glucagón y llamar a emergencias.'],
    fuente: 'A partir de los estándares ADA 2026',
  },
  // ACC/AHA 2026. PMID 41824552
  'dislipidemias-metas-ldl': {
    forma: 'escalera', unidad: 'mg/dL', titulo: 'A mayor riesgo, LDL más bajo',
    sub: 'Metas para adultos en tratamiento',
    datos: [['Riesgo a 10 años menor de 10 %', '< 100'], ['Riesgo a 10 años de 10 % o más', '< 70'], ['Enfermedad cardiovascular de muy alto riesgo', '< 55']],
    fuente: 'A partir de la guía ACC/AHA 2026 (calculadora PREVENT)',
  },
  // CTT, Lancet 2022. PMID 36049498
  'dislipidemias-dolor-muscular': {
    forma: 'barras', max: 33, formato: pct(1), apagada: ['Con placebo'],
    titulo: 'El dolor muscular también aparece con placebo',
    sub: 'Personas que reportaron dolor o debilidad muscular',
    datos: [['Con estatina', 27.1], ['Con placebo', 26.6]],
    fuente: 'Datos: colaboración CTT, 2022. 19 ensayos, 123.940 personas',
  },
  // Tian F, et al. JAMA Netw Open 2023. PMID 37531105
  'beers-prevalencia-region': {
    forma: 'barras', max: 52, formato: pct(1), titulo: 'Suramérica, entre las regiones con más uso inapropiado',
    sub: 'Personas mayores con al menos un medicamento potencialmente inapropiado, en consulta externa',
    datos: [['África', 47.0], ['Suramérica', 46.9], ['Asia', 37.2], ['Europa', 35.0], ['Norteamérica', 29.0], ['Oceanía', 23.6]],
    fuente: 'Datos: Tian et al., 2023. 94 estudios, 17 países',
  },
  // PMID 37139824, 40697073 y 40526204
  'beers-desprescripcion-pasos': {
    forma: 'pasos', titulo: 'Cómo retirar un medicamento sin crear otro problema',
    datos: [
      ['Reunir la lista real', 'Con frascos, venta libre y productos naturales'],
      ['Buscar la indicación', '¿Para qué se inició? ¿Sigue vigente?'],
      ['Priorizar', 'Primero lo que más daño puede hacer hoy'],
      ['Acordar una retirada por vez', 'Con el médico, la persona y su cuidador'],
      ['Vigilar', 'Síntomas de retirada o regreso de la enfermedad'],
    ],
    fuente: 'A partir de AGS 2023, AGS 2025 y ASAM 2025',
  },
  // Taxonomía ABC. PMID 22486599
  'adherencia-tres-fases': {
    forma: 'tarjetas', titulo: 'Tres fases, tres preguntas distintas',
    datos: [
      ['1. Inicio', '¿Tomó la primera dosis?', 'Si no: buscar barreras de acceso, dudas o miedo'],
      ['2. Implementación', '¿La toma como se acordó?', 'Si no: revisar olvidos, horarios y efectos adversos'],
      ['3. Persistencia', '¿Cuánto tiempo la ha mantenido?', 'Si la dejó: preguntar cuándo y por qué'],
    ],
    fuente: 'A partir de Vrijens et al., 2012',
  },
  // Marcum ZA, et al. J Am Geriatr Soc 2021. PMID 34287846
  'adherencia-efecto-tiempo': {
    forma: 'barras', max: 0.72, formato: (n) => coma(n, 2), titulo: 'Sin seguimiento, el efecto se desvanece',
    sub: 'Tamaño del efecto de las intervenciones farmacéuticas sobre la adherencia',
    datos: [['A los 3 meses', 0.64], ['A los 6 meses', 0.30], ['A los 12 meses', 0.22]],
    fuente: 'Datos: Marcum et al., 2021. Personas mayores, 40 ensayos',
  },
};
