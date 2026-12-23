/**
 * Fuentes de la unidad 5 del Curso de Farmacoterapia de la Hipertensión Arterial (clases 27 a 33).
 *
 * Los datos de cada cita se copiaron de PubMed el 23-dic-2026.
 *
 * TEXTO COMPLETO (al menos las partes que se citan): Gastens 2025, Matsumoto 2024, Londoño 2021,
 * Burnier 2025, Pathak 2022, Tucker 2017, Goupil 2025 (guía de Hypertension Canada), Ayach 2014,
 * Kusunoki 2025, Valdés 2022 y Atallah 2026 (HEARTS), Kunitsu 2022 y 2026, Harężlak 2022, Villa 2014,
 * Lapi 2013, Nunes 2026 (ISBD), Pilarski 2026, Parfitt 2021, Lomeli-Silva 2024,
 * Machado-Alba 2016, Ruiz-Garzón 2019, MacIntyre 2022, Bermon 2021 y los artículos de caso de donde salen las imágenes.
 *
 * SOLO EL RESUMEN DE PUBMED: López-López 2026 (JAMA), Sugita 2026, Amariles 2012, Machado-Duque 2015,
 * Burnier y Egan 2019, Parati 2021, Mackenzie 2022 (TIME), Choudhry 2018, Redfern 2024, Hedegaard 2016,
 * Neal 2021, Huynh 2023, Valladales-Restrepo 2026, Campbell 2018, Calvo 2025, Ruschitzka 2017,
 * Juurlink 2004, Bisogni 2016, Watson 2023, Hazell 2006, Moreno-Mattar 2019 y la guía AHA/ACC 2025.
 *
 * NO SE ABRIÓ: el texto de la guía ESC 2024. Lo que se dice de las guías sale de artículos leídos
 * completos que las resumen (Zeniodi 2026, Giacona 2026, Cameron 2025, Badila 2024).
 *
 * NORMAS COLOMBIANAS leídas en el texto oficial de minsalud.gov.co: Decreto 780 de 2016 y
 * Resolución 1403 de 2007 con su manual. La página del INVIMA no abrió desde el entorno de trabajo.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

// Normas y documentos oficiales
export const decreto780 = {
  cita: 'Ministerio de Salud y Protección Social. Decreto 780 de 2016, Único Reglamentario del Sector Salud. Parte 5, título 3, capítulo 10: servicio farmacéutico. Bogotá.',
  url: 'https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ/decreto-780-unico-modificado-2016.pdf',
};
export const res1403 = {
  cita: 'Ministerio de la Protección Social. Resolución 1403 de 2007, por la cual se determina el Modelo de Gestión del Servicio Farmacéutico y se adopta el Manual de Condiciones Esenciales y Procedimientos. Bogotá.',
  url: 'https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ/Resoluci%C3%B3n_1403_de_2007.pdf',
};
export const ichE2D = {
  cita: 'International Council for Harmonisation. E2D: Post-approval safety data management. Definitions and standards for expedited reporting. Ginebra: ICH; 2003.',
  url: 'https://database.ich.org/sites/default/files/E2D_Guideline.pdf',
};

// Ya citadas en las unidades 1 a 3
export const giacona = r('Giacona JM, Vongpatanasin W. The 2025 AHA/ACC Hypertension Guidelines: Key Updates, Historical Context, and Clinical Implications. Curr Cardiol Rep. 2026;28(1):90.', '10.1007/s11886-026-02413-0');
export const zeniodi = r('Zeniodi ME, Tsaganos T, Menti A, Komnianou A, Kollias A, Stambolliu E. European Hypertension Guidelines: Similarities and What the Practicing Physician Should Keep in Mind. J Clin Med. 2026;15(2):859.', '10.3390/jcm15020859');
export const awdishu = r('Awdishu L, Maxson R, Gratt C, Rubenzik T, Battistella M. KDIGO 2024 clinical practice guideline on evaluation and management of chronic kidney disease: a primer on what pharmacists need to know. Am J Health Syst Pharm. 2025;82(12):660-71.', '10.1093/ajhp/zxaf044');
export const erbp = r('Kanbay M, Copur S, Sarafidis P, Ferro CJ, Ortiz A. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM guideline for the prevention, detection, evaluation and management of high blood pressure in adults: a commentary from the European Renal Best Practice (ERBP). Nephrol Dial Transplant. 2026;41(10):1909-18.', '10.1093/ndt/gfag055');
export const mills = r("Mills KT, O'Connell SS, Pan M, Obst KM, He H, He J. Role of Health Care Professionals in the Success of Blood Pressure Control Interventions in Patients With Hypertension: A Meta-Analysis. Circ Cardiovasc Qual Outcomes. 2024;17(8):e010396.", '10.1161/CIRCOUTCOMES.123.010396');
export const hope4 = r('Schwalm JD, McCready T, Lopez-Jaramillo P, Yusoff K, Attaran A, Lamelas P, et al. A community-based comprehensive intervention to reduce cardiovascular risk in hypertension (HOPE 4): a cluster-randomised controlled trial. Lancet. 2019;394(10205):1231-42.', '10.1016/S0140-6736(19)31949-X');
export const omboni = r('Omboni S, Bilo G, Saladini F, Di Guardo A, Palatini P, Parati G, et al. Standards for the Implementation, Analysis, Interpretation, and Reporting of 24-hour Ambulatory Blood Pressure Monitoring Recommendations of the Italian Society of Hypertension. High Blood Press Cardiovasc Prev. 2024;31(5):425-36.', '10.1007/s40292-024-00670-0');
export const cepeda = r('Cepeda M, Pham P, Shimbo D. Status of ambulatory blood pressure monitoring and home blood pressure monitoring for the diagnosis and management of hypertension in the US: an up-to-date review. Hypertens Res. 2023;46(3):620-9.', '10.1038/s41440-022-01137-2');
export const lee = r('Lee EM. When and how to use ambulatory blood pressure monitoring and home blood pressure monitoring for managing hypertension. Clin Hypertens. 2024;30(1):10.', '10.1186/s40885-024-00265-w');
export const feitosa = r('Feitosa ADM, Barroso WKS, Mion Junior D, Nobre F, Mota-Gomes MA, Jardim PCBV, et al. Brazilian Guidelines for In-office and Out-of-office Blood Pressure Measurement - 2023. Arq Bras Cardiol. 2024;121(4):e20240113.', '10.36660/abc.20240113');
export const aha = r('Jones DW, Ferdinand KC, Taler SJ, Johnson HM, Shimbo D, Abdalla M, et al. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation and Management of High Blood Pressure in Adults. Hypertension. 2025;82(10):e212-e316.', '10.1161/HYP.0000000000000249');
export const cameron = r('Cameron NA, Jones DW, Khan SS, Lloyd-Jones DM. Case-Based Applications of the 2025 AHA/ACC/Multispecialty High Blood Pressure Guideline. Hypertension. 2025;82(12):2055-63.', '10.1161/HYPERTENSIONAHA.125.25913');
export const mannheimer = r('Mannheimer B, Bergh CF, Falhammar H, Calissendorff J, Skov J, Lindh JD. Association between newly initiated thiazide diuretics and hospitalization due to hyponatremia. Eur J Clin Pharmacol. 2021;77(7):1049-55.', '10.1007/s00228-020-03086-6');
export const schmidt = r('Schmidt M, Mansfield KE, Bhaskaran K, Nitsch D, Sørensen HT, Smeeth L, et al. Serum creatinine elevation after renin-angiotensin system blockade and long term cardiorenal risks: cohort study. BMJ. 2017;356:j791.', '10.1136/bmj.j791');

// Equipo y servicio farmacéutico (clase 27)
export const jamacol = r('Lopez-Lopez JP, Duncan J, Chen J, Mills KT, Ferguson T, Reyes M, et al. Implementation of Single-Pill Combination Therapy Through Team-Based Care for Hypertension Control in Resource-Constrained Settings: A Cluster Randomized Clinical Trial. JAMA. 2026.', '10.1001/jama.2026.24169');
export const gastens = r('Gastens V, Tancredi S, Kiszio B, Del Giovane C, Tsuyuki RT, Paradis G, et al. Pharmacists delivering hypertension care services: a systematic review and meta-analysis of randomized controlled trials. Front Cardiovasc Med. 2025;12:1477729.', '10.3389/fcvm.2025.1477729');
export const matsumoto = r('Matsumoto N, Nakai T, Sakakibara M, Aimiya Y, Sugiura S, Lee JK, et al. Remote follow-up by pharmacists for blood pressure control in patients with hypertension: a systematic review and a meta-analysis of randomized controlled trials. Sci Rep. 2024;14(1):2535.', '10.1038/s41598-024-52894-8');
export const telefarmacia = r('Sugita H, Sato MT, Yamaji N, Maeda M, Ichimura T, Sunaga T, et al. Clinical effectiveness of telepharmacy services in patients with non-communicable diseases in ambulatory care settings. Cochrane Database Syst Rev. 2026;6(6):CD015136.', '10.1002/14651858.CD015136.pub2');
export const emdader = r('Amariles P, Sabater-Hernández D, García-Jiménez E, Rodríguez-Chamorro MÁ, Prats-Más R, Marín-Magán F, et al. Effectiveness of Dader Method for pharmaceutical care on control of blood pressure and total cholesterol in outpatients with cardiovascular disease or cardiovascular risk: EMDADER-CV randomized controlled trial. J Manag Care Pharm. 2012;18(4):311-23.', '10.18553/jmcp.2012.18.4.311');
export const inercia = r('Machado-Duque ME, Ramírez-Valencia DM, Medina-Morales DA, Machado-Alba JE. Effectiveness and clinical inertia in the management of hypertension in patients in Colombia. J Am Soc Hypertens. 2015;9(11):878-84.', '10.1016/j.jash.2015.08.011');
export const medellin = r('Londoño Agudelo E, Pérez Ospina V, Battaglioli T, Taborda Pérez C, Gómez-Arias R, Van der Stuyft P. Gaps in hypertension care and control: a population-based study in low-income urban Medellin, Colombia. Trop Med Int Health. 2021;26(8):895-907.', '10.1111/tmi.13599');

// Adherencia (clase 28)
export const poulter = r('Poulter NR, Borghi C, Parati G, Pathak A, Toli D, Williams B, et al. Medication adherence in hypertension. J Hypertens. 2020;38(4):579-87.', '10.1097/HJH.0000000000002294');
export const burnierEgan = r('Burnier M, Egan BM. Adherence in Hypertension. Circ Res. 2019;124(7):1124-40.', '10.1161/CIRCRESAHA.118.313220');
export const lane = r('Lane D, Lawson A, Burns A, Azizi M, Burnier M, Jones DJL, et al. Nonadherence in Hypertension: How to Develop and Implement Chemical Adherence Testing. Hypertension. 2022;79(1):12-23.', '10.1161/HYPERTENSIONAHA.121.17596');
export const burnier25 = r('Burnier M, Azizi M, Magne J, Prejbisz A, Cunha V, Gupta P, et al. Patient perceptions, motivations and barriers to treatment adherence in hypertension: results of a questionnaire-based survey in five European countries. Blood Press. 2025;34(1):2513434.', '10.1080/08037051.2025.2513434');
export const perera = r('Perera S, Gallagher BD. Medication Non-Adherence in Resistant Hypertension: Detection, Drivers, and Practical Solutions. Curr Cardiol Rep. 2026;28(1).', '10.1007/s11886-026-02410-3');
export const pathak = r('Pathak A, Poulter NR, Kavanagh M, Kreutz R, Burnier M. Improving the Management of Hypertension by Tackling Awareness, Adherence, and Clinical Inertia: A Symposium Report. Am J Cardiovasc Drugs. 2022;22(3):251-61.', '10.1007/s40256-021-00505-6');
export const spc = r('Parati G, Kjeldsen S, Coca A, Cushman WC, Wang J. Adherence to Single-Pill Versus Free-Equivalent Combination Therapy in Hypertension: A Systematic Review and Meta-Analysis. Hypertension. 2021;77(2):692-705.', '10.1161/HYPERTENSIONAHA.120.15781');
export const time = r('Mackenzie IS, Rogers A, Poulter NR, Williams B, Brown MJ, Webb DJ, et al. Cardiovascular outcomes in adults with hypertension with evening versus morning dosing of usual antihypertensives in the UK (TIME study): a prospective, randomised, open-label, blinded-endpoint clinical trial. Lancet. 2022;400(10361):1417-25.', '10.1016/S0140-6736(22)01786-X');
export const stic = r('Choudhry NK, Isaac T, Lauffenburger JC, Gopalakrishnan C, Lee M, Vachon A, et al. Effect of a Remotely Delivered Tailored Multicomponent Approach to Enhance Medication Taking for Patients With Hyperlipidemia, Hypertension, and Diabetes: The STIC2IT Cluster Randomized Clinical Trial. JAMA Intern Med. 2018;178(9):1182-9.', '10.1001/jamainternmed.2018.3189');
export const sms = r('Redfern J, Tu Q, Hyun K, Hollings MA, Hafiz N, Zwack C, et al. Mobile phone text messaging for medication adherence in secondary prevention of cardiovascular disease. Cochrane Database Syst Rev. 2024;3(3):CD011851.', '10.1002/14651858.CD011851.pub3');
export const txt2heart = r('Bermon A, Uribe AF, Pérez-Rivero PF, Prieto-Merino D, Saaibi JF, Silva FA, et al. Efficacy and Safety of Text Messages Targeting Adherence to Cardiovascular Medications in Secondary Prevention: TXT2HEART Colombia Randomized Controlled Trial. JMIR Mhealth Uhealth. 2021;9(7):e25548.', '10.2196/25548');
export const parra = r('Parra DI, Guevara SLR, Rojas LZ. \'Teaching: individual\' to improve adherence in hypertension and type 2 diabetes. Br J Community Nurs. 2021;26(2):84-91.', '10.12968/bjcn.2021.26.2.84');
export const guzman = r('Guzman-Tordecilla DN, Bernal García A, Rodríguez I. Interventions to increase the pharmacological adherence on arterial hypertension in Latin America: a systematic review. Int J Public Health. 2020;65(1):55-64.', '10.1007/s00038-019-01317-x');
export const hedegaard = r('Hedegaard U, Hallas J, Ravn-Nielsen LV, Kjeldsen LJ. Process- and patient-reported outcomes of a multifaceted medication adherence intervention for hypertensive patients in secondary care. Res Social Adm Pharm. 2016;12(2):302-18.', '10.1016/j.sapharm.2015.05.006');
export const blister = r('Inoue T, Kobayashi H. Ileal Perforation Caused by the Accidental Ingestion of a Press-Through Package in an Elderly Patient With Dementia: A Case Report. Cureus. 2026;18(8):e114270.', '10.7759/cureus.114270');
export const sensor = r('Frias J, Virdi N, Raja P, Kim Y, Savage G, Osterberg L. Effectiveness of Digital Medicines to Improve Clinical Outcomes in Patients with Uncontrolled Hypertension and Type 2 Diabetes: Prospective, Open-Label, Cluster-Randomized Pilot Clinical Trial. J Med Internet Res. 2017;19(7):e246.', '10.2196/jmir.7833');

// Educación (clase 29)
export const tucker = r('Tucker KL, Sheppard JP, Stevens R, Bosworth HB, Bove A, Bray EP, et al. Self-monitoring of blood pressure in hypertension: A systematic review and individual patient data meta-analysis. PLoS Med. 2017;14(9):e1002389.', '10.1371/journal.pmed.1002389');
export const canada = r('Goupil R, Tsuyuki RT, Santesso N, Terenzi KA, Habert J, Cheng G, et al. Hypertension Canada guideline for the diagnosis and treatment of hypertension in adults in primary care. CMAJ. 2025;197(20):E549-E564.', '10.1503/cmaj.241770');
export const ssass = r('Neal B, Wu Y, Feng X, Zhang R, Zhang Y, Shi J, et al. Effect of Salt Substitution on Cardiovascular Events and Death. N Engl J Med. 2021;385(12):1067-77.', '10.1056/NEJMoa2105675');
export const huang = r('Huang L, Trieu K, Yoshimura S, Neal B, Woodward M, Campbell NRC, et al. Effect of dose and duration of reduction in dietary sodium on blood pressure levels: systematic review and meta-analysis of randomised trials. BMJ. 2020;368:m315.', '10.1136/bmj.m315');
export const filippini = r('Filippini T, Malavolti M, Whelton PK, Naska A, Orsini N, Vinceti M. Blood Pressure Effects of Sodium Reduction: Dose-Response Meta-Analysis of Experimental Studies. Circulation. 2021;143(16):1542-67.', '10.1161/CIRCULATIONAHA.120.050371');
export const dieta = r('Aljuraiban GS, Gibson R, Chan DS, Van Horn L, Chan Q. The Role of Diet in the Prevention of Hypertension and Management of Blood Pressure: An Umbrella Review of Meta-Analyses of Interventional and Observational Studies. Adv Nutr. 2024;15(1):100123.', '10.1016/j.advnut.2023.09.011');
export const ayach = r('Ayach T, Nappo RW, Paugh-Miller JL, Ross EA. Life-threatening hyperkalemia in a patient with normal renal function. Clin Kidney J. 2014;7(1):49-52.', '10.1093/ckj/sft151');
export const sustituto = r('Kusunoki M, Fujihara T, Ishida R, Yamamori Y. Hyperkalemia Caused by Potassium-Enriched Salt in a Hospitalized Patient. Cureus. 2025;17(6):e86704.', '10.7759/cureus.86704');
export const papa = r('Hunt AE, Crawford A, Newman G, Area SA. Hyperkalemic Periodic Paralysis Secondary to End-Stage Renal Disease and Excess Potato Consumption. Cureus. 2024;16(3):e57321.', '10.7759/cureus.57321');
export const pictogramas = r('Gutierrez MM, Patikorn C, Anantachoti P. Evaluation of pharmaceutical pictogram comprehension among adults in the Philippines. J Pharm Policy Pract. 2022;15(1):30.', '10.1186/s40545-022-00426-y');

// Seguimiento e indicadores (clase 30)
export const vietnam = r('Huynh BH, Nathisuwan S, Tragulpiankit P, Nguyen VD, Huynh NH, Vu TLA, et al. Drug-Related Problems and Pharmacists\' Interventions in Hypertensive Outpatients: A Multicenter Prospective Study in 3 Vietnamese Hospitals. J Pharm Technol. 2023;39(6):259-68.', '10.1177/87551225231199358');
export const valladales = r('Valladales-Restrepo LF, Delgado-Araujo AC, Oyuela-Gutiérrez MC, López-Rincón JA, Gaviria-Mendoza A, Machado-Duque ME, et al. Pharmacotherapeutic Monitoring and Drug-Related Problems in a Group of Patients From Colombia: Cross-Sectional Study, 2023-2024. Pharmacoepidemiol Drug Saf. 2026;35(4):e70366.', '10.1002/pds.70366');
export const unas = r('Al Houri H, Al-Tarcheh H, Zghaier O, Salloum S, Haj Ibrahim A, Kouli M. Amlodipine as a Suggested Cause of Yellow Nail Syndrome: A Case Report. Cureus. 2022;14(9):e29396.', '10.7759/cureus.29396');
export const pancreatitis = r('Anwar SM, Aqsa A, Shaukat R. Losartan-induced Pancreatitis. Cureus. 2019;11(11):e6253.', '10.7759/cureus.6253');
export const campbell = r('Campbell NRC, Ordunez P, DiPette DJ, Giraldo GP, Angell SY, Jaffe MG, et al. Monitoring and evaluation framework for hypertension programs. A collaboration between the Pan American Health Organization and World Hypertension League. J Clin Hypertens (Greenwich). 2018;20(6):984-90.', '10.1111/jch.13307');
export const cuba = r('Valdés González Y, Morejón Giraldoni A, Pérez Perea L, Jiménez Chiquet A, López Lima C, Campbell N, et al. [The HEARTS Initiative in Cuba: experience of five years of implementation]. Rev Panam Salud Publica. 2022;46:e176.', '10.26633/RPSP.2022.176');
export const rdominicana = r('Atallah V, de la Rosa A, Franco V, Batista V. [HEARTS best practices in the Dominican Republic]. Rev Panam Salud Publica. 2026;50:e81.', '10.26633/RPSP.2026.81');

// Interacciones (clase 31)
export const lapi = r('Lapi F, Azoulay L, Yin H, Nessim SJ, Suissa S. Concurrent use of diuretics, angiotensin converting enzyme inhibitors, and angiotensin receptor blockers with non-steroidal anti-inflammatory drugs and risk of acute kidney injury: nested case-control study. BMJ. 2013;346:e8525.', '10.1136/bmj.e8525');
export const calvo = r('Calvo DM, Saiz LC, Leache L, Celaya MC, Gutiérrez-Valencia M. Acute kidney injury and morbi-mortality associated with "triple whammy" combination: Systematic review and meta-analysis. Br J Clin Pharmacol. 2025;91(11):3031-41.', '10.1002/bcp.70263');
export const kunitsu26 = r('Kunitsu Y, Abe R, Ikuta K, Hira D, Nakagawa S, Tsuda M, et al. Drug-specific risks of acute kidney injury associated with triple whammy therapy: a nationwide self-controlled case series study in Japan. J Pharm Health Care Sci. 2026;12(1).', '10.1186/s40780-026-00560-8');
export const kunitsu22 = r('Kunitsu Y, Hira D, Morikochi A, Ueda T, Isono T, Morita SY, et al. Time until onset of acute kidney injury by combination therapy with "Triple Whammy" drugs obtained from Japanese Adverse Drug Event Report database. PLoS One. 2022;17(2):e0263682.', '10.1371/journal.pone.0263682');
export const harezlak = r('Harężlak T, Religioni U, Szymański FM, Hering D, Barańska A, Neumann-Podczaska A, et al. Drug Interactions Affecting Kidney Function: Beware of Health Threats from Triple Whammy. Adv Ther. 2022;39(1):140-7.', '10.1007/s12325-021-01939-9');
export const precision = r('Ruschitzka F, Borer JS, Krum H, Flammer AJ, Yeomans ND, Libby P, et al. Differential blood pressure effects of ibuprofen, naproxen, and celecoxib in patients with arthritis: the PRECISION-ABPM (Prospective Randomized Evaluation of Celecoxib Integrated Safety Versus Ibuprofen or Naproxen Ambulatory Blood Pressure Measurement) Trial. Eur Heart J. 2017;38(44):3282-92.', '10.1093/eurheartj/ehx508');
export const villa = r('Villa J, Cano A, Franco D, Monsalve M, Hincapié J, Amariles P. [Clinical relevance of drug interactions between nonsteroidal antiinflammatory drugs (NSAIDs) and antihypertensives]. Aten Primaria. 2014;46(9):464-74.', '10.1016/j.aprim.2013.11.010');
export const pathbp = r('MacIntyre IM, Turtle EJ, Farrah TE, Graham C, Dear JW, Webb DJ, et al. Regular Acetaminophen Use and Blood Pressure in People With Hypertension: The PATH-BP Trial. Circulation. 2022;145(6):416-23.', '10.1161/CIRCULATIONAHA.121.056015');
export const topicos = r('Lim CC, Ang ATW, Kadir HBA, Lee PH, Goh BQ, Harikrishnan S, et al. Short-Course Systemic and Topical Non-Steroidal Anti-Inflammatory Drugs: Impact on Adverse Renal Events in Older Adults with Co-Morbid Disease. Drugs Aging. 2021;38(2):147-56.', '10.1007/s40266-020-00824-4');
export const diasEnfermo = r('Watson KE, Dhaliwal K, Robertshaw S, Verdin N, Benterud E, Lamont N, et al. Consensus Recommendations for Sick Day Medication Guidance for People With Diabetes, Kidney, or Cardiovascular Disease: A Modified Delphi Process. Am J Kidney Dis. 2023;81(5):564-74.', '10.1053/j.ajkd.2022.10.012');
export const diasEvidencia = r('Watson KE, Dhaliwal K, McMurtry E, Donald T, Lamont N, Benterud E, et al. Sick Day Medication Guidance for People With Diabetes, Kidney Disease, or Cardiovascular Disease: A Systematic Scoping Review. Kidney Med. 2022;4(9):100491.', '10.1016/j.xkme.2022.100491');
export const juurlink = r('Juurlink DN, Mamdani MM, Kopp A, Rochon PA, Shulman KI, Redelmeier DA. Drug-induced lithium toxicity in the elderly: a population-based study. J Am Geriatr Soc. 2004;52(5):794-8.', '10.1111/j.1532-5415.2004.52221.x');
export const bisogni = r('Bisogni V, Rossitto G, Reghin F, Padrini R, Rossi GP. Antihypertensive therapy in patients on chronic lithium treatment for bipolar disorders. J Hypertens. 2016;34(1):20-8.', '10.1097/HJH.0000000000000758');
export const isbd = r('Nunes PV, Olagunju AT, Zittema D, Dhyani A, Fu L, Chen P, et al. Towards a Safe and Effective Lithium Therapeutic Range for Older Adults With Bipolar Disorder: An ISBD Task Force Systematic Review. Bipolar Disord. 2026;28(5):e70151.', '10.1111/bdi.70151');
export const pilarski = r('Pilarski B, Florek S, Suchodolski A, Szulik M, Pudlo R. Psychopharmacological Treatment in Patients with Heart Failure: A Narrative Review of Mood Stabilizers and Antipsychotics. Brain Sci. 2026;16(5).', '10.3390/brainsci16050452');
export const parfitt = r('Parfitt C, Duff CJ, Scargill J, Green L, Holland D, Heald AH, et al. Serum lithium test requesting across three UK regions: an evaluation of adherence to monitoring guidelines. BMC Psychiatry. 2021;21(1):32.', '10.1186/s12888-020-03023-y');
export const dialisis = r('Rijal SS, Oke I, Shrestha B. Arrhythmia With Lithium Toxicity Requiring Urgent Dialysis: A Case Report. Cureus. 2022;14(1):e21427.', '10.7759/cureus.21427');
export const nabumetona = r('Hower MR, Agud H, Padala PR. Severe Lithium Toxicity Following Concurrent Lithium and Nabumetone Use in a Patient With Bipolar I Disorder: A Case Report. Cureus. 2026;18(7):e112142.', '10.7759/cureus.112142');
export const bennett = r('Bennett WM. Drug interactions and consequences of sodium restriction. Am J Clin Nutr. 1997;65(2 Suppl):678S-681S.', '10.1093/ajcn/65.2.678S');
export const decongestivos = r('Chan JJ, Chan M, Wright JM. Effect of adrenergic agonist oral decongestants on blood pressure. Cochrane Database Syst Rev. 2025;3(3):CD007895.', '10.1002/14651858.CD007895.pub3');
export const nefritis = r('Yoshida N, Suzuki Y, Hitaka M, Yamazaki K, Ohashi Y. Interstitial Nephritis Induced by Repeated Nonsteroidal Anti-inflammatory Drugs (NSAIDs) Use for Persistent Fever: A Case Report. Cureus. 2025;17(7):e87304.', '10.7759/cureus.87304');

// Farmacovigilancia (clase 32)
export const hazell = r('Hazell L, Shakir SA. Under-reporting of adverse drug reactions : a systematic review. Drug Saf. 2006;29(5):385-96.', '10.2165/00002018-200629050-00003');
export const moreno = r('Moreno-Mattar O, Ramírez R, Alvarado A, Sierra F, Guzmán J. Report of Adverse Events in Colombia: A Successful Case. Curr Drug Saf. 2019;14(1):53-6.', '10.2174/1574886313666181109150648');
export const machadoalba = r('Machado-Alba JE, Londoño-Builes MJ, Echeverri-Cataño LF, Ochoa-Orozco SA. Adverse drug reactions in Colombian patients, 2007-2013: Analysis of population databases. Biomedica. 2016;36(1):59-66.', '10.7705/biomedica.v36i1.2781');
export const ruizgarzon = r('Ruiz-Garzon JA, Rojas-Velandia CA, Calderon-Ospina CA. Drug Therapeutic Failures as a Cause of Admission to an Intensive Care Unit at a University Hospital. J Res Pharm Pract. 2019;8(3):168-72.', '10.4103/jrpp.JRPP_18_69');
export const rydberg = r('Rydberg DM, Mejyr S, Loikas D, Schenck-Gustafsson K, von Euler M, Malmström RE. Sex differences in spontaneous reports on adverse drug events for common antihypertensive drugs. Eur J Clin Pharmacol. 2018;74(9):1165-73.', '10.1007/s00228-018-2480-y');
export const vargasneri = r('Vargas-Neri JL, Caro-Rojas A, Castañeda-Hernández G, Cuello-Meza CC, Duarte B, Fontana D, et al. Strengthening Pharmacovigilance in Latin America: Multidisciplinary Insights from Two ISoP Latin American Chapter Symposia. Drug Saf. 2026;49(8):871-82.', '10.1007/s40264-026-01662-w');
export const lomeli = r('Lomeli-Silva A, Contreras-Salinas H, Barajas-Virgen MY, Romero-Lopez MS, Rodríguez-Herrera LY. Harmonization of individual case safety reports transmission requirements among PAHO reference authorities: a review of their current regulation. Ther Adv Drug Saf. 2024;15:20420986241228119.', '10.1177/20420986241228119');
export const candesartan = r('Iijima K, Mima Y. Candesartan-Associated Lichenoid Drug Eruption. Cureus. 2025;17(6):e85920.', '10.7759/cureus.85920');
export const pseudolinfoma = r('Chavez M, Goldenberg A, Kuraitis D. Hydrochlorothiazide-associated cutaneous pseudolymphoma. JAAD Case Rep. 2025;66:124-6.', '10.1016/j.jdcr.2025.09.034');

// Caso integrador (clase 33)
export const retina = r('Zhang X, Peng L, Xie Q, Wu Q, Sheng X. Hypertensive Retinopathy Secondary to Anlotinib Treatment. Front Pharmacol. 2020;11:843.', '10.3389/fphar.2020.00843');
export const seudolinfoma = r("O'Reilly JM, Kirwin DS, Frantz T, Shrivastava V. A Rare Presentation of Amlodipine-Induced B-Cell Pseudolymphoma: Case Report and Discussion. Cureus. 2025;17(1):e78140.", '10.7759/cureus.78140');
