
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.toggle');
  const nav = document.querySelector('.demohead nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.textContent = open ? '×' : '☰';
      toggle.setAttribute('aria-expanded', open);
    });
  }

  const cards = document.querySelectorAll('.menu-card');
  const filters = document.querySelectorAll('.filter-btn');
  const search = document.querySelector('#menuSearch');
  const noResults = document.querySelector('#noResults');

  let category = 'all';

  function filterMenu() {
    let count = 0;
    const term = search.value.toLowerCase().trim();

    cards.forEach(card => {
      const matchesCategory =
        category === 'all' || card.dataset.category === category;

      const matchesSearch =
        card.textContent.toLowerCase().includes(term);

      card.hidden = !(matchesCategory && matchesSearch);
      if (!card.hidden) count++;
    });

    noResults.hidden = count !== 0;
  }

  filters.forEach(button => {
    button.addEventListener('click', () => {
      filters.forEach(item => item.classList.remove('active'));
      button.classList.add('active');
      category = button.dataset.category;
      filterMenu();
    });
  });

  search.addEventListener('input', filterMenu);

  const modal = document.querySelector('#menuModal');

  document.querySelectorAll('.details-btn').forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.menu-card');

      document.querySelector('#modalTitle').textContent =
        card.querySelector('h3').textContent;

      document.querySelector('#modalDescription').textContent =
        button.dataset.description;

      document.querySelector('#modalPrice').textContent =
        button.dataset.price;

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.querySelector('.modal-close').addEventListener('click', closeModal);

  modal.addEventListener('click', event => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeModal();
  });

  let cart = [];

  const cartBar = document.createElement('div');
  cartBar.className = 'cart-bar';
  cartBar.innerHTML = `
    <span id="cartSummary">0 items · $0.00</span>
    <button type="button" id="viewCart">View Cart</button>
  `;
  document.body.appendChild(cartBar);

  cards.forEach(card => {
    const bottom = card.querySelector('.menu-bottom');

    if (!bottom.querySelector('.add-cart-btn')) {
      const button = document.createElement('button');
      button.className = 'add-cart-btn';
      button.type = 'button';
      button.textContent = 'Add to Cart';
      bottom.insertBefore(button, bottom.querySelector('.details-btn'));
    }
  });

  function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity, 0
    );

    document.querySelector('#cartSummary').textContent =
      `${count} items · $${total.toFixed(2)}`;

    cartBar.classList.toggle('visible', count > 0);
  }

  document.querySelectorAll('.add-cart-btn').forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.menu-card');
      const name = card.querySelector('h3').textContent;
      const price = parseFloat(
        card.querySelector('.menu-bottom b').textContent.replace(/[^\d.]/g, '')
      );

      const existing = cart.find(item => item.name === name);

      if (existing) {
        existing.quantity++;
      } else {
        cart.push({ name, price, quantity: 1 });
      }

      updateCart();
      button.textContent = 'Added ✓';
      setTimeout(() => button.textContent = 'Add to Cart', 1000);
    });
  });

  document.querySelector('#viewCart').addEventListener('click', () => {
    if (!cart.length) return;

    const details = cart.map(item =>
      `${item.name} x ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}`
    ).join('\n');

    alert('YOUR CART\n\n' + details + '\n\nDemo cart only. No real order is placed.');
  });

  const form = document.querySelector('.demoform');

  form.addEventListener('submit', event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    form.querySelector('.demo-status').textContent =
      'Thank you! Your demo booking request has been received on this page only.';

    form.reset();
  });
});
