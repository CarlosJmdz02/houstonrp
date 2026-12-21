/**
 * THEME MANAGER - Sistema Global de Temas de Color
 * 
 * Cambia el color de fondo de TODA la web en tiempo real
 * Se guarda en localStorage y persiste entre sesiones
 */

const AVAILABLE_THEMES = {
  'dark': {
    name: '🌑 Negro (Predeterminado)',
    value: '#121212',
  },
  'darkred': {
    name: '🔴 Rojo Oscuro',
    value: '#1a0d0d',
  },
  'darkpurple': {
    name: '🟣 Morado Oscuro',
    value: '#0d0a1a',
  },
  'darkblue': {
    name: '🔵 Azul Oscuro',
    value: '#0a0d1a',
  },
  'darkgreen': {
    name: '🟢 Verde Oscuro',
    value: '#0a1a0d',
  },
  'white': {
    name: '⚪ Blanco',
    value: '#f5f5f5',
  }
};

class ThemeManager {
  constructor() {
    this.currentTheme = this.loadTheme();
    this.applyTheme(this.currentTheme);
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
      const themeData = AVAILABLE_THEMES[theme];
      const color = themeData.value;

      console.log(`[Theme] Applying theme: ${theme} → ${color}`);

      // 1. Aplicar a CSS variables en root
      const root = document.documentElement;
      root.style.setProperty('--bg-void', color);
      root.style.setProperty('--theme-color', color);

      // 2. Aplicar a body background
      document.body.style.backgroundColor = color;
      document.body.style.background = color;

      // 3. Aplicar a head (si existe)
      const head = document.head;
      if (head) {
        head.style.backgroundColor = color;
      }

      // 4. Aplicar a main/article/section que tengan bg #121212
      const updateElement = (el) => {
        if (!el) return;
        
        // Verificar computed background
        const computed = window.getComputedStyle(el);
        const bgColor = computed.backgroundColor;
        
        // Si es #121212 (rgb(18, 18, 18)), cambiar
        if (bgColor === 'rgb(18, 18, 18)' || bgColor === '#121212') {
          el.style.backgroundColor = color;
          el.style.background = color;
        }
        
        // Si tiene atributo style con #121212
        if (el.style.backgroundColor === 'rgb(18, 18, 18)') {
          el.style.backgroundColor = color;
        }
        if (el.getAttribute('style') && el.getAttribute('style').includes('#121212')) {
          const newStyle = el.getAttribute('style').replace(/#121212/g, color);
          el.setAttribute('style', newStyle);
        }
      };

      // Aplicar a elementos principales
      const selectors = [
        'body', 'main', 'article', 'section', '.container', 
        '.page', '.content', '.wrapper', '.tablet-main', 
        '.panel', '.dashboard', '#main', '[class*="bg-"]'
      ];

      selectors.forEach(selector => {
        try {
          const elements = document.querySelectorAll(selector);
          elements.forEach(updateElement);
        } catch (e) {
          // Ignorar selectores inválidos
        }
      });

      // 5. Crear/actualizar <style> tag para override global
      let styleTag = document.getElementById('theme-style-override');
      if (!styleTag) {
        styleTag = document.createElement('style');
        styleTag.id = 'theme-style-override';
        document.head.appendChild(styleTag);
      }

      styleTag.textContent = `
        :root { --bg-void: ${color} !important; --theme-color: ${color} !important; }
        body { background: ${color} !important; background-color: ${color} !important; }
        body::before { background-color: ${color} !important; }
        main { background: ${color} !important; }
        .tablet-main { background: ${color} !important; }
        .container { background: ${color} !important; }
        [style*="#121212"] { background-color: ${color} !important; background: ${color} !important; }
      `;

      this.currentTheme = theme;
      console.log(`[Theme] ✓ Theme applied successfully`);
      return true;
    } catch (e) {
      console.error('[Theme] Error applying theme:', e);
      return false;
    }
  }

  setTheme(themeName) {
    if (this.saveTheme(themeName)) {
      this.applyTheme(themeName);
      // NO reload - cambio en tiempo real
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

// Re-aplicar cuando hay cambios de contenido
const observer = new MutationObserver(() => {
  // Aplicar tema cada vez que hay cambios en el DOM
  themeManager.applyTheme();
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ['style']
});
