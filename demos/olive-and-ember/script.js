
const toggle = document.querySelector('.toggle');
const nav = document.querySelector('.demohead nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.textContent = open ? '×' : '☰';
    toggle.setAttribute('aria-expanded', open);
  });
}

const search = document.querySelector('#menuSearch');
const cards = document.querySelectorAll('.menu-card');
const filters = document.querySelectorAll('.filter-btn');
const noResults = document.querySelector('#noResults');

let category = 'all';

function filterMenu() {
  let count = 0;
  const term = search ? search.value.toLowerCase().trim() : '';

  cards.forEach(card => {
    const matchesCategory =
      category === 'all' || card.dataset.category === category;

    const matchesSearch =
      card.textContent.toLowerCase().includes(term);

    card.hidden = !(matchesCategory && matchesSearch);

    if (!card.hidden) count++;
  });

  if (noResults) noResults.hidden = count !== 0;
}

filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    category = button.dataset.category;
    filterMenu();
  });
});

if (search) search.addEventListener('input', filterMenu);

const modal = document.querySelector('#menuModal');

if (modal) {
  const close = modal.querySelector('.modal-close');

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
    });
  });

  function closeModal() {
    modal.classList.remove('open');
  }

  if (close) close.addEventListener('click', closeModal);

  modal.addEventListener('click', event => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeModal();
  });
}

const form = document.querySelector('.demoform');

if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    form.querySelector('.demo-status').textContent =
      'Thank you! Your demo request has been submitted on this page only.';

    form.reset();
  });
}
