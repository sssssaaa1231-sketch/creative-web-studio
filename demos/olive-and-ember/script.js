document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  const menuSearch = document.getElementById("menuSearch");
  const menuFilters = document.getElementById("menuFilters");
  const productCards = document.querySelectorAll(".product-card");
  const noResults = document.getElementById("noResults");

  const cartDrawer = document.getElementById("cartDrawer");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const headerCartButton = document.getElementById("headerCartButton");
  const closeCart = document.getElementById("closeCart");
  const bannerOrderButton = document.getElementById("bannerOrderButton");

  const cartItemsContainer = document.getElementById("cartItems");
  const cartSubtotal = document.getElementById("cartSubtotal");
  const deliveryEstimate = document.getElementById("deliveryEstimate");
  const cartGrandTotal = document.getElementById("cartGrandTotal");
  const cartCount = document.getElementById("headerCartCount");
  const checkoutButton = document.getElementById("checkoutButton");

  const detailModal = document.getElementById("detailModal");
  const detailTitle = document.getElementById("detailTitle");
  const detailDescription = document.getElementById("detailDescription");
  const detailPrice = document.getElementById("detailPrice");
  const detailAddButton = document.getElementById("detailAddButton");

  const checkoutModal = document.getElementById("checkoutModal");
  const checkoutForm = document.getElementById("checkoutForm");
  const checkoutStatus = document.getElementById("checkoutStatus");

  const reservationForm = document.getElementById("reservationForm");
  const formStatus = document.getElementById("formStatus");
  const visitDate = document.getElementById("visitDate");

  const toast = document.getElementById("cartToast");
  const toastMessage = document.getElementById("toastMessage");
  const toastViewCart = document.getElementById("toastViewCart");
  const toastClose = document.getElementById("toastClose");

  const imageModal = document.getElementById("imageModal");
  const lightboxImage = document.getElementById("lightboxImage");

  let cart = [];
  let selectedProduct = null;
  let toastTimer = null;

  const money = amount => "$" + amount.toFixed(2);

  // MOBILE NAVIGATION

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "×" : "☰";
    });

    mainNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // MENU SEARCH AND FILTERS

  let activeCategory = "all";

  function filterMenu() {
    const searchText = menuSearch.value.trim().toLowerCase();
    let visibleCount = 0;

    productCards.forEach(card => {
      const category = card.dataset.category || "";
      const name = card.dataset.name || "";
      const description = card.querySelector(".product-info > p")?.textContent || "";

      const matchesCategory =
        activeCategory === "all" || category === activeCategory;

      const matchesSearch =
        name.toLowerCase().includes(searchText) ||
        description.toLowerCase().includes(searchText);

      const visible = matchesCategory && matchesSearch;

      card.hidden = !visible;

      if (visible) visibleCount++;
    });

    if (noResults) {
      noResults.hidden = visibleCount !== 0;
    }
  }

  if (menuFilters) {
    menuFilters.querySelectorAll(".filter-btn").forEach(button => {
      button.addEventListener("click", () => {
        menuFilters.querySelectorAll(".filter-btn").forEach(btn => {
          btn.classList.remove("active");
        });

        button.classList.add("active");
        activeCategory = button.dataset.category || "all";
        filterMenu();
      });
    });
  }

  if (menuSearch) {
    menuSearch.addEventListener("input", filterMenu);
  }

  // TOAST NOTIFICATION

  function showToast(message) {
    if (!toast) return;

    toastMessage.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);
  }

  if (toastClose) {
    toastClose.addEventListener("click", () => {
      toast.classList.remove("show");
    });
  }

  // CART DRAWER

  function openCart() {
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    modalBackdrop.classList.add("show");
    document.body.style.overflow = "hidden";
  }

  function closeCartDrawer() {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");

    if (!document.querySelector(".modal.open")) {
      modalBackdrop.classList.remove("show");
      document.body.style.overflow = "";
    }
  }

  if (headerCartButton) {
    headerCartButton.addEventListener("click", openCart);
  }

  if (closeCart) {
    closeCart.addEventListener("click", closeCartDrawer);
  }

  if (bannerOrderButton) {
    bannerOrderButton.addEventListener("click", () => {
      document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
      });
    });
  }

  if (toastViewCart) {
    toastViewCart.addEventListener("click", () => {
      toast.classList.remove("show");
      openCart();
    });
  }

  // ADD PRODUCTS TO CART

  function getProductDetails(card) {
    const name = card.dataset.name;
    const priceText = card.querySelector(".product-bottom > strong")?.textContent || "$0";
    const price = Number(priceText.replace(/[^0-9.]/g, ""));

    return { name, price };
  }

  function addToCart(product) {
    const existing = cart.find(item => item.name === product.name);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({
        name: product.name,
        price: product.price,
        quantity: 1
      });
    }

    updateCart();
    showToast(product.name + " added to your bag");
  }

  document.querySelectorAll(".add-cart-btn").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".product-card");
      if (!card) return;

      addToCart(getProductDetails(card));
    });
  });

  // UPDATE CART DISPLAY

  function updateCart() {
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const delivery = itemCount > 0 ? 2.50 : 0;
    const total = subtotal + delivery;

    cartCount.textContent = itemCount;
    cartSubtotal.textContent = money(subtotal);
    deliveryEstimate.textContent = money(delivery);
    cartGrandTotal.textContent = money(total);

    checkoutButton.disabled = itemCount === 0;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML =
        '<p class="empty-cart">Your bag is waiting for something delicious.</p>';
      return;
    }

    cartItemsContainer.innerHTML = "";

    cart.forEach(item => {
      const row = document.createElement("div");
      row.className = "cart-item";

      const information = document.createElement("div");

      const heading = document.createElement("h4");
      heading.textContent = item.name;

      const price = document.createElement("p");
      price.textContent = money(item.price) + " each";

      information.append(heading, price);

      const controls = document.createElement("div");
      controls.className = "cart-item-controls";

      const minus = document.createElement("button");
      minus.type = "button";
      minus.textContent = "−";
      minus.setAttribute("aria-label", "Decrease quantity");

      const quantity = document.createElement("span");
      quantity.textContent = item.quantity;

      const plus = document.createElement("button");
      plus.type = "button";
      plus.textContent = "+";
      plus.setAttribute("aria-label", "Increase quantity");

      minus.addEventListener("click", () => changeQuantity(item.name, -1));
      plus.addEventListener("click", () => changeQuantity(item.name, 1));

      controls.append(minus, quantity, plus);
      row.append(information, controls);
      cartItemsContainer.appendChild(row);
    });
  }

  function changeQuantity(name, change) {
    const item = cart.find(product => product.name === name);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
      cart = cart.filter(product => product.name !== name);
    }

    updateCart();
  }

  // PRODUCT DETAILS MODAL

  function openModal(modal) {
    if (!modal) return;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    modalBackdrop.classList.add("show");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modal) {
    if (!modal) return;

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");

    if (!document.querySelector(".modal.open") && !cartDrawer.classList.contains("open")) {
      modalBackdrop.classList.remove("show");
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll(".details-btn").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".product-card");
      if (!card) return;

      selectedProduct = getProductDetails(card);

      detailTitle.textContent = selectedProduct.name;
      detailDescription.textContent =
        card.querySelector(".product-info > p").textContent;
      detailPrice.textContent = money(selectedProduct.price);

      openModal(detailModal);
    });
  });

  if (detailAddButton) {
    detailAddButton.addEventListener("click", () => {
      if (!selectedProduct) return;

      addToCart(selectedProduct);
      closeModal(detailModal);
    });
  }

  // CLOSE MODALS

  document.querySelectorAll("[data-close]").forEach(button => {
    button.addEventListener("click", () => {
      const modal = document.getElementById(button.dataset.close);
      closeModal(modal);
    });
  });

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", () => {
      closeCartDrawer();

      document.querySelectorAll(".modal.open").forEach(modal => {
        closeModal(modal);
      });
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeCartDrawer();

      document.querySelectorAll(".modal.open").forEach(modal => {
        closeModal(modal);
      });
    }
  });

  // GALLERY LIGHTBOX

  document.querySelectorAll(".gallery-item").forEach(button => {
    button.addEventListener("click", () => {
      const image = button.querySelector("img");
      if (!image) return;

      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;

      openModal(imageModal);
    });
  });

  // RESERVATION FORM

  if (visitDate) {
    const today = new Date();
    const localDate = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    visitDate.min = localDate;
  }

  if (reservationForm) {
    reservationForm.addEventListener("submit", event => {
      event.preventDefault();

      if (!reservationForm.reportValidity()) return;

      formStatus.textContent =
        "Thank you! Your demo reservation request has been prepared.";

      reservationForm.reset();

      if (visitDate) {
        const today = new Date();
        visitDate.min = new Date(
          today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];
      }
    });
  }

  // DEMO CHECKOUT

  if (checkoutButton) {
    checkoutButton.addEventListener("click", () => {
      if (cart.length === 0) return;

      closeCartDrawer();
      openModal(checkoutModal);
      checkoutStatus.textContent = "";
    });
  }

  if (checkoutForm) {
    checkoutForm.addEventListener("submit", event => {
      event.preventDefault();

      if (!checkoutForm.reportValidity()) return;

      checkoutStatus.textContent =
        "Demo order completed! No real order or payment was processed.";

      checkoutForm.reset();
      cart = [];
      updateCart();

      setTimeout(() => {
        closeModal(checkoutModal);
      }, 2200);
    });
  }

  // INITIAL CART STATE

  updateCart();
});
