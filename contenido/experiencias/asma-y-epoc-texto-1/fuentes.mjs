/**
 * Referencias que comparten las clases de esta unidad. Autores, revista, año,
 * volumen, páginas y DOI salen de PubMed (consulta del 22-dic-2026). El
 * comentario inicial de cada clase dice cuáles se leyeron completas, cuáles en
 * parte y cuáles solo en resumen.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });

// Guías y estándares
export const GINA26 = r('Reddel HK, Allan K, Bacharier LB, Bonini M, Bourdin A, Brightling C, et al. 2026 Global Initiative for Asthma (GINA) strategy report: executive summary and key changes. From population evidence to personalized asthma care. Am J Respir Crit Care Med. 2026;212(12):2919-42.', '10.1093/ajrccm/aamag542');
export const GOLD26 = r('Cazzola M, Bajpai J, Calzetta L, Matera MG, Rogliani P. GOLD 2026: transforming COPD management with early intervention, multi-dimensional assessment, and personalized care. Drugs. 2026;86(5):581-97.', '10.1007/s40265-026-02303-3');
export const GOLD23 = r('Agustí A, Celli BR, Criner GJ, Halpin D, Anzueto A, Barnes P, et al. Global Initiative for Chronic Obstructive Lung Disease 2023 report: GOLD executive summary. Eur Respir J. 2023;61(4):2300239.', '10.1183/13993003.00239-2023');
export const NISHIMURA = r('Nishimura K, Kusunose M, Shibayama A, Nakayasu K. Comparison of disease severity classifications of chronic obstructive pulmonary disease: GOLD vs. STAR in clinical practice. Diagnostics (Basel). 2024;14(6):646.', '10.3390/diagnostics14060646');
export const ESPIROMETRIA = r('Graham BL, Steenbruggen I, Miller MR, Barjaktarevic IZ, Cooper BG, Hall GL, et al. Standardization of spirometry 2019 update. An official American Thoracic Society and European Respiratory Society technical statement. Am J Respir Crit Care Med. 2019;200(8):e70-e88.', '10.1164/rccm.201908-1590ST');

// Asma
export const XIE = r('Xie C, Yang J, Gul A, Li Y, Zhang R, Yalikun M, et al. Immunologic aspects of asthma: from molecular mechanisms to disease pathophysiology and clinical translation. Front Immunol. 2024;15:1478624.', '10.3389/fimmu.2024.1478624');
export const RIEMANN = r('Riemann S, Matthys I, Maes T, Lapauw B, Brusselle G. Obesity and asthma: obesity causes and aggravates asthma across the entire type-2 inflammation spectrum. Eur Respir J. 2026;67(6):2502687.', '10.1183/13993003.02687-2025');

// EPOC
export const HERNANDEZ = r('Hernandez P, Bossé Y, Bush P, Chapman KR, Maltais F, Penz ED, et al. Alpha-1-antitrypsin deficiency targeted testing and augmentation therapy: a Canadian Thoracic Society meta-analysis and clinical practice guideline. Chest. 2025;167(4):1044-63.', '10.1016/j.chest.2024.08.037');
export const LAMPRECHT = r('Lamprecht B, Soriano JB, Studnicka M, Kaiser B, Vanfleteren LE, Gnatiuc L, et al. Determinants of underdiagnosis of COPD in national and international surveys. Chest. 2015;148(4):971-85.', '10.1378/chest.14-2535');
export const ANTHONISEN = r('Anthonisen NR, Skeans MA, Wise RA, Manfreda J, Kanner RE, Connett JE, et al. The effects of a smoking cessation intervention on 14.5-year mortality: a randomized clinical trial. Ann Intern Med. 2005;142(4):233-9.', '10.7326/0003-4819-142-4-200502150-00005');

// Diagnóstico diferencial y superposición
export const MEKOV = r('Mekov E, Nuñez A, Sin DD, Ichinose M, Rhee CK, Maselli DJ, et al. Update on asthma-COPD overlap (ACO): a narrative review. Int J Chron Obstruct Pulmon Dis. 2021;16:1783-99.', '10.2147/COPD.S312560');
export const PATEL = r('Patel K, Smith DJ, Huntley CC, Channa SD, Pye A, Dickens AP, et al. Exploring the causes of COPD misdiagnosis in primary care: a mixed methods study. PLoS One. 2024;19(3):e0298432.', '10.1371/journal.pone.0298432');
export const NISSEN = r('Nissen F, Morales DR, Mullerova H, Smeeth L, Douglas IJ, Quint JK. Concomitant diagnosis of asthma and COPD: a quantitative study in UK primary care. Br J Gen Pract. 2018;68(676):e775-e782.', '10.3399/bjgp18X699389');
export const CUTHBERT = r('Cuthbert JJ, Pellicori P, Clark AL. Optimal management of heart failure and chronic obstructive pulmonary disease: clinical challenges. Int J Gen Med. 2022;15:7961-75.', '10.2147/IJGM.S295467');
export const KENDZERSKA = r('Kendzerska T, Aaron SD, To T, Licskai C, Stanbrook M, Vozoris NT, et al. Effectiveness and safety of inhaled corticosteroids in older individuals with chronic obstructive pulmonary disease and/or asthma. A population study. Ann Am Thorac Soc. 2019;16(10):1252-62.', '10.1513/AnnalsATS.201902-126OC');

// Colombia y América Latina
export const PREPOCOL = r('Caballero A, Torres-Duque CA, Jaramillo C, Bolívar F, Sanabria F, Osorio P, et al. Prevalence of COPD in five Colombian cities situated at low, medium, and high altitude (PREPOCOL study). Chest. 2008;133(2):343-9.', '10.1378/chest.07-1361');
export const LENA = r('Torres-Duque CA, Jaramillo C, Caballero A, Proaños-Jurado NJ, Pareja-Zabala MJ, Soriano JB, et al. Chronic obstructive pulmonary disease related to wood smoke and impact of the combined exposure to tobacco. IJTLD Open. 2024;1(3):130-5.', '10.5588/ijtldopen.24.0004');
export const OXIMETRIA = r('Gonzalez-Garcia M, Torres-Duque CA, Aguirre-Franco C, Alí-Munive A, Proaños NJ, Perez C, et al. Differences in pulse oximetry saturation from sea level to high altitude among subjects with and without respiratory disease. A population-based, cross-sectional study. Front Physiol. 2026;17:1956566.', '10.3389/fphys.2026.1956566');
export const DENNIS = r('Dennis RJ, Caraballo L, García E, Rojas MX, Rondon MA, Pérez A, et al. Prevalence of asthma and other allergic conditions in Colombia 2009-2010: a cross-sectional study. BMC Pulm Med. 2012;12:17.', '10.1186/1471-2466-12-17');
export const ASMA40 = r('Gonzalez-Garcia M, Caballero A, Jaramillo C, Maldonado D, Torres-Duque CA. Prevalence, risk factors and underdiagnosis of asthma and wheezing in adults 40 years and older: a population-based study. J Asthma. 2015;52(8):823-30.', '10.3109/02770903.2015.1010733');
export const PLAN2022 = r('Machado-Duque ME, Valladales-Restrepo LF, Gaviria-Mendoza A, Albanes-Beltrán JP, Mesa-Escobar G, Delgado-Araujo AC, et al. Trends in the use and costs of medications for respiratory management included in the 2022 benefit plan of the Colombia health system. Drugs Real World Outcomes. 2026;13(4):669-78.', '10.1007/s40801-026-00581-7');
export const EPOC_CO = r('Machado-Duque ME, Gaviria-Mendoza A, Valladales-Restrepo LF, González-Rangel A, Laucho-Contreras ME, Machado-Alba JE. Patterns and trends in the use of medications for COPD control in a cohort of 9476 Colombian patients, 2017-2019. Int J Chron Obstruct Pulmon Dis. 2023;18:1601-10.', '10.2147/COPD.S391573');
export const BOGOTA = r('García Morales OM, Cañas-Arboleda A, Rodríguez Malagón MN, Galindo Pedraza JL, Rodríguez Torres P, Avendaño Morales VR, et al. Blood eosinophils levels in a Colombian cohort of biomass-and tobacco-related COPD patients. Front Med (Lausanne). 2024;11:1321371.', '10.3389/fmed.2024.1321371');
export const ASMA_CO = r('Machado-Duque ME, Gaviria-Mendoza A, Valladales-Restrepo LF, García-Nuncira C, Laucho-Contreras M, Machado-Alba JE. Utilization patterns and trends in the use of medications for asthma in a cohort of Colombian patients. J Asthma Allergy. 2022;15:1347-57.', '10.2147/JAA.S376929');
export const SABINA = r('Montero-Arias F, Garcia JCH, Gallego MP, Antila MA, Schonffeldt P, Mattarucco WJ, et al. Over-prescription of short-acting β2-agonists is associated with poor asthma outcomes: results from the Latin American cohort of the SABINA III study. J Asthma. 2023;60(3):574-87.', '10.1080/02770903.2022.2082305');
export const DISPOSITIVOS = r('Valladales-Restrepo LF, Saavedra-Navia JC, Montezuma-Casanova CA, Montañez-Díaz V, González-Ospina JA, Caballero-Martínez LM, et al. Satisfaction with and use of inhalation devices in patients with bronchial asthma. J Aerosol Med Pulm Drug Deliv. 2022;35(6):313-20.', '10.1089/jamp.2022.0027');
export const DROGUERIAS = r('Ceballos M, Salazar-Ospina A, Sabater-Hernández D, Amariles P. Effectiveness of a continuing education program of drugs with fiscalized substance to improve pharmacy staff competencies: a multicenter, cluster-randomized controlled trial. Pharm Pract (Granada). 2022;20(3):2632.', '10.18549/PharmPract.2022.3.2632');

// Carga de la enfermedad y papel del farmacéutico
export const GBD23 = r('Oh J, Kim S, Yim Y, Kim MS, et al. Global, regional, and national burden of chronic respiratory diseases and impact of the COVID-19 pandemic, 1990-2023: a Global Burden of Disease study. Nat Med. 2026;32(1):197-223.', '10.1038/s41591-025-04077-9');
export const JIA = r('Jia X, Zhou S, Luo D, Zhao X, Zhou Y, Cui YM. Effect of pharmacist-led interventions on medication adherence and inhalation technique in adult patients with asthma or COPD: a systematic review and meta-analysis. J Clin Pharm Ther. 2020;45(5):904-17.', '10.1111/jcpt.13126');
export const GOLD27 = r('Venkatesan P. 2027 GOLD COPD report. Lancet Respir Med. 2026.', '10.1016/S2213-2600(26)00368-1');

// Casos publicados que se citan en la lectura
export const TUMOR = r('Inomata M, Kuroki S, Oguri N, Sato Y, Kawano F, Maeda R. Pleomorphic adenoma of the trachea: a case report. Int J Surg Case Rep. 2023;109:108499.', '10.1016/j.ijscr.2023.108499');
export const NODULO = r('Wu YS, Chen YT, Chuang JH, Liao HC. Uniportal video-assisted thoracoscopic segmentectomy for fetal adenocarcinoma lung cancer with severe pulmonary emphysema: a case report. Front Oncol. 2024;14:1281211.', '10.3389/fonc.2024.1281211');
export const DEDOS = r('Koliakos E, Chappalley D, Kalogiannis E, Sgardello S, Christodoulou M. Pierre-Marie Bamberger syndrome leading to the diagnosis and surgical treatment of a localized lung cancer. Cureus. 2023;15(11):e48991.', '10.7759/cureus.48991');
