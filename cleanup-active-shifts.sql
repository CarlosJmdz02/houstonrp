-- ============================================================
-- CLEANUP SCRIPT: Desactivar/Finalizar Turnos Activos Actuales
-- ============================================================
-- Este script limpia los turnos activos que llevan demasiado tiempo
-- sin apagar. Se debe ejecutar UNA sola vez en el SQL Editor de Supabase.
--
-- Acción:
-- 1. Encuentra todos los turnos en estado 'active' o 'break'
-- 2. Los marca como 'completed' con timestamp actual
-- 3. Calcula las horas trabajadas (máximo 10 horas, respetando breaks)
-- 4. Genera un reporte de lo limpiado
-- ============================================================

-- Crear tabla temporal para el reporte
CREATE TEMP TABLE cleanup_report AS
SELECT 
  id,
  discord_id,
  username,
  department,
  status,
  start_time,
  NOW() as end_time,
  break_duration,
  break_start,
  CASE 
    WHEN status = 'break' AND break_start IS NOT NULL
    THEN GREATEST(0, LEAST(
      FLOOR((EXTRACT(EPOCH FROM (NOW() - start_time)))::BIGINT) - COALESCE(break_duration, 0) - FLOOR((EXTRACT(EPOCH FROM (NOW() - break_start)))::BIGINT),
      10 * 3600
    ))
    ELSE GREATEST(0, LEAST(
      FLOOR((EXTRACT(EPOCH FROM (NOW() - start_time)))::BIGINT) - COALESCE(break_duration, 0),
      10 * 3600
    ))
  END as calculated_seconds
FROM police_shift_sessions
WHERE status IN ('active', 'break');

-- Mostrar lo que se va a limpiar
SELECT 
  'REPORTE DE LIMPIEZA' as action,
  COUNT(*) as total_shifts_to_clean,
  ROUND(AVG(calculated_seconds) / 3600, 2) as avg_hours,
  MAX(calculated_seconds) / 3600 as max_hours,
  MIN(calculated_seconds) / 3600 as min_hours
FROM cleanup_report;

SELECT 
  username,
  department,
  status,
  ROUND(calculated_seconds / 3600, 2) as hours,
  start_time,
  NOW() as will_end_at
FROM cleanup_report
ORDER BY calculated_seconds DESC
LIMIT 20;

-- ============================================================
-- EJECUTAR LIMPIEZA (descomentar para aplicar)
-- ============================================================
-- UPDATE police_shift_sessions
-- SET 
--   status = 'completed',
--   end_time = NOW(),
--   total_seconds = CASE 
--     WHEN status = 'break' AND break_start IS NOT NULL
--     THEN GREATEST(0, LEAST(
--       FLOOR((EXTRACT(EPOCH FROM (NOW() - start_time)))::BIGINT) - COALESCE(break_duration, 0) - FLOOR((EXTRACT(EPOCH FROM (NOW() - break_start)))::BIGINT),
--       10 * 3600
--     ))
--     ELSE GREATEST(0, LEAST(
--       FLOOR((EXTRACT(EPOCH FROM (NOW() - start_time)))::BIGINT) - COALESCE(break_duration, 0),
--       10 * 3600
--     ))
--   END
-- WHERE status IN ('active', 'break');

-- Verificación post-cleanup
-- SELECT COUNT(*) as still_active FROM police_shift_sessions WHERE status IN ('active', 'break');
