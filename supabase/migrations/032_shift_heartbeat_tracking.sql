-- 032 — SHIFT HEARTBEAT TRACKING
-- Agregamos columnas para rastrear si el oficial está realmente en el servidor
-- y enviar alertas cuando un turno se queda activo sin que el usuario esté en línea

ALTER TABLE police_shift_sessions ADD COLUMN IF NOT EXISTS last_heartbeat TIMESTAMPTZ DEFAULT NOW();
ALTER TABLE police_shift_sessions ADD COLUMN IF NOT EXISTS last_server_check TIMESTAMPTZ;
ALTER TABLE police_shift_sessions ADD COLUMN IF NOT EXISTS roblox_id TEXT DEFAULT '';
ALTER TABLE police_shift_sessions ADD COLUMN IF NOT EXISTS notified_abandoned BOOLEAN NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS idx_shifts_last_heartbeat
  ON police_shift_sessions(last_heartbeat)
  WHERE status IN ('active', 'break');

CREATE INDEX IF NOT EXISTS idx_shifts_notified
  ON police_shift_sessions(notified_abandoned)
  WHERE status IN ('active', 'break') AND notified_abandoned = false;

NOTIFY pgrst, 'reload schema';
