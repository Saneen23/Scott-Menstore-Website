export function createNavbar() {
  return `
    <header class="site-header">
      <div class="nav-inner">
        <a class="brand" href="index.html">SCOTT<span>.</span></a>
        <button id="menuToggle" class="menu-toggle" aria-label="Open menu">☰</button>
        
        <nav id="navMenu" class="nav-links">
          <a href="index.html">HOME</a><a href="products.html">SHOP</a><a href="contact.html">CONTACT</a>
          <a href="cart.html">BAG <span id="cartCount" class="cart-count">0</span></a>
        </nav>
      </div>
    </header>`;
}
