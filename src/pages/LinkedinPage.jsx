/**
 * ============================================================
 *  /linkedin-farmaceutico — Prompts, guía de perfil y producto
 * ============================================================
 */

import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, ListChecks, MessageSquareText } from 'lucide-react';
import { Boton, HeroeMarco } from '../components/edvanta/instituciones';
import { Chips, Cierre, Dos, Encabezado, Lista, Numerada, Pagina, Pg } from '../components/edvanta/carrera';
import { datosDeAfiliado } from '../lib/afiliado';
import { apiUrl } from '../config/api';
import { updatePageSeo } from '../utils/seo';
import { bancoPromptsLinkedin, guiaLinkedinPasos, productoLinkedin } from '../data/careerHub';

const CATEGORIAS = ['Titular y "Acerca de"', 'Perfil completo', 'Contenido', 'Red de contactos', 'Comentarios y engagement', 'Posicionamiento'];

const RESULTADOS = [
  { titulo: 'Ordenar tu perfil', desc: 'Titular, «Acerca de» y palabras clave del sector.' },
  { titulo: 'Crear contenido con constancia', desc: 'Un calendario de 90 días con temas para no quedarte sin ideas.' },
  { titulo: 'Ofrecer servicios', desc: 'Consultoría, clases y asesorías que se presentan desde tu perfil.' },
  { titulo: 'Conversar con clientes', desc: 'Un método de oferta directa para pasar del contacto a la propuesta.' },
];

function Prompt({ item }) {
  const [copiado, setCopiado] = useState(false);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(item.prompt);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch { /* ignore */ }
  };
  return (
    <article className="ca-cop">
      <h3>{item.titulo}</h3>
      <p>{item.categoria}</p>
      <pre>{item.prompt}</pre>
      <div className="ca-bcs">
        <button type="button" className="ca-bc" onClick={copiar} aria-label={`Copiar: ${item.titulo}`}>
          {copiado ? <><Check className="i" aria-hidden="true" />Copiado</> : <><Copy className="i" aria-hidden="true" />Copiar</>}
        </button>
      </div>
    </article>
  );
}

export default function LinkedinPage() {
  const [categoria, setCategoria] = useState('Todas');
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState('');

  useEffect(() => updatePageSeo({
    title: 'Mejora tu LinkedIn farmacéutico | Edvanta',
    description: 'Guía paso a paso, banco de prompts de IA y guía para generar ingresos con LinkedIn y tu marca personal.',
    canonical: 'https://edvanta.co/linkedin-farmaceutico',
    jsonLdId: 'linkedin',
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: 'LinkedIn para farmacéuticos', url: 'https://edvanta.co/linkedin-farmaceutico' },
  }), []);

  const promptsVisibles = useMemo(
    () => categoria === 'Todas' ? bancoPromptsLinkedin : bancoPromptsLinkedin.filter(p => p.categoria === categoria),
    [categoria]
  );

  const comprarGuia = async () => {
    setPaying(true);
    setPayError('');
    try {
      const res = await fetch(apiUrl('/api/create-preference'), {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          items: [{ id: productoLinkedin.id, qty: 1 }],
          checkout: 'linkedin_guia',
          ...datosDeAfiliado(),
        }),
      });
      const data = await res.json();
      if (res.ok && data.init_point) {
        window.location.href = data.init_point;
      } else {
        setPayError(data.error || 'No se pudo iniciar el pago. Intenta de nuevo.');
        setPaying(false);
      }
    } catch {
      setPayError('Error de conexión. Verifica tu internet e intenta de nuevo.');
      setPaying(false);
    }
  };

  return (
    <Pagina>
      <Pg>
        <HeroeMarco
          migas={[{ label: 'Carreras', to: '/carreras' }, { label: 'LinkedIn farmacéutico' }]}
          carpeta="/img/recursos"
          foto="tipo-guias"
          ancho={960}
          alto={768}
          alt="Profesional con blazer claro, sonriente, trabajando en su portátil junto a una ventana"
          talla="sm"
          titulo={<Dos a="Mejora tu LinkedIn" b="paso a paso" />}
          lead="Copia instrucciones listas para tu asistente de IA y ordena tu perfil en seis pasos."
          acciones={(
            <>
              <Boton href="#prompts">Ver los prompts</Boton>
              <Boton tono="s" href="#pasos">Ordenar mi perfil</Boton>
            </>
          )}
          puntos={[
            { icono: MessageSquareText, texto: `${bancoPromptsLinkedin.length} prompts` },
            { icono: ListChecks, texto: `${guiaLinkedinPasos.length} pasos` },
          ]}
        />

        <section id="prompts" className="s2 ca-corta">
          <div className="wrap">
            <Encabezado
              titulo="Prompts para mejorar tu LinkedIn"
              desc="Copia el texto, cambia lo que está entre llaves o corchetes y pégalo en tu asistente. Luego ajusta el resultado a tu voz."
            />
            <Chips
              etiqueta="Filtrar prompts"
              valor={categoria}
              onCambio={setCategoria}
              opciones={['Todas', ...CATEGORIAS].map((c) => ({ id: c, label: c }))}
            />
            <p className="ca-cuenta" role="status">{promptsVisibles.length} de {bancoPromptsLinkedin.length} prompts</p>
            <div className="ca-copg">
              {promptsVisibles.map((p) => <Prompt key={p.titulo} item={p} />)}
            </div>
          </div>
        </section>

        <section id="pasos" className="s2 ca-corta pl">
          <div className="wrap ca-dos">
            <div>
              <h2>Ordena tu perfil en seis pasos</h2>
              <p>Síguelos en orden. Cada uno corresponde a una parte del perfil.</p>
            </div>
            <Numerada items={guiaLinkedinPasos.map((p) => ({ titulo: p.paso, desc: p.detalle }))} />
          </div>
        </section>

        <section id="ingresos" className="s2 ca-corta te">
          <div className="wrap ca-dos">
            <div>
              <h2>{productoLinkedin.name}</h2>
              <p>{productoLinkedin.resumen}</p>
              <Lista items={productoLinkedin.includes} />
            </div>
            <div className="ca-caja">
              <p className="ca-precio"><b>USD {productoLinkedin.priceUsd}</b> pago único</p>
              <Numerada items={RESULTADOS} />
              <div className="act">
                <Boton onClick={comprarGuia} disabled={paying}>{paying ? 'Preparando el pago…' : 'Comprar la guía'}</Boton>
              </div>
              {payError && <p className="ca-nota ca-nota--error" role="alert">{payError}</p>}
              <p className="ca-pie">Pagas con Mercado Pago. Incluye la guía en PDF y acompañamiento en la comunidad de WhatsApp.</p>
            </div>
          </div>
        </section>

        <Cierre titulo="¿Quieres que otros miren tu perfil?" desc="Compártelo en la comunidad de WhatsApp y recibe comentarios de otros profesionales farmacéuticos.">
          <Boton externo href="https://chat.whatsapp.com/DBqfWNhlkQOFQ9fo90e2Qq">Unirme a la comunidad</Boton>
        </Cierre>
      </Pg>
    </Pagina>
  );
}
