/**
 * Referencias del Curso de Marketing Farmacéutico con Inteligencia Artificial.
 * Los datos bibliográficos se copiaron de PubMed el 31-dic-2026. Las páginas de
 * ayuda de Claude y las normas se leyeron ese mismo día. Cada clase importa
 * las que cita y las numera según su propio orden.
 */
import { readFileSync } from 'node:fs';
import { OMSLMM, SEIFI, HERRERAPECO, ANDRIKYAN } from '../marketing-digital-4/fuentes.mjs';

export { RES1896, DEC334 } from '../marketing-fundamentos-1/fuentes.mjs';
export { LEY1581 } from '../marketing-digital-1/fuentes.mjs';
export { RES15321 } from '../marketing-promocion-4/fuentes.mjs';
export { OMSLMM, SEIFI, HERRERAPECO, ANDRIKYAN };

const IMAGENES = JSON.parse(readFileSync(new URL('./imagenes.json', import.meta.url), 'utf8'));
export const revista = (nombre, despuesDe, alt, pie, cambios = '') => {
  const src = `/img/clases/${nombre}.webp`;
  const { ancho, alto, credito } = IMAGENES[src];
  return { tipo: 'revista', despuesDe, src, ancho, alto, alt, pie, credito: { ...credito, cambios } };
};

const r = (cita, doi) => ({ cita, url: `https://doi.org/${doi}` });
const ayuda = (titulo, url) => ({ cita: `Anthropic. ${titulo} [Internet]. San Francisco: Anthropic; [citado 31 dic 2026].`, url });

/* Inteligencia artificial: qué tan confiable es. */
export const BHATTACHARYYA = r('Bhattacharyya M, Miller VM, Bhattacharyya D, Miller LE. High Rates of Fabricated and Inaccurate References in ChatGPT-Generated Medical Content. Cureus. 2023;15(5):e39238.', '10.7759/cureus.39238');
export const OAMI = r('Oami T, Okada Y, Maeda K, Nakada TA. Performance of large language models and prompt engineering strategies for data extraction in systematic reviews. Front Digit Health. 2026;8:1799623.', '10.3389/fdgth.2026.1799623');
export const NASSI = r('Nassi-Calò L. The use of Generative Artificial Intelligence in Scholarly Communication. Rev Lat Am Enfermagem. 2025;33:e4560.', '10.1590/1518-8345.0000.4560');
export const GIM = r('Gim N, Wu Y, Blazes M, Lee CS, Wang RK, Lee AY. A Clinician’s Guide to Sharing Data for AI in Ophthalmology. Invest Ophthalmol Vis Sci. 2024;65(6):21.', '10.1167/iovs.65.6.21');
export const HAN = r('Han J, Chen S, Li M, Shi J, Pang X, Peng Z. Calibrating trust in generative artificial intelligence for clinical communication through Chinese medical humanism. Front Public Health. 2026;14:2018714.', '10.3389/fpubh.2026.2018714');
export const MAHAN = r('Mahan M, Fronizer L, Exantus S, Poonawalla I, Dixon S, Rastegar J. Feasibility of applying generative AI to create managed care pharmacy formulary reviews. Am J Health Syst Pharm. 2026:zxag373. Publicación electrónica anticipada.', '10.1093/ajhp/zxag373');
export const ASHRAF = r('Ashraf AR, Mackey TK, Fittler A. Search Engines and Generative Artificial Intelligence Integration: Public Health Risks and Recommendations to Safeguard Consumers Online. JMIR Public Health Surveill. 2024;10:e53086.', '10.2196/53086');

/* Pedir bien. */
export const MESKO = r('Meskó B. Prompt Engineering as an Important Emerging Skill for Medical Professionals: Tutorial. J Med Internet Res. 2023;25:e50638.', '10.2196/50638');
export const LIUPROMPT = r('Liu J, Liu F, Wang C, Liu S. Prompt Engineering in Clinical Practice: Tutorial for Clinicians. J Med Internet Res. 2025;27:e72644.', '10.2196/72644');
export const ANDALIB = r('Andalib S, Spina A, Halaseh FF, Thiagarajan AB, Vermani R, Liang J, et al. An Organized Approach to Using Large Language Models for Medical Information. West J Emerg Med. 2025;27(1):194-204.', '10.5811/westjem.46577');

/* Comentarios y clientes. */
export const LIUCOMENTARIOS = r('Liu S, McCoy AB, Wright AP, Nelson SD, Huang SS, Ahmad HB, et al. Why do users override alerts? Utilizing large language model to summarize comments and optimize clinical decision support. J Am Med Inform Assoc. 2024;31(6):1388-1396.', '10.1093/jamia/ocae041');
export const KLEIN = r('Klein A, Song J, Chim J, Keren L, Triantafyllopoulos A, Schuller B, et al. Clinical Summaries of Social Media Timelines for Mental Health Monitoring: Human Versus Large Language Model Comparative Evaluation Study. JMIR Form Res. 2026;10:e71230.', '10.2196/71230');
export const GOYANES = r('Goyanes M. Using large language models to generate synthetic respondents in survey research: a scoping review of applications, validity, and methodological challenges. Front Res Metr Anal. 2026;11:1995393.', '10.3389/frma.2026.1995393');

/* Escribir para el público. */
export const OVELMAN = r('Ovelman C, Kugley S, Gartlehner G, Viswanathan M. The use of a large language model to create plain language summaries of evidence reviews in healthcare: A feasibility study. Cochrane Evid Synth Methods. 2024;2(2):e12041.', '10.1002/cesm.12041');
export const AGUSTSDOTTIR = r('Ágústsdóttir DH, Rosenberg J, Baker JJ. ChatGPT-4o Compared With Human Researchers in Writing Plain-Language Summaries for Cochrane Reviews: A Blinded, Randomized Non-Inferiority Controlled Trial. Cochrane Evid Synth Methods. 2025;3(4):e70037.', '10.1002/cesm.70037');
export const FREY = r('Frey SM, Milne Wenderlich A, Craig C, Yin HS, Montes G. Prompting generative artificial intelligence to create plain language patient education materials. Patient Educ Couns. 2026;152:109832.', '10.1016/j.pec.2026.109832');
export const XIA = r('Xia D, Song M, Zhu T. A comparison of the persuasiveness of human and ChatGPT generated pro-vaccine messages for HPV. Front Public Health. 2024;12:1515871.', '10.3389/fpubh.2024.1515871');
export const PAPAZOVA = r('Papazova I, Hasan A, Khorikian-Ghazari N. Biased AI generated images of mental illness: does AI adopt our stigma? Eur Arch Psychiatry Clin Neurosci. 2025;275(8):2563-2565.', '10.1007/s00406-025-01998-x');
export const STOKEL = r('Stokel-Walker C. Deepfakes and doctors: How people are being fooled by social media scams. BMJ. 2024;386:q1319.', '10.1136/bmj.q1319');

/* Rinitis alérgica. */
export const WANG = r('Wang H, Ji Q, Liao C, Tian L. A systematic review and meta-analysis of loratadine combined with montelukast for the treatment of allergic rhinitis. Front Pharmacol. 2023;14:1287320.', '10.3389/fphar.2023.1287320');
export const PAOLETTI = r('Paoletti G, Giua C, Marti A, Baio MA, Valli N, Ridolo E, et al. ARIA-Italy managing allergic rhinitis and asthma in a changing world: The role of the Pharmacist. World Allergy Organ J. 2025;18(5):101055.', '10.1016/j.waojou.2025.101055');
export const CHEW = r('Chew CC, Lim XJ, Letchumanan P, Rajan P, Chong CP. Pharmacist-Led Education Intervention for Adults With Allergic Rhinitis: A Randomized Clinical Trial. JAMA Netw Open. 2025;8(7):e2517160.', '10.1001/jamanetworkopen.2025.17160');

/* Ayuda oficial de Claude y documentos de protección de datos. */
export const PROYECTOS = ayuda('What are projects?', 'https://support.claude.com/en/articles/9517075');
export const CREARPROYECTO = ayuda('How can I create and manage projects?', 'https://support.claude.com/en/articles/9519177');
export const ARCHIVOS = ayuda('Upload files to Claude', 'https://support.claude.com/en/articles/8241126');
export const PRIVACIDAD = ayuda('Is my data used for model training?', 'https://privacy.claude.com/en/articles/10023580');
export const ERRORESCLAUDE = ayuda('Claude is providing incorrect or misleading responses. What’s going on?', 'https://support.claude.com/en/articles/8525154');
export const BUSQUEDA = ayuda('Enable and use web search', 'https://support.claude.com/en/articles/10684626');
export const ALUCINACIONES = ayuda('Reduce hallucinations', 'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations');
export const NOTEBOOK = { cita: 'Google. Learn about Gemini Notebook [Internet]. Mountain View: Google; [citado 31 dic 2026].', url: 'https://support.google.com/notebooklm/answer/16164461' };
export const SIC002 = { cita: 'Superintendencia de Industria y Comercio. Circular Externa 002 de 2024: lineamientos sobre el tratamiento de datos personales en sistemas de inteligencia artificial. Diario Oficial 52856; 22 de agosto de 2024.', url: 'https://cancilleria.gov.co/sites/default/files/Normograma/docs/circular_superindustria_0002_2024.htm' };
