/**
 * THEME MANAGER - Sistema de Cambio de Color GLOBAL
 * 
 * CAMBIA EL COLOR DE FONDO EN TODA LA WEB INMEDIATAMENTE
 * Se guarda en localStorage y persiste entre sesiones
 */

const AVAILABLE_THEMES = {
  'dark': { name: '🌑 Negro (Predeterminado)', value: '#121212' },
  'darkred': { name: '🔴 Rojo Oscuro', value: '#1a0d0d' },
  'darkpurple': { name: '🟣 Morado Oscuro', value: '#0d0a1a' },
  'darkblue': { name: '🔵 Azul Oscuro', value: '#0a0d1a' },
  'darkgreen': { name: '🟢 Verde Oscuro', value: '#0a1a0d' },
  'white': { name: '⚪ Blanco', value: '#f5f5f5' }
};

class ThemeManager {
  constructor() {
    this.currentTheme = this.loadTheme();
    this.ensureStyleTag();
    this.applyTheme(this.currentTheme);
    this.watchForChanges();
  }

  loadTheme() {
    try {
      const saved = localStorage.getItem('houston_theme');
      if (saved && AVAILABLE_THEMES[saved]) {
        return saved;
      }
    } catch (e) {
      console.warn('[THEME] Error loading:', e);
    }
    return 'dark';
  }

  saveTheme(themeName) {
    try {
      if (AVAILABLE_THEMES[themeName]) {
        localStorage.setItem('houston_theme', themeName);
        this.currentTheme = themeName;
        return true;
      }
    } catch (e) {
      console.warn('[THEME] Error saving:', e);
    }
    return false;
  }

  ensureStyleTag() {
    if (!document.getElementById('houston-theme-override')) {
      const style = document.createElement('style');
      style.id = 'houston-theme-override';
      style.textContent = '';
      document.head.appendChild(style);
    }
  }

  applyTheme(themeName = null) {
    const theme = themeName || this.currentTheme;
    if (!AVAILABLE_THEMES[theme]) {
      console.warn('[THEME] Unknown theme:', theme);
      return false;
    }

    const color = AVAILABLE_THEMES[theme].value;
    console.log(`[THEME] 🎨 Aplicando: ${theme} → ${color}`);

    try {
      // 1. CSS Variables en root
      const root = document.documentElement;
      root.style.setProperty('--bg-void', color, 'important');
      root.style.setProperty('--theme-color', color, 'important');
      root.style.setProperty('--bg-panel', color, 'important');

      // 2. Body
      document.body.style.backgroundColor = color;
      document.body.style.background = color;

      // 3. HTML
      document.documentElement.style.backgroundColor = color;

      // 4. Crear CSS !important que SIEMPRE gane
      const styleTag = document.getElementById('houston-theme-override');
      if (styleTag) {
        styleTag.textContent = `
          :root {
            --bg-void: ${color} !important;
            --theme-color: ${color} !important;
            --bg-panel: ${color} !important;
            --bg-card: ${color} !important;
            --bg-hover: ${color} !important;
          }
          html, body {
            background: ${color} !important;
            background-color: ${color} !important;
          }
          main, .main, .container, .page, .content {
            background: ${color} !important;
            background-color: ${color} !important;
          }
          [style*="background: #121212"],
          [style*="background:#121212"],
          [style*="background-color: #121212"],
          [style*="background-color:#121212"] {
            background: ${color} !important;
            background-color: ${color} !important;
          }
        `;
      }

      // 5. Cambiar todos los elementos que tengan #121212 en style inline
      const allElements = document.querySelectorAll('*');
      allElements.forEach(el => {
        const style = el.getAttribute('style');
        if (style && (style.includes('#121212') || style.includes('rgb(18, 18, 18)'))) {
          const newStyle = style
            .replace(/#121212/g, color)
            .replace(/rgb\(18,\s*18,\s*18\)/g, color);
          el.setAttribute('style', newStyle);
        }
      });

      this.currentTheme = theme;
      console.log(`[THEME] ✅ Tema aplicado correctamente`);
      return true;
    } catch (e) {
      console.error('[THEME] Error applying:', e);
      return false;
    }
  }

  watchForChanges() {
    // Re-aplicar tema cuando hay cambios en el DOM
    const observer = new MutationObserver(() => {
      // Cada 500ms, asegurarse de que el tema está aplicado
      this.applyTheme(this.currentTheme);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      subtree: true,
      childList: true
    });
  }

  setTheme(themeName) {
    if (this.saveTheme(themeName)) {
      this.applyTheme(themeName);
      return true;
    }
    return false;
  }

  getAvailableThemes() {
    return Object.entries(AVAILABLE_THEMES).map(([key, data]) => ({
      key,
      ...data
    }));
  }

  getCurrentThemeName() {
    return this.currentTheme;
  }

  getCurrentThemeData() {
    return AVAILABLE_THEMES[this.currentTheme];
  }
}

// Crear instancia global
const themeManager = new ThemeManager();
window.themeManager = themeManager;

// Aplicar tema inmediatamente
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    themeManager.applyTheme();
  });
} else {
  themeManager.applyTheme();
}

// Aplicar cada 1 segundo para asegurar que persiste
setInterval(() => {
  if (themeManager && themeManager.currentTheme !== 'dark') {
    themeManager.applyTheme();
  }
}, 1000);
