/**
 * CHECK-ABANDONED-SHIFTS
 * 
 * Verifica turnos activos que han estado sin heartbeat por más de X minutos.
 * Si encuentra un turno abandonado:
 * 1. Lo marca como "completed" (finalizado)
 * 2. Envía una notificación a Discord si está configurado
 * 3. Opcionalmente elimina horas si ha estado activo por más de 10 horas sin estar en servidor
 * 
 * Se ejecuta periódicamente vía cron job o se puede invocar manualmente.
 */

const https = require('https');

const ABANDONED_THRESHOLD_MINUTES = 15; // Si no hay heartbeat por 15 minutos, está abandonado
const HOURS_AUTO_KICK_THRESHOLD = 10 * 3600; // 10 horas en segundos
const ERLC_SERVER_KEY = process.env.ERLC_SERVER_KEY || "VXBTbuMPczqSTiiXBSEl-YSYZNffTyTZCzmSjFdTdUFNdIygwcnZMGwsmYZfL";
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const WEBHOOK_URL = process.env.HRP_DISCORD_WEBHOOKS_SHIFT_ABANDONED;

function fetchJson(url, options) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        if (res.statusCode < 200 || res.statusCode >= 300) {
          return reject(new Error(`API: ${res.statusCode} ${body.slice(0, 200)}`));
        }
        try { resolve(JSON.parse(body)); } catch (e) { reject(e); }
      });
    });
    req.on('error', reject);
    if (options.body) req.write(options.body);
    req.end();
  });
}

async function supabaseSelect(table, columns, filters) {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
    throw new Error('Missing Supabase config');
  }
  
  let query = `${SUPABASE_URL}/rest/v1/${table}?select=${columns}`;
  for (const [key, value] of Object.entries(filters)) {
    if (key === 'order' || key === 'limit') {
      query += `&${key}=${value}`;
    } else {
      query += `&${key}=${value}`;
    }
  }
  
  return fetchJson(query, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    }
  });
}

async function supabaseUpdate(table, updates, filters) {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
    throw new Error('Missing Supabase config');
  }
  
  let query = `${SUPABASE_URL}/rest/v1/${table}?`;
  for (const [key, value] of Object.entries(filters)) {
    query += `${key}=${value}&`;
  }
  
  return fetchJson(query.slice(0, -1), {
    method: 'PATCH',
    headers: {
      'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    },
    body: JSON.stringify(updates)
  });
}

async function checkPlayerInServer(robloxId) {
  try {
    const data = await fetchJson('https://api.erlc.gg/v2/server?Players=true', {
      method: 'GET',
      headers: { 'server-key': ERLC_SERVER_KEY, 'User-Agent': 'Mozilla/5.0' },
    });
    const players = data.Players || [];
    const player = players.find(p => {
      const parts = (p.Player || '').split(':');
      return parts[parts.length - 1] === robloxId;
    });
    return !!player;
  } catch (err) {
    console.error('Error checking player:', err.message);
    return null; // No se pudo verificar
  }
}

async function sendDiscordNotification(discordId, username, shiftId, totalSeconds) {
  if (!WEBHOOK_URL) return;
  
  const hours = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  
  const embed = {
    title: '⚠️ Turno Abandonado Detectado',
    description: `El turno de ${username} fue detectado como abandonado y ha sido finalizado.`,
    color: 0xff6b6b,
    fields: [
      { name: 'Usuario Discord', value: `<@${discordId}>`, inline: true },
      { name: 'Duración', value: `${hours}h ${mins}m`, inline: true },
      { name: 'Razón', value: 'No estaba en el servidor pero turno estaba activo', inline: false }
    ],
    footer: { text: `ID: ${shiftId}` },
    timestamp: new Date().toISOString()
  };
  
  try {
    await fetchJson(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ embeds: [embed] })
    });
  } catch (err) {
    console.error('Discord webhook error:', err.message);
  }
}

exports.handler = async (event) => {
  try {
    console.log('[check-abandoned-shifts] Starting abandoned shift check...');
    
    // Obtener todos los turnos activos
    const activeShifts = await supabaseSelect(
      'police_shift_sessions',
      '*',
      { status: `in.(active,break)`, order: 'start_time.asc' }
    );
    
    console.log(`[check-abandoned-shifts] Found ${activeShifts.length} active shifts`);
    
    const now = new Date();
    const thresholdMs = ABANDONED_THRESHOLD_MINUTES * 60 * 1000;
    const abandonedShifts = [];
    const checkedResults = [];
    
    for (const shift of activeShifts) {
      const lastHeartbeat = new Date(shift.last_heartbeat || shift.start_time);
      const timeSinceHeartbeat = now - lastHeartbeat;
      
      // Si hay heartbeat reciente, no es abandonado
      if (timeSinceHeartbeat < thresholdMs) {
        checkedResults.push({
          id: shift.id,
          username: shift.username,
          heartbeatAgeMs: timeSinceHeartbeat,
          status: 'ACTIVE'
        });
        continue;
      }
      
      // Si está abandonado, verificar si el usuario está en el servidor
      const robloxId = shift.roblox_id;
      let inServer = null;
      
      if (robloxId) {
        inServer = await checkPlayerInServer(robloxId);
        console.log(`[check-abandoned-shifts] ${shift.username} (Roblox: ${robloxId}) inServer: ${inServer}`);
      } else {
        console.log(`[check-abandoned-shifts] ${shift.username} - no Roblox ID available`);
      }
      
      // Si verificamos y NO está en servidor, marcar como abandonado
      if (inServer === false || (inServer === null && timeSinceHeartbeat > thresholdMs * 2)) {
        // Calcular duración total del turno
        const startTime = new Date(shift.start_time);
        let totalSeconds = Math.floor((now - startTime) / 1000);
        
        // Restar breaks si existen
        if (shift.break_duration) {
          totalSeconds -= shift.break_duration;
        }
        if (shift.status === 'break' && shift.break_start) {
          const breakStart = new Date(shift.break_start);
          totalSeconds -= Math.floor((now - breakStart) / 1000);
        }
        
        // Si está muy activo (>10 horas) y no estaba en servidor, eliminar horas
        let zeroed = false;
        if (totalSeconds > HOURS_AUTO_KICK_THRESHOLD && inServer === false) {
          totalSeconds = 0;
          zeroed = true;
          console.log(`[check-abandoned-shifts] ${shift.username} - shift ZEROED (over 10 hours abandoned)`);
        }
        
        // Finalizar el turno
        await supabaseUpdate(
          'police_shift_sessions',
          {
            status: 'completed',
            end_time: now.toISOString(),
            total_seconds: Math.max(0, totalSeconds),
            notified_abandoned: true
          },
          { id: `eq.${shift.id}` }
        );
        
        // Enviar notificación a Discord
        await sendDiscordNotification(shift.discord_id, shift.username, shift.id, totalSeconds);
        
        abandonedShifts.push({
          id: shift.id,
          username: shift.username,
          totalSeconds,
          zeroed,
          reason: inServer === false ? 'NOT_IN_SERVER' : 'HEARTBEAT_TIMEOUT'
        });
      } else {
        checkedResults.push({
          id: shift.id,
          username: shift.username,
          heartbeatAgeMs: timeSinceHeartbeat,
          status: inServer === true ? 'ACTIVE_IN_SERVER' : 'HEARTBEAT_STALE_BUT_MAYBE_IN_SERVER'
        });
      }
    }
    
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: true,
        message: `Checked ${activeShifts.length} active shifts`,
        abandonedCount: abandonedShifts.length,
        abandonedShifts,
        checkedResults: checkedResults.slice(0, 5) // Show first 5 for debugging
      })
    };
  } catch (err) {
    console.error('[check-abandoned-shifts] Error:', err);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: err.message })
    };
  }
};
