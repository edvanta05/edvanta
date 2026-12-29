/**
 * Analítica (/aula/admin/analitica): tráfico, comportamiento, embudo,
 * visitas, personas y segmentos del sitio. Los datos los recoge el
 * rastreador propio (src/lib/analitica.js); ver docs/ANALITICA.md.
 */
import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import {
  Activity, Clock, Eye, Footprints, Funnel, Layers, MousePointerClick, Radio, Route as RutaIcono, ShoppingBag,
  TrendingUp, UserPlus, UserRound, Users, UsersRound,
} from 'lucide-react';
import { get } from '../../../api';
import { cop, dia, entero } from '../../../formato';
import { useAsync } from '../../../hooks';
import { Button } from '../../../ui/Button';
import { BarrasApiladas, COLOR, ComoTabla, Lineas } from '../../../ui/Graficas';
import { Card, PageHeader, StatCard } from '../../../ui/Page';
import { Alert, ErrorState, LoadingBlock } from '../../../ui/States';
import { Segmented, TabNav } from '../../../ui/Tabs';
import { Cambio, PERIODOS, conPeriodo, duracion, porcentaje, usePeriodo } from './comun';

const BASE = '/aula/admin/analitica';
// Personas, segmentos y fichas no dependen del periodo de arriba.
const SIN_PERIODO = /\/analitica\/(personas|segmentos|persona|visita\/)/;

export default function AnaliticaLayout() {
  const [dias, setDias] = usePeriodo();
  const { pathname } = useLocation();
  const conSelector = !SIN_PERIODO.test(pathname);
  const a = (ruta) => conPeriodo(ruta, dias);
  return (
    <div>
      <PageHeader
        eyebrow="Analítica"
        title="Tráfico, comportamiento y segmentos"
        description="Quién llega, por dónde, qué hace dentro de la plataforma y en qué paso se queda. Con eso armas segmentos para escribirles o venderles."
        actions={conSelector ? <Segmented label="Periodo" value={dias} onChange={setDias} options={PERIODOS} /> : null}
      />
      <TabNav
        label="Secciones de analítica"
        items={[
          { to: a(BASE), label: 'Resumen', icon: Activity, end: true },
          { to: a(`${BASE}/trafico`), label: 'Tráfico', icon: TrendingUp },
          { to: a(`${BASE}/comportamiento`), label: 'Comportamiento', icon: MousePointerClick },
          { to: a(`${BASE}/embudo`), label: 'Embudo', icon: Funnel },
          { to: a(`${BASE}/visitas`), label: 'Visitas y en vivo', icon: Footprints, match: /\/analitica\/visita\// },
          { to: `${BASE}/personas`, label: 'Personas', icon: UserRound, match: /\/analitica\/persona(\?|$)/ },
          { to: `${BASE}/segmentos`, label: 'Segmentos', icon: Layers },
        ]}
      />
      <div className="mt-6">
        <Suspense fallback={<LoadingBlock rows={5} label="Cargando" />}><Outlet /></Suspense>
      </div>
    </div>
  );
}

/* ── Resumen ─────────────────────────────────────────────────── */

const corto = (ymd) => dia(ymd).replace(/ \d{4}$/, '');

export function AnaliticaResumen() {
  const [dias] = usePeriodo();
  const consulta = useAsync(({ signal }) => get(`/admin/analitica/resumen?dias=${dias}`, { signal }), [dias]);
  const r = consulta.data;
  if (consulta.error) return <ErrorState error={consulta.error} onRetry={consulta.reload} />;
  if (!r) return <LoadingBlock rows={5} label="Calculando" />;
  const { actual: k, anterior: antes, conversiones: c } = r;
  const sinDatos = k.sesiones === 0 && antes.sesiones === 0;
  return (
    <div className="space-y-6">
      {sinDatos ? (
        <Alert tone="info" title="Todavía no hay visitas registradas">
          El rastreador empieza a contar desde que se publica esta versión del sitio. Las visitas aparecen aquí en cuanto alguien entra a edvanta.co
          (no se cuentan las páginas de administración ni la navegación de quien tiene sesión de administración abierta).
        </Alert>
      ) : (
        <p className="text-sm text-[var(--aula-muted)]">
          Contamos todas las visitas sin saber quién es la persona. Solo quienes aceptan la analítica quedan unidas a su correo para segmentar:
          {' '}<strong className="text-[var(--aula-text)]">{porcentaje(k.con_permiso, k.sesiones)}</strong> de las visitas del periodo.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Visitas" value={entero(k.sesiones)} icon={Footprints} tone="primary" hint={<Cambio actual={k.sesiones} anterior={antes.sesiones} />} />
        <StatCard label="Visitantes" value={entero(k.visitantes)} icon={Users} hint={<Cambio actual={k.visitantes} anterior={antes.visitantes} />} />
        <StatCard label="Páginas vistas" value={entero(k.paginas)} icon={Eye} hint={k.sesiones ? `${(k.paginas / k.sesiones).toLocaleString('es-CO', { maximumFractionDigits: 1 })} por visita` : 'Sin visitas'} />
        <StatCard label="En el sitio ahora" value={entero(r.enVivo.total)} icon={Radio} tone="success" hint="Activos en los últimos 5 minutos" to={conPeriodo(`${BASE}/visitas`, dias)} />
        <StatCard label="Duración media" value={duracion(k.duracion)} icon={Clock} hint={<Cambio actual={k.duracion} anterior={antes.duracion} />} />
        <StatCard label="Rebote" value={porcentaje(k.rebotes, k.sesiones)} icon={RutaIcono} hint="Visitas de una página, sin ninguna acción" />
        <StatCard label="Personas nuevas en la base" value={entero(c.contactos)} icon={UserPlus} hint={<Cambio actual={c.contactos} anterior={c.contactosAntes} />} />
        <StatCard label="Cuentas nuevas en el aula" value={entero(c.cuentas)} icon={UsersRound} hint={<Cambio actual={c.cuentas} anterior={c.cuentasAntes} />} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Inscripciones a cursos" value={entero(c.inscripciones)} hint={<Cambio actual={c.inscripciones} anterior={c.inscripcionesAntes} />} />
        <StatCard label="Ventas" value={entero(c.ventas)} icon={ShoppingBag} hint={<Cambio actual={c.ventas} anterior={c.ventasAntes} />} />
        <StatCard label="Ingresos (equivalente en pesos)" value={cop(c.ingresos)} hint={<Cambio actual={c.ingresos} anterior={c.ingresosAntes} />} />
      </div>

      {r.serie.length > 1 && (
        <div className="grid gap-6 xl:grid-cols-2">
          <Card title="Visitas por día" description="Hora de Colombia. Una visita termina tras 30 minutos sin actividad.">
            <BarrasApiladas
              alto={240}
              datos={r.serie.map((d) => ({ ...d, corto: corto(d.dia) }))}
              series={[{ clave: 'sesiones', nombre: 'Visitas', color: COLOR.certificados }]}
              formato={entero} formatoEje={(v) => (Number.isInteger(v) ? entero(v) : '')}
              etiqueta="corto" titulo={(d) => dia(d.dia)} descripcion="Visitas por día"
            />
            <ComoTabla columnas={['Día', 'Visitas', 'Páginas']} filas={r.serie.map((d) => [dia(d.dia), entero(d.sesiones), entero(d.paginas)])} />
          </Card>
          <Card title="Personas nuevas por día" description="Quienes entraron a la base (formularios, compras, registros) y quienes crearon cuenta en el aula.">
            <Lineas
              alto={240}
              datos={r.serie.map((d) => ({ ...d, corto: corto(d.dia) }))}
              series={[
                { clave: 'contactos', nombre: 'Nuevas en la base', color: COLOR.guias },
                { clave: 'cuentas', nombre: 'Cuentas nuevas', color: COLOR.servicios },
              ]}
              formato={entero} formatoEje={(v) => (Number.isInteger(v) ? entero(v) : '')}
              etiqueta="corto" titulo={(d) => dia(d.dia)} descripcion="Personas nuevas por día"
            />
            <ComoTabla columnas={['Día', 'Nuevas en la base', 'Cuentas nuevas']} filas={r.serie.map((d) => [dia(d.dia), entero(d.contactos), entero(d.cuentas)])} />
          </Card>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" size="sm" icon={TrendingUp} to={conPeriodo(`${BASE}/trafico`, dias)}>De dónde llegan</Button>
        <Button variant="secondary" size="sm" icon={Funnel} to={conPeriodo(`${BASE}/embudo`, dias)}>Dónde se quedan</Button>
        <Button variant="secondary" size="sm" icon={UserRound} to={`${BASE}/personas`}>Armar un segmento</Button>
      </div>
    </div>
  );
}
