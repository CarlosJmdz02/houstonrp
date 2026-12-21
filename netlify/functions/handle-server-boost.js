/**
 * HANDLE-SERVER-BOOST
 * 
 * Webhook que se dispara cuando alguien le hace boost al servidor Houston Community RP
 * Envía un mensaje bonito (sin muchos emojis) al canal de bienvenida y da el rol
 * 
 * Setup:
 * 1. En Discord Server Settings → Webhooks
 * 2. Crear webhook en #anuncios o channel que uses
 * 3. Configurar URL de webhook en el evento de boost
 */

const https = require('https');

const DISCORD_BOT_TOKEN = process.env.DISCORD_BOT_TOKEN;
const GUILD_ID = "1285846827463344209"; // Houston Community RP
const BOOST_CHANNEL_ID = "1414639522892877894"; // Canal donde anunciar boost
const BENEFITS_CHANNEL_ID = "1464089833805975632"; // Canal de beneficios
const BOOSTER_ROLE_ID = "1414692463590903919"; // Rol a asignar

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
          resolve({ statusCode: res.statusCode, headers: res.headers, body });
        }
      });
    });
    req.on('error', reject);
    if (options.body) req.write(options.body);
    req.end();
  });
}

async function assignBoosterRole(userId) {
  if (!DISCORD_BOT_TOKEN) {
    console.warn('No Discord bot token');
    return false;
  }

  try {
    const res = await fetchJson(
      `https://discordapp.com/api/v10/guilds/${GUILD_ID}/members/${userId}/roles/${BOOSTER_ROLE_ID}`,
      {
        method: 'PUT',
        headers: {
          'Authorization': `Bot ${DISCORD_BOT_TOKEN}`,
          'Content-Type': 'application/json',
          'User-Agent': 'Houston-RP'
        }
      }
    );

    if (res.statusCode === 204 || res.statusCode === 200) {
      console.log(`Role asignado a ${userId}`);
      return true;
    } else {
      console.error(`Error asignando role: ${res.statusCode}`, res.body);
      return false;
    }
  } catch (err) {
    console.error('Error:', err.message);
    return false;
  }
}

async function sendBoostAnnouncement(userId, userName) {
  if (!DISCORD_BOT_TOKEN) {
    console.warn('No Discord bot token');
    return false;
  }

  try {
    // Crear el embed decorado (rosado, sin muchos emojis)
    const embed = {
      title: 'Gracias por el Boost',
      description: `Muchas gracias <@${userId}> por potenciar nuestro servidor.`,
      color: 0xE91E63, // Rosa
      fields: [
        {
          name: 'Rol Asignado',
          value: `Se te ha asignado el rol <@&${BOOSTER_ROLE_ID}>`,
          inline: false
        },
        {
          name: 'Tus Beneficios',
          value: `Revisa <#${BENEFITS_CHANNEL_ID}> para ver todas las ventajas de ser booster`,
          inline: false
        }
      ],
      thumbnail: {
        url: 'https://media.discordapp.net/attachments/1417943336408317972/1584473014702178444/3431eea1-36eb-4ab1-a83e-b31014abc8e5.png?ex=6b2a26fc&is=6b28d57c&hm=d79c1fefae00416d94b457d4a04024b52eef9aeb8593ee7c1e40f79f32e945ea&format=webp&quality=lossless&width=2048&height=683'
      },
      footer: {
        text: 'Houston Community RP',
        icon_url: 'https://cdn.discordapp.com/app-icons/1545692856583454771/0821b74e37bc00d9f1cccbe9e4b4fa9c.webp'
      },
      timestamp: new Date().toISOString()
    };

    // Enviar al webhook del canal
    const webhookRes = await fetchJson(
      `https://discordapp.com/api/v10/channels/${BOOST_CHANNEL_ID}/messages`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bot ${DISCORD_BOT_TOKEN}`,
          'Content-Type': 'application/json',
          'User-Agent': 'Houston-RP'
        },
        body: JSON.stringify({
          content: `${userName} acaba de hacer boost al servidor`,
          embeds: [embed]
        })
      }
    );

    if (webhookRes.statusCode === 200 || webhookRes.statusCode === 201) {
      console.log('Anuncio enviado exitosamente');
      return true;
    } else {
      console.error(`Error enviando anuncio: ${webhookRes.statusCode}`, webhookRes.body);
      return false;
    }
  } catch (err) {
    console.error('Error:', err.message);
    return false;
  }
}

exports.handler = async (event) => {
  try {
    console.log('[handle-server-boost] Received event:', event.body);

    // Webhook de Discord env tiene estructura específica
    const data = JSON.parse(event.body || '{}');

    // Buscar user_id y username del boost
    // Discord envía esto en el webhook
    if (!data.user || !data.user.id) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing user data' })
      };
    }

    const userId = data.user.id;
    const userName = data.user.username || 'Usuario';

    console.log(`[handle-server-boost] Processing boost from ${userName} (${userId})`);

    // 1. Asignar rol
    const roleAssigned = await assignBoosterRole(userId);

    // 2. Enviar anuncio
    const announcementSent = await sendBoostAnnouncement(userId, userName);

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: true,
        userId,
        userName,
        roleAssigned,
        announcementSent
      })
    };
  } catch (err) {
    console.error('[handle-server-boost] Error:', err);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: err.message })
    };
  }
};
