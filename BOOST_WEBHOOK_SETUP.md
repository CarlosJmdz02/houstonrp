# Setup del Webhook de Boosts - Houston RP

## ¿Qué Necesitas?

1. **Bot Token de Houston Hub** ✓ (Ya configurado)
2. **Webhook URL del Servidor** ← FALTA CONFIGURAR

---

## Paso 1: Crear el Webhook en Discord

### En el Servidor Houston Community RP:

1. **Ir a:** Server Settings → Integrations → Webhooks
2. **Click:** "New Webhook"
3. **Configurar:**
   - **Name:** `Houston Hub`
   - **Channel:** `#anuncios` (o el canal que prefieras)
4. **Click:** "Save"
5. **Copiar URL:** ← **IMPORTANTE: Copia la URL completa**

### Ejemplo de URL:
```
https://discord.com/api/webhooks/123456789/XXXXXXXXXXXXXXX
```

---

## Paso 2: Agregar URL a Netlify

### En Netlify:

1. **Dashboard → Houston RP**
2. **Site Settings → Build & Deploy → Environment**
3. **Click:** "Edit variables"
4. **Nueva Variable:**
   - **Key:** `BOOST_WEBHOOK_URL`
   - **Value:** `https://discord.com/api/webhooks/...` (la que copiaste)
5. **Click:** "Save"
6. **Trigger:** Redeploy del sitio

---

## Paso 3: Verificar que Funciona

### Test Manual:

```bash
curl -X POST https://houstonrp.netlify.app/.netlify/functions/handle-server-boost \
  -H "Content-Type: application/json" \
  -d '{
    "user": {
      "id": "TU_DISCORD_ID_AQUI",
      "username": "TuUsuario"
    }
  }'
```

### Resultado Esperado:
- Se asigna el rol `1414692463590903919`
- Aparece mensaje en `#anuncios`

---

## Qué Pasará Cuando Alguien Haga Boost

1. **Discord** detecta el boost
2. **Webhook** dispara automáticamente
3. **Netlify Function** (`handle-server-boost.js`) se ejecuta:
   - ✅ Asigna el rol de booster
   - ✅ Envía mensaje hermoso en `#anuncios`

---

## Variables de Entorno Necesarias

```
DISCORD_BOT_TOKEN=xxxx          (Ya existe ✓)
BOOST_WEBHOOK_URL=https://...   (FALTA AGREGAR ⚠️)
```

---

## Troubleshooting

### "No funciona nada"
→ Verifica que `BOOST_WEBHOOK_URL` está en Netlify

### "El rol no se asigna"
→ Verifica que el bot tiene permisos: Manage Roles

### "El mensaje no aparece"
→ Verifica que el webhook URL es correcto

---

## IDs Importantes (No cambiar)

```
Guild ID: 1285846827463344209
Boost Channel: 1414639522892877894
Benefits Channel: 1464089833805975632
Booster Role: 1414692463590903919
```

---

**Status:** ⚠️ Esperando configuración de Webhook URL
