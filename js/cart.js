function displayCartItems() {
  const container = document.getElementById("cartItems");
  const cart = getCart();
  if (!cart.length) {
    container.innerHTML = `<div class="empty-cart"><h2>Your bag is empty.</h2><p>Find something that feels like you.</p><a class="button button-dark" href="products.html">START SHOPPING ↗</a></div>`;
  } else {
    container.innerHTML = cart.map(item => `
      <article class="cart-item">
        <img src="${escapeHTML(item.thumbnail)}" alt="${escapeHTML(item.title)}">
        <div class="cart-item-info"><p class="product-category">SCOTT. / SELECTED</p><h3>${escapeHTML(item.title)}</h3>
          <strong>${formatPrice(item.price)}</strong>
          <div class="quantity-controls"><button class="quantity-btn" data-id="${item.id}" data-change="-1">−</button>
          <span>${item.quantity}</span><button class="quantity-btn" data-id="${item.id}" data-change="1">+</button></div>
        </div>
        <button class="remove-btn" data-id="${item.id}">REMOVE</button>
      </article>`).join("");
    container.querySelectorAll(".quantity-btn").forEach(button => button.addEventListener("click", () => {
      updateQuantity(Number(button.dataset.id), Number(button.dataset.change)); displayCartItems();
    }));
    container.querySelectorAll(".remove-btn").forEach(button => button.addEventListener("click", () => {
      removeFromCart(Number(button.dataset.id)); displayCartItems();
    }));
  }
  updateCartSummary();
}

function updateCartSummary() {
  const subtotal = getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartSubtotal").textContent = formatPrice(subtotal);
  document.getElementById("cartTotal").textContent = formatPrice(subtotal);
}

document.getElementById("checkoutButton").addEventListener("click", () => {
  const cart = getCart();
  if (!cart.length) alert("Your bag is empty.");
  else alert("Demo checkout complete! This project does not process real payments.");
});
displayCartItems();
