// Crime Picker Modal - Selector de códigos penales tipo tableta
// VERSIÓN 2: Completamente refactorizada y robusta

let crimePickerState = {
  crimes: {},
  selected: [],
  maxItems: 999, // Sin límite práctico
  onConfirm: null,
  type: 'fines',
  currentCategory: 'ALL'
};

function initCrimePicker(crimesObj, type = 'fines', maxItems = 999) {
  crimePickerState.crimes = crimesObj || {};
  crimePickerState.type = type;
  crimePickerState.maxItems = maxItems;
  crimePickerState.selected = [];
  crimePickerState.currentCategory = 'ALL';
}

function openCrimePicker(onConfirm, currentSelected = []) {
  if (!onConfirm || typeof onConfirm !== 'function') {
    console.error('openCrimePicker: callback no es una función', onConfirm);
    return;
  }
  
  crimePickerState.selected = Array.isArray(currentSelected) ? [...currentSelected] : [];
  crimePickerState.onConfirm = onConfirm;
  crimePickerState.currentCategory = 'ALL';
  
  const modal = document.getElementById('crime-picker-modal');
  if (!modal) {
    console.error('Crime picker modal not found');
    return;
  }
  
  renderCrimePicker();
  modal.classList.add('active');
  modal.style.display = 'flex';
}

function closeCrimePicker() {
  const modal = document.getElementById('crime-picker-modal');
  if (modal) {
    modal.classList.remove('active');
    modal.style.display = 'none';
  }
}

function renderCrimePicker() {
  const categories = [...new Set(Object.values(crimePickerState.crimes).map(c => c.cat || 'Sin categoría'))].sort();
  
  const catButtons = document.getElementById('crime-picker-cats');
  if (catButtons) {
    catButtons.innerHTML = `
      <button type="button" class="cat-btn ${crimePickerState.currentCategory === 'ALL' ? 'active' : ''}" onclick="filterCrimesByCategory('ALL')">Todos</button>
      ${categories.map(cat => `
        <button type="button" class="cat-btn ${crimePickerState.currentCategory === cat ? 'active' : ''}" onclick="filterCrimesByCategory('${cat.replace(/'/g, "\\'")}')">${cat}</button>
      `).join('')}
    `;
  }
  
  filterCrimesByCategory(crimePickerState.currentCategory);
  updateCrimePickerSummary();
}

function filterCrimesByCategory(cat) {
  crimePickerState.currentCategory = cat;
  
  // Marcar el botón activo
  document.querySelectorAll('.cat-btn').forEach(b => {
    b.classList.remove('active');
  });
  const activeBtn = document.querySelector(`.cat-btn[onclick*="'${cat}'"]`) || 
                     document.querySelector(`.cat-btn[onclick="filterCrimesByCategory('${cat}')"]`);
  if (activeBtn) activeBtn.classList.add('active');
  else if (cat === 'ALL') document.querySelector('.cat-btn')?.classList.add('active');
  
  const list = document.getElementById('crime-picker-list');
  if (!list) return;
  
  let filtered = Object.entries(crimePickerState.crimes);
  if (cat !== 'ALL') {
    filtered = filtered.filter(([_, c]) => (c.cat || 'Sin categoría') === cat);
  }
  
  if (filtered.length === 0) {
    list.innerHTML = '<div style="padding:20px;text-align:center;color:#8a93a7;">Sin delitos en esta categoría</div>';
    return;
  }
  
  list.innerHTML = filtered.map(([code, c]) => {
    const isSelected = crimePickerState.selected.includes(code);
    const isArrestable = c.prison > 0;
    return `
      <div class="crime-item ${isSelected ? 'selected' : ''}" data-code="${code}" onclick="toggleCrimeSelect('${code}')">
        <div class="crime-left">
          <div class="crime-code">${code}</div>
          <div>
            <div class="crime-name">${c.name || 'Sin nombre'}</div>
            ${c.desc ? `<div class="crime-desc">${c.desc}</div>` : ''}
          </div>
        </div>
        <div class="crime-right">
          ${isArrestable ? `<span class="arrest-badge">🚨 Arrestable</span>` : ''}
          <input type="checkbox" ${isSelected ? 'checked' : ''} onclick="event.stopPropagation()">
        </div>
      </div>
    `;
  }).join('');
}

function toggleCrimeSelect(code) {
  const idx = crimePickerState.selected.indexOf(code);
  if (idx > -1) {
    crimePickerState.selected.splice(idx, 1);
  } else {
    crimePickerState.selected.push(code);
  }
  
  // Actualizar UI sin re-renderizar toda la lista
  const item = document.querySelector(`[data-code="${code}"]`);
  if (item) {
    item.classList.toggle('selected');
    const checkbox = item.querySelector('input[type="checkbox"]');
    if (checkbox) checkbox.checked = !checkbox.checked;
  }
  
  updateCrimePickerSummary();
}

function updateCrimePickerSummary() {
  const summary = document.getElementById('crime-picker-summary');
  if (summary) {
    const total = crimePickerState.selected.reduce((s, code) => s + (crimePickerState.crimes[code]?.fine || 0), 0);
    summary.textContent = `${crimePickerState.selected.length} delitos seleccionados • Total: $${total.toLocaleString()}`;
  }
}

function confirmCrimePicker() {
  console.log('[crime-picker] confirmCrimePicker() ejecutándose', {
    selected: crimePickerState.selected,
    onConfirm: typeof crimePickerState.onConfirm
  });
  
  if (!crimePickerState.onConfirm || typeof crimePickerState.onConfirm !== 'function') {
    console.error('[crime-picker] onConfirm no es función:', crimePickerState.onConfirm);
    alert('Error: callback no definido');
    return;
  }
  
  try {
    crimePickerState.onConfirm([...crimePickerState.selected]);
    console.log('[crime-picker] callback ejecutado exitosamente');
    closeCrimePicker();
  } catch (e) {
    console.error('[crime-picker] error en callback:', e);
    alert('Error al confirmar: ' + e.message);
  }
}

// Permitir cerrar con ESC
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeCrimePicker();
});

// Cerrar al hacer click fuera del modal
document.addEventListener('click', function(e) {
  const modal = document.getElementById('crime-picker-modal');
  if (!modal) return;
  if (e.target === modal) closeCrimePicker();
});
