/** Estadística (/aula/admin/estadistica): qué se vende, a quién y cuándo. */
import { useState } from 'react';
import { Repeat, ShoppingBag, Star, Ticket, Users } from 'lucide-react';
import { get } from '../../api';
import { cop, entero } from '../../formato';
import { useAsync } from '../../hooks';
import { BarrasApiladas, BarrasHorizontales, COLOR, ComoTabla } from '../../ui/Graficas';
import { Card, PageHeader, StatCard } from '../../ui/Page';
import { ErrorState, LoadingBlock } from '../../ui/States';
import { Segmented } from '../../ui/Tabs';

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const hora = (h) => `${h % 12 || 12} ${h < 12 ? 'a. m.' : 'p. m.'}`;
const mayor = (xs) => xs.indexOf(Math.max(...xs));

export default function Estadistica() {
  const [dias, setDias] = useState(90);
  const consulta = useAsync(({ signal }) => get(`/admin/finanzas/estadisticas?dias=${dias}`, { signal }), [dias]);
  const s = consulta.data;
  return (
    <div>
      <PageHeader title="Estadística" description="Qué se vende, cuándo compra la gente y en qué paso se queda." />
      <div className="mb-6"><Segmented label="Periodo" value={dias} onChange={setDias} options={[30, 90, 180, 365].map((d) => ({ value: d, label: d === 365 ? '1 año' : `${d} días` }))} /></div>
      {consulta.error && <ErrorState error={consulta.error} onRetry={consulta.reload} />}
      {!s && consulta.loading && <LoadingBlock rows={5} label="Calculando" />}
      {s && <Tablero s={s} />}
    </div>
  );
}

function Tablero({ s }) {
  const { embudo: e, calificaciones: c } = s;
  const pasos = [['cuentas', 'Crearon cuenta'], ['inscritas', 'Se inscribieron a un curso'], ['empezaron', 'Empezaron a estudiar'], ['terminaron', 'Terminaron un curso'], ['pagaron', 'Pagaron un certificado']];
  const deCuentas = (n) => (e.cuentas ? `${Math.round((n / e.cuentas) * 100)} % de las cuentas` : '');
  const colorDe = (l) => COLOR[l] || COLOR.tienda;
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Ventas" value={entero(s.ventas)} icon={ShoppingBag} tone="primary" hint="Certificados, guías, servicios y tienda" />
        <StatCard label="Compra promedio" value={s.ticketPromedio === null ? '—' : cop(s.ticketPromedio)} icon={Ticket} hint={s.ticketMediano === null ? 'Sin ventas en pesos' : `La mitad de las compras es de ${cop(s.ticketMediano)} o menos`} />
        <StatCard label="Compradores" value={entero(s.compradores)} icon={Users} hint="Personas distintas, por su correo" />
        <StatCard label="Volvieron a comprar" value={entero(s.recompran)} icon={Repeat} tone="success" hint={s.compradores ? `${Math.round((s.recompran / s.compradores) * 100)} % de los compradores` : 'Dos compras o más'} />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Lo que más vende" description="Ingresos en pesos. El color indica la línea: azul certificados, turquesa guías, ámbar servicios, lavanda tienda.">
          <BarrasHorizontales filas={s.productos.map((p) => ({ clave: `${p.linea}|${p.producto}`, nombre: p.producto, nota: `${s.lineas[p.linea]} · ${p.ventas} ${p.ventas === 1 ? 'venta' : 'ventas'}`, valor: p.cop, texto: cop(p.cop), color: colorDe(p.linea) }))} vacio="Sin ventas en el periodo." />
        </Card>
        <Card title="El recorrido de las cuentas nuevas" description="Solo personas que crearon su cuenta en este periodo.">
          <BarrasHorizontales filas={pasos.map(([k, nombre], i) => ({ clave: k, nombre, nota: i ? deCuentas(e[k]) : '', valor: e[k], texto: entero(e[k]) }))} vacio="No hubo cuentas nuevas en el periodo." />
        </Card>
        <Card title="Qué día compran" description={s.ventas ? `El ${DIAS[mayor(s.porDiaSemana)].toLowerCase()} es el día con más ventas del periodo.` : 'Ventas por día de la semana.'}>
          <BarrasHorizontales filas={DIAS.map((d, i) => ({ clave: d, nombre: d, valor: s.porDiaSemana[i], texto: entero(s.porDiaSemana[i]) }))} vacio="Sin ventas en el periodo." />
        </Card>
        <Card title="A qué hora compran" description={s.ventas ? `Hora de Colombia. El mayor número de ventas empieza a las ${hora(mayor(s.porHora))}` : 'Hora de Colombia.'}>
          <BarrasApiladas alto={240} datos={s.porHora.map((n, h) => ({ h, corto: `${h}`, n }))} series={[{ clave: 'n', nombre: 'Ventas', color: COLOR.certificados }]} formato={entero}
            formatoEje={(v) => (Number.isInteger(v) ? v : '')} etiqueta="corto" titulo={(d) => `De ${hora(d.h)} a ${hora((d.h + 1) % 24)}`} descripcion="Ventas por hora del día" />
          <ComoTabla columnas={['Hora', 'Ventas']} filas={s.porHora.map((n, h) => [hora(h), entero(n)])} />
        </Card>
        <Card title="Calificaciones de los cursos" description="Todas las opiniones publicadas, no solo las del periodo.">
          {c.total === 0 ? <p className="text-sm text-[var(--aula-muted)]">Todavía no hay opiniones publicadas.</p> : (
            <>
              <p className="mb-4 flex items-center gap-2"><Star className="h-6 w-6 fill-[#C77700] text-[#C77700]" aria-hidden="true" /><span className="font-[family-name:var(--aula-font-display)] text-3xl font-extrabold tabular-nums">{c.promedio.toLocaleString('es-CO')}</span><span className="text-sm text-[var(--aula-muted)]">de 5 · {entero(c.total)} {c.total === 1 ? 'opinión' : 'opiniones'}</span></p>
              <BarrasHorizontales color={COLOR.servicios} filas={c.porEstrella.map((x) => ({ clave: x.estrellas, nombre: `${x.estrellas} ${x.estrellas === 1 ? 'estrella' : 'estrellas'}`, valor: x.n, texto: entero(x.n) }))} />
            </>
          )}
        </Card>
      </div>
      {s.ventas > 0 && s.ventas < 30 && <p className="text-sm text-[var(--aula-muted)]">Son {s.ventas} ventas: todavía pocas para sacar conclusiones firmes sobre días y horas.</p>}
    </div>
  );
}
