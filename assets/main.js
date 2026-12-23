// Mobile menu
const menu = document.querySelector('.menu');
const panel = document.querySelector('.mobile-panel');
if (menu && panel) {
  menu.addEventListener('click', () => {
    const open = panel.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
  });
}

// FAQ accordion
document.querySelectorAll('[data-faq]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    answer.hidden = expanded;
    const sign = btn.querySelector('.sign');
    if (sign) sign.textContent = expanded ? '+' : '−';
  });
});

// Hero slide switcher on homepage
const heroSlider = document.querySelector('[data-hero-slider]');
if (heroSlider) {
  const slides = JSON.parse(heroSlider.getAttribute('data-slides'));
  const img = heroSlider.querySelector('img');
  const label = heroSlider.querySelector('[data-slide-label]');
  const caption = heroSlider.querySelector('[data-slide-caption]');
  const dots = heroSlider.querySelectorAll('.slider-dot');
  let index = 0;

  const show = (i) => {
    index = (i + slides.length) % slides.length;
    img.src = slides[index].src;
    img.alt = slides[index].caption;
    if (label) label.textContent = slides[index].label;
    if (caption) caption.textContent = slides[index].caption;
    dots.forEach((d, di) => d.classList.toggle('active', di === index));
  };

  dots.forEach((d, di) => d.addEventListener('click', () => show(di)));
  setInterval(() => show(index + 1), 5000);
}

// Lightbox for clickable images
const galleryImgs = document.querySelectorAll('[data-lightbox]');
if (galleryImgs.length) {
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = '<button aria-label="Close image">&times;</button><img alt=""><p></p>';
  document.body.appendChild(lb);

  const lbImg = lb.querySelector('img');
  const lbCap = lb.querySelector('p');
  const close = () => lb.classList.remove('open');

  galleryImgs.forEach((el) => {
    el.addEventListener('click', () => {
      lbImg.src = el.currentSrc || el.src;
      lbImg.alt = el.alt || '';
      lbCap.textContent = el.getAttribute('data-caption') || el.alt || '';
      lb.classList.add('open');
    });
  });

  lb.querySelector('button').addEventListener('click', close);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

// Demo enquiry form handler
document.querySelectorAll('form').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let status = form.querySelector('.form-status');
    if (!status) {
      status = document.createElement('p');
      status.className = 'form-status';
      form.appendChild(status);
    }
    status.textContent = 'Thank you. This front-end demo form is ready to connect to Hedrad’s enquiry system (or email connect@hedrad.in directly).';
    form.reset();
  });
});
