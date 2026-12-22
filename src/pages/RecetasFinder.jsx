/**
 * ============================================================
 *  RecetasFinder.jsx — /recetas
 *  Buscador de recetas de Feliz Sin Tiroides: por texto, tipo de
 *  comida, condición y dieta. La ficha completa abre en un diálogo.
 *  Los datos están en data/nutricion/fst_recetas_master.json.
 * ============================================================
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { Clock, CookingPot, Flame, Salad, Users, X } from 'lucide-react';
import FstHeader from '../components/fst/FstHeader';
import FstFooter from '../components/fst/FstFooter';
import { AvisoSalud, BotonMas, Flecha, Heroe, Icono, Pg, SinResultados } from '../components/programas/Piezas';
import { updatePageSeo } from '../utils/seo';
import recetasData from '../../data/nutricion/fst_recetas_master.json';

const RECETAS = recetasData.recetas || [];

const TIPOS = [
  { key: 'todos', label: 'Todas' },
  { key: 'desayuno', label: 'Desayunos' },
  { key: 'almuerzo', label: 'Almuerzos' },
  { key: 'cena', label: 'Cenas' },
  { key: 'snack', label: 'Snacks' },
  { key: 'sopa', label: 'Sopas' },
];

const CONDICIONES = [
  { key: '', label: 'Cualquier condición' },
  { key: 'hipotiroidismo', label: 'Hipotiroidismo' },
  { key: 'hashimoto_no_celiaco', label: 'Hashimoto (sin celiaquía)' },
  { key: 'hashimoto_celiaco', label: 'Hashimoto + celiaquía' },
  { key: 'graves_hipertiroidismo', label: 'Graves / hipertiroidismo' },
  { key: 'post_tiroidectomia_estable', label: 'Post-tiroidectomía' },
  { key: 'cancer_tiroides_estable', label: 'Cáncer de tiroides (estable)' },
  { key: 'pre_radioyodo', label: 'Preparación para radioyodo' },
  { key: 'hipoparatiroidismo_postquirurgico', label: 'Hipoparatiroidismo' },
];

const DIETAS = [
  { key: 'vegana', label: 'Vegana', test: r => r.vegana },
  { key: 'vegetariana', label: 'Vegetariana', test: r => r.vegetariana },
  { key: 'singluten', label: 'Sin gluten', test: r => r.naturalmente_sin_gluten },
  { key: 'bajoyodo', label: 'Baja en yodo', test: r => r.low_iodine_compatible },
];

/** Tono de cada clasificación: apta, con cuidado o por ahora no. */
const TONO = {
  APTA: 'si',
  APTA_CON_MODIFICACION: 'ojo',
  NO_PRIORITARIA: 'gris',
  EVITAR_TEMPORALMENTE: 'no',
  REQUIERE_REVISION_PROFESIONAL: 'ojo',
};
const CODE_LABEL = {
  APTA: 'Apta',
  APTA_CON_MODIFICACION: 'Con ajuste',
  NO_PRIORITARIA: 'No prioritaria',
  EVITAR_TEMPORALMENTE: 'Evitar (temporal)',
  REQUIERE_REVISION_PROFESIONAL: 'Requiere revisión',
};

function clasifOf(recipe, condKey) {
  const v = recipe?.condition_matrix?.[condKey];
  if (!v) return null;
  const idx = v.indexOf('—');
  const code = (idx === -1 ? v : v.slice(0, idx)).trim();
  const justif = idx === -1 ? '' : v.slice(idx + 1).trim();
  return { code, justif };
}

const condLabel = (key) => CONDICIONES.find(c => c.key === key)?.label || '';

const POR_TANDA = 12;
const sinTildes = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const etiquetasDe = (r) => [
  r.naturalmente_sin_gluten && 'Sin gluten',
  r.vegana ? 'Vegana' : r.vegetariana && 'Vegetariana',
  r.low_iodine_compatible && 'Baja en yodo',
].filter(Boolean);

function Clasificacion({ codigo }) {
  return <span className={`pr-clas ${TONO[codigo] || 'gris'}`}>{CODE_LABEL[codigo] || codigo}</span>;
}

/* La ficha completa. <dialog> trae el foco, Escape y el fondo. */
function Ficha({ receta, cond, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current && !ref.current.open) ref.current.showModal?.();
  }, []);
  return (
    <dialog ref={ref} className="pr-ficha" aria-labelledby="receta-nombre" onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      <div>
        <header>
          <div>
            <small>{receta.tipo_comida}</small>
            <h2 id="receta-nombre">{receta.nombre}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Cerrar la receta"><Icono de={X} /></button>
        </header>
        <p>{receta.descripcion}</p>
        <ul className="pf">
          <li><Icono de={Clock} />{receta.tiempo_preparacion_min} min</li>
          <li><Icono de={CookingPot} />Dificultad {receta.dificultad}</li>
          <li><Icono de={Users} />{receta.porciones} {Number(receta.porciones) === 1 ? 'porción' : 'porciones'}</li>
          <li><Icono de={Flame} />~{receta.energia_estimada_kcal} kcal*</li>
        </ul>
        {etiquetasDe(receta).length > 0 && <p className="pr-eti">{etiquetasDe(receta).join(' · ')}</p>}

        <div className="pr-ficha__dos">
          <div>
            <h3>Ingredientes</h3>
            <ul className="pr-ing">
              {receta.ingredientes.map((i, k) => <li key={k}>{i.ingrediente} <span>{i.medida_casera}</span></li>)}
            </ul>
          </div>
          <div>
            <h3>Preparación</h3>
            <ol className="pr-prep">
              {receta.preparacion.map((p, k) => <li key={k}>{p}</li>)}
            </ol>
          </div>
        </div>

        <h3>Compatibilidad por condición</h3>
        <ul className="pr-comp">
          {CONDICIONES.filter((c) => c.key).map((c) => {
            const cl = clasifOf(receta, c.key);
            return cl && (
              <li key={c.key} className={cond === c.key ? 'on' : undefined}>
                <span>{c.label}</span><Clasificacion codigo={cl.code} />
              </li>
            );
          })}
        </ul>

        {receta.clinical_rationale && (<><h3>Por qué</h3><p>{receta.clinical_rationale}</p></>)}

        {receta.adaptaciones && Object.keys(receta.adaptaciones).length > 0 && (
          <>
            <h3>Adaptaciones</h3>
            <ul className="pr-ada">
              {Object.entries(receta.adaptaciones).map(([k, v]) => <li key={k}><b>{k.replace(/_/g, ' ')}:</b> {v}</li>)}
            </ul>
          </>
        )}

        <p className="pr-pie">Información educativa de apoyo nutricional. No reemplaza la indicación de tu médico o nutricionista. Los valores nutricionales (*) son estimados.</p>
      </div>
    </dialog>
  );
}

export default function RecetasFinder() {
  const [query, setQuery] = useState('');
  const [tipo, setTipo] = useState('todos');
  const [cond, setCond] = useState('');
  const [diets, setDiets] = useState([]);
  const [tope, setTope] = useState(POR_TANDA);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    return updatePageSeo({
      title: 'Buscador de recetas para la tiroides | Feliz Sin Tiroides',
      description: 'Buscador de recetas y menús para acompañar tu alimentación con salud tiroidea.',
      canonical: 'https://edvanta.co/recetas',
      robots: 'noindex,follow',
    });
  }, []);

  useEffect(() => { setTope(POR_TANDA); }, [query, tipo, cond, diets]);

  const toggleDiet = (key) => setDiets((d) => (d.includes(key) ? d.filter((x) => x !== key) : [...d, key]));
  const limpiar = () => { setQuery(''); setTipo('todos'); setCond(''); setDiets([]); };
  const conFiltros = Boolean(cond || tipo !== 'todos' || diets.length > 0 || query);

  const results = useMemo(() => {
    const q = sinTildes(query.trim());
    return RECETAS.filter((r) => {
      if (q && !(sinTildes(r.nombre).includes(q) || (r.ingredientes || []).some((i) => sinTildes(i.ingrediente).includes(q)))) return false;
      if (tipo !== 'todos' && r.tipo_comida !== tipo) return false;
      for (const key of diets) {
        const d = DIETAS.find((x) => x.key === key);
        if (d && !d.test(r)) return false;
      }
      if (cond) {
        const cl = clasifOf(r, cond);
        if (!cl || cl.code === 'EVITAR_TEMPORALMENTE') return false;
      }
      return true;
    });
  }, [query, tipo, cond, diets]);

  return (
    <div className="min-h-screen bg-white">
      <FstHeader />
      <main>
        <Pg>
          <Heroe
            imagen={{
              src: '/img/nutricion.jpg', ancho: 900, alto: 600, encuadre: 'center 60%',
              alt: 'Verduras, granos, frutas y semillas frescas en recipientes',
            }}
            ficha={{ icono: CookingPot, linea: 'Con ingredientes y pasos', destacado: `${RECETAS.length} recetas` }}
            migas={[{ to: '/', label: 'Inicio' }, { to: '/feliz-sin-tiroides', label: 'Feliz Sin Tiroides' }, { label: 'Recetas' }]}
            icono={Salad}
            etiqueta="Recetas de Feliz Sin Tiroides"
            titulo={<>Encuentra recetas <em>según tu tiroides</em></>}
            lead="Busca por ingrediente y mira si la receta va con tu condición, tu dieta y el momento del día."
            buscador={{
              etiqueta: 'Buscar receta o ingrediente', ejemplo: 'Arepa, avena, pollo…',
              valor: query, onCambio: setQuery, sugerencias: ['Huevo', 'Avena', 'Pollo'], destino: 'recetas',
            }}
          />

          <section id="recetas" className="s2">
            <div className="wrap pr-lado pr-lado--arriba">
              <aside aria-label="Filtros de recetas">
                <fieldset className="pr-gfil">
                  <legend>Tipo de comida</legend>
                  <div className="pr-fil">
                    {TIPOS.map((t) => <button key={t.key} type="button" aria-pressed={tipo === t.key} onClick={() => setTipo(t.key)}>{t.label}</button>)}
                  </div>
                </fieldset>
                <div className="pr-gfil">
                  <label htmlFor="receta-condicion">Condición tiroidea</label>
                  <select id="receta-condicion" value={cond} onChange={(e) => setCond(e.target.value)}>
                    {CONDICIONES.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
                  </select>
                </div>
                <fieldset className="pr-gfil">
                  <legend>Dieta</legend>
                  <div className="pr-fil">
                    {DIETAS.map((d) => <button key={d.key} type="button" aria-pressed={diets.includes(d.key)} onClick={() => toggleDiet(d.key)}>{d.label}</button>)}
                  </div>
                </fieldset>
              </aside>

              <div>
                <h2 className="pr-fuera">Recetas</h2>
                <div className="pr-cuenta">
                  <p role="status">
                    {results.length} {results.length === 1 ? 'receta' : 'recetas'}
                    {cond && ` para ${condLabel(cond).toLowerCase()}`}
                    {query.trim() && ` con «${query.trim()}»`}
                  </p>
                  {conFiltros && results.length > 0 && <button type="button" className="ul pr-enl" onClick={limpiar}>Quitar filtros</button>}
                </div>
                {results.length === 0 ? (
                  <SinResultados texto="No encontramos recetas con esos filtros." onLimpiar={limpiar} />
                ) : (
                  <ul className="pr-rec">
                    {results.slice(0, tope).map((r) => {
                      const cl = cond ? clasifOf(r, cond) : null;
                      return (
                        <li key={r.recipe_id}>
                          <button type="button" aria-haspopup="dialog" onClick={() => setSelected(r)}>
                            <span>
                              <small>{r.tipo_comida} · {r.tiempo_preparacion_min} min · ~{r.energia_estimada_kcal} kcal</small>
                              <h3>{r.nombre}</h3>
                              <span className="pr-rec__d">{r.descripcion}</span>
                              {cl && <span className="pr-rec__c"><Clasificacion codigo={cl.code} />{cl.justif}</span>}
                              {!cl && etiquetasDe(r).length > 0 && <span className="pr-eti">{etiquetasDe(r).join(' · ')}</span>}
                            </span>
                            <Flecha />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
                {results.length > tope && <BotonMas onClick={() => setTope(results.length)}>Mostrar las {results.length} recetas</BotonMas>}
              </div>
            </div>
          </section>

          <AvisoSalud>
            Apoyo nutricional educativo basado en reglas verificadas. No reemplaza la indicación de tu equipo de salud. Valores nutricionales estimados.
          </AvisoSalud>
          {selected && <Ficha receta={selected} cond={cond} onClose={() => setSelected(null)} />}
        </Pg>
      </main>
      <FstFooter />
    </div>
  );
}
