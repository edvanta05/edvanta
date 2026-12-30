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
  // Ecuaciones: PMID 34554658 (CKD-EPI 2021) y 1244564 (Cockcroft-Gault). Caso docente: mujer, 78 años, 52 kg, 1,50 m, creatinina 1,3
  'renal-tres-calculos': {
    forma: 'barras', max: 42, formato: (n) => coma(n, 0), titulo: 'La misma persona, tres resultados',
    sub: 'Mujer de 78 años, 52 kg, 1,50 m, creatinina de 1,3 mg/dL',
    datos: [['CKD-EPI 2021 (mL/min/1,73 m²)', 42], ['CKD-EPI sin ajustar a superficie (mL/min)', 36], ['Cockcroft-Gault (mL/min)', 29]],
    fuente: 'Cálculo propio con las ecuaciones publicadas',
  },
  // KDIGO 2024. PMID 38490803 y 40197825
  'renal-ruta-ajuste': {
    forma: 'pasos', titulo: 'Cómo ajustar un medicamento por función renal',
    datos: [
      ['Reunir el dato', 'Creatinina con fecha, edad, peso y talla'],
      ['Estimar la función', 'Con la ecuación que pide la ficha técnica'],
      ['Buscar el medicamento', 'Corte, dosis y contraindicaciones'],
      ['Proponer por escrito', 'Dosis, intervalo o cambio de medicamento'],
      ['Fijar el control', 'Examen, síntoma y fecha'],
    ],
    fuente: 'A partir de KDIGO 2024',
  },
  // Weersink RA, et al. Drug Saf 2018. PMID 29330714
  'hepatica-seguridad-218': {
    forma: 'barras', max: 60, formato: (n) => coma(n, 0), titulo: 'En cirrosis, muchas preguntas siguen abiertas',
    sub: 'Recomendaciones de seguridad por categoría (218 en total)',
    datos: [['Sin riesgos adicionales conocidos', 60], ['Depende de la gravedad', 57], ['Seguridad desconocida', 39], ['Inseguro', 30], ['Seguro', 29], ['Con riesgos adicionales', 3]],
    fuente: 'Datos: Weersink et al., 2018. 209 medicamentos',
  },
  // LATINDILI. PMID 38992407
  'hepatica-causas-latinoamerica': {
    forma: 'barras', max: 31, formato: pct(0), titulo: 'Qué daña el hígado en Latinoamérica',
    sub: 'Grupos responsables de daño hepático por medicamentos',
    datos: [['Antiinfecciosos', 31], ['Musculoesqueléticos', 12], ['Antineoplásicos e inmunomoduladores', 11], ['Hierbas y suplementos', 9]],
    fuente: 'Datos: red LATINDILI, 2024. 468 casos',
  },
  // PMID 29058038 y 24616171
  'interacciones-potencial-real': {
    forma: 'barras', max: 67, formato: (n) => (Number.isInteger(n) ? `${n} %` : `${coma(n)} %`), titulo: 'De la alerta al daño',
    sub: 'Cuatro formas de medir las interacciones, en estudios distintos',
    datos: [['Interacción potencial, cuidado intensivo', 67], ['Interacción potencial, hospitalización', 33], ['Ingresos por reacción adversa con interacción', 22.2], ['Ingresos causados por una interacción', 1.1]],
    fuente: 'Datos: metaanálisis de 2018 y revisión sistemática de 2014',
  },
  'interacciones-cinco-preguntas': {
    forma: 'pasos', titulo: 'Cinco preguntas antes de llamar al médico',
    datos: [
      ['¿Qué tan grave sería?', 'Muerte y hospitalización pesan más que un malestar'],
      ['¿Esta persona tiene más riesgo?', 'Edad, riñón, hígado y número de medicamentos'],
      ['¿Cuándo aparecería?', 'Días o semanas: define la fecha del control'],
      ['¿Hay una alternativa?', 'Cambiar, separar las tomas o acortar'],
      ['¿Cómo se vigila?', 'Un examen, un síntoma y una fecha'],
    ],
    fuente: 'Elaboración propia',
  },
  // GBD 2021 AMR, Lancet 2024. PMID 39299261
  'antibioticos-muertes-2021-2050': {
    forma: 'pares', max: 8.22, formato: (n) => coma(n, 2), series: ['2021', '2050 (proyección)'],
    titulo: 'La resistencia bacteriana va en aumento', sub: 'Muertes en el mundo por año, en millones',
    datos: [['Atribuibles a la resistencia', 1.14, 1.91], ['Asociadas a la resistencia', 4.71, 8.22]],
    fuente: 'Datos: Global Burden of Disease, 2024',
  },
  // IDSA/SHEA. PMID 27080992
  'antibioticos-pausa-48-horas': {
    forma: 'pasos', titulo: 'La pausa de las 48 a 72 horas',
    datos: [
      ['¿Sigue pareciendo una infección bacteriana?', 'Si no, se propone suspender'],
      ['¿Qué dice el cultivo?', 'Leer el antibiograma completo'],
      ['¿Se puede reducir el espectro?', 'El más estrecho que cubra la bacteria'],
      ['¿Puede pasar a vía oral?', 'Si come, absorbe y está estable'],
      ['¿Qué día termina?', 'Fecha escrita en la historia clínica'],
    ],
    fuente: 'A partir de la guía IDSA/SHEA 2016',
  },
  // Budnitz DS, et al. N Engl J Med 2011. PMID 22111719
  'alto-riesgo-hospitalizaciones': {
    forma: 'barras', max: 33.3, formato: pct(1), titulo: 'Cuatro grupos, dos de cada tres hospitalizaciones',
    sub: 'Reacciones a medicamentos que llevaron a hospitalización en mayores de 65 años',
    datos: [['Warfarina', 33.3], ['Insulinas', 13.9], ['Antiagregantes orales', 13.3], ['Hipoglucemiantes orales', 10.7]],
    fuente: 'Datos: Budnitz et al., 2011. Estados Unidos',
  },
  'alto-riesgo-niveles-barreras': {
    forma: 'tarjetas', titulo: 'No todas las barreras protegen igual',
    datos: [
      ['1. Impiden el error', 'Potasio concentrado fuera del servicio; vincristina en bolsa pequeña', 'Las más firmes: no dependen de la memoria'],
      ['2. Lo dificultan', 'Código de barras, una sola concentración, bombas con límites', 'Fallan si se ignoran las alertas'],
      ['3. Piden atención', 'Etiquetas, carteles, capacitación, doble verificación', 'Las más débiles si van solas'],
    ],
    fuente: 'Elaboración propia',
  },
  // Cochrane 2023. PMID 37647086 (cohortes)
  'embarazo-antiepilepticos': {
    forma: 'barras', max: 9.8, formato: pct(1), apagada: ['Mujeres sin epilepsia'], titulo: 'No todos los antiepilépticos tienen el mismo riesgo',
    sub: 'Hijos con malformaciones mayores, según el medicamento en el embarazo',
    datos: [['Valproato', 9.8], ['Fenobarbital', 6.3], ['Fenitoína', 5.4], ['Carbamazepina', 4.7], ['Mujeres sin epilepsia', 2.1]],
    fuente: 'Datos: revisión Cochrane, 2023. Estudios de cohorte',
  },
  // Ahlqvist VH, et al. JAMA 2024. PMID 38592388
  'embarazo-paracetamol-hermanos': {
    forma: 'pares', max: 1.07, formato: (n) => coma(n, 2), series: ['Toda la población', 'Comparación entre hermanos'],
    titulo: 'Paracetamol: al comparar hermanos, la asociación desaparece',
    sub: 'Razón de riesgo (HR). El valor 1 significa sin diferencia',
    datos: [['Autismo', 1.05, 0.98], ['TDAH', 1.07, 0.98]],
    fuente: 'Datos: Ahlqvist et al., 2024. 2,5 millones de niños en Suecia',
  },
};
