/**
 * MARKETPLACE REDESIGN - Properties System
 * Maneja propiedades, compra/renta, y mis casas
 */

const $ = id => document.getElementById(id);

// ========== PROPIEDADES DE HOUSTON RP ==========
// Se cargan desde images/propiedades/1 hasta 11
const PROPERTIES = [
  {
    id: 1,
    name: "Casa Downtown Premium",
    price: 250000,
    zone: "Downtown",
    address: "Colonial Drive 6001",
    type: "Residencial",
    images: ['images/propiedades/1/01.png', 'images/propiedades/1/02.png', 'images/propiedades/1/03.png'],
  },
  {
    id: 2,
    name: "Villa Familiar Suburbs",
    price: 380000,
    zone: "Suburbs",
    address: "Franklin Court 7061",
    type: "Residencial",
    images: ['images/propiedades/1/04.png', 'images/propiedades/1/05.png'],
  },
  {
    id: 3,
    name: "Penthouse Moderno",
    price: 650000,
    zone: "Downtown",
    address: "Vine Street 5063",
    type: "Lujo",
    images: ['images/propiedades/1/06.png', 'images/propiedades/1/07.png', 'images/propiedades/1/08.png'],
  },
  {
    id: 4,
    name: "Casa Colonial",
    price: 420000,
    zone: "Historic District",
    address: "Terrace Drive 1109",
    type: "Residencial",
    images: ['images/propiedades/1/09.png', 'images/propiedades/1/10.png'],
  },
  {
    id: 5,
    name: "Apartamento Céntrico",
    price: 180000,
    zone: "Downtown",
    address: "Vine Street 5044",
    type: "Apartamento",
    images: ['images/propiedades/2/11.png', 'images/propiedades/2/12.png'],
  },
  {
    id: 6,
    name: "Casa de Campo",
    price: 220000,
    zone: "Rural",
    address: "Franklin Court 7053",
    type: "Residencial",
    images: ['images/propiedades/2/13.png', 'images/propiedades/2/14.png', 'images/propiedades/2/15.png'],
  },
  {
    id: 7,
    name: "Loft Industrial",
    price: 320000,
    zone: "Downtown",
    address: "Lee Street 5042",
    type: "Loft",
    images: ['images/propiedades/2/16.png', 'images/propiedades/2/17.png'],
  },
  {
    id: 8,
    name: "Villa Beachfront",
    price: 580000,
    zone: "Beachfront",
    address: "Terrace Drive 11031",
    type: "Lujo",
    images: ['images/propiedades/2/18.png', 'images/propiedades/2/19.png', 'images/propiedades/2/20.png'],
  },
  {
    id: 9,
    name: "Casa Familiar",
    price: 290000,
    zone: "Suburbs",
    address: "Gibson Lane 5022",
    type: "Residencial",
    images: ['images/propiedades/3/21.png', 'images/propiedades/3/22.png'],
  },
  {
    id: 10,
    name: "Studio Moderno",
    price: 150000,
    zone: "Downtown",
    address: "Franklin Court 7094",
    type: "Apartamento",
    images: ['images/propiedades/3/23.png', 'images/propiedades/3/24.png'],
  },
  {
    id: 11,
    name: "Mansión de Lujo",
    price: 850000,
    zone: "Elite District",
    address: "Academy Place 7002",
    type: "Mansión",
    images: ['images/propiedades/3/25.png', 'images/propiedades/3/27.png', 'images/propiedades/3/28.png'],
  }
];

// ========== ESTADO GLOBAL ==========
let currentModalProperty = null;
let currentImageIndex = 0;
let userProperties = []; // Propiedades del usuario
let currentBalance = 0;

// ========== FUNCIONES DE NAVEGACIÓN ==========

function showHome() {
  document.getElementById('home-section').style.display = 'flex';
  document.getElementById('casas-section').style.display = 'none';
  document.getElementById('mis-casas-section').style.display = 'none';
  document.getElementById('tiendas-section').style.display = 'none';
  document.getElementById('trabajos-section').style.display = 'none';
  document.getElementById('carros-section').style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showCategory(type) {
  document.getElementById('home-section').style.display = 'none';
  document.getElementById('casas-section').style.display = type === 'casas' ? 'block' : 'none';
  document.getElementById('mis-casas-section').style.display = type === 'mis-casas' ? 'block' : 'none';
  document.getElementById('tiendas-section').style.display = type === 'tiendas' ? 'block' : 'none';
  document.getElementById('trabajos-section').style.display = type === 'trabajos' ? 'block' : 'none';
  document.getElementById('carros-section').style.display = type === 'carros' ? 'block' : 'none';
  
  if (type === 'casas') {
    renderProperties();
  } else if (type === 'mis-casas') {
    renderMyProperties();
  }
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========== RENDERIZADO DE PROPIEDADES DISPONIBLES ==========

function renderProperties() {
  const grid = $('grid-casas');
  if (!grid) return;

  const count = $('count-casas');
  const availableCount = PROPERTIES.filter(p => !userProperties.find(up => up.id === p.id)).length;
  if (count) count.textContent = `${availableCount} propiedades disponibles`;

  grid.innerHTML = PROPERTIES
    .filter(p => !userProperties.find(up => up.id === p.id))
    .map(prop => `
      <div class="prop-card">
        <div class="prop-image">
          <div style="width:100%;height:100%;position:relative;overflow:hidden;">
            <img src="${prop.images[0]}" alt="${prop.name}" style="width:100%;height:100%;object-fit:cover;">
            <div style="position:absolute;top:12px;left:12px;z-index:5;">
              <span class="prop-status available">DISPONIBLE</span>
            </div>
          </div>
        </div>
        <div class="prop-body">
          <div class="prop-price">$${prop.price.toLocaleString()}</div>
          <div class="prop-address">${prop.name}</div>
          <div class="prop-zone">
            <span class="pin">📍</span> ${prop.zone}
          </div>
          <button class="btn-view" data-id="${prop.id}" onclick="openPropertyModal(${prop.id})">
            Ver Detalles
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9,18 15,12 9,6"></polyline>
            </svg>
          </button>
        </div>
      </div>
    `).join('');
}

// ========== RENDERIZADO DE MIS PROPIEDADES ==========

function renderMyProperties() {
  const grid = $('grid-mis-casas');
  const countEl = $('count-mis-casas');
  
  if (!grid) {
    // Si no existe la sección, crearla primero
    return;
  }

  if (countEl) countEl.textContent = `${userProperties.length} propiedades`;

  if (userProperties.length === 0) {
    grid.innerHTML = `
      <div class="empty-message" style="grid-column: 1/-1;">
        <div class="empty-icon">🏠</div>
        <h3>No tienes propiedades aún</h3>
        <p>¡Compra una casa en la sección "Casas en Venta" para comenzar!</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = userProperties.map(prop => `
    <div class="prop-card">
      <div class="prop-image">
        <div style="width:100%;height:100%;position:relative;overflow:hidden;">
          <img src="${prop.images[0]}" alt="${prop.name}" style="width:100%;height:100%;object-fit:cover;">
          <div style="position:absolute;top:12px;left:12px;z-index:5;">
            <span class="prop-status available">PROPIA</span>
          </div>
        </div>
      </div>
      <div class="prop-body">
        <div class="prop-price">$${prop.price.toLocaleString()}</div>
        <div class="prop-address">${prop.name}</div>
        <div class="prop-zone">
          <span class="pin">📍</span> ${prop.zone}
        </div>
        <button class="btn-view btn-sell" onclick="openSellModal(${prop.id})">
          Vender Propiedad
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9,18 15,12 9,6"></polyline>
          </svg>
        </button>
      </div>
    </div>
  `).join('');
}

// ========== MODAL DE COMPRA ==========

function openPropertyModal(id) {
  const prop = PROPERTIES.find(p => p.id === id);
  if (!prop) return;

  currentModalProperty = prop;
  currentImageIndex = 0;

  const modal = $('modal-overlay');
  if (!modal) return;

  updateModalCarousel();
  
  const modalPrice = $('modal-price');
  const modalAddress = $('modal-address');

  modalPrice.textContent = `$${prop.price.toLocaleString()}`;
  modalAddress.textContent = prop.name;

  const detailItems = document.querySelectorAll('.modal-detail-value');
  if (detailItems[0]) detailItems[0].textContent = prop.type;
  if (detailItems[1]) detailItems[1].textContent = prop.address;
  if (detailItems[2]) detailItems[2].textContent = 'Disponible';

  // Actualizar balance
  const balanceEl = $('modal-balance');
  if (balanceEl) {
    balanceEl.textContent = hrpFormatBalance(currentBalance);
    balanceEl.classList.toggle('insufficient', currentBalance < prop.price);
  }

  // Limpiar nota de venta
  const sellNote = $('modal-sell-note');
  if (sellNote) sellNote.innerHTML = '';

  // Actualizar botón de compra
  const buyBtn = $('modal-buy');
  if (buyBtn) {
    buyBtn.textContent = '';
    buyBtn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 11h14"/><path d="M12 4v14"/></svg>
      Comprar por ${hrpFormatBalance(prop.price)}
    `;
    buyBtn.onclick = () => buyProperty(prop.id);
    buyBtn.disabled = currentBalance < prop.price;
  }

  modal.classList.add('open');
}

// ========== MODAL DE VENTA ==========

function openSellModal(id) {
  const prop = userProperties.find(p => p.id === id);
  if (!prop) return;

  currentModalProperty = prop;
  currentImageIndex = 0;

  const modal = $('modal-overlay');
  if (!modal) return;

  updateModalCarousel();
  
  const modalPrice = $('modal-price');
  const modalAddress = $('modal-address');

  const sellPrice = Math.floor(prop.price * 0.75);
  modalPrice.textContent = `$${sellPrice.toLocaleString()}`;
  modalAddress.textContent = prop.name;

  const detailItems = document.querySelectorAll('.modal-detail-value');
  if (detailItems[0]) detailItems[0].textContent = prop.type;
  if (detailItems[1]) detailItems[1].textContent = prop.address;
  if (detailItems[2]) detailItems[2].textContent = 'Tu Propiedad';

  const balanceEl = $('modal-balance');
  if (balanceEl) {
    balanceEl.textContent = hrpFormatBalance(currentBalance);
    balanceEl.classList.remove('insufficient');
  }

  const sellNote = $('modal-sell-note');
  if (sellNote) {
    sellNote.innerHTML = `<strong>Nota:</strong> Venderás esta propiedad por $${sellPrice.toLocaleString()} (75% del precio de compra)`;
  }

  const buyBtn = $('modal-buy');
  if (buyBtn) {
    buyBtn.classList.add('sell');
    buyBtn.textContent = '';
    buyBtn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 11h14"/><path d="M12 4v14"/></svg>
      Vender por ${hrpFormatBalance(sellPrice)}
    `;
    buyBtn.onclick = () => sellProperty(prop.id);
    buyBtn.disabled = false;
  }

  modal.classList.add('open');
}

function updateModalCarousel() {
  const prop = currentModalProperty;
  if (!prop) return;

  const modalTrack = $('modal-track');
  const modalDots = $('modal-dots');
  const prevBtn = $('modal-prev');
  const nextBtn = $('modal-next');

  if (modalTrack) {
    modalTrack.innerHTML = prop.images
      .map((img, idx) => `
        <img src="${img}" alt="Foto ${idx + 1}" 
             style="width:100%;height:100%;object-fit:cover;flex-shrink:0;transform:translateX(${(idx - currentImageIndex) * 100}%);transition:transform 0.3s ease;">
      `).join('');
  }

  if (modalDots) {
    modalDots.innerHTML = prop.images
      .map((_, idx) => `
        <div class="car-dot ${idx === currentImageIndex ? 'active' : ''}"></div>
      `).join('');
  }

  if (prevBtn) {
    prevBtn.style.display = currentImageIndex > 0 ? 'flex' : 'none';
    prevBtn.onclick = () => {
      if (currentImageIndex > 0) {
        currentImageIndex--;
        updateModalCarousel();
      }
    };
  }

  if (nextBtn) {
    nextBtn.style.display = currentImageIndex < prop.images.length - 1 ? 'flex' : 'none';
    nextBtn.onclick = () => {
      if (currentImageIndex < prop.images.length - 1) {
        currentImageIndex++;
        updateModalCarousel();
      }
    };
  }
}

// ========== COMPRAR PROPIEDAD ==========

async function buyProperty(propertyId) {
  const prop = PROPERTIES.find(p => p.id === propertyId);
  if (!prop) return;

  const session = typeof hrpGetSession === 'function' ? hrpGetSession() : null;
  if (!session) {
    showToast('No estás autenticado', 'error');
    return;
  }

  if (currentBalance < prop.price) {
    showToast('No tienes suficiente dinero', 'error');
    return;
  }

  try {
    // Deducir dinero
    await hrpDeductBalance(session.id, prop.price);

    // Guardar propiedad en Supabase
    const sb = typeof hrpGetSb === 'function' ? hrpGetSb() : null;
    if (!sb) throw new Error('Supabase no está disponible');

    const { data, error } = await sb
      .from('properties')
      .insert({
        property_id: propertyId,
        owner_discord_id: session.id,
        price_paid: prop.price,
        type: 'house'
      });

    if (error) throw error;

    // Agregar a lista local
    userProperties.push({
      id: propertyId,
      ...prop
    });

    currentBalance -= prop.price;
    updateBalanceDisplay();

    showToast(`¡Compraste ${prop.name}!`, 'success');
    
    const modal = $('modal-overlay');
    if (modal) modal.classList.remove('open');

    // Renderizar de nuevo
    renderProperties();
  } catch (error) {
    console.error('Error al comprar:', error);
    showToast('Error al comprar propiedad', 'error');
  }
}

// ========== VENDER PROPIEDAD ==========

async function sellProperty(propertyId) {
  const prop = userProperties.find(p => p.id === propertyId);
  if (!prop) return;

  const session = typeof hrpGetSession === 'function' ? hrpGetSession() : null;
  if (!session) {
    showToast('No estás autenticado', 'error');
    return;
  }

  const sellPrice = Math.floor(prop.price * 0.75);

  try {
    // Agregar dinero
    await hrpAddBalance(session.id, sellPrice);

    // Eliminar de Supabase
    const sb = typeof hrpGetSb === 'function' ? hrpGetSb() : null;
    if (!sb) throw new Error('Supabase no está disponible');

    // Usar el método REST de Supabase para eliminar
    const url = `https://qqgtroxrkccftlrpqwsk.supabase.co/rest/v1/properties?property_id=eq.${propertyId}&owner_discord_id=eq.${session.id}`;
    const response = await fetch(url, {
      method: 'DELETE',
      headers: {
        'apikey': 'sb_publishable_ZTcgdobN4BxLtxo59UUCuA_raeLls6H',
        'Authorization': 'Bearer sb_publishable_ZTcgdobN4BxLtxo59UUCuA_raeLls6H',
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) throw new Error('Error al eliminar propiedad');

    // Remover de lista local
    userProperties = userProperties.filter(p => p.id !== propertyId);
    currentBalance += sellPrice;
    updateBalanceDisplay();

    showToast(`¡Vendiste ${prop.name} por $${sellPrice.toLocaleString()}!`, 'success');
    
    const modal = $('modal-overlay');
    if (modal) modal.classList.remove('open');

    renderMyProperties();
  } catch (error) {
    console.error('Error al vender:', error);
    showToast('Error al vender propiedad', 'error');
  }
}

// ========== UTILIDADES ==========

function updateBalanceDisplay() {
  const el = $('sidebar-balance');
  if (el) el.textContent = hrpFormatBalance(currentBalance);
}

function showToast(message, type = 'success') {
  const toast = $('toast');
  const toastIcon = $('toast-icon');
  const toastMsg = $('toast-msg');

  if (!toast) return;

  toast.classList.remove('error', 'success');
  toast.classList.add(type);
  toastIcon.textContent = type === 'error' ? '✕' : '✓';
  toastMsg.textContent = message;
  toast.classList.add('show');

  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ========== CARGAR PROPIEDADES DEL USUARIO ==========

async function loadUserProperties() {
  const session = typeof hrpGetSession === 'function' ? hrpGetSession() : null;
  if (!session) return;

  try {
    const url = `https://qqgtroxrkccftlrpqwsk.supabase.co/rest/v1/properties?owner_discord_id=eq.${session.id}&type=eq.house`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'apikey': 'sb_publishable_ZTcgdobN4BxLtxo59UUCuA_raeLls6H',
        'Authorization': 'Bearer sb_publishable_ZTcgdobN4BxLtxo59UUCuA_raeLls6H',
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) throw new Error('Error al cargar propiedades');

    const data = await response.json();
    if (Array.isArray(data)) {
      userProperties = data.map(row => {
        const prop = PROPERTIES.find(p => p.id === row.property_id);
        return prop ? { ...prop, pricePaid: row.price_paid } : null;
      }).filter(Boolean);
    }
  } catch (error) {
    console.error('Error al cargar propiedades:', error);
  }
}

// ========== INICIALIZACIÓN ==========

document.addEventListener('DOMContentLoaded', () => {
  showHome();

  // Cargar balance
  const session = typeof hrpGetSession === 'function' ? hrpGetSession() : null;
  if (session) {
    hrpGetBalance(session.id).then(balance => {
      currentBalance = balance;
      updateBalanceDisplay();
    });

    loadUserProperties();
  }

  // Cerrar modal
  const modalClose = $('modal-close');
  if (modalClose) {
    modalClose.addEventListener('click', () => {
      const modal = $('modal-overlay');
      if (modal) modal.classList.remove('open');
    });
  }

  const modal = $('modal-overlay');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
      }
    });
  }

  // Botón de cancelar en modal
  const cancelBtn = $('modal-cancel');
  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
      const modal = $('modal-overlay');
      if (modal) modal.classList.remove('open');
    });
  }
});

// Exponer funciones globales
window.showHome = showHome;
window.showCategory = showCategory;
window.openPropertyModal = openPropertyModal;
window.openSellModal = openSellModal;
window.buyProperty = buyProperty;
window.sellProperty = sellProperty;
