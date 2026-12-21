/**
 * DELETE-USER
 * 
 * Función para eliminar completamente un usuario de la BD
 * Uso: POST /.netlify/functions/delete-user
 * Body: { "discord_id": "ID_AQUI", "password": "SUPER_SECRET_KEY" }
 */

const https = require('https');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const DELETE_PASSWORD = process.env.DELETE_PASSWORD || "DeletePollito2024";

function supabaseRequest(method, table, filters = null, body = null) {
  return new Promise((resolve, reject) => {
    try {
      let path = `/rest/v1/${table}`;
      if (filters) {
        const filterStr = Object.entries(filters)
          .map(([k, v]) => `${k}=${v}`)
          .join('&');
        path += `?${filterStr}`;
      }

      const url = new URL(SUPABASE_URL + path);
      const options = {
        method,
        headers: {
          'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=representation'
        }
      };

      const req = https.request(url, options, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            resolve({
              status: res.statusCode,
              body: data ? JSON.parse(data) : {}
            });
          } catch {
            resolve({ status: res.statusCode, body: data });
          }
        });
      });

      req.on('error', reject);
      if (body) req.write(JSON.stringify(body));
      req.end();
    } catch (err) {
      reject(err);
    }
  });
}

exports.handler = async (event) => {
  try {
    console.log('[Delete User] Request received');

    // Parsear
    const data = JSON.parse(event.body || '{}');
    const { discord_id, password } = data;

    // Verificar password
    if (password !== DELETE_PASSWORD) {
      console.warn('[Delete User] Invalid password');
      return {
        statusCode: 401,
        body: JSON.stringify({ error: 'Invalid password' })
      };
    }

    if (!discord_id) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'No discord_id' })
      };
    }

    console.log(`[Delete User] Deleting user: ${discord_id}`);

    // Eliminar de todas las tablas
    const tables = [
      'police_hours_adjustments',
      'police_shift_sessions',
      'police_members',
      'police_notes',
      'police_records',
      'rank_members',
      'payroll_members',
      'payroll_accrual',
      'payroll_payments',
      'economy',
      'economy_adjustments',
      'characters',
      'users'
    ];

    const results = {};

    for (const table of tables) {
      try {
        const filters = table === 'police_records' || table === 'police_notes'
          ? { 'or': `(officer_discord.eq.${discord_id},target_discord.eq.${discord_id})` }
          : table === 'characters'
          ? { 'user_discord': `eq.${discord_id}` }
          : { 'discord_id': `eq.${discord_id}` };

        const res = await supabaseRequest('DELETE', table, filters);
        results[table] = { status: res.status, success: res.status === 204 };
        console.log(`[Delete User] ${table}: ${res.status}`);
      } catch (err) {
        console.error(`[Delete User] Error in ${table}:`, err.message);
        results[table] = { error: err.message };
      }
    }

    console.log('[Delete User] ✅ User deleted completely');

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        discord_id,
        results
      })
    };
  } catch (err) {
    console.error('[Delete User] Error:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
};
