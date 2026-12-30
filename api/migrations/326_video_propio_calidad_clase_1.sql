-- ============================================================
--  326_video_propio_calidad_clase_1.sql — Videos propios: Curso de Gestión de Calidad Farmacéutica
--
--  Generado por scripts/generar-migracion-videos.mjs gestion-calidad-texto-1. No editar a mano.
--
--  1 clases cambian su video de YouTube por uno propio: las láminas de
--  la clase con su audio, en MP4 y con subtítulos. Los de YouTube quedan
--  retirados con borrado lógico. Pedido por Karla Hernández.
-- ============================================================

DO $m$
DECLARE
  v_curso BIGINT;
  v_clase BIGINT;
  v_par   RECORD;
  v_n     INTEGER := 0;
BEGIN
  SELECT id INTO v_curso FROM aula_courses
   WHERE kind = 'edvanta' AND title = $v$Curso de Gestión de Calidad Farmacéutica$v$ AND deleted_at IS NULL
   ORDER BY id LIMIT 1;
  IF v_curso IS NULL THEN
    RAISE NOTICE 'Videos propios: no existe el curso. Se salta.';
    RETURN;
  END IF;

  FOR v_par IN SELECT * FROM (VALUES
    ($v$Introducción al curso: la calidad como sistema en la industria y los servicios farmacéuticos$v$, $v${"source":"sitio","url":"/videos/clases/gestion-calidad-texto-1/introduccion-al-curso-555b7092.mp4","segundos":341.7,"title":"Introducción al curso: la calidad como sistema en la industria y los servicios farmacéuticos","transcriptHtml":"<p>Te damos la bienvenida al curso de Gestión de Calidad Farmacéutica, de Edvanta. Soy Andrea. Empecemos con un caso.</p><p>Laboratorio de tabletas, en Medellín. El lunes, compras recibe aluminio para blíster de otro proveedor, un poco más delgado. El miércoles, mantenimiento cambia una resistencia de la blistera y deja la temperatura de siempre. El viernes, producción pone en el turno a un operador que viene de otra línea. Y el sábado, la prueba de fuga: de veinte blísteres, tres pierden el sello. Olga, de garantía de calidad, revisa los registros de las tres áreas. Todos están en orden. Nadie hizo nada mal. ¿Entonces, qué falló?</p><p>Definamos primero la calidad. Es el grado en que un producto cumple sus requisitos. Unos están escritos: en la especificación, en el registro sanitario, en una resolución. Otros los pone el paciente, que espera una tableta seca, entera y con la dosis que dice la caja. La guía ICH Q9 lo aclara: los requisitos no son solo los de la ley. Con esa definición, el sábado hubo tres registros en orden y un sello abierto. Los papeles cumplen. El producto, no.</p><p>Olga dibuja la semana en un tablero. Lunes, llega aluminio más delgado. Miércoles, se ajusta la blistera para el aluminio anterior. Viernes, turno con un operador nuevo, que no sabe de ninguno de los dos cambios. Sábado, fallan tres de veinte: el quince por ciento de la muestra. Cada cambio, solo, tal vez no habría pasado de un susto. Los tres juntos dejaron un sello débil.</p><p>La falla no estaba dentro de ningún área. Estaba entre ellas. La norma colombiana de manufactura, la Resolución 1160 de 2016, describe el sistema de calidad con cuatro piezas. La estructura dice quién tiene que enterarse. El procedimiento, cuándo y cómo se avisa. El proceso une la compra con el ajuste de la máquina. Y los recursos incluyen algo tan concreto como una noche de acompañamiento para el operador nuevo. El formato de compra existía, y estaba bien diligenciado. Lo que faltó fue una pregunta:</p><p>Olga: ¿A quién más le cambia el trabajo si traemos este aluminio?</p><p>Esa pregunta se responde con una matriz de impacto. Mira cómo se llena. Una fila por cada área a la que le cambia el trabajo. Con el aluminio, mantenimiento debe ajustar el sellado al espesor nuevo. Control de calidad verifica el espesor y programa la prueba de fuga. Garantía de calidad evalúa y aprueba el cambio. Y producción le muestra al turno cómo se ve un sello débil. Se suman la resistencia de la blistera y el operador de otra línea. Son seis avisos. Ahora lee la última columna, la del acuse. No, en las seis. Con una sola fila sin acuse, el material sigue bloqueado. La matriz está en Excel, debajo de la clase, con este ejemplo y un formato en blanco.</p><p>Hay cuatro nombres que se confunden a diario, y cada uno responde una pregunta distinta. Control de calidad: ¿este lote cumple? Encontró los tres blísteres. Las Buenas Prácticas de Manufactura: ¿se fabrica siempre igual y bajo control? Garantía de calidad: ¿está todo dispuesto para que salga bien? Aprueba el cambio e investiga la desviación. Y el sistema de gestión: ¿hacia dónde va la organización, y con qué recursos? Ahí decide la dirección. Por eso, si alguien propone resolver esto con más muestras, ya sabes qué responder. Verías más blísteres abiertos. Seguirías sin saber por qué se abren.</p><p>Esto también pasa en el mostrador. En un servicio farmacéutico se agota el amlodipino de cinco miligramos. Compras consigue el de diez, en una caja casi igual. Quien recibe lo guarda en el mismo cajón. Y quien dispensa por la tarde no estuvo cuando llegó el cambio. Otra vez, tres personas cumplidas y un enlace vacío. En Colombia, el Decreto 780 de 2016 le pide a todo servicio farmacéutico desarrollar y mantener su sistema de gestión de la calidad. Será más corto que el de una planta, pero no es opcional.</p><p>Vamos al procedimiento. Seis pasos para evaluar un cambio antes de usarlo. Uno: describe el cambio. Escribir «aluminio nuevo» no alcanza. Escribe de qué proveedor viene y que es más delgado que el aprobado. Eso sí se puede evaluar. Dos: lista las áreas afectadas. Tres: pregunta qué debe hacer cada una, y que responda quien hace el trabajo. Cuatro: recoge el acuse firmado. Un correo sin respuesta no es un acuse. Cinco: garantía de calidad decide, con la matriz completa. Y seis: comprueba el primer uso, con una prueba definida antes de empezar. Esta regla obliga a varias áreas. Por eso la tiene que respaldar la alta dirección.</p><p>¿Qué hizo Olga? No sancionó a nadie. Retuvo el lote, abrió una desviación y cambió una regla: ningún material de empaque entra a la línea sin que mantenimiento y producción firmen que lo conocen. En el siguiente montaje, la prueba de fuga salió limpia. Quédate con esto: la calidad es cumplir requisitos, un sistema une las áreas, y su punto débil suele ser el paso de una a otra.</p><p>Tu tarea: escoge un cambio reciente en tu trabajo, llena la matriz y cuenta cuántos acuses faltan. Nos vemos en la próxima clase.</p>"}$v$)
  ) AS t(titulo, datos)
  LOOP
    SELECT id INTO v_clase FROM aula_lessons
     WHERE course_id = v_curso AND title = v_par.titulo AND deleted_at IS NULL
     ORDER BY id LIMIT 1;
    IF v_clase IS NULL THEN
      RAISE NOTICE 'Videos propios: no está la clase %. Se salta.', v_par.titulo;
      CONTINUE;
    END IF;

    UPDATE aula_lesson_blocks SET deleted_at = NOW(), updated_at = NOW()
     WHERE lesson_id = v_clase AND type = 'video' AND deleted_at IS NULL AND data->>'source' = 'enlace';

    -- Si ya tenía video propio, se cambia el archivo y la persona conserva su avance.
    UPDATE aula_lesson_blocks SET data = v_par.datos::jsonb, updated_at = NOW()
     WHERE lesson_id = v_clase AND type = 'video' AND deleted_at IS NULL AND data->>'source' = 'sitio';
    IF NOT FOUND THEN
      INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
      VALUES (v_clase, 'video', 0, v_par.datos::jsonb);
    END IF;

    UPDATE aula_lesson_blocks b SET sort_order = o.pos, updated_at = NOW()
      FROM (SELECT id, (row_number() OVER (ORDER BY CASE type WHEN 'video' THEN 0 WHEN 'experiencia' THEN 1 ELSE 2 END, sort_order, id) - 1)::int AS pos
              FROM aula_lesson_blocks WHERE lesson_id = v_clase AND deleted_at IS NULL) o
     WHERE b.id = o.id AND b.sort_order IS DISTINCT FROM o.pos;
    v_n := v_n + 1;
  END LOOP;

  IF v_n > 0 THEN
    INSERT INTO aula_republicaciones_aprobadas (course_id, aprobado_por, nota)
    SELECT v_curso, 'Dirección académica de Edvanta', 'Videos propios en lugar de los de YouTube (326_video_propio_calidad_clase_1.sql).'
     WHERE EXISTS (SELECT 1 FROM aula_courses WHERE id = v_curso AND current_version_id IS NOT NULL);
  END IF;
  RAISE NOTICE 'Videos propios: % clases.', v_n;
END $m$;
