/**
 * Referencias de la unidad 3. Cada clase importa las que cita y las numera
 * según su propio orden; el numeral citado se pasa al llamar la función.
 *
 * Leído el 22 y el 23-dic-2026:
 *   completo: ICH Q10 (4-jun-2008);
 *   por partes: ICH Q9(R1), secciones 1 a 6.1; preguntas y respuestas Q8/Q9/Q10
 *     (R5), secciones 3, 5 y 6; OMS TRS 986 Anexo 2, sección 1; Resolución 1160
 *     de 2016, artículos 1 a 11, Anexo 1 numerales 1 a 10 y 17, y Anexo 3
 *     numerales 1.1 a 1.8; Resolución 1403 de 2007, artículos 1 y 17; Decreto
 *     780 de 2016, artículos 2.5.3.10.2 y 2.5.3.10.12;
 *   texto completo en PubMed Central: VanDuyse 2021 y, por partes (métodos y
 *     resultados de aspecto), Regis 2021;
 *   solo el resumen de PubMed: Aaberg 2021, Takahashi 2023 y 2024, Charoo 2019,
 *     Boukhaldi 2026 y Yousefinezhadi 2015.
 *
 * ISO: no tenemos el texto de ISO 9001:2026 y iso.org no abrió desde aquí. Lo
 * que se dice de ella viene de los extractos que el buscador mostró de las
 * páginas y folletos públicos de iso.org (también las guías del grupo de prácticas
 * de auditoría y del comité TC 176, escritas para la edición de 2015), y del índice que publica la vista
 * previa del organismo esloveno de normalización (SIST). No se citan
 * requisitos ni numerales de la norma.
 *
 * PIC/S y Unión Europea: sus textos no se pudieron abrir. La comparación se
 * hace con OMS TRS 986.
 */
const CITADO = '[citado 22 dic 2026]';

export const Q10 = (donde) => ({ cita: `International Council for Harmonisation. ICH Q10: Pharmaceutical quality system [Internet]. Ginebra: ICH; 2008 ${CITADO}. ${donde}. Disponible en:`, url: 'https://database.ich.org/sites/default/files/Q10%20Guideline.pdf' });
export const Q9 = (donde) => ({ cita: `International Council for Harmonisation. ICH Q9(R1): Quality risk management [Internet]. Ginebra: ICH; 2023 ${CITADO}. ${donde}. Disponible en:`, url: 'https://database.ich.org/sites/default/files/ICH_Q9(R1)_Guideline_Step4_2025_0115.pdf' });
export const QA = (donde) => ({ cita: `International Council for Harmonisation. Q8, Q9 and Q10 questions and answers (R5) [Internet]. Ginebra: ICH; 2024 ${CITADO}. ${donde}. Disponible en:`, url: 'https://database.ich.org/sites/default/files/ICH_Q9(R1)_Annex_1_Q8Q9Q10_QAs(R5)_1030.pdf' });
export const OMS = (donde) => ({ cita: `Organización Mundial de la Salud. WHO good manufacturing practices for pharmaceutical products: main principles. Serie de Informes Técnicos 986, Anexo 2 [Internet]. Ginebra: OMS; 2014 ${CITADO}. ${donde}. Disponible en:`, url: 'https://www.who.int/publications/m/item/trs986-annex2' });
export const R1160 = (donde) => ({ cita: `Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen los Manuales de Buenas Prácticas de Manufactura y las Guías de Inspección de laboratorios de medicamentos [Internet]. Bogotá: Minsalud; 2016 ${CITADO}. ${donde}. Disponible en:`, url: 'https://www.minsalud.gov.co/Normatividad_Nuevo/Resoluci%C3%B3n%201160%20de%202016.pdf' });
export const R1403 = (donde) => ({ cita: `Ministerio de la Protección Social. Resolución 1403 de 2007, por la cual se determina el Modelo de Gestión del Servicio Farmacéutico [Internet]. Bogotá: Minsalud; 2007 ${CITADO}. ${donde}. Disponible en:`, url: 'https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ/Resoluci%C3%B3n_1403_de_2007.pdf' });
export const D780 = (donde) => ({ cita: `Presidencia de la República de Colombia. Decreto 780 de 2016, Único Reglamentario del Sector Salud y Protección Social [Internet]. Bogotá: Minsalud; 2016 ${CITADO}. ${donde}. Disponible en:`, url: 'https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/DE/DIJ/decreto-780-unico-modificado-2016.pdf' });

export const ISO_PAGINA = { cita: `International Organization for Standardization. ISO 9001:2026, quality management systems [Internet]. Ginebra: ISO; 2026 ${CITADO}. Página de presentación de la norma. Disponible en:`, url: 'https://www.iso.org/quality-management/iso-9001-2026' };
export const ISO_FICHA = { cita: `International Organization for Standardization. ISO 9001:2026 factsheet [Internet]. Ginebra: ISO; 2026 ${CITADO}. Disponible en:`, url: 'https://www.iso.org/files/live/sites/isoorg/files/standards/popular_standards/iso_9000_quality_management/ISO9001-2026_Factsheet.pdf' };
export const ISO_USO = { cita: `International Organization for Standardization. ISO 9001:2026, how to use it [Internet]. Ginebra: ISO; 2026 ${CITADO}. Disponible en:`, url: 'https://www.iso.org/files/live/sites/isoorg/files/store/en/PUB100373.pdf' };
export const ISO_MITOS = { cita: `International Organization for Standardization. ISO 9001 made simple: separating myths from facts [Internet]. Ginebra: ISO; 2026 ${CITADO}. Disponible en:`, url: 'https://www.iso.org/files/live/sites/isoorg/files/store/en/PUB100368.pdf' };
export const ISO_ARMONIZADA = { cita: `International Organization for Standardization. Management system standards: harmonized structure [Internet]. Ginebra: ISO; 2026 ${CITADO}. Disponible en:`, url: 'https://www.iso.org/management-system-standards.html' };
export const SIST = { cita: `Slovenski inštitut za standardizacijo. SIST EN ISO 9001:2026 [Internet]. Liubliana: SIST; 2026 ${CITADO}. Vista previa: tabla de contenido. Disponible en:`, url: 'https://standards.iteh.ai/catalog/standards/sist/a94506d5-aeee-49d0-bc53-6157ec1a0d45/sist-en-iso-9001-2026' };
export const TC176 = { cita: `ISO/TC 176/SC 2. Risk-based thinking in ISO 9001:2015 [Internet]. Ginebra: ISO; 2015 ${CITADO}. Disponible en:`, url: 'https://committee.iso.org/files/live/sites/tc176sc2/files/documents/ISO%209001%202015%20-%20Implementation%20guidance%20docs/ISO9001_2015_and_Risk.docx' };

export const APG = { cita: `ISO & IAF. ISO 9001 Auditing Practices Group: policy, objectives and management review [Internet]. Ginebra: ISO; 2016 ${CITADO}. Disponible en:`, url: 'https://committee.iso.org/files/live/sites/tc176/files/documents/ISO%209001%20Auditing%20Practices%20Group%20docs/Auditing%20to%20ISO%209001%202015/APG-PolicyObjectivesManagementReview2015.pdf' };
export const APG_PROCESOS = { cita: `ISO & IAF. ISO 9001 Auditing Practices Group: processes [Internet]. Ginebra: ISO; 2016 ${CITADO}. Disponible en:`, url: 'https://www.iso.org/files/live/sites/tc176sc2/files/documents/ISO%209001%20Auditing%20Practices%20Group%20docs/Auditing%20to%20ISO%209001%202015/APG-Processes2015.pdf' };

const doi = (cita, d) => ({ cita, url: `https://doi.org/${d}` });
export const VANDUYSE = doi('VanDuyse SA, Fulford MJ, Bartlett MG. ICH Q10 Pharmaceutical Quality System Guidance: Understanding Its Impact on Pharmaceutical Quality. AAPS J. 2021;23(6):117.', '10.1208/s12248-021-00657-y');
export const AABERG = doi('Aaberg C, Dahmen H, Davies C, Sandau PL, Srinivasan R. ISO 9001:2015 Versus ICH Q10 - A Comparison. PDA J Pharm Sci Technol. 2021;75(2):188-206.', '10.5731/pdajpst.2020.011692');
export const TAKAHASHI_KM = doi('Takahashi S, Takarada T, Ito K, Shikano M, Sakurai S. Quality Culture and Knowledge Management in the Japanese Pharmaceutical Industry-A Cross-Sectional Study and Case Report. PDA J Pharm Sci Technol. 2023;77(5):350-75.', '10.5731/pdajpst.2022.012797');
export const TAKAHASHI_QC = doi('Takahashi S, Takarada T, Kitamura R, Shikano M, Sakurai S. Creating an Assessment Indicator of Quality Culture Development in the Generic Pharmaceutical Industry in Japan. PDA J Pharm Sci Technol. 2024;78(1):45-69.', '10.5731/pdajpst.2022.012824');
export const CHAROO = doi('Charoo NA, Ali AA, Buha SK, Rahman Z. Lesson Learnt from Recall of Valsartan and Other Angiotensin II Receptor Blocker Drugs Containing NDMA and NDEA Impurities. AAPS PharmSciTech. 2019;20(5):166.', '10.1208/s12249-019-1376-1');
export const BOUKHALDI = doi('Boukhaldi J, Kechkar H, Errami A, Benhsaien I, Kamal N, Bousfiha AA, et al. ISO 9001 in hospitals: a systematic review and implementation framework for clinical services in emerging countries. Int J Qual Health Care. 2026;38(1):mzag006.', '10.1093/intqhc/mzag006');
export const YOUSEFI = doi('Yousefinezhadi T, Mohamadi E, Safari Palangi H, Akbari Sari A. The Effect of ISO 9001 and the EFQM Model on Improving Hospital Performance: A Systematic Review. Iran Red Crescent Med J. 2015;17(12):e23010.', '10.5812/ircmj.23010');
export const REGIS = doi('Regis F, Arsiccio A, Bourlès E, Scutellà B, Pisano R. Surface Treatment of Glass Vials for Lyophilization: Implications for Vacuum-Induced Surface Freezing. Pharmaceutics. 2021;13(11):1766.', '10.3390/pharmaceutics13111766');
