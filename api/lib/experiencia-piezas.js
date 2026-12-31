/**
 * Piezas pedagógicas y figuras de una clase (formato de diciembre de 2026).
 * Validación y HTML del servidor; en pantalla las dibuja
 * src/components/experiencia/. Todas son opcionales.
 */
import { sinCitas } from './citas-vancouver.js';
import { opcionesEnOrden } from './orden-de-opciones.js';

export const TIPOS_DE_FIGURA = ['tabla', 'flujo', 'linea_de_tiempo', 'grafico', 'esquema', 'clave'];
/** Dibujos propios para los esquemas (src/components/experiencia/dibujos.jsx). */
export const DIBUJOS = ['higado', 'intestino', 'musculo', 'rinon', 'pancreas', 'corazon', 'celula', 'comprimido', 'vaso', 'cerebro', 'pulmon', 'grasa'];
export const TONOS_DE_FIGURA = ['normal', 'bien', 'alerta', 'alto'];
const CLAVES = ['idea', 'alerta', 'dato'];
/**
 * Imágenes de la clase: foto de contexto, imagen publicada en una revista
 * científica (con su crédito) o lámina dibujada para ella.
 */
export const TIPOS_DE_ILUSTRACION = ['foto', 'revista', 'lamina'];
/** Licencias que permiten publicar la imagen en un curso de pago. Las NC y ND, no. */
export const LICENCIAS = {
  'CC0 1.0': 'https://creativecommons.org/publicdomain/zero/1.0/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
};
/** Adónde puede llevar un llamado dentro de la clase: práctica y consulta del propio sitio. */
const RUTA_DE_ACCION = /^\/(?:vademecum|casos-clinicos|examenes|articulos|recursos|curso-de-[a-z0-9-]+)(?:\/[a-z0-9-]+)*$/;
const RUTA_DE_IMAGEN = /^\/img\/[a-z0-9/_-]+\.(?:webp|jpg|png|svg)$/;
const RUTA_DE_AUDIO = /^(?:\/audio\/clases\/|https:\/\/)[A-Za-z0-9/._-]+\.mp3$/;
/**
 * Presentaciones dentro de la clase: diapositivas que se deslizan, se abren
 * en otra pestaña y se ven en pantalla completa. El tipo da el rótulo.
 */
export const TIPOS_DE_PRESENTACION = {
  clase: 'Diapositivas de la clase',
  ficha: 'Ficha técnica',
  procedimiento: 'Procedimiento',
  criterios: 'Cuándo usarla',
  visita: 'Guion de visita',
};
const TONOS_DE_DIAPOSITIVA = ['normal', 'bien', 'alerta'];
/** 'lamina': lámina ilustrada a color, que también se imprime (Lamina.jsx). */
const ESTILOS_DE_PRESENTACION = ['lamina'];
/** Formatos para descargar y usar en el trabajo: archivos propios, en public/descargas/. */
const RUTA_DE_RECURSO = /^\/descargas\/[a-z0-9/-]+\.(xlsx|docx|pdf)$/;
export const FORMATOS_DE_RECURSO = { xlsx: 'Excel', docx: 'Word', pdf: 'PDF' };
const RUTA_DE_LAMINA = /^\/img\/clases\/laminas\/[a-z0-9-]+\.webp$/;

/** Lee las piezas nuevas. `h` trae las ayudas de validación de experiencia.js. */
export function leerPiezas(d, h) {
  const { texto, obj, lista, icono, objetivoDe, ErrorDeExperiencia: Fallo, MAX } = h;
  const largo = MAX.medio + 200;
  const entre = (arr, min, max, campo, nombre) => {
    if (arr.length < min) throw new Fallo(`${nombre}: se necesitan al menos ${min}.`, campo);
    if (arr.length > max) throw new Fallo(`${nombre}: como máximo ${max}.`, campo);
    return arr;
  };
  const trasSeccion = (v, campo) => {
    if (!Number.isInteger(v) || v < 1 || v > h.secciones) throw new Fallo(`Indica después de qué sección va (de 1 a ${h.secciones}).`, campo);
    return v;
  };
  const tono = (v) => (TONOS_DE_FIGURA.includes(v) ? v : 'normal');
  const lado = (v, campo) => {
    if (!Number.isInteger(v) || v < 200 || v > 4000) throw new Fallo('Indica el ancho y el alto de la imagen en píxeles.', campo);
    return v;
  };
  const numero = (v, campo) => {
    if (typeof v !== 'number' || !Number.isFinite(v)) throw new Fallo('El valor debe ser un número.', campo);
    return v;
  };
  const opciones = (arr, campo) => {
    const ops = entre(lista(arr), 2, 4, campo, 'Opciones').map((o, i) => {
      const x = obj(o);
      return {
        texto: texto(x.texto, `${campo}.${i}.texto`, 'la opción', MAX.medio),
        correcta: x.correcta === true,
        retro: texto(x.retro, `${campo}.${i}.retro`, 'la retroalimentación', largo),
      };
    });
    if (ops.filter((o) => o.correcta).length !== 1) throw new Fallo('Se necesita exactamente una opción correcta.', campo);
    return ops;
  };

  const FIGURAS = {
    tabla(x, c) {
      const columnas = entre(lista(x.columnas), 2, 6, `${c}.columnas`, 'Columnas').map((t, i) => texto(t, `${c}.columnas.${i}`, 'la columna', MAX.corto));
      const filas = entre(lista(x.filas), 1, 14, `${c}.filas`, 'Filas').map((f, i) => {
        if (lista(f).length !== columnas.length) throw new Fallo(`La fila ${i + 1} no tiene ${columnas.length} celdas.`, `${c}.filas.${i}`);
        return f.map((t, j) => texto(t, `${c}.filas.${i}.${j}`, 'la celda', MAX.medio));
      });
      return { columnas, filas };
    },
    flujo(x, c) {
      return { preguntas: entre(lista(x.preguntas), 1, 6, `${c}.preguntas`, 'Preguntas del flujo').map((p, i) => ({
        pregunta: texto(obj(p).pregunta, `${c}.preguntas.${i}.pregunta`, 'la pregunta', MAX.medio),
        respuestas: entre(lista(obj(p).respuestas), 2, 4, `${c}.preguntas.${i}.respuestas`, 'Respuestas').map((r, j) => ({
          cuando: texto(obj(r).cuando, `${c}.preguntas.${i}.respuestas.${j}.cuando`, 'la condición', MAX.corto),
          hacer: texto(obj(r).hacer, `${c}.preguntas.${i}.respuestas.${j}.hacer`, 'la acción', MAX.medio),
          tono: tono(obj(r).tono),
          sigue: obj(r).sigue === true,
        })),
      })) };
    },
    linea_de_tiempo(x, c) {
      return { hitos: entre(lista(x.hitos), 2, 10, `${c}.hitos`, 'Hitos').map((m, i) => ({
        cuando: texto(obj(m).cuando, `${c}.hitos.${i}.cuando`, 'el momento', MAX.corto),
        titulo: texto(obj(m).titulo, `${c}.hitos.${i}.titulo`, 'el hito', MAX.corto),
        texto: texto(obj(m).texto, `${c}.hitos.${i}.texto`, 'el detalle', MAX.medio, true),
        tono: tono(obj(m).tono),
      })) };
    },
    grafico(x, c) {
      const barras = entre(lista(x.barras), 2, 10, `${c}.barras`, 'Barras').map((b, i) => {
        const y = obj(b);
        const salida = {
          etiqueta: texto(y.etiqueta, `${c}.barras.${i}.etiqueta`, 'la etiqueta', MAX.corto),
          valor: numero(y.valor, `${c}.barras.${i}.valor`),
          rotulo: texto(y.rotulo, `${c}.barras.${i}.rotulo`, 'el valor escrito', 60),
          tono: tono(y.tono),
        };
        if (y.min !== undefined || y.max !== undefined) {
          salida.min = numero(y.min, `${c}.barras.${i}.min`);
          salida.max = numero(y.max, `${c}.barras.${i}.max`);
          if (!(salida.min <= salida.valor && salida.valor <= salida.max)) throw new Fallo('El valor debe quedar dentro de su intervalo.', `${c}.barras.${i}`);
        }
        return salida;
      });
      const fuente = texto(x.fuente, `${c}.fuente`, 'la fuente del gráfico', MAX.medio);
      return {
        barras, fuente,
        eje: texto(x.eje, `${c}.eje`, 'qué mide el gráfico', MAX.corto),
        ...(x.referencia !== undefined ? { referencia: { valor: numero(obj(x.referencia).valor, `${c}.referencia.valor`), texto: texto(obj(x.referencia).texto, `${c}.referencia.texto`, 'el texto de la línea', MAX.corto) } } : {}),
      };
    },
    esquema(x, c) {
      return {
        origen: texto(x.origen, `${c}.origen`, 'el origen del esquema', MAX.corto, true),
        nodos: entre(lista(x.nodos), 2, 6, `${c}.nodos`, 'Elementos del esquema').map((n, i) => ({
          dibujo: DIBUJOS.includes(obj(n).dibujo) ? n.dibujo : null,
          icono: icono(obj(n).icono),
          titulo: texto(obj(n).titulo, `${c}.nodos.${i}.titulo`, 'el elemento', MAX.corto),
          efecto: texto(obj(n).efecto, `${c}.nodos.${i}.efecto`, 'el efecto', 80, true),
          texto: texto(obj(n).texto, `${c}.nodos.${i}.texto`, 'el detalle', MAX.medio),
          tono: tono(obj(n).tono),
        })),
        resultado: texto(x.resultado, `${c}.resultado`, 'el resultado', MAX.medio, true),
      };
    },
    clave(x, c) {
      return {
        variante: CLAVES.includes(x.variante) ? x.variante : 'idea',
        dato: texto(x.dato, `${c}.dato`, 'el dato', 60, true),
        texto: texto(x.texto, `${c}.texto`, 'el texto', largo),
      };
    },
  };

  const salida = {};
  if (d.activacion) {
    salida.activacion = entre(lista(d.activacion), 1, 2, 'activacion', 'Preguntas iniciales').map((a, i) => ({
      pregunta: texto(obj(a).pregunta, `activacion.${i}.pregunta`, 'la pregunta', MAX.medio),
      respuesta: texto(obj(a).respuesta, `activacion.${i}.respuesta`, 'la respuesta', largo),
    }));
  }
  if (d.figuras) {
    salida.figuras = entre(lista(d.figuras), 1, 10, 'figuras', 'Figuras').map((f, i) => {
      const x = obj(f);
      const c = `figuras.${i}`;
      if (!TIPOS_DE_FIGURA.includes(x.tipo)) throw new Fallo(`El tipo de figura debe ser uno de: ${TIPOS_DE_FIGURA.join(', ')}.`, `${c}.tipo`);
      const figura = {
        tipo: x.tipo,
        despuesDe: trasSeccion(x.despuesDe, `${c}.despuesDe`),
        titulo: texto(x.titulo, `${c}.titulo`, 'el título de la figura', MAX.corto),
        alt: texto(x.alt, `${c}.alt`, 'el texto alternativo', MAX.medio, x.tipo === 'clave'),
        nota: texto(x.nota, `${c}.nota`, 'la nota', MAX.medio, true),
        fuente: texto(x.fuente, `${c}.fuente`, 'la fuente', MAX.medio, true),
      };
      return { ...figura, ...FIGURAS[x.tipo](x, c) };
    });
  }
  if (d.pausas) {
    salida.pausas = entre(lista(d.pausas), 1, 6, 'pausas', 'Pausas').map((p, i) => {
      const x = obj(p);
      return {
        despuesDe: trasSeccion(x.despuesDe, `pausas.${i}.despuesDe`),
        pregunta: texto(x.pregunta, `pausas.${i}.pregunta`, 'la pregunta', MAX.medio),
        opciones: opciones(x.opciones, `pausas.${i}.opciones`),
        ...objetivoDe(x, `pausas.${i}.objetivo`, h.objetivos),
      };
    });
  }
  if (d.ejemploResuelto) {
    const e = obj(d.ejemploResuelto);
    salida.ejemploResuelto = {
      titulo: texto(e.titulo, 'ejemploResuelto.titulo', 'el título del ejemplo', MAX.corto),
      enunciado: texto(e.enunciado, 'ejemploResuelto.enunciado', 'el enunciado', MAX.largo),
      pasos: entre(lista(e.pasos), 2, 8, 'ejemploResuelto.pasos', 'Pasos del ejemplo').map((p, i) => ({
        titulo: texto(obj(p).titulo, `ejemploResuelto.pasos.${i}.titulo`, 'el paso', MAX.corto),
        accion: texto(obj(p).accion, `ejemploResuelto.pasos.${i}.accion`, 'qué se hace', largo),
        porque: texto(obj(p).porque, `ejemploResuelto.pasos.${i}.porque`, 'la razón del paso', largo),
      })),
      conclusion: texto(e.conclusion, 'ejemploResuelto.conclusion', 'la conclusión', largo),
    };
  }
  if (d.practica) {
    const p = obj(d.practica);
    salida.practica = {
      titulo: texto(p.titulo, 'practica.titulo', 'el título de la práctica', MAX.corto),
      enunciado: texto(p.enunciado, 'practica.enunciado', 'el enunciado', MAX.largo),
      preguntas: entre(lista(p.preguntas), 1, 5, 'practica.preguntas', 'Preguntas').map((t, i) => texto(t, `practica.preguntas.${i}`, 'la pregunta', MAX.medio)),
      pistas: entre(lista(p.pistas), 1, 4, 'practica.pistas', 'Pistas').map((t, i) => texto(t, `practica.pistas.${i}`, 'la pista', MAX.medio)),
      solucion: entre(lista(p.solucion), 1, 6, 'practica.solucion', 'Solución').map((t, i) => texto(t, `practica.solucion.${i}`, 'la solución', largo)),
      ...objetivoDe(p, 'practica.objetivo', h.objetivos),
    };
  }
  if (d.bienvenida) {
    const { titulo } = d.bienvenida;
    salida.bienvenida = {
      texto: texto(obj(d.bienvenida).texto, 'bienvenida.texto', 'la bienvenida', MAX.largo),
      // Solo la primera clase da la bienvenida al curso; las demás dicen de qué van.
      ...(titulo ? { titulo: texto(titulo, 'bienvenida.titulo', 'el título de la bienvenida', MAX.corto) } : {}),
    };
  }
  if (d.objetivo) salida.objetivo = texto(d.objetivo, 'objetivo', 'el objetivo de la clase', largo);
  if (d.ilustraciones) {
    salida.ilustraciones = entre(lista(d.ilustraciones), 1, 6, 'ilustraciones', 'Imágenes').map((m, i) => {
      const x = obj(m);
      const c = `ilustraciones.${i}`;
      if (!TIPOS_DE_ILUSTRACION.includes(x.tipo)) throw new Fallo('La imagen es «foto», «revista» o «lamina».', `${c}.tipo`);
      if (!RUTA_DE_IMAGEN.test(String(x.src || ''))) throw new Fallo('La imagen debe estar en /img/ y ser webp, jpg, png o svg.', `${c}.src`);
      const credito = obj(x.credito);
      if (x.tipo === 'revista') {
        if (!LICENCIAS[credito.licencia]) throw new Fallo(`La licencia de la imagen debe ser una de estas: ${Object.keys(LICENCIAS).join(', ')}.`, `${c}.credito.licencia`);
        if (!/^https:\/\/(?:doi\.org|pmc\.ncbi\.nlm\.nih\.gov)\/\S+$/.test(String(credito.url || ''))) throw new Fallo('El crédito de la imagen enlaza al artículo (doi.org o PMC).', `${c}.credito.url`);
      }
      return {
        tipo: x.tipo,
        // 0: debajo de la situación inicial.
        despuesDe: x.despuesDe === 0 ? 0 : trasSeccion(x.despuesDe, `${c}.despuesDe`),
        src: x.src,
        ancho: lado(x.ancho, `${c}.ancho`),
        alto: lado(x.alto, `${c}.alto`),
        alt: texto(x.alt, `${c}.alt`, 'el texto alternativo de la imagen', MAX.medio),
        pie: texto(x.pie, `${c}.pie`, 'el pie de la imagen', largo),
        ...(x.tipo === 'revista' ? {
          credito: {
            fuente: texto(credito.fuente, `${c}.credito.fuente`, 'los autores y la revista', MAX.medio),
            url: credito.url,
            licencia: credito.licencia,
            cambios: texto(credito.cambios, `${c}.credito.cambios`, 'qué se cambió de la imagen', MAX.corto, true),
          },
        } : {}),
      };
    });
  }
  if (d.acciones) {
    salida.acciones = entre(lista(d.acciones), 1, 4, 'acciones', 'Llamados').map((a, i) => {
      const x = obj(a);
      const c = `acciones.${i}`;
      if (!RUTA_DE_ACCION.test(String(x.ruta || ''))) throw new Fallo('El llamado debe llevar a una página de práctica o consulta del sitio.', `${c}.ruta`);
      return {
        // Sin sección: al final de la clase.
        despuesDe: x.despuesDe === undefined || x.despuesDe === null ? null : trasSeccion(x.despuesDe, `${c}.despuesDe`),
        titulo: texto(x.titulo, `${c}.titulo`, 'el título del llamado', MAX.corto),
        texto: texto(x.texto, `${c}.texto`, 'el texto del llamado', MAX.medio),
        boton: texto(x.boton, `${c}.boton`, 'el botón del llamado', 40),
        ruta: x.ruta,
      };
    });
  }
  if (d.recursos) {
    // Matrices y formatos editables que acompañan la clase.
    salida.recursos = entre(lista(d.recursos), 1, 3, 'recursos', 'Recursos').map((r, i) => {
      const x = obj(r);
      const c = `recursos.${i}`;
      if (!RUTA_DE_RECURSO.test(String(x.archivo || ''))) throw new Fallo('El recurso debe estar en /descargas/ y ser xlsx, docx o pdf.', `${c}.archivo`);
      return {
        titulo: texto(x.titulo, `${c}.titulo`, 'el título del recurso', MAX.corto),
        texto: texto(x.texto, `${c}.texto`, 'para qué sirve el recurso', MAX.medio),
        archivo: x.archivo,
      };
    });
  }
  if (d.presentaciones) {
    // Las imágenes de una diapositiva son las de la clase: así llevan su crédito.
    const imagenes = new Map((salida.ilustraciones || []).map((m) => [m.src, m]));
    salida.presentaciones = entre(lista(d.presentaciones), 1, 4, 'presentaciones', 'Presentaciones').map((pr, i) => {
      const x = obj(pr);
      const c = `presentaciones.${i}`;
      if (!Object.hasOwn(TIPOS_DE_PRESENTACION, x.tipo)) throw new Fallo(`El tipo de presentación debe ser uno de: ${Object.keys(TIPOS_DE_PRESENTACION).join(', ')}.`, `${c}.tipo`);
      const diapositivas = entre(lista(x.diapositivas), 3, 16, `${c}.diapositivas`, 'Diapositivas').map((di, j) => {
        const y = obj(di);
        const cd = `${c}.diapositivas.${j}`;
        const salidaDi = {
          titulo: texto(y.titulo, `${cd}.titulo`, 'el título de la diapositiva', MAX.corto),
          puntos: entre(lista(y.puntos), 0, y.pasos === true ? 8 : 6, `${cd}.puntos`, 'Puntos de la diapositiva').map((t, k) => texto(t, `${cd}.puntos.${k}`, 'el punto', MAX.medio)),
          tono: TONOS_DE_DIAPOSITIVA.includes(y.tono) ? y.tono : 'normal',
        };
        if (y.dato !== undefined) {
          const z = obj(y.dato);
          salidaDi.dato = { valor: texto(z.valor, `${cd}.dato.valor`, 'el dato', 24), texto: texto(z.texto, `${cd}.dato.texto`, 'qué significa el dato', MAX.corto) };
        }
        if (y.imagen !== undefined) {
          const m = imagenes.get(String(y.imagen));
          if (!m) throw new Fallo('La imagen de la diapositiva debe ser una de las imágenes de la clase (su src).', `${cd}.imagen`);
          salidaDi.imagen = m.src;
        }
        if (y.figura !== undefined) {
          if (!Number.isInteger(y.figura) || !salida.figuras?.[y.figura]) throw new Fallo('La figura de la diapositiva es la posición de una figura de la clase, desde 0.', `${cd}.figura`);
          salidaDi.figura = y.figura;
        }
        if (y.ilustracion !== undefined) {
          // Dibujo propio de Edvanta: no lleva crédito de revista, sí el
          // aviso de que se hizo con IA (lo escribe Lamina.jsx).
          const m = obj(y.ilustracion);
          const ci = `${cd}.ilustracion`;
          if (!RUTA_DE_LAMINA.test(String(m.src || ''))) throw new Fallo('La ilustración de la lámina debe estar en /img/clases/laminas/ y ser .webp.', `${ci}.src`);
          salidaDi.ilustracion = { src: m.src, ancho: lado(m.ancho, `${ci}.ancho`), alto: lado(m.alto, `${ci}.alto`), alt: texto(m.alt, `${ci}.alt`, 'el texto alternativo de la ilustración', MAX.medio) };
          if (y.etiquetas !== undefined) {
            // Señalan un punto del dibujo, en % desde arriba a la izquierda.
            salidaDi.etiquetas = entre(lista(y.etiquetas), 2, 6, `${cd}.etiquetas`, 'Etiquetas de la lámina').map((e, k) => {
              const z = obj(e);
              const ce = `${cd}.etiquetas.${k}`;
              for (const eje of ['x', 'y']) if (typeof z[eje] !== 'number' || z[eje] < 0 || z[eje] > 100) throw new Fallo('La etiqueta señala un punto entre 0 y 100.', `${ce}.${eje}`);
              const t = texto(z.texto, `${ce}.texto`, 'el texto de la etiqueta', MAX.corto, true);
              return { titulo: texto(z.titulo, `${ce}.titulo`, 'el título de la etiqueta', 48), ...(t ? { texto: t } : {}), x: z.x, y: z.y, lado: ['izq', 'der'].includes(z.lado) ? z.lado : (z.x < 50 ? 'izq' : 'der'), ...([0, 1, 2, 3, 4].includes(z.color) ? { color: z.color } : {}) };
            });
          }
        }
        if (y.mapa === true) {
          if (!d.mapa) throw new Fallo('La lámina del mapa usa el mapa de ideas de la clase.', `${cd}.mapa`);
          salidaDi.mapa = true;
        }
        if (y.compara !== undefined) {
          salidaDi.compara = entre(lista(y.compara), 2, 2, `${cd}.compara`, 'Columnas que se comparan').map((co, k) => ({
            titulo: texto(obj(co).titulo, `${cd}.compara.${k}.titulo`, 'el título de la columna', 60),
            puntos: entre(lista(obj(co).puntos), 1, 4, `${cd}.compara.${k}.puntos`, 'Puntos de la columna').map((t, n) => texto(t, `${cd}.compara.${k}.puntos.${n}`, 'el punto', MAX.corto)),
          }));
        }
        // Dos ideas distintas, no una mala y una buena: sin ✗ ni ✓.
        if (y.neutra === true && salidaDi.compara) salidaDi.neutra = true;
        if (y.chat !== undefined) {
          // Conversación con un asistente de IA: qué se le pide y qué contesta.
          // `real: true` solo si la respuesta es un recorte literal de una real.
          const z = obj(y.chat);
          salidaDi.chat = {
            titulo: texto(z.titulo, `${cd}.chat.titulo`, 'el título de la conversación', 60),
            mensajes: entre(lista(z.mensajes), 1, 4, `${cd}.chat.mensajes`, 'Mensajes de la conversación').map((me, k) => {
              const cm = `${cd}.chat.mensajes.${k}`;
              if (!['tu', 'ia'].includes(obj(me).de)) throw new Fallo('Cada mensaje es de «tu» o de «ia».', `${cm}.de`);
              return { de: me.de, texto: texto(me.texto, `${cm}.texto`, 'el mensaje', MAX.medio) };
            }),
            ...(z.pie ? { pie: texto(z.pie, `${cd}.chat.pie`, 'el pie de la conversación', MAX.corto) } : {}),
          };
        }
        // La imagen ocupa todo el ancho y lo que se dice va debajo.
        if (y.ancha === true && salidaDi.imagen) salidaDi.ancha = true;
        // Lo que no se hace lleva ✗, no ✓.
        if (y.marca === 'no') salidaDi.marca = 'no';
        if (!salidaDi.puntos.length && !['dato', 'imagen', 'figura', 'compara', 'ilustracion', 'mapa', 'chat'].some((k) => salidaDi[k] !== undefined)) throw new Fallo('La diapositiva necesita puntos, un dato o una imagen.', cd);
        if (y.pasos === true) salidaDi.pasos = true;
        if (y.icono !== undefined) salidaDi.icono = icono(y.icono);
        const frase = texto(y.frase, `${cd}.frase`, 'la frase que se dice', MAX.corto + 60, true);
        if (frase) salidaDi.frase = frase;
        // Parte de la clase (partes-de-clase.js) con la que entra la
        // diapositiva; experiencia.js revisa que exista y vaya en orden.
        if (y.voz !== undefined) salidaDi.voz = texto(y.voz, `${cd}.voz`, 'la parte del audio', 20);
        const nota = texto(y.nota, `${cd}.nota`, 'la nota de la diapositiva', largo, true);
        if (nota) salidaDi.nota = nota;
        if (y.fuentes !== undefined) {
          const nums = [...new Set(lista(y.fuentes))];
          if (!nums.length || nums.some((n) => !Number.isInteger(n) || n < 1 || n > h.referencias)) throw new Fallo(`Las fuentes de la diapositiva son números de referencia entre 1 y ${h.referencias}.`, `${cd}.fuentes`);
          salidaDi.fuentes = nums.sort((a, b) => a - b);
        }
        return salidaDi;
      });
      const descripcion = texto(x.descripcion, `${c}.descripcion`, 'la descripción de la presentación', MAX.medio, true);
      return {
        tipo: x.tipo,
        // 0: tras la situación inicial; sin sección: antes del resumen.
        despuesDe: x.despuesDe === undefined || x.despuesDe === null ? null : (x.despuesDe === 0 ? 0 : trasSeccion(x.despuesDe, `${c}.despuesDe`)),
        titulo: texto(x.titulo, `${c}.titulo`, 'el título de la presentación', MAX.corto),
        ...(descripcion ? { descripcion } : {}),
        ...(ESTILOS_DE_PRESENTACION.includes(x.estilo) ? { estilo: x.estilo } : {}),
        diapositivas,
      };
    });
    const titulos = salida.presentaciones.map((pr) => pr.titulo);
    if (new Set(titulos).size !== titulos.length) throw new Fallo('Dos presentaciones de la clase tienen el mismo título.', 'presentaciones');
  }
  if (d.dialogos) {
    // Diálogos de visita: quién habla, qué dice, en qué paso de la visita va
    // y con qué respuesta autorizada; con momentos en que quien estudia elige.
    salida.dialogos = entre(lista(d.dialogos), 1, 4, 'dialogos', 'Diálogos').map((dg, i) => {
      const x = obj(dg);
      const c = `dialogos.${i}`;
      const personajes = entre(lista(x.personajes), 2, 4, `${c}.personajes`, 'Personajes del diálogo').map((pe, j) => {
        const y = obj(pe);
        const cp = `${c}.personajes.${j}`;
        if (!/^[a-z]{1,12}$/.test(String(y.id || ''))) throw new Fallo('Cada personaje necesita un id corto en minúsculas.', `${cp}.id`);
        return {
          id: y.id,
          nombre: texto(y.nombre, `${cp}.nombre`, 'el nombre del personaje', 60),
          rol: texto(y.rol, `${cp}.rol`, 'el rol del personaje', 60),
          lado: y.lado === 'visitador' ? 'visitador' : 'cliente',
        };
      });
      const ids = new Set(personajes.map((pe) => pe.id));
      if (ids.size !== personajes.length) throw new Fallo('Dos personajes tienen el mismo id.', `${c}.personajes`);
      if (!personajes.some((pe) => pe.lado === 'visitador')) throw new Fallo('El diálogo necesita un personaje del lado del visitador.', `${c}.personajes`);
      const turnos = entre(lista(x.turnos), 3, 60, `${c}.turnos`, 'Turnos del diálogo').map((tu, j) => {
        const y = obj(tu);
        const ct = `${c}.turnos.${j}`;
        if (y.decision !== undefined) {
          const z = obj(y.decision);
          const opciones = entre(lista(z.opciones), 2, 4, `${ct}.decision.opciones`, 'Opciones').map((o, k) => {
            const w = obj(o);
            return {
              texto: texto(w.texto, `${ct}.decision.opciones.${k}.texto`, 'la opción', MAX.medio),
              correcta: w.correcta === true,
              retro: texto(w.retro, `${ct}.decision.opciones.${k}.retro`, 'por qué', MAX.medio),
            };
          });
          if (opciones.filter((o) => o.correcta).length !== 1) throw new Fallo('Cada decisión del diálogo necesita exactamente una opción correcta.', `${ct}.decision.opciones`);
          return { decision: { pregunta: texto(z.pregunta, `${ct}.decision.pregunta`, 'la pregunta', MAX.medio), opciones } };
        }
        if (!ids.has(y.quien)) throw new Fallo('El turno debe decir quién habla con el id de un personaje.', `${ct}.quien`);
        const turno = { quien: y.quien, texto: texto(y.texto, `${ct}.texto`, 'lo que dice', largo) };
        const paso = texto(y.paso, `${ct}.paso`, 'el paso de la visita', 60, true);
        if (paso) turno.paso = paso;
        if (y.claves !== undefined) {
          turno.claves = entre(lista(y.claves), 1, 6, `${ct}.claves`, 'Códigos de respuesta').map((k, n) => {
            const v = String(k || '').trim();
            if (!/^[A-Z]{1,4}-\d{1,3}$/.test(v)) throw new Fallo('Cada código de respuesta autorizada se escribe así: UP-01, SG-03, M-13.', `${ct}.claves.${n}`);
            return v;
          });
        }
        const muestra = texto(y.muestra, `${ct}.muestra`, 'la pieza que se muestra', MAX.corto, true);
        if (muestra) turno.muestra = muestra;
        const nota = texto(y.nota, `${ct}.nota`, 'la nota para el visitador', MAX.medio, true);
        if (nota) turno.nota = nota;
        return turno;
      });
      if (!turnos.some((tu) => tu.quien)) throw new Fallo('El diálogo necesita turnos con lo que dice cada personaje.', `${c}.turnos`);
      const escena = texto(x.escena, `${c}.escena`, 'la escena', MAX.medio, true);
      const codigo = texto(x.codigo, `${c}.codigo`, 'el código del diálogo', 60, true);
      const cierre = texto(x.cierre, `${c}.cierre`, 'lo que deja el diálogo', MAX.medio, true);
      return {
        despuesDe: x.despuesDe === undefined || x.despuesDe === null ? null : (x.despuesDe === 0 ? 0 : trasSeccion(x.despuesDe, `${c}.despuesDe`)),
        titulo: texto(x.titulo, `${c}.titulo`, 'el título del diálogo', MAX.corto),
        ...(codigo ? { codigo } : {}),
        ...(escena ? { escena } : {}),
        personajes,
        turnos,
        ...(cierre ? { cierre } : {}),
      };
    });
    const titulos = salida.dialogos.map((dg) => dg.titulo);
    if (new Set(titulos).size !== titulos.length) throw new Fallo('Dos diálogos de la clase tienen el mismo título.', 'dialogos');
  }
  if (d.audio) {
    const x = obj(d.audio);
    if (!RUTA_DE_AUDIO.test(String(x.url || ''))) throw new Fallo('El audio debe ser un archivo mp3.', 'audio.url');
    salida.audio = {
      url: x.url,
      segundos: numero(x.segundos, 'audio.segundos'),
      voz: texto(x.voz, 'audio.voz', 'la voz', 60),
      // [segundo en que empieza, parte de la clase que suena]
      marcas: entre(lista(x.marcas), 1, 200, 'audio.marcas', 'Marcas del audio').map((m, i) => [numero(lista(m)[0], `audio.marcas.${i}`), texto(lista(m)[1], `audio.marcas.${i}`, 'la parte que suena', 40)]),
    };
    // Un podcast no dice lo mismo que la lectura: trae la transcripción de cada parte.
    if (x.textos !== undefined) {
      const partes = new Set(salida.audio.marcas.map((m) => m[1]));
      salida.audio.textos = Object.fromEntries(Object.entries(obj(x.textos)).map(([id, dicho]) => {
        if (!partes.has(id)) throw new Fallo('La transcripción nombra una parte que no suena.', 'audio.textos');
        return [id, entre(lista(dicho), 1, 40, `audio.textos.${id}`, 'Transcripción').map((x, i) => texto(x, `audio.textos.${id}.${i}`, 'lo que se oye', 2000))];
      }));
    }
  }
  return salida;
}

/** Todo el texto que se lee en las piezas nuevas. */
export function textosDePiezas(d) {
  return [
    d.bienvenida?.texto, d.objetivo,
    ...(d.activacion || []).flatMap((a) => [a.pregunta, a.respuesta]),
    ...(d.figuras || []).flatMap((f) => [
      f.titulo, ...(f.columnas || []), ...(f.filas || []).flat(),
      ...(f.preguntas || []).flatMap((p) => [p.pregunta, ...p.respuestas.flatMap((r) => [r.cuando, r.hacer])]),
      ...(f.hitos || []).flatMap((m) => [m.cuando, m.titulo, m.texto]),
      ...(f.barras || []).flatMap((b) => [b.etiqueta, b.rotulo]),
      ...(f.nodos || []).flatMap((n) => [n.titulo, n.efecto, n.texto]),
      f.resultado, f.dato, f.texto, f.nota,
    ]),
    ...(d.pausas || []).flatMap((p) => [p.pregunta, ...p.opciones.flatMap((o) => [o.texto, o.retro])]),
    ...(d.ejemploResuelto ? [d.ejemploResuelto.titulo, d.ejemploResuelto.enunciado, ...d.ejemploResuelto.pasos.flatMap((p) => [p.titulo, p.accion, p.porque]), d.ejemploResuelto.conclusion] : []),
    ...(d.practica ? [d.practica.titulo, d.practica.enunciado, ...d.practica.preguntas, ...d.practica.pistas, ...d.practica.solucion] : []),
    ...(d.recursos || []).flatMap((r) => [r.titulo, r.texto]),
    ...(d.ilustraciones || []).map((m) => m.pie),
    ...(d.dialogos || []).flatMap((dg) => [dg.titulo, dg.escena, dg.cierre, ...dg.turnos.flatMap((tu) => (tu.decision
      ? [tu.decision.pregunta, ...tu.decision.opciones.flatMap((o) => [o.texto, o.retro])]
      : [tu.texto, tu.nota]))]),
  ].filter(Boolean);
}

// ── HTML del servidor ────────────────────────────────────────

const ol = (items) => `<ol>${items.map((i) => `<li>${i}</li>`).join('')}</ol>`;

function cuerpoDeFigura(f, enLinea) {
  switch (f.tipo) {
    case 'tabla':
      return `<table><thead><tr>${f.columnas.map((c) => `<th scope="col">${enLinea(c)}</th>`).join('')}</tr></thead><tbody>${f.filas.map((fila) => `<tr>${fila.map((t, i) => (i ? `<td>${enLinea(t)}</td>` : `<th scope="row">${enLinea(t)}</th>`)).join('')}</tr>`).join('')}</tbody></table>`;
    case 'flujo':
      return ol(f.preguntas.map((p) => `<strong>${enLinea(p.pregunta)}</strong><ul>${p.respuestas.map((r) => `<li><strong>${enLinea(r.cuando)}:</strong> ${enLinea(r.hacer)}</li>`).join('')}</ul>`));
    case 'linea_de_tiempo':
      return ol(f.hitos.map((m) => `<strong>${enLinea(m.cuando)} · ${enLinea(m.titulo)}</strong>${m.texto ? ` ${enLinea(m.texto)}` : ''}`));
    case 'grafico':
      return `<p>${enLinea(f.eje)}</p><ul>${f.barras.map((b) => `<li>${enLinea(b.etiqueta)}: ${enLinea(b.rotulo)}</li>`).join('')}</ul>`;
    case 'esquema':
      return `<ul>${f.nodos.map((n) => `<li><strong>${enLinea(n.titulo)}</strong>${n.efecto ? ` (${enLinea(n.efecto)})` : ''}: ${enLinea(n.texto)}</li>`).join('')}</ul>${f.resultado ? `<p><strong>${enLinea(f.resultado)}</strong></p>` : ''}`;
    default:
      return `<p>${f.dato ? `<strong>${enLinea(f.dato)}</strong> ` : ''}${enLinea(f.texto)}</p>`;
  }
}

export function htmlDeFiguras(d, seccion, enLinea) {
  return (d.figuras || []).filter((f) => f.despuesDe === seccion).map((f) => {
    const pie = [f.nota, f.fuente && `Fuente: ${f.fuente}`].filter(Boolean).map((t) => `<p>${enLinea(t)}</p>`).join('');
    return `<figure><figcaption><strong>${enLinea(f.titulo)}</strong></figcaption>${cuerpoDeFigura(f, enLinea)}${pie}</figure>`;
  }).join('');
}

/** «Imagen: autores, revista. Licencia. Qué se cambió.», con sus dos enlaces. */
function creditoEnHtml(c, attr, enLinea) {
  if (!c) return '';
  return ` <small>Imagen: <a href="${attr(c.url)}" rel="noopener" target="_blank">${enLinea(c.fuente)}</a>. Licencia <a href="${LICENCIAS[c.licencia]}" rel="license noopener" target="_blank">${enLinea(c.licencia)}</a>.${c.cambios ? ` ${enLinea(c.cambios)}` : ''}</small>`;
}

/** Imágenes de la clase; la primera carga de una vez y las demás al acercarse. */
export function htmlDeIlustraciones(d, seccion, enLinea) {
  const attr = (t) => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
  return (d.ilustraciones || []).filter((m) => m.despuesDe === seccion).map((m) => `<figure><img src="${attr(m.src)}" alt="${attr(m.alt)}" width="${m.ancho}" height="${m.alto}"${seccion ? ' loading="lazy"' : ''}><figcaption>${enLinea(m.pie)}${creditoEnHtml(m.credito, attr, enLinea)}</figcaption></figure>`).join('');
}

/**
 * Fuentes de una diapositiva: «Fuentes: ref. 2, ref. 5», enlazadas a la
 * lista. Sin corchetes: el HTML de la clase convierte cada [n] en una cita.
 */
const fuentesEnHtml = (nums) => (nums?.length ? `<p><small>Fuente${nums.length > 1 ? 's' : ''}: ${nums.map((n) => `<a href="#ref-${n}">ref. ${n}</a>`).join(', ')}</small></p>` : '');

/**
 * Presentaciones de la clase, una diapositiva por elemento de lista: sin
 * JavaScript se leen como un esquema. `seccion` null son las del final.
 */
export function htmlDePresentaciones(d, seccion, enLinea) {
  const attr = (t) => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
  const imagenes = new Map((d.ilustraciones || []).map((m) => [m.src, m]));
  return (d.presentaciones || []).filter((p) => p.despuesDe === seccion).map((p) => {
    const diapositivas = p.diapositivas.map((s) => {
      const m = s.ilustracion || (s.imagen && imagenes.get(s.imagen));
      return `<li><h3>${enLinea(s.titulo)}</h3>${s.dato ? `<p><strong>${enLinea(s.dato.valor)}</strong> ${enLinea(s.dato.texto)}</p>` : ''}${s.puntos.length ? `<${s.pasos ? 'ol' : 'ul'}>${s.puntos.map((t) => `<li>${enLinea(t)}</li>`).join('')}</${s.pasos ? 'ol' : 'ul'}>` : ''}${(s.compara || []).map((c) => `<p><strong>${enLinea(c.titulo)}</strong></p><ul>${c.puntos.map((t) => `<li>${enLinea(t)}</li>`).join('')}</ul>`).join('')}${s.chat ? `<p><strong>${enLinea(s.chat.titulo)}</strong></p>${s.chat.mensajes.map((me) => `<blockquote><strong>${me.de === 'tu' ? 'Tú' : 'La IA'}:</strong> ${enLinea(me.texto)}</blockquote>`).join('')}${s.chat.pie ? `<p><small>${enLinea(s.chat.pie)}</small></p>` : ''}` : ''}${s.frase ? `<blockquote>${enLinea(s.frase)}</blockquote>` : ''}${(s.etiquetas || []).length ? `<ul>${s.etiquetas.map((e) => `<li><strong>${enLinea(e.titulo)}</strong>${e.texto ? `: ${enLinea(e.texto)}` : ''}</li>`).join('')}</ul>` : ''}${s.mapa ? `<ul>${d.mapa.ramas.map((r) => `<li><strong>${enLinea(r.titulo)}</strong>: ${r.nodos.map(enLinea).join('; ')}</li>`).join('')}</ul>` : ''}${s.figura !== undefined ? `<p>${enLinea(sinCitas(d.figuras[s.figura].alt || d.figuras[s.figura].titulo))}</p>` : ''}${m ? `<img src="${attr(m.src)}" alt="${attr(m.alt)}" width="${m.ancho}" height="${m.alto}" loading="lazy">` : ''}${s.nota ? `<p><em>${enLinea(s.nota)}</em></p>` : ''}${fuentesEnHtml(s.fuentes)}</li>`;
    }).join('');
    return `<section class="presentacion"><h2>${TIPOS_DE_PRESENTACION[p.tipo]}: ${enLinea(p.titulo)}</h2>${p.descripcion ? `<p>${enLinea(p.descripcion)}</p>` : ''}<ol>${diapositivas}</ol></section>`;
  }).join('');
}

/** Diálogos de visita: quién dice qué, con el paso y la respuesta autorizada. */
export function htmlDeDialogos(d, seccion, enLinea) {
  return (d.dialogos || []).filter((dg) => dg.despuesDe === seccion).map((dg) => {
    const quien = new Map(dg.personajes.map((pe) => [pe.id, pe]));
    const turnos = dg.turnos.map((tu) => {
      if (tu.decision) {
        const correcta = tu.decision.opciones.find((o) => o.correcta);
        return `<li><details><summary><strong>¿Qué dirías tú? ${enLinea(tu.decision.pregunta)}</strong></summary><p>${enLinea(correcta.texto)} ${enLinea(correcta.retro)}</p></details></li>`;
      }
      const pe = quien.get(tu.quien);
      const extra = [tu.paso && `<small>${enLinea(tu.paso)}</small>`, tu.claves && `<small>${tu.claves.join(', ')}</small>`].filter(Boolean).join(' ');
      return `<li>${extra ? `${extra} ` : ''}<strong>${enLinea(pe.nombre)}, ${enLinea(pe.rol)}:</strong> ${enLinea(tu.texto)}${tu.muestra ? ` <em>Muestra: ${enLinea(tu.muestra)}.</em>` : ''}${tu.nota ? ` <em>${enLinea(tu.nota)}</em>` : ''}</li>`;
    }).join('');
    return `<section class="dialogo"><h2>Diálogo de visita: ${enLinea(dg.titulo)}</h2>${dg.codigo ? `<p><small>${enLinea(dg.codigo)}</small></p>` : ''}${dg.escena ? `<p><em>${enLinea(dg.escena)}</em></p>` : ''}<ol>${turnos}</ol>${dg.cierre ? `<p><strong>${enLinea(dg.cierre)}</strong></p>` : ''}</section>`;
  }).join('');
}

export const formatoDeRecurso = (archivo) => FORMATOS_DE_RECURSO[archivo.split('.').pop()];

/** Matrices y formatos para descargar, después del procedimiento. */
export function htmlDeRecursos(d, enLinea) {
  if (!d.recursos?.length) return '';
  return `<section id="recursos"><h2>Formatos para tu trabajo</h2><ul>${d.recursos.map((r) => `<li><strong>${enLinea(r.titulo)}</strong> ${enLinea(r.texto)} <a href="${r.archivo}" download>Descargar en ${formatoDeRecurso(r.archivo)}</a></li>`).join('')}</ul></section>`;
}

/** Llamados a practicar o consultar; `seccion` null son los del final. */
export function htmlDeAcciones(d, seccion, enLinea) {
  return (d.acciones || []).filter((a) => a.despuesDe === seccion).map((a) => `<aside><p><strong>${enLinea(a.titulo)}</strong> ${enLinea(a.texto)} <a href="${a.ruta}">${enLinea(a.boton)}</a></p></aside>`).join('');
}

export function htmlDePausas(d, seccion, enLinea) {
  return (d.pausas || []).filter((p) => p.despuesDe === seccion).map((p) => {
    const correcta = p.opciones.find((o) => o.correcta);
    return `<aside><p><strong>Pausa: ${enLinea(p.pregunta)}</strong></p><ul>${opcionesEnOrden(p).map((o) => `<li>${enLinea(o.texto)}</li>`).join('')}</ul><details><summary>Ver la respuesta</summary><p>${enLinea(correcta.texto)} ${enLinea(correcta.retro)}</p></details></aside>`;
  }).join('');
}

export function htmlDeActivacion(d, enLinea) {
  if (!d.activacion) return '';
  return `<section id="antes"><h2>Antes de empezar</h2>${d.activacion.map((a) => `<details><summary>${enLinea(a.pregunta)}</summary><p>${enLinea(a.respuesta)}</p></details>`).join('')}</section>`;
}

export function htmlDeEjemplo(d, enLinea) {
  const e = d.ejemploResuelto;
  if (!e) return '';
  return `<section id="ejemplo"><h2>Ejemplo resuelto: ${enLinea(e.titulo)}</h2><p>${enLinea(e.enunciado)}</p>${ol(e.pasos.map((p) => `<h3>${enLinea(p.titulo)}</h3><p>${enLinea(p.accion)}</p><p><em>Por qué:</em> ${enLinea(p.porque)}</p>`))}<p><strong>${enLinea(e.conclusion)}</strong></p></section>`;
}

export function htmlDePractica(d, enLinea) {
  const p = d.practica;
  if (!p) return '';
  return `<section id="practica"><h2>Ahora tú: ${enLinea(p.titulo)}</h2><p>${enLinea(p.enunciado)}</p>${ol(p.preguntas.map(enLinea))}<details><summary>Ver pistas</summary>${ol(p.pistas.map(enLinea))}</details><details><summary>Ver la solución</summary>${p.solucion.map((t) => `<p>${enLinea(t)}</p>`).join('')}</details></section>`;
}
