var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// 2. DATOS DE EJEMPLO
const PRODUCTS = [
    {
        id: 1,
        nombre: "Botella PET 1L",
        tipo: "residuo",
        precio: 12,
        unidad: "kg",
        desc: "PET lavado y sin etiquetas.",
        img: "https://images.unsplash.com/photo-1533234458044-95c0d50da12e?auto=format&fit=crop&q=80&w=200",
    },
    {
        id: 2,
        nombre: "Cartón Corrugado",
        tipo: "residuo",
        precio: 3,
        unidad: "kg",
        desc: "Cartón seco y doblado.",
        img: "https://images.unsplash.com/photo-1603530811773-455b72186846?auto=format&fit=crop&q=80&w=200",
    },
    {
        id: 3,
        nombre: "Bolsas Biodegradables",
        tipo: "producto",
        precio: 180,
        unidad: "pack",
        desc: "Bolsas compostables 25u.",
        img: "https://images.unsplash.com/photo-1591193113735-52607567159c?auto=format&fit=crop&q=80&w=200",
    },
    {
        id: 4,
        nombre: "Compost Orgánico",
        tipo: "producto",
        precio: 95,
        unidad: "unidad",
        desc: "Tierra lista para jardín 10L.",
        img: "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&q=80&w=200",
    },
    {
        id: 5,
        nombre: "Vidrio Transparente",
        tipo: "residuo",
        precio: 4,
        unidad: "kg",
        desc: "Frascos y botellas limpias.",
        img: "https://images.unsplash.com/photo-1536939459926-301728717817?auto=format&fit=crop&q=80&w=200",
    }
];
// 3. ESTADO DE LA APLICACIÓN
let cart = [];
const productsGrid = document.getElementById("products-container");
const cartCount = document.getElementById("cartCount");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const amountField = document.getElementById("amount");
const checkoutSummary = document.getElementById("checkoutSummary");
const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");
const modal = document.getElementById("modal");
// 5. FUNCIONES DE RENDERIZADO
function renderProducts() {
    if (!productsGrid || !filterType || !searchInput)
        return;
    const selectedCategory = filterType.value;
    const searchQuery = searchInput.value.toLowerCase();
    productsGrid.innerHTML = "";
    let PRODUCTS = [];
    function fetchProducts() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield fetch('http://127.0.0.1:8000/api/products');
                if (!response.ok)
                    throw new Error("Error en la red");
                PRODUCTS = yield response.json();
                renderProducts();
            }
            catch (error) {
                console.error("No se pudo conectar con la API:", error);
            }
        });
    }
    document.addEventListener("DOMContentLoaded", () => {
        fetchProducts().then(() => { });
        updateCartUI();
    });
    const filtered = PRODUCTS.filter((p) => {
        const matchesCategory = selectedCategory === "all" || p.tipo === selectedCategory;
        const matchesSearch = p.nombre.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });
    if (filtered.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 50px;">No se encontraron artículos.</p>';
        return;
    }
    filtered.forEach((p) => {
        const card = document.createElement("article");
        card.className = "card";
        const badgeClass = p.tipo === "residuo" ? "badge-residuo" : "badge-producto";
        const badgeText = p.tipo === "residuo" ? "Reciclaje" : "Bioproducto";
        card.innerHTML = `
            <div class="card-image-container">
                <span class="card-badge ${badgeClass}">${badgeText}</span>
                <img src="${p.img}" alt="${p.nombre}">
            </div>
            <div class="product-info">
                <div class="product-header-row">
                    <span class="product-title">${p.nombre}</span>
                    <span class="price">$${p.precio} <small>/${p.unidad}</small></span>
                </div>
                <p class="small muted">${p.desc}</p>
            </div>
            <div class="card-actions">
                <input type="number" min="1" value="1" class="qty">
                <button class="cta-small" onclick="addToCart(${p.id}, this)">Agregar</button>
                <button class="btn-outline-small">Ver</button>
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
    const qty = parseInt(qtyInput.value) || 1;
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product)
        return;
    const existing = cart.find((item) => item.id === id);
    if (existing) {
        existing.qty += qty;
    }
    else {
        cart.push(Object.assign(Object.assign({}, product), { qty }));
    }
    btnElement.textContent = "¡Añadido!";
    setTimeout(() => (btnElement.textContent = "Agregar"), 1000);
    updateCartUI();
};
function updateCartUI() {
    if (cartCount) {
        const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
        cartCount.textContent = totalItems.toString();
    }
    if (cartList) {
        if (cart.length === 0) {
            cartList.innerHTML = "No hay artículos.";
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
    const totalMoney = cart.reduce((acc, item) => acc + item.precio * item.qty, 0);
    const formattedTotal = `$${totalMoney.toFixed(2)}`;
    if (cartTotal)
        cartTotal.textContent = formattedTotal;
    if (amountField)
        amountField.value = formattedTotal;
    if (checkoutSummary) {
        checkoutSummary.innerHTML = cart.length === 0
            ? "Tu carrito está vacío."
            : `Total a pagar: <strong>${formattedTotal}</strong>`;
    }
}
// 7. MANEJO DE FORMULARIOS
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const nombre = document.getElementById("rNombre").value;
        const pass = document.getElementById("rPassword").value;
        if (pass.length < 6) {
            alert("La contraseña debe tener al menos 6 caracteres.");
            return;
        }
        const msgElem = document.getElementById("registerMsg");
        if (msgElem) {
            msgElem.innerHTML = `<span style="color: green">¡Bienvenido/a, ${nombre}!</span>`;
        }
        registerForm.reset();
    });
}
// 8. MODALES
window.showModal = function (title, body) {
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");
    if (modalTitle && modalBody && modal) {
        modalTitle.textContent = title;
        modalBody.innerHTML = body;
        modal.style.display = "flex";
    }
};
// 9. INICIALIZACIÓN
document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    updateCartUI();
    // Eventos de filtros
    filterType === null || filterType === void 0 ? void 0 : filterType.addEventListener("change", renderProducts);
    searchInput === null || searchInput === void 0 ? void 0 : searchInput.addEventListener("input", renderProducts);
    const closeBtn = document.getElementById("closeModalBtn");
    closeBtn === null || closeBtn === void 0 ? void 0 : closeBtn.addEventListener("click", () => {
        if (modal)
            modal.style.display = "none";
    });
});
export {};
