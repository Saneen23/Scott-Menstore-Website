let allProducts = [];
let visibleProducts = [];

async function getProducts() {
  const container = document.getElementById("productsContainer");
  try {
    const responses = await Promise.all(["mens-shirts", "mens-shoes", "mens-watches"].map(category =>
      fetch(`https://dummyjson.com/products/category/${category}?limit=0`)
    ));
    const results = await Promise.all(responses.map(response => {
      if (!response.ok) throw new Error("API request failed");
      return response.json();
    }));
    allProducts = results.flatMap(result => result.products);
    loadCategoryOptions();
    applyInitialCategory();
    applyFilters();
  } catch (error) {
    console.error(error);
    container.innerHTML = "<p>Unable to load the collection. Check your internet connection and refresh.</p>";
  }
}

function loadCategoryOptions() {
  const select = document.getElementById("categoryFilter");
  [...new Set(allProducts.map(product => product.category))].forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category.replaceAll("-", " ").toUpperCase();
    select.appendChild(option);
  });
}

function applyInitialCategory() {
  const requested = new URLSearchParams(location.search).get("category");
  if (requested && allProducts.some(product => product.category === requested)) {
    document.getElementById("categoryFilter").value = requested;
  }
}

function applyFilters() {
  const search = document.getElementById("searchInput").value.toLowerCase().trim();
  const category = document.getElementById("categoryFilter").value;
  visibleProducts = allProducts.filter(product => {
    const matchesText = product.title.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);
    const matchesCategory = category === "all" || product.category === category;
    return matchesText && matchesCategory;
  });

  const sort = document.getElementById("sortFilter").value;
  if (sort === "low-high") visibleProducts.sort((a, b) => a.price - b.price);
  if (sort === "high-low") visibleProducts.sort((a, b) => b.price - a.price);
  if (sort === "name") visibleProducts.sort((a, b) => a.title.localeCompare(b.title));
  displayProducts();
}

function displayProducts() {
  const container = document.getElementById("productsContainer");
  document.getElementById("productCount").textContent = visibleProducts.length;
  if (!visibleProducts.length) {
    container.innerHTML = "<p>No products match your search.</p>";
    return;
  }
  container.innerHTML = visibleProducts.map(productCardHTML).join("");
  container.querySelectorAll(".add-cart-btn").forEach(button => {
    button.addEventListener("click", () => {
      const product = visibleProducts.find(item => item.id === Number(button.dataset.id));
      addToCart(product);
    });
  });
}

document.getElementById("searchInput").addEventListener("input", applyFilters);
document.getElementById("categoryFilter").addEventListener("change", applyFilters);
document.getElementById("sortFilter").addEventListener("change", applyFilters);
getProducts();
