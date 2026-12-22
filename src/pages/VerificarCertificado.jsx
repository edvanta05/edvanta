/**
 * ============================================================
 *  VerificarCertificado.jsx — /certificados y /certificados/:codigo
 *
 *  Lo que abre el QR de cada certificado. Cualquiera (una empresa, una
 *  universidad) puede comprobar que un certificado es auténtico y sigue
 *  vigente. Muestra lo que prueba la autenticidad y nada más: del
 *  documento de identidad, solo los últimos cuatro caracteres.
 *
 *  Lleva el nombre de una persona: la página de cada código no se indexa.
 * ============================================================
 */
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, BadgeCheck, CircleAlert, CircleHelp, Search, ShieldCheck, ShieldX } from 'lucide-react';
import SiteHeader from '../components/edvanta/SiteHeader';
import SiteFooter from '../components/edvanta/SiteFooter';
import Diploma from '../components/edvanta/Diploma';
import { Boton, Migas } from '../components/edvanta/instituciones';
import { HeroeInicio, HeroeTexto } from '../components/edvanta/piezasCatalogo';
import { apiUrl } from '../config/api';
import { EMISOR, fechaLarga, textoDeHoras } from '../lib/certificado/formato';
import { updatePageSeo } from '../utils/seo';

// EDV: certificado de un curso. EDP: constancia de una sala de proyectos.
const FORMATO = /^ED[VP]-[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}$/;

/** Acepta el código con o sin guiones, en minúsculas o con espacios. */
function normalizar(texto) {
  const t = String(texto || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
  const letra = t.startsWith('EDP') ? 'EDP' : 'EDV';
  const cuerpo = /^ED[VP]/.test(t) ? t.slice(3) : t;
  return cuerpo.length === 8 ? `${letra}-${cuerpo.slice(0, 4)}-${cuerpo.slice(4)}` : String(texto || '').trim().toUpperCase();
}

function Buscador({ inicial = '' }) {
  const navigate = useNavigate();
  const [codigo, setCodigo] = useState(inicial);
  const [error, setError] = useState('');
  const enviar = (e) => {
    e.preventDefault();
    const c = normalizar(codigo);
    if (!FORMATO.test(c)) { setError('El código tiene la forma EDV-XXXX-XXXX. Está abajo a la izquierda del certificado.'); return; }
    setError('');
    navigate(`/certificados/${c}`);
  };
  return (
    <div className="cat-codigo">
      <form onSubmit={enviar} className="fld" noValidate>
        <Search className="i" aria-hidden="true" />
        <input
          id="codigo-certificado"
          aria-label="Código del certificado"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          placeholder="EDV-XXXX-XXXX"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'codigo-error' : undefined}
        />
        <button type="submit" className="go" aria-label="Verificar"><ArrowRight className="i" /></button>
      </form>
      {error && <p id="codigo-error" role="alert">{error}</p>}
    </div>
  );
}

const APORTE = { autoria: 'Autoría', revision: 'Revisión', participacion: 'Participación' };

function Dato({ etiqueta, children }) {
  if (!children) return null;
  return <div><dt>{etiqueta}</dt><dd>{children}</dd></div>;
}

// Lo que se lee de un vistazo cuando ya hay respuesta.
const RESULTADOS = {
  vigente: { Icono: ShieldCheck, pastilla: 'Vigente', titulo: <>Este certificado <em>es auténtico</em></> },
  constancia: { Icono: ShieldCheck, pastilla: 'Constancia auténtica', titulo: <>Esta constancia <em>es auténtica</em></> },
  revocado: { Icono: ShieldX, pastilla: 'Revocado', titulo: <>Este certificado <em>fue revocado</em></> },
};

export default function VerificarCertificado() {
  const { codigo: pedido } = useParams();
  const codigo = pedido ? normalizar(pedido) : null;
  const [estado, setEstado] = useState(codigo ? 'cargando' : 'inicio');
  const [c, setC] = useState(null);
  const [vez, setVez] = useState(0);
  const resultado = RESULTADOS[estado];
  const migas = codigo
    ? [{ label: 'Inicio', to: '/' }, { label: 'Certificados', to: '/certificados' }, { label: codigo }]
    : [{ label: 'Inicio', to: '/' }, { label: 'Certificados' }];

  useEffect(() => {
    updatePageSeo({
      title: codigo ? `Certificado ${codigo} | Edvanta` : 'Verifica un certificado de Edvanta | Edvanta',
      description: 'Comprueba que un certificado de aprobación de Edvanta es auténtico y está vigente con su código.',
      canonical: codigo ? `https://edvanta.co/certificados/${codigo}` : 'https://edvanta.co/certificados',
      // La página de cada certificado lleva el nombre de una persona.
      robots: codigo ? 'noindex,nofollow' : 'index,follow',
    });
  }, [codigo]);

  useEffect(() => {
    if (!codigo) { setEstado('inicio'); return undefined; }
    let vivo = true;
    setEstado('cargando');
    const esConstancia = codigo.startsWith('EDP-');
    setC(null);
    fetch(apiUrl(`/api/${esConstancia ? 'aula/publicaciones/constancias' : 'certificados'}/${encodeURIComponent(codigo)}`))
      .then(async (r) => {
        const j = await r.json().catch(() => null);
        if (!vivo) return;
        if (r.ok && j && esConstancia) { setC(j); setEstado('constancia'); } else if (r.ok && j?.ok) { setC(j.data); setEstado(j.data.estado === 'revocado' ? 'revocado' : 'vigente'); } else setEstado(r.status === 404 ? 'no-existe' : 'error');
      })
      .catch(() => { if (vivo) setEstado('error'); });
    return () => { vivo = false; };
  }, [codigo, vez]);

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        {estado === 'inicio' && (
          <div className="pg">
            <HeroeInicio
              fondo="m"
              foto="certificado-verificable"
              alt="Una profesional sonríe con una carpeta de certificado en las manos"
              icono={ShieldCheck}
              etiqueta="Verificación de certificados"
              titulo={<>Verifica un certificado <em>de Edvanta</em></>}
              talla="md"
              lead="Escribe el código o escanea el QR del certificado. Te decimos si es auténtico y si sigue vigente."
              migas={migas}
            >
              <Buscador />
            </HeroeInicio>
          </div>
        )}

        {(estado === 'cargando' || estado === 'no-existe' || estado === 'error') && (
          <div className="pg">
            <HeroeTexto
              icono={estado === 'cargando' ? Search : estado === 'error' ? CircleAlert : CircleHelp}
              etiqueta={estado === 'cargando' ? 'Consultando' : estado === 'error' ? 'Sin respuesta' : 'Código no encontrado'}
              titulo={estado === 'no-existe' ? <>No encontramos <em>ese certificado</em></> : <>Verifica un certificado <em>de Edvanta</em></>}
              migas={migas}
            >
              <p className="ld" role={estado === 'cargando' ? 'status' : 'alert'}>
                {estado === 'cargando' && `Estamos consultando el código ${codigo}.`}
                {estado === 'no-existe' && `Revisa que el código ${codigo} esté bien escrito. Está abajo a la izquierda del certificado, y el QR lleva directo aquí.`}
                {estado === 'error' && 'No pudimos consultar el certificado en este momento. Intenta de nuevo en unos minutos.'}
              </p>
              <Buscador key={codigo} inicial={codigo} />
              {estado !== 'cargando' && (
                <div className="act">
                  {estado === 'error' && <button type="button" className="bt p" onClick={() => setVez((v) => v + 1)}>Reintentar<i aria-hidden="true"><ArrowRight className="i" /></i></button>}
                  <Boton to="/contacto" tono="s">Preguntar a Edvanta</Boton>
                </div>
              )}
            </HeroeTexto>
          </div>
        )}

        {resultado && c && (
          <section className={`cat-ver cat-ver--${estado}`}>
            <div className="pg"><Migas items={migas} /></div>
            <div className="in-wrap">
              <div className="pg" role="status">
                <span className="cat-sello"><resultado.Icono aria-hidden="true" />{resultado.pastilla}</span>
                <h1 className="h1 md">{resultado.titulo}</h1>
                <p className="ld">
                  {estado === 'vigente' && `Lo expidió ${EMISOR.nombre} y sigue vigente. Estos son los datos que guardamos al emitirlo.`}
                  {estado === 'constancia' && 'La expidió Edvanta al publicar un proyecto escrito y revisado en equipo.'}
                  {estado === 'revocado' && `${EMISOR.nombre} lo revocó${c.revocadoEl ? ` el ${fechaLarga(c.revocadoEl)}` : ''}: ya no acredita la aprobación del curso.`}
                </p>
              </div>
              {estado === 'constancia' ? (
                <dl className="cat-datos">
                  <Dato etiqueta="Titular">{c.titular}</Dato>
                  <Dato etiqueta="Aporte">{APORTE[c.tipo] || 'Participación'}</Dato>
                  <Dato etiqueta="Proyecto">{c.proyecto}</Dato>
                  <Dato etiqueta="Expedida">{fechaLarga(c.emitidaEl)}</Dato>
                  <Dato etiqueta="Código">{c.codigo}</Dato>
                </dl>
              ) : (
                <dl className="cat-datos">
                  <Dato etiqueta="Titular">{c.titular}</Dato>
                  <Dato etiqueta="Documento">{c.documento}</Dato>
                  <Dato etiqueta="Curso aprobado">{c.curso}</Dato>
                  <Dato etiqueta="Intensidad">{[textoDeHoras(c.horas), c.modalidad ? `modalidad ${c.modalidad.toLowerCase()}` : null].filter(Boolean).join(', ')}</Dato>
                  <Dato etiqueta="Expedido">{`${c.ciudad}, ${fechaLarga(c.emitidoEl)}`}</Dato>
                  <Dato etiqueta="Código">{c.codigo}</Dato>
                  <Dato etiqueta="Lo expide">{`${c.emisor.nombre}, NIT ${c.emisor.nit}`}</Dato>
                </dl>
              )}
            </div>
          </section>
        )}

        {estado === 'constancia' && c && (
          <div className="pg"><section className="s2"><div className="wrap">
            <div className="s2h"><h2>Lee el proyecto publicado</h2><Boton to={`/publicaciones/${c.slug}`} tono="s">Leer la publicación</Boton></div>
          </div></section></div>
        )}

        {(estado === 'vigente' || estado === 'revocado') && c && (
          <section className="in-sec">
            <div className="in-wrap in-dcol cat-dip">
              <div className="cat-dip-img">
                <Diploma titular={c.titular} documento={c.documento} curso={c.curso} horas={c.horas} modalidad={c.modalidad} fecha={c.emitidoEl} codigo={c.codigo} />
                {estado === 'revocado' && <span className="cat-tachado"><b>Revocado</b></span>}
              </div>
              <div>
                <div className="in-tit"><h2>Lo que prueba esta página</h2></div>
                <ul className="in-lista">
                  <li><BadgeCheck aria-hidden="true" />El código existe y lo emitió Edvanta al completarse el curso.</li>
                  <li><BadgeCheck aria-hidden="true" />Los datos son los que se guardaron ese día: no cambian aunque después cambie el nombre del curso.</li>
                  <li><CircleAlert aria-hidden="true" />Para proteger a su titular, del documento de identidad solo se muestran los últimos cuatro caracteres.</li>
                </ul>
              </div>
            </div>
          </section>
        )}

        {resultado && c && (
          <div className="pg"><section className="s2 te"><div className="wrap">
            <div className="s2h"><h2>Verificar otro código</h2></div>
            <Buscador />
          </div></section></div>
        )}

        {estado === 'inicio' && (
          <section className="in-sec">
            <div className="in-wrap in-dcol cat-dip">
              <Diploma muestra curso="Curso de Farmacoterapia de la Diabetes" horas={20} />
              <div>
                <div className="in-tit"><h2>Dónde está el código</h2></div>
                <ul className="in-lista">
                  <li><BadgeCheck aria-hidden="true" />Cada certificado de aprobación lleva un código único, abajo a la izquierda, con la forma EDV-XXXX-XXXX.</li>
                  <li><BadgeCheck aria-hidden="true" />Las constancias de proyectos empiezan por EDP.</li>
                  <li><CircleAlert aria-hidden="true" />Para proteger a su titular, del documento de identidad solo se muestran los últimos cuatro caracteres.</li>
                </ul>
                <p className="in-nota">¿Todavía no tienes uno? <Link to="/cursos" className="in-enl">Ver los cursos de Edvanta</Link></p>
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
