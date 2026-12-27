-- Cuándo demostró cada persona que el correo de su cuenta es suyo.
--
-- La entrada a una empresa por el dominio del correo (305) solo se aplica
-- con el correo demostrado. Hasta aquí se revisaba en el momento de entrar
-- con la cuenta de Edvanta; quien entraba al aula con contraseña o ya tenía
-- la sesión abierta no pasaba por esa revisión y veía «uso institucional».
-- Guardar el dato permite aplicarlo en cualquier entrada y al abrir el
-- enlace del curso.
ALTER TABLE aula_users ADD COLUMN IF NOT EXISTS email_verified_at TIMESTAMPTZ;

-- Quien ya canjeó un enlace del aula (invitación o recuperación): el enlace
-- llegó a su correo.
UPDATE aula_users u
   SET email_verified_at = t.primera
  FROM (SELECT user_id, min(used_at) AS primera
          FROM aula_auth_tokens WHERE used_at IS NOT NULL GROUP BY user_id) t
 WHERE u.id = t.user_id AND u.email_verified_at IS NULL;

-- Quien llegó con su cuenta de Edvanta: el sitio solo da sesión con el
-- correo confirmado o con Google.
UPDATE aula_users
   SET email_verified_at = created_at
 WHERE supabase_user_id IS NOT NULL AND email_verified_at IS NULL;
