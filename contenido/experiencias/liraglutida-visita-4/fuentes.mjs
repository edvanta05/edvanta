/**
 * Referencias de la unidad 4 del Curso de liraglutida para visitadores
 * médicos. Las citas se armaron con los datos de Europe PMC el 27-dic-2026;
 * los resúmenes se leyeron completos en PubMed o en PMC. Las normas se leyeron
 * completas en el normograma del INVIMA ese mismo día, y la guía de la OMS en
 * el informe técnico 1043 descargado de su repositorio.
 * Cada clase importa las que cita y las numera según su propio orden.
 */
const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const web = (cita, url) => ({ cita, url });
const norma = (cita, archivo) => ({ cita, url: `https://normograma.invima.gov.co/normograma/compilacion/docs/${archivo}.htm` });

/* Ya citadas en las unidades 2 y 3. */
export { EMA_DIABETES, EMA_PESO, INVIMA_DIABETES_2026, INVIMA_PESO_2025 } from '../liraglutida-visita-2/fuentes.mjs';
export { INVIMA_RES_2024015321 } from '../liraglutida-visita-3/fuentes.mjs';

/* Biosimilares: marco regulatorio. */
export const OMS_BIOSIMILARES = web('World Health Organization. Guidelines on evaluation of biosimilars. En: WHO Expert Committee on Biological Standardization: seventy-fifth report. Ginebra: OMS; 2022. Anexo 3 (WHO Technical Report Series, No. 1043) [consultado el 27 de diciembre de 2026].', 'https://iris.who.int/handle/10665/362194');
export const DEC1782 = norma('Ministerio de Salud y Protección Social. Decreto 1782 de 2014, por el cual se establecen los requisitos y el procedimiento para las evaluaciones farmacológica y farmacéutica de los medicamentos biológicos en el trámite del registro sanitario. Diario Oficial 49278; 18 de septiembre de 2014.', 'decreto_1782_2014');
export const RES4490 = norma('Ministerio de Salud y Protección Social. Resolución 4490 de 2016, por la cual se expide la Guía de Evaluación de la Inmunogenicidad para los Medicamentos Biológicos, modificada por la Resolución 553 de 2017. Diario Oficial 50010; 28 de septiembre de 2016.', 'resolucion_minsaludps_4490_2016');
export const MASCARENHAS = r('Mascarenhas-Melo F, Diaz M, Gonçalves MBS, Vieira P, Bell V, Viana S, et al. An overview of biosimilars: development, quality, regulatory issues, and management in healthcare. Pharmaceuticals (Basel). 2024;17(2):235.', '10.3390/ph17020235');

/* Biosimilares y genéricos de liraglutida. */
export const ESTEGHAMATI = r('Esteghamati A, Zamanzadeh M, Malek M, Khaledi M, Monavari A, Najafi L, et al. Efficacy and safety of a biosimilar liraglutide (Melitide) versus the reference liraglutide (Victoza) in people with type 2 diabetes mellitus: a randomized, double-blind, noninferiority clinical trial. Diabetes Ther. 2023;14(11):1889-1902.', '10.1007/s13300-023-01462-w');
export const KRISHNAN = r('Krishnan K, Raman S, Anand Moses CR, Rajesh RP, Gupta A, Mudaliar V, et al. Phase 3 efficacy and safety trial of proposed liraglutide biosimilar for reduction of glycosylated hemoglobin (HbA1c) in patients with type 2 diabetes mellitus. Diabetes Res Clin Pract. 2024;207:111034.', '10.1016/j.diabres.2023.111034');
export const LIU_BIOEQUIVALENCIA = r('Liu C, Xu H, Yuan F, Chen H, Sheng L, Chen W, et al. Evaluating the bioequivalence and safety of liraglutide injection versus Victoza in healthy Chinese subjects: a randomized, open, two-cycle, self-crossover phase I clinical trial. Front Pharmacol. 2023;14:1326865.', '10.3389/fphar.2023.1326865');
export const DE_GROOT = r('De Groot AS, Mattei A, Gabriel B, Calderini J, Roberts BJ, Lelias S, et al. Immunogenicity of generic peptide impurities: current orthogonal approaches. Pharm Res. 2025;42(5):805-818.', '10.1007/s11095-025-03843-1');
export const TANG = r('Tang Y, Tang C, Lu X, Xing X. Assessment of innate immune response modulating impurities (IIRMI) in synthetic peptide drugs (liraglutide). Biochem Biophys Res Commun. 2025;771:151967.', '10.1016/j.bbrc.2025.151967');
export const KIM_MAPEO = r('Kim SH, Kim SS, Kim HJ, Park EJ, Na DH. Peptide mapping analysis of synthetic semaglutide and liraglutide for generic development of drugs originating from recombinant DNA technology. J Pharm Biomed Anal. 2025;256:116682.', '10.1016/j.jpba.2025.116682');
export const GHOSH = r('Ghosh S, Sethi B, Kalra S, Baruah MP, Mane A, Choudhari S, et al. Effect of liraglutide biosimilar vs. reference liraglutide on weight reduction in T2DM patients with obesity: post hoc analysis of phase III trial. Cardiovasc Diabetol Endocrinol Rep. 2025;11(1):6.', '10.1186/s40842-025-00219-7');
export const GHOSH_CORRECCION = r('Ghosh S, Sethi B, Kalra S, Baruah MP, Mane A, Choudhari S, et al. Correction: Effect of liraglutide biosimilar vs. reference liraglutide on weight reduction in T2DM patients with obesity: post hoc analysis of phase III trial. Cardiovasc Diabetol Endocrinol Rep. 2025;11(1):19.', '10.1186/s40842-025-00233-9');

/* Información, publicidad y promoción en Colombia. */
export const DEC334 = norma('Ministerio de Salud y Protección Social. Decreto 334 de 2022, por el cual se establecen disposiciones para la renovación, modificación y suspensión de registros sanitarios de medicamentos y de información y publicidad de medicamentos y productos fitoterapéuticos. Capítulo V, con el numeral 16.5 modificado por el Decreto 1036 de 2022. Diario Oficial 51970; 8 de marzo de 2022.', 'decreto_0334_2022');
export const RES1896 = norma('Ministerio de Salud y Protección Social. Resolución 1896 de 2023, por la cual se regula la información no publicitaria, promoción, publicidad y comercialización de medicamentos y productos fitoterapéuticos. Diario Oficial 52588; 23 de noviembre de 2023.', 'resolucion_minsaludps_1896_2023');
export const RES2881 = norma('Ministerio de Salud y Protección Social. Resolución 2881 de 2018, por la cual se crea el Registro de Transferencias de Valor del Sector Salud. Diario Oficial 50645; 5 de julio de 2018.', 'resolucion_minsaludps_2881_2018');
export const LEY1438_DADIVAS = norma('Congreso de la República de Colombia. Ley 1438 de 2011, por medio de la cual se reforma el Sistema General de Seguridad Social en Salud. Artículo 106, modificado por el artículo 133 de la Ley 1474 de 2011. Diario Oficial 47957; 19 de enero de 2011.', 'ley_1438_2011');
export const INVIMA_GLP1 = web('Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Recomendaciones de uso adecuado de medicamentos con el grupo de principios activos análogos a GLP-1. Información de seguridad 3000-0294-2025 [Internet]. Bogotá: INVIMA; 16 de julio de 2025 [consultado el 27 de diciembre de 2026].', 'https://www.invima.gov.co/alertas-sanitarias/recomendaciones-de-uso-adecuado-de-medicamentos-con-el-grupo-de-principios-activos-analogos-a-glp-1');

/* Uso fuera de indicación, calidad de la información y visita médica. */
export const VAN_NORMAN = r('Van Norman GA. Off-label use vs off-label marketing of drugs: part 1: off-label use, patient harms and prescriber responsibilities. JACC Basic Transl Sci. 2023;8(2):224-233.', '10.1016/j.jacbts.2022.12.011');
export const SPINELLI = r('Spinelli KJ, Oakes AH, Chiu ST, Imboden MT, Miller A, Jain S, et al. Health disparity clusters of off label prescriptions for glucagon-like peptide 1 receptor agonists. Am J Med Open. 2025;13:100100.', '10.1016/j.ajmo.2025.100100');
export const OYAMA = r('Oyama R, Okuhara T, Furukawa E, Okada H, Kiuchi T. Quality assessment of medical institutions\' websites regarding prescription drug misuse of glucagon-like peptide-1 receptor agonists by off-label use for weight loss: website evaluation study. JMIR Form Res. 2025;9:e68792.', '10.2196/68792');
export const ROME = r('Rome BN, Dancel E, Chaitoff A, Trombetta D, Roy S, Fanikos P, et al. Academic detailing interventions and evidence-based prescribing: a systematic review. JAMA Netw Open. 2025;8(1):e2453684.', '10.1001/jamanetworkopen.2024.53684');
export const RB_DETAILING = r('R B, Mangalasserri K. Mapping the influence of commercial detailing on prescribing decisions: a scoping review. Cureus. 2026;18(6):e111349.', '10.7759/cureus.111349');
