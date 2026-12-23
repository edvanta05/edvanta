/**
 * Fuentes de las cuatro fichas. Citas y DOI comprobados en PubMed el 22 y el 23-dic-2026.
 *
 * Texto completo: Awdishu 2025 (KDIGO 2024 para farmacéuticos), Kanbay 2026, Zeniodi 2026, Minutolo 2023,
 *   Mannheimer 2021, TIME 2022, Craciun 2026 (la parte de sacubitrilo), Zhou 2014, Ruepp 2021 y los informes de caso:
 *   Hemachandra, Naseem, Chen CY, Wei, Van Oosbree, Rodrigues, Pera, Pirzada, Muhammad Hafiz, Chen EJ, Gunter, Parga,
 *   Takahashi y Durai. También Kunitsu 2025.
 * Solo el resumen: todas las demás.
 *
 * NO se pudieron abrir: las fichas técnicas de los laboratorios, la consulta del INVIMA, LactMed ni los originales de
 *   las guías ESC 2024 y AHA/ACC 2025. Lo que dicen las guías se toma de Kanbay y Zeniodi. Las dosis que vienen de la
 *   ficha técnica se atribuyen, dentro de cada clase, a la monografía del vademécum del sitio.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

// Guías y revisiones generales
export const KANBAY = r('Kanbay M, Copur S, Sarafidis P, Ferro CJ, Ortiz A. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM guideline for the prevention, detection, evaluation and management of high blood pressure in adults: a commentary from the European Renal Best Practice (ERBP). Nephrol Dial Transplant. 2026;41(10):1909-1918.', '10.1093/ndt/gfag055');
export const ZENIODI = r('Zeniodi ME, Tsaganos T, Menti A, Komnianou A, Kollias A, Stambolliu E. European Hypertension Guidelines: Similarities and What the Practicing Physician Should Keep in Mind. J Clin Med. 2026;15(2):859.', '10.3390/jcm15020859');
export const AWDISHU = r('Awdishu L, Maxson R, Gratt C, Rubenzik T, Battistella M. KDIGO 2024 clinical practice guideline on evaluation and management of chronic kidney disease: a primer on what pharmacists need to know. Am J Health Syst Pharm. 2025;82(12):660-71.', '10.1093/ajhp/zxaf044');

// Losartán
export const SICA = r('Sica DA, Gehr TW, Ghosh S. Clinical pharmacokinetics of losartan. Clin Pharmacokinet. 2005;44(8):797-814.', '10.2165/00003088-200544080-00003');
export const ONTARGET = r('ONTARGET Investigators, Yusuf S, Teo KK, Pogue J, Dyal L, Copland I, et al. Telmisartan, ramipril, or both in patients at high risk for vascular events. N Engl J Med. 2008;358(15):1547-59.', '10.1056/NEJMoa0801317');
export const RUEPP = r('Ruepp R, Frötschl R, Bream R, Filancia M, Girard T, Spinei A, et al. The EU Response to the Presence of Nitrosamine Impurities in Medicines. Front Med (Lausanne). 2021;8:782536.', '10.3389/fmed.2021.782536');
export const FRALICK = r('Fralick M, Macdonald EM, Gomes T, Antoniou T, Hollands S, Mamdani MM, et al. Co-trimoxazole and sudden death in patients receiving inhibitors of renin-angiotensin system: population based study. BMJ. 2014;349:g6196.', '10.1136/bmj.g6196');
export const RENAAL = r('Brenner BM, Cooper ME, de Zeeuw D, Keane WF, Mitch WE, Parving HH, et al. Effects of losartan on renal and cardiovascular outcomes in patients with type 2 diabetes and nephropathy. N Engl J Med. 2001;345(12):861-9.', '10.1056/NEJMoa011161');
export const HEMACHANDRA = r('Hemachandra KHDT, Chandimal Dayasiri MBK, Kannangara T. Acute ascending flaccid paralysis secondary to multiple trigger factor induced hyperkalemia. Case Rep Neurol Med. 2018;2018:6360381.', '10.1155/2018/6360381');
export const NASEEM = r('Naseem A, Schoenborn M, Scheidler J, Barclay WH, Volk G. Potassium Overdose in Patient with Chronic Kidney Disease on Losartan: A Case Report. Clin Pract Cases Emerg Med. 2026;10(1):24-7.', '10.5811/cpcem.47943');
export const CRELLIN = r('Crellin E, Mansfield KE, Leyrat C, Nitsch D, Douglas IJ, Root A, et al. Trimethoprim use for urinary tract infection and risk of adverse outcomes in older patients: cohort study. BMJ. 2018;360:k341.', '10.1136/bmj.k341');
export const CHENLITIO = r('Chen CY, Chang BJ, Chiu NM. A Rare Case of Complete Atrioventricular Block Induced by Lithium Toxicity: Impact of Drug Interactions With Telmisartan. Cureus. 2025;17(1):e77402.', '10.7759/cureus.77402');
export const JUURLINKLI = r('Juurlink DN, Mamdani MM, Kopp A, Rochon PA, Shulman KI, Redelmeier DA. Drug-induced lithium toxicity in the elderly: a population-based study. J Am Geriatr Soc. 2004;52(5):794-8.', '10.1111/j.1532-5415.2004.52221.x');
export const BISOGNI = r('Bisogni V, Rossitto G, Reghin F, Padrini R, Rossi GP. Antihypertensive therapy in patients on chronic lithium treatment for bipolar disorders. J Hypertens. 2016;34(1):20-8.', '10.1097/HJH.0000000000000758');
export const KAUKONEN = r('Kaukonen KM, Olkkola KT, Neuvonen PJ. Fluconazole but not itraconazole decreases the metabolism of losartan to E-3174. Eur J Clin Pharmacol. 1998;53(6):445-9.', '10.1007/s002280050405');
export const BULLO = r('Bullo M, Tschumi S, Bucher BS, Bianchetti MG, Simonetti GD. Pregnancy outcome following exposure to angiotensin-converting enzyme inhibitors or angiotensin receptor antagonists: a systematic review. Hypertension. 2012;60(2):444-50.', '10.1161/HYPERTENSIONAHA.112.196352');
export const WEI = r('Wei Q, Zhang L, Duan MF, Wang YM, Huang N, Song CR. Use of angiotensin II receptor blocker during pregnancy: A case report. Medicine (Baltimore). 2021;100(3):e24304.', '10.1097/MD.0000000000024304');
export const VANOOSBREE = r('Van Oosbree A, Larson T, Conley H, Bridges M, Argoti P, Mari G. Rapid Normalization of Amniotic Fluid Index Following Discontinuation of Olmesartan: A Case Report. AJP Rep. 2026;16(1):e54-8.', '10.1055/a-2816-0125');

// Enalapril
export const TODD86 = r('Todd PA, Heel RC. Enalapril. A review of its pharmacodynamic and pharmacokinetic properties, and therapeutic use in hypertension and congestive heart failure. Drugs. 1986;31(3):198-248.', '10.2165/00003495-198631030-00002');
export const DAY = r('Day C, Mapahla L, Ribeiro M, Deetlefs M, McDougall C, Engelbrecht A, et al. Risk factors for angiotensin converting enzyme inhibitor angioedema in a South African population. Front Allergy. 2025;6:1664354.', '10.3389/falgy.2025.1664354');
export const HERANIECA = r('Heran BS, Wong MM, Heran IK, Wright JM. Blood pressure lowering efficacy of angiotensin converting enzyme (ACE) inhibitors for primary hypertension. Cochrane Database Syst Rev. 2008;2008(4):CD003823.', '10.1002/14651858.CD003823.pub2');
export const CRACIUN = r('Craciun ML, Rada M, Pah AM, Crisan S, Vacarescu C, Surducan DA, et al. Contemporary management of heart failure across the ejection fraction spectrum including improved ejection fraction: a narrative review aligned with the 2026 ESC guidelines. J Clin Med. 2026;15(22):8983.', '10.3390/jcm15228983');
export const MACFADYEN = r('MacFadyen RJ, Meredith PA, Elliott HL. Enalapril clinical pharmacokinetics and pharmacokinetic-pharmacodynamic relationships. An overview. Clin Pharmacokinet. 1993;25(4):274-82.', '10.2165/00003088-199325040-00003');
export const RODRIGUES = r('Rodrigues I, Quintela C, Jardim J, Pinto H, Pissarra S, Soares H, et al. Neonatal renal failure following intrauterine exposure to an angiotensin-converting enzyme inhibitor. Cureus. 2024;16(2):e53833.', '10.7759/cureus.53833');
export const KUNITSU = r('Kunitsu Y, Hira D, Nakagawa S, Tsuda M, Morita SY, Yamamoto Y, et al. NSAID-Induced acute kidney injury risk in patients on renin-angiotensin system inhibitors and diuretics: nationwide cohort study. J Pharm Health Care Sci. 2025;11(1):77.', '10.1186/s40780-025-00485-8');
export const CALVO = r('Calvo DM, Saiz LC, Leache L, Celaya MC, Gutiérrez-Valencia M, Alonso A, et al. Effect of the combination of diuretics, renin-angiotensin-aldosterone system inhibitors, and non-steroidal anti-inflammatory drugs or metamizole (triple whammy) on hospitalisation due to acute kidney injury: A nested case-control study. Pharmacoepidemiol Drug Saf. 2023;32(8):898-909.', '10.1002/pds.5621');
export const RALES = r('Juurlink DN, Mamdani MM, Lee DS, Kopp A, Austin PC, Laupacis A, et al. Rates of hyperkalemia after publication of the Randomized Aldactone Evaluation Study. N Engl J Med. 2004;351(6):543-51.', '10.1056/NEJMoa040135');
export const PERA = r('Pera R, Sá S, Lagarteira J, Gradinaru A, Figueiredo A. Intestinal Angioedema Induced by Angiotensin-Converting Enzyme Inhibitors: A Diagnosis of Exclusion. Cureus. 2025;17(12):e99642.', '10.7759/cureus.99642');
export const PIRZADA = r('Pirzada S, Raza B, Mankani AA, Naveed B. A Case of Angiotensin-Converting Enzyme (ACE) Inhibitor-Induced Small Bowel Angioedema. Cureus. 2023;15(10):e47739.', '10.7759/cureus.47739');

// Amlodipino
export const MEREDITH = r('Meredith PA, Elliott HL. Clinical pharmacokinetics of amlodipine. Clin Pharmacokinet. 1992;22(1):22-31.', '10.2165/00003088-199222010-00003');
export const EDEMA = r('Makani H, Bangalore S, Romero J, Htyte N, Berrios RS, Makwana H, et al. Peripheral edema associated with calcium channel blockers: incidence and withdrawal rate--a meta-analysis of randomized trials. J Hypertens. 2011;29(7):1270-80.', '10.1097/HJH.0b013e3283472643');
export const ZHOU = r('Zhou YT, Yu LS, Zeng S, Huang YW, Xu HM, Zhou Q. Pharmacokinetic drug-drug interactions between 1,4-dihydropyridine calcium channel blockers and statins: factors determining interaction strength and relevant clinical risk management. Ther Clin Risk Manag. 2014;10:17-26.', '10.2147/TCRM.S55512');
export const GANDHI = r('Gandhi S, Fleet JL, Bailey DG, McArthur E, Wald R, Rehman F, et al. Calcium-channel blocker-clarithromycin drug interactions and acute kidney injury. JAMA. 2013;310(23):2544-53.', '10.1001/jama.2013.282426');
export const VINCENT = r('Vincent J, Harris SI, Foulds G, Dogolo LC, Willavize S, Friedman HL. Lack of effect of grapefruit juice on the pharmacokinetics and pharmacodynamics of amlodipine. Br J Clin Pharmacol. 2000;50(5):455-63.', '10.1046/j.1365-2125.2000.00283.x');
export const ABERNETHY = r('Abernethy DR. The pharmacokinetic profile of amlodipine. Am Heart J. 1989;118(5 Pt 2):1100-3.', '10.1016/0002-8703(89)90834-x');
export const HAFIZ = r('Muhammad Hafiz MP, Azidah AK, Zainab MY. Amlodipine-induced buccal lichenoid lesions: A case report. Malays Fam Physician. 2024;19:17.', '10.51866/cr.531');
export const AOKI = r('Aoki H, Ito N, Kaniwa N, Saito Y, Wada Y, Nakajima K, et al. Low levels of amlodipine in breast milk and plasma. Breastfeed Med. 2018;13(9):622-6.', '10.1089/bfm.2018.0158');
export const NAITO = r('Naito T, Kubono N, Deguchi S, Sugihara M, Itoh H, Kanayama N, et al. Amlodipine passage into breast milk in lactating women with pregnancy-induced hypertension and its estimation of infant risk for breastfeeding. J Hum Lact. 2015;31(2):301-6.', '10.1177/0890334414560195');
export const MITO = r('Mito A, Murashima A, Wada Y, Miyasato-Isoda M, Kamiya CA, Waguri M, et al. Safety of amlodipine in early pregnancy. J Am Heart Assoc. 2019;8(15):e012093.', '10.1161/JAHA.119.012093');
export const ISHIKAWA = r('Ishikawa T, Nishigori H, Akazawa M, Miyakoda K, Noda A, Ishikuro M, et al. Risk of major congenital malformations associated with first-trimester antihypertensives, including amlodipine and methyldopa: A large claims database study 2010-2019. Pregnancy Hypertens. 2023;31:73-83.', '10.1016/j.preghy.2023.01.001');

// Hidroclorotiazida
export const MINUTOLO = r('Minutolo R, De Nicola L, Mallamaci F, Zoccali C. Thiazide diuretics are back in CKD: the case of chlorthalidone. Clin Kidney J. 2023;16(1):41-51.', '10.1093/ckj/sfac198');
export const MANNHEIMER = r('Mannheimer B, Bergh CF, Falhammar H, Calissendorff J, Skov J, Lindh JD. Association between newly initiated thiazide diuretics and hospitalization due to hyponatremia. Eur J Clin Pharmacol. 2021;77(7):1049-55.', '10.1007/s00228-020-03086-6');
export const PEDERSEN = r('Pedersen SA, Gaist D, Schmidt SAJ, Hölmich LR, Friis S, Pottegård A. Hydrochlorothiazide use and risk of nonmelanoma skin cancer: A nationwide case-control study from Denmark. J Am Acad Dermatol. 2018;78(4):673-81.e9.', '10.1016/j.jaad.2017.11.042');
export const NHANES = r('Lin Z, Li HL, Tsoi MF, Cheung BMY. Hypokalaemia associated with hydrochlorothiazide used in the treatment of hypertension in NHANES 1999-2018. J Hum Hypertens. 2023;37(5):354-62.', '10.1038/s41371-022-00704-x');
export const TIAZIDAS = r('Musini VM, Nazer M, Bassett K, Wright JM. Blood pressure-lowering efficacy of monotherapy with thiazide diuretics for primary hypertension. Cochrane Database Syst Rev. 2014;2014(5):CD003824.', '10.1002/14651858.CD003824.pub2');
export const TIME = r('Mackenzie IS, Rogers A, Poulter NR, Williams B, Brown MJ, Webb DJ, et al. Cardiovascular outcomes in adults with hypertension with evening versus morning dosing of usual antihypertensives in the UK (TIME study): a prospective, randomised, open-label, blinded-endpoint clinical trial. Lancet. 2022;400(10361):1417-25.', '10.1016/S0140-6736(22)01786-X');
export const BEDMED = r('Garrison SR, Bakal JA, Kolber MR, Korownyk CS, Green LA, Kirkwood JEM, et al. Antihypertensive medication timing and cardiovascular events and death: the BedMed randomized clinical trial. JAMA. 2025;333(23):2061-72.', '10.1001/jama.2025.4390');
export const FILIPPONE = r('Filippone EJ, Ruzieh M, Foy A. Thiazide-Associated Hyponatremia: Clinical Manifestations and Pathophysiology. Am J Kidney Dis. 2020;75(2):256-64.', '10.1053/j.ajkd.2019.07.011');
export const CHENEJ = r('Chen EJ, Hayrapetian L, Frishe K. A rare case of pulmonary edema secondary to hydrochlorothiazide use. Case Rep Crit Care. 2024;2024:9423545.', '10.1155/2024/9423545');
export const GUNTER = r('Gunter MS, Velazco V, Neal T, Kuhn K, Boyd T. An uncommon reaction to a very common drug: hydrochlorothiazide-induced pulmonary edema. Cureus. 2025;17(12):e100353.', '10.7759/cureus.100353');
export const QIAO = r('Qiao GL, Mikelberg FS, Etminan M. Use of diuretics and risk of acute angle closure: a case-control study. Ophthalmic Epidemiol. 2024;31(4):321-4.', '10.1080/09286586.2023.2264387');
export const TAKAHASHI = r('Takahashi S, Usui S, Hashida N, Kubota H, Nishida K, Sakaguchi H, et al. Multimodal imaging of indapamide-induced bilateral choroidal effusion: a case report. BMC Ophthalmol. 2021;21(1):386.', '10.1186/s12886-021-02147-3');
export const DURAI = r('Durai I, Mohan Dhavalikar M, Anand CP, Ganesh V, Krishnadas R. Bilateral, Simultaneous, Acute Angle Closure Glaucoma in Pseudophakia Induced by Chlorthalidone. Case Rep Ophthalmol Med. 2016;2016:3713818.', '10.1155/2016/3713818');
export const PARGA = r('Parga AD, Dubin C, Rudikoff D. Drug-induced phototoxicity in vitiligo: the role of hydrochlorothiazide in photosensitivity dermatitis. Case Rep Dermatol Med. 2025;2025:4302190.', '10.1155/crdm/4302190');
