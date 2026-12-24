/**
 * Las ventanas para editar cada parte del perfil. Cada una guarda por su
 * cuenta y avisa al perfil con lo que respondió el servidor.
 */
import { useId, useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { Modal } from '../ui/Dialog';
import { CARRERAS, useAccion } from '../comunidad/piezas';
import {
  MAXIMOS, MESES_LARGOS, NIVELES_IDIOMA, TIPOS_EXPERIENCIA, mesDeHoy,
} from './datos';

/** Aptitudes que suelen pedir en farmacia, calidad y regulatorio. */
export const APTITUDES_SUGERIDAS = [
  'Atención farmacéutica', 'Conciliación de medicamentos', 'Seguimiento farmacoterapéutico', 'Farmacovigilancia',
  'Tecnovigilancia', 'Farmacia hospitalaria', 'Dispensación', 'Buenas prácticas de manufactura', 'Gestión de calidad',
  'Validación de procesos', 'Asuntos regulatorios', 'Registro sanitario INVIMA', 'Educación al paciente',
  'Gestión de inventarios', 'Comunicación asertiva', 'Trabajo en equipo',
];

function Editor({ titulo, descripcion, alCerrar, alGuardar, ocupado, error, quitar, children, tam = 'md' }) {
  const id = useId();
  return (
    <Modal
      open onClose={ocupado ? undefined : alCerrar} dismissable={!ocupado} title={titulo} description={descripcion} size={tam}
      footer={(
        <>
          {quitar && <button type="button" className="rs-btn pf-quitar" onClick={quitar} disabled={ocupado}><Trash2 className="i" aria-hidden="true" />Eliminar</button>}
          <button type="submit" form={id} className="rs-btn g" disabled={ocupado}>{ocupado ? 'Guardando…' : 'Guardar'}</button>
        </>
      )}
    >
      <form id={id} className="pf-form" onSubmit={(e) => { e.preventDefault(); alGuardar(); }} noValidate>
        {children}
        {error && <p className="rs-errm" role="alert">{error}</p>}
      </form>
    </Modal>
  );
}

function Fila({ etiqueta, ayuda, obligatorio, children, contador }) {
  const id = useId();
  return (
    <div className="pf-fila">
      <label htmlFor={id} className="rs-lbl">{etiqueta}{obligatorio && <span aria-hidden="true"> *</span>}</label>
      {children(id)}
      {(ayuda || contador) && <small className="pf-ay">{ayuda}{contador && <span>{contador}</span>}</small>}
    </div>
  );
}

const valor = (set, k) => (e) => set((f) => ({ ...f, [k]: e.target.value }));

export function EditarIntro({ perfil, nombre, alGuardar, alCerrar }) {
  const [f, setF] = useState({
    titular: perfil.titular, ciudad: perfil.ciudad, carreraObjetivo: perfil.carreraObjetivo || '', disponible: perfil.disponible,
  });
  const { ocupado, error, correr } = useAccion();
  return (
    <Editor
      titulo="Editar presentación" descripcion="Lo primero que ven tus colegas al entrar a tu perfil." alCerrar={alCerrar} ocupado={ocupado} error={error}
      alGuardar={() => correr(async () => { await alGuardar({ ...f, carreraObjetivo: f.carreraObjetivo || null }); alCerrar(); })}
    >
      <Fila etiqueta="Nombre" ayuda="Sale de tu cuenta. Para corregirlo, escríbenos desde «¿Necesitas ayuda?».">
        {(id) => <input id={id} className="pf-in" value={nombre} readOnly />}
      </Fila>
      <Fila etiqueta="Titular" obligatorio ayuda="Lo que haces y lo que sabes, en una línea." contador={`${f.titular.length}/220`}>
        {(id) => <input id={id} className="pf-in" maxLength={220} value={f.titular} onChange={valor(setF, 'titular')} placeholder="Por ejemplo, químico farmacéutico · Farmacia clínica · Farmacovigilancia" data-autofocus />}
      </Fila>
      <Fila etiqueta="Ciudad">
        {(id) => <input id={id} className="pf-in" maxLength={80} value={f.ciudad} onChange={valor(setF, 'ciudad')} placeholder="Por ejemplo, Medellín" />}
      </Fila>
      <Fila etiqueta="Carrera objetivo" ayuda="Ordena tu ruta de cursos y las sugerencias del muro.">
        {(id) => (
          <select id={id} className="pf-in" value={f.carreraObjetivo} onChange={valor(setF, 'carreraObjetivo')}>
            <option value="">Sin definir</option>
            {CARRERAS.map(([c, n]) => <option key={c} value={c}>{n}</option>)}
          </select>
        )}
      </Fila>
      <label className="pf-check">
        <input type="checkbox" checked={f.disponible} onChange={(e) => setF((x) => ({ ...x, disponible: e.target.checked }))} />
        <span><b>Disponible para oportunidades</b><small>Tu foto lleva un aro y tu perfil lo dice. Lo ven tus colegas si tu perfil es visible.</small></span>
      </label>
    </Editor>
  );
}

export function EditarAcerca({ perfil, alGuardar, alCerrar }) {
  const [texto, setTexto] = useState(perfil.sobreMi);
  const { ocupado, error, correr } = useAccion();
  return (
    <Editor
      titulo="Editar «Acerca de»" tam="lg" alCerrar={alCerrar} ocupado={ocupado} error={error}
      descripcion="Cuenta en qué te has formado, qué te mueve y qué buscas. Sin teléfono, correo ni documento."
      alGuardar={() => correr(async () => { await alGuardar({ sobreMi: texto }); alCerrar(); })}
    >
      <Fila etiqueta="Acerca de" contador={`${texto.length}/2600`}>
        {(id) => <textarea id={id} className="rs-ta pf-ta" rows={10} maxLength={2600} value={texto} onChange={(e) => setTexto(e.target.value)} data-autofocus />}
      </Fila>
    </Editor>
  );
}

/** Mes y año en dos listas, como en cualquier hoja de vida. */
function MesAnio({ id, valor: v, alCambiar, disabled, etiqueta }) {
  const anioHoy = Number(mesDeHoy().slice(0, 4));
  const [a, m] = v ? v.split('-') : ['', ''];
  const poner = (na, nm) => alCambiar(na && nm ? `${na}-${nm}` : na || nm ? `${na || ''}-${nm || ''}` : '');
  return (
    <div className="pf-ma">
      <select id={id} className="pf-in" aria-label={`${etiqueta}: mes`} value={m || ''} disabled={disabled} onChange={(e) => poner(a, e.target.value)}>
        <option value="">Mes</option>
        {MESES_LARGOS.map((n, i) => <option key={n} value={String(i + 1).padStart(2, '0')}>{n[0].toUpperCase() + n.slice(1)}</option>)}
      </select>
      <select className="pf-in" aria-label={`${etiqueta}: año`} value={a || ''} disabled={disabled} onChange={(e) => poner(e.target.value, m)}>
        <option value="">Año</option>
        {Array.from({ length: anioHoy - 1959 }, (_, i) => anioHoy - i).map((n) => <option key={n} value={n}>{n}</option>)}
      </select>
    </div>
  );
}

const VACIA = { cargo: '', tipo: 'tiempo-completo', organizacion: '', ciudad: '', desde: '', hasta: '', descripcion: '' };

export function EditarExperiencia({ item, alGuardar, alQuitar, alCerrar }) {
  const [f, setF] = useState(item ? { ...VACIA, ...item, hasta: item.hasta || '' } : VACIA);
  const [actual, setActual] = useState(item ? item.actual : true);
  const { ocupado, error, setError, correr } = useAccion();
  const guardar = () => {
    if (!/^\d{4}-\d{2}$/.test(f.desde)) { setError('Elige el mes y el año en que empezaste.'); return; }
    if (!actual && !/^\d{4}-\d{2}$/.test(f.hasta)) { setError('Elige el mes y el año en que terminaste, o marca que sigues en este cargo.'); return; }
    correr(async () => { await alGuardar({ ...f, hasta: actual ? null : f.hasta }); alCerrar(); });
  };
  return (
    <Editor
      titulo={item ? 'Editar experiencia' : 'Agregar experiencia'} tam="lg" alCerrar={alCerrar} ocupado={ocupado} error={error} alGuardar={guardar}
      quitar={item && (() => correr(async () => { await alQuitar(item); alCerrar(); }))}
    >
      <Fila etiqueta="Cargo" obligatorio>
        {(id) => <input id={id} className="pf-in" maxLength={100} value={f.cargo} onChange={valor(setF, 'cargo')} placeholder="Por ejemplo, químico farmacéutico" data-autofocus />}
      </Fila>
      <Fila etiqueta="Tipo de empleo">
        {(id) => (
          <select id={id} className="pf-in" value={f.tipo} onChange={valor(setF, 'tipo')}>
            {Object.entries(TIPOS_EXPERIENCIA).map(([k, n]) => <option key={k} value={k}>{n}</option>)}
          </select>
        )}
      </Fila>
      <Fila etiqueta="Empresa o institución" obligatorio>
        {(id) => <input id={id} className="pf-in" maxLength={100} value={f.organizacion} onChange={valor(setF, 'organizacion')} placeholder="Por ejemplo, Clínica del Norte" />}
      </Fila>
      <Fila etiqueta="Ciudad">
        {(id) => <input id={id} className="pf-in" maxLength={80} value={f.ciudad} onChange={valor(setF, 'ciudad')} placeholder="Por ejemplo, Bucaramanga" />}
      </Fila>
      <label className="pf-check">
        <input type="checkbox" checked={actual} onChange={(e) => setActual(e.target.checked)} />
        <span><b>Trabajo actualmente en este cargo</b></span>
      </label>
      <div className="pf-dos">
        <Fila etiqueta="Fecha de inicio" obligatorio>
          {(id) => <MesAnio id={id} etiqueta="Fecha de inicio" valor={f.desde} alCambiar={(v) => setF((x) => ({ ...x, desde: v }))} />}
        </Fila>
        <Fila etiqueta="Fecha de finalización" obligatorio={!actual}>
          {(id) => <MesAnio id={id} etiqueta="Fecha de finalización" valor={actual ? '' : f.hasta} disabled={actual} alCambiar={(v) => setF((x) => ({ ...x, hasta: v }))} />}
        </Fila>
      </div>
      <Fila etiqueta="Descripción" ayuda="Qué hacías y qué lograste. Sin datos de pacientes." contador={`${f.descripcion.length}/2000`}>
        {(id) => <textarea id={id} className="rs-ta" rows={5} maxLength={2000} value={f.descripcion} onChange={valor(setF, 'descripcion')} />}
      </Fila>
    </Editor>
  );
}

export function EditarEducacion({ item, alGuardar, alQuitar, alCerrar }) {
  const [f, setF] = useState({
    institucion: item?.institucion || '', titulo: item?.titulo || '', desde: item?.desde ? String(item.desde) : '',
    hasta: item?.hasta ? String(item.hasta) : '', descripcion: item?.descripcion || '',
  });
  const { ocupado, error, correr } = useAccion();
  const anioHoy = Number(mesDeHoy().slice(0, 4));
  const anios = (hasta) => Array.from({ length: hasta - 1959 }, (_, i) => hasta - i);
  return (
    <Editor
      titulo={item ? 'Editar educación' : 'Agregar educación'} tam="lg" alCerrar={alCerrar} ocupado={ocupado} error={error}
      alGuardar={() => correr(async () => { await alGuardar({ ...f, desde: f.desde ? Number(f.desde) : null, hasta: f.hasta ? Number(f.hasta) : null }); alCerrar(); })}
      quitar={item && (() => correr(async () => { await alQuitar(item); alCerrar(); }))}
    >
      <Fila etiqueta="Institución" obligatorio>
        {(id) => <input id={id} className="pf-in" maxLength={120} value={f.institucion} onChange={valor(setF, 'institucion')} placeholder="Por ejemplo, Universidad de Antioquia" data-autofocus />}
      </Fila>
      <Fila etiqueta="Título o programa">
        {(id) => <input id={id} className="pf-in" maxLength={120} value={f.titulo} onChange={valor(setF, 'titulo')} placeholder="Por ejemplo, Química farmacéutica" />}
      </Fila>
      <div className="pf-dos">
        <Fila etiqueta="Año de inicio">
          {(id) => <select id={id} className="pf-in" value={f.desde} onChange={valor(setF, 'desde')}><option value="">Año</option>{anios(anioHoy).map((n) => <option key={n} value={n}>{n}</option>)}</select>}
        </Fila>
        <Fila etiqueta="Año de fin (o previsto)">
          {(id) => <select id={id} className="pf-in" value={f.hasta} onChange={valor(setF, 'hasta')}><option value="">Año</option>{anios(anioHoy + 10).map((n) => <option key={n} value={n}>{n}</option>)}</select>}
        </Fila>
      </div>
      <Fila etiqueta="Descripción" contador={`${f.descripcion.length}/1000`}>
        {(id) => <textarea id={id} className="rs-ta" rows={4} maxLength={1000} value={f.descripcion} onChange={valor(setF, 'descripcion')} placeholder="Énfasis, trabajo de grado, reconocimientos." />}
      </Fila>
    </Editor>
  );
}

export function EditarAptitudes({ aptitudes, alGuardar, alCerrar }) {
  const [lista, setLista] = useState(aptitudes.map((a) => a.nombre));
  const [nueva, setNueva] = useState('');
  const { ocupado, error, setError, correr } = useAccion();
  const tiene = (n) => lista.some((x) => x.toLowerCase() === n.toLowerCase());
  const agregar = (n) => {
    const t = n.trim();
    if (t.length < 2) return;
    if (lista.length >= MAXIMOS.aptitudes) { setError(`Puedes tener hasta ${MAXIMOS.aptitudes} aptitudes.`); return; }
    if (!tiene(t)) setLista((l) => [...l, t]);
    setNueva('');
  };
  const sugeridas = APTITUDES_SUGERIDAS.filter((n) => !tiene(n)).slice(0, 10);
  return (
    <Editor
      titulo="Aptitudes" tam="lg" alCerrar={alCerrar} ocupado={ocupado} error={error}
      descripcion="Las primeras son las que más se ven. Tus colegas pueden validarlas."
      alGuardar={() => correr(async () => { await alGuardar(lista); alCerrar(); })}
    >
      <Fila etiqueta="Agrega una aptitud" ayuda="Escribe y pulsa Enter." contador={`${lista.length}/${MAXIMOS.aptitudes}`}>
        {(id) => (
          <div className="pf-add">
            <input
              id={id} className="pf-in" maxLength={60} value={nueva} onChange={(e) => setNueva(e.target.value)} data-autofocus
              placeholder="Por ejemplo, farmacocinética clínica" onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); agregar(nueva); } }}
            />
            <button type="button" className="rs-btn o" onClick={() => agregar(nueva)} disabled={nueva.trim().length < 2}><Plus className="i" aria-hidden="true" />Agregar</button>
          </div>
        )}
      </Fila>
      {lista.length > 0 && (
        <ul className="pf-tags" aria-label="Tus aptitudes">
          {lista.map((n, i) => (
            <li key={n}>
              <span>{i + 1}. {n}</span>
              <button type="button" aria-label={`Quitar ${n}`} onClick={() => setLista((l) => l.filter((x) => x !== n))}><X className="i" aria-hidden="true" /></button>
            </li>
          ))}
        </ul>
      )}
      {sugeridas.length > 0 && (
        <div className="pf-sug">
          <p className="rs-lbl">Sugeridas para ti</p>
          <div>{sugeridas.map((n) => <button key={n} type="button" className="pf-chip" onClick={() => agregar(n)}><Plus className="i" aria-hidden="true" />{n}</button>)}</div>
        </div>
      )}
    </Editor>
  );
}

export function EditarIdiomas({ idiomas, alGuardar, alCerrar }) {
  const [lista, setLista] = useState(idiomas.length ? idiomas : [{ idioma: 'Español', nivel: 'nativo' }]);
  const { ocupado, error, correr } = useAccion();
  const poner = (i, k, v) => setLista((l) => l.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  return (
    <Editor
      titulo="Idiomas" alCerrar={alCerrar} ocupado={ocupado} error={error}
      alGuardar={() => correr(async () => { await alGuardar(lista.filter((x) => x.idioma.trim())); alCerrar(); })}
    >
      <ul className="pf-idi">
        {lista.map((x, i) => (
          <li key={i}>
            <input className="pf-in" aria-label={`Idioma ${i + 1}`} maxLength={40} value={x.idioma} onChange={(e) => poner(i, 'idioma', e.target.value)} placeholder="Idioma" />
            <select className="pf-in" aria-label={`Nivel de ${x.idioma || `el idioma ${i + 1}`}`} value={x.nivel} onChange={(e) => poner(i, 'nivel', e.target.value)}>
              {Object.entries(NIVELES_IDIOMA).map(([k, n]) => <option key={k} value={k}>{n}</option>)}
            </select>
            <button type="button" className="pf-x" aria-label={`Quitar ${x.idioma || 'este idioma'}`} onClick={() => setLista((l) => l.filter((_, j) => j !== i))}><Trash2 className="i" aria-hidden="true" /></button>
          </li>
        ))}
      </ul>
      {lista.length < MAXIMOS.idiomas && (
        <button type="button" className="rs-btn o" onClick={() => setLista((l) => [...l, { idioma: '', nivel: 'intermedio' }])}><Plus className="i" aria-hidden="true" />Agregar idioma</button>
      )}
    </Editor>
  );
}
