/**
 * Mis estadísticas (/aula/muro/estadisticas): cómo les llega a los colegas
 * lo que una persona publica. Con ?p=ID abre además las cifras de una
 * publicación. Solo las ve quien publicó.
 *
 * Una medida por gráfica y un solo eje: el alcance y las interacciones
 * van en gráficas separadas porque no se miden en la misma escala.
 * Cada gráfica trae su tabla.
 */
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, CircleCheck, Flame, Lightbulb, Minus, X,
} from 'lucide-react';
import { get } from '../api';
import { Carga, haceCuanto, Opciones, Vacio } from '../comunidad/piezas';
import { compacto, REACCIONES } from '../comunidad/red';
import { dia, entero } from '../formato';
import { useAsync } from '../hooks';
import { plural } from '../labels';
import { BarrasApiladas, BarrasHorizontales, ComoTabla, Lineas } from '../ui/Graficas';
import '../aula-red.css';

const PERIODOS = [['7', '7 días'], ['28', '28 días'], ['90', '90 días']];
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const ORDEN_DIAS = [1, 2, 3, 4, 5, 6, 0];
const ORIGEN = {
  'para-ti': 'Para ti', siguiendo: 'Siguiendo', recientes: 'Recientes', perfil: 'Tu perfil', enlace: 'Un enlace o un aviso',
};
const COLOR_ALCANCE = '#0F9AA0';
const COLOR_INTERACCION = '#152d60';

const corto = (ymd) => `${Number(ymd.slice(8, 10))} ${MES[Number(ymd.slice(5, 7)) - 1]}`;
const hora = (h) => `${h % 12 || 12} ${h < 12 ? 'a. m.' : 'p. m.'}`;
/** Una semana sola no es racha todavía; dos o más, sí. */
export function textoDeRacha({ semanas, estaSemana }) {
  if (!estaSemana) return `Tu racha de ${plural(semanas, 'semana')} sigue si publicas esta semana.`;
  if (semanas === 1) return 'Publicaste esta semana. Si vuelves a publicar la próxima, empiezas una racha.';
  return `Llevas ${semanas} semanas seguidas publicando.`;
}
const porcentaje = (x) => (x === null || x === undefined ? '—' : `${String(x).replace('.', ',')} %`);

/** Cambio frente al periodo anterior, con flecha y texto: nunca solo color. */
function Cambio({ actual, anterior, dias }) {
  if (anterior === undefined) return null;
  const tramo = `los ${dias} días anteriores`;
  if (!anterior) {
    return <small className="rs-delta"><Minus className="i" aria-hidden="true" />{actual ? `Sin datos en ${tramo}` : `Igual que ${tramo}`}</small>;
  }
  const p = Math.round(((actual - anterior) / anterior) * 100);
  const Icono = p > 0 ? ArrowUpRight : p < 0 ? ArrowDownRight : Minus;
  return (
    <small className={p > 0 ? 'rs-delta sube' : 'rs-delta'}>
      <Icono className="i" aria-hidden="true" />{p === 0 ? `Igual que ${tramo}` : `${p > 0 ? '+' : '−'}${Math.abs(p)} % frente a ${tramo}`}
    </small>
  );
}

function Cifra({ nombre, valor, children }) {
  return <div className="rs-kpi"><dt>{nombre}</dt><dd>{valor}</dd>{children}</div>;
}

/* ── Una publicación ──────────────────────────────────────── */

function DeUnaPublicacion({ id, alCerrar }) {
  const pub = useAsync(({ signal }) => get(`/muro/${id}`, { signal }), [id]);
  const cifras = useAsync(({ signal }) => get(`/muro/${id}/estadisticas`, { signal }), [id]);
  return (
    <section className="cd rs-una" aria-labelledby="rs-una-t">
      <div className="rs-unah">
        <div>
          <h2 id="rs-una-t">Esta publicación</h2>
          {pub.data && <p>{(pub.data.cuerpo || (pub.data.adjuntos.length ? 'Fotos o documento' : 'Publicación compartida')).slice(0, 160)}{(pub.data.cuerpo || '').length > 160 ? '…' : ''} <small>· {haceCuanto(pub.data.creadaEl)}</small></p>}
        </div>
        <button type="button" className="rs-cerrar" onClick={alCerrar} aria-label="Cerrar las cifras de esta publicación"><X className="i" aria-hidden="true" /></button>
      </div>
      <Carga estado={cifras} etiqueta="Cargando las cifras de la publicación" filas={2}>
        {(s) => {
          const reacciones = REACCIONES.map((r) => ({ clave: r.clave, nombre: r.texto, valor: s.reacciones.tipos[r.clave], texto: entero(s.reacciones.tipos[r.clave]), color: r.color }));
          const origen = Object.entries(s.origen).sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ clave: k, nombre: ORIGEN[k] || k, valor: n, texto: entero(n) }));
          return (
            <>
              <dl className="rs-kpis">
                <Cifra nombre="Personas alcanzadas" valor={compacto(s.alcance)}><small className="rs-delta">{plural(s.primeras24h, 'persona')} en las primeras 24 horas</small></Cifra>
                <Cifra nombre="Impresiones" valor={compacto(s.impresiones)}><small className="rs-delta">Veces que apareció en pantalla</small></Cifra>
                <Cifra nombre="Interacciones" valor={compacto(s.interacciones)}><small className="rs-delta">{[plural(s.reacciones.total, 'reacción', 'reacciones'), plural(s.comentarios, 'comentario'), plural(s.compartidos, 'vez compartida', 'veces compartida')].join(' · ')}</small></Cifra>
                <Cifra nombre="Tasa de interacción" valor={porcentaje(s.tasa)}><small className="rs-delta">Interacciones por cada 100 personas alcanzadas</small></Cifra>
                <Cifra nombre="Abrieron fotos o PDF" valor={compacto(s.abrieron)}><small className="rs-delta">{s.guardados ? `${plural(s.guardados, 'persona la guardó', 'personas la guardaron')} para volver a ella` : 'Personas que abrieron una foto, el documento o el texto completo'}</small></Cifra>
                <Cifra nombre="Seguidores ganados" valor={compacto(s.seguidoresGanados)}><small className="rs-delta">Te siguieron en los 7 días después de verla</small></Cifra>
              </dl>
              <div className="rs-g2">
                <div><h3>Reacciones</h3><BarrasHorizontales filas={reacciones} vacio="Todavía no tiene reacciones." /></div>
                <div><h3>Dónde la vieron</h3><BarrasHorizontales color={COLOR_ALCANCE} filas={origen} vacio="Todavía nadie la ha visto." /></div>
              </div>
              {s.audiencia
                ? <div className="rs-aud2"><h3>Quién la vio, por carrera</h3><BarrasHorizontales color={COLOR_INTERACCION} filas={s.audiencia.map((g) => ({ clave: g.clave, nombre: g.nombre, valor: g.n, texto: porcentaje(g.pct) }))} /></div>
                : <p className="rs-nota2">La audiencia por carrera aparece cuando la publicación llega a 6 personas o más, y solo en grupos de 3 o más: así nadie queda identificado.</p>}
              <Link className="lk" to={`/aula/muro?p=${id}`}>Ver la publicación<ArrowRight className="i" aria-hidden="true" /></Link>
            </>
          );
        }}
      </Carga>
    </section>
  );
}

/* ── El tablero ───────────────────────────────────────────── */

function Tablero({ s }) {
  const r = s.resumen;
  const a = s.anterior;
  const d = s.periodo.dias;
  const nunca = s.consejos.some((c) => c.clave === 'primera');
  const serie = s.serie.map((x) => ({ ...x, corto: corto(x.dia) }));
  const reacciones = REACCIONES.map((x) => ({ clave: x.clave, nombre: x.texto, valor: s.reacciones[x.clave], texto: entero(s.reacciones[x.clave]), color: x.color }));
  const dias = ORDEN_DIAS.map((i) => ({ clave: String(i), nombre: DIAS[i], valor: s.dias[i].vistas, texto: entero(s.dias[i].vistas) }));
  const horas = s.horas.map((h) => ({ ...h, corto: String(h.hora) }));
  const vistasHoras = s.horas.reduce((t, h) => t + h.vistas, 0);
  const pico = vistasHoras ? s.horas.reduce((m, h) => (h.vistas > m.vistas ? h : m), s.horas[0]) : null;

  if (nunca) {
    return (
      <Vacio icono={BarChart3} titulo="Aquí verás cómo les llega lo que publicas" accion={<Link className="btn g" to="/aula/muro">Publicar en el muro</Link>}>
        Cuando publiques, verás cuántas personas te leen, cómo reaccionan, a qué hora te leen más y qué formato les sirve más. Empieza con una pregunta corta: es lo que más respuestas recibe.
      </Vacio>
    );
  }

  return (
    <div className="rs-tab">
      <dl className="rs-kpis">
        <Cifra nombre="Personas alcanzadas" valor={compacto(r.alcance)}><Cambio actual={r.alcance} anterior={a.alcance} dias={d} /></Cifra>
        <Cifra nombre="Interacciones" valor={compacto(r.interacciones)}><Cambio actual={r.interacciones} anterior={a.interacciones} dias={d} /></Cifra>
        <Cifra nombre="Tasa de interacción" valor={porcentaje(r.tasa)}><small className="rs-delta">Interacciones por cada 100 personas</small></Cifra>
        <Cifra nombre="Seguidores nuevos" valor={compacto(r.seguidoresNuevos)}><small className="rs-delta">{plural(r.seguidores, 'seguidor', 'seguidores')} en total</small></Cifra>
        <Cifra nombre="Impresiones" valor={compacto(r.impresiones)}><Cambio actual={r.impresiones} anterior={a.impresiones} dias={d} /></Cifra>
        <Cifra nombre="Publicaciones" valor={compacto(r.publicaciones)}><Cambio actual={r.publicaciones} anterior={a.publicaciones} dias={d} /></Cifra>
      </dl>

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
      {r.alcance > 0 && r.alcance < 20 && <p className="rs-nota2">Son {plural(r.alcance, 'persona')} en el periodo: todavía pocas para sacar conclusiones firmes. Las cifras ganan peso con más publicaciones.</p>}

      <div className="rs-g2">
        <section className="cd" aria-labelledby="rs-al-t">
          <h2 id="rs-al-t">Personas alcanzadas por día</h2>
          <p>Colegas que vieron una de tus publicaciones por primera vez ese día.</p>
          <Lineas alto={220} datos={serie} series={[{ clave: 'alcance', nombre: 'Personas alcanzadas', color: COLOR_ALCANCE }]}
            formato={entero} formatoEje={(v) => (Number.isInteger(v) ? entero(v) : '')} etiqueta="corto" titulo={(x) => dia(x.dia)} descripcion={`Personas alcanzadas por día en los últimos ${d} días`} />
          <ComoTabla columnas={['Día', 'Personas']} filas={s.serie.map((x) => [dia(x.dia), entero(x.alcance)])} />
        </section>
        <section className="cd" aria-labelledby="rs-in-t">
          <h2 id="rs-in-t">Interacciones por día</h2>
          <p>Reacciones, respuestas y veces que compartieron lo tuyo.</p>
          <Lineas alto={220} datos={serie} series={[{ clave: 'interacciones', nombre: 'Interacciones', color: COLOR_INTERACCION }]}
            formato={entero} formatoEje={(v) => (Number.isInteger(v) ? entero(v) : '')} etiqueta="corto" titulo={(x) => dia(x.dia)} descripcion={`Interacciones por día en los últimos ${d} días`} />
          <ComoTabla columnas={['Día', 'Interacciones']} filas={s.serie.map((x) => [dia(x.dia), entero(x.interacciones)])} />
        </section>
      </div>

      <div className="rs-g2">
        <section className="cd" aria-labelledby="rs-re-t">
          <h2 id="rs-re-t">Cómo reaccionan</h2>
          <p>{s.guardados ? `Además, ${plural(s.guardados, 'persona guardó', 'personas guardaron')} tus publicaciones para volver a ellas.` : 'Las reacciones de tus colegas en el periodo.'}</p>
          <BarrasHorizontales filas={reacciones} vacio="Todavía no hay reacciones en el periodo." />
        </section>
        <section className="cd" aria-labelledby="rs-di-t">
          <h2 id="rs-di-t">Qué día te leen</h2>
          <p>Veces que tus publicaciones aparecieron en pantalla, por día de la semana.</p>
          <BarrasHorizontales color={COLOR_ALCANCE} filas={dias} vacio="Todavía no hay vistas en el periodo." />
        </section>
      </div>

      <section className="cd" aria-labelledby="rs-ho-t">
        <h2 id="rs-ho-t">A qué hora te leen</h2>
        <p>{pico ? `Hora de Colombia. La hora en que más te leen: de ${hora(pico.hora)} a ${hora((pico.hora + 1) % 24)}` : 'Hora de Colombia.'}</p>
        {vistasHoras ? (
          <>
            <BarrasApiladas alto={220} datos={horas} series={[{ clave: 'vistas', nombre: 'Vistas', color: COLOR_ALCANCE }]} formato={entero}
              formatoEje={(v) => (Number.isInteger(v) ? entero(v) : '')} etiqueta="corto" titulo={(x) => `De ${hora(x.hora)} a ${hora((x.hora + 1) % 24)}`} descripcion="Vistas por hora del día" />
            <ComoTabla columnas={['Hora', 'Vistas']} filas={s.horas.map((h) => [hora(h.hora), entero(h.vistas)])} />
          </>
        ) : <p className="rs-nota2">Todavía no hay vistas en el periodo.</p>}
      </section>

      <div className="rs-g2">
        <section className="cd" aria-labelledby="rs-fo-t">
          <h2 id="rs-fo-t">Qué formato les sirve más</h2>
          <p>Promedios por publicación, de todo lo que has publicado.</p>
          {s.formatos.length ? (
            <div className="rs-tw">
              <table className="rs-tabla">
                <thead><tr><th scope="col">Formato</th><th scope="col">Publicaciones</th><th scope="col">Alcance</th><th scope="col">Interacciones</th></tr></thead>
                <tbody>
                  {s.formatos.map((f) => (
                    <tr key={f.formato}><th scope="row">{f.nombre}</th><td>{entero(f.publicaciones)}</td><td>{String(f.alcanceMedio).replace('.', ',')}</td><td>{String(f.interaccionesMedia).replace('.', ',')}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p className="rs-nota2">Todavía no hay datos.</p>}
        </section>
        <section className="cd" aria-labelledby="rs-me-t">
          <h2 id="rs-me-t">Tus publicaciones con más alcance</h2>
          <p>Del periodo. Toca una para ver sus cifras.</p>
          {s.mejores.length ? (
            <ol className="rs-mejores">
              {s.mejores.map((m) => (
                <li key={m.id}>
                  <Link to={`/aula/muro/estadisticas?p=${m.id}${d !== 28 ? `&dias=${d}` : ''}`}>
                    <b>{m.cuerpo || m.formato}</b>
                    <small>{[m.formato, m.area !== 'general' && m.areaNombre, haceCuanto(m.creadaEl)].filter(Boolean).join(' · ')}</small>
                    <span className="rs-mc"><span>{plural(m.alcance, 'persona')}</span><span>{plural(m.interacciones, 'interacción', 'interacciones')}</span></span>
                  </Link>
                </li>
              ))}
            </ol>
          ) : <p className="rs-nota2">Ninguna publicación tuvo vistas en el periodo.</p>}
        </section>
      </div>
    </div>
  );
}

export default function Estadisticas() {
  const [params, setParams] = useSearchParams();
  const una = /^\d+$/.test(params.get('p') || '') ? params.get('p') : null;
  const dias = PERIODOS.some(([c]) => c === params.get('dias')) ? params.get('dias') : '28';
  const datos = useAsync(({ signal }) => get(`/muro/estadisticas?dias=${dias}`, { signal }), [dias]);
  const poner = (cambios) => {
    const q = new URLSearchParams(params);
    Object.entries(cambios).forEach(([k, v]) => (v ? q.set(k, v) : q.delete(k)));
    setParams(q);
  };
  return (
    <main className="bd rs-est">
      <section className="hi">
        <Link className="lk rs-volver" to="/aula/muro"><ArrowLeft className="i" aria-hidden="true" />Volver al muro</Link>
        <h1>Mis estadísticas</h1>
        <p>Cómo les llega a tus colegas lo que publicas. Solo tú ves estas cifras.</p>
      </section>
      {una && <DeUnaPublicacion id={una} alCerrar={() => poner({ p: '' })} />}
      <div className="rs-per">
        <Opciones etiqueta="Periodo" items={PERIODOS} valor={dias} alCambiar={(x) => poner({ dias: x === '28' ? '' : x })} />
        {datos.data && <small>Del {dia(datos.data.periodo.desde)} al {dia(datos.data.periodo.hasta)}</small>}
      </div>
      <Carga estado={datos} etiqueta="Calculando tus estadísticas" filas={4}>{(s) => <Tablero s={s} />}</Carga>
    </main>
  );
}
