/**
 * Fuentes compartidas por las ocho clases de la Unidad 4 de Gestión de Riesgos.
 * Abiertas el 22 y el 23-dic-2026. Los DOI están copiados de PubMed.
 *
 * Cada norma o guía es una función: recibe el numeral que se cita en la clase,
 * porque la referencia siempre lo lleva (docs/FUENTES-ESCUELA-DE-CALIDAD.md).
 *
 * Leído completo: ICH Q3D(R2), Apéndice 1 (método de la PDE y factores F1 a F5);
 *   Decreto 334 de 2022, capítulo III y artículo 8 (clases de modificación y plazos).
 * Leído en lo que se cita: ICH Q9(R1); ICH Q10; ICH Q7, capítulos 12 y 13; ICH Q12,
 *   capítulos 3 y 5; OMS TRS 981, Anexo 2; OMS TRS 986, Anexo 2; OMS TRS 1019, Anexo 3;
 *   Resolución 1160 de 2016 (anexos 1 y 2), Resolución 2190 de 2020, Resolución 1403 de 2007,
 *   Decreto 335 de 2022.
 *
 * Leído solo el resumen en PubMed: Gromek 2020, Sehner 2024, Bercu 2016 y Tanyous 2019.
 *   Las revistas no abren el texto completo desde aquí. Los números que se citan de ellos
 *   (25 mg al día por vía oral para el paracetamol; diferencias aceptables de hasta tres veces
 *   entre empresas; variabilidad por debajo de diez veces en cinco principios activos) están
 *   en el propio resumen.
 * Leído completo en PMC: Lamei Ramandi 2021 (límites de limpieza) y Gautam 2026 (cadena de frío
 *   en Nepal), además de los artículos de donde salen las imágenes.
 *
 * ISO 31000, ISO 9001 e IEC 31010 son de pago y NO se leyeron: no se citan numerales
 *   ni se afirma qué dicen por dentro.
 * invima.gov.co no abre desde aquí: las guías del INVIMA por tipo de medicamento, a las que
 *   remite el Decreto 334 de 2022, no se pudieron leer y la clase no cuenta qué dicen.
 * who.int devolvió 404 en las direcciones del Anexo 7 del TRS 1025 y del Anexo 4 del TRS 1033:
 *   no se citan esas guías porque no se pudo abrir su texto oficial.
 */
const CITADO = '[citado 23 dic 2026]';
const norma = (antes, url) => (donde) => ({ cita: `${antes} ${CITADO}. ${donde}. Disponible en:`, url });

const MS = 'https://www.minsalud.gov.co';
const DIJ = `${MS}/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ`;
const ICH = 'https://database.ich.org/sites/default/files';

// Normas colombianas
export const R1160 = norma('Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen el Manual de Buenas Prácticas de Manufactura y la Guía de Inspección de laboratorios de medicamentos [Internet]. Bogotá: Minsalud; 2016', `${MS}/Normatividad_Nuevo/Resoluci%C3%B3n%201160%20de%202016.pdf`);
export const R2190 = norma('Ministerio de Salud y Protección Social. Resolución 2190 de 2020, por la cual se modifica la Resolución 1160 de 2016 [Internet]. Bogotá: Minsalud; 2020', `${DIJ}/resolucion-2190-de-2020.pdf`);
export const R1403 = norma('Ministerio de la Protección Social. Resolución 1403 de 2007, por la cual se determina el Modelo de Gestión del Servicio Farmacéutico [Internet]. Bogotá: Minprotección; 2007', `${DIJ}/Resoluci%C3%B3n_1403_de_2007.pdf`);
export const D334 = norma('Presidencia de la República de Colombia. Decreto 334 de 2022, por el cual se establecen disposiciones para la renovación, modificación y suspensión de registros sanitarios de medicamentos [Internet]. Bogotá: Minsalud; 2022', `${MS}/Normatividad_Nuevo/Decreto%20No.%20334%20de%202022.pdf`);
export const D335 = norma('Presidencia de la República de Colombia. Decreto 335 de 2022, por el cual se establece el procedimiento para la obtención de los certificados de cumplimiento de buenas prácticas ante el INVIMA [Internet]. Bogotá: Minsalud; 2022', `${MS}/Normatividad_Nuevo/Decreto%20No.%20335%20de%202022.pdf`);

// Guías oficiales
export const Q9 = norma('International Council for Harmonisation. ICH Q9(R1): Quality risk management [Internet]. Ginebra: ICH; 2023', `${ICH}/ICH_Q9(R1)_Guideline_Step4_2025_0115.pdf`);
export const Q10 = norma('International Council for Harmonisation. ICH Q10: Pharmaceutical quality system [Internet]. Ginebra: ICH; 2008', `${ICH}/Q10%20Guideline.pdf`);
export const Q7 = norma('International Council for Harmonisation. ICH Q7: Good manufacturing practice guide for active pharmaceutical ingredients [Internet]. Ginebra: ICH; 2000', `${ICH}/Q7%20Guideline.pdf`);
export const Q12 = norma('International Council for Harmonisation. ICH Q12: Technical and regulatory considerations for pharmaceutical product lifecycle management [Internet]. Ginebra: ICH; 2019', `${ICH}/Q12_Guideline_Step4_2019_1119.pdf`);
export const Q3D = norma('International Council for Harmonisation. ICH Q3D(R2): Guideline for elemental impurities [Internet]. Ginebra: ICH; 2022', `${ICH}/Q3D-R2_Guideline_Step4_2022_0308.pdf`);
export const TRS981 = norma('Organización Mundial de la Salud. WHO guidelines on quality risk management. Serie de Informes Técnicos 981, Anexo 2 [Internet]. Ginebra: OMS; 2013', 'https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/production/trs981-annex2-who-quality-risk-management.pdf');
export const TRS986 = norma('Organización Mundial de la Salud. WHO good manufacturing practices for pharmaceutical products: main principles. Serie de Informes Técnicos 986, Anexo 2 [Internet]. Ginebra: OMS; 2014', 'https://www.who.int/publications/m/item/trs986-annex2');
export const TRS1019 = norma('Organización Mundial de la Salud. Good manufacturing practices: guidelines on validation. Serie de Informes Técnicos 1019, Anexo 3 [Internet]. Ginebra: OMS; 2019', 'https://www.who.int/publications/m/item/trs1019-annex3');

// Artículos de revista
const doi = (cita, d) => ({ cita, url: `https://doi.org/${d}` });
export const SMITH = doi('Smith RM, Derado G, Wise M, Harris JR, Chiller T, Meltzer MI, et al. Estimated deaths and illnesses averted during fungal meningitis outbreak associated with contaminated steroid injections, United States, 2012-2013. Emerg Infect Dis. 2015;21(6):933-40.', '10.3201/eid2106.141558');
export const RENFROW = doi('Renfrow JJ, Frenkel MB, Hsu W. Fungal contamination of methylprednisolone causing recurrent lumbosacral intradural abscess. Emerg Infect Dis. 2017;23(3):552-3.', '10.3201/eid2303.161334');
export const HE = doi('He K, Zhao C, Zhang M, Wang H, Chen J, Gao S, et al. The chromosome-scale genomes of Exserohilum rostratum and Bipolaris zeicola pathogenic fungi causing rice spikelet rot disease. J Fungi (Basel). 2023;9(2):177.', '10.3390/jof9020177');
export const WALDHANS = doi('Waldhans C, Hebel M, Herbert U, Kreyenschmidt J. Microbial investigation of cleanability of different plastic and metal surfaces used by the food industry. J Food Sci Technol. 2023;60(10):2581-90.', '10.1007/s13197-023-05778-0');
export const JONSMOEN = doi('Albertsdottir Jonsmoen UL, Allred JA, Malyshev D, Rajan R, Kumar A, Andersson M, et al. Endospore appendages enhance adhesion of Bacillus cereus sensu lato spores to industrial surfaces, modulated by physicochemical factors. Appl Environ Microbiol. 2025;91(11):e00944-25.', '10.1128/aem.00944-25');
export const PETERSEN = doi('Petersen C, Urbano J, Hinzer A, Brennan J, Chen F, Reilly E, et al. Susceptibility of microbes to far-UVC light (222 nm) on spacecraft and cleanroom surfaces. Microbiol Spectr. 2025;13(12):e02276-25.', '10.1128/spectrum.02276-25');
export const HOGEKAMP = doi('Hogekamp L, Hogekamp SH, Stahl MR. Experimental setup and image processing method for automatic enumeration of bacterial colonies on agar plates. PLoS One. 2020;15(6):e0232869.', '10.1371/journal.pone.0232869');
export const CAO = doi('Cao L, Zeng L, Wang Y, Li J, Qiu X, Hu Q, et al. U2-Net and ResNet50-based automatic pipeline for bacterial colony counting. Microorganisms. 2024;12(1):201.', '10.3390/microorganisms12010201');
export const RODING = doi('Röding M, Fager C, Olsson A, von Corswant C, Olsson E, Lorén N. Three-dimensional reconstruction of porous polymer films from FIB-SEM nanotomography data using random forests. J Microsc. 2020;281(1):76-86.', '10.1111/jmi.12950');
export const MARTIN = doi('Martín-Illana A, Cazorla-Luna R, Notario-Pérez F, Ruiz-Caro R, Veiga MD, Rubio J, et al. Silicon oxycarbide porous particles and film coating as strategies for tenofovir controlled release in vaginal tablets for HIV prevention. Pharmaceutics. 2022;14(8):1567.', '10.3390/pharmaceutics14081567');
export const LACHELE = doi('Lächele M, Gabel J, Sunny-Abarikwu N, Heide L, Mziray S, Kaale E, et al. Screening for substandard and falsified medicines in Nigeria using visual inspection and GPHF-Minilab analysis. J Pharm Policy Pract. 2024;17(1):2432471.', '10.1080/20523211.2024.2432471');
export const HAUK = doi('Hauk C, Boss M, Gabel J, Schäfermann S, Lensch HPA, Heide L. An open-source smartphone app for the quantitative evaluation of thin-layer chromatographic analyses in medicine quality screening. Sci Rep. 2022;12:13433.', '10.1038/s41598-022-17527-y');
export const GAUTAM = doi('Gautam A, Rayamajhi PJ, Lal BK, Shrestha S, Thapa A, Gyawali N, et al. Vaccine cold chain performance across seven provinces and two seasons in Nepal: findings from a nationwide temperature monitoring study. Vaccines (Basel). 2026;14(10):837.', '10.3390/vaccines14100837');
export const RAMANDI = doi('Lamei Ramandi S, Asgharian R. Determination of cleaning limits considering toxicological risk evaluation to minimize the risk of cross contamination. Iran J Pharm Res. 2021;20(1):175-85.', '10.22037/ijpr.2020.112734.13922');
export const GROMEK = doi('Gromek K, Hawkins W, Bernier T, Sehner C, Zeller E, Schwind M, et al. Deriving harmonised permitted daily exposures (PDEs) for paracetamol (acetaminophen) CAS #: 103-90-2. Regul Toxicol Pharmacol. 2020;115:104692.', '10.1016/j.yrtph.2020.104692');
export const SEHNER = doi('Sehner C, Bernier T, Blum K, Clemann N, Glogovac M, Hawkins WA, et al. Comparison of permitted daily exposure (PDE) values for active pharmaceutical ingredients (APIs): evidence of a robust approach. Regul Toxicol Pharmacol. 2024;150:105649.', '10.1016/j.yrtph.2024.105649');
export const BERCU = doi('Bercu JP, Morinello EJ, Sehner C, Shipp BK, Weideman PA. Point of departure (PoD) selection for the derivation of acceptable daily exposures (ADEs) for active pharmaceutical ingredients (APIs). Regul Toxicol Pharmacol. 2016;79 Suppl 1:S48-56.', '10.1016/j.yrtph.2016.05.028');
export const TANYOUS = doi('Tanyous JN. Cleaning validation: complete guide for health-based approach in chemical cross-contamination risk assessment. PDA J Pharm Sci Technol. 2019;73(2):204-10.', '10.5731/pdajpst.2018.008946');
