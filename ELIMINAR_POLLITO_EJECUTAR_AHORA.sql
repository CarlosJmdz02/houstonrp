-- ============================================================
-- ⚠️ ELIMINAR COMPLETAMENTE A POLLITO_6244
-- Ejecuta esto INMEDIATAMENTE en Supabase SQL Editor
-- ============================================================

-- PASO 1: Buscar el Discord ID de pollito_6244
SELECT discord_id, username FROM users WHERE username ilike '%pollito%' OR username ilike '%6244%';

-- Copiar el Discord ID del resultado anterior y pegarlo en PASO 2

-- ============================================================
-- PASO 2: ELIMINAR (Reemplaza DISCORD_ID_AQUI con el ID real)
-- ============================================================

-- Eliminar de TODAS las tablas
DELETE FROM police_hours_adjustments WHERE discord_id = 'DISCORD_ID_AQUI';
DELETE FROM police_shift_sessions WHERE discord_id = 'DISCORD_ID_AQUI';
DELETE FROM police_members WHERE discord_id = 'DISCORD_ID_AQUI';
DELETE FROM police_notes WHERE target_discord = 'DISCORD_ID_AQUI';
DELETE FROM police_records WHERE officer_discord = 'DISCORD_ID_AQUI' OR target_discord = 'DISCORD_ID_AQUI';
DELETE FROM rank_members WHERE discord_id = 'DISCORD_ID_AQUI';
DELETE FROM payroll_members WHERE discord_id = 'DISCORD_ID_AQUI';
DELETE FROM payroll_accrual WHERE discord_id = 'DISCORD_ID_AQUI';
DELETE FROM payroll_payments WHERE discord_id = 'DISCORD_ID_AQUI';
DELETE FROM economy WHERE discord_id = 'DISCORD_ID_AQUI';
DELETE FROM economy_adjustments WHERE discord_id = 'DISCORD_ID_AQUI';
DELETE FROM characters WHERE user_discord = 'DISCORD_ID_AQUI';
DELETE FROM users WHERE discord_id = 'DISCORD_ID_AQUI';

-- Verificar que se eliminó
SELECT COUNT(*) as total_usuarios_pollito FROM users WHERE username ilike '%pollito%';

-- Resultado esperado: 0
