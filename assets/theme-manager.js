/**
 * THEME MANAGER - Sistema Global de Temas de Color
 * 
 * Permite a los usuarios seleccionar un color de fondo para toda la web
 * El color se guarda en localStorage y persiste entre sesiones
 * Se aplica a TODAS las páginas (mdt.html, index.html, dashboard.html, etc.)
 */

const AVAILABLE_THEMES = {
  'dark': {
    name: '🌑 Negro (Predeterminado)',
    value: '#121212',
    bgVar: '--bg-void'
  },
  'darkred': {
    name: '🔴 Rojo Oscuro',
    value: '#1a0d0d',
    bgVar: '--bg-void'
  },
  'darkpurple': {
    name: '🟣 Morado Oscuro',
    value: '#0d0a1a',
    bgVar: '--bg-void'
  },
  'darkblue': {
    name: '🔵 Azul Oscuro',
    value: '#0a0d1a',
    bgVar: '--bg-void'
  },
  'darkgreen': {
    name: '🟢 Verde Oscuro',
    value: '#0a1a0d',
    bgVar: '--bg-void'
  },
  'white': {
    name: '⚪ Blanco',
    value: '#f5f5f5',
    bgVar: '--bg-void'
  }
};

class ThemeManager {
  constructor() {
    this.currentTheme = this.loadTheme();
    this.applyTheme();
  }

  loadTheme() {
    try {
      const saved = localStorage.getItem('houston_theme');
      if (saved && AVAILABLE_THEMES[saved]) {
        return saved;
      }
    } catch (e) {
      console.warn('[Theme] Error loading theme:', e);
    }
    return 'dark'; // Tema por defecto
  }

  saveTheme(themeName) {
    try {
      if (AVAILABLE_THEMES[themeName]) {
        localStorage.setItem('houston_theme', themeName);
        this.currentTheme = themeName;
        return true;
      }
    } catch (e) {
      console.warn('[Theme] Error saving theme:', e);
    }
    return false;
  }

  applyTheme(themeName = null) {
    const theme = themeName || this.currentTheme;
    if (!AVAILABLE_THEMES[theme]) {
      console.warn('[Theme] Unknown theme:', theme);
      return false;
    }

    try {
      // Obtener el color del tema
      const themeData = AVAILABLE_THEMES[theme];
      const color = themeData.value;

      // Aplicar a document root (CSS variables)
      document.documentElement.style.setProperty('--bg-void', color);
      document.documentElement.style.setProperty('--theme-color', color);

      // Aplicar directamente a body para efectos más fuertes
      document.body.style.backgroundColor = color;

      // Aplicar a todos los elementos que tienen background específico
      const elements = document.querySelectorAll('[style*="background"], [class*="bg-"]');
      elements.forEach(el => {
        // Si el elemento tiene un background que sea #121212, cambiarlo al nuevo tema
        const computedBg = window.getComputedStyle(el).backgroundColor;
        if (computedBg === 'rgb(18, 18, 18)' || computedBg === '#121212') {
          el.style.backgroundColor = color;
        }
      });

      console.log(`[Theme] Applied theme: ${theme} (${color})`);
      this.currentTheme = theme;
      return true;
    } catch (e) {
      console.error('[Theme] Error applying theme:', e);
      return false;
    }
  }

  setTheme(themeName) {
    if (this.saveTheme(themeName)) {
      this.applyTheme(themeName);
      window.location.reload(); // Reload para aplicar completamente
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

// Aplicar tema al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  themeManager.applyTheme();
});

// Aplicar tema incluso antes de DOMContentLoaded
themeManager.applyTheme();
