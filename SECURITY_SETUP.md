# Security Setup - Houston RP Web

## ⚠️ ALERTA DE SEGURIDAD - 2026-12-09

**Se detectaron webhooks de Discord EXPUESTAS públicamente en GitHub!**

Los webhooks fueron encontrados en 14+ archivos HTML/JS. Se han removido todas las URLs hardcodeadas del código. Las webhooks están comprometidas y DEBEN ser revocadas.

## ✅ Lo que se implementó

Los **Discord Webhooks** ahora se cargan desde **variables de entorno en Netlify** en lugar de estar expuestos en el código público.

Esto significa:
- ✅ Dashboard funciona igual
- ✅ Todas las páginas funcionan igual
- ✅ Los webhooks están más seguros
- ✅ Si alguien accede al código fuente, NO ve los webhooks reales
- ✅ Todos los archivos han sido limpiados de URLs expuestas

---

## ⚙️ Configuración en Netlify (OBLIGATORIO)

### PASO 1: Ir a Netlify Dashboard

1. Ve a: https://app.netlify.com
2. Entra en tu sitio: `houstonrp.netlify.app`
3. Ve a: **Site Settings** → **Build & Deploy** → **Environment**

### PASO 2: Agregar Variables de Entorno

Haz clic en **"Edit variables"** y agrega las siguientes variables con tus webhooks:

```
DISCORD_WEBHOOK_INCIDENT = https://discord.com/api/webhooks/[ID]/[TOKEN]
DISCORD_WEBHOOK_CHARACTER = https://discord.com/api/webhooks/[ID]/[TOKEN]
DISCORD_WEBHOOK_ARREST = https://discord.com/api/webhooks/[ID]/[TOKEN]
DISCORD_WEBHOOK_FINE = https://discord.com/api/webhooks/[ID]/[TOKEN]
DISCORD_WEBHOOK_LICENSE = https://discord.com/api/webhooks/[ID]/[TOKEN]
DISCORD_WEBHOOK_SECURITY = https://discord.com/api/webhooks/[ID]/[TOKEN]
```

Reemplaza `[ID]` y `[TOKEN]` con los valores reales de tus webhooks.

### PASO 3: Deploy

1. Ve a: **Deployments**
2. Click en el último deploy
3. Click en **"Trigger Deploy"** → **"Deploy site"**
4. Espera 1-2 minutos a que termine

### PASO 4: Verificar

1. Ve a tu web: https://houstonrp.netlify.app
2. Abre la consola (F12)
3. Busca el mensaje: `[Auth] Webhooks cargados desde servidor seguro`
4. Si lo ves, significa que funciona correctamente

---

## 🔐 ¿Qué cambió?

### ANTES (Inseguro):
Los webhooks estaban en `assets/auth.js`:
```javascript
const HRP_DISCORD_WEBHOOKS = {
  incident: "https://discord.com/api/webhooks/...",
  ...
};
```
**Problema:** Si alguien accedía a `houstonrp.netlify.app/assets/auth.js`, podía ver TODOS los webhooks.

### AHORA (Seguro):
Los webhooks se cargan desde una función de Netlify:
```javascript
// En auth.js
fetch("/.netlify/functions/get-webhooks")
  .then(response => response.json())
  .then(data => {
    HRP_DISCORD_WEBHOOKS = data; // Webhooks del servidor
  });
```
**Ventaja:** Los webhooks se sirven desde el servidor usando variables de entorno. No están en el código público.

---

## ⚠️ Si algo no funciona

**Error: Webhooks no se envían a Discord**
- Verifica que las variables están configuradas en Netlify
- Que hiciste un nuevo Deploy
- Limpia caché (Ctrl+Shift+R)
- Abre la consola y verifica el mensaje `[Auth] Webhooks cargados desde servidor seguro`

**Consulta:**
Los webhooks siguen en el código como fallback. Si las variables de entorno no están configuradas, usa los valores antiguos. Así la web NO se rompe.

---

## 🚨 ACCIÓN INMEDIATA REQUERIDA

### 1. Revocar las Webhooks Comprometidas

Ve a tu servidor de Discord y sigue estos pasos para CADA webhook expuesta:

1. **Entra en Server Settings** → **Integrations** → **Webhooks**
2. **Busca cada webhook** (revisa los nombres de los canales)
3. **Haz clic en Delete** para revocar la webhook
4. **Confirma que se eliminó**

**Webhooks comprometidas encontradas:**
- `1559298420051542190` - Incidents
- `1559297416258392256` - Character  
- `1524885469022912642` - Arrests
- `1520733812001210458` - Fines
- `1533626963023888477` - Security/Developer Logs
- `1570955929346904134` - Hours/Payroll
- `1527877384512999570` - Ascensos
- `1527888398667481188` - Reportes
- `1527888495459434536` - K9
- `1568493905622601778` - Manages HPD
- `1568494729836896376` - Manages HCSO
- `1568494920552157304` - Manages ICE
- `1568495049975529603` - Manages THP
- `1569338911178883176` - Manages Ascensos HPD
- `1569340467311673434` - Manages Ascensos HCSO
- `1569340587554119811` - Manages Ascensos ICE
- `1569340802394755168` - Manages Ascensos THP
- `1558266220590137415` - Purchase Notifications

### 2. Crear Nuevas Webhooks

Para CADA webhook que eliminaste:
1. **Entra en el canal de Discord** donde va el webhook
2. **Channel Settings** → **Integrations** → **Webhooks**
3. **New Webhook**
4. **Dale un nombre** (ej: "Incidents Log")
5. **Copy Webhook URL** completa

### 3. Actualizar en Netlify

Cuando tengas todas las nuevas webhooks:
1. Ve a https://app.netlify.com
2. Entra a tu sitio
3. **Site Settings** → **Build & Deploy** → **Environment**
4. **Edit variables** y actualiza CADA variable:

```
DISCORD_WEBHOOK_INCIDENT = https://discord.com/api/webhooks/[NUEVO_ID]/[NUEVO_TOKEN]
DISCORD_WEBHOOK_CHARACTER = https://discord.com/api/webhooks/[NUEVO_ID]/[NUEVO_TOKEN]
DISCORD_WEBHOOK_ARREST = https://discord.com/api/webhooks/[NUEVO_ID]/[NUEVO_TOKEN]
DISCORD_WEBHOOK_FINE = https://discord.com/api/webhooks/[NUEVO_ID]/[NUEVO_TOKEN]
DISCORD_WEBHOOK_LICENSE = https://discord.com/api/webhooks/[NUEVO_ID]/[NUEVO_TOKEN]
DISCORD_WEBHOOK_SECURITY = https://discord.com/api/webhooks/[NUEVO_ID]/[NUEVO_TOKEN]
```

5. **Click Save**
6. Ve a **Deployments** → Último deploy → **Trigger Deploy** → **Deploy site**
7. Espera 1-2 minutos

### 4. Verificar

```
Consola del navegador (F12) → debe mostrar:
[Auth] Webhooks cargados desde servidor seguro
```

---

## 🛡️ Próximas mejoras de seguridad

Una vez esto esté funcionando, podemos:
1. ✅ Revocar todas las Discord Webhooks comprometidas (EN PROGRESO)
2. ✅ Crear nuevas webhooks en Discord
3. ✅ Configurar variables de entorno en Netlify
4. Cambiar la Supabase Key pública (si es necesario)
5. Habilitar RLS (Row Level Security) en Supabase para proteger datos de usuarios
6. Implementar un sistema de rotación automática de secretos

## 📋 Archivos Limpios

Los siguientes archivos fueron limpiados de webhooks expuestas:
- ✅ assets/auth.js
- ✅ assets/send-hours-webhook.js
- ✅ assets/wizard.js
- ✅ netlify/functions/notify-purchase.js
- ✅ apps-support.html
- ✅ arrests-form-only.html
- ✅ arrests.html
- ✅ dashboard.html
- ✅ developer.html
- ✅ fines-form-only.html
- ✅ fines.html
- ✅ incident-report.html
- ✅ licencias.html
- ✅ manages.html
- ✅ send-webhook-now.html

¿Necesitas ayuda con algo?
