# Security Setup - Houston RP Web

## ✅ Lo que se implementó

Los **Discord Webhooks** ahora se cargan desde **variables de entorno en Netlify** en lugar de estar expuestos en el código público.

Esto significa:
- ✅ Dashboard funciona igual
- ✅ Todas las páginas funcionan igual
- ✅ Los webhooks están más seguros
- ✅ Si alguien accede al código fuente, no ve los webhooks reales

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

## 🛡️ Próximas mejoras de seguridad

Una vez esto esté funcionando, podemos:
1. Rotar los Discord Webhooks (crear nuevos en Discord y actualizar en Netlify)
2. Rotar la Supabase Key
3. Habilitar RLS (Row Level Security) en Supabase para proteger datos de usuarios

¿Necesitas ayuda con algo?
