const CART_KEY = "ecocenter_cart";
function mockImage(label, color, accent) {
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="520" height="320" viewBox="0 0 520 320">
            <rect width="520" height="320" fill="${color}"/>
            <circle cx="420" cy="72" r="74" fill="${accent}" opacity="0.35"/>
            <rect x="70" y="84" width="250" height="148" rx="18" fill="#ffffff" opacity="0.88"/>
            <path d="M112 194h166M112 154h214M112 114h134" stroke="${accent}" stroke-width="18" stroke-linecap="round"/>
            <text x="70" y="276" fill="#17382c" font-family="Arial, sans-serif" font-size="34" font-weight="700">${label}</text>
        </svg>
    `;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
const PRODUCTS = [
    {
        id: 1,
        nombre: "Botella PET 1L",
        tipo: "residuo",
        precio: 12,
        unidad: "kg",
        desc: "PET lavado y sin etiquetas.",
        img: mockImage("PET", "#e6f4ed", "#176b4f"),
    },
    {
        id: 2,
        nombre: "Carton corrugado",
        tipo: "residuo",
        precio: 3,
        unidad: "kg",
        desc: "Carton seco, limpio y doblado.",
        img: mockImage("Carton", "#fff5cf", "#b8872b"),
    },
    {
        id: 3,
        nombre: "Vidrio transparente",
        tipo: "residuo",
        precio: 4,
        unidad: "kg",
        desc: "Frascos y botellas sin residuos.",
        img: mockImage("Vidrio", "#e8f2f7", "#28587b"),
    },
    {
        id: 4,
        nombre: "Bolsas biodegradables",
        tipo: "producto",
        precio: 180,
        unidad: "pack",
        desc: "Paquete demo de 25 bolsas compostables.",
        img: mockImage("Bolsas", "#edf7e8", "#6f9f44"),
    },
    {
        id: 5,
        nombre: "Compost organico",
        tipo: "producto",
        precio: 95,
        unidad: "unidad",
        desc: "Bolsa de 10L para jardin o macetas.",
        img: mockImage("Compost", "#f3eee6", "#7b5d3a"),
    },
];
function loadCart() {
    const stored = localStorage.getItem(CART_KEY);
    if (!stored)
        return [];
    try {
        return JSON.parse(stored);
    }
    catch (_a) {
        return [];
    }
}
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}
let cart = loadCart();
const productsGrid = document.getElementById("productsGrid");
const cartCount = document.getElementById("cartCount");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const amountField = document.getElementById("amount");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const filterType = document.getElementById("filterType");
const modal = document.getElementById("modal");
function renderProducts() {
    if (!productsGrid || !filterType || !searchInput)
        return;
    const selectedCategory = filterType.value;
    const searchQuery = searchInput.value.toLowerCase().trim();
    const filtered = PRODUCTS.filter((product) => {
        const matchesCategory = selectedCategory === "all" || product.tipo === selectedCategory;
        const matchesSearch = product.nombre.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });
    productsGrid.innerHTML = "";
    if (filtered.length === 0) {
        productsGrid.innerHTML = '<p class="empty-state">No se encontraron materiales.</p>';
        return;
    }
    filtered.forEach((product) => {
        const card = document.createElement("article");
        card.className = "card";
        const badgeClass = product.tipo === "residuo" ? "badge-residuo" : "badge-producto";
        const badgeText = product.tipo === "residuo" ? "Residuo" : "Bioproducto";
        card.innerHTML = `
            <div class="card-image-container">
                <span class="card-badge ${badgeClass}">${badgeText}</span>
                <img src="${product.img}" alt="${product.nombre}">
            </div>
            <div class="product-info">
                <div class="product-header-row">
                    <span class="product-title">${product.nombre}</span>
                    <span class="price">$${product.precio.toFixed(2)} <small>/${product.unidad}</small></span>
                </div>
                <p class="small muted">${product.desc}</p>
            </div>
            <div class="card-actions">
                <input type="number" min="1" value="1" class="qty" aria-label="Cantidad">
                <button class="cta-small" onclick="addToCart(${product.id}, this)">Agregar</button>
                <button class="btn-outline-small" onclick="showModal('${product.nombre}', '${product.desc}')">Ver</button>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}
window.addToCart = function (id, btnElement) {
    const parent = btnElement.parentElement;
    if (!parent)
        return;
    const qtyInput = parent.querySelector(".qty");
    const qty = Math.max(1, parseInt(qtyInput.value) || 1);
    const product = PRODUCTS.find((item) => item.id === id);
    if (!product)
        return;
    const existing = cart.find((item) => item.id === id);
    if (existing) {
        existing.qty += qty;
    }
    else {
        cart.push(Object.assign(Object.assign({}, product), { qty }));
    }
    saveCart(cart);
    btnElement.textContent = "Agregado";
    setTimeout(() => (btnElement.textContent = "Agregar"), 900);
    updateCartUI();
};
function updateCartUI() {
    const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalMoney = cart.reduce((acc, item) => acc + item.precio * item.qty, 0);
    const formattedTotal = `$${totalMoney.toFixed(2)}`;
    if (cartCount)
        cartCount.textContent = totalItems.toString();
    if (cartTotal)
        cartTotal.textContent = formattedTotal;
    if (amountField)
        amountField.value = formattedTotal;
    if (cartList) {
        if (cart.length === 0) {
            cartList.innerHTML = "No hay materiales agregados.";
        }
        else {
            cartList.innerHTML = cart
                .map((item) => `
                    <div class="space-between small">
                        <span>${item.qty}x ${item.nombre}</span>
                        <span>$${(item.precio * item.qty).toFixed(2)}</span>
                    </div>
                `).join("");
        }
    }
}
const registerForm = document.getElementById("registerForm");
registerForm === null || registerForm === void 0 ? void 0 : registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nombre = document.getElementById("rNombre").value;
    const pass = document.getElementById("rPassword").value;
    if (pass.length < 6) {
        alert("La contrasena debe tener al menos 6 caracteres.");
        return;
    }
    const msgElem = document.getElementById("registerMsg");
    if (msgElem) {
        msgElem.innerHTML = `<span class="success-message">Registro demo creado para ${nombre}.</span>`;
    }
    registerForm.reset();
});
const paymentForm = document.getElementById("payment-form");
paymentForm === null || paymentForm === void 0 ? void 0 : paymentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    window.showModal("Pedido demo confirmado", "El flujo de pago es simulado. No se envio informacion real.");
});
window.showModal = function (title, body) {
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");
    if (modalTitle && modalBody && modal) {
        modalTitle.textContent = title;
        modalBody.innerHTML = body;
        modal.style.display = "flex";
    }
};
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    updateCartUI();
    filterType === null || filterType === void 0 ? void 0 : filterType.addEventListener("change", renderProducts);
    searchInput === null || searchInput === void 0 ? void 0 : searchInput.addEventListener("input", renderProducts);
    searchBtn === null || searchBtn === void 0 ? void 0 : searchBtn.addEventListener("click", renderProducts);
    const closeBtn = document.getElementById("closeModalBtn");
    closeBtn === null || closeBtn === void 0 ? void 0 : closeBtn.addEventListener("click", () => {
        if (modal)
            modal.style.display = "none";
    });
});
export {};
