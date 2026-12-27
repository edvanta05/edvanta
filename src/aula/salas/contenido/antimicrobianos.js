export default {
  lema: 'Cada antibiótico bien usado le sirve también a la próxima persona.',
  temas: [
    { id: 'espectro', titulo: 'Familias y espectro', que: 'Qué cubre cada grupo y por qué lo más amplio no siempre es lo mejor.', piensa: 'Ordena cinco antibióticos del espectro más estrecho al más amplio y justifica el orden.', enlaces: [['Artículo: tipos de antibióticos', '/articulos/antibioticos-para-que-sirven-tipos'], ['Artículo: carbapenémicos', '/articulos/carbapenemicos-antibioticos'], ['Artículo: macrólidos', '/articulos/macrolidos-antibioticos']] },
    { id: 'pkpd', titulo: 'PK/PD', que: 'Tiempo sobre la CIM, concentración máxima o exposición total: la forma de matar define cómo se dosifica.', piensa: '¿Por qué un betalactámico puede darse en infusión extendida y un aminoglucósido en una sola dosis diaria?', enlaces: [['Artículo: PK/PD de antibióticos', '/articulos/farmacocinetica-pkpd-antibioticos'], ['Artículo: aminoglucósidos', '/articulos/aminoglucosidos-antibioticos']] },
    { id: 'resistencia', titulo: 'Resistencia', que: 'Mecanismos, presión de selección y por qué es un problema de todos.', piensa: 'Explícale a un familiar qué es la resistencia sin usar la palabra «bacteria».', enlaces: [['Artículo: uso racional y resistencia', '/articulos/antibioticos-uso-racional-resistencia'], ['Artículo: antibióticos de reserva', '/articulos/antibioticos-de-reserva']] },
    { id: 'drogueria', titulo: 'En la droguería', que: 'La venta sin fórmula: qué dice la norma, qué pasa en la práctica y qué ofrecer a cambio.', piensa: 'Practica en la sala la conversación con alguien que insiste en llevar amoxicilina.', enlaces: [['Artículo: dispensación en droguería', '/articulos/dispensacion-de-antibioticos-en-drogueria'], ['Curso: uso prudente', '/curso-de-antibioticos-uso-prudente']] },
    { id: 'proa', titulo: 'Programas de optimización', que: 'PROA en el hospital: auditoría, restricción, paso a vía oral y medición.', piensa: 'Si solo pudieras medir un indicador el primer mes, ¿cuál elegirías?', enlaces: [['Curso: antibiotic stewardship', '/curso-de-antibiotic-stewardship']] },
    { id: 'casos', titulo: 'Decidir con un caso', que: 'Infección urinaria, neumonía y celulitis: indicación, duración y seguimiento.', piensa: 'Resuelve un caso y escribe qué dato te haría cambiar de antibiótico.', enlaces: [['Caso: infección urinaria', '/casos-clinicos/infeccion-urinaria'], ['Caso: neumonía', '/casos-clinicos/neumonia-adquirida-en-la-comunidad'], ['Examen de antibióticos', '/examenes/examen-de-antibioticos']] },
  ],
  papers: [
    [42602623, 'Encuesta a 428 personas en Bucaramanga', 'Qué tan frecuente es comprar antibióticos sin fórmula en Colombia hoy. Lo hizo el 90,7 % de los participantes.', 'Es de 2026 y es local. Revisa cómo eligieron a los participantes antes de generalizar la cifra.'],
    [22358407, 'Estudio descriptivo en Bogotá', 'Qué pasó cinco años después de restringir la venta. El cumplimiento era mínimo.', 'Se publicó en 2011. Compáralo con el estudio de Bucaramanga: quince años, ¿qué cambió?'],
    [29981773, 'Revisión sistemática y metaanálisis', 'Qué tan común es la entrega sin fórmula en el mundo. La cifra más alta fue la de América del Sur, 78 %.', 'Mira cuántos estudios sostienen ese dato regional.'],
    [37105212, 'Revisión sistemática de métodos mixtos', 'Por qué ocurre: insistencia del cliente, interés económico, atención costosa o difícil, y regulación débil.', 'Cada factor es una intervención posible. Escribe una por factor.'],
    [33440609, 'Revisión narrativa', 'Qué medidas de optimización pueden aplicarse en la farmacia comunitaria.', 'Elige una que sea viable en Colombia y anota qué norma habría que cambiar para las demás.'],
  ],
  ideas: [
    ['Quince años de una norma', 'Cómo ha evolucionado la venta de antibióticos sin fórmula en Colombia desde que se restringió.', 'Revisión sistemática', 'Empieza por los estudios de Bogotá y Bucaramanga y busca todos los que haya en medio.'],
    ['Paciente simulado: ¿qué revela?', 'Qué encuentran los estudios de paciente simulado sobre antibióticos en farmacias latinoamericanas.', 'Revisión de alcance', 'Prepara una tabla con el síntoma simulado y la respuesta de la farmacia.'],
    ['Qué decir en lugar de «no»', 'Qué estrategias de comunicación reducen la entrega de antibióticos sin fórmula.', 'Revisión de la literatura', 'Busca intervenciones que midan la entrega real y no solo el conocimiento.'],
    ['PROA sin infectólogo', 'Qué resultados tienen los programas liderados por farmacéuticos en hospitales pequeños.', 'Revisión sistemática', 'Define «hospital pequeño» por número de camas.'],
    ['Días que sobran', 'Qué dicen los ensayos sobre cursos más cortos de antibióticos en infecciones frecuentes.', 'Revisión de revisiones', 'Limítate a tres infecciones o no terminarás en tres meses.'],
  ],
  busquedas: [
    ['Venta sin fórmula', '"Anti-Bacterial Agents"[Mesh] AND "Nonprescription Drugs"[Mesh] AND "Pharmacies"[Mesh]', 'antibióticos sin prescripción farmacias'],
    ['Optimización y farmacéutico', '"Antimicrobial Stewardship"[Mesh] AND "Pharmacists"[Mesh]', 'optimización de antimicrobianos'],
    ['Resistencia en Colombia', '"Drug Resistance, Bacterial"[Mesh] AND Colombia[tiab]', 'resistencia antibióticos Colombia'],
  ],
};
