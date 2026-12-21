/**
 * NOTIFY-ABANDONED-SHIFT
 * 
 * Envía una notificación elegante por Discord al usuario cuando su turno
 * ha estado activo más de 6 horas sin ser apagado.
 * 
 * El usuario tiene 5 minutos para apagar el turno vía Discord, o se le
 * enviará otra notificación (máximo 1 por día).
 */

const https = require('https');

const DISCORD_BOT_TOKEN = process.env.DISCORD_BOT_TOKEN;
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

function fetchJson(url, options = {}) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try { 
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: body ? JSON.parse(body) : {}
          });
        } catch (e) { 
          resolve({ statusCode: res.statusCode, headers: res.headers, body: body });
        }
      });
    });
    req.on('error', reject);
    if (options.body) req.write(options.body);
    req.end();
  });
}

async function sendDiscordDM(userId, embed) {
  if (!DISCORD_BOT_TOKEN) {
    console.warn('No Discord bot token available');
    return false;
  }

  try {
    // 1. Crear DM channel
    const dmRes = await fetchJson('https://discordapp.com/api/v10/users/@me/channels', {
      method: 'POST',
      headers: {
        'Authorization': `Bot ${DISCORD_BOT_TOKEN}`,
        'Content-Type': 'application/json',
        'User-Agent': 'Houston-RP'
      },
      body: JSON.stringify({ recipient_id: userId })
    });

    if (dmRes.statusCode !== 201 && dmRes.statusCode !== 200) {
      console.error('[notify] Failed to create DM channel:', dmRes.statusCode, dmRes.body);
      return false;
    }

    const channelId = dmRes.body.id;

    // 2. Enviar mensaje con embed
    const msgRes = await fetchJson(`https://discordapp.com/api/v10/channels/${channelId}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bot ${DISCORD_BOT_TOKEN}`,
        'Content-Type': 'application/json',
        'User-Agent': 'Houston-RP'
      },
      body: JSON.stringify({
        embeds: [embed],
        components: [
          {
            type: 1,
            components: [
              {
                type: 2,
                label: '🔗 Abrir MDT',
                style: 5,
                url: 'https://houstonrp.netlify.app/mdt'
              }
            ]
          }
        ]
      })
    });

    if (msgRes.statusCode !== 200 && msgRes.statusCode !== 201) {
      console.error('[notify] Failed to send DM:', msgRes.statusCode, msgRes.body);
      return false;
    }

    return true;
  } catch (err) {
    console.error('[notify] Discord DM error:', err.message);
    return false;
  }
}

exports.handler = async (event) => {
  try {
    if (event.httpMethod !== 'POST') {
      return {
        statusCode: 405,
        body: JSON.stringify({ error: 'Method not allowed' })
      };
    }

    const { discord_id, username, shift_id, mdt_url } = JSON.parse(event.body || '{}');

    if (!discord_id || !shift_id) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required parameters' })
      };
    }

    // Crear embed hermoso
    const embed = {
      title: '⏰ Atención: Tu Turno Lleva +6 Horas',
      description: 'Se ha detectado que tu turno ha estado activo por más de 6 horas sin ser apagado.',
      color: 0xFFA500,
      fields: [
        {
          name: '👮 Usuario',
          value: username || 'Oficial',
          inline: true
        },
        {
          name: '⏱️ Acción Requerida',
          value: 'Por favor, apaga tu turno en los próximos **5 minutos**',
          inline: true
        },
        {
          name: '📋 Instrucciones',
          value: '1️⃣ Haz clic en el botón "Abrir MDT" más abajo\n2️⃣ Verifica que estés en el departamento correcto\n3️⃣ Presiona el botón "Apagar Turno"\n4️⃣ ¡Listo! Tus horas se guardarán automáticamente',
          inline: false
        },
        {
          name: '⚠️ Advertencia',
          value: 'Si tu turno supera **10 horas** sin apagarse, solo se registrarán **10 horas** (límite máximo). Los turnos de más de 6 horas sin apagar pueden ser anulados por fraude detectado.',
          inline: false
        }
      ],
      thumbnail: {
        url: 'https://cdn.discordapp.com/emojis/1080489605097005106.webp?size=96'
      },
      footer: {
        text: 'Houston RP — MDT | Sistema de Turnos',
        icon_url: 'https://cdn.discordapp.com/app-icons/1545692856583454771/0821b74e37bc00d9f1cccbe9e4b4fa9c.webp'
      },
      timestamp: new Date().toISOString()
    };

    // Enviar DM
    const sent = await sendDiscordDM(discord_id, embed);

    return {
      statusCode: sent ? 200 : 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: sent,
        message: sent ? 'Notificación enviada' : 'Error al enviar notificación',
        discord_id,
        shift_id
      })
    };
  } catch (err) {
    console.error('[notify-abandoned-shift] Error:', err);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: err.message })
    };
  }
};
