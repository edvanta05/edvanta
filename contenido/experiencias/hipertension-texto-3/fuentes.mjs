/**
 * Fuentes de la unidad 3 de Hipertensión. Autores, revista, páginas y DOI copiados de PubMed el 22-dic-2026.
 *
 * Texto completo: cameron, brie, zeniodi, mancia, badila, saudi, minutolo, fuchs, kardalas, cpic, pathway2,
 *   pathway3, baxhtn, ishani24, hripcsak, ashraf, mannheimer, khadka, cao, akinleye, schell, rabie, ali,
 *   rodrigues, jackson, diribe.
 * Solo resumen: aha, dcp, nhanes, click, allhat, hyvet, pedersen, tiazidas, tiazidicos, asa, betabloqueadores, amilorida,
 *   life, infarto, abyss, miller, egstrup, wan, maideen, bahar, salpeter, bics, block, rehot, precision,
 *   bax24, launch, advance, kardia1, kardia2, correa, tavethia.
 *
 * Las dos guías de referencia no se pudieron abrir: la red del entorno bloquea esas editoriales. De AHA/ACC 2025
 * se leyó el resumen; de ESC 2024 (10.1093/eurheartj/ehae178), los datos de la publicación. Lo que dicen sale de
 * cinco artículos leídos completos: cameron (dos de sus autores escribieron la guía estadounidense), brie,
 * zeniodi, mancia y badila. En cada clase se cita el artículo que se leyó.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

// Guías y artículos que las explican
export const aha = r('Jones DW, Ferdinand KC, Taler SJ, Johnson HM, Shimbo D, Abdalla M, et al. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation and Management of High Blood Pressure in Adults. Hypertension. 2025;82(10):e212-e316.', '10.1161/HYP.0000000000000249');
export const cameron = r('Cameron NA, Jones DW, Khan SS, Lloyd-Jones DM. Case-Based Applications of the 2025 AHA/ACC/Multispecialty High Blood Pressure Guideline. Hypertension. 2025;82(12):2055-63.', '10.1161/HYPERTENSIONAHA.125.25913');
export const brie = r('Brie DM, Mornoș C, Popescu R, Brie AD. Fourth-Line Treatment in Resistant Hypertension After QUADRO: Comparative Evidence, Single-Pill Strategies, and Clinical Selection. J Clin Med. 2026;15(22):8811.', '10.3390/jcm15228811');
export const zeniodi = r('Zeniodi ME, Tsaganos T, Menti A, Komnianou A, Kollias A, Stambolliu E. European Hypertension Guidelines: Similarities and What the Practicing Physician Should Keep in Mind. J Clin Med. 2026;15(2):859.', '10.3390/jcm15020859');
export const mancia = r('Mancia G, Brunström M, Burnier M, Grassi G, Januszewicz A, Kjeldsen SE, et al. Rationale for the Inclusion of β-Blockers Among Major Antihypertensive Drugs in the 2023 European Society of Hypertension Guidelines. Hypertension. 2024;81(5):1021-30.', '10.1161/HYPERTENSIONAHA.124.22821');
export const badila = r('Badila E. 2024 ESC Guidelines for the management of elevated blood pressure and hypertension - How practical is it for clinical practice? Int J Cardiol Cardiovasc Risk Prev. 2024;23:200341.', '10.1016/j.ijcrp.2024.200341');
export const saudi = r('Alshammeri O, Alshehri H, Alsaif S, Alasnag M, Qaddoura F, Alqahtani F, et al. 2026 Focused Update of the Saudi Heart Association Guidelines on Best Practices in the Management of Chronic Coronary Syndromes. J Saudi Heart Assoc. 2026;38(3):4.', '10.37616/2212-5043.1516');

// Tiazidas y potasio
export const dcp = r('Ishani A, Cushman WC, Leatherman SM, Lew RA, Woods P, Glassman PA, et al. Chlorthalidone vs. Hydrochlorothiazide for Hypertension-Cardiovascular Events. N Engl J Med. 2022;387(26):2401-10.', '10.1056/NEJMoa2212270');
export const ishani24 = r('Ishani A, Hau C, Cushman WC, Leatherman SM, Lew RA, Glassman PA, et al. Chlorthalidone vs Hydrochlorothiazide for Hypertension Treatment After Myocardial Infarction or Stroke: A Secondary Analysis of a Randomized Clinical Trial. JAMA Netw Open. 2024;7(5):e2411081.', '10.1001/jamanetworkopen.2024.11081');
export const hripcsak = r('Hripcsak G, Suchard MA, Shea S, Chen R, You SC, Pratt N, et al. Comparison of Cardiovascular and Safety Outcomes of Chlorthalidone vs Hydrochlorothiazide to Treat Hypertension. JAMA Intern Med. 2020;180(4):542-51.', '10.1001/jamainternmed.2019.7454');
export const ashraf = r('Ashraf T, Chandni F, Nancy F, Devi N, Bai D, Waseem R, et al. Effectiveness of thiazide diuretics in patients with hypertension: a systematic review and meta-analysis. Ann Med Surg (Lond). 2026;88(2):1706-12.', '10.1097/MS9.0000000000004668');
export const nhanes = r('Lin Z, Li HL, Tsoi MF, Cheung BMY. Hypokalaemia associated with hydrochlorothiazide used in the treatment of hypertension in NHANES 1999-2018. J Hum Hypertens. 2023;37(5):354-62.', '10.1038/s41371-022-00704-x');
export const click = r('Agarwal R, Sinha AD, Cramer AE, Balmes-Fenwick M, Dickinson JH, Ouyang F, et al. Chlorthalidone for Hypertension in Advanced Chronic Kidney Disease. N Engl J Med. 2021;385(27):2507-19.', '10.1056/NEJMoa2110730');
export const allhat = r('ALLHAT Officers and Coordinators for the ALLHAT Collaborative Research Group. Major outcomes in high-risk hypertensive patients randomized to angiotensin-converting enzyme inhibitor or calcium channel blocker vs diuretic: The Antihypertensive and Lipid-Lowering Treatment to Prevent Heart Attack Trial (ALLHAT). JAMA. 2002;288(23):2981-97.', '10.1001/jama.288.23.2981');
export const hyvet = r('Beckett NS, Peters R, Fletcher AE, Staessen JA, Liu L, Dumitrascu D, et al. Treatment of hypertension in patients 80 years of age or older. N Engl J Med. 2008;358(18):1887-98.', '10.1056/NEJMoa0801369');
export const minutolo = r('Minutolo R, De Nicola L, Mallamaci F, Zoccali C. Thiazide diuretics are back in CKD: the case of chlorthalidone. Clin Kidney J. 2023;16(1):41-51.', '10.1093/ckj/sfac198');
export const tiazidas = r('Musini VM, Nazer M, Bassett K, Wright JM. Blood pressure-lowering efficacy of monotherapy with thiazide diuretics for primary hypertension. Cochrane Database Syst Rev. 2014;2014(5):CD003824.', '10.1002/14651858.CD003824.pub2');
export const tiazidicos = r('Olde Engberink RH, Frenkel WJ, van den Bogaard B, Brewster LM, Vogt L, van den Born BJ. Effects of thiazide-type and thiazide-like diuretics on cardiovascular events and mortality: systematic review and meta-analysis. Hypertension. 2015;65(5):1033-40.', '10.1161/HYPERTENSIONAHA.114.05122');
export const mannheimer = r('Mannheimer B, Bergh CF, Falhammar H, Calissendorff J, Skov J, Lindh JD. Association between newly initiated thiazide diuretics and hospitalization due to hyponatremia. Eur J Clin Pharmacol. 2021;77(7):1049-55.', '10.1007/s00228-020-03086-6');
export const pedersen = r('Pedersen SA, Gaist D, Schmidt SAJ, Hölmich LR, Friis S, Pottegård A. Hydrochlorothiazide use and risk of nonmelanoma skin cancer: A nationwide case-control study from Denmark. J Am Acad Dermatol. 2018;78(4):673-81.e9.', '10.1016/j.jaad.2017.11.042');
export const kardalas = r('Kardalas E, Paschou SA, Anagnostis P, Muscogiuri G, Siasos G, Vryonidou A. Hypokalemia: a clinical update. Endocr Connect. 2018;7(4):R135-46.', '10.1530/EC-18-0109');
export const schell = r('Schell E, Pathman J, Pescatore R, Bianchi PW. A Case of Thiazide-induced Hypokalemic Paralysis. Clin Pract Cases Emerg Med. 2019;3(3):211-4.', '10.5811/cpcem.2019.3.42062');

// Ahorradores de potasio y diuréticos de asa
export const pathway2 = r('Williams B, MacDonald TM, Morant S, Webb DJ, Sever P, McInnes G, et al. Spironolactone versus placebo, bisoprolol, and doxazosin to determine the optimal treatment for drug-resistant hypertension (PATHWAY-2): a randomised, double-blind, crossover trial. Lancet. 2015;386(10008):2059-68.', '10.1016/S0140-6736(15)00257-3');
export const pathway3 = r('Brown MJ, Williams B, Morant SV, Webb DJ, Caulfield MJ, Cruickshank JK, et al. Effect of amiloride, or amiloride plus hydrochlorothiazide, versus hydrochlorothiazide on glucose tolerance and blood pressure (PATHWAY-3): a parallel-group, double-blind randomised phase 4 trial. Lancet Diabetes Endocrinol. 2016;4(2):136-47.', '10.1016/S2213-8587(15)00377-0');
export const amilorida = r('Lee CJ, Ihm SH, Shin DH, Jeong JO, Kim JH, Chun KH, et al. Spironolactone vs Amiloride for Resistant Hypertension: A Randomized Clinical Trial. JAMA. 2025;333(23):2073-82.', '10.1001/jama.2025.5129');
export const diribe = r('Diribe N, Le J. Trimethoprim/Sulfamethoxazole-Induced Bradycardia, Renal Failure, AV-Node Blockers, Shock and Hyperkalemia Syndrome. Clin Pract Cases Emerg Med. 2019;3(3):282-5.', '10.5811/cpcem.2019.5.43118');
export const fuchs = r('Fuchs FD, Procianoy GS, Bottino LG, Fuchs SC, Whelton PK. Optimizing Nephron Performance: The Old, the New, and the New-Old Diuretic Therapies. Biomedicines. 2025;13(6):1413.', '10.3390/biomedicines13061413');
export const asa = r('Musini VM, Rezapour P, Wright JM, Bassett K, Jauca CD. Blood pressure-lowering efficacy of loop diuretics for primary hypertension. Cochrane Database Syst Rev. 2015;2015(5):CD003825.', '10.1002/14651858.CD003825.pub4');

// Betabloqueadores
export const cpic = r('Duarte JD, Thomas CD, Lee CR, Huddart R, Agundez JAG, Baye JF, et al. Clinical Pharmacogenetics Implementation Consortium Guideline (CPIC) for CYP2D6, ADRB1, ADRB2, ADRA2C, GRK4, and GRK5 Genotypes and Beta-Blocker Therapy. Clin Pharmacol Ther. 2024;116(4):939-47.', '10.1002/cpt.3351');
export const life = r('Dahlöf B, Devereux RB, Kjeldsen SE, Julius S, Beevers G, de Faire U, et al. Cardiovascular morbidity and mortality in the Losartan Intervention For Endpoint reduction in hypertension study (LIFE): a randomised trial against atenolol. Lancet. 2002;359(9311):995-1003.', '10.1016/S0140-6736(02)08089-3');
export const betabloqueadores = r('Wiysonge CS, Bradley HA, Volmink J, Mayosi BM, Opie LH. Beta-blockers for hypertension. Cochrane Database Syst Rev. 2017;1(1):CD002003.', '10.1002/14651858.CD002003.pub5');
export const infarto = r('Kristensen AMD, Rossello X, Atar D, Yndigegn T, Kimura T, Latini R, et al. Beta-Blockers after Myocardial Infarction with Normal Ejection Fraction. N Engl J Med. 2026;394(6):540-50.', '10.1056/NEJMoa2512686');
export const abyss = r('Silvain J, Cayla G, Ferrari E, Range G, Puymirat E, Delarche N, et al. Beta-Blocker Interruption or Continuation after Myocardial Infarction. N Engl J Med. 2024;391(14):1277-86.', '10.1056/NEJMoa2404204');
export const miller = r('Miller RR, Olson HG, Amsterdam EA, Mason DT. Propranolol-withdrawal rebound phenomenon. Exacerbation of coronary events after abrupt cessation of antianginal therapy. N Engl J Med. 1975;293(9):416-8.', '10.1056/NEJM197508282930902');
export const egstrup = r('Egstrup K. Transient myocardial ischemia after abrupt withdrawal of antianginal therapy in chronic stable angina. Am J Cardiol. 1988;61(15):1219-22.', '10.1016/0002-9149(88)91158-7');
export const wan = r('Wan SH, Koda RT, Maronde RF. Pharmacokinetics, pharmacology of atenolol and effect of renal disease. Br J Clin Pharmacol. 1979;7(6):569-74.', '10.1111/j.1365-2125.1979.tb04644.x');
export const khadka = r('Khadka B, Poudel S, Khanal K, Regmi A, Ghimire A, Shrestha S, et al. A Case of BRASH Syndrome Presenting With Refractory Hyperkalemia Requiring Intermittent Hemodialysis. Clin Case Rep. 2024;12(12):e9693.', '10.1002/ccr3.9693');
export const maideen = r('Maideen NMP, Rajkapoor B, Muthusamy S, Ramanathan S, Thangadurai SA, Sughir AA. A Review on Pharmacokinetic and Pharmacodynamic Drug Interactions of Adrenergic β-blockers with Clinically Relevant Drugs-An Overview. Curr Drug Metab. 2021;22(9):672-82.', '10.2174/1389200222666210614112529');
export const bahar = r('Bahar MA, Wang Y, Bos JHJ, Wilffert B, Hak E. Discontinuation and dose adjustment of metoprolol after metoprolol-paroxetine/fluoxetine co-prescription in Dutch elderly. Pharmacoepidemiol Drug Saf. 2018;27(6):621-9.', '10.1002/pds.4422');
export const salpeter = r('Salpeter S, Ormiston T, Salpeter E. Cardioselective beta-blockers for chronic obstructive pulmonary disease. Cochrane Database Syst Rev. 2005;2005(4):CD003566.', '10.1002/14651858.CD003566.pub2');
export const bics = r('Devereux G, Cotton S, Nath M, McMeekin N, Campbell K, Chaudhuri R, et al. Bisoprolol in Patients With Chronic Obstructive Pulmonary Disease at High Risk of Exacerbation: The BICS Randomized Clinical Trial. JAMA. 2024;332(6):462-70.', '10.1001/jama.2024.8771');
export const block = r('Dransfield MT, Voelker H, Bhatt SP, Brenner K, Casaburi R, Come CE, et al. Metoprolol for the Prevention of Acute Exacerbations of COPD. N Engl J Med. 2019;381(24):2304-14.', '10.1056/NEJMoa1908142');

// Otros antihipertensivos y moléculas nuevas
export const rehot = r('Krieger EM, Drager LF, Giorgi DMA, Pereira AC, Barreto-Filho JAS, Nogueira AR, et al. Spironolactone Versus Clonidine as a Fourth-Drug Therapy for Resistant Hypertension: The ReHOT Randomized Study (Resistant Hypertension Optimal Treatment). Hypertension. 2018;71(4):681-90.', '10.1161/HYPERTENSIONAHA.117.10662');
export const cao = r('Cao C, Lorenz ML, Sojka P, Brindle AW, Topor LS. Hypertensive Crisis in a Pediatric Patient Experiencing Clonidine Withdrawal. Case Rep Pediatr. 2022;2022:9005063.', '10.1155/2022/9005063');
export const rabie = r('Rabie M, Scalise M. Hydralazine-Induced ANCA-Associated Vasculitis With Lupus Nephritis Features and a Unique Antibody Profile. J Community Hosp Intern Med Perspect. 2025;15(4):58-60.', '10.55729/2000-9666.1517');
export const akinleye = r('Akinleye A, Jamil Y, Dogbey P. Minoxidil-Induced Pleuro-Pericardial Effusion With Tamponade. Cureus. 2023;15(10):e46416.', '10.7759/cureus.46416');
export const precision = r('Schlaich MP, Bellet M, Weber MA, Danaietash P, Bakris GL, Flack JM, et al. Dual endothelin antagonist aprocitentan for resistant hypertension (PRECISION): a multicentre, blinded, randomised, parallel-group, phase 3 trial. Lancet. 2022;400(10367):1927-37.', '10.1016/S0140-6736(22)02034-7');
export const baxhtn = r('Flack JM, Azizi M, Brown JM, Dwyer JP, Fronczek J, Jones ESW, et al. Efficacy and Safety of Baxdrostat in Uncontrolled and Resistant Hypertension. N Engl J Med. 2025;393(14):1363-74.', '10.1056/NEJMoa2507109');
export const bax24 = r('Azizi M, Brown JM, Dwyer JP, Flack JM, Jones ESW, Kurlyandskaya R, et al. Effect of baxdrostat on ambulatory blood pressure in patients with resistant hypertension (Bax24): a phase 3, randomised, double-blind, placebo-controlled trial. Lancet. 2026;407(10532):988-99.', '10.1016/S0140-6736(25)02549-8');
export const launch = r('Saxena M, Laffin L, Borghi C, Fernandez Fernandez B, Ghali JK, Kopjar B, et al. Lorundrostat in Participants With Uncontrolled Hypertension and Treatment-Resistant Hypertension: The Launch-HTN Randomized Clinical Trial. JAMA. 2025;334(5):409-18.', '10.1001/jama.2025.9413');
export const advance = r('Laffin LJ, Kopjar B, Melgaard C, Wolski K, Ibbitson J, Bhikam S, et al. Lorundrostat Efficacy and Safety in Patients with Uncontrolled Hypertension. N Engl J Med. 2025;392(18):1813-23.', '10.1056/NEJMoa2501440');
export const kardia1 = r('Bakris GL, Saxena M, Gupta A, Chalhoub F, Lee J, Stiglitz D, et al. RNA Interference With Zilebesiran for Mild to Moderate Hypertension: The KARDIA-1 Randomized Clinical Trial. JAMA. 2024;331(9):740-9.', '10.1001/jama.2024.0728');
export const kardia2 = r('Desai AS, Karns AD, Badariene J, Aswad A, Neutel JM, Kazi F, et al. Add-On Treatment With Zilebesiran for Inadequately Controlled Hypertension: The KARDIA-2 Randomized Clinical Trial. JAMA. 2025;334(1):46-55.', '10.1001/jama.2025.6681');
export const correa = r('Corrêa LMA, Mazur GR, Santiago CBG, Barbosa AA, Dutra Júnior IF, de Santana GC, et al. Zilebesiran in Hypertension: Reversibility, Acute Illness, and Therapeutic Flexibility. Am J Cardiovasc Drugs. 2026;26(6):679-87.', '10.1007/s40256-026-00823-7');
export const tavethia = r('Tavethia J, Shivanne Gowda D, Mehta S, Kaur B, Ghay P, Ghay S, et al. Emerging therapeutics in hypertension: Evidence, clinical readiness, and implementation. Curr Probl Cardiol. 2027;52(1):103470.', '10.1016/j.cpcardiol.2026.103470');
export const ali = r('Ali AR, Hu L. Baxdrostat (Baxfendy), a first-in-class aldosterone synthase inhibitor approved for adults with uncontrolled hypertension. Med Chem Res. 2026;35(11):2109-13.', '10.1007/s00044-026-03620-8');
export const rodrigues = r('Rodrigues CIS, Moura AF, Bezerra R. Baxdrostat for uncontrolled and resistant hypertension: are we ready to change clinical practice? J Bras Nefrol. 2026;48(4):e20260224.', '10.1590/2175-8239-JBN-2026-0224en');
export const jackson = r('Jackson GG, Luther JM, Alexander MR. New Drugs on the Horizon for Hypertension. Adv Kidney Dis Health. 2026;33(4):327-35.', '10.1053/j.akdh.2026.02.005');
