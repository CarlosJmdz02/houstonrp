/**
 * MARKETPLACE REDESIGN - Properties System
 * Maneja propiedades, compra/renta, y mis casas
 */

const $ = id => document.getElementById(id);

// ========== PROPIEDADES DE HOUSTON RP ==========
// Se cargan desde images/propiedades/1 hasta 11
// Cada propiedad usa 5 fotos: 01.png - 05.png de su carpeta
const PROPERTIES = [
  {
    id: 1,
    name: "Loft Downtown Moderno",
    price: 285000,
    zone: "Downtown",
    address: "Main Street 2847",
    type: "Loft Moderno",
    folder: 1,
    images: ['images/propiedades/1/01.png', 'images/propiedades/1/02.png', 'images/propiedades/1/03.png', 'images/propiedades/1/04.png', 'images/propiedades/1/05.png'],
  },
  {
    id: 2,
    name: "Villa Familiar Suburbs",
    price: 380000,
    zone: "Suburbs",
    address: "Meadow Lane 5641",
    type: "Villa Familiar",
    folder: 2,
    images: ['images/propiedades/2/01.png', 'images/propiedades/2/02.png', 'images/propiedades/2/03.png', 'images/propiedades/2/04.png', 'images/propiedades/2/05.png'],
  },
  {
    id: 3,
    name: "Penthouse Beachfront",
    price: 650000,
    zone: "Beachfront",
    address: "Ocean Drive 1203",
    type: "Penthouse",
    folder: 3,
    images: ['images/propiedades/3/01.png', 'images/propiedades/3/02.png', 'images/propiedades/3/03.png', 'images/propiedades/3/04.png', 'images/propiedades/3/05.png'],
  },
  {
    id: 4,
    name: "Casa Colonial Histórica",
    price: 420000,
    zone: "Historic District",
    address: "Oak Avenue 876",
    type: "Casa Colonial",
    folder: 4,
    images: ['images/propiedades/4/01.png', 'images/propiedades/4/02.png', 'images/propiedades/4/03.png', 'images/propiedades/4/04.png', 'images/propiedades/4/05.png'],
  },
  {
    id: 5,
    name: "Apartamento Premium Centro",
    price: 215000,
    zone: "Downtown",
    address: "Central Plaza 1540",
    type: "Apartamento",
    folder: 5,
    images: ['images/propiedades/5/01.png', 'images/propiedades/5/02.png', 'images/propiedades/5/03.png', 'images/propiedades/5/04.png', 'images/propiedades/5/05.png'],
  },
  {
    id: 6,
    name: "Casa de Campo Tranquila",
    price: 275000,
    zone: "Rural",
    address: "Country Road 2089",
    type: "Casa de Campo",
    folder: 6,
    images: ['images/propiedades/6/01.png', 'images/propiedades/6/02.png', 'images/propiedades/6/03.png', 'images/propiedades/6/04.png', 'images/propiedades/6/05.png'],
  },
  {
    id: 7,
    name: "Loft Industrial Arts District",
    price: 325000,
    zone: "Arts District",
    address: "Factory Street 445",
    type: "Loft Industrial",
    folder: 7,
    images: ['images/propiedades/7/01.png', 'images/propiedades/7/02.png', 'images/propiedades/7/03.png', 'images/propiedades/7/04.png', 'images/propiedades/7/05.png'],
  },
  {
    id: 8,
    name: "Villa Lujo Waterfront",
    price: 580000,
    zone: "Waterfront",
    address: "Harbor View 3021",
    type: "Villa Lujo",
    folder: 8,
    images: ['images/propiedades/8/01.png', 'images/propiedades/8/02.png', 'images/propiedades/8/03.png', 'images/propiedades/8/04.png', 'images/propiedades/8/05.png'],
  },
  {
    id: 9,
    name: "Casa Familiar Confortable",
    price: 310000,
    zone: "Suburbs",
    address: "Riverside Drive 712",
    type: "Casa Familiar",
    folder: 9,
    images: ['images/propiedades/9/01.png', 'images/propiedades/9/02.png', 'images/propiedades/9/03.png', 'images/propiedades/9/04.png', 'images/propiedades/9/05.png'],
  },
  {
    id: 10,
    name: "Studio Compacto Downtown",
    price: 155000,
    zone: "Downtown",
    address: "Compact Plaza 89",
    type: "Studio",
    folder: 10,
    images: ['images/propiedades/10/01.png', 'images/propiedades/10/02.png'],
  },
  {
    id: 11,
    name: "Mansión de Lujo Elite",
    price: 850000,
    zone: "Elite District",
    address: "Luxury Heights 7002",
    type: "Mansión",
    folder: 11,
    images: ['images/propiedades/11/01.png', 'images/propiedades/11/02.png', 'images/propiedades/11/03.png'],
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
     .map(prop => {
       const hasMultipleImages = prop.images && prop.images.length > 1;
       return `
         <div class="prop-card" data-prop-id="${prop.id}">
           <div class="prop-image">
             <div class="carousel" style="width:100%;height:100%;position:relative;">
               <div class="track" style="display:flex;height:100%;transition:transform 0.45s cubic-bezier(0.25, 0.8, 0.35, 1);transform:translateX(0%);">
                 ${prop.images.map((img, idx) => `
                   <img src="${img}" alt="Foto ${idx + 1}" style="width:100%;height:100%;object-fit:cover;flex-shrink:0;">
                 `).join('')}
               </div>
               
               ${hasMultipleImages ? `
                 <button class="car-arrow prev" data-prop-id="${prop.id}" data-direction="prev" style="left:10px;display:none;" onclick="slideCarousel(${prop.id}, 'prev')">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
                 </button>
                 <button class="car-arrow next" data-prop-id="${prop.id}" data-direction="next" style="right:10px;" onclick="slideCarousel(${prop.id}, 'next')">
                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                 </button>
               ` : ''}
               
               <div class="car-dots" style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);display:flex;gap:5px;z-index:4;">
                 ${prop.images.map((_, idx) => `
                   <div class="car-dot ${idx === 0 ? 'active' : ''}" data-prop-id="${prop.id}" data-index="${idx}"></div>
                 `).join('')}
               </div>
               
               <div style="position:absolute;top:12px;left:12px;z-index:5;">
                 <span class="prop-status available">DISPONIBLE</span>
               </div>
               
               ${hasMultipleImages ? `
                 <div style="position:absolute;bottom:8px;right:12px;z-index:5;font-family:'JetBrains Mono',monospace;font-size:11px;background:rgba(8,12,24,0.75);padding:4px 10px;border-radius:6px;color:var(--text-secondary);border:1px solid var(--border-glow);backdrop-filter:blur(4px);">
                   <span class="car-counter">1</span>/${prop.images.length}
                 </div>
               ` : ''}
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
       `;
     }).join('');
     
     // Inicializar estado de carruseles
     initializeCarousels();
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

   grid.innerHTML = userProperties.map(prop => {
     const hasMultipleImages = prop.images && prop.images.length > 1;
     return `
       <div class="prop-card" data-prop-id="${prop.id}">
         <div class="prop-image">
           <div class="carousel" style="width:100%;height:100%;position:relative;">
             <div class="track" style="display:flex;height:100%;transition:transform 0.45s cubic-bezier(0.25, 0.8, 0.35, 1);transform:translateX(0%);">
               ${prop.images.map((img, idx) => `
                 <img src="${img}" alt="Foto ${idx + 1}" style="width:100%;height:100%;object-fit:cover;flex-shrink:0;">
               `).join('')}
             </div>
             
             ${hasMultipleImages ? `
               <button class="car-arrow prev" data-prop-id="${prop.id}" data-direction="prev" style="left:10px;display:none;" onclick="slideCarousel(${prop.id}, 'prev')">
                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
               </button>
               <button class="car-arrow next" data-prop-id="${prop.id}" data-direction="next" style="right:10px;" onclick="slideCarousel(${prop.id}, 'next')">
                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
               </button>
             ` : ''}
             
             <div class="car-dots" style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);display:flex;gap:5px;z-index:4;">
               ${prop.images.map((_, idx) => `
                 <div class="car-dot ${idx === 0 ? 'active' : ''}" data-prop-id="${prop.id}" data-index="${idx}"></div>
               `).join('')}
             </div>
             
             <div style="position:absolute;top:12px;left:12px;z-index:5;">
               <span class="prop-status available">PROPIA</span>
             </div>
             
             ${hasMultipleImages ? `
               <div style="position:absolute;bottom:8px;right:12px;z-index:5;font-family:'JetBrains Mono',monospace;font-size:11px;background:rgba(8,12,24,0.75);padding:4px 10px;border-radius:6px;color:var(--text-secondary);border:1px solid var(--border-glow);backdrop-filter:blur(4px);">
                 <span class="car-counter">1</span>/${prop.images.length}
               </div>
             ` : ''}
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
     `;
   }).join('');
   
   // Inicializar estado de carruseles
   initializeCarousels();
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

// ========== CARRUSEL DE PROPIEDADES EN GRID ==========

// Almacenar índices actuales de cada carrusel
const carouselState = {};

function initializeCarousels() {
  // Inicializar estado de todos los carruseles
  PROPERTIES.forEach(prop => {
    if (!carouselState[prop.id]) {
      carouselState[prop.id] = 0;
    }
  });
  
  userProperties.forEach(prop => {
    if (!carouselState[prop.id]) {
      carouselState[prop.id] = 0;
    }
  });
  
  // Agregar event listeners a los dots
  document.querySelectorAll('.car-dot').forEach(dot => {
    dot.addEventListener('click', function() {
      const propId = parseInt(this.dataset.propId);
      const index = parseInt(this.dataset.index);
      slideCarouselToIndex(propId, index);
    });
  });
}

function slideCarousel(propId, direction) {
  const prop = PROPERTIES.find(p => p.id === propId) || userProperties.find(p => p.id === propId);
  if (!prop || !prop.images) return;
  
  const currentIndex = carouselState[propId] || 0;
  let newIndex = currentIndex;
  
  if (direction === 'next') {
    newIndex = (currentIndex + 1) % prop.images.length;
  } else if (direction === 'prev') {
    newIndex = (currentIndex - 1 + prop.images.length) % prop.images.length;
  }
  
  slideCarouselToIndex(propId, newIndex);
}

function slideCarouselToIndex(propId, index) {
  const prop = PROPERTIES.find(p => p.id === propId) || userProperties.find(p => p.id === propId);
  if (!prop || !prop.images) return;
  
  // Clamp index
  index = Math.max(0, Math.min(index, prop.images.length - 1));
  carouselState[propId] = index;
  
  // Encontrar la tarjeta
  const card = document.querySelector(`[data-prop-id="${propId}"]`);
  if (!card) return;
  
  const track = card.querySelector('.track');
  const dots = card.querySelectorAll('.car-dot');
  const counter = card.querySelector('.car-counter');
  const prevBtn = card.querySelector('[data-direction="prev"]');
  const nextBtn = card.querySelector('[data-direction="next"]');
  
  if (track) {
    track.style.transform = `translateX(-${index * 100}%)`;
  }
  
  // Actualizar dots
  dots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === index);
  });
  
  // Actualizar contador
  if (counter) {
    counter.textContent = index + 1;
  }
  
  // Actualizar visibilidad de botones
  if (prevBtn) {
    prevBtn.style.display = index > 0 ? 'flex' : 'none';
  }
  if (nextBtn) {
    nextBtn.style.display = index < prop.images.length - 1 ? 'flex' : 'none';
  }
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
window.slideCarousel = slideCarousel;
window.slideCarouselToIndex = slideCarouselToIndex;
window.initializeCarousels = initializeCarousels;
