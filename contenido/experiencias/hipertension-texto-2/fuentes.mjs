/**
 * Referencias comunes de la unidad 2, copiadas de PubMed el 22-dic-2026.
 * Aquí van la cita y el enlace del DOI. Cada clase dice en su comentario inicial
 * qué abrió completo, qué leyó por partes y de qué solo leyó el resumen.
 *
 * Las guías ESC 2024 y AHA/ACC 2025 no se pudieron abrir. Se citan para que la
 * persona sepa cuáles son; lo que se dice de ellas sale de KANBAY y ZENIODI.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

// Guías y artículos que las comparan
export const ESC = r('McEvoy JW, McCarthy CP, Bruno RM, Brouwers S, Canavan MD, Ceconi C, et al. 2024 ESC Guidelines for the management of elevated blood pressure and hypertension. Eur Heart J. 2024;45(38):3912-4018.', '10.1093/eurheartj/ehae178');
export const AHA = r('Jones DW, Ferdinand KC, Taler SJ, Johnson HM, Shimbo D, Abdalla M, et al. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation and Management of High Blood Pressure in Adults. Circulation. 2025;152(11):e114-e218.', '10.1161/CIR.0000000000001356');
export const KANBAY = r('Kanbay M, Copur S, Sarafidis P, Ferro CJ, Ortiz A. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM guideline for the prevention, detection, evaluation and management of high blood pressure in adults: a commentary from the European Renal Best Practice (ERBP). Nephrol Dial Transplant. 2026;41(10):1909-1918.', '10.1093/ndt/gfag055');
export const ZENIODI = r('Zeniodi ME, Tsaganos T, Menti A, Komnianou A, Kollias A, Stambolliu E. European Hypertension Guidelines: Similarities and What the Practicing Physician Should Keep in Mind. J Clin Med. 2026;15(2):859.', '10.3390/jcm15020859');

// Sistema renina-angiotensina y elección de familia
export const SPARKS = r('Sparks MA, Crowley SD, Gurley SB, Mirotsou M, Coffman TM. Classical Renin-Angiotensin system in kidney physiology. Compr Physiol. 2014;4(3):1201-28.', '10.1002/cphy.c130040');
export const STEFANSKA = r('Stefanska A, Kenyon C, Christian HC, Buckley C, Shaw I, Mullins JJ, et al. Human kidney pericytes produce renin. Kidney Int. 2016;90(6):1251-1261.', '10.1016/j.kint.2016.07.035');
export const NANBA = r('Nanba K, Blinder AR, Udager AM, Hirokawa Y, Miura T, Okuno H, et al. Double somatic mutations in CTNNB1 and GNA11 in an aldosterone-producing adenoma. Front Endocrinol (Lausanne). 2024;15:1286297.', '10.3389/fendo.2024.1286297');
export const WALD = r('Wald DS, Law M, Morris JK, Bestwick JP, Wald NJ. Combination therapy versus monotherapy in reducing blood pressure: meta-analysis on 11,000 participants from 42 trials. Am J Med. 2009;122(3):290-300.', '10.1016/j.amjmed.2008.09.038');
export const ALLHAT = r('ALLHAT Officers and Coordinators for the ALLHAT Collaborative Research Group. Major outcomes in high-risk hypertensive patients randomized to angiotensin-converting enzyme inhibitor or calcium channel blocker vs diuretic: The Antihypertensive and Lipid-Lowering Treatment to Prevent Heart Attack Trial (ALLHAT). JAMA. 2002;288(23):2981-97.', '10.1001/jama.288.23.2981');
export const ONTARGET = r('ONTARGET Investigators, Yusuf S, Teo KK, Pogue J, Dyal L, Copland I, et al. Telmisartan, ramipril, or both in patients at high risk for vascular events. N Engl J Med. 2008;358(15):1547-59.', '10.1056/NEJMoa0801317');
export const WANG = r('Wang N, Van Der Hoorn S, Pant R, Kumar A, Dhurjatic R, Haghdoost F, et al. Adverse Effects and Treatment Discontinuation of Blood Pressure-Lowering Drugs and Combinations: A Network Meta-Analysis. JAMA. 2026;335(24):2135-2145.', '10.1001/jama.2026.6214');
export const CHEN = r('Chen R, Suchard MA, Krumholz HM, Schuemie MJ, Shea S, Duke J, et al. Comparative First-Line Effectiveness and Safety of ACE (Angiotensin-Converting Enzyme) Inhibitors and Angiotensin Receptor Blockers: A Multinational Cohort Study. Hypertension. 2021;78(3):591-603.', '10.1161/HYPERTENSIONAHA.120.16667');
export const SCHMIDT = r('Schmidt M, Mansfield KE, Bhaskaran K, Nitsch D, Sørensen HT, Smeeth L, et al. Serum creatinine elevation after renin-angiotensin system blockade and long term cardiorenal risks: cohort study. BMJ. 2017;356:j791.', '10.1136/bmj.j791');

// Enalapril y su familia
export const TODD86 = r('Todd PA, Heel RC. Enalapril. A review of its pharmacodynamic and pharmacokinetic properties, and therapeutic use in hypertension and congestive heart failure. Drugs. 1986;31(3):198-248.', '10.2165/00003495-198631030-00002');
export const HERANIECA = r('Heran BS, Wong MM, Heran IK, Wright JM. Blood pressure lowering efficacy of angiotensin converting enzyme (ACE) inhibitors for primary hypertension. Cochrane Database Syst Rev. 2008;2008(4):CD003823.', '10.1002/14651858.CD003823.pub2');
export const HU = r('Hu Y, Liang L, Liu S, Kung JY, Banh HL. Angiotensin-converting enzyme inhibitor induced cough compared with placebo, and other antihypertensives: A systematic review, and network meta-analysis. J Clin Hypertens (Greenwich). 2023;25(8):661-688.', '10.1111/jch.14695');
export const VUKADINOVIC = r('Vukadinović D, Vukadinović AN, Lavall D, Laufs U, Wagenpfeil S, Böhm M. Rate of Cough During Treatment With Angiotensin-Converting Enzyme Inhibitors: A Meta-Analysis of Randomized Placebo-Controlled Trials. Clin Pharmacol Ther. 2019;105(3):652-660.', '10.1002/cpt.1018');
export const DAY = r('Day C, Mapahla L, Ribeiro M, Deetlefs M, McDougall C, Engelbrecht A, et al. Risk factors for angiotensin converting enzyme inhibitor angioedema in a South African population. Front Allergy. 2025;6:1664354.', '10.3389/falgy.2025.1664354');
export const REICHMAN = r('Reichman ME, Wernecke M, Graham DJ, Liao J, Yap J, Chillarige Y, et al. Antihypertensive drug associated angioedema: effect modification by race/ethnicity. Pharmacoepidemiol Drug Saf. 2017;26(10):1190-1196.', '10.1002/pds.4260');
export const KHALID = r('Khalid M, Nafis S. Angiotensin-Converting Enzyme (ACE) Inhibitor-Induced Angioedema Presenting After Long-Term Antihypertensive Therapy: A Case Report. Cureus. 2026;18(1):e100829.', '10.7759/cureus.100829');
export const ALOMARI = r('Al-Omari MM, Abdelah MK, Badwan AA, Jaber AM. Effect of the drug-matrix on the stability of enalapril maleate in tablet formulations. J Pharm Biomed Anal. 2001;25(5-6):893-902.', '10.1016/s0731-7085(01)00399-5');
export const LIMA = r('Lima DM, dos Santos LD, Lima EM. Stability and in vitro release profile of enalapril maleate from different commercially available tablets: possible therapeutic implications. J Pharm Biomed Anal. 2008;47(4-5):934-7.', '10.1016/j.jpba.2008.02.030');

// Losartán y su familia
export const SICA = r('Sica DA, Gehr TW, Ghosh S. Clinical pharmacokinetics of losartan. Clin Pharmacokinet. 2005;44(8):797-814.', '10.2165/00003088-200544080-00003');
export const PARK = r('Park YA, Song YB, Yee J, Yoon HY, Gwak HS. Influence of CYP2C9 Genetic Polymorphisms on the Pharmacokinetics of Losartan and Its Active Metabolite E-3174: A Systematic Review and Meta-Analysis. J Pers Med. 2021;11(7):617.', '10.3390/jpm11070617');
export const HERANARA = r('Heran BS, Wong MM, Heran IK, Wright JM. Blood pressure lowering efficacy of angiotensin receptor blockers for primary hypertension. Cochrane Database Syst Rev. 2008;2008(4):CD003822.', '10.1002/14651858.CD003822.pub2');
export const LI = r('Li EC, Heran BS, Wright JM. Angiotensin converting enzyme (ACE) inhibitors versus angiotensin receptor blockers for primary hypertension. Cochrane Database Syst Rev. 2014;2014(8):CD009096.', '10.1002/14651858.CD009096.pub2');
export const GOLDBERG = r('Goldberg AI, Dunlay MC, Sweet CS. Safety and tolerability of losartan compared with atenolol, felodipine and angiotensin converting enzyme inhibitors. J Hypertens Suppl. 1995;13(1):S77-80.', '10.1097/00004872-199507001-00012');
export const LIFE = r('Dahlöf B, Devereux RB, Kjeldsen SE, Julius S, Beevers G, de Faire U, et al. Cardiovascular morbidity and mortality in the Losartan Intervention For Endpoint reduction in hypertension study (LIFE): a randomised trial against atenolol. Lancet. 2002;359(9311):995-1003.', '10.1016/S0140-6736(02)08089-3');
export const KAMAL = r('Kamal A, Fain C, Park A, Wang P, Gonzalez-Velez E, Leffler DA, et al. Angiotensin II receptor blockers and gastrointestinal adverse events of resembling sprue-like enteropathy: a systematic review. Gastroenterol Rep (Oxf). 2019;7(3):162-167.', '10.1093/gastro/goz019');
export const KANEKO = r('Kaneko S, Matsuda K, Mizuta Y, Shiratori S, Kishi K, Nakamura A, et al. Severe spruelike enteropathy and collagenous colitis caused by olmesartan. BMC Gastroenterol. 2021;21(1):350.', '10.1186/s12876-021-01926-y');
export const VOJINOVIC = r('Vojinović A, Medarević Đ, Stanojević G, Mirković D, Mugoša S, Adamov I, et al. Development and Evaluation of 3D-Printed Losartan Potassium Tablets Using Semi-Solid Extrusion: The Effect of Geometry, Drug Loading and Superdisintegrant. Pharmaceuticals (Basel). 2025;18(10):1504.', '10.3390/ph18101504');

// Impurezas
export const RUEPP = r('Ruepp R, Frötschl R, Bream R, Filancia M, Girard T, Spinei A, et al. The EU Response to the Presence of Nitrosamine Impurities in Medicines. Front Med (Lausanne). 2021;8:782536.', '10.3389/fmed.2021.782536');
export const SEDLO = r('Sedlo I, Kolonić T, Tomić S. Presence of nitrosamine impurities in medicinal products. Arh Hig Rada Toksikol. 2021;72(1):1-5.', '10.2478/aiht-2021-72-3491');
export const WICHITNITHAD = r('Wichitnithad W, Nantaphol S, Noppakhunsomboon K, Rojsitthisak P. An update on the current status and prospects of nitrosation pathways and possible root causes of nitrosamine formation in various pharmaceuticals. Saudi Pharm J. 2023;31(2):295-311.', '10.1016/j.jsps.2022.12.010');
export const CHOURASIYA = r('Chourasiya SS, Kathuria D, Kumar V, Ranbhan KJ. Mutagenic Azido Impurities in Drug Substances: A Perspective. Ther Innov Regul Sci. 2024;58(6):1159-1171.', '10.1007/s43441-024-00675-w');
export const BACKER = r('Backer L, Kinzig M, Sörgel F, Scherf-Clavel O, Holzgrabe U. Targeted and untargeted screening for impurities in losartan tablets marketed in Germany by means of liquid chromatography/high resolution mass spectrometry. J Pharm Biomed Anal. 2024;245:116160.', '10.1016/j.jpba.2024.116160');
export const POTTEGARD = r('Pottegård A, Kristensen KB, Ernst MT, Johansen NB, Quartarolo P, Hallas J. Use of N-nitrosodimethylamine (NDMA) contaminated valsartan products and risk of cancer: Danish nationwide cohort study. BMJ. 2018;362:k3851.', '10.1136/bmj.k3851');
export const GOMM = r('Gomm W, Röthlein C, Schüssel K, Brückner G, Schröder H, Heß S, et al. N-Nitrosodimethylamine-Contaminated Valsartan and the Risk of Cancer—A Longitudinal Cohort Study Based on German Health Insurance Data. Dtsch Arztebl Int. 2021;118(21):357-362.', '10.3238/arztebl.m2021.0129');
export const AHN = r('Ahn J, Won S, Park JH, Lee HY. The medical impact of emergent banning of N-nitrosodimethylamine: contaminated antihypertensive drug. Korean J Intern Med. 2026;41(4):676-689.', '10.3904/kjim.2026.023');
export const DEVINE = r('Devine JW, Tadrous M, Hernandez I, Callaway Kim K, Rothenberger SD, Mukhopadhyay N, et al. A Retrospective Cohort Study of the 2018 Angiotensin Receptor Blocker Recalls and Subsequent Drug Shortages in Patients With Hypertension. J Am Heart Assoc. 2024;13(1):e032266.', '10.1161/JAHA.123.032266');
export const PRIETO = r('Prieto C, Evtoski Z, Pardo-Figuerez M, Hrakovsky J, Lagaron JM. Nanostructured Valsartan Microparticles with Enhanced Bioavailability Produced by High-Throughput Electrohydrodynamic Room-Temperature Atomization. Mol Pharm. 2021;18(8):2947-2958.', '10.1021/acs.molpharmaceut.1c00098');
export const GEORGE = r('George J, Tsutsumi M, Tsuchishima M. Alteration of Trace Elements during Pathogenesis of N-Nitrosodimethylamine Induced Hepatic Fibrosis. Sci Rep. 2019;9(1):708.', '10.1038/s41598-018-37516-4');

// Calcioantagonistas
export const ELLIOTT = r('Elliott WJ, Ram CV. Calcium channel blockers. J Clin Hypertens (Greenwich). 2011;13(9):687-9.', '10.1111/j.1751-7176.2011.00513.x');
export const MEREDITH = r('Meredith PA, Elliott HL. Clinical pharmacokinetics of amlodipine. Clin Pharmacokinet. 1992;22(1):22-31.', '10.2165/00003088-199222010-00003');
export const EDEMA = r('Makani H, Bangalore S, Romero J, Htyte N, Berrios RS, Makwana H, et al. Peripheral edema associated with calcium channel blockers: incidence and withdrawal rate--a meta-analysis of randomized trials. J Hypertens. 2011;29(7):1270-80.', '10.1097/HJH.0b013e3283472643');
export const EDEMASRA = r('Makani H, Bangalore S, Romero J, Wever-Pinzon O, Messerli FH. Effect of renin-angiotensin system blockade on calcium channel blocker-associated peripheral edema. Am J Med. 2011;124(2):128-35.', '10.1016/j.amjmed.2010.08.007');
export const SAVAGE = r('Savage RD, Visentin JD, Bronskill SE, Wang X, Gruneir A, Giannakeas V, et al. Evaluation of a Common Prescribing Cascade of Calcium Channel Blockers and Diuretics in Older Adults With Hypertension. JAMA Intern Med. 2020;180(5):643-651.', '10.1001/jamainternmed.2019.7087');
export const VOURI = r('Vouri SM, Jiang X, Manini TM, Solberg LM, Pepine C, Malone DC, et al. Magnitude of and Characteristics Associated With the Treatment of Calcium Channel Blocker-Induced Lower-Extremity Edema With Loop Diuretics. JAMA Netw Open. 2019;2(12):e1918425.', '10.1001/jamanetworkopen.2019.18425');
export const TRIVENI = r('Triveni MG, Rudrakshi C, Mehta DS. Amlodipine-induced gingival overgrowth. J Indian Soc Periodontol. 2009;13(3):160-3.', '10.4103/0972-124X.60231');

// Simvastatina con amlodipino
export const ZHOU = r('Zhou YT, Yu LS, Zeng S, Huang YW, Xu HM, Zhou Q. Pharmacokinetic drug-drug interactions between 1,4-dihydropyridine calcium channel blockers and statins: factors determining interaction strength and relevant clinical risk management. Ther Clin Risk Manag. 2014;10:17-26.', '10.2147/TCRM.S55512');
export const FUHRMANN = r('Fuhrmann S, Koppen A, Seeling A, Knoth H, Schröder J. Analysis of secondary care data to evaluate the clinical relevance of the drug-drug interaction between amlodipine and simvastatin. Z Evid Fortbild Qual Gesundhwes. 2019;146:21-27.', '10.1016/j.zefq.2019.06.003');
export const SCHRODER = r('Schröder J, Goltz L, Knoth H. [Medication management: Simvastatin and Amlodipin - a clinically relevant drug-interaction?]. Dtsch Med Wochenschr. 2016;141(21):1575-1577.', '10.1055/s-0042-107901');
export const STROES = r('Stroes ES, Thompson PD, Corsini A, Vladutiu GD, Raal FJ, Ray KK, et al. Statin-associated muscle symptoms: impact on statin therapy-European Atherosclerosis Society Consensus Panel Statement on Assessment, Aetiology and Management. Eur Heart J. 2015;36(17):1012-22.', '10.1093/eurheartj/ehv043');
export const NEUVONEN = r('Neuvonen PJ, Niemi M, Backman JT. Drug interactions with lipid-lowering drugs: mechanisms and clinical relevance. Clin Pharmacol Ther. 2006;80(6):565-81.', '10.1016/j.clpt.2006.09.003');
export const FRYDRYCHOWICZ = r('Frydrychowicz C, Pasieka B, Pierer M, Mueller W, Petros S, Weidhase L. Colchicine triggered severe rhabdomyolysis after long-term low-dose simvastatin therapy: a case report. J Med Case Rep. 2017;11(1):8.', '10.1186/s13256-016-1169-z');
export const NERSESJAN = r('Nersesjan V, Hansen K, Krag T, Duno M, Jeppesen TD. Palbociclib in combination with simvastatin induce severe rhabdomyolysis: a case report. BMC Neurol. 2019;19(1):247.', '10.1186/s12883-019-1490-4');
