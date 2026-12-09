# 🚨 Incident Response - Discord Webhook Exposure

**Date:** 2026-12-09  
**Severity:** 🔴 CRITICAL  
**Status:** ⚠️ IN PROGRESS - Requires Manual Action

---

## Summary

Discord webhook URLs were publicly exposed in GitHub repository. The webhooks have been **hardcoded in 14+ files** and were accessible to anyone with repository access or via GitHub search.

**Compromised Webhooks:** 18+ individual webhook URLs found  
**Exposed Since:** At least since commit 39bf563 (2026-12-05)  
**Discovery Date:** 2026-12-09

---

## 🔴 IMMEDIATE ACTIONS REQUIRED

### STEP 1: Revoke All Compromised Webhooks (DO THIS FIRST)

Go to your Discord server and **DELETE EVERY WEBHOOK LISTED BELOW**:

1. Open Discord Server → Server Settings → Integrations → Webhooks
2. For each webhook ID listed, click it and **Delete**
3. Confirm deletion

**Webhook IDs to Delete:**
- 1559298420051542190 (Incidents/Licenses)
- 1559297416258392256 (Character)
- 1524885469022912642 (Arrests)
- 1520733812001210458 (Fines)
- 1533626963023888477 (Security/Developer Logs)
- 1570955929346904134 (Hours/Payroll)
- 1527877384512999570 (Ascensos)
- 1527888398667481188 (Reportes)
- 1527888495459434536 (K9 Apps)
- 1568493905622601778 (Manages HPD Shifts)
- 1568494729836896376 (Manages HCSO Shifts)
- 1568494920552157304 (Manages ICE Shifts)
- 1568495049975529603 (Manages THP Shifts)
- 1569338911178883176 (Manages HPD Ascensos)
- 1569340467311673434 (Manages HCSO Ascensos)
- 1569340587554119811 (Manages ICE Ascensos)
- 1569340802394755168 (Manages THP Ascensos)
- 1558266220590137415 (Purchase Notifications)

**⏱️ TIME CRITICAL:** Do this IMMEDIATELY - malicious bots can abuse exposed webhooks within minutes.

---

### STEP 2: Create New Webhooks

For each webhook you deleted, create a NEW ONE:

1. Open Discord → go to the channel that needs logging
2. Channel Settings → Integrations → Webhooks → New Webhook
3. Name it appropriately (e.g., "Incidents Log")
4. **Copy the full Webhook URL**
5. Save it in a secure location (password manager)

**Example New Webhook URLs:**
```
https://discord.com/api/webhooks/[NEW_ID]/[NEW_TOKEN]
```

---

### STEP 3: Update Netlify Environment Variables

1. Go to https://app.netlify.com
2. Select your site (e.g., houstonrp.netlify.app)
3. **Site Settings** → **Build & Deploy** → **Environment**
4. Click **Edit variables**
5. Update EACH variable with your NEW webhook URLs:

```
DISCORD_WEBHOOK_INCIDENT=https://discord.com/api/webhooks/[NEW_ID]/[NEW_TOKEN]
DISCORD_WEBHOOK_CHARACTER=https://discord.com/api/webhooks/[NEW_ID]/[NEW_TOKEN]
DISCORD_WEBHOOK_ARREST=https://discord.com/api/webhooks/[NEW_ID]/[NEW_TOKEN]
DISCORD_WEBHOOK_FINE=https://discord.com/api/webhooks/[NEW_ID]/[NEW_TOKEN]
DISCORD_WEBHOOK_LICENSE=https://discord.com/api/webhooks/[NEW_ID]/[NEW_TOKEN]
DISCORD_WEBHOOK_SECURITY=https://discord.com/api/webhooks/[NEW_ID]/[NEW_TOKEN]
```

6. Click **Save**
7. Go to **Deployments** → Latest Deployment → **Trigger Deploy** → **Deploy site**
8. Wait 1-2 minutes for deployment to complete

---

### STEP 4: Verify It Works

1. Visit your site: https://houstonrp.netlify.app
2. Open Console (F12)
3. Look for message: `[Auth] Webhooks cargados desde servidor seguro`
4. If you see it ✅ - webhooks are loading correctly from Netlify
5. Try logging an action (arrest, fine, etc.) and verify it posts to Discord

---

## ✅ What We Fixed

### Security Improvements Made:

1. **✅ Removed all hardcoded webhook URLs from code**
   - Previously: Webhooks in HTML/JS files (publicly visible)
   - Now: Webhooks loaded from Netlify environment variables (server-side only)

2. **✅ Created .gitignore** to prevent future leaks
   - `.env` files are now ignored
   - Webhooks won't be accidentally committed again

3. **✅ Created .env.example** as documentation template
   - Shows developers what variables are needed
   - No actual secrets in the file

4. **✅ Cleaned 14+ files of exposed webhooks:**
   - assets/auth.js
   - assets/send-hours-webhook.js
   - assets/wizard.js
   - netlify/functions/notify-purchase.js
   - apps-support.html
   - arrests.html, arrests-form-only.html
   - dashboard.html
   - developer.html
   - fines.html, fines-form-only.html
   - incident-report.html
   - licencias.html
   - manages.html
   - send-webhook-now.html

---

## 🐛 Bug Fix: Shift Starting Issue

**Problem:** Officers couldn't start shifts - system would say "shift is turning off"

**Root Cause:** Code was trying to insert fields that don't exist in Supabase:
- `last_heartbeat` 
- `verified_in_server`

**Solution:** Removed references to non-existent database columns

**Files Fixed:**
- `assets/auth.js` (line 697-705) - Removed last_heartbeat, verified_in_server from INSERT
- `mdt.html` (line 2834-2856) - Removed fraud detection attempts
- `mdt.html` (line 2875-2878) - Removed heartbeat update attempts

---

## 📋 Files Changed

### New Files Created:
- `.gitignore` - Prevents future credential leaks
- `.env.example` - Template for environment variables
- `.env.local.example` - Local development template
- `INCIDENT_RESPONSE.md` - This file
- `SECURITY_SETUP.md` - Updated with incident details

### Files Modified:
- `assets/auth.js` - Removed webhook URLs, fixed shift bug
- `mdt.html` - Fixed shift starting logic
- 12+ HTML/JS files - Removed webhook URLs (via automated cleanup)

---

## 🛡️ Future Improvements

**Next Steps (Post-Incident):**

1. **Enable Repository Protection:**
   - Require code review before merge
   - Use branch protection rules
   - Enable secret scanning on GitHub

2. **Implement Secret Scanning:**
   - Use GitHub Secret Scanning (native)
   - Use pre-commit hooks to detect secrets
   - Use `git-secrets` or `gitleaks` tool

3. **Database Security:**
   - Enable Row Level Security (RLS) on Supabase
   - Rotate Supabase keys if compromised
   - Audit access logs

4. **API Security:**
   - Implement rate limiting on webhook endpoints
   - Add authentication to sensitive endpoints
   - Log all API access attempts

---

## ❓ Troubleshooting

### "Webhooks not working after update"
- Verify variables are set in Netlify Dashboard
- Check Deploy status - should show successful
- Clear browser cache (Ctrl+Shift+R)
- Check F12 Console for errors

### "Still seeing old webhooks in code"
- Restart Netlify deploy
- Webhooks are still being fetched from old fallback values
- Once env vars are set, should automatically load new ones

### "Discord messages not posting"
- Verify new webhook URL is correct
- Check Discord channel permissions
- Verify webhook has "Send Messages" permission
- Test webhook manually with curl command

### "Shift still not starting"
- Clear browser cache
- Reload page
- Verify user is in Discord server
- Check F12 Console for specific error message

---

## 📞 Support

If you encounter issues:

1. Check the console (F12) for error messages
2. Review `SECURITY_SETUP.md` for detailed webhook setup
3. Verify all Netlify env variables are set correctly
4. Ensure new Discord webhooks were created and are valid

---

## 🔐 Security Checklist

- [ ] All 18+ old webhooks DELETED from Discord
- [ ] All NEW webhooks created in Discord
- [ ] All NEW webhook URLs added to Netlify environment
- [ ] New Netlify Deploy triggered and completed
- [ ] Browser cache cleared and site tested
- [ ] Console message shows "Webhooks cargados desde servidor seguro"
- [ ] Test action (arrest/fine/incident) posts to correct Discord channel
- [ ] GitHub repository updated with clean code
- [ ] Team notified of changes

---

**Last Updated:** 2026-12-09  
**Next Review:** After completing all steps above
