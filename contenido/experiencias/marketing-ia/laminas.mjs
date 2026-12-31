/**
 * Láminas de Marketing Farmacéutico con Inteligencia Artificial: cada clase en
 * 10 hojas que se pasan como diapositivas, siguen el audio y arman el video
 * (docs/PLANTILLA-CLASE.md, «Láminas ilustradas»).
 *
 * Solo usan datos que ya están en la lectura. Los dibujos son de Edvanta,
 * hechos con IA y sin texto: las etiquetas van aquí, en % desde la esquina
 * superior izquierda.
 */
const MEDIDAS = {
  'post-en-diez-segundos': [1200, 907],
  'semaforo-de-tareas-ia': [1200, 469],
  'esa-carpeta-no': [1200, 972],
  'lo-que-entra-al-proyecto': [1200, 660],
  'diecisiete-intentos': [1200, 965],
  'cuatro-piezas-del-encargo': [1200, 362],
  'cuarenta-comentarios': [1200, 813],
  'ocho-cajones': [1200, 642],
  'aviso-a-farmacovigilancia': [1200, 572],
  'con-que-la-combinaron': [1200, 879],
  'codigo-que-abre-otro-libro': [1200, 851],
  'dos-contra-una': [1200, 945],
  'cartel-que-nadie-entiende': [1196, 1000],
  'una-idea-cuatro-piezas': [1200, 639],
  'calendario-y-nariz': [1200, 730],
  'historia-que-casi-sale': [1200, 799],
  'tres-miradas': [1200, 662],
  'rayitas-del-mostrador': [1200, 821],
  'doce-droguerias': [1200, 592],
  'tres-puntos-de-parada': [1200, 339],
  'notas-en-tres-colores': [1169, 1000],
  'crear-el-proyecto': [1200, 877],
  'escalera-del-proyecto': [1200, 793],
  'dos-vecinos-conversan': [1186, 1000],
  'encargo-terminado': [1200, 879],
  'borrar-los-nombres': [1200, 878],
  'clasificar-a-mano': [1200, 892],
  'embudo-de-comentarios': [589, 1000],
  'unir-los-numeros': [1200, 903],
  'leer-en-voz-alta': [922, 1000],
  'medico-de-carton': [1052, 1000],
  'taller-de-piezas': [1200, 869],
  'responden-igual': [1009, 1000],
  'lo-que-no-vio': [1200, 763],
  'dos-firmas': [1200, 962],
  'pagina-de-reglas': [1200, 894],
  'reunion-de-resultados': [1200, 812],
};
const dibujo = (nombre, alt) => ({ src: `/img/clases/laminas/${nombre}.webp`, ancho: MEDIDAS[nombre][0], alto: MEDIDAS[nombre][1], alt });
const foto = (nombre) => `/img/clases/${nombre}.webp`;
const e = (x, y, titulo, texto, lado, color) => ({ x, y, titulo, ...(texto ? { texto } : {}), ...(lado ? { lado } : {}), ...(color === undefined ? {} : { color }) });
/** Ventana de conversación. Lo que dice la IA es un recorte literal de una respuesta real guardada en `claude/`. */
const REAL = 'Recorte de una respuesta real de Claude, 31 de diciembre de 2026.';
const chat = (titulo, mensajes, pie) => ({ titulo, mensajes: mensajes.map(([de, texto]) => ({ de, texto })), ...(pie ? { pie } : {}) });
const clase = (titulo, diapositivas) => [{
  tipo: 'clase', estilo: 'lamina', titulo, despuesDe: 0,
  descripcion: 'Pásalas a tu ritmo o escúchalas con la voz de la clase. También sirven impresas.',
  diapositivas,
}];

export const LAMINAS = [
  clase('Qué puede hacer la IA y qué no, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Un post **en diez segundos**',
      ilustracion: dibujo('post-en-diez-segundos', 'Una joven mira asombrada su portátil, donde aparece un post para redes. Su jefa señala un calendario en la pared. En la mesa hay una caja de medicamento.'),
      etiquetas: [e(28, 32, 'Yuliana', 'Asistente de producto.', 'izq', 0), e(33, 77, 'El producto', 'Loratadina de 10 mg, de venta libre.', 'izq', 4), e(83, 20, 'Diez días', 'La agencia pide tres semanas.', 'der', 1), e(75, 63, 'El post', 'Tiene tres problemas. ¿Los verías?', 'der', 2)],
      nota: 'El encargo fue una línea: «Escríbeme un post de Instagram para vender nuestra loratadina».',
    },
    { voz: 'f0', titulo: 'Los tres problemas, **frase por frase**', tono: 'alerta', fuentes: [3], figura: 0 },
    {
      voz: 'i1', titulo: 'Suena segura **aunque se equivoque**', tono: 'alerta', fuentes: [5, 6],
      imagen: foto('referencias-inventadas-por-modelos-de-lenguaje'),
      puntos: ['Más oscuro: más referencias que no existen', 'En 2026, el 28,3 % de 300 referencias era inventado', 'Se les había pedido, de forma expresa, no inventar'],
      nota: 'Un modelo arma la frase más probable. Probable y cierto no son lo mismo.',
    },
    {
      voz: 's3.1', titulo: 'El semáforo **de las tareas**',
      ilustracion: dibujo('semaforo-de-tareas-ia', 'Tres bandejas de oficina con una luz encima: la verde con notas ordenadas, la amarilla con un documento bajo la lupa y la roja con una firma y un sello.'),
      etiquetas: [e(10, 62, 'Verde', 'Lo compruebas de una mirada: ordenar, proponer, practicar.', 'izq', 0), e(53, 60, 'Amarillo', 'Puede traer un error escondido: resumir, clasificar, escribir.', 'izq', 1), e(90, 62, 'Rojo', 'No se entrega: aprobar, usar datos de pacientes, aconsejar.', 'der', 2)],
      nota: 'Si dudas entre dos colores, escoge el más fuerte.',
    },
    { voz: 'f1', titulo: '¿De qué color **es esta tarea**?', figura: 1 },
    { voz: 'f2', titulo: 'Tu caja **de herramientas**', fuentes: [8], figura: 2 },
    {
      voz: 's5.0', titulo: 'Quien publica, **responde**', tono: 'alerta', fuentes: [3], neutra: true,
      compara: [
        { titulo: 'Lo que hace la IA', puntos: ['Propone', 'Escribe rápido', 'No sabe si es cierto', 'No firma'] },
        { titulo: 'Lo que hace una persona', puntos: ['Busca la fuente', 'Compara', 'Decide', 'Responde por el resultado'] },
      ],
      nota: 'No existe una casilla que diga «lo hizo la inteligencia artificial».',
    },
    {
      voz: 's6.0', titulo: 'Pinta tu semana, **en seis pasos**', tono: 'bien', pasos: true,
      ilustracion: dibujo('notas-en-tres-colores', 'Yuliana pinta notas en un tablero: muchas verdes, algunas amarillas y pocas rojas.'),
      puntos: ['Escribe todas tus tareas', 'Haz las tres preguntas', 'Ponle color a cada una', 'Anota la fuente', 'Pon un nombre', 'Empieza por una verde'],
      nota: 'La hoja en Excel pinta las tareas sola cuando contestas las tres preguntas.',
    },
    {
      voz: 's6.1', titulo: 'Tres encargos **para probar hoy**', tono: 'bien',
      chat: chat('Cópialos y cámbiales lo tuyo', [['tu', 'Pásalo a una tabla. **Si un dato no está, deja la casilla vacía.**'], ['tu', 'Antes de proponerme algo, **hazme las ocho preguntas** que haría una buena gerente de producto.'], ['tu', 'Dime **tres razones** por las que esta idea puede salir mal.']]),
      nota: 'Mide el tiempo contando la revisión. Si tardas lo mismo, hazlo como antes.',
    },
    { voz: 'resumen', titulo: 'La IA propone. **Una persona firma**', mapa: true, nota: 'Tu reto: pinta diez tareas de tu semana y empieza por una verde.' },
  ]),
  clase('Tu primer proyecto en Claude, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Esa carpeta, **no**',
      ilustracion: dibujo('esa-carpeta-no', 'Yuliana está frente al portátil con una carpeta azul delgada y una carpeta roja gruesa con cédulas. Saúl, de pie, pone la mano sobre la roja.'),
      etiquetas: [e(33, 30, 'Yuliana', '«Subo todo, y que él escoja».', 'izq', 0), e(23, 79, 'La ficha aprobada', 'Una sola página.', 'izq', 4), e(66, 20, 'Saúl', 'Asuntos regulatorios.', 'der', 3), e(82, 67, 'Médicos y precios', 'Cédulas, celulares y planes.', 'der', 2)],
      nota: '«Con la primera te alcanza».',
    },
    {
      voz: 's1.2', titulo: '¿**Necesito** este dato?', tono: 'alerta', fuentes: [3, 4],
      ilustracion: dibujo('lo-que-entra-al-proyecto', 'Tres hojas aprobadas caen dentro de una caja azul. Afuera quedan unas cédulas, una carpeta de paciente y una etiqueta de precio con candado.'),
      etiquetas: [e(28, 18, 'Entra', 'Ficha, leyendas y textos aprobados.', 'izq', 0), e(24, 82, 'Tu proyecto', 'Un producto, un proyecto.', 'izq', 4), e(60, 84, 'Datos de personas', 'Si no hacen falta, se borran.', 'der', 2), e(92, 78, 'Lo reservado', 'Lo decide tu empresa, por escrito.', 'der', 1)],
      nota: 'Que un dato esté en internet no lo vuelve público.',
    },
    {
      voz: 's2.1', titulo: 'Crear el proyecto, **clic por clic**', fuentes: [2, 6], pasos: true,
      ilustracion: dibujo('crear-el-proyecto', 'Un portátil con una ventana en blanco. Una mano hace clic en un botón con el signo más y sale una carpeta.'),
      puntos: ['Entra a claude.ai y busca Projects', 'Pulsa New Project', 'Ponle producto, tarea y mes', 'Escribe quién lo creó y quién revisa'],
      nota: 'La versión gratuita permite hasta cinco proyectos. Tu pantalla puede verse distinta.',
    },
    {
      voz: 's3.1', titulo: 'La regla **más importante**', tono: 'bien', fuentes: [7],
      chat: chat('Proyecto: Loratadina 10 mg', [['tu', 'Sobre el producto usa **solo lo que dicen los archivos** del proyecto. Si algo no está, escribe **«No está en los archivos»** y di qué documento haría falta.'], ['ia', '**Leyendas obligatorias de publicidad:** No está en los archivos. Hace falta el documento de asuntos regulatorios con el texto exacto vigente.']], REAL),
      nota: 'Le da permiso de no saber. Es lo primero que recomienda la guía de Claude.',
    },
    { voz: 'f1', titulo: 'Siete reglas, **cuatro ideas**', figura: 1 },
    {
      voz: 'i1', titulo: 'Con archivo **también se equivoca**', tono: 'alerta', fuentes: [9],
      imagen: foto('errores-al-extraer-datos-de-articulos'),
      puntos: ['Azul: sin error. Verde: error importante', 'El mejor de los tres copió bien el 92 % de los datos sencillos', 'Con los resultados bajó al 81 %'],
      nota: 'Eran versiones anteriores. La costumbre sigue: lo que tiene números se compara a mano.',
    },
    { voz: 'f2', titulo: 'El mismo encargo, **tres veces**', tono: 'bien', fuentes: [10], figura: 2 },
    {
      voz: 's6.0', titulo: 'Tu proyecto, **en seis pasos**', tono: 'bien', pasos: true,
      ilustracion: dibujo('escalera-del-proyecto', 'Seis escalones de colores con unos papeles, una caja, una lista, una flecha de subir, una lupa y un candado.'),
      puntos: ['Separa los documentos', 'Crea el proyecto', 'Escribe las reglas', 'Sube los archivos', 'Ponlo a prueba', 'Mira la privacidad'],
      nota: 'Cuarenta minutos la primera vez. Hazlo con el video de pantalla al lado.',
    },
    { voz: 'f4', titulo: 'Tres preguntas **de prueba**', figura: 4 },
    { voz: 'resumen', titulo: 'Un proyecto **que sabe callar**', mapa: true, nota: 'Tu reto: crea tu proyecto con un solo archivo, la ficha, y hazle las tres preguntas.' },
  ]),
  clase('El prompt que sirve, en láminas', [
    {
      voz: 'bienvenida', titulo: 'Diecisiete intentos **y ningún texto**',
      ilustracion: dibujo('diecisiete-intentos', 'Un practicante cansado frente al portátil, rodeado de papeles arrugados. Yuliana acerca una silla y le sonríe.'),
      etiquetas: [e(33, 30, 'Jhon', '«Hazlo más creativo». «No tanto».', 'izq', 1), e(12, 82, 'Diecisiete', 'El último quedó peor que el primero.', 'izq', 2), e(52, 11, 'Dos horas', 'Y sigue adivinando.', 'der', 4), e(82, 17, 'Yuliana', '«Si te lo pidiera a ti, ¿qué me preguntarías?».', 'der', 0)],
      nota: 'Su primer mensaje decía: «Hazme algo para lo de la alergia».',
    },
    {
      voz: 's1.2', titulo: 'Las **cuatro partes** de un encargo', fuentes: [2],
      ilustracion: dibujo('cuatro-piezas-del-encargo', 'Cuatro piezas de rompecabezas: una azul con personas, una turquesa con un documento y una lupa, una amarilla con reglas de medir y una roja con un escudo.'),
      etiquetas: [e(14, 45, 'Contexto', '¿Para quién y para qué?', 'izq', 4), e(38, 60, 'Fuente', '¿De dónde sale la información?', 'izq', 0), e(62, 60, 'Formato', '¿Cómo lo quieres? Con números.', 'der', 1), e(86, 45, 'Límites', '¿Qué no puede pasar?', 'der', 2)],
      nota: 'Es lo mismo que hace una buena jefa cuando pide algo.',
    },
    {
      voz: 'i1', titulo: 'Pinta tu prompt **por partes**', fuentes: [4],
      imagen: foto('prompt-anotado-por-colores'), ancha: true,
      puntos: ['Amarillo: quién pregunta', 'Verde: el problema', 'Azul: los datos que lo acompañan', 'Rosado: lo que se quiere recibir'],
      nota: 'Haz lo mismo con uno tuyo. Si falta un color, falta información.',
    },
    { voz: 'f0', titulo: 'De encargo vacío **a encargo completo**', tono: 'bien', figura: 0 },
    {
      voz: 's3.1', titulo: 'Corrige **con números**',
      compara: [
        { titulo: 'Con adjetivos', puntos: ['«Más chispa»', '«Más fresco»', '«Más corto»', 'Intento diecisiete'] },
        { titulo: 'Con cambios que se cuentan', puntos: ['«Máximo 45 palabras»', '«Cambia solo el titular, y nada más»', '«Usa la pista de los días»', '«Dime qué cambiaste»'] },
      ],
      nota: 'Sin «y nada más», el modelo suele arreglar también lo que ya estaba bien.',
    },
    {
      voz: 's3.3', titulo: 'Lo que **casi se pierde**', tono: 'alerta', fuentes: [5],
      chat: chat('Segunda vuelta', [['tu', 'Baja el texto a máximo 45 palabras. **Dime en una línea qué cambiaste.**'], ['ia', 'Puse «alergia en la nariz» en lugar de «rinitis alérgica», mantuve la pista de los días, dejé las leyendas exactas y, para bajar a 45 palabras, quité «y no da picazón», «Nuestra» y **«10 mg»**.']], REAL),
      frase: '¿Se puede publicar sin la concentración? Lo decide asuntos regulatorios.',
      nota: 'Sin esa línea, los 10 mg se habrían ido en silencio.',
    },
    {
      voz: 's4.0', titulo: 'Que se entienda **es un requisito**', fuentes: [6, 7],
      ilustracion: dibujo('dos-vecinos-conversan', 'Dos vecinos conversan junto a una cerca de madera, con dos globos de conversación encima.'),
      puntos: ['«Escribe como le hablarías a tu vecino»', '«Una idea por frase»', '«Marca las palabras que un adolescente no usaría»'],
      nota: 'La norma pide lenguaje claro en la publicidad de venta libre, sin términos técnicos.',
    },
    {
      voz: 's5.1', titulo: 'De vacío a útil, **en seis pasos**', tono: 'bien', pasos: true,
      ilustracion: dibujo('encargo-terminado', 'Jhon sonríe y muestra una hoja con un visto bueno. En la mesa, cuatro piezas de rompecabezas unidas y un reloj de arena.'),
      puntos: ['Contexto', 'Fuente', 'Formato', 'Límites', 'Segunda vuelta', 'Guarda lo que funcionó'],
      nota: 'Doce minutos. Los cuatro primeros, sin abrir Claude.',
    },
    {
      voz: 's6.0', titulo: 'Tres encargos **para copiar**', tono: 'bien',
      chat: chat('Cópialos y cámbiales lo tuyo', [['tu', 'Esto es lo que me pidieron: [pega]. **Pregúntame máximo cinco cosas** antes de escribir.'], ['tu', 'Dame **cinco titulares**, cada uno con una entrada distinta.'], ['tu', 'Antes de escribir, dime **en tres líneas** cómo lo vas a hacer.']]),
      nota: 'La biblioteca en Excel trae veinte, y una hoja que arma los tuyos.',
    },
    { voz: 'resumen', titulo: 'Un encargo **completo**', mapa: true, nota: 'Tu reto: toma tu último prompt, píntalo por partes y agrega el color que le falta.' },
  ]),
  clase('Escuchar al cliente con IA, en láminas', [
    {
      voz: 'bienvenida', titulo: '«La gente **se queja del precio**»',
      ilustracion: dibujo('cuarenta-comentarios', 'Yuliana lee en voz alta una hoja de la que salen globos de conversación. Mireya la escucha sorprendida, con la mano sobre una etiqueta de precio amarilla.'),
      etiquetas: [e(22, 30, 'Yuliana', 'Trae cuarenta comentarios.', 'izq', 0), e(42, 12, 'Lo que dicen', '«Es que vivo con gripa».', 'izq', 4), e(78, 25, 'Mireya', '«Vamos con descuento».', 'der', 3), e(58, 86, 'El precio', '¿Será eso?', 'der', 1)],
      nota: '«Gripa eterna, segundo mes». Nadie en esas tres frases habla de plata.',
    },
    {
      voz: 's1.0', titulo: 'Prepara **la lista**', fuentes: [2, 3], pasos: true,
      ilustracion: dibujo('borrar-los-nombres', 'Una mano borra las siluetas de las personas en una tabla de comentarios.'),
      puntos: ['Un comentario por fila, con su número', 'El canal: mostrador, redes o correo', 'Las palabras exactas, con sus errores', 'Sin nombres, usuarios ni teléfonos'],
      nota: '«Me dejaba seco y zombi» dice mucho más que «somnolencia».',
    },
    {
      voz: 's2.0', titulo: 'Ocho cajones **y una regla**',
      ilustracion: dibujo('ocho-cajones', 'Un mueble con ocho cajones de colores, llenos de papelitos. El rojo está más abierto y tiene una alarma encima.'),
      etiquetas: [e(14, 30, 'Miedo a dormirse', '«Yo manejo bus toda la tarde».', 'izq', 1), e(14, 66, 'Cómo se usa', '«¿Se toma de día o de noche?».', 'izq', 0), e(86, 30, 'Cree que es gripa', '«Deme el antigripal de siempre».', 'der', 4), e(64, 73, 'Posible efecto adverso', 'Este manda sobre los demás.', 'der', 2)],
      nota: 'Si alguien cuenta algo que sintió después de tomarla, va al rojo, aunque quepa en otro.',
    },
    {
      voz: 's3.0', titulo: 'Clasifica tú **antes de mirar**',
      ilustracion: dibujo('clasificar-a-mano', 'Yuliana separa papelitos de colores en montones. A su lado, el portátil está cerrado y tiene una taza encima.'),
      puntos: ['Haz una parte a mano, sin ver la respuesta', 'Cuenta en cuántos coinciden', 'Con menos de ocho de cada diez, aclara los cajones y repite'],
      frase: 'Si ves primero su respuesta, vas a estar de acuerdo sin darte cuenta.',
      nota: 'El límite de ocho de cada diez es de este curso. Súbelo si la decisión es delicada.',
    },
    { voz: 'f1', titulo: 'Coincidió en **39 de 40**', tono: 'bien', figura: 1 },
    {
      voz: 's4.0', titulo: 'El comentario 6 **no puede esperar**', tono: 'alerta', fuentes: [6],
      ilustracion: dibujo('aviso-a-farmacovigilancia', 'De un celular sale un globo rojo. Yuliana camina rápido con un sobre rojo hacia una farmacéutica que la espera en su escritorio, bajo un reloj.'),
      etiquetas: [e(33, 40, 'El comentario', '«Me salieron ronchas en todo el pecho».', 'izq', 2), e(48, 80, 'Yuliana', 'Envía el texto original, el canal y la fecha.', 'izq', 0), e(78, 12, 'Hoy', 'Si es serio, hay 15 días calendario para reportarlo.', 'der', 1), e(90, 45, 'Farmacovigilancia', 'Ellos evalúan. Tú no tienes que estar seguro.', 'der', 4)],
      nota: 'El reloj empieza cuando alguien de la empresa lo lee. Aunque trabaje en mercadeo.',
    },
    { voz: 'f2', titulo: '¿Qué hago **con este comentario**?', figura: 2 },
    {
      voz: 's5.0', titulo: 'Abre **el cajón más grande**', tono: 'alerta', fuentes: [7],
      compara: [
        { titulo: 'Precio y existencias: 7', puntos: ['Solo cuatro hablaban de plata', '«En mi barrio nunca hay»', '«¿Tienen jarabe?»'] },
        { titulo: 'Cree que es gripa: 6', puntos: ['Cuatro llevaban semanas así', 'Un resfriado suele durar de 5 a 10 días', 'Nadie les ha explicado la diferencia'] },
      ],
      nota: 'El cajón más grande no siempre trae la mejor idea.',
    },
    {
      voz: 's6.0', titulo: 'De la libreta al hallazgo, **en seis pasos**', tono: 'bien', pasos: true,
      ilustracion: dibujo('embudo-de-comentarios', 'Muchos globos de conversación caen en un embudo. Abajo sale un bombillo encendido y por un lado, un sobre rojo.'),
      puntos: ['Reúne y numera', 'Define los cajones', 'Clasifica tu muestra', 'Saca lo que no espera', 'Compara y corrige', 'Escribe el hallazgo'],
      nota: 'Qué hacen, por qué y qué podemos cambiar. Y siempre, su límite.',
    },
    { voz: 'resumen', titulo: 'No toda nariz que gotea **es gripa**', mapa: true, nota: 'Tu reto: reúne veinte frases reales esta semana y clasifícalas tú primero.' },
  ]),
  clase('Del artículo al mensaje, en láminas', [
    {
      voz: 'bienvenida', titulo: '«¿Leíste **con qué la combinaron**?»',
      ilustracion: dibujo('con-que-la-combinaron', 'Un visitador muestra orgulloso un artículo. La doctora Ledesma lo lee con un lápiz en la mano. Entre los dos hay una tableta blanca y otra amarilla.'),
      etiquetas: [e(25, 12, 'Edilson', '«¡4.902 pacientes!».', 'izq', 4), e(48, 73, 'Dos tabletas', 'Una de las dos no es la nuestra.', 'izq', 1), e(78, 28, 'La doctora Ledesma', 'Leyó cuatro renglones.', 'der', 0), e(66, 70, 'El artículo', 'Real, serio y bien copiado.', 'der', 3)],
      nota: 'Todo era cierto. Y aun así no servía.',
    },
    {
      voz: 's1.1', titulo: 'Un código **que abre otro artículo**', tono: 'alerta',
      ilustracion: dibujo('codigo-que-abre-otro-libro', 'Cinco tarjetas unidas por hilos a cinco libros. Cuatro hilos azules llegan a libros azules. El hilo rojo llega a un libro naranja.'),
      etiquetas: [e(12, 15, 'Cinco referencias', 'Claude las citó de memoria.', 'izq', 4), e(12, 49, 'Embarazo', 'Lo que prometía el título.', 'izq', 2), e(85, 15, 'Cuatro correctas', 'El código abre ese artículo.', 'der', 0), e(88, 50, 'Asma y polen', 'Lo que abría el código.', 'der', 2)],
      nota: 'Avisó que dudaba de dos. La equivocada no era ninguna de esas dos.',
    },
    { voz: 'f0', titulo: '¿Puedo usar **esta referencia**?', figura: 0 },
    {
      voz: 's3.1', titulo: '¿**Qué** se comparó **con qué**?', tono: 'alerta', fuentes: [3],
      ilustracion: dibujo('dos-contra-una', 'Una balanza. El plato que pesa más tiene una tableta blanca y una amarilla juntas. El otro tiene solo una blanca.'),
      etiquetas: [e(17, 68, 'La que ganó', 'Loratadina con montelukast.', 'izq', 1), e(18, 30, '4.902 personas', '23 estudios.', 'izq', 4), e(82, 56, 'La que perdió', 'Loratadina sola: nuestro producto.', 'der', 2)],
      frase: '«Se comparó ___ con ___, en ___, y se midió ___».',
      nota: 'Si no puedes completar la frase, todavía no has leído el artículo.',
    },
    {
      voz: 'i1', titulo: 'El mismo mensaje, **sin palabras**', fuentes: [3],
      imagen: foto('loratadina-montelukast-bosque'), ancha: true,
      puntos: ['Cada raya es un estudio. El rombo, el promedio', 'Está a la izquierda: gana la combinación', 'A la derecha quedaría la loratadina sola'],
      nota: 'El resultado es negativo porque bajar síntomas es bueno.',
    },
    {
      voz: 's4.0', titulo: 'Pide **la cita primero**', tono: 'bien', fuentes: [4],
      chat: chat('Proyecto: Loratadina 10 mg', [['tu', 'Llena una ficha de evidencia con el artículo que pego abajo. **Trabaja solo con ese texto.** Primero copia, en inglés y entre comillas, las frases que vas a usar. Si un dato no está en el texto, escribe **«No está en el texto»**.'], ['ia', '**En breve:** este artículo no sirve para promocionar loratadina sola. Evaluó la combinación con montelukast, y la combinación tuvo mejores resultados que la loratadina sola.']], REAL),
      nota: 'Primero las frases, después la ficha. Así puedes comprobar cada dato.',
    },
    { voz: 'f3', titulo: 'Lo que quería decir **y lo que se puede**', fuentes: [3], figura: 3 },
    {
      voz: 's6.0', titulo: 'Tu ficha, **en seis pasos**', tono: 'bien', fuentes: [5], pasos: true,
      ilustracion: dibujo('unir-los-numeros', 'Dos hojas unidas por líneas hechas con lápiz rojo. Un dato de la segunda queda suelto, con un círculo rojo.'),
      puntos: ['Confirma que existe', 'Abre el DOI', 'Completa la frase', 'Pide la ficha', 'Une los números con lápiz', 'Decide y archiva'],
      nota: 'El número que quede suelto no se usa.',
    },
    { voz: 'f5', titulo: 'La ficha **de Edilson**', fuentes: [3], figura: 5 },
    { voz: 'resumen', titulo: 'Menos emocionante. **Y verdad**', mapa: true, nota: 'Tu reto: abre las referencias de tu última pieza, una por una.' },
  ]),
  clase('Una idea, cuatro piezas, en láminas', [
    {
      voz: 'bienvenida', titulo: '«Que… ¿**lea la etiqueta**?»',
      ilustracion: dibujo('cartel-que-nadie-entiende', 'Una señora con delantal y una bandeja de tintos mira confundida un cartel lleno de líneas. Yuliana la espera con un cronómetro.'),
      etiquetas: [e(20, 30, 'El cartel', '53 palabras, copiadas del folleto.', 'izq', 2), e(48, 53, 'La bandeja de tintos', 'La mejor crítica de la oficina.', 'izq', 1), e(77, 40, 'Tres segundos', 'Es lo que alguien lo mira.', 'der', 4), e(88, 30, 'Yuliana', '«¿Qué decía?».', 'der', 0)],
      nota: 'El mismo texto estaba en el correo, en la historia y en el cartel.',
    },
    {
      voz: 's1.2', titulo: 'La evidencia **cambió la idea**', fuentes: [1],
      imagen: foto('rinitis-o-resfriado-en-la-farmacia'), ancha: true,
      puntos: ['Antes: «Si estornudas al tender la cama y no tienes fiebre»', 'El esquema no habla de cama ni de fiebre', 'Ahora: «Si pica y ya pasaron diez días, pregunta si es alergia»'],
      nota: 'Primero gustó la frase. Después se buscó el soporte, y ganó el soporte.',
    },
    {
      voz: 's2.0', titulo: 'Un encargo, **cuatro medidas**',
      ilustracion: dibujo('una-idea-cuatro-piezas', 'Un bombillo encendido del que salen cuatro cintas: a un maletín, a un sobre, a un celular con tres pantallas y a un cartel de mostrador.'),
      etiquetas: [e(56, 24, 'Visita', '90 segundos y una pregunta para abrir.', 'izq', 4), e(56, 80, 'Historia', 'Tres pantallas de 12 palabras.', 'izq', 3), e(94, 24, 'Correo', 'Asunto de 45 caracteres y 90 palabras.', 'der', 0), e(92, 78, 'Cartel', 'Titular de 7 palabras.', 'der', 2)],
      nota: 'Cada pieza lleva su público, su medida y su llamado. Y se aprueba donde va a vivir.',
    },
    { voz: 'f2', titulo: '¿Educativa **o publicidad**?', tono: 'alerta', fuentes: [2], figura: 2 },
    {
      voz: 's4.0', titulo: 'Que suene **a persona**',
      ilustracion: dibujo('leer-en-voz-alta', 'Yuliana lee una hoja en voz alta mientras unas tijeras cortan la tira larga de papel que le sobra.'),
      puntos: ['Léelo en voz alta. Donde te trabes, corta', 'Dale una frase real de un cliente y pide que la use', 'Quita lo que podría decir cualquier marca'],
      frase: 'Si la frase le sirve también a la competencia, no te sirve a ti.',
    },
    {
      voz: 'i1', titulo: 'La imagen **también opina**', tono: 'alerta', fuentes: [5],
      imagen: foto('imagenes-de-ia-con-estigma'),
      puntos: ['Le pidieron escenas de salud mental', 'Dibujó rejas, cadenas y soledad', 'Nadie pidió eso: repitió un prejuicio'],
      nota: 'Pide edades y oficios distintos, en lugares que tu cliente reconozca.',
    },
    {
      voz: 's5.1', titulo: 'Cuatro imágenes **que no se hacen**', tono: 'alerta', fuentes: [2, 6], marca: 'no',
      ilustracion: dibujo('medico-de-carton', 'La figura de un médico hecha de cartón, sostenida con un palo, detrás de un símbolo de prohibido. En el piso hay una máscara.'),
      puntos: ['Un médico inventado que recomienda', 'Un paciente falso con su historia', 'Un «antes y después»', 'La cara o la voz de alguien real, sin permiso'],
      nota: 'Ya circulan videos falsos de médicos conocidos que venden productos.',
    },
    {
      voz: 's5.3', titulo: 'La prueba de **los tres segundos**', tono: 'bien',
      ilustracion: dibujo('calendario-y-nariz', 'Un cartel de mostrador con un calendario de diez días tachados y una cara con la nariz roja. Al lado, una caja de pañuelos.'),
      etiquetas: [e(30, 40, 'Diez días tachados', 'Se entiende sin leer.', 'izq', 2), e(55, 38, 'La nariz', 'De qué se trata.', 'der', 1), e(82, 52, 'Dónde vive', 'En el mostrador, visto desde la puerta.', 'der', 0)],
      nota: '«Ah, que si ya van diez días, pregunte».',
    },
    {
      voz: 's6.0', titulo: 'De una idea a cuatro piezas, **en seis pasos**', tono: 'bien', pasos: true,
      ilustracion: dibujo('taller-de-piezas', 'Una mesa con un cartel, un sobre, un celular, un maletín, un bombillo, tijeras, metro y cronómetro.'),
      puntos: ['Escribe la idea y su respaldo', 'Escoge: educativa o publicitaria', 'Pide con medidas', 'Cuenta y recorta', 'Pide la imagen', 'Prueba tres segundos'],
      nota: 'La hoja en Excel cuenta las palabras y te recuerda qué lleva cada pieza.',
    },
    { voz: 'resumen', titulo: 'Primero la idea. **Después, las piezas**', mapa: true, nota: 'Tu reto: tapa tu último cartel a los tres segundos y pregunta qué decía.' },
  ]),
  clase('Revisar antes de publicar, en láminas', [
    {
      voz: 'bienvenida', titulo: 'La historia **que casi sale**', tono: 'alerta',
      ilustracion: dibujo('historia-que-casi-sale', 'En un celular, una influenciadora sonríe con una caja de medicamento. Al lado hay una lista con casillas vacías y Saúl levanta la mano para detenerla.'),
      etiquetas: [e(18, 50, 'La lista de Saúl', 'Todavía sin marcar.', 'izq', 4), e(46, 60, '«¡Chao gripa!»', 'Natural, sin sueño y 2\u00a0x\u00a01.', 'izq', 2), e(53, 38, '180.000 seguidores', '«Para aprobar ya mismo».', 'der', 1), e(80, 30, 'Saúl', '«Espera».', 'der', 3)],
      nota: 'Cuenta los problemas. Hay más de seis.',
    },
    {
      voz: 's1.0', titulo: 'Primera mirada: **la ficha**', fuentes: [2],
      compara: [
        { titulo: 'Lo que dice la historia', puntos: ['«¡Chao gripa!»', '«No da sueño»', '«Se la doy a mi hijo de 5 años»', '«Es 100 % natural»'] },
        { titulo: 'Lo que dice la ficha', puntos: ['Rinitis alérgica', 'Puede dar somnolencia en algunas personas', 'Mayores de 12 años', 'No lo dice en ninguna parte'] },
      ],
      nota: 'La publicidad debe corresponder a lo aprobado en el registro sanitario.',
    },
    {
      voz: 's1.2', titulo: 'Pide una tabla, **no un arreglo**', tono: 'bien',
      chat: chat('Proyecto: Loratadina 10 mg', [['tu', 'Revisa esta pieza antes de que la vea asuntos regulatorios. **No la reescribas todavía.** Compara frase por frase y devuelve una tabla. Al final, di **qué no pudiste comprobar**.'], ['ia', '**Resultado: detener la pieza.** Seis de las ocho frases tienen problemas graves y faltan dos elementos obligatorios.']], REAL),
      nota: 'Si le pides corregir de una vez, nunca te enteras de lo que estaba mal.',
    },
    {
      voz: 's2.1', titulo: 'Segunda mirada: **la norma**', tono: 'alerta', fuentes: [2],
      ilustracion: dibujo('responden-igual', 'Una influenciadora y un directivo firman la misma hoja. Una cadena dorada une sus dos esferos.'),
      puntos: ['Sin recomendaciones de profesionales de la salud', 'Sin miedo: «puede volverse asma»', 'Con las cinco leyendas y su número', 'Solo por canales oficiales'],
      frase: 'El influenciador contratado responde igual que el titular del registro.',
      nota: 'La IA revisa contra lo que le das. Si tu lista está incompleta, su revisión también.',
    },
    { voz: 'f0', titulo: 'La historia, **frase por frase**', tono: 'alerta', figura: 0 },
    {
      voz: 's3.0', titulo: 'Tercera mirada: **la persona**', fuentes: [3],
      ilustracion: dibujo('tres-miradas', 'Tres personas miran un mismo cartel en blanco, cada una con una lupa de otro color: Yuliana, Saúl y la doctora Ledesma.'),
      etiquetas: [e(16, 40, 'Mercadeo', '¿Lo entiende alguien cansado?', 'izq', 0), e(38, 20, 'La pieza completa', 'Texto, imagen, sonido y canal.', 'izq', 4), e(66, 40, 'Regulatorio', '¿Cumple la ficha y la norma?', 'der', 1), e(90, 38, 'Área médica', '¿Se puede hacer daño si lo toma al pie de la letra?', 'der', 2)],
      nota: 'Entre 180.000 seguidores, alguna mamá podría partir una tableta.',
    },
    {
      voz: 's4.0', titulo: 'Lo que la máquina **no vio**', tono: 'alerta', fuentes: [5], marca: 'no',
      ilustracion: dibujo('lo-que-no-vio', 'Un portátil ilumina solo una hoja de texto. Por fuera de la luz quedan una foto, un celular y un sello. Una mano acerca una lupa.'),
      puntos: ['La foto: la caja, con el niño en brazos', 'La cuenta donde iba a salir', 'Si el número ya se había tramitado'],
      frase: 'Pregúntale siempre: «¿Qué no pudiste comprobar?».',
      nota: 'Escribe tus tres problemas antes de abrir su revisión.',
    },
    { voz: 'f2', titulo: 'Sin registro, **no está aprobado**', fuentes: [2], figura: 2 },
    {
      voz: 's6.0', titulo: 'Tres miradas y dos firmas, **en seis pasos**', tono: 'bien', pasos: true,
      ilustracion: dibujo('dos-firmas', 'Saúl y la doctora Ledesma firman la misma pieza. Al lado hay un libro de registro y un sello.'),
      puntos: ['Escribe tus tres problemas', 'Pide la primera pasada', 'Mira lo que no vio', 'Pasa a las dos personas', 'Corrige una sola vez', 'Regístralo'],
      nota: 'Veinte minutos para una pieza corta.',
    },
    { voz: 'resumen', titulo: 'La IA marca. **Las personas deciden**', mapa: true, nota: 'Tu reto: revisa una pieza ya publicada con la lista de ocho preguntas.' },
  ]),
  clase('Una campaña en diez días, en láminas', [
    {
      voz: 'bienvenida', titulo: 'De «me gusta» **a rayitas**',
      ilustracion: dibujo('rayitas-del-mostrador', 'En una farmacia, la regente anota rayitas en una hoja mientras un cliente se toca la nariz roja y pregunta. En el mostrador hay un calendario con cruces.'),
      etiquetas: [e(14, 78, 'El cartel', 'Se entiende desde la puerta.', 'izq', 2), e(45, 80, 'Una rayita', 'Por cada pregunta. Sin nombres.', 'izq', 4), e(75, 30, '«¿Gripa o alergia?»', 'De 8 a 27 veces por semana.', 'der', 1)],
      nota: 'La primera lámina decía «1.240 me gusta». El gerente preguntó: «¿Y eso qué quiere decir?».',
    },
    { voz: 'f0', titulo: 'Diez días **y tres paradas**', fuentes: [2], figura: 0 },
    {
      voz: 's2.2', titulo: 'Aquí **nadie avanza «mientras tanto»**', tono: 'alerta', fuentes: [3],
      ilustracion: dibujo('tres-puntos-de-parada', 'Un camino azul con tres barreras. Junto a cada una hay una persona con una tabla de notas. Al final despega un avión de papel.'),
      etiquetas: [e(23, 45, 'El hallazgo', 'Aprueba Mireya.', 'izq', 3), e(42, 62, 'La evidencia', 'Aprueba la doctora Ledesma.', 'izq', 0), e(84, 62, 'La publicación', 'Firma Saúl.', 'der', 2), e(95, 12, 'Sale', 'Lo que esté listo.', 'der', 4)],
      nota: 'El tiempo se gana en los borradores. Las revisiones no se tocan.',
    },
    {
      voz: 's3.0', titulo: '¿Qué harías **si fuera la mitad**?', neutra: true,
      compara: [
        { titulo: 'Un adorno', puntos: ['Me gusta', 'Seguidores', 'Si baja a la mitad, no cambias nada'] },
        { titulo: 'Un indicador', puntos: ['Cuántos preguntan en el mostrador', 'Cuántos se remiten al médico', 'Si baja a la mitad, cambias el cartel'] },
      ],
      nota: 'Uno para saber si funcionó. Otro para cuidar.',
    },
    {
      voz: 's4.0', titulo: 'Seis con cartel, **seis sin él**', neutra: true,
      ilustracion: dibujo('doce-droguerias', 'Doce droguerías en dos filas de seis. Las de arriba tienen toldo turquesa y un cartel en la puerta. Las de abajo, toldo gris y ningún cartel.'),
      compara: [
        { titulo: 'Fila de arriba: con cartel', puntos: ['De 8 a 27 preguntas por semana', 'Subieron 19. Si te quedas aquí, exageras'] },
        { titulo: 'Fila de abajo: sin cartel', puntos: ['De 9 a 13 preguntas por semana', 'Subieron 4. Quizá llegó la temporada'] },
      ],
      nota: 'Todas contaron durante dos semanas antes de empezar.',
    },
    {
      voz: 'i1', titulo: 'Mide **más de una cosa**', tono: 'alerta', fuentes: [4],
      imagen: foto('educacion-en-farmacia-por-indicador'),
      puntos: ['Un farmacéutico educó a personas con rinitis', 'Mejoraron los síntomas de las dos últimas semanas', 'En conocimiento y adherencia no hubo diferencia'],
      nota: 'Quien mida solo lo que salió bien, se engaña.',
    },
    { voz: 'f2', titulo: 'Quince **que sí son del cartel**', tono: 'bien', figura: 2 },
    {
      voz: 's5.1', titulo: 'Una página **de reglas**', fuentes: [5],
      ilustracion: dibujo('pagina-de-reglas', 'El equipo mira una hoja enmarcada en la pared, con seis franjas de colores.'),
      puntos: ['Para qué la usamos', 'Con qué herramienta y qué cuenta', 'Qué no entra', 'Quién revisa', 'Dónde queda el registro', 'A quién se avisa'],
      nota: 'Nació de una pregunta de Jhon: «¿Puedo hacer esto con mi cuenta personal?».',
    },
    {
      voz: 's6.0', titulo: 'Tu campaña, **en seis pasos**', tono: 'bien', pasos: true,
      ilustracion: dibujo('reunion-de-resultados', 'Yuliana muestra en una pantalla dos barras, una pequeña y una grande. Un gerente asiente y Mireya aplaude.'),
      puntos: ['Pon la fecha y las paradas', 'Empieza a contar', 'Reparte los diez días', 'Sal con lo que esté listo', 'Compara', 'Escribe las reglas y vuelve a escuchar'],
      nota: 'El tablero en Excel calcula las fechas y la comparación.',
    },
    { voz: 'resumen', titulo: 'Ahí empieza **la siguiente**', mapa: true, nota: 'Tu reto: escoge tu fecha de salida y pon hoy los tres nombres de las paradas.' },
  ]),
];
