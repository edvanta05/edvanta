/**
 * Referencias que comparten las clases de esta unidad. Autores, revista, año,
 * volumen, páginas y DOI salen de PubMed (consulta del 22-dic-2026).
 *
 * Leídas en texto completo: AASLD, RUCAM, RECAM, GARCIA, ZHAO, BJORNSSON,
 * DELEMOS, MEDELLIN, PHILIPS, MCINTYRE, WEERSINK (con sus tablas anexas),
 * KLETZL (tabla de Child-Pugh), DENG, IMANI, GODOY, GHALLAB, PEI, AHMAD y
 * FUJITA. En parte: JARVINEN, JAESCHKE y THURING. Solo el resumen: ZANGER,
 * VERBEECK, PENTIKAINEN, CHALASANI, STEELANDT, FRANZ, KHATEEB, CIRICILLO,
 * DELCO, SOMOGYI, THORAT y FITZSIMMONS. De esas se cita solo lo que dice el
 * resumen.
 *
 * No se pudieron abrir las fichas técnicas oficiales (FDA, EMA, INVIMA): los
 * ajustes de dosis vienen de WEERSINK y se dice en la clase.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

export const GODOY = r('Godoy P, Hewitt NJ, Albrecht U, Andersen ME, Ansari N, Bhattacharya S, et al. Recent advances in 2D and 3D in vitro systems using primary hepatocytes, alternative hepatocyte sources and non-parenchymal liver cells and their use in investigating mechanisms of hepatotoxicity, cell signaling and ADME. Arch Toxicol. 2013;87(8):1315-530.', '10.1007/s00204-013-1078-5');
export const VERBEECK = r('Verbeeck RK. Pharmacokinetics and dosage adjustment in patients with hepatic dysfunction. Eur J Clin Pharmacol. 2008;64(12):1147-61.', '10.1007/s00228-008-0553-z');
export const ZANGER = r('Zanger UM, Schwab M. Cytochrome P450 enzymes in drug metabolism: regulation of gene expression, enzyme activities, and impact of genetic variation. Pharmacol Ther. 2013;138(1):103-41.', '10.1016/j.pharmthera.2012.12.007');
export const JARVINEN = r('Järvinen E, Deng F, Kiander W, Sinokki A, Kidron H, Sjöstedt N. The role of uptake and efflux transporters in the disposition of glucuronide and sulfate conjugates. Front Pharmacol. 2022;12:802539.', '10.3389/fphar.2021.802539');
export const GHALLAB = r('Ghallab A, Myllys M, Holland CH, Zaza A, Murad W, Hassan R, et al. Influence of liver fibrosis on lobular zonation. Cells. 2019;8(12):1556.', '10.3390/cells8121556');
export const JAESCHKE = r('Jaeschke H, Adelusi OB, Akakpo JY, Nguyen NT, Sanchez-Guerrero G, Umbaugh DS, et al. Recommendations for the use of the acetaminophen hepatotoxicity model for mechanistic studies and how to avoid common pitfalls. Acta Pharm Sin B. 2021;11(12):3740-55.', '10.1016/j.apsb.2021.09.023');
export const AASLD = r('Fontana RJ, Liou I, Reuben A, Suzuki A, Fiel MI, Lee W, et al. AASLD practice guidance on drug, herbal, and dietary supplement-induced liver injury. Hepatology. 2023;77(3):1036-65.', '10.1002/hep.32689');
export const WEERSINK = r('Weersink RA, Bouma M, Burger DM, Drenth JPH, Harkes-Idzinga SF, Hunfeld NGM, et al. Evidence-based recommendations to improve the safe use of drugs in patients with liver cirrhosis. Drug Saf. 2018;41(6):603-13.', '10.1007/s40264-017-0635-x');
export const PENTIKAINEN = r('Pentikäinen PJ, Välisalmi L, Himberg JJ, Crevoisier C. Pharmacokinetics of midazolam following intravenous and oral administration in patients with chronic liver disease and in healthy subjects. J Clin Pharmacol. 1989;29(3):272-7.', '10.1002/j.1552-4604.1989.tb03327.x');
export const CHALASANI = r('Chalasani N, Gorski JC, Patel NH, Hall SD, Galinsky RE. Hepatic and intestinal cytochrome P450 3A activity in cirrhosis: effects of transjugular intrahepatic portosystemic shunts. Hepatology. 2001;34(6):1103-8.', '10.1053/jhep.2001.29306');
export const IMANI = r('Imani F, Motavaf M, Safari S, Alavian SM. The therapeutic use of analgesics in patients with liver cirrhosis: a literature review and evidence-based recommendations. Hepat Mon. 2014;14(10):e23539.', '10.5812/hepatmon.23539');
export const DENG = r('Deng LX, Rubin JB. Navigating chronic pain in patients with cirrhosis: unique analgesic considerations and non-pharmacologic options. Curr Hepatol Rep. 2026;25(1):15.', '10.1007/s11901-026-00735-9');
export const STEELANDT = r('Steelandt J, Jean-Bart E, Goutelle S, Tod M. A prediction model of drug exposure in cirrhotic patients according to Child-Pugh classification. Clin Pharmacokinet. 2015;54(12):1245-58.', '10.1007/s40262-015-0288-9');
export const FRANZ = r('Franz CC, Hildbrand C, Born C, Egger S, Rätz Bravo AE, Krähenbühl S. Dose adjustment in patients with liver cirrhosis: impact on adverse drug reactions and hospitalizations. Eur J Clin Pharmacol. 2013;69(8):1565-73.', '10.1007/s00228-013-1502-z');
export const KLETZL = r('Kletzl H, Ajmi H, Antys I, Heinig K, Jaber B, Marbury TC, et al. Effect of mild or moderate hepatic impairment on the pharmacokinetics of risdiplam. Br J Clin Pharmacol. 2022;88(8):3749-59.', '10.1111/bcp.15319');
export const THURING = r('Thüring J, Rippel O, Haarburger C, Merhof D, Schad P, Bruners P, et al. Multiphase CT-based prediction of Child-Pugh classification: a machine learning approach. Eur Radiol Exp. 2020;4:20.', '10.1186/s41747-020-00148-3');
export const KHATEEB = r('El-Khateeb E, Darwich AS, Achour B, Athwal V, Rostami-Hodjegan A. Review article: time to revisit Child-Pugh score as the basis for predicting drug clearance in hepatic impairment. Aliment Pharmacol Ther. 2021;54(4):388-401.', '10.1111/apt.16489');
export const RUCAM = r('Danan G, Teschke R. RUCAM in drug and herb induced liver injury: the update. Int J Mol Sci. 2015;17(1):14.', '10.3390/ijms17010014');
export const RECAM = r('Hayashi PH, Lucena MI, Fontana RJ, Bjornsson ES, Aithal GP, Barnhart H, et al. A revised electronic version of RUCAM for the diagnosis of DILI. Hepatology. 2022;76(1):18-31.', '10.1002/hep.32327');
export const GARCIA = r('García-Cortés M, Matilla-Cabello G, Lucena MI. Methods for causality assessment of idiosyncratic drug-induced liver injury. Liver Int. 2025;45(3):e16083.', '10.1111/liv.16083');
export const ZHAO = r('Zhao X, Wang Y, Lai R, Wang X, Yu Y, Li M, et al. Validation of the revised electronic version of RUCAM for diagnosis of DILI in Chinese patients. Hepatol Commun. 2024;8(4):e0235.', '10.1097/HC9.0000000000000235');
export const BJORNSSON = r('Björnsson ES. Common causes of drug-induced liver injury in 2025. Turk J Gastroenterol. 2026;37(9):924-35.', '10.5152/tjg.2026.26361');
export const DELEMOS = r('deLemos AS, Ghabril M, Rockey DC, Gu J, Barnhart HX, Fontana RJ, et al. Amoxicillin-clavulanate-induced liver injury. Dig Dis Sci. 2016;61(8):2406-16.', '10.1007/s10620-016-4121-6');
export const MEDELLIN = r('Pérez Pérez S, Zumaqué-Valverde E, Saavedra Chacón MF, Arteta Cueto AA. Ashwagandha-induced herb-induced liver injury assessed with the updated 2016 RUCAM. Case Reports Hepatol. 2026;2026:8417352.', '10.1155/crhe/8417352');
export const PHILIPS = r('Philips CA, Valsan A, Theruvath AH, Ravindran R, Oommen TT, Rajesh S, et al. Ashwagandha-induced liver injury—A case series from India and literature review. Hepatol Commun. 2023;7(10):e0270.', '10.1097/HC9.0000000000000270');
export const MCINTYRE = r('McIntyre D, Nguyen P, Kim Y, Meyer B, Salloum M. Ashwagandha (Withania somnifera)-associated liver injury: a scoping review of clinical characteristics and safety considerations. Cureus. 2026;18(5):e109764.', '10.7759/cureus.109764');
export const PEI = r('Dominguez-Muñoz JE, Vujasinovic M, de la Iglesia D, Cahen D, Capurso G, Gubergrits N, et al. European guidelines for the diagnosis and treatment of pancreatic exocrine insufficiency: UEG, EPC, EDS, ESPEN, ESPGHAN, ESDO, and ESPCG evidence-based recommendations. United European Gastroenterol J. 2025;13(1):125-72.', '10.1002/ueg2.12674');
export const THORAT = r('Thorat V, Reddy N, Bhatia S, Bapaye A, Rajkumar JS, Kini DD, et al. Randomised clinical trial: the efficacy and safety of pancreatin enteric-coated minimicrospheres (Creon 40000 MMS) in patients with pancreatic exocrine insufficiency due to chronic pancreatitis--a double-blind, placebo-controlled study. Aliment Pharmacol Ther. 2012;36(5):426-36.', '10.1111/j.1365-2036.2012.05202.x');
export const FITZSIMMONS = r('FitzSimmons SC, Burkhart GA, Borowitz D, Grand RJ, Hammerstrom T, Durie PR, et al. High-dose pancreatic-enzyme supplements and fibrosing colonopathy in children with cystic fibrosis. N Engl J Med. 1997;336(18):1283-9.', '10.1056/NEJM199705013361803');
export const CIRICILLO = r('Ciricillo J, Myer A, Yeboah-Korang A, Osman A, Rahim F, Goldfarb DG, et al. Improving the diagnostic accuracy of RECAM in North American patients with suspected idiosyncratic drug-induced liver injury. Am J Gastroenterol. 2025;120(6):1325-33.', '10.14309/ajg.0000000000003147');
export const DELCO = r('Delcò F, Tchambaz L, Schlienger R, Drewe J, Krähenbühl S. Dose adjustment in patients with liver disease. Drug Saf. 2005;28(6):529-45.', '10.2165/00002018-200528060-00005');
export const SOMOGYI = r('Somogyi A, Albrecht M, Kliems G, Schäfer K, Eichelbaum M. Pharmacokinetics, bioavailability and ECG response of verapamil in patients with liver cirrhosis. Br J Clin Pharmacol. 1981;12(1):51-60.', '10.1111/j.1365-2125.1981.tb01854.x');
export const AHMAD = r('Ahmad W, Waqar M, Hadi MH, Muhammad AS, Iqbal N. Acute cholestatic liver injury due to ciprofloxacin in a young healthy adult. Cureus. 2021;13(2):e13340.', '10.7759/cureus.13340');
export const FUJITA = r('Fujita N, Hashimoto K, Sekizawa A, Takazaki H, Ono Y, Obuchi Y, et al. Severe pancreatic exocrine insufficiency presenting with hypoalbuminemia, anasarca, and pulmonary edema in a patient with prior gastrectomy and suspected immunoglobulin G4-related pancreatobiliary disease. Clin J Gastroenterol. 2026;19(5):1264-72.', '10.1007/s12328-026-02404-2');
