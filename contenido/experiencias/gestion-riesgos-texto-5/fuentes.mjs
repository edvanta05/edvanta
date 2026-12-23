/**
 * Fuentes compartidas por las cinco clases de la Unidad 5 de Gestión de Riesgos.
 * Abiertas el 22 y el 23-dic-2026. Los DOI están copiados de PubMed.
 *
 * Cada norma o guía es una función: recibe el numeral que se cita en la clase.
 *
 * Leído completo: ICH Q9(R1); Decreto 335 de 2022; Resolución 1763 de 2026; Decreto 481 de 2004;
 *   Nurjadi 2021; Roth 2018; Suleman 2022; Sabogal De La Pava 2022.
 * Leído en lo que se cita: Resolución 1160 de 2016 (escaneo con reconocimiento de texto),
 *   Resolución 1229 de 2013, Decretos 334 de 2022, 322 y 1474 de 2023, Decreto 2498 de 2018,
 *   ICH Q10, página de desabastecimiento de Minsalud.
 * Solo resumen: Hibbert 2018, Pototskaia 2026, Khan Assir 2014, Imran 2016, Sehner 2024,
 *   Boyapally 2026, Haddad 2020, Kostirko 2023, Wirtz 2021, Hussain 2026,
 *   Kohlhaas 2025 y Puckhaber 2020. De los que aportan figura se miró además la figura y su leyenda.
 *
 * No abrieron: invima.gov.co (por eso no se citan sus guías de análisis de riesgo de los
 *   hallazgos ni sus listados de desabastecidos y vitales no disponibles).
 *
 * El proyecto de decreto que modificaría el 334 de 2022 estuvo en consulta en agosto de 2026.
 *   No se encontró versión firmada: las clases citan el 334 con los cambios de 322 y 1474 de 2023.
 */
const CITADO = '[citado 23 dic 2026]';
const norma = (antes, url) => (donde) => ({ cita: `${antes} ${CITADO}. ${donde}. Disponible en:`, url });

const MS = 'https://www.minsalud.gov.co';
const DIJ = `${MS}/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ`;
const ICH = 'https://database.ich.org/sites/default/files';

// Normas colombianas
export const R1160 = norma('Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen el Manual de Buenas Prácticas de Manufactura y la Guía de Inspección de laboratorios de medicamentos [Internet]. Bogotá: Minsalud; 2016', `${MS}/Normatividad_Nuevo/Resoluci%C3%B3n%201160%20de%202016.pdf`);
export const R1229 = norma('Ministerio de Salud y Protección Social. Resolución 1229 de 2013, por la cual se establece el modelo de inspección, vigilancia y control sanitario para los productos de uso y consumo humano [Internet]. Bogotá: Minsalud; 2013', `${DIJ}/resolucion-1229-de-2013.pdf`);
export const D335 = norma('Presidencia de la República de Colombia. Decreto 335 de 2022, por el cual se establece el procedimiento para la obtención de los certificados de cumplimiento de buenas prácticas ante el INVIMA [Internet]. Bogotá: Minsalud; 2022', `${MS}/Normatividad_Nuevo/Decreto%20No.%20335%20de%202022.pdf`);
export const D334 = norma('Presidencia de la República de Colombia. Decreto 334 de 2022, por el cual se establecen disposiciones para la renovación, modificación y suspensión de registros sanitarios de medicamentos [Internet]. Bogotá: Minsalud; 2022', `${DIJ}/decreto-334-de-2022.pdf`);
export const D322 = norma('Presidencia de la República de Colombia. Decreto 322 de 2023, por el cual se modifican los artículos 6, 19, 23, 25, 28 y 29 del Decreto 334 de 2022 [Internet]. Bogotá: Minsalud; 2023', `${DIJ}/decreto-322-de-2023.pdf`);
export const D1474 = norma('Presidencia de la República de Colombia. Decreto 1474 de 2023, por el cual se modifican, entre otros, los artículos 8 y 18 del Decreto 334 de 2022 [Internet]. Bogotá: Minsalud; 2023', `${DIJ}/decreto-1474-de-2023.pdf`);
export const D481 = norma('Presidencia de la República de Colombia. Decreto 481 de 2004, por el cual se dictan normas tendientes a incentivar la oferta de medicamentos vitales no disponibles en el país [Internet]. Bogotá: Minsalud; 2004', `${DIJ}/decreto-0481-de-2004.pdf`);
export const D2498 = norma('Presidencia de la República de Colombia. Decreto 2498 de 2018, por el cual se determina la permanencia de un reglamento técnico en materia de medicamentos vitales no disponibles en el país [Internet]. Bogotá: Minsalud; 2018', `${DIJ}/decreto-2498-de-2018.pdf`);
export const R1763 = norma('Ministerio de Salud y Protección Social. Resolución 1763 de 2026, por la cual se establece el Sistema de Información para la Centralización de Alertas de Abastecimiento de Tecnologías en Salud [Internet]. Bogotá: Minsalud; 2026', `${DIJ}/resolucion-1763-de-2026.pdf`);
export const DESAB = norma('Ministerio de Salud y Protección Social. Desabastecimiento de medicamentos [Internet]. Bogotá: Minsalud', `${MS}/salud/medicamentos-y-tecnologias/Paginas/desabastecimiento.aspx`);

// Guías oficiales
export const Q9 = norma('International Council for Harmonisation. ICH Q9(R1): Quality risk management [Internet]. Ginebra: ICH; 2023', `${ICH}/ICH_Q9(R1)_Guideline_Step4_2025_0115.pdf`);
export const Q10 = norma('International Council for Harmonisation. ICH Q10: Pharmaceutical quality system [Internet]. Ginebra: ICH; 2008', `${ICH}/Q10%20Guideline.pdf`);

// Artículos de revista
const doi = (cita, d) => ({ cita, url: `https://doi.org/${d}` });
export const NURJADI = doi('Nurjadi D, Scherrer M, Frank U, Mutters NT, Heininger A, Späth I, et al. Genomic investigation and successful containment of an intermittent common source outbreak of OXA-48-producing Enterobacter cloacae related to hospital shower drains. Microbiol Spectr. 2021;9(3):e0138021.', '10.1128/Spectrum.01380-21');
export const HIBBERT = doi('Hibbert PD, Thomas MJW, Deakin A, Runciman WB, Braithwaite J, Lomax S, et al. Are root cause analyses recommendations effective and sustainable? An observational study. Int J Qual Health Care. 2018;30(2):124-31.', '10.1093/intqhc/mzx181');
export const POTOTSKAIA = doi('Pototskaia I. Key contamination control trends identified in recent FDA warning letters. PDA J Pharm Sci Technol. 2026 Sep 12 [publicación electrónica].', '10.5731/pdajpst.2026-000063.1');
export const ROTH = doi('Roth L, Bempong D, Babigumira JB, Banoo S, Cooke E, Jeffreys D, et al. Expanding global access to essential medicines: investment priorities for sustainably strengthening medical product regulatory systems. Global Health. 2018;14(1):102.', '10.1186/s12992-018-0421-2');
export const SULEMAN = doi('Suleman S, Belew S, Kebebe D, Duguma M, Teshome H, Hasen G, et al. Quality-by-design principles applied to the establishment of a pharmaceutical quality control laboratory in a resource-limited setting: the lab water. Int J Anal Chem. 2022;2022:2062406.', '10.1155/2022/2062406');
export const SABOGAL = doi('Sabogal De La Pava ML, Tucker EL. Drug shortages in low- and middle-income countries: Colombia as a case study. J Pharm Policy Pract. 2022;15(1):42.', '10.1186/s40545-022-00439-7');
export const HUSSAIN = doi('Hussain R, Pickle E, Lonjin T, Then J, Rivosecchi R, Cassavaugh J, et al. Disruption of normal saline supply chain due to a disaster: an analysis of the impact of normal saline shortage on anesthesia practice in a large hospital system and models toward resiliency. Front Med (Lausanne). 2026;12:1671978.', '10.3389/fmed.2025.1671978');
export const ASSIR = doi('Khan Assir MZ, Ahmad HI, Akram J, Yusuf NW, Kamran U. An outbreak of pyrimethamine toxicity in patients with ischaemic heart disease in Pakistan. Basic Clin Pharmacol Toxicol. 2014;115(3):291-6.', '10.1111/bcpt.12206');
export const IMRAN = doi('Imran M, Shafi H, Mahmood Z, Sarwar M, Usman HF, Tahir MA, et al. Fatal intoxications due to administration of isosorbide tablets contaminated with pyrimethamine. J Forensic Sci. 2016;61(5):1382-5.', '10.1111/1556-4029.13125');
export const SEHNER = doi('Sehner C, Bernier T, Blum K, Clemann N, Glogovac M, Hawkins WA, et al. Comparison of permitted daily exposure (PDE) values for active pharmaceutical ingredients (APIs): evidence of a robust approach. Regul Toxicol Pharmacol. 2024;150:105649.', '10.1016/j.yrtph.2024.105649');
export const BOYAPALLY = doi('Boyapally M. Comparative study of matrix vs. product-specific cleaning validation approaches: a risk-based perspective in pharmaceutical manufacturing. PDA J Pharm Sci Technol. 2026;80(6):731-40.', '10.5731/pdajpst.2026-000007.1');
export const KOHLHAAS = doi('Kohlhaas B, Finke JH. Investigation of differences in mechanisms of die filling between a compaction simulator and a rotary press. Int J Pharm X. 2025;10:100405.', '10.1016/j.ijpx.2025.100405');
export const PUCKHABER = doi('Puckhaber D, Eichler S, Kwade A, Finke JH. Impact of particle and equipment properties on residence time distribution of pharmaceutical excipients in rotary tablet presses. Pharmaceutics. 2020;12(3):283.', '10.3390/pharmaceutics12030283');
export const KOSTIRKO = doi('Kostirko D, Zhao J, Lavigne M, Hermant B, Totten L. A rapid review of best practices in the development of risk registers for public health emergency management. Front Public Health. 2023;11:1200438.', '10.3389/fpubh.2023.1200438');
export const WIRTZ = doi('Wirtz AL, Monsees EA, Gibbs KA, Myers AL, Burns AN, Lee BR, et al. Integration of a Lean daily management system into an antimicrobial stewardship program. Pediatr Qual Saf. 2021;6(2):e384.', '10.1097/pq9.0000000000000384');
export const HADDAD = doi('Haddad G, Greene A. Quality risk management: a role-based competency model. PDA J Pharm Sci Technol. 2020;74(1):58-72.', '10.5731/pdajpst.2019.10496');
