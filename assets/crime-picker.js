// Crime Picker Modal - Selector de códigos penales tipo tableta
let crimePickerState = { crimes: {}, selected: [], maxItems: 10, onConfirm: null, type: 'fines' };

function initCrimePicker(crimesObj, type = 'fines', maxItems = 10) {
  crimePickerState.crimes = crimesObj;
  crimePickerState.type = type;
  crimePickerState.maxItems = maxItems;
  crimePickerState.selected = [];
}

function openCrimePicker(onConfirm, currentSelected = []) {
  crimePickerState.selected = [...currentSelected];
  crimePickerState.onConfirm = onConfirm;
  const modal = document.getElementById('crime-picker-modal');
  if (!modal) {
    console.error('Crime picker modal not found');
    return;
  }
  renderCrimePicker();
  modal.classList.add('active');
}

function closeCrimePicker() {
  const modal = document.getElementById('crime-picker-modal');
  if (modal) modal.classList.remove('active');
}

function renderCrimePicker() {
  const categories = [...new Set(Object.values(crimePickerState.crimes).map(c => c.cat))].sort();
  const catButtons = document.getElementById('crime-picker-cats');
  if (catButtons) {
    catButtons.innerHTML = categories.map((cat, idx) => `
      <button type="button" class="cat-btn ${idx === 0 ? 'active' : ''}" onclick="filterCrimesByCategory('${cat}')">${cat}</button>
    `).join('') + `<button type="button" class="cat-btn ${categories.length === 0 ? 'active' : ''}" onclick="filterCrimesByCategory('ALL')">Todos</button>`;
  }
  filterCrimesByCategory(categories[0] || 'ALL');
}

function filterCrimesByCategory(cat) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  event.target?.classList.add('active');
  
  const list = document.getElementById('crime-picker-list');
  if (!list) return;
  
  let filtered = Object.entries(crimePickerState.crimes);
  if (cat !== 'ALL') {
    filtered = filtered.filter(([_, c]) => c.cat === cat);
  }
  
  list.innerHTML = filtered.map(([code, c]) => {
    const isSelected = crimePickerState.selected.includes(code);
    const isArrestable = c.prison > 0;
    return `
      <div class="crime-item ${isSelected ? 'selected' : ''}" onclick="toggleCrimeSelect('${code}')">
        <div class="crime-left">
          <div class="crime-code">${code}</div>
          <div>
            <div class="crime-name">${c.name}</div>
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
    if (crimePickerState.selected.length < crimePickerState.maxItems) {
      crimePickerState.selected.push(code);
    } else {
      alert(`Máximo ${crimePickerState.maxItems} delitos permitidos`);
      return;
    }
  }
  renderCrimePicker();
  updateCrimePickerSummary();
}

function updateCrimePickerSummary() {
  const summary = document.getElementById('crime-picker-summary');
  if (summary) {
    const total = crimePickerState.selected.reduce((s, code) => s + (crimePickerState.crimes[code]?.fine || 0), 0);
    summary.textContent = `${crimePickerState.selected.length}/${crimePickerState.maxItems} delitos • Total: $${total.toLocaleString()}`;
  }
}

function confirmCrimePicker() {
  if (crimePickerState.onConfirm) {
    crimePickerState.onConfirm(crimePickerState.selected);
  }
  closeCrimePicker();
}
