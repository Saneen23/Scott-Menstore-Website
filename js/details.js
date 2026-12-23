async function loadProductDetails() {
  const container = document.getElementById("productDetails");
  const id = new URLSearchParams(location.search).get("id");
  if (!id) {
    container.innerHTML = "<p>Product ID is missing. Return to the shop and choose a product.</p>";
    return;
  }
  try {
    const response = await fetch(`https://dummyjson.com/products/${encodeURIComponent(id)}`);
    if (!response.ok) throw new Error("Product not found");
    const product = await response.json();
    if (!["mens-shirts", "mens-shoes", "mens-watches"].includes(product.category)) {
      throw new Error("This item is not part of the men's collection.");
    }
    container.innerHTML = `
      <div class="detail-image"><img src="${escapeHTML(product.thumbnail)}" alt="${escapeHTML(product.title)}"></div>
      <div class="detail-copy">
        <p class="eyebrow">${escapeHTML(product.category.replaceAll("-", " ").toUpperCase())}</p>
        <h1>${escapeHTML(product.title)}</h1><p class="rating">★ ${product.rating} / 5</p>
        <p class="detail-description">${escapeHTML(product.description)}</p>
        <h2>${formatPrice(product.price)}</h2><p class="stock-note">${product.stock} items shown in sample stock data</p>
        <button id="addToCartButton" class="button button-dark">ADD TO BAG ↗</button>
      </div>`;
    document.getElementById("addToCartButton").addEventListener("click", () => addToCart(product));
  } catch (error) {
    console.error(error);
    container.innerHTML = `<p>${escapeHTML(error.message)} <a href="products.html">Go back to shop</a>.</p>`;
  }
}
loadProductDetails();
