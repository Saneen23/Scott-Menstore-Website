// Shared functions used by the product, details and cart pages.
document.addEventListener("componentsLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => navMenu.classList.toggle("active"));
  }
  updateCartCount();
});

function getCart() {
  try { return JSON.parse(localStorage.getItem("scottCart")) || []; }
  catch (error) { return []; }
}

function saveCart(cart) {
  localStorage.setItem("scottCart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const countElement = document.getElementById("cartCount");
  if (!countElement) return;
  const count = getCart().reduce((total, item) => total + item.quantity, 0);
  countElement.textContent = count;
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.quantity += 1;
  else cart.push({
    id: product.id, title: product.title, price: product.price,
    thumbnail: product.thumbnail, quantity: 1
  });
  saveCart(cart);
  alert("Added to your bag.");
}

function removeFromCart(productId) {
  saveCart(getCart().filter(item => item.id !== productId));
}

function updateQuantity(productId, change) {
  const cart = getCart();
  const item = cart.find(product => product.id === productId);
  if (!item) return;
  item.quantity += change;
  saveCart(cart.filter(product => product.quantity > 0));
}

function formatPrice(price) {
  return "₹" + Number(price * 83).toFixed(0); // Demo conversion from API USD prices to INR.
}

function escapeHTML(value) {
  const element = document.createElement("span");
  element.textContent = String(value ?? "");
  return element.innerHTML;
}

function productCardHTML(product) {
  return `
    <article class="product-card">
      <a class="product-image-link" href="product-details.html?id=${product.id}">
        <img src="${escapeHTML(product.thumbnail)}" alt="${escapeHTML(product.title)}" loading="lazy">
      </a>
      <div class="product-info">
        <p class="product-category">${escapeHTML(product.category.replaceAll("-", " "))}</p>
        <a href="product-details.html?id=${product.id}"><h3>${escapeHTML(product.title)}</h3></a>
        <div class="product-card-bottom"><strong>${formatPrice(product.price)}</strong>
          <button class="add-cart-btn" data-id="${product.id}" aria-label="Add ${escapeHTML(product.title)} to bag">+</button>
        </div>
      </div>
    </article>`;
}
