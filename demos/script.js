
// MOBILE NAVIGATION
const toggle = document.querySelector('.toggle');
const nav = document.querySelector('.demohead nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');

    toggle.setAttribute('aria-expanded', isOpen);
    toggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation' : 'Open navigation'
    );
    toggle.textContent = isOpen ? '×' : '☰';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.textContent = '☰';
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}


// INTERACTIVE MENU FILTERS
const menuTabs = document.querySelectorAll('.menu-tab');
const menuCards = document.querySelectorAll('.menu-card');

menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const category = tab.dataset.category;

    // Active button
    menuTabs.forEach(item => item.classList.remove('active'));
    tab.classList.add('active');

    // Show matching dishes
    menuCards.forEach(card => {
      const matches =
        category === 'all' || card.dataset.category === category;

      card.classList.toggle('hidden', !matches);
    });
  });
});


// RESERVATION FORM
const reservationForm = document.querySelector('#reservationForm');
const visitDate = document.querySelector('#visitDate');
const statusMessage = document.querySelector('.demo-status');

// Prevent selecting a past date
if (visitDate) {
  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split('T')[0];

  visitDate.min = localToday;
}

if (reservationForm) {
  reservationForm.addEventListener('submit', event => {
    event.preventDefault();

    if (!reservationForm.reportValidity()) {
      return;
    }

    const formData = new FormData(reservationForm);
    const guestName = formData.get('name');
    const date = formData.get('date');
    const time = formData.get('time');
    const guests = formData.get('guests');

    statusMessage.textContent =
      `Thank you, ${guestName}! Your demo reservation request for ${guests} on ${date} at ${time} has been prepared successfully. This is only a website demonstration; no real booking was sent or saved.`;

    reservationForm.reset();
  });
}
