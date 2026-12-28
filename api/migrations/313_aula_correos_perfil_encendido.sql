-- ============================================================
--  313 · «Completa tu perfil» encendido, y el panel enciende cualquier
--        correo automático
--
--  La lista fija de claves de correos_automaticos (migración 253) no
--  incluía los automáticos que llegaron después (correos-perfil,
--  correos-equipo…): encenderlos desde el panel fallaba. La clave la
--  valida el código (AUTOMATICOS en correos-panel.js).
--
--  A pedido de la dirección, «Completa tu perfil» queda encendido. El
--  código no envía antes del lunes 28 de diciembre de 2026 a las 8:00 en
--  Bogotá (PERFIL.desde) y solo de 8:00 a 20:00. Se apaga en el panel o
--  con CORREOS_PERFIL=apagado en el servidor.
-- ============================================================
ALTER TABLE correos_automaticos DROP CONSTRAINT IF EXISTS correos_automaticos_clave_check;

INSERT INTO correos_automaticos (clave, encendido, updated_by)
VALUES ('correos-perfil', TRUE, NULL)
ON CONFLICT (clave) DO UPDATE SET encendido = TRUE, updated_by = NULL, updated_at = NOW();
