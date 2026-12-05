/**
 * get-webhooks.js
 * Retorna los Discord webhooks desde variables de entorno
 * Los webhooks NO están expuestos en el código público
 */

exports.handler = async (event, context) => {
  // Solo GET
  if (event.httpMethod !== "GET") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" })
    };
  }

  // Retornar webhooks desde variables de entorno
  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "max-age=3600",
      "Access-Control-Allow-Origin": "*"
    },
    body: JSON.stringify({
      incident: process.env.DISCORD_WEBHOOK_INCIDENT || "",
      character: process.env.DISCORD_WEBHOOK_CHARACTER || "",
      arrest: process.env.DISCORD_WEBHOOK_ARREST || "",
      fine: process.env.DISCORD_WEBHOOK_FINE || "",
      license: process.env.DISCORD_WEBHOOK_LICENSE || "",
      security: process.env.DISCORD_WEBHOOK_SECURITY || ""
    })
  };
};
