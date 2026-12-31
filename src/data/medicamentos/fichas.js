import { LINKEDIN_URL } from '../../config/links.js';
import { estaPodada } from '../seo/podaPorRendimiento.js';

/**
 * Fichas rápidas de medicamentos para pacientes.
 *
 * Cada línea: slug|nombre|clase|para qué sirve|cuidados|efectos.
 * Son resúmenes educativos, sin dosis personalizadas. Se indexan solo
 * después de la revisión clínica (REVISION_FICHAS).
 */

const raw = `
ketoprofeno|Ketoprofeno|Antiinflamatorio no esteroideo (AINE)|Dolor e inflamación musculoesquelética.|Úlcera o sangrado digestivo; enfermedad renal; embarazo.|Dispepsia; mareo; somnolencia.
dexketoprofeno|Dexketoprofeno|Antiinflamatorio no esteroideo (AINE)|Dolor agudo leve o moderado, como el musculoesquelético o dental.|Úlcera o sangrado digestivo; enfermedad renal; embarazo.|Náuseas; dolor abdominal; mareo.
piroxicam|Piroxicam|Antiinflamatorio no esteroideo (AINE)|Artrosis, artritis y dolor inflamatorio.|Úlcera o sangrado digestivo; enfermedad renal; embarazo.|Dispepsia; edema; fotosensibilidad.
indometacina|Indometacina|Antiinflamatorio no esteroideo (AINE)|Gota, artritis y dolor inflamatorio.|Úlcera o sangrado digestivo; enfermedad renal; embarazo.|Náuseas; cefalea; mareo.
aspirina|Aspirina (ácido acetilsalicílico)|Antiagregante y AINE|En dosis baja, y por indicación médica, prevenir otro infarto, otra angina u otro ataque cerebral. Otras presentaciones, para dolor o fiebre.|Sangrado digestivo; alergia a salicilatos; no dar a menores de 16 años sin indicación médica; embarazo y lactancia.|Dispepsia; sangrado; tinnitus.
clonixinato-lisina|Clonixinato de lisina|Analgésico y antiinflamatorio|Dolor leve a moderado.|Úlcera o sangrado digestivo; enfermedad renal; embarazo.|Náuseas; somnolencia; mareo.
lornoxicam|Lornoxicam|Antiinflamatorio no esteroideo (AINE)|Dolor e inflamación.|Úlcera o sangrado digestivo; enfermedad renal; embarazo.|Dispepsia; cefalea; mareo.
etofenamato|Etofenamato|Antiinflamatorio no esteroideo (AINE)|Dolor musculoesquelético y inflamación local.|Úlcera o sangrado digestivo; enfermedad renal; embarazo.|Enrojecimiento de la piel; picazón; brote; reacción al sol.
cefuroxima|Cefuroxima|Cefalosporina de segunda generación|Infecciones respiratorias, urinarias y de piel por bacterias sensibles.|Alergia a betalactámicos; ajuste renal; colitis por antibióticos.|Diarrea; náuseas; erupción.
cefadroxilo|Cefadroxilo|Cefalosporina de primera generación|Infecciones de piel, garganta y vías urinarias.|Alergia a betalactámicos; ajuste renal; colitis por antibióticos.|Diarrea; náuseas; erupción.
cefixima|Cefixima|Cefalosporina de tercera generación|Infecciones respiratorias y urinarias.|Alergia a betalactámicos; ajuste renal; colitis por antibióticos; embarazo y lactancia.|Diarrea; dolor abdominal; náuseas.
cefpodoxima|Cefpodoxima|Cefalosporina de tercera generación|Infecciones respiratorias, urinarias y de piel.|Alergia a betalactámicos; ajuste renal; colitis por antibióticos.|Diarrea; náuseas; erupción.
cefepima|Cefepima|Cefalosporina de cuarta generación|Infecciones hospitalarias graves por bacterias sensibles.|Uso hospitalario; alergia a betalactámicos; ajuste renal; embarazo y lactancia.|Diarrea; erupción; neurotoxicidad en fallo renal.
meropenem|Meropenem|Carbapenémico|Infecciones graves, casi siempre en el hospital.|Uso hospitalario; alergia a betalactámicos; ajuste renal; no combinar con valproato; evitar en embarazo.|Diarrea; náuseas; convulsiones raras.
gentamicina|Gentamicina|Aminoglucósido|Infecciones bacterianas graves en combinación.|Riesgo renal y auditivo; monitorizar niveles; evitar en embarazo.|Nefrotoxicidad; ototoxicidad; bloqueo neuromuscular.
amikacina|Amikacina|Aminoglucósido|Infecciones graves por bacterias gramnegativas.|Riesgo renal y auditivo; monitorizar niveles; evitar en embarazo.|Nefrotoxicidad; ototoxicidad; bloqueo neuromuscular.
vancomicina|Vancomicina|Glucopéptido|Infecciones graves por grampositivos, incluido MRSA.|Infusión lenta; riesgo renal y auditivo; monitorizar niveles.|Nefrotoxicidad; rubor por infusión; flebitis.
linezolid|Linezolid|Oxazolidinona|Infecciones graves por grampositivos resistentes.|Riesgo de trombocitopenia y neuropatía; interacciones serotoninérgicas.|Trombocitopenia; náuseas; neuropatía.
cloranfenicol|Cloranfenicol|Antibiótico de amplio espectro|En pomada para el ojo, infecciones de la conjuntiva o la córnea que de verdad lo necesitan.|Riesgo grave para la médula ósea, sobre todo tomado y raro en el ojo; no usar si hubo problemas de la sangre; no usar en embarazo ni lactancia.|Hinchazón del ojo o del párpado; visión borrosa pasajera; reacciones alérgicas.
eritromicina|Eritromicina|Macrólido|Infecciones respiratorias, de piel y algunas de transmisión sexual.|QT prolongado; interacciones CYP3A4; evitar en embarazo si hay alternativa.|Náuseas; diarrea; arritmias.
minociclina|Minociclina|Tetraciclina|Infecciones por bacterias sensibles, como algunas uretritis e infecciones respiratorias o de los ojos.|Fotosensibilidad; esofagitis; evitar en embarazo y niños pequeños.|Náuseas; mareo; pigmentación.
tigeciclina|Tigeciclina|Tetraciclina de amplio espectro|Infecciones complicadas de piel y abdomen.|Uso hospitalario; náuseas intensas; evitar en embarazo.|Náuseas; vómito; pancreatitis.
colistina|Colistina|Polimixina|Infecciones graves por bacterias multirresistentes.|Riesgo renal y neurológico; uso hospitalario; monitorizar función renal.|Nefrotoxicidad; parestesias; bloqueo neuromuscular.
terbinafina|Terbinafina|Antifúngico|Tiña de piel, uñas y cuero cabelludo.|Revisar función hepática; interacciones; evitar en embarazo si no es necesario.|Náuseas; cefalea; erupción.
itraconazol|Itraconazol|Antifúngico azólico|Infecciones fúngicas de piel, uñas y sistémicas.|Interacciones CYP3A4; insuficiencia cardíaca; evitar en embarazo.|Náuseas; dolor abdominal; edema.
voriconazol|Voriconazol|Antifúngico azólico|Infecciones fúngicas invasoras graves.|Interacciones múltiples; monitorizar niveles; fotosensibilidad.|Alteraciones visuales; erupción; hepatotoxicidad.
posaconazol|Posaconazol|Antifúngico azólico|Profilaxis y tratamiento de infecciones fúngicas invasoras.|Interacciones; monitorizar niveles; evitar en embarazo.|Náuseas; cefalea; hepatotoxicidad.
anfotericina-b|Anfotericina B|Antifúngico poliénico|Infecciones fúngicas sistémicas graves.|Uso hospitalario; nefrotoxicidad; control de electrolitos; en embarazo, solo si el beneficio supera el riesgo.|Fiebre; escalofríos; nefrotoxicidad.
caspofungina|Caspofungina|Equinocandina|Candidiasis invasora y aspergilosis en casos seleccionados.|Uso hospitalario; ajuste hepático; interacciones; embarazo; no dar pecho.|Fiebre; náuseas; elevación de enzimas.
griseofulvina|Griseofulvina|Antifúngico|Tiña del cuero cabelludo, piel y uñas.|Interacciones; evitar en embarazo; control hepático.|Cefalea; náuseas; erupción.
valaciclovir|Valaciclovir|Antiviral|Herpes zóster (culebrilla), herpes genital y de la piel, y fuegos en los labios.|Ajuste renal; hidratación; evitar en embarazo si no es necesario.|Náuseas; cefalea; insuficiencia renal rara.
oseltamivir|Oseltamivir|Antiviral|Gripe por influenza en casos indicados.|Iniciar pronto; ajuste renal; no sustituye la vacuna.|Náuseas; vómito; cefalea.
bisoprolol|Bisoprolol|Betabloqueador|Hipertensión, angina e insuficiencia cardíaca.|No suspender de golpe; bradicardia; asma grave; embarazo y lactancia.|Fatiga; mareo; bradicardia.
nebivolol|Nebivolol|Betabloqueador|Hipertensión e insuficiencia cardíaca en casos seleccionados.|No suspender de golpe; bradicardia; no usar con asma, actual o pasada; evitar en embarazo y lactancia.|Fatiga; mareo; cefalea.
labetalol|Labetalol|Betabloqueador con efecto alfa|Hipertensión, incluida la del embarazo.|Bradicardia; asma; hipotensión.|Mareo; fatiga; hipotensión.
nifedipino|Nifedipino|Calcioantagonista dihidropiridínico|Hipertensión y angina.|Edema; hipotensión; no partir la tableta de liberación prolongada.|Edema; rubor; cefalea.
diltiazem|Diltiazem|Calcioantagonista no dihidropiridínico|Angina e hipertensión.|Evitar en insuficiencia cardíaca con FEVI baja; interacciones; no usar en embarazo ni lactancia.|Estreñimiento; edema; bradicardia.
verapamilo|Verapamilo|Calcioantagonista no dihidropiridínico|Angina, hipertensión y arritmias seleccionadas.|Evitar en insuficiencia cardíaca con FEVI baja; estreñimiento.|Estreñimiento; edema; bradicardia.
ivabradina|Ivabradina|Inhibidor de la corriente If|Angina e insuficiencia cardíaca con frecuencia elevada.|Solo con ritmo sinusal; bradicardia; evitar en fibrilación auricular; no usar en embarazo ni lactancia.|Bradicardia; fosfenos; mareo.
digoxina|Digoxina|Glucósido cardíaco|Insuficiencia cardíaca y control de frecuencia en fibrilación auricular.|Índice terapéutico estrecho; potasio y función renal; toxicidad.|Náuseas; visión alterada; bradicardia.
amiodarona|Amiodarona|Antiarrítmico de clase III|Arritmias ventriculares y auriculares seleccionadas.|Tiroides, hígado, pulmón y ojos; múltiples interacciones; evitar en embarazo y lactancia.|Bradicardia; fotosensibilidad; disfunción tiroidea.
nitroglicerina|Nitroglicerina|Nitrato|Aliviar o prevenir un ataque de angina de pecho.|No combinar con inhibidores de PDE5; hipotensión; evitar en embarazo y lactancia.|Cefalea; rubor; mareo.
isosorbide|Isosorbide|Nitrato|Prevención de angina.|Tolerancia; no combinar con PDE5; hipotensión; evitar en los primeros tres meses del embarazo.|Cefalea; rubor; mareo.
hidralazina|Hidralazina|Vasodilatador arterial|Hipertensión moderada o grave e insuficiencia cardíaca, junto con otros medicamentos.|Taquicardia; lupus farmacológico; no se aconseja en los primeros seis meses del embarazo.|Cefalea; rubor; palpitaciones.
minoxidil|Minoxidil|Vasodilatador arterial|Hipertensión grave, en tabletas. La loción para la caída del pelo es otro producto.|Retención de líquidos; taquicardia; evitar en embarazo y lactancia.|Hirsutismo; edema; taquicardia.
doxazosina|Doxazosina|Alfabloqueador|Hipertensión y síntomas prostáticos.|Hipotensión al ponerse de pie, sobre todo al empezar; avisar antes de una cirugía de cataratas; no usar en lactancia salvo indicación médica.|Mareo; hipotensión; somnolencia.
clonidina|Clonidina|Agonista alfa-2 central|Hipertensión arterial.|No suspender de golpe; sedación; rebote hipertensivo; no dar a niños ni adolescentes; evitar en embarazo y lactancia.|Somnolencia; sequedad de boca; bradicardia.
torasemida|Torasemida|Diurético de asa|Hinchazón (edema) por enfermedad del corazón, del hígado o del riñón.|Electrolitos y función renal; deshidratación; evitar en embarazo y lactancia.|Hipopotasemia; mareo; aumento de la micción.
bumetanida|Bumetanida|Diurético de asa|Retención de líquido (edema) e hipertensión.|Electrolitos y función renal; deshidratación.|Hipopotasemia; mareo; aumento de la micción.
indapamida|Indapamida|Diurético tipo tiazida|Hipertensión arterial.|Electrolitos; gota; función renal; evitar en embarazo y lactancia.|Hipopotasemia; mareo; hiperuricemia.
clortalidona|Clortalidona|Diurético tipo tiazida|Hipertensión arterial.|Electrolitos; gota; función renal; no usar en embarazo.|Hipopotasemia; mareo; hiperglucemia.
sacubitrilo-valsartan|Sacubitrilo/valsartán|Inhibidor de neprilisina y ARA-II|Insuficiencia cardíaca con FEVI reducida.|No con IECA; hipotensión; potasio y función renal; no usar en embarazo ni lactancia.|Hipotensión; hiperpotasemia; mareo.
ranolazina|Ranolazina|Antiangular|Angina crónica en pacientes seleccionados.|QT; interacciones; no usar en enfermedad moderada o grave del hígado ni grave del riñón; evitar en embarazo y lactancia.|Estreñimiento; mareo; prolongación del QT.
fenofibrato|Fenofibrato|Fibrato|Triglicéridos altos y dislipidemia mixta.|Miopatía con estatinas; función renal y hepática; embarazo y lactancia.|Dispepsia; mialgia; elevación de enzimas.
gemfibrozilo|Gemfibrozilo|Fibrato|Triglicéridos altos.|Miopatía con estatinas; evitar en enfermedad hepática.|Dispepsia; mialgia; cálculos biliares.
acido-bempedoico|Ácido bempedoico|Inhibidor de la síntesis de colesterol|Colesterol LDL alto.|Problemas musculares si se combina con estatinas; ácido úrico alto; evitar en embarazo.|Mialgia; hiperuricemia; elevación de enzimas.
glimepirida|Glimepirida|Sulfonilurea|Diabetes tipo 2.|Hipoglucemia; ajuste renal; comidas regulares; no usar en embarazo ni lactancia.|Hipoglucemia; aumento de peso; náuseas.
glipizida|Glipizida|Sulfonilurea|Diabetes tipo 2.|Hipoglucemia; ajuste renal; comidas regulares.|Hipoglucemia; aumento de peso; erupción.
pioglitazona|Pioglitazona|Tiazolidinediona|Diabetes tipo 2 con resistencia a la insulina.|Retención de líquidos; insuficiencia cardíaca; fracturas.|Edema; aumento de peso; insuficiencia cardíaca.
acarbosa|Acarbosa|Inhibidor de alfa-glucosidasa|Diabetes tipo 2 posprandial.|Flatulencia; hipoglucemia con otros fármacos.|Flatulencia; diarrea; dolor abdominal.
dulaglutida|Dulaglutida|Agonista del receptor de GLP-1|Diabetes tipo 2 y reducción de riesgo cardiovascular.|Digestivo; pancreatitis; evitar en embarazo.|Náuseas; diarrea; hipoglucemia con insulina.
insulina-glargina|Insulina glargina|Insulina basal|Diabetes que requiere insulina basal.|Hipoglucemia; rotación de sitios; conservación.|Hipoglucemia; lipohipertrofia; reacciones locales.
insulina-aspart|Insulina aspart|Insulina rápida|Diabetes que requiere insulina en comidas.|Hipoglucemia; aplicar antes de comer; rotación.|Hipoglucemia; reacciones locales; aumento de peso.
insulina-lispro|Insulina lispro|Insulina rápida|Diabetes que requiere insulina en comidas.|Hipoglucemia; aplicar antes de comer; rotación.|Hipoglucemia; reacciones locales; aumento de peso.
insulina-nph|Insulina NPH|Insulina intermedia|Diabetes que requiere insulina basal o intermedia.|Hipoglucemia; suspensión uniforme; rotación.|Hipoglucemia; reacciones locales; aumento de peso.
insulina-degludec|Insulina degludec|Insulina basal de acción ultralarga|Diabetes que requiere insulina basal.|Hipoglucemia; rotación; conservación.|Hipoglucemia; reacciones locales; aumento de peso.
budesonida|Budesonida|Corticoide inhalado y oral|Asma, EPOC y enfermedades inflamatorias intestinales.|Enjuagar la boca; candidiasis; no sustituye el rescate.|Candidiasis oral; disfonía; irritación.
fluticasona|Fluticasona|Corticoide inhalado|Asma y rinitis alérgica.|Enjuagar la boca; técnica inhalatoria; candidiasis.|Candidiasis oral; disfonía; irritación.
beclometasona|Beclometasona|Corticoide inhalado|Asma, para prevenir los síntomas.|Enjuagar la boca; técnica inhalatoria; candidiasis.|Candidiasis oral; disfonía; irritación.
formoterol|Formoterol|Agonista beta-2 de larga acción|Asma y EPOC, siempre con corticoide en asma.|No usar solo en asma; temblor; palpitaciones.|Temblor; palpitaciones; cefalea.
salmeterol|Salmeterol|Agonista beta-2 de larga acción|Asma y EPOC, siempre con corticoide en asma.|No usar solo en asma; temblor; palpitaciones.|Temblor; palpitaciones; cefalea.
tiotropio|Tiotropio|Anticolinérgico de larga acción|EPOC y asma en casos seleccionados.|Sequedad de boca; glaucoma; retención urinaria.|Sequedad de boca; tos; retención urinaria.
umeclidinio|Umeclidinio|Anticolinérgico de larga acción|Enfermedad pulmonar obstructiva crónica.|Sequedad de boca; glaucoma; retención urinaria.|Sequedad de boca; tos; retención urinaria.
ipratropio|Ipratropio|Anticolinérgico de corta acción|EPOC, como tratamiento de mantenimiento. No se usa solo en un ataque.|Glaucoma; retención urinaria; sequedad.|Sequedad de boca; tos; irritación.
roflumilast|Roflumilast|Inhibidor de PDE4|EPOC con bronquitis crónica y exacerbaciones.|Pérdida de peso; digestivo; salud mental.|Diarrea; náuseas; pérdida de peso.
omalizumab|Omalizumab|Anticuerpo anti-IgE|Asma alérgica grave y urticaria crónica.|Reacciones alérgicas; uso especializado.|Reacciones locales; anafilaxia rara; cefalea.
dupilumab|Dupilumab|Anticuerpo anti-IL-4/IL-13|Asma grave, dermatitis atópica y poliposis nasal.|Uso especializado; conjuntivitis; reacciones locales.|Conjuntivitis; reacciones locales; cefalea.
mepolizumab|Mepolizumab|Anticuerpo anti-IL-5|Asma eosinofílica grave.|Uso especializado; reacciones alérgicas.|Cefalea; reacciones locales; faringitis.
pantoprazol|Pantoprazol|Inhibidor de la bomba de protones|Reflujo y prevención de úlceras por antiinflamatorios.|Tomar antes de comer; uso prolongado; interacciones; embarazo y lactancia.|Cefalea; diarrea; hipomagnesemia.
rabeprazol|Rabeprazol|Inhibidor de la bomba de protones|Reflujo, úlcera y síndrome de Zollinger-Ellison.|Tomar antes de comer; uso prolongado; interacciones.|Cefalea; diarrea; hipomagnesemia.
famotidina|Famotidina|Antagonista H2|Reflujo y úlcera.|Ajuste renal; interacciones; uso prolongado; evitar en embarazo y lactancia.|Cefalea; mareo; estreñimiento.
sucralfato|Sucralfato|Protector gástrico|Úlcera y gastritis.|Separar de otros medicamentos; estreñimiento.|Estreñimiento; sequedad de boca; náuseas.
misoprostol|Misoprostol|Análogo de prostaglandina|Prevención de úlcera por AINE y usos ginecológicos.|Embarazo; contracciones; diarrea.|Diarrea; dolor abdominal; sangrado.
granisetron|Granisetrón|Antiemético 5-HT3|Náuseas y vómito por quimioterapia.|QT; estreñimiento; uso especializado.|Estreñimiento; cefalea; elevación de enzimas.
trimebutina|Trimebutina|Modulador de la motilidad|Síndrome de intestino irritable y molestias digestivas.|Embarazo; obstrucción intestinal; somnolencia.|Sequedad de boca; somnolencia; náuseas.
mebeverina|Mebeverina|Antiespasmódico|Síndrome de intestino irritable.|Embarazo; obstrucción; no recomendada en menores de 18 años.|Reacciones alérgicas en la piel; mareo; náuseas.
rifaximina|Rifaximina|Antibiótico intestinal|Algunas infecciones del intestino y amonio alto en la sangre por enfermedad del hígado.|Embarazo; diarrea; resistencia.|Flatulencia; dolor abdominal; náuseas.
mesalazina|Mesalazina|Aminosalicilato|Colitis ulcerosa y enfermedad inflamatoria intestinal.|Función renal; alergia a salicilatos; embarazo.|Dolor abdominal; diarrea; cefalea.
sulfasalazina|Sulfasalazina|Aminosalicilato|Colitis ulcerosa y artritis inflamatoria.|Alergia a sulfas; función renal; embarazo.|Náuseas; erupción; alteraciones sanguíneas.
acido-ursodesoxicolico|Ácido ursodesoxicólico|Ácido biliar|Colestasis y enfermedades hepáticas seleccionadas.|Diarrea; control hepático; embarazo.|Diarrea; náuseas; prurito.
escitalopram|Escitalopram|ISRS|Depresión y ansiedad.|No suspender de golpe; QT; interacciones serotoninérgicas; vigilar ideas de hacerse daño; embarazo y lactancia.|Náuseas; insomnio; disfunción sexual.
citalopram|Citalopram|ISRS|Depresión, trastorno de pánico y trastorno obsesivo-compulsivo.|QT; no suspender de golpe; interacciones.|Náuseas; somnolencia; disfunción sexual.
paroxetina|Paroxetina|ISRS|Depresión y trastornos de ansiedad, como el pánico y el obsesivo-compulsivo.|No suspender de golpe; interacciones; embarazo.|Náuseas; somnolencia; disfunción sexual.
venlafaxina|Venlafaxina|IRSN|Depresión y ansiedad.|No suspender de golpe; presión; interacciones; vigilar ideas de hacerse daño; embarazo y lactancia.|Náuseas; sudoración; hipertensión.
duloxetina|Duloxetina|IRSN|Depresión, ansiedad y dolor de los nervios por la diabetes.|No suspender de golpe; no usar con enfermedad del hígado ni grave del riñón; interacciones; vigilar ideas de hacerse daño; embarazo y lactancia.|Náuseas; somnolencia; sudoración.
bupropion|Bupropión|Antidepresivo noradrenérgico y dopaminérgico|Depresión en adultos.|Convulsiones; no usar con epilepsia ni con un trastorno de la alimentación, ahora o antes; vigilar ideas de hacerse daño; interacciones; embarazo y lactancia.|Insomnio; sequedad de boca; ansiedad.
mirtazapina|Mirtazapina|Antidepresivo noradrenérgico y serotoninérgico|Depresión en adultos.|Sedación; aumento de peso; no suspender de golpe; vigilar ideas de hacerse daño; fiebre o llagas en la boca; embarazo y lactancia.|Somnolencia; aumento de apetito; mareo.
risperidona|Risperidona|Antipsicótico atípico|Esquizofrenia, manía y, por poco tiempo, agresividad persistente en algunos casos.|Rigidez y movimientos involuntarios; prolactina; peso y azúcar; más riesgo de infarto cerebral en mayores con demencia; embarazo y lactancia.|Somnolencia; aumento de peso; hiperprolactinemia.
olanzapina|Olanzapina|Antipsicótico atípico|Esquizofrenia y trastorno bipolar.|Peso, azúcar y grasas de la sangre; sueño; no suspender de golpe; no se recomienda en mayores con demencia; glaucoma; embarazo; no dar pecho.|Aumento de peso; somnolencia; hiperglucemia.
aripiprazol|Aripiprazol|Antipsicótico atípico|Esquizofrenia y episodios de manía del trastorno bipolar.|Inquietud que no deja estar quieto; azúcar en la sangre; impulsos nuevos, como jugar o comprar; ideas de hacerse daño; mayores con demencia; no suspender por cuenta propia; embarazo; no dar pecho.|Acatisia; insomnio; náuseas.
`;

const campos = (linea) => {
  const [slug, nombre, clase, para, cuidados, efectos] = linea.split('|');
  return {
    slug,
    nombre,
    clase,
    para,
    cuidados: cuidados.split(';').map((x) => x.trim()).filter(Boolean),
    efectos: efectos.split(';').map((x) => x.trim()).filter(Boolean),
  };
};

export const FICHAS = raw.trim().split('\n').map(campos);
export const FICHA_POR_SLUG = new Map(FICHAS.map((f) => [f.slug, f]));
export const fichaPorSlug = (slug) => FICHA_POR_SLUG.get(slug) || null;

/** Revisión clínica: vacío hasta que Karla lea las fichas. */
export const REVISION_FICHAS = {
  'ketoprofeno': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'dexketoprofeno': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'piroxicam': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'indometacina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'aspirina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'clonixinato-lisina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'lornoxicam': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'etofenamato': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'cefuroxima': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'cefadroxilo': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'cefixima': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'cefpodoxima': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'cefepima': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'meropenem': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'gentamicina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'amikacina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'vancomicina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'linezolid': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'cloranfenicol': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'eritromicina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'minociclina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'tigeciclina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'colistina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'terbinafina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'itraconazol': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'voriconazol': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'posaconazol': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'anfotericina-b': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'caspofungina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'griseofulvina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'valaciclovir': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'oseltamivir': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'bisoprolol': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'nebivolol': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'labetalol': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'nifedipino': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'diltiazem': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'verapamilo': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'ivabradina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'digoxina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'amiodarona': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'nitroglicerina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'isosorbide': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'hidralazina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'minoxidil': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'doxazosina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'clonidina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'torasemida': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'bumetanida': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'indapamida': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'clortalidona': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'sacubitrilo-valsartan': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'ranolazina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'fenofibrato': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'gemfibrozilo': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'acido-bempedoico': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'glimepirida': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'glipizida': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'pioglitazona': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'acarbosa': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'dulaglutida': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'insulina-glargina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'insulina-aspart': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'insulina-lispro': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'insulina-nph': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'insulina-degludec': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'budesonida': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'fluticasona': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'beclometasona': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'formoterol': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'salmeterol': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'tiotropio': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'umeclidinio': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'ipratropio': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'roflumilast': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'omalizumab': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'dupilumab': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'mepolizumab': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'pantoprazol': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'rabeprazol': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'famotidina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'sucralfato': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'misoprostol': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'granisetron': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'trimebutina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'mebeverina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'rifaximina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'mesalazina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'sulfasalazina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'acido-ursodesoxicolico': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'escitalopram': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'citalopram': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'paroxetina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'venlafaxina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'duloxetina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'bupropion': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'mirtazapina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'risperidona': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'olanzapina': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
  'aripiprazol': { revisor: 'Karla Hernández, Química Farmacéutica', revisorUrl: LINKEDIN_URL, reviewedAt: '2026-11-18' },
};
export const fichaRevisada = (slug) => Boolean(REVISION_FICHAS[slug]);
/**
 * Fichas reescritas a mano con contenido propio: las únicas que se indexan.
 *
 * 21-dic-2026 (Search Console, aprobado por Karla): las 100 fichas son de
 * plantilla, con unas 170 palabras y frases armadas por piezas («pertenece
 * al grupo de antiagregante y aine»). Google ya las dejaba en «Rastreada,
 * sin indexar» y competían con /vademecum y /articulos por el mismo
 * medicamento. Siguen respondiendo y enlazando (noindex,follow) y salen del
 * sitemap. Para devolver una al índice: reescríbela, pásala por la revisión
 * clínica y agrega su slug aquí.
 */
export const FICHAS_REESCRITAS = new Set([]);
// Poda por rendimiento (12-dic-2026): cero impresiones y ficha delgada → fuera del índice.
export const robotsDeFicha = (slug) => (
  FICHAS_REESCRITAS.has(slug) && fichaRevisada(slug) && !estaPodada(`/medicamentos/${slug}`) ? 'index,follow' : 'noindex,follow'
);

export const META_FICHAS = {
  titulo: 'Fichas de medicamentos para pacientes | Edvanta',
  h1: 'Fichas de medicamentos, explicadas con claridad',
  descripcion: 'Fichas educativas de medicamentos: para qué sirven, cuidados, efectos secundarios y cuándo consultar. Sin dosis personalizadas.',
};
