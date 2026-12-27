/**
 * Estadísticas (/aula/muro/estadisticas): lo que una red profesional le
 * muestra a quien publica, con la identidad de Edvanta.
 *
 *   ?ver=contenido (por defecto) · seguidores · visitas
 *   ?dias=7 · 14 · 28 (por defecto) · 90 · 365
 *   ?p=ID   las estadísticas de una publicación, en su propia página
 *
 * Solo las ve quien publica. Una medida por gráfica y un solo eje; cada
 * gráfica trae su tabla. De la audiencia solo se muestran grupos (seis
 * personas o más, grupos de tres o más) y nunca quién visitó un perfil.
 */
import { useState } from 'react';
import { Link } from '../navegacion';
import { useSearchParams } from 'react-router-dom';
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import {
  ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, CircleCheck, Eye, FileText, Flame, Image as Imagen,
  Lightbulb, Lock, Minus, Type, UserCheck, UserPlus, Users,
} from 'lucide-react';
import { fileUrl, get, put } from '../api';
import { Avatar, Carga, Falla, haceCuanto, Opciones, useAccion, Vacio } from '../comunidad/piezas';
import { compacto, REACCIONES } from '../comunidad/red';
import { dia, entero } from '../formato';
import { useAsync } from '../hooks';
import { plural } from '../labels';
import { BarrasApiladas, BarrasHorizontales, ComoTabla } from '../ui/Graficas';
import '../aula-red.css';

export const PERIODOS = [['7', 'Últimos 7 días'], ['14', 'Últimos 14 días'], ['28', 'Últimos 28 días'], ['90', 'Últimos 90 días'], ['365', 'Último año']];
const VISTAS = [['contenido', 'Contenido', BarChart3], ['seguidores', 'Seguidores', Users], ['visitas', 'Visitas al perfil', Eye]];
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const ORDEN_DIAS = [1, 2, 3, 4, 5, 6, 0];
const ORIGEN = {
  'para-ti': 'Para ti', siguiendo: 'Siguiendo', recientes: 'Recientes', perfil: 'Tu perfil', enlace: 'Un enlace o un aviso',
};
export const ORIGEN_PERFIL = {
  publicacion: 'Una de tus publicaciones', muro: 'El muro', sugerencias: 'A quién seguir', colegas: 'Colegas', seguidores: 'Tus seguidores', sala: 'Una sala', enlace: 'Un enlace directo',
};
// Un color por pestaña, siempre el mismo: contenido, seguidores y visitas (validados
// para daltonismo como paleta) y azul noche para las barras de audiencia.
// Cada gráfica muestra una sola medida, y su título dice cuál.
const COLOR = {
  impresiones: '#0F9AA0', alcance: '#0F9AA0', interacciones: '#0F9AA0', seguidores: '#c77700', visitas: '#b3416b', audiencia: '#152d60',
};
const MEDIDAS = {
  impresiones: { nombre: 'Impresiones', corto: 'Impresiones', ayuda: 'Veces que tus publicaciones aparecieron en pantalla.' },
  alcance: { nombre: 'Personas alcanzadas', corto: 'Alcance', ayuda: 'Colegas que vieron una de tus publicaciones por primera vez ese día.' },
  interacciones: { nombre: 'Interacciones', corto: 'Interacciones', ayuda: 'Reacciones, comentarios y veces que compartieron lo tuyo.' },
};

const corto = (ymd) => `${Number(ymd.slice(8, 10))} ${MES[Number(ymd.slice(5, 7)) - 1]}`;
const hora = (h) => `${h % 12 || 12} ${h < 12 ? 'a. m.' : 'p. m.'}`;
const porcentaje = (x) => (x === null || x === undefined ? '—' : `${String(x).replace('.', ',')} %`);
const decimal = (x) => String(x ?? 0).replace('.', ',');
const ejeEntero = (v) => (Number.isInteger(v) ? entero(v) : '');

/** Una semana sola no es racha todavía; dos o más, sí. */
export function textoDeRacha({ semanas, estaSemana }) {
  if (!estaSemana) return `Tu racha de ${plural(semanas, 'semana')} sigue si publicas esta semana.`;
  if (semanas === 1) return 'Publicaste esta semana. Si vuelves a publicar la próxima, empiezas una racha.';
  return `Llevas ${semanas} semanas seguidas publicando.`;
}

/** Con un año, un punto por día no se lee: se suma por semana (desde el lunes). */
export function porSemana(serie, claves) {
  const semanas = new Map();
  for (const d of serie) {
    const f = new Date(`${d.dia}T12:00:00Z`);
    f.setUTCDate(f.getUTCDate() - ((f.getUTCDay() + 6) % 7));
    const lunes = f.toISOString().slice(0, 10);
    const s = semanas.get(lunes) || { dia: lunes, semana: true, ...Object.fromEntries(claves.map((k) => [k, 0])) };
    for (const k of claves) s[k] += d[k] || 0;
    semanas.set(lunes, s);
  }
  return [...semanas.values()];
}

/** El cambio frente al periodo anterior, en porcentaje. Sin base, no hay porcentaje. */
export function cambioPct(actual, anterior) {
  if (anterior === undefined || anterior === null || !anterior) return null;
  return Math.round(((actual - anterior) / anterior) * 100);
}

/** Cambio con flecha y texto: nunca solo color. */
function Cambio({ actual, anterior, dias }) {
  if (anterior === undefined) return null;
  const tramo = dias === 365 ? 'el año anterior' : `los ${dias} días anteriores`;
  const p = cambioPct(actual, anterior);
  if (p === null) {
    return <small className="rs-delta"><Minus className="i" aria-hidden="true" />{actual ? `Sin datos en ${tramo}` : `Igual que ${tramo}`}</small>;
  }
  const Icono = p > 0 ? ArrowUpRight : p < 0 ? ArrowDownRight : Minus;
  return (
    <small className={p > 0 ? 'rs-delta sube' : p < 0 ? 'rs-delta baja' : 'rs-delta'}>
      <Icono className="i" aria-hidden="true" />{p === 0 ? `Igual que ${tramo}` : `${p > 0 ? '+' : '−'}${Math.abs(p)} % frente a ${tramo}`}
    </small>
  );
}

/** Una cifra grande con su nombre y lo que la acompaña. */
function Cifra({ nombre, valor, children }) {
  return <div className="rs-kpi"><dt>{nombre}</dt><dd>{valor}</dd>{children}</div>;
}

function SoloTu() {
  return <span className="rs-solo"><Lock className="i" aria-hidden="true" />Solo tú ves esto</span>;
}

/* ── Gráfica de tendencia ─────────────────────────────────── */

function DetalleTendencia({ active, payload, nombre, color, titulo }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="rs-tip">
      <p>{titulo(d)}</p>
      <p><span><i style={{ background: color }} aria-hidden="true" />{nombre}</span><b>{entero(payload[0].value)}</b></p>
    </div>
  );
}

/** Una sola medida en el tiempo: línea de 2 px, área suave, cruz y detalle al pasar el cursor. */
function Tendencia({ datos, clave, nombre, color, descripcion, alto = 240 }) {
  const id = `rs-g-${clave}`;
  const semanal = datos[0]?.semana;
  const titulo = (d) => (semanal ? `Semana del ${dia(d.dia)}` : dia(d.dia));
  return (
    <figure className="rs-fig" role="group" aria-label={descripcion}>
      <ResponsiveContainer width="100%" height={alto}>
        <AreaChart data={datos} margin={{ top: 12, right: 12, left: 0, bottom: 0 }} accessibilityLayer>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.22} />
              <stop offset="100%" stopColor={color} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="#e6e8f1" />
          <XAxis dataKey="dia" tickFormatter={corto} tick={{ fontSize: 12, fill: '#55667c' }} tickLine={false} axisLine={{ stroke: '#c9cddc' }} minTickGap={24} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 12, fill: '#55667c' }} tickLine={false} axisLine={false} width={44} tickFormatter={ejeEntero} allowDecimals={false} />
          <Tooltip cursor={{ stroke: '#8d93a8', strokeDasharray: '3 3' }} content={<DetalleTendencia nombre={nombre} color={color} titulo={titulo} />} />
          <Area
            type="monotone" dataKey={clave} stroke={color} strokeWidth={2} fill={`url(#${id})`}
            dot={datos.length <= 14 ? { r: 4, fill: color, stroke: '#fff', strokeWidth: 2 } : false}
            activeDot={{ r: 5, fill: color, stroke: '#fff', strokeWidth: 2 }} isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
      <ComoTabla columnas={[semanal ? 'Semana del' : 'Día', nombre]} filas={datos.map((x) => [dia(x.dia), entero(x[clave])])} />
    </figure>
  );
}

/* ── Quiénes son (en grupos) ──────────────────────────────── */

function Demografia({ d, titulo, quienes }) {
  const [ver, setVer] = useState('carreras');
  if (!d) return null;
  const listo = Boolean(d.carreras);
  const grupos = listo ? d[ver] : [];
  const soloOtras = grupos.every((g) => g.clave === 'otras');
  return (
    <section className="cd" aria-labelledby="rs-dem-t">
      <div className="rs-ch">
        <div><h2 id="rs-dem-t">{titulo}</h2><p>{listo ? `${plural(d.total, 'persona')} en total.` : quienes}</p></div>
        {listo && <Opciones etiqueta="Agrupar por" items={[['carreras', 'Carrera'], ['ciudades', 'Ciudad']]} valor={ver} alCambiar={setVer} />}
      </div>
      {!listo && (
        <p className="rs-nota2 rs-priv">
          <Lock className="i" aria-hidden="true" />
          Aparece desde {d.minimo} personas, y solo en grupos de 3 o más: así nadie queda identificado. {d.total ? `Por ahora van ${plural(d.total, 'persona')}.` : ''}
        </p>
      )}
      {listo && (soloOtras
        ? <p className="rs-nota2">{ver === 'ciudades' ? 'Todavía no hay grupos de 3 o más personas de una misma ciudad con perfil visible.' : 'Todavía no hay grupos de 3 o más personas de una misma carrera.'}</p>
        : <BarrasHorizontales color={COLOR.audiencia} filas={grupos.map((g) => ({ clave: g.clave, nombre: g.nombre, valor: g.n, texto: porcentaje(g.pct) }))} />)}
      {listo && <p className="rs-nota2 rs-pie2">Grupos de 3 personas o más. {ver === 'ciudades' ? 'La ciudad cuenta solo de quien tiene su perfil visible.' : 'La carrera es la que cada persona eligió en su perfil.'}</p>}
    </section>
  );
}

/* ── Publicaciones ────────────────────────────────────────── */

const ICONO_FORMATO = { 'Con fotos': Imagen, 'Con PDF': FileText };

function Miniatura({ m }) {
  if (m.miniatura) return <img className="rs-mini" src={fileUrl(m.miniatura)} alt="" loading="lazy" width="72" height="72" />;
  const Icono = ICONO_FORMATO[m.formato] || Type;
  return <span className="rs-mini" aria-hidden="true"><Icono className="i" /></span>;
}

function MejoresPublicaciones({ mejores, dias }) {
  return (
    <section className="cd" aria-labelledby="rs-me-t">
      <div className="rs-ch">
        <div><h2 id="rs-me-t">Tus publicaciones con mejor rendimiento</h2><p>Ordenadas por impresiones en el periodo.</p></div>
      </div>
      {mejores.length ? (
        <ol className="rs-top">
          {mejores.map((m) => (
            <li key={m.id}>
              <Link to={`/aula/muro/estadisticas?p=${m.id}${dias !== 28 ? `&dias=${dias}` : ''}`}>
                <Miniatura m={m} />
                <span className="rs-topt">
                  <b>{m.cuerpo || m.formato}</b>
                  <small>{[m.formato, m.area !== 'general' && m.areaNombre, haceCuanto(m.creadaEl)].filter(Boolean).join(' · ')}</small>
                </span>
                <span className="rs-topn">
                  <span><b>{compacto(m.impresiones)}</b> {m.impresiones === 1 ? 'impresión' : 'impresiones'}</span>
                  <span><b>{compacto(m.interacciones)}</b> {m.interacciones === 1 ? 'interacción' : 'interacciones'}</span>
                </span>
                <span className="rs-topv">Ver estadísticas<ArrowRight className="i" aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ol>
      ) : <p className="rs-nota2">Ninguna publicación tuvo impresiones en el periodo.</p>}
    </section>
  );
}

/** Reacciones, comentarios, compartidos y guardados, con el reparto por tipo de reacción. */
function Interacciones({ total, anterior, dias, reacciones, comentarios, compartidos, guardados, tipos, tasa }) {
  const filas = REACCIONES.map((x) => ({ clave: x.clave, nombre: x.texto, valor: tipos[x.clave] || 0, texto: entero(tipos[x.clave]), color: x.color }));
  return (
    <section className="cd" aria-labelledby="rs-in-t">
      <div className="rs-ch">
        <div><h2 id="rs-in-t">Interacciones</h2><p>Lo que hicieron tus colegas con lo que publicaste.</p></div>
      </div>
      <dl className="rs-big1">
        <Cifra nombre="Interacciones" valor={compacto(total)}>
          {anterior !== undefined ? <Cambio actual={total} anterior={anterior} dias={dias} /> : <small className="rs-delta">Tasa de interacción: {porcentaje(tasa)}</small>}
        </Cifra>
      </dl>
      <dl className="rs-desg">
        <div><dt>Reacciones</dt><dd>{entero(reacciones)}</dd></div>
        <div><dt>Comentarios</dt><dd>{entero(comentarios)}</dd></div>
        <div><dt>Veces compartida</dt><dd>{entero(compartidos)}</dd></div>
        <div><dt>Guardados</dt><dd>{entero(guardados)}</dd></div>
      </dl>
      <h3>Tipos de reacción</h3>
      <BarrasHorizontales filas={filas} vacio="Todavía no hay reacciones en el periodo." />
      {anterior !== undefined && <p className="rs-nota2 rs-pie2">Tasa de interacción: {porcentaje(tasa)} (interacciones por cada 100 personas alcanzadas). Guardar no cuenta como interacción: es para volver después.</p>}
    </section>
  );
}

/* ── Pestaña Contenido ────────────────────────────────────── */

function Contenido({ dias }) {
  const datos = useAsync(({ signal }) => get(`/muro/estadisticas?dias=${dias}`, { signal }), [dias]);
  const [medida, setMedida] = useState('impresiones');
  return (
    <Carga estado={datos} etiqueta="Calculando tus estadísticas" filas={4}>
      {(s) => {
        const r = s.resumen;
        const a = s.anterior;
        const d = s.periodo.dias;
        if (s.consejos.some((c) => c.clave === 'primera')) {
          return (
            <Vacio icono={BarChart3} titulo="Aquí verás cómo les llega lo que publicas" accion={<Link className="btn g" to="/aula/muro">Publicar en el muro</Link>}>
              Cuando publiques, verás tus impresiones, cuántas personas alcanzas, cómo reaccionan, a qué hora te leen más y qué formato les sirve más. Empieza con una pregunta corta: es lo que más respuestas recibe.
            </Vacio>
          );
        }
        // En un año, por semana; «personas alcanzadas» no se suma entre días, así que solo va por día.
        const semanal = d > 90;
        const medidas = semanal ? ['impresiones', 'interacciones'] : ['impresiones', 'alcance', 'interacciones'];
        const cual = medidas.includes(medida) ? medida : 'impresiones';
        const serie = semanal ? porSemana(s.serie, ['impresiones', 'interacciones']) : s.serie;
        const horas = s.horas.map((h) => ({ ...h, corto: String(h.hora) }));
        const vistasHoras = s.horas.reduce((t, h) => t + h.vistas, 0);
        const pico = vistasHoras ? s.horas.reduce((m, h) => (h.vistas > m.vistas ? h : m), s.horas[0]) : null;
        const diasSemana = ORDEN_DIAS.map((i) => ({ clave: String(i), nombre: DIAS[i], valor: s.dias[i].vistas, texto: entero(s.dias[i].vistas) }));
        return (
          <div className="rs-tab">
            <section className="cd" aria-labelledby="rs-de-t">
              <div className="rs-ch">
                <div><h2 id="rs-de-t">Descubrimiento</h2><p>Cuánto se vio lo que publicaste.</p></div>
              </div>
              <dl className="rs-big2">
                <Cifra nombre="Impresiones" valor={compacto(r.impresiones)}><Cambio actual={r.impresiones} anterior={a.impresiones} dias={d} /></Cifra>
                <Cifra nombre="Personas alcanzadas" valor={compacto(r.alcance)}><Cambio actual={r.alcance} anterior={a.alcance} dias={d} /></Cifra>
              </dl>
              <div className="rs-ch rs-ch2">
                <div><h3>{MEDIDAS[cual].nombre} {semanal ? 'por semana' : 'por día'}</h3><p>{MEDIDAS[cual].ayuda}</p></div>
                <Opciones etiqueta="Medida de la gráfica" items={medidas.map((k) => [k, MEDIDAS[k].corto])} valor={cual} alCambiar={setMedida} />
              </div>
              <Tendencia datos={serie} clave={cual} nombre={MEDIDAS[cual].nombre} color={COLOR[cual]} descripcion={`${MEDIDAS[cual].nombre} ${semanal ? 'por semana' : 'por día'}, ${PERIODOS.find(([k]) => Number(k) === d)?.[1].toLowerCase()}`} />
              {r.alcance > 0 && r.alcance < 20 && <p className="rs-nota2 rs-pie2">Son {plural(r.alcance, 'persona')} en el periodo: todavía pocas para sacar conclusiones firmes.</p>}
            </section>

            <div className="rs-g2">
              <Interacciones
                total={r.interacciones} anterior={a.interacciones} dias={d} reacciones={r.reacciones} comentarios={r.comentarios}
                compartidos={r.compartidos} guardados={r.guardados} tipos={s.reacciones} tasa={r.tasa}
              />
              <Demografia d={s.audiencia} titulo="Quiénes te ven" quienes="Las carreras y ciudades de quienes vieron tus publicaciones." />
            </div>

            <MejoresPublicaciones mejores={s.mejores} dias={d} />

            {(s.consejos.length > 0 || s.racha.semanas > 0 || s.resueltas > 0) && (
              <section className="cd rs-consejos" aria-labelledby="rs-con-t">
                <h2 id="rs-con-t">Lo que dicen tus datos</h2>
                <ul>
                  {s.racha.semanas > 0 && <li><Flame className="i" aria-hidden="true" />{textoDeRacha(s.racha)}</li>}
                  {s.consejos.filter((c) => c.clave !== 'racha' && c.clave !== 'resueltas').map((c) => <li key={c.clave}><Lightbulb className="i" aria-hidden="true" />{c.texto}</li>)}
                  {s.resueltas > 0 && <li><CircleCheck className="i" aria-hidden="true" />{s.resueltas === 1 ? 'Una de tus respuestas resolvió la pregunta de un colega.' : `${s.resueltas} de tus respuestas resolvieron preguntas de colegas.`}</li>}
                </ul>
              </section>
            )}

            <div className="rs-g2">
              <section className="cd" aria-labelledby="rs-di-t">
                <h2 id="rs-di-t">Qué día te leen</h2>
                <p>Impresiones de los últimos 90 días, por día de la semana.</p>
                <BarrasHorizontales color={COLOR.impresiones} filas={diasSemana} vacio="Todavía no hay vistas." />
              </section>
              <section className="cd" aria-labelledby="rs-fo-t">
                <h2 id="rs-fo-t">Qué formato les sirve más</h2>
                <p>Promedio por publicación, de lo que publicaste en los últimos 6 meses.</p>
                {s.formatos.length ? (
                  <div className="rs-tw">
                    <table className="rs-tabla">
                      <thead><tr><th scope="col">Formato</th><th scope="col">Publicaciones</th><th scope="col">Alcance</th><th scope="col">Interacciones</th></tr></thead>
                      <tbody>
                        {s.formatos.map((f) => (
                          <tr key={f.formato}><th scope="row">{f.nombre}</th><td>{entero(f.publicaciones)}</td><td>{decimal(f.alcanceMedio)}</td><td>{decimal(f.interaccionesMedia)}</td></tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : <p className="rs-nota2">Todavía no hay datos.</p>}
              </section>
            </div>

            <section className="cd" aria-labelledby="rs-ho-t">
              <h2 id="rs-ho-t">A qué hora te leen</h2>
              <p>{pico ? `Hora de Colombia, últimos 90 días. Te leen más de ${hora(pico.hora)} a ${hora((pico.hora + 1) % 24)}` : 'Hora de Colombia, últimos 90 días.'}</p>
              {vistasHoras ? (
                <>
                  <BarrasApiladas alto={220} datos={horas} series={[{ clave: 'vistas', nombre: 'Impresiones', color: COLOR.impresiones }]} formato={entero}
                    formatoEje={ejeEntero} etiqueta="corto" titulo={(x) => `De ${hora(x.hora)} a ${hora((x.hora + 1) % 24)}`} descripcion="Impresiones por hora del día" />
                  <ComoTabla columnas={['Hora', 'Impresiones']} filas={s.horas.map((h) => [hora(h.hora), entero(h.vistas)])} />
                </>
              ) : <p className="rs-nota2">Todavía no hay vistas.</p>}
            </section>
          </div>
        );
      }}
    </Carga>
  );
}

/* ── Pestaña Seguidores ───────────────────────────────────── */

/** «te sigue desde ayer», «desde hace 2 horas», «desde el 18 de dic». */
const desdeCuando = (fecha) => {
  const cuando = haceCuanto(fecha);
  return `te sigue desde ${/^\d/.test(cuando) ? 'el ' : ''}${cuando}`;
};

function Seguidor({ p }) {
  const [sigo, setSigo] = useState(p.loSigo);
  const { ocupado, error, correr } = useAccion();
  const cambiar = () => correr(async () => { const r = await put(`/red/seguir/${p.id}`, { activo: !sigo }); setSigo(r.loSigo); });
  const nombre = p.perfilVisible ? <Link to={`/aula/perfil/${p.id}?origen=seguidores`}>{p.nombre}</Link> : p.nombre;
  return (
    <li>
      <Avatar iniciales={p.iniciales} foto={p.foto} tam={48} />
      <span className="rs-segt"><b>{nombre}</b><small>{[p.titular, desdeCuando(p.desde)].filter(Boolean).join(' · ')}</small><Falla>{error}</Falla></span>
      <button type="button" className={sigo ? 'btn o rs-segb' : 'btn g rs-segb'} aria-pressed={sigo} disabled={ocupado} onClick={cambiar}>
        {sigo ? <UserCheck className="i" aria-hidden="true" /> : <UserPlus className="i" aria-hidden="true" />}{sigo ? 'Siguiendo' : 'Seguir también'}
      </button>
    </li>
  );
}

function Seguidores({ dias }) {
  const datos = useAsync(({ signal }) => get(`/red/estadisticas/seguidores?dias=${dias}`, { signal }), [dias]);
  return (
    <Carga estado={datos} etiqueta="Contando tus seguidores" filas={3}>
      {(s) => {
        const d = s.periodo.dias;
        const semanal = d > 90;
        const serie = semanal ? porSemana(s.serie, ['nuevos']) : s.serie;
        if (!s.total) {
          return (
            <Vacio icono={Users} titulo="Todavía nadie te sigue" accion={<Link className="btn g" to="/aula/muro">Ir al muro</Link>}>
              Quien te sigue ve primero lo que publicas. Lo que más seguidores trae: responder preguntas de colegas, publicar casos de tu práctica y tener tu perfil visible.
            </Vacio>
          );
        }
        return (
          <div className="rs-tab">
            <section className="cd" aria-labelledby="rs-se-t">
              <div className="rs-ch"><div><h2 id="rs-se-t">Seguidores</h2><p>Colegas que ven primero lo que publicas.</p></div></div>
              <dl className="rs-big2">
                <Cifra nombre="Seguidores en total" valor={compacto(s.total)}><small className="rs-delta">Hasta hoy</small></Cifra>
                <Cifra nombre="Seguidores nuevos" valor={compacto(s.nuevos)}><Cambio actual={s.nuevos} anterior={s.anterior.nuevos} dias={d} /></Cifra>
              </dl>
              <h3>Seguidores nuevos {semanal ? 'por semana' : 'por día'}</h3>
              <BarrasApiladas alto={200} datos={serie.map((x) => ({ ...x, corto: corto(x.dia) }))} series={[{ clave: 'nuevos', nombre: 'Seguidores nuevos', color: COLOR.seguidores }]}
                formato={entero} formatoEje={ejeEntero} etiqueta="corto" titulo={(x) => (x.semana ? `Semana del ${dia(x.dia)}` : dia(x.dia))} descripcion={`Seguidores nuevos ${semanal ? 'por semana' : 'por día'}`} />
              <ComoTabla columnas={[semanal ? 'Semana del' : 'Día', 'Seguidores nuevos']} filas={serie.map((x) => [dia(x.dia), entero(x.nuevos)])} />
            </section>
            <div className="rs-g2">
              <section className="cd" aria-labelledby="rs-re-t">
                <div className="rs-ch"><div><h2 id="rs-re-t">Te siguieron hace poco</h2><p>Sigue también a quien te interese leer.</p></div></div>
                <ul className="rs-segs">{s.recientes.map((p) => <Seguidor key={p.id} p={p} />)}</ul>
              </section>
              <Demografia d={s.audiencia} titulo="Quiénes te siguen" quienes="Las carreras y ciudades de tus seguidores." />
            </div>
          </div>
        );
      }}
    </Carga>
  );
}

/* ── Pestaña Visitas al perfil ────────────────────────────── */

function Visitas({ dias }) {
  const datos = useAsync(({ signal }) => get(`/red/estadisticas/visitas?dias=${dias}`, { signal }), [dias]);
  return (
    <Carga estado={datos} etiqueta="Contando las visitas a tu perfil" filas={3}>
      {(s) => {
        const d = s.periodo.dias;
        const semanal = d > 90;
        const serie = semanal ? porSemana(s.serie, ['visitas']) : s.serie;
        const origenes = s.origenes.map((o) => ({ clave: o.origen, nombre: ORIGEN_PERFIL[o.origen] || o.origen, valor: o.n, texto: entero(o.n) }));
        return (
          <div className="rs-tab">
            {!s.perfilVisible && (
              <section className="cd rs-aviso" aria-labelledby="rs-av-t">
                <Eye className="i" aria-hidden="true" />
                <div>
                  <h2 id="rs-av-t">Tu perfil está oculto</h2>
                  <p>Mientras esté oculto, nadie puede visitarlo ni seguirte desde él. Actívalo para que te encuentren colegas de tu área.</p>
                </div>
                <Link className="btn g" to="/aula/perfil">Mostrar mi perfil</Link>
              </section>
            )}
            <section className="cd" aria-labelledby="rs-vi-t">
              <div className="rs-ch"><div><h2 id="rs-vi-t">Visitas al perfil</h2><p>Cada persona cuenta una vez por día.</p></div></div>
              <dl className="rs-big2">
                <Cifra nombre="Visitas" valor={compacto(s.visitas)}><Cambio actual={s.visitas} anterior={s.anterior.visitas} dias={d} /></Cifra>
                <Cifra nombre="Personas distintas" valor={compacto(s.personas)}><Cambio actual={s.personas} anterior={s.anterior.personas} dias={d} /></Cifra>
              </dl>
              <h3>Visitas {semanal ? 'por semana' : 'por día'}</h3>
              <Tendencia datos={serie} clave="visitas" nombre="Visitas" color={COLOR.visitas} alto={200} descripcion={`Visitas a tu perfil ${semanal ? 'por semana' : 'por día'}`} />
              <p className="rs-nota2 rs-priv rs-pie2"><Lock className="i" aria-hidden="true" />Por privacidad no mostramos quién visitó tu perfil, igual que nadie ve que tú visitaste el suyo.</p>
            </section>
            <div className="rs-g2">
              <section className="cd" aria-labelledby="rs-or-t">
                <h2 id="rs-or-t">Cómo llegaron a tu perfil</h2>
                <p>Desde dónde abrieron tu perfil en el periodo.</p>
                <BarrasHorizontales color={COLOR.visitas} filas={origenes} vacio="Todavía no hay visitas en el periodo." />
                {s.publicaciones.length > 0 && (
                  <>
                    <h3 className="rs-h3m">Publicaciones que más visitas te trajeron</h3>
                    <ul className="rs-trajo">
                      {s.publicaciones.map((m) => (
                        <li key={m.id}><Link to={`/aula/muro/estadisticas?p=${m.id}`}><span>{m.cuerpo || m.formato}</span><b>{plural(m.visitas, 'visita')}</b></Link></li>
                      ))}
                    </ul>
                  </>
                )}
              </section>
              <Demografia d={s.audiencia} titulo="Quiénes visitan tu perfil" quienes="Las carreras y ciudades de quienes visitaron tu perfil." />
            </div>
          </div>
        );
      }}
    </Carga>
  );
}

/* ── Una publicación ──────────────────────────────────────── */

function DeUnaPublicacion({ id }) {
  const pub = useAsync(({ signal }) => get(`/muro/${id}`, { signal }), [id]);
  const cifras = useAsync(({ signal }) => get(`/muro/${id}/estadisticas`, { signal }), [id]);
  const p = pub.data;
  const foto = p?.adjuntos?.find((x) => x.clase === 'imagen');
  const doc = p?.adjuntos?.find((x) => x.clase === 'pdf');
  return (
    <>
      {p && (
        <section className="cd rs-prev2" aria-label="La publicación">
          {foto ? <img className="rs-mini" src={fileUrl(foto.fileId)} alt={foto.alt || ''} width="72" height="72" /> : <span className="rs-mini" aria-hidden="true">{doc ? <FileText className="i" /> : <Type className="i" />}</span>}
          <div>
            <small>Publicaste {haceCuanto(p.creadaEl)}{p.editadaEl ? ' · editada' : ''}</small>
            <p>{(p.cuerpo || (doc ? doc.nombre : foto ? 'Fotos' : 'Publicación compartida')).slice(0, 220)}{(p.cuerpo || '').length > 220 ? '…' : ''}</p>
          </div>
          <Link className="btn o" to={`/aula/muro?p=${id}`}>Ver la publicación</Link>
        </section>
      )}
      <Carga estado={cifras} etiqueta="Cargando las estadísticas de la publicación" filas={3}>
        {(s) => {
          const origen = Object.entries(s.origen).sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ clave: k, nombre: ORIGEN[k] || k, valor: n, texto: entero(n) }));
          return (
            <div className="rs-tab">
              <section className="cd" aria-labelledby="rs-ude-t">
                <div className="rs-ch"><div><h2 id="rs-ude-t">Descubrimiento</h2><p>Desde que la publicaste.</p></div></div>
                <dl className="rs-big2">
                  <Cifra nombre="Impresiones" valor={compacto(s.impresiones)}><small className="rs-delta">Veces que apareció en pantalla</small></Cifra>
                  <Cifra nombre="Personas alcanzadas" valor={compacto(s.alcance)}><small className="rs-delta">{plural(s.primeras24h, 'persona')} en las primeras 24 horas</small></Cifra>
                </dl>
                <h3>Impresiones por día</h3>
                <Tendencia datos={s.serie} clave="impresiones" nombre="Impresiones" color={COLOR.impresiones} alto={200} descripcion="Impresiones por día desde que la publicaste" />
              </section>
              <section className="cd" aria-labelledby="rs-upe-t">
                <div className="rs-ch"><div><h2 id="rs-upe-t">Actividad en tu perfil</h2><p>Lo que esta publicación hizo por tu red.</p></div></div>
                <dl className="rs-big2">
                  <Cifra nombre="Visitas al perfil desde esta publicación" valor={compacto(s.visitasPerfil)}><small className="rs-delta">Abrieron tu perfil desde aquí</small></Cifra>
                  <Cifra nombre="Seguidores ganados" valor={compacto(s.seguidoresGanados)}><small className="rs-delta">Te siguieron en los 7 días después de verla</small></Cifra>
                </dl>
              </section>
              <div className="rs-g2">
                <Interacciones
                  total={s.interacciones} dias={0} reacciones={s.reacciones.total} comentarios={s.comentarios}
                  compartidos={s.compartidos} guardados={s.guardados} tipos={s.reacciones.tipos} tasa={s.tasa}
                />
                <section className="cd" aria-labelledby="rs-dv-t">
                  <h2 id="rs-dv-t">Dónde la vieron</h2>
                  <p>{s.abrieron ? `${plural(s.abrieron, 'persona abrió', 'personas abrieron')} la foto, el documento o el texto completo.` : 'La sección del muro en la que apareció.'}</p>
                  <BarrasHorizontales color={COLOR.impresiones} filas={origen} vacio="Todavía nadie la ha visto." />
                </section>
              </div>
              <Demografia d={s.demografia} titulo="Quiénes la vieron" quienes="Las carreras y ciudades de quienes la vieron." />
            </div>
          );
        }}
      </Carga>
    </>
  );
}

/* ── La página ────────────────────────────────────────────── */

export default function Estadisticas() {
  const [params, setParams] = useSearchParams();
  const una = /^\d+$/.test(params.get('p') || '') ? params.get('p') : null;
  const dias = PERIODOS.some(([c]) => c === params.get('dias')) ? params.get('dias') : '28';
  const ver = VISTAS.some(([c]) => c === params.get('ver')) ? params.get('ver') : 'contenido';
  const enlace = (cambios) => {
    const q = new URLSearchParams(params);
    q.delete('p');
    Object.entries(cambios).forEach(([k, v]) => (v ? q.set(k, v) : q.delete(k)));
    const t = q.toString();
    return `/aula/muro/estadisticas${t ? `?${t}` : ''}`;
  };
  const ponerDias = (x) => {
    const q = new URLSearchParams(params);
    if (x === '28') q.delete('dias'); else q.set('dias', x);
    setParams(q);
  };

  if (una) {
    return (
      <main className="bd rs-est">
        <section className="hi">
          <Link className="lk rs-volver" to={enlace({})}><ArrowLeft className="i" aria-hidden="true" />Volver a mis estadísticas</Link>
          <div className="rs-tit"><h1>Estadísticas de la publicación</h1><SoloTu /></div>
        </section>
        <DeUnaPublicacion id={una} />
      </main>
    );
  }

  return (
    <main className="bd rs-est">
      <section className="hi">
        <Link className="lk rs-volver" to="/aula/muro"><ArrowLeft className="i" aria-hidden="true" />Volver al muro</Link>
        <div className="rs-tit"><h1>Estadísticas</h1><SoloTu /></div>
        <p>Cómo les llega a tus colegas lo que publicas, quién te sigue y quién llega a tu perfil.</p>
      </section>
      <div className="rs-barra2">
        <nav className="rs-vistas" aria-label="Qué estadísticas ver">
          {VISTAS.map(([clave, texto, Icono]) => (
            <Link key={clave} to={enlace({ ver: clave === 'contenido' ? '' : clave })} className={ver === clave ? 'on' : undefined} aria-current={ver === clave ? 'page' : undefined}>
              <Icono className="i" aria-hidden="true" />{texto}
            </Link>
          ))}
        </nav>
        <label className="rs-periodo">
          <span className="sr-only">Periodo</span>
          <select value={dias} onChange={(e) => ponerDias(e.target.value)}>
            {PERIODOS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
          </select>
        </label>
      </div>
      {ver === 'contenido' && <Contenido dias={dias} />}
      {ver === 'seguidores' && <Seguidores dias={dias} />}
      {ver === 'visitas' && <Visitas dias={dias} />}
    </main>
  );
}
