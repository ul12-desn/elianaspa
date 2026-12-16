/* ==========================================================================
   CONFIGURACIÓN PRINCIPAL — EDITA AQUÍ TU NÚMERO DE WHATSAPP
   Formato internacional sin signo "+" ni espacios (Ej. Colombia: 57 + número)
   ========================================================================== */
const WHATSAPP_NUMBER = "573126797002";

const BRAND_CONFIG = {
  name: "Eliana Marcela",
  tagline: "Cosmetología, Estética Integral y Cosmiatría",
  instagram: "@elianamarcelaspa",
};

/* ==========================================================================
   CATÁLOGO ACTUALIZADO DE SERVICIOS
   ========================================================================== */
const SERVICES = [
  // 1. Faciales & Cosmiatría
  {
    id: "limpieza-facial-profunda",
    category: "faciales",
    categoryLabel: "Faciales & Cosmiatría",
    name: "Limpieza Facial Profunda",
    price: 80000,
    duration: "60–75 min",
    durationMin: 65,
    description:
      "Higienización profunda, exfoliación enzimática o mecánica, vaporización, extracción cuidadosa de comedones, alta frecuencia bactericida, mascarilla calmante según biotipo cutáneo y fotoprotección.",
    idealFor: "Todo tipo de piel, poros congestionados, puntos negros o mantenimiento mensual.",
    badge: "Más solicitado",
  },

  // 2. Masajes & Relajación
  {
    id: "masaje-relajante-cuerpo-completo",
    category: "masajes",
    categoryLabel: "Masajes & Relajación",
    name: "Masaje Relajante Cuerpo Completo",
    price: 90000,
    duration: "60 min",
    durationMin: 60,
    description:
      "Maniobras fluidas y envolventes diseñadas para liberar tensión acumulada, reducir el estrés físico y mental y mejorar la calidad del descanso.",
    idealFor: "Estrés cotidiano, agotamiento mental y necesidad de descanso reparador.",
    badge: "Favorito bienestar",
  },
  {
    id: "masaje-descontracturante",
    category: "masajes",
    categoryLabel: "Masajes & Relajación",
    name: "Masaje Descontracturante (Espalda, Cuello y Hombros)",
    price: 80000,
    duration: "50–60 min",
    durationMin: 55,
    description:
      "Enfoque localizado en nudos musculares, sobrecarga postural y tensión cervical.",
    idealFor: "Rigidez en cuello y espalda, trabajo prolongado frente al computador o carga postural.",
  },
  {
    id: "termoterapia-relajante",
    category: "masajes",
    categoryLabel: "Masajes & Relajación",
    name: "Termoterapia Relajante",
    price: 100000,
    duration: "60–75 min",
    durationMin: 70,
    description:
      "Combinación de masaje manual con choque de temperatura controlada para lograr relajación profunda, desinflamación y alivio muscular.",
    idealFor: "Tensión muscular persistente, estrés alto y búsqueda de relajación profunda.",
  },

  // 3. Corporales & Moldeo
  {
    id: "drenaje-linfatico-manual",
    category: "corporales",
    categoryLabel: "Corporales & Moldeo",
    name: "Drenaje Linfático Manual (Corporal o Facial)",
    price: 120000,
    duration: "60–75 min",
    durationMin: 70,
    description:
      "Maniobras suaves y rítmicas para disminuir retención de líquidos, pesadez, inflamación y favorecer la depuración natural del organismo.",
    idealFor: "Personas con retención de líquidos, inflamación, sensación de pesadez o depuración suave.",
  },
  {
    id: "maderoterapia-corporal",
    category: "corporales",
    categoryLabel: "Corporales & Moldeo",
    name: "Maderoterapia Corporal",
    price: 100000,
    duration: "60 min",
    durationMin: 60,
    description:
      "Moldeo y tonificación mediante instrumentos anatómicos de madera que estimulan el drenaje y la firmeza tisular.",
    idealFor: "Moldeo de silueta, apariencia de celulitis y estímulo de firmeza.",
  },
  {
    id: "exfoliacion-hidratacion-corporal",
    category: "corporales",
    categoryLabel: "Corporales & Moldeo",
    name: "Exfoliación e Hidratación Corporal",
    price: 100000,
    duration: "60 min",
    durationMin: 60,
    description:
      "Renovación completa de la piel del cuerpo con exfoliante nutritivo y envoltura hidratante.",
    idealFor: "Piel corporal opaca o reseca y preparación antes de vacaciones o eventos.",
  },

  // 4. Combos & Rituales
  {
    id: "ritual-rostro-y-calma",
    category: "rituales",
    categoryLabel: "Combos & Rituales",
    name: "Ritual Rostro y Calma (Limpieza Facial Profunda + Masaje Relajante)",
    price: 150000,
    duration: "120 min",
    durationMin: 120,
    description:
      "La experiencia completa para renovar la piel del rostro y desconectar por completo del estrés.",
    idealFor: "Un día de spa integral en casa con beneficio preferencial de combo.",
    badge: "Ahorra $20.000",
  },
  {
    id: "ritual-detox-luminosidad",
    category: "rituales",
    categoryLabel: "Combos & Rituales",
    name: "Ritual Detox & Luminosidad (Drenaje Linfático + Hidratación Facial)",
    price: 200000,
    duration: "120 min",
    durationMin: 120,
    description:
      "Ideal antes de eventos especiales para desinflamar y devolver frescura inmediata.",
    idealFor: "Quienes desean descongestionar el cuerpo, devolver luminosidad al rostro y preparar su piel antes de una fecha especial.",
    badge: "Ideal pre-evento",
  },
];

/* ==========================================================================
   ESTADO DE LA APLICACIÓN
   ========================================================================== */
const STORAGE_KEY = "eliana_marcela_selected_services_v2";

const state = {
  activeCategory: "todos",
  selectedIds: loadSelectedIds(),
  activeChips: new Set(),
  giftSelectedIds: [],
};

function loadSelectedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(SERVICES.map((s) => s.id));
    return parsed.filter((id) => validIds.has(id));
  } catch {
    return [];
  }
}

function saveSelectedIds() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.selectedIds));
  } catch {
    // Ignorar en navegación privada restringida
  }
}

/* ==========================================================================
   UTILIDADES DE FORMATO
   ========================================================================== */
function formatCOP(amount) {
  return "$" + Number(amount).toLocaleString("es-CO") + " COP";
}

function formatDurationTotal(services) {
  const mins = services.reduce((acc, s) => acc + (s.durationMin || 0), 0);
  if (mins <= 0) return "Por definir";
  const hours = Math.floor(mins / 60);
  const rem = mins % 60;
  if (hours === 0) return `Aprox. ${rem} min`;
  if (rem === 0) return `Aprox. ${hours} h`;
  return `Aprox. ${hours} h ${rem} min`;
}

function getServicesByIds(ids) {
  return ids.map((id) => SERVICES.find((s) => s.id === id)).filter(Boolean);
}

function getTotalPrice(services) {
  return services.reduce((acc, s) => acc + (Number(s.price) || 0), 0);
}

function formatReadableDate(isoDate) {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-").map(Number);
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

/* ==========================================================================
   RENDERIZADO DEL CATÁLOGO
   ========================================================================== */
const servicesGrid = document.getElementById("servicesGrid");

function renderCatalog() {
  const filtered =
    state.activeCategory === "todos"
      ? SERVICES
      : SERVICES.filter((s) => s.category === state.activeCategory);

  servicesGrid.innerHTML = filtered
    .map((service) => {
      const isSelected = state.selectedIds.includes(service.id);
      const btnText = isSelected ? "Agregado" : "Agendar";

      return `
        <article class="service-card ${isSelected ? "is-selected" : ""}" data-service-id="${service.id}">
          <div class="service-card-top">
            <span class="service-category-tag">${service.categoryLabel}</span>
            <span class="service-duration">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9"></circle>
                <path d="M12 7v5l3 2"></path>
              </svg>
              ${service.duration}
            </span>
          </div>

          ${service.badge ? `<span class="service-badge-highlight">${service.badge}</span>` : ""}
          <h3 class="service-title">${service.name}</h3>
          <p class="service-desc">${service.description}</p>

          <div class="service-ideal">
            <strong>Indicado para:</strong> ${service.idealFor}
          </div>

          <div class="service-card-footer">
            <div class="service-price-wrap">
              <span class="service-price-label">Valor sesión</span>
              <span class="service-price">${formatCOP(service.price)}</span>
            </div>

            <button
              type="button"
              class="select-service-btn"
              data-toggle-service="${service.id}"
              aria-pressed="${isSelected}"
            >
              ${
                isSelected
                  ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`
                  : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`
              }
              <span>${btnText}</span>
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ==========================================================================
   RENDERIZADO DE RESUMEN (SECCIÓN AGENDAR + DRAWER + BARRA FLOTANTE)
   ========================================================================== */
const headerCount = document.getElementById("headerCount");
const openDrawerBtn = document.getElementById("openDrawerBtn");
const summarySubtitle = document.getElementById("summarySubtitle");
const clearSelectionBtn = document.getElementById("clearSelectionBtn");
const bookingSelectedList = document.getElementById("bookingSelectedList");
const summaryTotals = document.getElementById("summaryTotals");
const summaryDuration = document.getElementById("summaryDuration");
const summaryTotalPrice = document.getElementById("summaryTotalPrice");

const drawerCountLabel = document.getElementById("drawerCountLabel");
const drawerSelectedList = document.getElementById("drawerSelectedList");
const drawerTotalWrap = document.getElementById("drawerTotalWrap");
const drawerTotalPrice = document.getElementById("drawerTotalPrice");

const floatingBar = document.getElementById("floatingBar");
const floatingCount = document.getElementById("floatingCount");
const floatingPrice = document.getElementById("floatingPrice");

function buildSelectedItemsHTML(services) {
  if (services.length === 0) {
    return `
      <div class="empty-selection">
        <strong>Tu selección está vacía</strong>
        Elige uno o varios tratamientos del catálogo, o envíanos tu solicitud directamente para recibir asesoría personalizada.
      </div>
    `;
  }

  return services
    .map(
      (s) => `
      <div class="selected-item">
        <div class="selected-item-info">
          <div class="selected-item-name">${s.name}</div>
          <div class="selected-item-meta">${s.categoryLabel} · ${s.duration}</div>
        </div>
        <div class="selected-item-right">
          <span class="selected-item-price">${formatCOP(s.price)}</span>
          <button
            type="button"
            class="remove-item-btn"
            data-remove-service="${s.id}"
            aria-label="Quitar ${s.name}"
            title="Quitar"
          >×</button>
        </div>
      </div>
    `
    )
    .join("");
}

function renderSelectionUI() {
  const services = getServicesByIds(state.selectedIds);
  const count = services.length;
  const totalFormatted = formatCOP(getTotalPrice(services));

  // Header badge
  headerCount.textContent = count;
  openDrawerBtn.classList.toggle("has-items", count > 0);

  // Subtitle & clear button
  summarySubtitle.textContent =
    count === 0
      ? "Aún no has elegido tratamientos"
      : count === 1
      ? "1 tratamiento seleccionado"
      : `${count} tratamientos seleccionados`;
  clearSelectionBtn.hidden = count === 0;

  // Lists
  const itemsHTML = buildSelectedItemsHTML(services);
  bookingSelectedList.innerHTML = itemsHTML;
  drawerSelectedList.innerHTML = itemsHTML;

  // Totals in booking section
  summaryTotals.hidden = count === 0;
  if (count > 0) {
    summaryDuration.textContent = formatDurationTotal(services);
    summaryTotalPrice.textContent = totalFormatted;
  }

  // Drawer footer
  drawerCountLabel.textContent =
    count === 1 ? "1 tratamiento seleccionado" : `${count} tratamientos seleccionados`;
  drawerTotalWrap.hidden = count === 0;
  drawerTotalPrice.textContent = totalFormatted;

  // Floating bar
  floatingBar.hidden = count === 0;
  if (count > 0) {
    floatingCount.textContent = count;
    floatingPrice.textContent = totalFormatted;
  }
}

function toggleServiceSelection(serviceId, silent = false) {
  const service = SERVICES.find((s) => s.id === serviceId);
  if (!service) return;

  const idx = state.selectedIds.indexOf(serviceId);
  if (idx > -1) {
    state.selectedIds.splice(idx, 1);
    if (!silent) showToast(`Quitado: ${service.name}`);
  } else {
    state.selectedIds.push(serviceId);
    if (!silent) showToast(`Agregado a tu cita: ${service.name}`);
  }

  saveSelectedIds();
  renderCatalog();
  renderSelectionUI();
}

/* ==========================================================================
   TOAST DE CONFIRMACIÓN SUTIL
   ========================================================================== */
const toastEl = document.getElementById("toast");
let toastTimeout = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

/* ==========================================================================
   DRAWER LATERAL, MODALES DE BONO Y MENÚ MÓVIL
   ========================================================================== */
const selectionDrawer = document.getElementById("selectionDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const closeDrawerBtn = document.getElementById("closeDrawerBtn");
const drawerProceedBtn = document.getElementById("drawerProceedBtn");
const floatingOpenDrawer = document.getElementById("floatingOpenDrawer");

function syncBodyScroll() {
  const anyOpen =
    selectionDrawer.classList.contains("is-open") ||
    !giftModal.hidden ||
    !giftTermsModal.hidden;
  document.body.style.overflow = anyOpen ? "hidden" : "";
}

function openDrawer() {
  drawerBackdrop.hidden = false;
  selectionDrawer.classList.add("is-open");
  selectionDrawer.setAttribute("aria-hidden", "false");
  syncBodyScroll();
}

function closeDrawer() {
  selectionDrawer.classList.remove("is-open");
  selectionDrawer.setAttribute("aria-hidden", "true");
  drawerBackdrop.hidden = true;
  syncBodyScroll();
}

openDrawerBtn.addEventListener("click", openDrawer);
floatingOpenDrawer.addEventListener("click", openDrawer);
closeDrawerBtn.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);

drawerProceedBtn.addEventListener("click", () => {
  closeDrawer();
  scrollToBooking(true);
});

// Menú móvil
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

function setMobileMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  mobileNav.classList.toggle("is-open", open);
  mobileNav.setAttribute("aria-hidden", String(!open));
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMobileMenu(!isOpen);
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMobileMenu(false));
});

/* ==========================================================================
   MODAL INTERACTIVO DE BONOS DE REGALO + CONDICIONES
   ========================================================================== */
const giftModal = document.getElementById("giftModal");
const giftModalBackdrop = document.getElementById("giftModalBackdrop");
const openGiftModalBtn = document.getElementById("openGiftModalBtn");
const closeGiftModalBtn = document.getElementById("closeGiftModalBtn");
const giftServicesList = document.getElementById("giftServicesList");
const giftSelectedCount = document.getElementById("giftSelectedCount");
const giftTotalPrice = document.getElementById("giftTotalPrice");
const giftServicesError = document.getElementById("giftServicesError");
const giftForm = document.getElementById("giftForm");
const giftBuyerNameInput = document.getElementById("giftBuyerName");
const giftBuyerError = document.getElementById("giftBuyerError");
const giftRecipientNameInput = document.getElementById("giftRecipientName");
const giftMessageInput = document.getElementById("giftMessage");

const giftTermsModal = document.getElementById("giftTermsModal");
const giftTermsBackdrop = document.getElementById("giftTermsBackdrop");
const openGiftTermsBtn = document.getElementById("openGiftTermsBtn");
const closeGiftTermsBtn = document.getElementById("closeGiftTermsBtn");
const termsToBuilderBtn = document.getElementById("termsToBuilderBtn");

function renderGiftServices() {
  giftServicesList.innerHTML = SERVICES.map((s) => {
    const checked = state.giftSelectedIds.includes(s.id);
    return `
      <label class="gift-service-option ${checked ? "is-checked" : ""}">
        <span class="gift-service-left">
          <input type="checkbox" value="${s.id}" ${checked ? "checked" : ""} />
          <span>
            <span class="gift-service-name">${s.name}</span>
            <span class="gift-service-meta">${s.categoryLabel} · ${s.duration}</span>
          </span>
        </span>
        <span class="gift-service-price">${formatCOP(s.price)}</span>
      </label>
    `;
  }).join("");

  const chosen = getServicesByIds(state.giftSelectedIds);
  giftSelectedCount.textContent =
    chosen.length === 1 ? "1 seleccionado" : `${chosen.length} seleccionados`;
  giftTotalPrice.textContent = formatCOP(getTotalPrice(chosen));
}

giftServicesList.addEventListener("change", (e) => {
  const cb = e.target.closest('input[type="checkbox"]');
  if (!cb) return;
  const id = cb.value;
  if (cb.checked) {
    if (!state.giftSelectedIds.includes(id)) state.giftSelectedIds.push(id);
  } else {
    state.giftSelectedIds = state.giftSelectedIds.filter((x) => x !== id);
  }
  giftServicesError.textContent = "";
  renderGiftServices();
});

function openGiftModal() {
  renderGiftServices();
  giftModalBackdrop.hidden = false;
  giftModal.hidden = false;
  syncBodyScroll();
}

function closeGiftModal() {
  giftModal.hidden = true;
  giftModalBackdrop.hidden = true;
  syncBodyScroll();
}

function openGiftTermsModal() {
  giftTermsBackdrop.hidden = false;
  giftTermsModal.hidden = false;
  syncBodyScroll();
}

function closeGiftTermsModal() {
  giftTermsModal.hidden = true;
  giftTermsBackdrop.hidden = true;
  syncBodyScroll();
}

openGiftModalBtn.addEventListener("click", openGiftModal);
closeGiftModalBtn.addEventListener("click", closeGiftModal);
giftModalBackdrop.addEventListener("click", closeGiftModal);

openGiftTermsBtn.addEventListener("click", openGiftTermsModal);
closeGiftTermsBtn.addEventListener("click", closeGiftTermsModal);
giftTermsBackdrop.addEventListener("click", closeGiftTermsModal);

termsToBuilderBtn.addEventListener("click", () => {
  closeGiftTermsModal();
  openGiftModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDrawer();
    closeGiftModal();
    closeGiftTermsModal();
    setMobileMenu(false);
  }
});

/* ==========================================================================
   NAVEGACIÓN SUAVE HACIA AGENDA
   ========================================================================== */
function scrollToBooking(focusInput = false) {
  const section = document.getElementById("agendar");
  if (!section) return;
  section.scrollIntoView({ behavior: "smooth", block: "start" });
  if (focusInput) {
    setTimeout(() => {
      const nameInput = document.getElementById("clientName");
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, 500);
  }
}

document.querySelectorAll("[data-scroll-booking]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    setMobileMenu(false);
    scrollToBooking(true);
  });
});

/* ==========================================================================
   FILTROS DE CATEGORÍA Y ACCIONES DEL CATÁLOGO
   ========================================================================== */
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.activeCategory = btn.dataset.category;

    document.querySelectorAll(".filter-btn").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    renderCatalog();
  });
});

// Delegación de clics para seleccionar / quitar servicios
document.addEventListener("click", (e) => {
  const toggleBtn = e.target.closest("[data-toggle-service]");
  if (toggleBtn) {
    toggleServiceSelection(toggleBtn.dataset.toggleService);
    return;
  }

  const removeBtn = e.target.closest("[data-remove-service]");
  if (removeBtn) {
    toggleServiceSelection(removeBtn.dataset.removeService);
  }
});

clearSelectionBtn.addEventListener("click", () => {
  state.selectedIds = [];
  saveSelectedIds();
  renderCatalog();
  renderSelectionUI();
  showToast("Se limpió tu selección de tratamientos");
});

/* ==========================================================================
   ACORDEÓN DE CUIDADOS PREVIOS
   ========================================================================== */
document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.closest(".accordion-item");
    const isOpen = item.classList.contains("is-open");
    item.classList.toggle("is-open", !isOpen);
    trigger.setAttribute("aria-expanded", String(!isOpen));
  });
});

/* ==========================================================================
   PLANTILLAS DE MENSAJE WHATSAPP (CITA NORMAL Y BONO DE REGALO)
   ========================================================================== */
function formatServicesLines(services) {
  if (!services || services.length === 0) {
    return "• Por definir (deseo asesoría personalizada)";
  }
  return services.map((s) => `• ${s.name} — ${formatCOP(s.price)}`).join("\n");
}

const EMOJI = {
  leaf: "\u{1F33F}",
  bullet: "\u25AA\uFE0F",
  list: "\u{1F4CB}",
  note: "\u{1F4DD}",
  gift: "\u{1F381}",
  ribbon: "\u{1F380}",
  letter: "\u{1F48C}",
  sparkles: "\u2728",
};

function buildNormalBookingMessage({ nombre, ciudadConModalidad, barrio, fecha, franja, services, notaYChips }) {
  const listaServiciosConPrecios = formatServicesLines(services);
  const totalFormateado = services.length > 0 ? formatCOP(getTotalPrice(services)) : "Por definir";

  return [
    `${EMOJI.leaf} *Nueva Solicitud — Eliana Marcela* ${EMOJI.leaf}`,
    ``,
    `${EMOJI.bullet} *Cliente:* ${nombre}`,
    `${EMOJI.bullet} *Ciudad:* ${ciudadConModalidad}`,
    `${EMOJI.bullet} *Barrio / Sector:* ${barrio || "No indicado"}`,
    `${EMOJI.bullet} *Fecha:* ${fecha || "Por definir"} | *Franja:* ${franja}`,
    ``,
    `${EMOJI.list} *Servicios seleccionados:*`,
    listaServiciosConPrecios,
    `*Total estimado:* ${totalFormateado}`,
    ``,
    `${EMOJI.note} *Nota / Detalles:* ${notaYChips || "Sin observaciones"}`,
  ].join("\n");
}

function buildGiftMessage({
  nombreComprador,
  nombreDestinatario,
  ciudadConModalidad,
  barrio,
  fecha,
  franja,
  services,
  dedicatoriaONota,
}) {
  const listaServiciosConPrecios = formatServicesLines(services);
  const totalFormateado = services.length > 0 ? formatCOP(getTotalPrice(services)) : "Por definir";

  return [
    `${EMOJI.gift} *Solicitud de Bono de Regalo — Eliana Marcela* ${EMOJI.gift}`,
    ``,
    `${EMOJI.bullet} *Comprador:* ${nombreComprador}`,
    `${EMOJI.bullet} *Para:* ${nombreDestinatario || "Por confirmar"}`,
    `${EMOJI.bullet} *Ciudad:* ${ciudadConModalidad}`,
    `${EMOJI.bullet} *Barrio / Sector:* ${barrio || "No indicado"}`,
    `${EMOJI.bullet} *Fecha / Franja preferida:* ${fecha || "Por definir"} — ${franja || "Por coordinar"}`,
    ``,
    `${EMOJI.ribbon} *Servicios incluidos en el bono:*`,
    listaServiciosConPrecios,
    `*Total del bono:* ${totalFormateado}`,
    ``,
    `${EMOJI.letter} *Dedicatoria / Nota:* ${dedicatoriaONota || "Sin dedicatoria"}`,
    ``,
    `${EMOJI.sparkles} _Nota: Una vez confirmado el bono, Eliana te enviará la tarjeta personalizada._`,
  ].join("\n");
}

function openWhatsAppWithMessage(message) {
  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, "");
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${cleanNumber}&text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}

/* ==========================================================================
   FORMULARIO DE RESERVA PRINCIPAL
   ========================================================================== */
const bookingForm = document.getElementById("bookingForm");
const clientNameInput = document.getElementById("clientName");
const nameError = document.getElementById("nameError");
const neighborhoodInput = document.getElementById("neighborhood");
const preferredDateInput = document.getElementById("preferredDate");
const clientNotesInput = document.getElementById("clientNotes");
const giftRecipientWrap = document.getElementById("giftRecipientWrap");
const bookingGiftRecipientInput = document.getElementById("bookingGiftRecipient");

function initMinDate() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  preferredDateInput.min = `${yyyy}-${mm}-${dd}`;
}

// Chips rápidos interactivos (con detección automática de "Es para regalo")
document.querySelectorAll("[data-chip]").forEach((chip) => {
  chip.addEventListener("click", () => {
    const label = chip.dataset.chip;
    if (state.activeChips.has(label)) {
      state.activeChips.delete(label);
      chip.classList.remove("is-active");
      chip.setAttribute("aria-pressed", "false");
    } else {
      state.activeChips.add(label);
      chip.classList.add("is-active");
      chip.setAttribute("aria-pressed", "true");
    }

    const isGiftMode = state.activeChips.has("Es para regalo");
    giftRecipientWrap.hidden = !isGiftMode;
    if (isGiftMode) {
      bookingGiftRecipientInput.focus();
    }
  });
});

function combineNotesAndChips(freeText, chipsSet, excludeGiftChip = false) {
  const chipList = Array.from(chipsSet).filter((c) => !(excludeGiftChip && c === "Es para regalo"));
  const parts = [];
  if (chipList.length > 0) parts.push(chipList.join(", "));
  if (freeText) parts.push(freeText);
  return parts.join(" · ");
}

clientNameInput.addEventListener("input", () => {
  if (clientNameInput.value.trim().length >= 2) {
    nameError.textContent = "";
  }
});

bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = clientNameInput.value.trim();
  if (nombre.length < 2) {
    nameError.textContent = "Por favor escribe tu nombre completo para preparar tu solicitud.";
    clientNameInput.focus();
    return;
  }
  nameError.textContent = "";

  const ciudadConModalidad =
    bookingForm.querySelector('input[name="city"]:checked')?.value ||
    "Montería (Servicio a domicilio)";
  const barrio = neighborhoodInput.value.trim();
  const fecha = formatReadableDate(preferredDateInput.value);
  const franja = bookingForm.querySelector('input[name="timeSlot"]:checked')?.value || "Mañana";
  const services = getServicesByIds(state.selectedIds);
  const freeText = clientNotesInput.value.trim();

  const isGiftMode = state.activeChips.has("Es para regalo");

  let message = "";
  if (isGiftMode) {
    message = buildGiftMessage({
      nombreComprador: nombre,
      nombreDestinatario: bookingGiftRecipientInput.value.trim(),
      ciudadConModalidad,
      barrio,
      fecha,
      franja,
      services,
      dedicatoriaONota: combineNotesAndChips(freeText, state.activeChips, true),
    });
  } else {
    message = buildNormalBookingMessage({
      nombre,
      ciudadConModalidad,
      barrio,
      fecha,
      franja,
      services,
      notaYChips: combineNotesAndChips(freeText, state.activeChips, false),
    });
  }

  openWhatsAppWithMessage(message);
  showToast("Abriendo WhatsApp con tu solicitud lista...");
});

/* ==========================================================================
   ENVÍO DEL FORMULARIO DEL MODAL DE BONOS DE REGALO
   ========================================================================== */
giftBuyerNameInput.addEventListener("input", () => {
  if (giftBuyerNameInput.value.trim().length >= 2) {
    giftBuyerError.textContent = "";
  }
});

giftForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const chosenServices = getServicesByIds(state.giftSelectedIds);
  if (chosenServices.length === 0) {
    giftServicesError.textContent = "Selecciona al menos un tratamiento para armar tu bono de regalo.";
    return;
  }
  giftServicesError.textContent = "";

  const buyerName = giftBuyerNameInput.value.trim();
  if (buyerName.length < 2) {
    giftBuyerError.textContent = "Por favor escribe tu nombre.";
    giftBuyerNameInput.focus();
    return;
  }
  giftBuyerError.textContent = "";

  const ciudadConModalidad =
    giftForm.querySelector('input[name="giftCity"]:checked')?.value ||
    "Montería (Servicio a domicilio)";
  const recipientName = giftRecipientNameInput.value.trim();
  const dedicatoria = giftMessageInput.value.trim();

  const message = buildGiftMessage({
    nombreComprador: buyerName,
    nombreDestinatario: recipientName,
    ciudadConModalidad,
    barrio: "",
    fecha: "",
    franja: "Por coordinar",
    services: chosenServices,
    dedicatoriaONota: dedicatoria,
  });

  openWhatsAppWithMessage(message);
  closeGiftModal();
  showToast("Abriendo WhatsApp con tu pedido de bono...");
});

/* ==========================================================================
   HEADER SCROLL, REVEAL Y ENLACE DIRECTO DE FOOTER
   ========================================================================== */
const siteHeader = document.getElementById("siteHeader");
window.addEventListener(
  "scroll",
  () => {
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 18);
  },
  { passive: true }
);

function initRevealAnimations() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function formatDisplayPhone(rawNumber) {
  const digits = rawNumber.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("57")) {
    return `+57 ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
  }
  return `+${digits}`;
}

function initFooterLinks() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, "");
  const phoneLink = document.getElementById("footerPhoneLink");
  const phoneText = document.getElementById("footerPhoneText");
  if (phoneLink) phoneLink.href = `tel:+${cleanNumber}`;
  if (phoneText) phoneText.textContent = formatDisplayPhone(cleanNumber);
}

/* ==========================================================================
   INICIALIZACIÓN
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initMinDate();
  initFooterLinks();
  renderCatalog();
  renderSelectionUI();
  initRevealAnimations();
});
