/**
 * MARKETPLACE REDESIGN - New Navigation System
 * Maneja la navegación entre HOME y categorías
 */

const $ = id => document.getElementById(id);

// ========== PROPIEDADES DE DEMOSTRACIÓN ==========
const SAMPLE_PROPERTIES = [
  {
    id: 1,
    name: "Casa en Downtown - Loft Moderno",
    price: 250000,
    zone: "Downtown",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=350&fit=crop"
  },
  {
    id: 2,
    name: "Villa Familiar en Suburbs",
    price: 380000,
    zone: "Suburbs",
    image: "https://images.unsplash.com/photo-1570129477492-45201003b6d7?w=500&h=350&fit=crop"
  },
  {
    id: 3,
    name: "Penthouse Vista al Mar",
    price: 650000,
    zone: "Beachfront",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&h=350&fit=crop"
  },
  {
    id: 4,
    name: "Casa Colonial Histórica",
    price: 420000,
    zone: "Historic District",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&h=350&fit=crop"
  },
  {
    id: 5,
    name: "Apartamento Céntrico",
    price: 180000,
    zone: "Downtown",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=350&fit=crop"
  },
  {
    id: 6,
    name: "Casa de Campo Rustica",
    price: 220000,
    zone: "Rural",
    image: "https://images.unsplash.com/photo-1500382017468-7049faf12dcd?w=500&h=350&fit=crop"
  }
];

// ========== FUNCIONES DE NAVEGACIÓN ==========

function showHome() {
  document.getElementById('home-section').style.display = 'flex';
  document.getElementById('casas-section').style.display = 'none';
  document.getElementById('tiendas-section').style.display = 'none';
  document.getElementById('trabajos-section').style.display = 'none';
  document.getElementById('carros-section').style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showCategory(type) {
  document.getElementById('home-section').style.display = 'none';
  document.getElementById('casas-section').style.display = type === 'casas' ? 'block' : 'none';
  document.getElementById('tiendas-section').style.display = type === 'tiendas' ? 'block' : 'none';
  document.getElementById('trabajos-section').style.display = type === 'trabajos' ? 'block' : 'none';
  document.getElementById('carros-section').style.display = type === 'carros' ? 'block' : 'none';
  
  if (type === 'casas') {
    renderProperties();
  }
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========== RENDERIZADO DE PROPIEDADES ==========

function renderProperties() {
  const grid = $('grid-casas');
  if (!grid) return;

  const count = $('count-casas');
  if (count) count.textContent = `${SAMPLE_PROPERTIES.length} propiedades`;

  grid.innerHTML = SAMPLE_PROPERTIES.map(prop => `
    <div class="prop-card">
      <div class="prop-image">
        <div style="width:100%;height:100%;position:relative;overflow:hidden;">
          <img src="${prop.image}" alt="${prop.name}" style="width:100%;height:100%;object-fit:cover;">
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

function openPropertyModal(id) {
  const prop = SAMPLE_PROPERTIES.find(p => p.id === id);
  if (!prop) return;

  const modal = $('modal-overlay');
  if (!modal) return;

  const modalTrack = $('modal-track');
  const modalPrice = $('modal-price');
  const modalAddress = $('modal-address');

  modalTrack.innerHTML = `<img src="${prop.image}" alt="${prop.name}" style="width:100%;height:100%;object-fit:cover;flex-shrink:0;">`;
  
  const dots = $('modal-dots');
  dots.innerHTML = '<div class="car-dot active"></div>';

  modalPrice.textContent = `$${prop.price.toLocaleString()}`;
  modalAddress.textContent = prop.name;

  const detailItems = document.querySelectorAll('.modal-detail-value');
  if (detailItems[0]) detailItems[0].textContent = 'Vivienda Residencial';
  if (detailItems[1]) detailItems[1].textContent = 'Casa';
  if (detailItems[2]) detailItems[2].textContent = 'Disponible';

  modal.classList.add('open');
}

// ========== INICIALIZACIÓN ==========

document.addEventListener('DOMContentLoaded', () => {
  // Mostrar HOME al cargar
  showHome();

  // Cerrar modal
  const modalClose = $('modal-close');
  if (modalClose) {
    modalClose.addEventListener('click', () => {
      const modal = $('modal-overlay');
      if (modal) modal.classList.remove('open');
    });
  }

  // Cerrar modal al hacer click fuera
  const modal = $('modal-overlay');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
      }
    });
  }

  // Botones de navegación del modal (si existen)
  const prevBtn = $('modal-prev');
  const nextBtn = $('modal-next');
  
  if (prevBtn) prevBtn.style.display = 'none';
  if (nextBtn) nextBtn.style.display = 'none';
});

// Exponer funciones globales
window.showHome = showHome;
window.showCategory = showCategory;
window.openPropertyModal = openPropertyModal;
