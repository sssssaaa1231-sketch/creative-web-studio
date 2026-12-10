
document.addEventListener('DOMContentLoaded', () => {
  // MOBILE NAVIGATION
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.textContent = isOpen ? '×' : '☰';
    toggle.setAttribute('aria-expanded', isOpen);
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.textContent = '☰';
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // MENU SEARCH AND FILTERS
  const cards = [...document.querySelectorAll('.product-card')];
  const search = document.querySelector('#menuSearch');
  const filters = document.querySelectorAll('.filter-btn');
  const noResults = document.querySelector('#noResults');

  let activeCategory = 'all';

  function filterMenu() {
    const term = search.value.toLowerCase().trim();
    let visible = 0;

    cards.forEach(card => {
      const categoryMatch =
        activeCategory === 'all' ||
        card.dataset.category === activeCategory;

      const searchMatch =
        card.textContent.toLowerCase().includes(term);

      card.hidden = !(categoryMatch && searchMatch);

      if (!card.hidden) visible++;
    });

    noResults.hidden = visible !== 0;
  }

  filters.forEach(button => {
    button.addEventListener('click', () => {
      filters.forEach(item => item.classList.remove('active'));
      button.classList.add('active');
      activeCategory = button.dataset.category;
      filterMenu();
    });
  });

  search.addEventListener('input', filterMenu);

  // MODAL HELPERS
  function openModal(id) {
    document.getElementById(id).classList.add('open');
    document.getElementById(id).setAttribute('aria-hidden', 'false');
  }

  function closeModal(id) {
    document.getElementById(id).classList.remove('open');
    document.getElementById(id).setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-close]').forEach(button => {
    button.addEventListener('click', () => {
      closeModal(button.dataset.close);
    });
  });

  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', event => {
      if (event.target === modal) closeModal(modal.id);
    });
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      document.querySelectorAll('.modal.open').forEach(modal => {
        closeModal(modal.id);
      });
    }
  });

  // PRODUCT DETAILS
  cards.forEach(card => {
    card.querySelector('.details-btn').addEventListener('click', () => {
      document.querySelector('#detailTitle').textContent =
        card.querySelector('h3').textContent;

      document.querySelector('#detailDescription').textContent =
        card.querySelector('.product-info p').textContent;

      document.querySelector('#detailPrice').textContent =
        card.querySelector('.product-bottom strong').textContent;

      openModal('detailModal');
    });
  });

  // SHOPPING CART
  let cart = [];

  const cartFloat = document.querySelector('#cartFloat');
  const cartCount = document.querySelector('#cartCount');
  const cartTotal = document.querySelector('#cartTotal');
  const cartItems = document.querySelector('#cartItems');
  const cartModalTotal = document.querySelector('#cartModalTotal');

  function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity, 0
    );

    cartCount.textContent = count;
    cartTotal.textContent = '$' + total.toFixed(2);
    cartModalTotal.textContent = '$' + total.toFixed(2);

    cartFloat.hidden = count === 0;

    cartItems.innerHTML = '';

    if (cart.length === 0) {
      cartItems.textContent = 'Your cart is empty.';
      return;
    }

    cart.forEach(item => {
      const line = document.createElement('div');
      line.className = 'cart-line';

      const name = document.createElement('span');
      name.textContent =
        `${item.name} × ${item.quantity} — $${(item.price * item.quantity).toFixed(2)}`;

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Remove';

      remove.addEventListener('click', () => {
        cart = cart.filter(product => product.name !== item.name);
        updateCart();
      });

      line.append(name, remove);
      cartItems.appendChild(line);
    });
  }

  cards.forEach(card => {
    card.querySelector('.add-cart-btn').addEventListener('click', event => {
      const name = card.querySelector('h3').textContent;

      const price = Number(
        card.querySelector('.product-bottom strong')
          .textContent.replace('$', '')
      );

      const existing = cart.find(item => item.name === name);

      if (existing) {
        existing.quantity++;
      } else {
        cart.push({ name, price, quantity: 1 });
      }

      updateCart();

      const button = event.currentTarget;
      button.textContent = 'Added ✓';

      setTimeout(() => {
        button.textContent = 'Add +';
      }, 1000);
    });
  });

  document.querySelector('#openCart').addEventListener('click', () => {
    updateCart();
    openModal('cartModal');
  });

  // GALLERY IMAGE PREVIEW
  document.querySelectorAll('.gallery-item').forEach(button => {
    button.addEventListener('click', () => {
      const image = button.querySelector('img');

      document.querySelector('#lightboxImage').src = image.src;
      document.querySelector('#lightboxImage').alt = image.alt;

      openModal('imageModal');
    });
  });

  // RESERVATION DEMO FORM
  const form = document.querySelector('#reservationForm');
  const dateInput = document.querySelector('#visitDate');

  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split('T')[0];

  dateInput.min = localDate;

  form.addEventListener('submit', event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    document.querySelector('#formStatus').textContent =
      'Thank you! Your demo reservation request has been received on this page.';

    form.reset();
    dateInput.min = localDate;
  });

  updateCart();
});
