
const t = document.querySelector('.toggle');
const n = document.querySelector('nav');

if (t && n) {
  t.addEventListener('click', () => {
    let o = n.classList.toggle('open');
    t.setAttribute('aria-expanded', o);
    t.textContent = o ? '×' : '☰';
  });

  n.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      n.classList.remove('open');
      t.textContent = '☰';
      t.setAttribute('aria-expanded', 'false');
    })
  );
}

const f = document.getElementById('contactForm');

if (f) {
  f.addEventListener('submit', e => {
    e.preventDefault();

    if (!f.reportValidity()) return;

    const to = 'hadik89gmail.com@gmail.com';
    const subject = encodeURIComponent('Portfolio Enquiry');
    const message = encodeURIComponent(
      document.getElementById('msg').value
    );

    const gmailURL =
      `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${message}`;

    window.open(gmailURL, '_blank');
  });
}
