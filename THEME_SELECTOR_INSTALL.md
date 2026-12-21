# Sistema de Selector de Temas - Instrucciones de Instalación

## ¿Qué es?

Sistema global que permite a los usuarios cambiar el color de fondo de TODA la web desde el dashboard. El color se guarda en localStorage y persiste entre sesiones.

## Colores Disponibles

- 🌑 **Negro** (Predeterminado) - `#121212`
- 🔴 **Rojo Oscuro** - `#1a0d0d`
- 🟣 **Morado Oscuro** - `#0d0a1a`
- 🔵 **Azul Oscuro** - `#0a0d1a`
- 🟢 **Verde Oscuro** - `#0a1a0d`
- ⚪ **Blanco** - `#f5f5f5`

## Archivos

```
assets/theme-manager.js       ← Sistema central de temas
dashboard.html               ← Ya tiene modal integrado ✅
```

## Instalación en Otras Páginas

Para que el tema se aplique en TODAS las páginas, agrega esta línea ANTES del closing `</body>` tag en cada HTML:

```html
<script src="assets/theme-manager.js"></script>
```

### Páginas Dónde Agregar

```
✅ dashboard.html          (YA INSTALADO)
⬜ index.html
⬜ mdt.html
⬜ itmdt.html
⬜ police.html
⬜ app.html
⬜ database-search.html
⬜ dispatch.html
⬜ economia.html
⬜ nomina.html
⬜ marketplace.html
⬜ developer.html
⬜ mod-panel.html
⬜ manages.html
```

## Cómo Funciona

1. **Usuario visita dashboard.html**
   - Ve botón "🎨 Cambiar Tema" en la sección de Perfil
   - Hace clic para abrir modal

2. **Modal de Selección**
   - Muestra 6 botones de colores
   - Resalta el actual con borde azul

3. **Usuario Selecciona Color**
   - Se guarda en localStorage (`houston_theme`)
   - Se recarga la página automáticamente
   - Tema se aplica a TODA la web

4. **Persistencia**
   - El color se mantiene al cerrar/abrir pestaña
   - Se mantiene al ir a otras páginas
   - Se puede cambiar en cualquier momento

## Customización de Colores

Para agregar más colores, edita `assets/theme-manager.js`:

```javascript
const AVAILABLE_THEMES = {
  'dark': { name: '🌑 Negro', value: '#121212', bgVar: '--bg-void' },
  'darkred': { name: '🔴 Rojo Oscuro', value: '#1a0d0d', bgVar: '--bg-void' },
  // Agregar más aquí...
};
```

## Troubleshooting

### El tema no se aplica a todas las páginas
→ Asegúrate de que `theme-manager.js` está en TODAS las páginas

### El tema no persiste
→ Verifica que localStorage está permitido en el navegador

### Los colores no se ven bien
→ Ajusta los valores de color en `AVAILABLE_THEMES`

## Variables CSS Usadas

El sistema modifica estas variables CSS:

```css
--bg-void      /* Color principal del fondo */
--theme-color  /* Alias del color del tema */
```

Estas son usadas en todo el CSS de Houston RP.

---

**Estado:** ✅ Listo para Producción  
**Fecha:** 21 de Diciembre de 2026
