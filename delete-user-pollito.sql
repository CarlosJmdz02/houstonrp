-- ============================================================
-- DELETE USER: pollito_6244 (Junior Administrador)
-- ============================================================
-- Este script elimina completamente al usuario pollito_6244
-- de la base de datos Houston RP.
--
-- Buscar el Discord ID de pollito_6244 en la tabla users primero
-- ============================================================

-- PASO 1: Buscar el Discord ID del usuario
SELECT discord_id, username FROM users WHERE username = 'pollito_6244' LIMIT 1;

-- PASO 2: Una vez obtengas el discord_id, descomenta y ejecuta lo siguiente:
-- (Reemplaza 'DISCORD_ID_AQUI' con el ID real)

-- DELETE FROM police_hours_adjustments WHERE discord_id = 'DISCORD_ID_AQUI';
-- DELETE FROM police_shift_sessions WHERE discord_id = 'DISCORD_ID_AQUI';
-- DELETE FROM police_members WHERE discord_id = 'DISCORD_ID_AQUI';
-- DELETE FROM rank_members WHERE discord_id = 'DISCORD_ID_AQUI';
-- DELETE FROM payroll_members WHERE discord_id = 'DISCORD_ID_AQUI';
-- DELETE FROM payroll_accrual WHERE discord_id = 'DISCORD_ID_AQUI';
-- DELETE FROM economy WHERE discord_id = 'DISCORD_ID_AQUI';
-- DELETE FROM economy_adjustments WHERE discord_id = 'DISCORD_ID_AQUI';
-- DELETE FROM payroll_payments WHERE discord_id = 'DISCORD_ID_AQUI';
-- DELETE FROM characters WHERE user_discord = 'DISCORD_ID_AQUI';
-- DELETE FROM users WHERE discord_id = 'DISCORD_ID_AQUI';

-- REPORTE: Verificar que se eliminó
-- SELECT COUNT(*) as usuarios_restantes FROM users WHERE username = 'pollito_6244';
