/**
 * Ficha de una persona (/aula/admin/analitica/persona?correo= o ?visitante=):
 * su ficha del CRM, cómo llegó, qué miró, qué hizo, su aula y sus compras.
 */
import { useSearchParams } from 'react-router-dom';
import { Clock, Eye, Footprints, LifeBuoy, MousePointerClick } from 'lucide-react';
import { get } from '../../../api';
import { dinero, entero } from '../../../formato';
import { useAsync } from '../../../hooks';
import { Link } from '../../../navegacion';
import { Badge } from '../../../ui/Badge';
import { Button } from '../../../ui/Button';
import { BarrasHorizontales, COLOR } from '../../../ui/Graficas';
import { Card, ProgressBar, StatCard } from '../../../ui/Page';
import { Alert, ErrorState, LoadingBlock } from '../../../ui/States';
import {
  DISPOSITIVO, ETAPA, Lista, SubEncabezado, TEMPERATURA, datosEnLinea, duracion, fecha, fechaHora, haceCuanto, nombreArea, nombreCanal,
  nombreEvento, nombreRuta,
} from './comun';

const BASE = '/aula/admin/analitica';

function Dato({ k, children }) {
  return (
    <div className="flex justify-between gap-4 border-b border-[var(--aula-border)] py-2 text-sm last:border-0">
      <dt className="text-[var(--aula-muted)]">{k}</dt>
      <dd className="min-w-0 text-right font-medium">{children ?? '—'}</dd>
    </div>
  );
}

export default function Persona() {
  const [params] = useSearchParams();
  const correo = params.get('correo');
  const visitante = params.get('visitante');
  const q = correo ? `correo=${encodeURIComponent(correo)}` : `visitante=${encodeURIComponent(visitante || '')}`;
  const consulta = useAsync(({ signal }) => get(`/admin/analitica/persona?${q}`, { signal }), [q]);
  if (consulta.error) {
    return (
      <div className="space-y-4">
        <SubEncabezado volver={{ to: `${BASE}/personas`, label: 'Personas' }} titulo={correo || 'Navegador anónimo'} />
        <ErrorState error={consulta.error} onRetry={consulta.reload} />
      </div>
    );
  }
  if (!consulta.data) return <LoadingBlock rows={6} />;
  const p = consulta.data;
  const { resumen: r, contacto: c, aula } = p;
  const temp = TEMPERATURA[r.temperatura];
  const borrados = Boolean(c?.datos_borrados_el);

  return (
    <div className="space-y-6">
      <SubEncabezado
        volver={{ to: `${BASE}/personas`, label: 'Personas' }}
        titulo={c?.nombre || p.correo || 'Navegador anónimo'}
        descripcion={c?.nombre && p.correo ? p.correo : r.primera ? `Llegó ${haceCuanto(r.primera)} por ${nombreCanal(r.canal)}${r.fuente ? ` (${r.fuente})` : ''}` : null}
        acciones={p.correo ? <Button variant="secondary" size="sm" icon={LifeBuoy} to={`/aula/admin/assist/persona?correo=${encodeURIComponent(p.correo)}`}>Ver en Atención y ventas</Button> : null}
      >
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge tone={r.etapa === 'cliente' ? 'success' : r.etapa === 'estudiante' ? 'accent' : 'neutral'}>{ETAPA[r.etapa] || r.etapa}</Badge>
          <Badge tone={temp?.tone}>{temp?.label} · {r.puntaje} de 100</Badge>
          {c && (c.apto ? <Badge tone="success">Apta para correo comercial</Badge> : <Badge>Sin permiso para correo comercial</Badge>)}
          {(c?.etiquetas || []).map((e) => <Badge key={e} tone="info">{e}</Badge>)}
        </div>
      </SubEncabezado>

      {borrados && <Alert tone="warning" title="Datos borrados">Esta persona pidió borrar sus datos: no se guarda su navegación.</Alert>}
      {!p.visitantes.length && !borrados && (
        <Alert tone="info" title="Sin navegación registrada">
          Está en la base, pero no hay visitas unidas a su correo: no aceptó la analítica, o navegó antes de dejar su correo o en otro dispositivo.
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Visitas" value={entero(r.sesiones)} icon={Footprints} hint={r.ultima ? `Última ${haceCuanto(r.ultima)}` : 'Sin visitas'} />
        <StatCard label="Páginas vistas" value={entero(r.paginas)} icon={Eye} />
        <StatCard label="Acciones clave" value={entero(r.acciones)} icon={MousePointerClick} hint="Formularios, WhatsApp, pagos…" />
        <StatCard label="Tiempo en el sitio" value={duracion(r.segundos)} icon={Clock} hint={r.primera ? `Desde el ${fecha(r.primera)}` : null} />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card title="En la base" description={c ? `Código ${c.codigo || '—'}` : 'Todavía no está en Contactos y correos.'}>
          {c ? (
            <dl>
              <Dato k="Público">{c.publico}</Dato>
              <Dato k="Profesión">{c.profesion ? String(c.profesion).replaceAll('_', ' ') : null}</Dato>
              <Dato k="País y ciudad">{[c.pais, c.ciudad].filter(Boolean).join(' · ') || null}</Dato>
              <Dato k="Aceptó novedades de">{c.novedades?.length ? c.novedades.join(', ') : 'Ninguna marca'}</Dato>
              <Dato k="De dónde viene">{c.fuentes?.length ? c.fuentes.join(', ') : null}</Dato>
              <Dato k="Cursos inscritos">{entero(c.cursos_inscritos)}</Dato>
              <Dato k="Compras">{entero(c.compras)}</Dato>
              <Dato k="En la base desde">{fecha(c.primera_vez_el)}</Dato>
            </dl>
          ) : <p className="text-sm text-[var(--aula-muted)]">Aparece cuando deja sus datos en un formulario, compra o crea una cuenta.</p>}
        </Card>
        <Card title="Qué le interesa" description="Páginas vistas por área.">
          <BarrasHorizontales
            filas={p.areas.map((a) => ({ clave: a.clave, nombre: nombreArea(a.clave), nota: duracion(a.segundos), valor: a.vistas, texto: entero(a.vistas) }))}
            vacio="Sin páginas vistas."
          />
        </Card>
        <Card title="Lo que hizo" description="Eventos, sin contar las páginas.">
          <BarrasHorizontales
            color={COLOR.guias}
            filas={p.eventos.map((e) => ({ clave: e.clave, nombre: nombreEvento(e.clave), nota: haceCuanto(e.ultima), valor: e.n, texto: entero(e.n) }))}
            vacio="Ninguna acción todavía."
          />
        </Card>
      </div>

      {(aula || p.compras.length > 0) && (
        <div className="grid gap-6 xl:grid-cols-2">
          {aula && (
            <Card title="En el aula" description={`Cuenta creada el ${fecha(aula.created_at)}${aula.last_login_at ? ` · último ingreso ${haceCuanto(aula.last_login_at)}` : ''}`}>
              <Lista
                columnas={[
                  { titulo: 'Curso', valor: (x) => <span className="font-medium">{x.title}</span> },
                  { titulo: 'Avance', valor: (x) => <span className="flex min-w-[120px] items-center gap-2"><ProgressBar value={x.progress_pct || 0} label={`Avance en ${x.title}`} size="sm" /><span className="tabular-nums text-xs">{Math.round(x.progress_pct || 0)} %</span></span> },
                  { titulo: 'Último acceso', valor: (x) => (x.completed_at ? 'Terminado' : x.last_access_at ? haceCuanto(x.last_access_at) : 'Sin empezar'), clase: 'whitespace-nowrap text-[var(--aula-muted)]' },
                ]}
                filas={aula.cursos}
                clave={(x) => x.id}
                vacio="Tiene cuenta pero no está inscrita a ningún curso."
              />
            </Card>
          )}
          {p.compras.length > 0 && (
            <Card title="Compras">
              <Lista
                columnas={[
                  { titulo: 'Fecha', valor: (x) => fecha(x.fecha), clase: 'whitespace-nowrap text-[var(--aula-muted)]' },
                  { titulo: 'Producto', valor: (x) => x.producto },
                  { titulo: 'Valor', valor: (x) => dinero(x.valor, x.moneda), derecha: true },
                ]}
                filas={p.compras}
              />
            </Card>
          )}
        </div>
      )}

      {p.visitantes.length > 0 && (
        <Card title="Cómo llegó" description="Cada navegador o dispositivo que usó, con su primera visita.">
          <Lista
            columnas={[
              { titulo: 'Desde', valor: (v) => fecha(v.creado_el), clase: 'whitespace-nowrap' },
              { titulo: 'Canal', valor: (v) => [nombreCanal(v.primer_canal), v.primera_fuente, v.primera_campana].filter(Boolean).join(' · ') },
              { titulo: 'Entró por', valor: (v) => <span className="break-all">{nombreRuta(v.primera_entrada)}</span> },
              { titulo: 'Dispositivo', valor: (v) => [DISPOSITIVO[v.dispositivo] || v.dispositivo, v.pais].filter(Boolean).join(' · '), clase: 'whitespace-nowrap text-[var(--aula-muted)]' },
              { titulo: 'Visitas', valor: (v) => entero(v.sesiones), derecha: true },
              { titulo: 'Correo por', valor: (v) => (v.correo_origen === 'cuenta' ? 'Su cuenta' : 'Un formulario'), clase: 'whitespace-nowrap text-[var(--aula-muted)]' },
            ]}
            filas={p.visitantes}
            clave={(v) => v.id}
          />
        </Card>
      )}

      {p.linea.length > 0 && (
        <div className="grid gap-6 xl:grid-cols-3">
          <Card title="Recorrido" description="Lo último primero (hasta 300). Hora de Colombia." className="xl:col-span-2">
            <Lista
              columnas={[
                { titulo: 'Cuándo', valor: (e) => fechaHora(e.creado_el), clase: 'whitespace-nowrap text-[var(--aula-muted)]' },
                {
                  titulo: 'Qué hizo',
                  valor: (e) => (
                    <span className="block">
                      <span className="block font-medium">{nombreEvento(e.tipo)}</span>
                      {e.tipo !== 'pagina' && datosEnLinea(e.datos) && <span className="block text-xs text-[var(--aula-muted)]">{datosEnLinea(e.datos)}</span>}
                    </span>
                  ),
                },
                {
                  titulo: 'Dónde',
                  valor: (e) => (
                    <span className="block">
                      <span className="block break-all">{e.ruta || `${nombreArea(e.area)} (sin detalle)`}</span>
                      {e.titulo && <span className="block text-xs text-[var(--aula-muted)]">{e.titulo}</span>}
                    </span>
                  ),
                },
                { titulo: 'Tiempo', valor: (e) => (e.tipo === 'pagina' && e.segundos ? duracion(e.segundos) : ''), derecha: true },
              ]}
              filas={p.linea}
              clave={(e) => e.id}
              limite={40}
            />
          </Card>
          <Card title="Visitas" description="Las 40 más recientes.">
            <ul className="divide-y divide-[var(--aula-border)]">
              {p.sesiones.map((s) => (
                <li key={s.id} className="py-2 text-sm">
                  <Link to={`${BASE}/visita/${s.id}`} className="font-medium hover:text-[var(--aula-primary)]">{fechaHora(s.inicio_el)}</Link>
                  <p className="text-xs text-[var(--aula-muted)]">{nombreCanal(s.canal)} · {entero(s.paginas)} {s.paginas === 1 ? 'página' : 'páginas'} · {duracion(s.segundos)}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}
    </div>
  );
}
