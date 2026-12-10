
document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

  const products = [
    {
      id: 1,
      name: "Classic Red Roses",
      category: "Roses",
      price: 3200,
      tag: "BESTSELLER",
      description: "A timeless arrangement of beautiful red roses.",
      image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: 2,
      name: "Blush Pink Roses",
      category: "Roses",
      price: 3500,
      tag: "POPULAR",
      description: "Soft pink roses for thoughtful moments.",
      image: "https://images.unsplash.com/photo-1548094967-e25a127d1d2e?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: 3,
      name: "White Rose Elegance",
      category: "Roses",
      price: 3800,
      tag: "ELEGANT",
      description: "Graceful white roses in a classic arrangement.",
      image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: 4,
      name: "Pastel Tulip Mix",
      category: "Tulips",
      price: 4200,
      tag: "NEW",
      description: "A charming mix of soft seasonal tulips.",
      image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: 5,
      name: "Pink Tulip Bouquet",
      category: "Tulips",
      price: 3900,
      tag: "FRESH PICK",
      description: "Delicate pink tulips for a cheerful surprise.",
      image: "https://images.unsplash.com/photo-1496857239036-1fb137683000?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: 6,
      name: "White Lily Collection",
      category: "Lilies",
      price: 4500,
      tag: "FAVOURITE",
      description: "Elegant lilies arranged with thoughtful detail.",
      image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: 7,
      name: "Pink Lily Bouquet",
      category: "Lilies",
      price: 4700,
      tag: "ELEGANT",
      description: "Lovely pink lilies for a graceful gift.",
      image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: 8,
      name: "Golden Sunflowers",
      category: "Sunflowers",
      price: 2900,
      tag: "CHEERFUL",
      description: "Bright sunflowers to bring a little sunshine.",
      image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: 9,
      name: "Sunshine Bouquet",
      category: "Sunflowers",
      price: 3400,
      tag: "POPULAR",
      description: "A warm bouquet inspired by sunny afternoons.",
      image: "https://images.unsplash.com/photo-1597848212624-e6c3b3e1e9f2?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: 10,
      name: "Purple Orchid Grace",
      category: "Orchids",
      price: 5200,
      tag: "PREMIUM",
      description: "A sophisticated orchid arrangement.",
      image: "https://images.unsplash.com/photo-1566907225472-514a8b1e1b6e?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: 11,
      name: "White Orchid Charm",
      category: "Orchids",
      price: 5600,
      tag: "PREMIUM",
      description: "A refined white orchid arrangement.",
      image: "https://images.unsplash.com/photo-1566945984208-4e9e7b5e4a0b?auto=format&fit=crop&w=800&q=85"
    },
    {
      id: 12,
      name: "Mixed Garden Bouquet",
      category: "Mixed",
      price: 4900,
      tag: "SPECIAL",
      description: "A colourful combination of seasonal flowers.",
      image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=85"
    }
  ];

  let cart = [];
  let activeCategory = "All";

  const productArea = $("#products");
  const cartPanel = $("#cartPanel");
  const overlay = $("#overlay");
  const checkoutModal = $("#checkoutModal");

  function money(value) {
    return "PKR " + value.toLocaleString("en-PK");
  }

  // Mobile navigation

  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      menuToggle.textContent = open ? "×" : "☰";
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    $$("a", mainNav).forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Product display and search

  function renderProducts() {
    const query = ($("#searchInput")?.value || "").toLowerCase().trim();

    const filtered = products.filter(product => {
      const categoryMatch =
        activeCategory === "All" || product.category === activeCategory;

      const searchMatch = (
        product.name + " " + product.category + " " + product.description
      ).toLowerCase().includes(query);

      return categoryMatch && searchMatch;
    });

    if (!filtered.length) {
      productArea.innerHTML =
        '<div class="empty-products">No flowers found. Try another search.</div>';
      return;
    }

    productArea.innerHTML = filtered.map(product => `
      <article class="product-card">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          <span class="product-tag">${product.tag}</span>
        </div>
        <div class="product-info">
          <p class="product-category">${product.category.toUpperCase()}</p>
          <h3>${product.name}</h3>
          <p class="product-description">${product.description}</p>
          <div class="product-bottom">
            <span class="product-price">${money(product.price)}</span>
            <button class="add-button" type="button" data-add="${product.id}">
              ADD TO BAG +
            </button>
          </div>
        </div>
      </article>
    `).join("");
  }

  $("#categories").addEventListener("click", event => {
    const button = event.target.closest(".category-btn");
    if (!button) return;

    $$(".category-btn").forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    activeCategory = button.dataset.category;
    renderProducts();
  });

  $("#searchInput").addEventListener("input", renderProducts);

  // Shopping bag

  function openCart() {
    cartPanel.classList.add("open");
    overlay.classList.add("show");
    cartPanel.setAttribute("aria-hidden", "false");
  }

  function closeCart() {
    cartPanel.classList.remove("open");
    overlay.classList.remove("show");
    cartPanel.setAttribute("aria-hidden", "true");
  }

  function addToCart(id) {
    const product = products.find(item => item.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
      existing.qty++;
    } else {
      cart.push({ ...product, qty: 1 });
    }

    renderCart();
    openCart();
  }

  function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);
    if (!item) return;

    item.qty += amount;

    if (item.qty <= 0) {
      cart = cart.filter(product => product.id !== id);
    }

    renderCart();
  }

  function removeFromCart(id) {
    cart = cart.filter(product => product.id !== id);
    renderCart();
  }

  function renderCart() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const delivery = subtotal === 0 || subtotal >= 5000 ? 0 : 250;
    const total = subtotal + delivery;

    $("#cartCount").textContent = count;
    $("#subtotal").textContent = money(subtotal);
    $("#delivery").textContent = delivery ? money(delivery) : (subtotal ? "FREE" : money(0));
    $("#grandTotal").textContent = money(total);

    const cartItems = $("#cartItems");

    if (!cart.length) {
      cartItems.innerHTML = `
        <div class="cart-empty">
          <strong>Your bag is waiting.</strong>
          <p>Discover something beautiful for someone special.</p>
        </div>
      `;
    } else {
      cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}">
          <div>
            <h4>${item.name}</h4>
            <p>${money(item.price)}</p>
            <div class="quantity-controls">
              <button type="button" data-minus="${item.id}" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" data-plus="${item.id}" aria-label="Increase quantity">+</button>
              <button type="button" class="remove-button" data-remove="${item.id}">REMOVE</button>
            </div>
          </div>
        </div>
      `).join("");
    }

    $("#checkoutBtn").disabled = cart.length === 0;
  }

  $("#products").addEventListener("click", event => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(Number(button.dataset.add));
  });

  $("#cartItems").addEventListener("click", event => {
    const plus = event.target.closest("[data-plus]");
    const minus = event.target.closest("[data-minus]");
    const remove = event.target.closest("[data-remove]");

    if (plus) changeQuantity(Number(plus.dataset.plus), 1);
    if (minus) changeQuantity(Number(minus.dataset.minus), -1);
    if (remove) removeFromCart(Number(remove.dataset.remove));
  });

  $("#openCart").addEventListener("click", openCart);
  $("#closeCart").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);

  // Checkout demo

  $("#checkoutBtn").addEventListener("click", () => {
    if (!cart.length) return;

    closeCart();
    checkoutModal.classList.add("show");
    checkoutModal.setAttribute("aria-hidden", "false");
    $("#confirmation").classList.remove("show");
    $("#checkoutForm").hidden = false;
  });

  function closeCheckout() {
    checkoutModal.classList.remove("show");
    checkoutModal.setAttribute("aria-hidden", "true");
  }

  $("#closeCheckout").addEventListener("click", closeCheckout);

  checkoutModal.addEventListener("click", event => {
    if (event.target === checkoutModal) closeCheckout();
  });

  $("#checkoutForm").addEventListener("submit", event => {
    event.preventDefault();

    if (!cart.length || !event.target.reportValidity()) return;

    const name = $("#customerName").value.trim();
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const delivery = subtotal >= 5000 ? 0 : 250;
    const total = subtotal + delivery;

    $("#checkoutForm").hidden = true;

    const confirmation = $("#confirmation");
    confirmation.innerHTML = `
      <h3>Thank you, ${name.replace(/[&<>"']/g, "")}!</h3>
      <p>Your demo order has been prepared.</p>
      <p><strong>Order total:</strong> ${money(total)}</p>
      <p>This is a portfolio demonstration. No real order or payment has been submitted.</p>
      <button type="button" class="button button-dark full-button" id="finishOrder">
        CONTINUE SHOPPING
      </button>
    `;

    confirmation.classList.add("show");

    cart = [];
    renderCart();

    $("#finishOrder").addEventListener("click", () => {
      closeCheckout();
      event.target.reset();
      confirmation.classList.remove("show");
      $("#checkoutForm").hidden = false;
    });
  });

  // Newsletter demo

  $("#newsletterForm").addEventListener("submit", event => {
    event.preventDefault();

    if (!event.target.reportValidity()) return;

    $("#newsletterMessage").textContent =
      "Thank you! This demo subscription has been received.";

    event.target.reset();
  });

  // Login and signup demo tabs

  const loginTab = $("#loginTab");
  const signupTab = $("#signupTab");
  const loginForm = $("#loginForm");
  const signupForm = $("#signupForm");
  const accountMessage = $("#accountMessage");

  loginTab.addEventListener("click", () => {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    loginForm.hidden = false;
    signupForm.hidden = true;
    accountMessage.textContent = "";
  });

  signupTab.addEventListener("click", () => {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    signupForm.hidden = false;
    loginForm.hidden = true;
    accountMessage.textContent = "";
  });

  loginForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!loginForm.reportValidity()) return;

    accountMessage.textContent =
      "This is a demo login interface. No real account is connected.";

    loginForm.reset();
  });

  signupForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!signupForm.reportValidity()) return;

    accountMessage.textContent =
      "Your demo sign-up form is working. No account details were saved.";

    signupForm.reset();
  });

  // Escape key

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeCart();
      closeCheckout();
    }
  });

  renderProducts();
  renderCart();
});
