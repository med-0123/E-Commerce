// =========================
// Shop page: products, filters, search & sort
// =========================

// Products data
const products = [
  ["Pulse Ultra Smartwatch", 199, "Watches", 4.9, "1.4k", "photo-1523275335684-37898b6baf30"],
  ["Pulse Active Band", 149, "Watches", 4.7, "980", "photo-1508057198894-247b23fe5ade"],
  ["Pulse Sport Edition", 129, "Watches", 4.6, "640", "photo-1544117519-31a4b719223d"],
  ["Aura Minimal Watch", 119, "Watches", 4.5, "420", "photo-1524805444758-089113d48a6d"],
  ["Pulse Rugged", 169, "Watches", 4.8, "760", "photo-1523275335684-37898b6baf30"],

  ["Studio Pro Headphones", 89, "Audio", 4.7, "1.1k", "photo-1505740420928-5e560c06d30e"],
  ["AirBeat Wireless Buds", 59, "Audio", 4.6, "850", "photo-1606220945770-b5b6c2c55bf1"],
  ["SoundWave Speaker", 79, "Audio", 4.8, "510", "photo-1608043152269-423dbba4e7e1"],
  ["QuietComfort Headset", 149, "Audio", 4.9, "1.2k", "photo-1546435770-a3e426bf472b"],
  ["Mini Bass Pods", 49, "Audio", 4.4, "390", "photo-1590658268037-6bf12165a8df"],

  ["Nova X Smartphone", 699, "Phones", 4.8, "2.1k", "photo-1511707171634-5f897ff02aa9"],
  ["Nova Lite", 399, "Phones", 4.5, "920", "photo-1598327105666-5b89351aff97"],
  ["PixelEdge Phone", 599, "Phones", 4.7, "1.3k", "photo-1511707171634-5f897ff02aa9"],
  ["Pocket One", 299, "Phones", 4.3, "510", "photo-1512499617640-c74ae3a79d37"],
  ["Nova Max", 799, "Phones", 4.9, "1.8k", "photo-1592899677977-9c10ca588bbd"],

  ["Focus 4K Camera", 549, "Cameras", 4.8, "730", "photo-1516035069371-29a1b244cc32"],
  ["SnapShot Compact", 329, "Cameras", 4.5, "460", "photo-1502920917128-1aa500764cbd"],
  ["ActionCam Mini", 199, "Cameras", 4.6, "610", "photo-1526170375885-4d8ecf77b99f"],
  ["Studio DSLR", 899, "Cameras", 4.9, "1.5k", "photo-1502920917128-1aa500764cbd"],

  ["MagSafe Charger", 29, "Accessories", 4.6, "1.1k", "photo-1586953208448-b95a79798f07"],
  ["Everyday Backpack", 69, "Accessories", 4.7, "780", "photo-1553062407-98eeb64c6a62"],
  ["Smart Desk Lamp", 45, "Accessories", 4.5, "350", "photo-1507473885765-e6ed057f782c"],
  ["Travel Power Bank", 39, "Accessories", 4.6, "920", "photo-1609091839311-d5365f9ff1c5"]
];

// Create 50 products
const allProducts = [];

for (let round = 0; round < 2; round++) {
  products.forEach((product, index) => {
    const [name, price, category, rate, reviews, image] = product;

    allProducts.push({
      name: name + (round === 0 ? "" : " Plus"),
      price: Math.min(900, price + round * 20),
      category: category,
      rate: rate,
      reviews: reviews,
      image: `https://images.unsplash.com/${image}?auto=format&fit=crop&w=700&q=85`,
      isNew: index === 0
    });
  });
}

// Add extra products to reach 50
while (allProducts.length < 50) {
  const product = products[allProducts.length % products.length];

  allProducts.push({
    name: product[0] + " Edition",
    price: product[1] + 30,
    category: product[2],
    rate: product[3],
    reviews: product[4],
    image: `https://images.unsplash.com/${product[5]}?auto=format&fit=crop&w=700&q=85`,
    isNew: false
  });
}

// HTML Elements
const grid = document.getElementById("products-grid");
const count = document.getElementById("products-count");
const priceRange = document.getElementById("price-range");
const maxPriceLabel = document.getElementById("max-price-label");
const categoryButtons = document.querySelectorAll(".category-btn");
const searchInput = document.getElementById("product-search");
const sortSelect = document.getElementById("sort-select");

// Current filters
let activeCategory = "all";
let maxPrice = Number(priceRange.value);
let searchTerm = "";
let sortBy = "featured";

// Show the real number of products in each category button
function updateCategoryCounts() {

  categoryButtons.forEach(button => {

    const category = button.dataset.category;

    const total = category === "all"
      ? allProducts.length
      : allProducts.filter(product => product.category === category).length;

    button.querySelector("span").textContent = total;

  });

}

// Sort a list of products
function sortProducts(list) {

  const sorted = [...list];

  if (sortBy === "price-asc") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    sorted.sort((a, b) => b.rate - a.rate);
  }

  return sorted;
}

// Display products
function renderProducts() {

  const visibleProducts = allProducts.filter(product => {
    const matchesCategory =
      activeCategory === "all" || product.category === activeCategory;

    const matchesPrice = product.price <= maxPrice;

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesPrice && matchesSearch;
  });

  count.textContent = `Showing ${visibleProducts.length} products`;

  if (visibleProducts.length === 0) {
    grid.innerHTML = '<p class="no-products">No products found.</p>';
    return;
  }

  grid.innerHTML = sortProducts(visibleProducts).map(product => `
        <article
            class="product-card"
            data-name="${product.name}"
            data-price="${product.price}"
            data-img="${product.image}"
            data-category="${product.category}"
            data-rate="${product.rate}"
            data-reviews="${product.reviews}"
        >

            <div class="product-image-wrap">

                ${product.isNew ? '<span class="product-tag">New</span>' : ''}

                <span class="product-category">${product.category}</span>

                <img
                    class="product-image"
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

            </div>

            <div class="product-info">

                <div class="product-title-row">
                    <h3 class="product-title">${product.name}</h3>
                    <span class="product-price">$${product.price}</span>
                </div>

                <p class="product-rating">
                    <span class="star">★</span>
                    ${product.rate} (${product.reviews} reviews)
                </p>

                <div class="product-actions">
                    <button class="add-cart" type="button">Add to Cart</button>
                    <button class="view-btn" type="button">View</button>
                </div>

            </div>

        </article>
    `).join("");
}

// Select a category button
function selectCategory(button) {

  categoryButtons.forEach(item => {
    item.classList.remove("selected");
  });

  button.classList.add("selected");

  activeCategory = button.dataset.category;

  renderProducts();

}

// Category filter
categoryButtons.forEach(button => {

  button.addEventListener("click", () => {
    selectCategory(button);
  });

});

// Price filter
priceRange.addEventListener("input", () => {

  maxPrice = Number(priceRange.value);

  maxPriceLabel.textContent = `$${maxPrice}`;

  renderProducts();

});

// Search
searchInput.addEventListener("input", () => {

  searchTerm = searchInput.value.trim().toLowerCase();

  renderProducts();

});

// Sort
sortSelect.addEventListener("change", () => {

  sortBy = sortSelect.value;

  renderProducts();

});

// Open a category from the link, e.g. shop.html?category=Watches
const urlCategory = new URLSearchParams(window.location.search).get("category");

if (urlCategory) {

  const matchedButton = Array.from(categoryButtons).find(button =>
    button.dataset.category.toLowerCase() === urlCategory.toLowerCase()
  );

  if (matchedButton) {
    activeCategory = matchedButton.dataset.category;
    categoryButtons.forEach(item => item.classList.remove("selected"));
    matchedButton.classList.add("selected");
  }

}

// Show products when page loads
updateCategoryCounts();
renderProducts();
