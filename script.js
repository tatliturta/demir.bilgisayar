const products = [
  {name:"Oyuncu Bilgisayarı",category:"Bilgisayar",price:32999,icon:"🖥️"},
  {name:"Ofis Dizüstü Bilgisayar",category:"Bilgisayar",price:21999,icon:"💻"},
  {name:"Oyuncu Klavyesi",category:"Aksesuar",price:1899,icon:"⌨️"},
  {name:"Kablosuz Mouse",category:"Aksesuar",price:999,icon:"🖱️"},
  {name:"32 GB DDR5 RAM",category:"Bileşen",price:3499,icon:"💾"},
  {name:"1 TB SSD",category:"Bileşen",price:2799,icon:"💽"},
  {name:"Oyuncu Monitörü",category:"Aksesuar",price:6999,icon:"🖥️"},
  {name:"Ekran Kartı",category:"Bileşen",price:15999,icon:"🎮"}
];

let cartCount = Number(localStorage.getItem("cartCount")) || 0;
const cartCountEl = document.getElementById("cartCount");
if (cartCountEl) cartCountEl.textContent = cartCount;

const cartButton = document.getElementById("cartButton");
if (cartButton) {
    cartButton.addEventListener("click", function() {
        alert("Sepetinizde " + cartCount + " ürün bulunmaktadır.");
    });
}

const grid = document.getElementById("productGrid");
const search = document.getElementById("searchInput");
const category = document.getElementById("categoryFilter");

function formatPrice(price) {
    return price.toLocaleString("tr-TR") + " TL";
}

function renderProducts() {
    if (!grid || !search || !category) return;

    const term = search.value.toLocaleLowerCase("tr-TR");
    const selected = category.value;

    const filtered = products.filter(p =>
        (selected === "Tümü" || p.category === selected) &&
        p.name.toLocaleLowerCase("tr-TR").includes(term)
    );

    grid.innerHTML = filtered.map(p => `
        <article class="product-card">
            <div class="product-visual">${p.icon}</div>
            <span class="tag">${p.category}</span>
            <h3>${p.name}</h3>
            <p>Kaliteli teknoloji ürünü.</p>
            <div class="product-bottom">
                <span class="price">${formatPrice(p.price)}</span>
                <button class="add-btn" data-index="${products.indexOf(p)}">
                + Sepete ekle
                </button>
            </div>
        </article>
    `).join("");
}

if (grid) {
    grid.addEventListener("click", function(e) {
        const button = e.target.closest(".add-btn");
        if (!button) return;

        cartCount++;
        localStorage.setItem("cartCount", cartCount);
        if (cartCountEl) cartCountEl.textContent = cartCount;

        alert("Ürün sepetinize eklendi!");
    });
}

if (search) search.addEventListener("input", renderProducts);
if (category) category.addEventListener("change", renderProducts);

const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        document.getElementById("formMessage").textContent = "Mesajınız başarıyla alındı!";
        this.reset();
    });
}

const partsGrid = document.getElementById("partsGrid");
const partsSearch = document.getElementById("partsSearchInput");

function renderParts() {
    if (!partsGrid) return;

    const term = partsSearch ? partsSearch.value.toLocaleLowerCase("tr-TR") : "";

    const filtered = products.filter(p =>
        p.category === "Bileşen" &&
        p.name.toLocaleLowerCase("tr-TR").includes(term)
    );

    partsGrid.innerHTML = filtered.map(p => `
        <article class="product-card">
            <div class="product-visual">${p.icon}</div>
            <span class="tag">${p.category}</span>
            <h3>${p.name}</h3>
            <p>Kaliteli bilgisayar bileşeni.</p>
            <div class="product-bottom">
                <span class="price">${formatPrice(p.price)}</span>
                <button class="add-btn" data-index="${products.indexOf(p)}">
                + Sepete ekle
                </button>
            </div>
        </article>
    `).join("");
}

if (partsGrid) {
    partsGrid.addEventListener("click", function(e) {
        const button = e.target.closest(".add-btn");
        if (!button) return;

        cartCount++;
        localStorage.setItem("cartCount", cartCount);
        if (cartCountEl) cartCountEl.textContent = cartCount;

        alert("Ürün sepetinize eklendi!");
    });
}

if (partsSearch) partsSearch.addEventListener("input", renderParts);

renderProducts();
renderParts();
