/**
 * HANDLE-SERVER-BOOST
 * 
 * Webhook que se dispara cuando alguien hace boost al servidor
 * Envía mensaje por webhook + asigna rol automáticamente
 * 
 * Setup en Discord:
 * Server Settings → Integrations → Webhooks → New Webhook
 * - Nombre: Houston Hub
 * - Canal: #anuncios
 * - Copiar URL del webhook
 */

const https = require('https');

const DISCORD_BOT_TOKEN = process.env.DISCORD_BOT_TOKEN;
const WEBHOOK_URL = process.env.BOOST_WEBHOOK_URL; // Webhook del servidor
const GUILD_ID = "1285846827463344209";
const BOOST_CHANNEL_ID = "1414639522892877894";
const BOOSTER_ROLE_ID = "1414692463590903919";

function postToWebhook(webhookUrl, payload) {
  return new Promise((resolve, reject) => {
    try {
      const url = new URL(webhookUrl);
      const options = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      };

      const req = https.request(url, options, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          resolve({ status: res.statusCode, body });
        });
      });

      req.on('error', reject);
      req.write(JSON.stringify(payload));
      req.end();
    } catch (err) {
      reject(err);
    }
  });
}

function apiCall(method, endpoint, data = null) {
  return new Promise((resolve, reject) => {
    try {
      const url = new URL(`https://discord.com/api/v10${endpoint}`);
      const options = {
        method,
        headers: {
          'Authorization': `Bot ${DISCORD_BOT_TOKEN}`,
          'Content-Type': 'application/json',
          'User-Agent': 'Houston-RP'
        }
      };

      const req = https.request(url, options, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          try {
            const parsed = body ? JSON.parse(body) : {};
            resolve({ status: res.statusCode, body: parsed });
          } catch {
            resolve({ status: res.statusCode, body });
          }
        });
      });

      req.on('error', reject);
      if (data) req.write(JSON.stringify(data));
      req.end();
    } catch (err) {
      reject(err);
    }
  });
}

exports.handler = async (event) => {
  try {
    console.log('[Boost Handler] Received event');
    
    // Parsear body
    let data = {};
    if (typeof event.body === 'string') {
      data = JSON.parse(event.body);
    } else {
      data = event.body || {};
    }

    // Discord envía el evento con esta estructura
    const userId = data.user?.id || data.userId;
    const userName = data.user?.username || data.userName || 'Usuario';

    if (!userId) {
      console.warn('[Boost Handler] No userId encontrado');
      return { statusCode: 400, body: JSON.stringify({ error: 'No userId' }) };
    }

    console.log(`[Boost Handler] Procesando boost de ${userName} (${userId})`);

    // 1. Asignar rol
    console.log('[Boost Handler] Asignando rol...');
    try {
      const roleRes = await apiCall(
        'PUT',
        `/guilds/${GUILD_ID}/members/${userId}/roles/${BOOSTER_ROLE_ID}`
      );
      console.log(`[Boost Handler] Respuesta rol: ${roleRes.status}`);
    } catch (err) {
      console.warn('[Boost Handler] Error asignando rol:', err.message);
    }

    // 2. Enviar webhook (mensaje bonito sin emojis)
    console.log('[Boost Handler] Enviando webhook...');
    try {
      const webhookPayload = {
        content: `🎉 Gracias ${userName} por potenciar nuestro servidor`,
        embeds: [{
          title: 'Muchas Gracias por el Boost',
          description: `Se te ha asignado el rol especial para boosters. Revisa <#${BENEFITS_CHANNEL_ID}> para ver tus beneficios.`,
          color: 0xE91E63, // Rosa
          thumbnail: {
            url: 'https://media.discordapp.net/attachments/1417943336408317972/1584473014702178444/3431eea1-36eb-4ab1-a83e-b31014abc8e5.png'
          },
          footer: {
            text: 'Houston Community RP'
          }
        }]
      };

      // Si hay webhook URL configurada, usarla. Si no, es error.
      if (WEBHOOK_URL) {
        const webhookRes = await postToWebhook(WEBHOOK_URL, webhookPayload);
        console.log(`[Boost Handler] Webhook response: ${webhookRes.status}`);
      } else {
        console.warn('[Boost Handler] No WEBHOOK_URL configured');
      }
    } catch (err) {
      console.warn('[Boost Handler] Error enviando webhook:', err.message);
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        userId,
        userName
      })
    };

  } catch (err) {
    console.error('[Boost Handler] Error:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
};
