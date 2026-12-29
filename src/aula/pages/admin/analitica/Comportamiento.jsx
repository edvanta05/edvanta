/**
 * Comportamiento (/aula/admin/analitica/comportamiento): qué hace la gente
 * dentro del sitio. Y el embudo (/aula/admin/analitica/embudo): del
 * visitante al comprador, por canal, campaña y página de entrada.
 */
import { useSearchParams } from 'react-router-dom';
import { X } from 'lucide-react';
import { get } from '../../../api';
import { entero } from '../../../formato';
import { useAsync } from '../../../hooks';
import { Link } from '../../../navegacion';
import { Badge } from '../../../ui/Badge';
import { BarrasHorizontales, COLOR } from '../../../ui/Graficas';
import { Card } from '../../../ui/Page';
import { ErrorState, LoadingBlock } from '../../../ui/States';
import {
  Lista, datosEnLinea, fechaHora, nombreArea, nombreCanal, nombreEvento, nombreRuta, porcentaje, usePeriodo,
} from './comun';

const BASE = '/aula/admin/analitica';
export const fichaDe = (correo) => `${BASE}/persona?correo=${encodeURIComponent(correo)}`;

export default function Comportamiento() {
  const [dias] = usePeriodo();
  const [params, setParams] = useSearchParams();
  const tipo = params.get('tipo') || '';
  const elegir = (t) => {
    const s = new URLSearchParams(params);
    if (t) s.set('tipo', t); else s.delete('tipo');
    setParams(s, { replace: true });
  };
  const consulta = useAsync(
    ({ signal }) => get(`/admin/analitica/comportamiento?dias=${dias}${tipo ? `&tipo=${encodeURIComponent(tipo)}` : ''}`, { signal }),
    [dias, tipo],
  );
  const c = consulta.data;
  if (consulta.error) return <ErrorState error={consulta.error} onRetry={consulta.reload} />;
  if (!c) return <LoadingBlock rows={6} label="Calculando" />;

  return (
    <div className="space-y-6">
      <Card
        title="Lo que hace la gente"
        description="Cada clic, formulario, descarga o paso que manda el sitio. «Personas» cuenta solo navegadores que aceptaron la analítica. Elige uno para ver el detalle."
      >
        <Lista
          columnas={[
            {
              titulo: 'Evento',
              valor: (e) => (
                <button type="button" onClick={() => elegir(e.clave === tipo ? '' : e.clave)} className="text-left hover:text-[var(--aula-primary)]">
                  <span className={`block font-medium ${e.clave === tipo ? 'text-[var(--aula-primary)]' : ''}`}>{nombreEvento(e.clave)}</span>
                  <span className="block font-mono text-xs text-[var(--aula-muted)]">{e.clave}</span>
                </button>
              ),
            },
            { titulo: '', valor: (e) => (e.clave_accion ? <Badge tone="success">Acción clave</Badge> : null) },
            { titulo: 'Veces', valor: (e) => entero(e.total), derecha: true },
            { titulo: 'Visitas', valor: (e) => entero(e.sesiones), derecha: true },
            { titulo: '% de visitas', valor: (e) => porcentaje(e.sesiones, c.sesiones), derecha: true },
            { titulo: 'Personas', valor: (e) => entero(e.personas), derecha: true },
          ]}
          filas={c.eventos}
          clave={(e) => e.clave}
          vacio="Todavía no hay eventos en el periodo."
        />
      </Card>

      {c.detalle && <Detalle d={c.detalle} onCerrar={() => elegir('')} />}

      <Card title={tipo ? `Últimas veces: ${nombreEvento(tipo)}` : 'Lo último que pasó'} description="Hora de Colombia. El correo aparece solo si la persona aceptó la analítica.">
        <Recientes filas={c.recientes} />
      </Card>
    </div>
  );
}

function Detalle({ d, onCerrar }) {
  const claves = Object.keys(d.valores);
  return (
    <Card
      title={nombreEvento(d.tipo)}
      description={`Detalle del evento ${d.tipo}: en qué páginas pasa, por qué canal llegó la gente y los valores que trae.`}
      actions={<button type="button" onClick={onCerrar} className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--aula-muted)] hover:text-[var(--aula-text)]"><X className="h-4 w-4" aria-hidden="true" />Cerrar</button>}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="mb-3 text-sm font-bold">Dónde pasa</h3>
          <BarrasHorizontales filas={d.rutas.map((r) => ({ clave: r.clave, nombre: nombreRuta(r.clave), valor: r.n, texto: entero(r.n) }))} />
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold">Canal de la visita</h3>
          <BarrasHorizontales color={COLOR.guias} filas={d.canales.map((r) => ({ clave: r.clave, nombre: nombreCanal(r.clave), valor: r.n, texto: entero(r.n) }))} />
        </div>
        {claves.map((k) => (
          <div key={k}>
            <h3 className="mb-3 text-sm font-bold">{k}</h3>
            <BarrasHorizontales color={COLOR.tienda} filas={d.valores[k].map((v) => ({ clave: v.valor, nombre: v.valor, valor: v.n, texto: entero(v.n) }))} />
          </div>
        ))}
      </div>
    </Card>
  );
}

export function Recientes({ filas, conVisita = true, primeras = 20 }) {
  return (
    <Lista
      columnas={[
        { titulo: 'Cuándo', valor: (e) => fechaHora(e.creado_el), clase: 'whitespace-nowrap text-[var(--aula-muted)]' },
        {
          titulo: 'Qué hizo',
          valor: (e) => (
            <span className="block min-w-[180px]">
              <span className="block font-medium">{nombreEvento(e.tipo)}</span>
              {datosEnLinea(e.datos) && <span className="block text-xs text-[var(--aula-muted)]">{datosEnLinea(e.datos)}</span>}
            </span>
          ),
        },
        { titulo: 'Dónde', valor: (e) => <span className="[overflow-wrap:anywhere]">{e.ruta || `${nombreArea(e.area)} (sin detalle)`}</span> },
        { titulo: 'Llegó por', valor: (e) => [nombreCanal(e.canal), e.pais, e.dispositivo].filter(Boolean).join(' · '), clase: 'whitespace-nowrap text-[var(--aula-muted)]' },
        {
          titulo: 'Quién',
          valor: (e) => (
            <span className="flex flex-col gap-0.5">
              {e.correo ? <Link to={fichaDe(e.correo)} className="font-medium text-[var(--aula-primary)] [overflow-wrap:anywhere] hover:underline">{e.correo}</Link> : <span className="text-[var(--aula-muted)]">Anónimo</span>}
              {conVisita && e.sesion_id && <Link to={`${BASE}/visita/${e.sesion_id}`} className="text-xs text-[var(--aula-muted)] hover:text-[var(--aula-primary)]">Ver la visita</Link>}
            </span>
          ),
        },
      ]}
      filas={filas}
      clave={(e, i) => e.id || `${e.creado_el}-${i}`}
      vacio="Nada todavía."
      limite={primeras}
    />
  );
}

/* ── Embudo ──────────────────────────────────────────────────── */

export function EmbudoAnalitica() {
  const [dias] = usePeriodo();
  const consulta = useAsync(({ signal }) => get(`/admin/analitica/embudo?dias=${dias}`, { signal }), [dias]);
  const e = consulta.data;
  if (consulta.error) return <ErrorState error={consulta.error} onRetry={consulta.reload} />;
  if (!e) return <LoadingBlock rows={6} label="Calculando" />;
  const primero = e.pasos[0]?.n || 0;
  return (
    <div className="space-y-6">
      <Card
        title="Del visitante al comprador"
        description="Cada paso cuenta lo que pasó en el periodo. No es la misma cohorte de punta a punta: sirve para ver en qué paso se pierde más gente."
      >
        <BarrasHorizontales
          filas={e.pasos.map((p, i) => ({
            clave: p.clave, nombre: p.nombre,
            nota: i ? `${porcentaje(p.n, e.pasos[i - 1].n)} del paso anterior · ${porcentaje(p.n, primero)} de las visitas` : '',
            valor: p.n, texto: entero(p.n),
          }))}
          vacio="Sin visitas en el periodo."
        />
      </Card>

      <Card
        title="Qué canal trae a quienes convierten"
        description="Navegadores que aceptaron la analítica y llegaron por primera vez en el periodo, según el canal de esa primera visita."
      >
        <Lista
          columnas={[
            { titulo: 'Canal', valor: (c) => <span className="font-medium">{nombreCanal(c.clave)}</span> },
            { titulo: 'Navegadores', valor: (c) => entero(c.visitantes), derecha: true },
            { titulo: 'Dejaron su correo', valor: (c) => `${entero(c.identificados)} (${porcentaje(c.identificados, c.visitantes)})`, derecha: true },
            { titulo: 'Con cuenta', valor: (c) => entero(c.con_cuenta), derecha: true },
            { titulo: 'Compraron', valor: (c) => entero(c.compradores), derecha: true },
            { titulo: 'Acciones clave', valor: (c) => entero(c.acciones), derecha: true },
          ]}
          filas={e.porCanal}
          clave={(c) => c.clave}
          vacio="Todavía no hay navegadores con permiso en el periodo."
        />
      </Card>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Campañas que convierten" description="Por la primera campaña con la que llegó cada navegador.">
          <Lista
            columnas={[
              { titulo: 'Campaña', valor: (c) => <span className="break-all font-medium">{c.clave}</span> },
              { titulo: 'Navegadores', valor: (c) => entero(c.visitantes), derecha: true },
              { titulo: 'Correo', valor: (c) => entero(c.identificados), derecha: true },
              { titulo: 'Compraron', valor: (c) => entero(c.compradores), derecha: true },
            ]}
            filas={e.campanas}
            clave={(c) => c.clave}
            vacio="Sin campañas en el periodo."
          />
        </Card>
        <Card title="Páginas de entrada que convierten" description="La primera página que vio cada navegador.">
          <Lista
            columnas={[
              { titulo: 'Página', valor: (c) => <span className="break-all">{nombreRuta(c.clave)}</span> },
              { titulo: 'Navegadores', valor: (c) => entero(c.visitantes), derecha: true },
              { titulo: 'Correo', valor: (c) => entero(c.identificados), derecha: true },
              { titulo: 'Compraron', valor: (c) => entero(c.compradores), derecha: true },
            ]}
            filas={e.entradas}
            clave={(c) => c.clave}
          />
        </Card>
      </div>
    </div>
  );
}
