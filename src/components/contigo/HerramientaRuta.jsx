/**
 * ============================================================
 *  HerramientaRuta.jsx — La herramienta de cada ruta por condición
 *
 *   escala    un control deslizante sobre los rangos de un examen
 *   renal     TFG y albúmina en el mapa de riesgo de KDIGO
 *   presion   dos cifras; manda la que quede en el rango más alto
 *   semaforo  señales que se marcan: verde, amarillo o rojo
 *   informe   un informe de ejemplo con sus términos explicados
 *
 *  Todo ocurre en la pantalla. Lo que la persona marca NO se guarda,
 *  no se envía y no se mide en la analítica: son datos de salud.
 * ============================================================
 */

import { useId, useState } from 'react';
import { ClipboardList, Info, ShieldCheck } from 'lucide-react';
import { Icono, Nota } from './PacientesPg';
import {
  ALBUMINA, ETAPAS_RENALES, RANGOS_PRESION, etapaRenal, rangoPresion, riesgoRenal, zonaDe,
} from '../../data/edvanta/condiciones';

const formato = (n, decimales = 0) => n.toLocaleString('es-CO', { minimumFractionDigits: decimales, maximumFractionDigits: decimales });

/** Control deslizante con los rangos pintados debajo. zonas: [{ hasta, tono }] */
function Deslizador({ etiqueta, unidad, min, max, paso = 1, decimales = 0, valor, onCambio, zonas, lectura }) {
  const id = useId();
  const tramos = zonas.map((z, i) => {
    const desde = i ? Math.min(zonas[i - 1].hasta, max) : min;
    return { ...z, ancho: Math.max(0, Math.min(z.hasta, max) - Math.max(desde, min)) };
  });
  return (
    <div className="pr-des">
      <div className="pr-des__cab">
        <label htmlFor={id}>{etiqueta}</label>
        <span className="num" aria-hidden="true">{formato(valor, decimales)} <small>{unidad}</small></span>
      </div>
      <div className="pr-des__pista">
        <span aria-hidden="true">
          {tramos.map((z) => <i key={`${z.tono}-${z.hasta}`} className={`t-${z.tono}`} style={{ flexGrow: z.ancho }} />)}
        </span>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={paso}
          value={valor}
          aria-valuetext={`${formato(valor, decimales)} ${unidad}${lectura ? `, ${lectura}` : ''}`}
          onChange={(e) => onCambio(Number(e.target.value))}
        />
      </div>
      <div className="pr-des__lim" aria-hidden="true"><span>{formato(min, decimales)}</span><span>{formato(max, decimales)} o más</span></div>
    </div>
  );
}

function Resultado({ tono, titulo, children, ejemplo = false }) {
  return (
    <div className={`pr-res t-${tono}`} role="status">
      {ejemplo && <small>Ejemplo. Mueve el control para ver tu caso</small>}
      <h3>{titulo}</h3>
      {children}
    </div>
  );
}

function Opciones({ leyenda, opciones, valor, onCambio }) {
  const nombre = useId();
  return (
    <fieldset className="pr-op">
      <legend>{leyenda}</legend>
      <div>
        {opciones.map((o) => (
          <label key={o.id} className={valor === o.id ? 'on' : ''}>
            <input type="radio" name={nombre} value={o.id} checked={valor === o.id} onChange={() => onCambio(o.id)} />
            {o.nombre}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Escala({ datos }) {
  const [cual, setCual] = useState(datos.pruebas[0].id);
  const [valores, setValores] = useState({});
  const p = datos.pruebas.find((x) => x.id === cual);
  const valor = valores[cual] ?? p.inicial;
  const zona = zonaDe(p, valor);
  return (
    <>
      <Opciones leyenda="¿Qué examen tienes?" opciones={datos.pruebas} valor={cual} onCambio={setCual} />
      <p className="pr-exp">{p.explica}</p>
      <Deslizador
        key={cual}
        etiqueta="Tu resultado"
        {...p}
        valor={valor}
        onCambio={(v) => setValores((x) => ({ ...x, [cual]: v }))}
        lectura={zona.nombre}
      />
      <Resultado tono={zona.tono} titulo={zona.nombre} ejemplo={valores[cual] === undefined}><p>{zona.texto}</p></Resultado>
    </>
  );
}

const ZONAS_TFG = [
  { hasta: 15, tono: 'rojo' }, { hasta: 30, tono: 'rojo' }, { hasta: 45, tono: 'naranja' }, { hasta: 60, tono: 'ambar' }, { hasta: 120, tono: 'verde' },
];
const SIN_DATO = { id: '', nombre: 'No me la han medido' };

function Renal() {
  const [tfg, setTfg] = useState(null);
  const [alb, setAlb] = useState('');
  const valor = tfg ?? 52;
  const etapa = etapaRenal(valor);
  const riesgo = alb ? riesgoRenal(valor, alb) : null;
  return (
    <>
      <Deslizador etiqueta="Tu TFG" unidad="ml/min" min={5} max={120} valor={valor} onCambio={setTfg} zonas={ZONAS_TFG} lectura={`categoría ${etapa.id}`} />
      <Opciones leyenda="Tu albúmina en orina (cociente albúmina/creatinina)" opciones={[...ALBUMINA, SIN_DATO]} valor={alb} onCambio={setAlb} />
      <div className="pr-renal">
        <table className="pr-mapa">
          <caption className="pc-fuera">Mapa de riesgo según la filtración y la albúmina en orina</caption>
          <thead><tr><th scope="col">TFG</th>{ALBUMINA.map((a) => <th key={a.id} scope="col">{a.id}</th>)}</tr></thead>
          <tbody>
            {[...ETAPAS_RENALES].reverse().map((e) => (
              <tr key={e.id} className={e.id === etapa.id ? 'on' : ''}>
                <th scope="row">{e.id}</th>
                {ALBUMINA.map((a) => {
                  const r = riesgoRenal(e.desde, a.id);
                  const aqui = e.id === etapa.id && a.id === alb;
                  return <td key={a.id} className={`t-${r.tono}${aqui ? ' aqui' : ''}`}><span className="pc-fuera">{r.nombre}{aqui ? ' (tu resultado)' : ''}</span></td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <Resultado tono={riesgo ? riesgo.tono : 'neutro'} titulo={`${etapa.id}: ${etapa.nombre.toLowerCase()}`} ejemplo={tfg === null}>
          <p>{etapa.texto}</p>
          <p>{riesgo
            ? <><strong>{riesgo.nombre}</strong> según el mapa. Mientras más alto es el riesgo, más seguidos deben ser los controles.</>
            : <><strong>Te falta la mitad del mapa.</strong> Pregunta por el cociente albúmina/creatinina en orina: es un examen sencillo.</>}
          </p>
        </Resultado>
      </div>
    </>
  );
}

const zonasDe = (clave, max) => RANGOS_PRESION.map((r, i) => ({ tono: r.tono, hasta: RANGOS_PRESION[i + 1]?.[clave] ?? max }));

function Presion() {
  const [cifras, setCifras] = useState(null);
  const { sis, dia } = cifras || { sis: 128, dia: 78 };
  const rango = rangoPresion(sis, dia);
  const cambiar = (campo) => (v) => setCifras({ sis, dia, [campo]: v });
  return (
    <>
      <Deslizador etiqueta="Presión sistólica (la de arriba)" unidad="mmHg" min={80} max={200} valor={sis} onCambio={cambiar('sis')} zonas={zonasDe('sis', 200)} lectura={rango.nombre} />
      <Deslizador etiqueta="Presión diastólica (la de abajo)" unidad="mmHg" min={40} max={130} valor={dia} onCambio={cambiar('dia')} zonas={zonasDe('dia', 130)} lectura={rango.nombre} />
      {dia >= sis
        ? <Resultado tono="neutro" titulo="Revisa las cifras"><p>La de arriba siempre es mayor que la de abajo. Mira de nuevo la pantalla de tu tensiómetro.</p></Resultado>
        : <Resultado tono={rango.tono} titulo={`${sis}/${dia}: ${rango.nombre.toLowerCase()}`} ejemplo={!cifras}><p>{rango.texto}</p></Resultado>}
    </>
  );
}

function Semaforo({ datos }) {
  const [marcados, setMarcados] = useState([]);
  const [nada, setNada] = useState(false);
  const nivel = Math.max(0, ...marcados.map((i) => datos.signos[i].nivel));
  const listo = nada || marcados.length > 0;
  const r = datos.niveles[nivel];
  const alternar = (i) => {
    setNada(false);
    setMarcados((m) => (m.includes(i) ? m.filter((x) => x !== i) : [...m, i]));
  };
  const grupo = (n, titulo) => (
    <fieldset className="pr-sig">
      <legend>{titulo}</legend>
      {datos.signos.map((s, i) => s.nivel === n && (
        <label key={s.texto}>
          <input type="checkbox" checked={marcados.includes(i)} onChange={() => alternar(i)} />
          <span>{s.texto}</span>
        </label>
      ))}
    </fieldset>
  );
  return (
    <div className="pr-sem">
      <div>
        {grupo(2, 'Ahora mismo')}
        {grupo(1, 'En los últimos días')}
        <fieldset className="pr-sig">
          <legend className="pc-fuera">Sin señales</legend>
          <label>
            <input type="checkbox" checked={nada} onChange={() => { setNada(!nada); setMarcados([]); }} />
            <span>Nada de esto me está pasando</span>
          </label>
        </fieldset>
      </div>
      <div className={`pr-sem__lado${listo ? ' listo' : ''}`}>
        <div className="pr-luz" aria-hidden="true">
          {[2, 1, 0].map((n) => <i key={n} className={`${datos.niveles[n].tono}${listo && nivel === n ? ' on' : ''}`} />)}
        </div>
        {listo
          ? <Resultado tono={r.tono} titulo={r.nombre}><p>{r.texto}</p></Resultado>
          : <Resultado tono="neutro" titulo="Marca lo que sientes"><p>Empieza por las señales de «Ahora mismo». Si tienes alguna, no sigas leyendo: busca ayuda.</p></Resultado>}
      </div>
    </div>
  );
}

function Informe({ datos }) {
  const [elegido, setElegido] = useState(0);
  const [tipo, estadio, t, n, m, hormonas, her2] = datos.terminos.map((x, i) => (
    <button key={x.t} type="button" className={i === elegido ? 'on' : ''} aria-pressed={i === elegido} onClick={() => setElegido(i)}>{x.t}</button>
  ));
  const x = datos.terminos[elegido];
  return (
    <div className="pr-inf">
      <div className="pr-hoja">
        <small><Icono de={ClipboardList} />Informe de ejemplo, no es de una persona real</small>
        <p><b>Diagnóstico:</b> {tipo} de mama.</p>
        <p><b>Estadificación:</b> {estadio} ({t} {n} {m}).</p>
        <p><b>Biomarcadores:</b> {hormonas}, {her2}.</p>
      </div>
      <Resultado tono="lila" titulo={x.nombre}><p>{x.texto}</p></Resultado>
    </div>
  );
}

const TIPOS = { escala: Escala, renal: Renal, presion: Presion, semaforo: Semaforo, informe: Informe };

export default function HerramientaRuta({ datos }) {
  const Tipo = TIPOS[datos.tipo];
  return (
    <section className="s2 te" id="herramienta">
      <div className="wrap">
        <div className="s2h">
          <h2>{datos.titulo}</h2>
          <p>{datos.texto}</p>
        </div>
        <div className="pr-caja"><Tipo datos={datos} /></div>
        <div className="pr-notas">
          <Nota icono={Info}>{datos.nota}</Nota>
          <Nota icono={ShieldCheck}>Esta herramienta orienta, no diagnostica. Lo que marques se queda en tu pantalla: no lo guardamos ni lo enviamos.</Nota>
        </div>
      </div>
    </section>
  );
}
