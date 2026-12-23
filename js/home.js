const MEN_CATEGORIES = ["mens-shirts", "mens-shoes", "mens-watches"];
const CATEGORY_LABELS = {
  "mens-shirts": "SHIRTS", "mens-shoes": "SHOES", "mens-watches": "WATCHES"
};

async function loadHome() {
  const categoryContainer = document.getElementById("categoryContainer");
  const featuredContainer = document.getElementById("featuredProducts");
  if (!categoryContainer || !featuredContainer) return;

  categoryContainer.innerHTML = MEN_CATEGORIES.map(category => `
    <a class="category-tile" href="products.html?category=${category}">
      <span>SCOTT. / 0${MEN_CATEGORIES.indexOf(category) + 1}</span>
      <h3>${CATEGORY_LABELS[category]}</h3><b>EXPLORE ↗</b>
    </a>`).join("");

  try {
    const responses = await Promise.all(MEN_CATEGORIES.map(category =>
      fetch(`https://dummyjson.com/products/category/${category}?limit=8`)
    ));
    const results = await Promise.all(responses.map(response => {
      if (!response.ok) throw new Error("Could not load products");
      return response.json();
    }));
    const products = results.flatMap(result => result.products).slice(0, 8);
    featuredContainer.innerHTML = products.map(productCardHTML).join("");
    featuredContainer.querySelectorAll(".add-cart-btn").forEach(button => {
      button.addEventListener("click", () => {
        const product = products.find(item => item.id === Number(button.dataset.id));
        addToCart(product);
      });
    });
  } catch (error) {
    console.error(error);
    featuredContainer.innerHTML = "<p>Products could not be loaded. Please refresh the page.</p>";
  }
}
loadHome();
