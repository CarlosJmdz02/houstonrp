// Crime Picker Modal - Reutilizable para Fines y Arrests
// Uso: initCrimePicker(CRIMES, 'fines', 10)

function initCrimePicker(crimesObj, pageType, maxSelection = 10) {
  window.selectedCrimes = window.selectedCrimes || {};
  window.selectedCrimes[pageType] = [];
  window.currentCrimeFilter = 'todos';
  
  // Crear modal HTML
  const modalHtml = `
    <div id="crime-picker-modal-${pageType}" class="crime-picker-modal">
      <div class="crime-picker-overlay" onclick="closeCrimePicker('${pageType}')"></div>
      <div class="crime-picker-container">
        <div class="crime-picker-header">
          <h2>Seleccionar Código Penal</h2>
          <button class="crime-picker-close" onclick="closeCrimePicker('${pageType}')">✕</button>
        </div>
        
        <div class="crime-picker-categories">
          <button class="crime-cat-btn active" onclick="filterCrimes('${pageType}', 'todos')">Todas</button>
          <button class="crime-cat-btn" onclick="filterCrimes('${pageType}', 'Homicidio')">Homicidio</button>
          <button class="crime-cat-btn" onclick="filterCrimes('${pageType}', 'Contra la Justicia')">Justicia</button>
          <button class="crime-cat-btn" onclick="filterCrimes('${pageType}', 'Armas')">Armas</button>
          <button class="crime-cat-btn" onclick="filterCrimes('${pageType}', 'Robo')">Robo</button>
          <button class="crime-cat-btn" onclick="filterCrimes('${pageType}', 'Drogas')">Drogas</button>
          <button class="crime-cat-btn" onclick="filterCrimes('${pageType}', 'Tránsito')">Tránsito</button>
          <button class="crime-cat-btn" onclick="filterCrimes('${pageType}', 'Fraude')">Fraude</button>
          <button class="crime-cat-btn" onclick="filterCrimes('${pageType}', 'Terrorismo')">Terrorismo</button>
          <button class="crime-cat-btn" onclick="filterCrimes('${pageType}', 'Otros')">Otros</button>
        </div>
        
        <div class="crime-picker-search">
          <input type="text" id="crime-search-${pageType}" placeholder="🔍 Buscar por código..." class="crime-search-input" onkeyup="filterCrimes('${pageType}', null)">
        </div>
        
        <div class="crime-picker-list" id="crime-list-${pageType}">
          <!-- Generado dinámicamente -->
        </div>
        
        <div class="crime-picker-footer">
          <span class="crime-count">Seleccionados: <strong id="crime-count-${pageType}">0</strong>/${maxSelection}</span>
          <button class="btn btn-primary" onclick="closeCrimePicker('${pageType}')">Listo</button>
        </div>
      </div>
    </div>
  `;
  
  // Inyectar modal en el body
  if (!document.getElementById(`crime-picker-modal-${pageType}`)) {
    const div = document.createElement('div');
    div.innerHTML = modalHtml;
    document.body.appendChild(div.firstElementChild);
  }
  
  // Renderizar lista de crímenes
  renderCrimeList(pageType, crimesObj);
}

function openCrimePicker(pageType) {
  const modal = document.getElementById(`crime-picker-modal-${pageType}`);
  if (modal) modal.classList.add('active');
}

function closeCrimePicker(pageType) {
  const modal = document.getElementById(`crime-picker-modal-${pageType}`);
  if (modal) modal.classList.remove('active');
  updateCrimeDisplay(pageType);
  
  // Llamar a funciones de actualización específicas de la página
  if (pageType === 'fines' && typeof updateFines === 'function') {
    updateFines();
    if (typeof renderFineCrimeList === 'function') renderFineCrimeList();
  } else if (pageType === 'arrests' && typeof updateArrestCrimes === 'function') {
    updateArrestCrimes();
    if (typeof renderArrestCrimeList === 'function') renderArrestCrimeList();
  }
}

function filterCrimes(pageType, category) {
  window.currentCrimeFilter = category || 'todos';
  
  // Si es búsqueda, actualizar desde input
  if (!category) {
    const searchInput = document.getElementById(`crime-search-${pageType}`);
    if (searchInput && searchInput.value) {
      renderCrimeList(pageType, window.allCrimesData[pageType], searchInput.value);
      return;
    }
  }
  
  // Actualizar botones de categoría
  document.querySelectorAll(`#crime-picker-modal-${pageType} .crime-cat-btn`).forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Encontrar y activar el botón clicado
  const buttons = document.querySelectorAll(`#crime-picker-modal-${pageType} .crime-cat-btn`);
  buttons.forEach(btn => {
    if (btn.textContent.includes(category === 'todos' ? 'Todas' : category)) {
      btn.classList.add('active');
    }
  });
  
  renderCrimeList(pageType, window.allCrimesData[pageType]);
}

function renderCrimeList(pageType, crimesObj, searchTerm = '') {
  window.allCrimesData = window.allCrimesData || {};
  window.allCrimesData[pageType] = crimesObj;
  
  const list = document.getElementById(`crime-list-${pageType}`);
  if (!list) return;
  
  let html = '';
  const filter = window.currentCrimeFilter || 'todos';
  
  Object.entries(crimesObj).forEach(([code, crime]) => {
    // Filtrar por categoría
    if (filter !== 'todos' && crime.cat !== filter) return;
    
    // Filtrar por búsqueda
    if (searchTerm && !code.includes(searchTerm.toUpperCase()) && !crime.name.toLowerCase().includes(searchTerm.toLowerCase())) return;
    
    const isArrestable = crime.prison > 0 ? '🚨 Arrestable' : '⚠️ Solo multa';
    const isSelected = window.selectedCrimes[pageType]?.includes(code);
    const selectedClass = isSelected ? 'selected' : '';
    
    html += `
      <div class="crime-item ${selectedClass}" onclick="toggleCrime('${pageType}', '${code}', 10)">
        <div class="crime-item-left">
          <div class="crime-code">${code}</div>
          <div class="crime-info">
            <div class="crime-name">${crime.name}</div>
            <div class="crime-desc">${crime.desc || crime.cat}</div>
            <div class="crime-penalty">
              ${crime.prison > 0 ? `<span class="penalty-prison">🔒 ${crime.prison}m</span>` : ''}
              ${crime.fine > 0 ? `<span class="penalty-fine">💵 $${crime.fine.toLocaleString()}</span>` : ''}
              <span class="penalty-type">${isArrestable}</span>
            </div>
          </div>
        </div>
        <div class="crime-item-checkbox">
          ${isSelected ? '✓' : ''}
        </div>
      </div>
    `;
  });
  
  list.innerHTML = html || '<div style="padding:20px;text-align:center;color:var(--text-dim);">No se encontraron delitos</div>';
}

function toggleCrime(pageType, code, maxSelection) {
  if (!window.selectedCrimes[pageType]) {
    window.selectedCrimes[pageType] = [];
  }
  
  const idx = window.selectedCrimes[pageType].indexOf(code);
  if (idx > -1) {
    window.selectedCrimes[pageType].splice(idx, 1);
  } else {
    if (window.selectedCrimes[pageType].length < maxSelection) {
      window.selectedCrimes[pageType].push(code);
    } else {
      showToast(`⚠️ Máximo ${maxSelection} delitos permitidos`, true);
      return;
    }
  }
  
  renderCrimeList(pageType, window.allCrimesData[pageType]);
  updateCrimeCount(pageType, maxSelection);
}

function updateCrimeCount(pageType, maxSelection) {
  const countEl = document.getElementById(`crime-count-${pageType}`);
  if (countEl) {
    countEl.textContent = window.selectedCrimes[pageType]?.length || 0;
  }
}

function updateCrimeDisplay(pageType) {
  // Esta función debe ser personalizada por cada página
  if (pageType === 'fines') {
    selectedFineCrimes.length = 0;
    window.selectedCrimes.fines.forEach(c => selectedFineCrimes.push(c));
    updateFines?.();
  } else if (pageType === 'arrests') {
    selectedArrestCrimes.length = 0;
    window.selectedCrimes.arrests.forEach(c => selectedArrestCrimes.push(c));
    updateArrestCrimes?.();
  }
}

// CSS para el modal (inyectar si no existe)
function injectCrimePickerStyles() {
  if (document.getElementById('crime-picker-styles')) return;
  
  const style = document.createElement('style');
  style.id = 'crime-picker-styles';
  style.textContent = `
    .crime-picker-modal {
      display: none;
      position: fixed; inset: 0; z-index: 500;
    }
    
    .crime-picker-modal.active {
      display: flex;
    }
    
    .crime-picker-overlay {
      position: absolute; inset: 0;
      background: rgba(0,0,0,0.6); backdrop-filter: blur(4px);
      cursor: pointer;
    }
    
    .crime-picker-container {
      position: relative; z-index: 1;
      margin: auto; width: 95vw; max-width: 900px;
      height: 85vh; max-height: 800px;
      background: var(--bg-panel, #131d2f);
      border: 1px solid var(--border, #263552);
      border-radius: 16px;
      display: flex; flex-direction: column;
      box-shadow: 0 20px 60px rgba(0,0,0,0.5);
    }
    
    .crime-picker-header {
      display: flex; justify-content: space-between; align-items: center;
      padding: 20px 24px; border-bottom: 1px solid var(--border, #263552);
      flex-shrink: 0;
    }
    
    .crime-picker-header h2 {
      font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 20px;
      color: var(--text-primary, #e4e7ee); margin: 0;
    }
    
    .crime-picker-close {
      width: 32px; height: 32px; border: none; background: transparent;
      color: var(--text-secondary, #8a93a7); font-size: 20px; cursor: pointer;
      border-radius: 6px; transition: all 0.2s;
    }
    
    .crime-picker-close:hover {
      background: rgba(255,255,255,0.1); color: var(--text-primary, #e4e7ee);
    }
    
    .crime-picker-categories {
      display: flex; gap: 8px; padding: 12px 24px; overflow-x: auto;
      border-bottom: 1px solid var(--border, #263552);
      flex-shrink: 0;
    }
    
    .crime-cat-btn {
      padding: 8px 14px; border: 1px solid var(--border, #263552);
      background: var(--bg-card, #17223a); color: var(--text-secondary, #8a93a7);
      border-radius: 6px; font-size: 12px; font-weight: 600;
      cursor: pointer; transition: all 0.2s; white-space: nowrap;
      font-family: 'Rajdhani', sans-serif;
    }
    
    .crime-cat-btn:hover {
      background: var(--bg-hover, #1f304f); border-color: var(--accent-cyan, #3b6fb6);
    }
    
    .crime-cat-btn.active {
      background: var(--accent-cyan, #3b6fb6); color: white; border-color: var(--accent-cyan, #3b6fb6);
    }
    
    .crime-picker-search {
      padding: 12px 24px; flex-shrink: 0;
    }
    
    .crime-search-input {
      width: 100%; padding: 10px 14px; border: 1px solid var(--border, #263552);
      background: var(--bg-card, #17223a); color: var(--text-primary, #e4e7ee);
      border-radius: 8px; font-size: 13px; font-family: 'Inter', sans-serif;
      outline: none; transition: all 0.2s;
    }
    
    .crime-search-input:focus {
      border-color: var(--accent-cyan, #3b6fb6); box-shadow: 0 0 0 3px rgba(59,111,182,0.12);
    }
    
    .crime-picker-list {
      flex: 1; overflow-y: auto; padding: 12px 24px;
      display: flex; flex-direction: column; gap: 8px;
    }
    
    .crime-item {
      display: flex; justify-content: space-between; align-items: flex-start;
      padding: 12px 14px; background: var(--bg-card, #17223a);
      border: 1px solid var(--border, #263552); border-radius: 8px;
      cursor: pointer; transition: all 0.2s;
    }
    
    .crime-item:hover {
      background: var(--bg-hover, #1f304f); border-color: var(--accent-cyan, #3b6fb6);
    }
    
    .crime-item.selected {
      background: rgba(59,111,182,0.2); border-color: var(--accent-cyan, #3b6fb6);
    }
    
    .crime-item-left {
      flex: 1; min-width: 0;
    }
    
    .crime-code {
      font-family: 'JetBrains Mono', monospace; font-size: 11px;
      color: var(--accent-cyan, #3b6fb6); font-weight: 700;
      margin-bottom: 4px;
    }
    
    .crime-name {
      font-size: 13px; color: var(--text-primary, #e4e7ee); font-weight: 600;
      margin-bottom: 2px;
    }
    
    .crime-desc {
      font-size: 11px; color: var(--text-dim, #4c5a72);
      margin-bottom: 6px; line-height: 1.3;
    }
    
    .crime-penalty {
      display: flex; gap: 8px; flex-wrap: wrap;
    }
    
    .penalty-prison, .penalty-fine, .penalty-type {
      font-size: 10px; padding: 2px 6px; border-radius: 4px;
      font-family: 'JetBrains Mono', monospace;
    }
    
    .penalty-prison {
      background: rgba(74,204,143,0.15); color: #4acf8f;
    }
    
    .penalty-fine {
      background: rgba(230,168,104,0.15); color: #e6a868;
    }
    
    .penalty-type {
      background: rgba(229,72,80,0.15); color: #e54850;
    }
    
    .crime-item-checkbox {
      width: 24px; height: 24px; display: flex; align-items: center; justify-content: center;
      background: rgba(59,111,182,0.1); border: 1px solid var(--accent-cyan, #3b6fb6);
      border-radius: 6px; color: var(--accent-cyan, #3b6fb6); font-weight: 700;
      flex-shrink: 0;
    }
    
    .crime-picker-footer {
      display: flex; justify-content: space-between; align-items: center;
      padding: 16px 24px; border-top: 1px solid var(--border, #263552);
      flex-shrink: 0;
    }
    
    .crime-count {
      font-size: 13px; color: var(--text-secondary, #8a93a7);
    }
    
    .crime-picker-footer .btn {
      padding: 10px 20px; font-size: 12px;
    }
    
    @media (max-width: 768px) {
      .crime-picker-container {
        width: 98vw; height: 90vh;
      }
      .crime-picker-categories {
        flex-wrap: wrap;
      }
    }
  `;
  document.head.appendChild(style);
}

// Inyectar estilos al cargar
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectCrimePickerStyles);
} else {
  injectCrimePickerStyles();
}
