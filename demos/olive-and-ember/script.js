
document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

  const toggle = $(".menu-toggle");
  const nav = $(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.textContent = open ? "×" : "☰";
      toggle.setAttribute("aria-expanded", String(open));
    });

    $$("a", nav).forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.textContent = "☰";
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const cards = $$(".product-card");
  const search = $("#menuSearch");
  const filters = $$(".filter-btn");
  const noResults = $("#noResults");
  let activeCategory = "all";

  function filterMenu() {
    const term = search ? search.value.toLowerCase().trim() : "";
    let visible = 0;

    cards.forEach(card => {
      const categoryMatch =
        activeCategory === "all" ||
        card.dataset.category === activeCategory;

      const searchMatch = card.textContent.toLowerCase().includes(term);
      card.hidden = !(categoryMatch && searchMatch);

      if (!card.hidden) visible++;
    });

    if (noResults) noResults.hidden = visible > 0;
  }

  filters.forEach(button => {
    button.addEventListener("click", () => {
      filters.forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      activeCategory = button.dataset.category;
      filterMenu();
    });
  });

  if (search) search.addEventListener("input", filterMenu);

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  $$("[data-close]").forEach(button => {
    button.addEventListener("click", () => closeModal(button.dataset.close));
  });

  $$(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
      if (event.target === modal) closeModal(modal.id);
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      $$(".modal.open").forEach(modal => closeModal(modal.id));
    }
  });

  cards.forEach(card => {
    const details = $(".details-btn", card);

    if (details) {
      details.addEventListener("click", () => {
        const title = $("#detailTitle");
        const description = $("#detailDescription");
        const price = $("#detailPrice");

        if (title) title.textContent = $("h3", card)?.textContent || "";
        if (description) description.textContent = $(".product-info p", card)?.textContent || "";
        if (price) price.textContent = $(".product-bottom strong", card)?.textContent || "";

        openModal("detailModal");
      });
    }
  });

  let cart = [];

  const cartFloat = $("#cartFloat");
  const cartCount = $("#cartCount");
  const cartTotal = $("#cartTotal");
  const cartItems = $("#cartItems");
  const cartModalTotal = $("#cartModalTotal");

  function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cartCount) cartCount.textContent = count;
    if (cartTotal) cartTotal.textContent = "$" + total.toFixed(2);
    if (cartModalTotal) cartModalTotal.textContent = "$" + total.toFixed(2);
    if (cartFloat) cartFloat.hidden = count === 0;

    if (!cartItems) return;

    cartItems.replaceChildren();

    if (cart.length === 0) {
      cartItems.textContent = "Your cart is empty.";
      return;
    }

    cart.forEach(item => {
      const line = document.createElement("div");
      line.className = "cart-line";

      const name = document.createElement("span");
      name.textContent = `${item.name} × ${item.quantity} — $${(item.price * item.quantity).toFixed(2)}`;

      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Remove";

      remove.addEventListener("click", () => {
        cart = cart.filter(product => product.name !== item.name);
        updateCart();
      });

      line.append(name, remove);
      cartItems.appendChild(line);
    });
  }

  cards.forEach(card => {
    const addButton = $(".add-cart-btn", card);

    if (!addButton) return;

    addButton.addEventListener("click", () => {
      const name = $("h3", card)?.textContent || "Dish";
      const priceText = $(".product-bottom strong", card)?.textContent || "$0";
      const price = Number(priceText.replace(/[^0-9.]/g, ""));

      const existing = cart.find(item => item.name === name);

      if (existing) {
        existing.quantity++;
      } else {
        cart.push({ name, price, quantity: 1 });
      }

      updateCart();
      addButton.textContent = "Added ✓";

      setTimeout(() => {
        addButton.textContent = "Add +";
      }, 1000);
    });
  });

  const openCart = $("#openCart");

  if (openCart) {
    openCart.addEventListener("click", () => {
      updateCart();
      openModal("cartModal");
    });
  }

  $$(".gallery-item").forEach(button => {
    button.addEventListener("click", () => {
      const image = $("img", button);
      const preview = $("#lightboxImage");

      if (image && preview) {
        preview.src = image.src;
        preview.alt = image.alt;
        openModal("imageModal");
      }
    });
  });

  const form = $("#reservationForm");
  const dateInput = $("#visitDate");

  if (form && dateInput) {
    const today = new Date();
    const localDate = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localDate;

    form.addEventListener("submit", event => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const status = $("#formStatus");
      if (status) {
        status.textContent =
          "Thank you! Your demo reservation request has been received.";
      }

      form.reset();
      dateInput.min = localDate;
    });
  }

  updateCart();
});
