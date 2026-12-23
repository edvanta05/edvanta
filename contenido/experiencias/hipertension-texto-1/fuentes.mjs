/**
 * Fuentes de la unidad 1 de Hipertensión, comprobadas en PubMed el 22-dic-2026.
 *
 * Texto completo: ncd, bplttc, erbp, giacona, brown, zeniodi, mccarthy, ksh, omboni, cepeda,
 *   lee, sabe, awdishu (KDIGO 2024 para farmacéuticos) y saely (guía austriaca, en alemán).
 * Las partes que se citan: parati, delpinto, feitosa. De palomino, shao, governa, kohagura, schutte,
 *   saunajoki y lei se leyeron el resumen y la figura.
 * Solo resumen: rehope, mills, hope4, gastens, kallioinen, arms, manguito, sprint, esprit, bproad, step,
 *   pure, prevent, score2, oms, ckdpc, pewsner, rasaratnam.
 *
 * Los originales de ESC 2024 (10.1093/eurheartj/ehae178) y AHA/ACC 2025
 * (10.1161/CIR.0000000000001356) no se pudieron abrir. Lo que dicen sale de revisiones que se
 * leyeron completas, varias escritas por autores de las guías.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

// Guías y revisiones de guías
export const erbp = r('Kanbay M, Copur S, Sarafidis P, Ferro CJ, Ortiz A. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM guideline for the prevention, detection, evaluation and management of high blood pressure in adults: a commentary from the European Renal Best Practice (ERBP). Nephrol Dial Transplant. 2026;41(10):1909-18.', '10.1093/ndt/gfag055');
export const giacona = r('Giacona JM, Vongpatanasin W. The 2025 AHA/ACC Hypertension Guidelines: Key Updates, Historical Context, and Clinical Implications. Curr Cardiol Rep. 2026;28(1):90.', '10.1007/s11886-026-02413-0');
export const brown = r('Brown C, Clark D, Jones DW. Updates in the 2025 AHA/ACC Hypertension Guideline. Curr Hypertens Rep. 2026;28(1).', '10.1007/s11906-026-01372-9');
export const zeniodi = r('Zeniodi ME, Tsaganos T, Menti A, Komnianou A, Kollias A, Stambolliu E. European Hypertension Guidelines: Similarities and What the Practicing Physician Should Keep in Mind. J Clin Med. 2026;15(2):859.', '10.3390/jcm15020859');
export const mccarthy = r('McCarthy CP, Bruno RM, McEvoy JW, Touyz RM. 2024 ESC Guidelines for the management of elevated blood pressure and hypertension: what is new in pharmacotherapy? Eur Heart J Cardiovasc Pharmacother. 2025;11(1):7-9.', '10.1093/ehjcvp/pvae084');
export const ksh = r("Lee EM, Cho IJ, Kang HT, Kim KI, Kim DH, Kim JH, et al. Highlights of the 2026 Korean Society of Hypertension guidelines for the management of hypertension: what's new and what has changed. Clin Hypertens. 2026;32:e31.", '10.5646/ch.2026.32.e31');
export const awdishu = r('Awdishu L, Maxson R, Gratt C, Rubenzik T, Battistella M. KDIGO 2024 clinical practice guideline on evaluation and management of chronic kidney disease: a primer on what pharmacists need to know. Am J Health Syst Pharm. 2025;82(12):660-71.', '10.1093/ajhp/zxaf044');
export const saely = r('Saely CH, Schernthaner GH, Brix JM, Klauser-Braun R, Zitt E, Drexel H, et al. [Individualizing antihypertensive therapy in diabetes mellitus. Guidelines of the Austrian Diabetes Association (Update 2026)]. Wien Klin Wochenschr. 2026;138(Suppl 4):186-95.', '10.1007/s00508-026-02719-7');

// Epidemiología y equipo
export const ncd = r('NCD Risk Factor Collaboration (NCD-RisC). Worldwide trends in hypertension prevalence and progress in treatment and control from 1990 to 2019: a pooled analysis of 1201 population-representative studies with 104 million participants. Lancet. 2021;398(10304):957-80.', '10.1016/S0140-6736(21)01330-1');
export const sabe = r('Barrera L, Gómez F, Ortega-Lenis D, Corchuelo Ojeda J, Méndez F. Prevalence, awareness, treatment and control of high blood pressure in the elderly according to the ethnic group. Colombian survey. Colomb Med (Cali). 2019;50(2):115-27.', '10.25100/cm.v50i2.4124');
export const palomino = r('Palomino KD, Molano D, Lucumí DI, Maturana Y. Hypertension in a low-income, predominantly afrocolombian city: Prevalence, awareness, treatment, control, and risk factors from a community-based screening. Biomedica. 2025;45(4):584-98.', '10.7705/biomedica.7721');
export const rehope = r('Lopez-Lopez JP, Sanchez-Martinez Y, Giraldo-Castrillon Y, Martinez-Bello D, Castañeda A, Garcia C, et al. Factors associated with uncontrolled hypertension in Santander, Colombia: baseline findings from the RE-HOPE study. J Hum Hypertens. 2026;40(1):53-9.', '10.1038/s41371-025-01094-6');
export const mills = r("Mills KT, O'Connell SS, Pan M, Obst KM, He H, He J. Role of Health Care Professionals in the Success of Blood Pressure Control Interventions in Patients With Hypertension: A Meta-Analysis. Circ Cardiovasc Qual Outcomes. 2024;17(8):e010396.", '10.1161/CIRCOUTCOMES.123.010396');
export const hope4 = r('Schwalm JD, McCready T, Lopez-Jaramillo P, Yusoff K, Attaran A, Lamelas P, et al. A community-based comprehensive intervention to reduce cardiovascular risk in hypertension (HOPE 4): a cluster-randomised controlled trial. Lancet. 2019;394(10205):1231-42.', '10.1016/S0140-6736(19)31949-X');
export const gastens = r('Gastens V, Tancredi S, Bonnan D, Kiszio B, Del Giovane C, Tsuyuki RT, et al. Pharmacist interventions to improve hypertension management among patients with diabetes: a systematic review and meta-analysis of randomized controlled trials. BMC Health Serv Res. 2025;25(1):1268.', '10.1186/s12913-025-13461-7');

// Medición
export const omboni = r('Omboni S, Bilo G, Saladini F, Di Guardo A, Palatini P, Parati G, et al. Standards for the Implementation, Analysis, Interpretation, and Reporting of 24-hour Ambulatory Blood Pressure Monitoring Recommendations of the Italian Society of Hypertension. High Blood Press Cardiovasc Prev. 2024;31(5):425-36.', '10.1007/s40292-024-00670-0');
export const cepeda = r('Cepeda M, Pham P, Shimbo D. Status of ambulatory blood pressure monitoring and home blood pressure monitoring for the diagnosis and management of hypertension in the US: an up-to-date review. Hypertens Res. 2023;46(3):620-9.', '10.1038/s41440-022-01137-2');
export const lee = r('Lee EM. When and how to use ambulatory blood pressure monitoring and home blood pressure monitoring for managing hypertension. Clin Hypertens. 2024;30(1):10.', '10.1186/s40885-024-00265-w');
export const feitosa = r('Feitosa ADM, Barroso WKS, Mion Junior D, Nobre F, Mota-Gomes MA, Jardim PCBV, et al. Brazilian Guidelines for In-office and Out-of-office Blood Pressure Measurement - 2023. Arq Bras Cardiol. 2024;121(4):e20240113.', '10.36660/abc.20240113');
export const kallioinen = r("Kallioinen N, Hill A, Horswill MS, Ward HE, Watson MO. Sources of inaccuracy in the measurement of adult patients' resting blood pressure in clinical settings: a systematic review. J Hypertens. 2017;35(3):421-41.", '10.1097/HJH.0000000000001197');
export const arms = r('Liu H, Zhao D, Sabit A, Pathiravasan CH, Ishigami J, Charleston J, et al. Arm Position and Blood Pressure Readings: The ARMS Crossover Randomized Clinical Trial. JAMA Intern Med. 2024;184(12):1436-42.', '10.1001/jamainternmed.2024.5213');
export const manguito = r('Ishigami J, Charleston J, Miller ER, Matsushita K, Appel LJ, Brady TM. Effects of Cuff Size on the Accuracy of Blood Pressure Readings: The Cuff(SZ) Randomized Crossover Trial. JAMA Intern Med. 2023;183(10):1061-8.', '10.1001/jamainternmed.2023.3264');
export const parati = r('Parati G, Pengo MF, Avolio A, Azizi M, Bothe TL, Burnier M, et al. Nocturnal blood pressure: pathophysiology, measurement and clinical implications. Position paper of the European Society of Hypertension. J Hypertens. 2025;43(8):1296-318.', '10.1097/HJH.0000000000004053');

// Riesgo y daño de órgano
export const prevent = r("Khan SS, Matsushita K, Sang Y, Ballew SH, Grams ME, Surapaneni A, et al. Development and Validation of the American Heart Association's PREVENT Equations. Circulation. 2024;149(6):430-49.", '10.1161/CIRCULATIONAHA.123.067626');
export const score2 = r('SCORE2 working group and ESC Cardiovascular risk collaboration. SCORE2 risk prediction algorithms: new models to estimate 10-year risk of cardiovascular disease in Europe. Eur Heart J. 2021;42(25):2439-54.', '10.1093/eurheartj/ehab309');
export const oms = r('WHO CVD Risk Chart Working Group. World Health Organization cardiovascular disease risk charts: revised models to estimate risk in 21 global regions. Lancet Glob Health. 2019;7(10):e1332-45.', '10.1016/S2214-109X(19)30318-3');
export const pure = r('Lopez-Lopez JP, Garcia-Pena AA, Martinez-Bello D, Gonzalez AM, Perez-Mayorga M, Muñoz Velandia OM, et al. External validation and comparison of six cardiovascular risk prediction models in the Prospective Urban Rural Epidemiology (PURE)-Colombia study. Eur J Prev Cardiol. 2025;32(7):564-72.', '10.1093/eurjpc/zwae242');
export const ckdpc = r('Writing Group for the CKD Prognosis Consortium, Grams ME, Coresh J, Matsushita K, Ballew SH, Sang Y, et al. Estimated Glomerular Filtration Rate, Albuminuria, and Adverse Outcomes: An Individual-Participant Data Meta-Analysis. JAMA. 2023;330(13):1266-77.', '10.1001/jama.2023.17002');
export const pewsner = r('Pewsner D, Jüni P, Egger M, Battaglia M, Sundström J, Bachmann LM. Accuracy of electrocardiography in diagnosis of left ventricular hypertrophy in arterial hypertension: systematic review. BMJ. 2007;335(7622):711.', '10.1136/bmj.39276.636354.AE');
export const delpinto = r('Del Pinto R, Mulè G, Vadalà M, Carollo C, Cottone S, Agabiti Rosei C, et al. Arterial Hypertension and the Hidden Disease of the Eye: Diagnostic Tools and Therapeutic Strategies. Nutrients. 2022;14(11):2200.', '10.3390/nu14112200');
export const rasaratnam = r('Rasaratnam N, Salim A, Blackberry I, Cooper ME, Magliano DJ, van Wijngaarden P, et al. Urine Albumin-Creatinine Ratio Variability in People With Type 2 Diabetes: Clinical and Research Implications. Am J Kidney Dis. 2024;84(1):8-17.e1.', '10.1053/j.ajkd.2023.12.018');

// Ensayos de metas
export const bplttc = r("Blood Pressure Lowering Treatment Trialists' Collaboration. Pharmacological blood pressure lowering for primary and secondary prevention of cardiovascular disease across different levels of blood pressure: an individual participant-level data meta-analysis. Lancet. 2021;397(10285):1625-36.", '10.1016/S0140-6736(21)00590-0');
export const sprint = r('SPRINT Research Group, Wright JT Jr, Williamson JD, Whelton PK, Snyder JK, Sink KM, et al. A Randomized Trial of Intensive versus Standard Blood-Pressure Control. N Engl J Med. 2015;373(22):2103-16.', '10.1056/NEJMoa1511939');
export const esprit = r('Liu J, Li Y, Ge J, Yan X, Zhang H, Zheng X, et al. Lowering systolic blood pressure to less than 120 mm Hg versus less than 140 mm Hg in patients with high cardiovascular risk with and without diabetes or previous stroke: an open-label, blinded-outcome, randomised trial. Lancet. 2024;404(10449):245-55.', '10.1016/S0140-6736(24)01028-6');
export const bproad = r('Bi Y, Li M, Liu Y, Li T, Lu J, Duan P, et al. Intensive Blood-Pressure Control in Patients with Type 2 Diabetes. N Engl J Med. 2025;392(12):1155-67.', '10.1056/NEJMoa2412006');
export const step = r('Zhang W, Zhang S, Deng Y, Wu S, Ren J, Sun G, et al. Trial of Intensive Blood-Pressure Control in Older Patients with Hypertension. N Engl J Med. 2021;385(14):1268-79.', '10.1056/NEJMoa2111437');
