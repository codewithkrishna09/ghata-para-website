const menuData = {
  breakfast: [
    ['Turkish Eggs', '₹199', 'Delicate poached eggs, creamy garlic curd, chilli butter and toasted sourdough.'],
    ['Garden Glow Omelette', '₹199', 'A fluffy omelette folded with caramelised onions, earthy mushrooms and spinach.'],
    ['Avocado Strength Toast', '₹299', 'Creamy smashed avocado, beetroot hummus and house seed mix on sourdough.'],
    ['Beetroot Glow Toast', '₹299', 'Beetroot-avocado spread with microgreens, roasted garlic and seeds.']
  ],
  morsels: [
    ['Millet Mezze Plate', '₹499', 'Crispy falafel with creamy hummus and smoky muhammara.'],
    ['Bombay Blaze Slider', '₹150', 'Spiced green vada layered with chutneys and spice.'],
    ['Jackfruit Velvet Rolls', '₹200', 'Tender jackfruit wrapped with house salad and herbed dip.'],
    ['Edamame Harvest Dumplings', '₹329', 'Green dumplings with edamame, herbs and a sesame dressing.']
  ],
  sips: [
    ['Avocado Velvet Elixir', '₹329', 'Creamy avocado and dates blended with vegan oat hemp.'],
    ['Indigo Harvest Blend', '₹299', 'Blueberries, dates, peanut butter, cacao and banana.'],
    ['The Banarasi Blend', '₹319', 'Paan and gulkand meet creamy nuts in a nostalgic pour.'],
    ['Sunrise Cleanse Juice', '₹220', 'Orange, carrot and turmeric — bright and freshly pressed.']
  ],
  dessert: [
    ['Millet Carrot Chantilly', '₹300', 'Millet carrot cake with delicate chantilly.'],
    ['Ojas Brownie', '₹280', 'A brownie that carries the warmth of moong dal.'],
    ['Soil & Soul Tart', '₹280', 'A delicate crust of almonds and coconut with apple purée.'],
    ['Tiramisu Terre', '₹300', 'Coffee-soaked whole-wheat layers with mascarpone and cocoa.']
  ]
};

const menuPanel = document.querySelector('#menuPanel');
function renderMenu(key) {
  menuPanel.innerHTML = menuData[key].map(([name, price, desc]) => `
    <article class="menu-item"><h3>${name}</h3><b>${price}</b><p>${desc}</p></article>
  `).join('');
}
renderMenu('breakfast');

document.querySelectorAll('.menu-tabs button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.menu-tabs .active').classList.remove('active');
    button.classList.add('active');
    menuPanel.animate([{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'none'}], {duration: 350});
    renderMenu(button.dataset.tab);
  });
});

const toggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const header = document.querySelector('.site-header');
toggle.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  header.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', open);
  mobileMenu.setAttribute('aria-hidden', !open);
  document.body.classList.toggle('locked', open);
});
mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => toggle.click()));

const modal = document.querySelector('.menu-modal');
function setModal(open) {
  modal.classList.toggle('open', open);
  modal.setAttribute('aria-hidden', !open);
  document.body.classList.toggle('locked', open);
}
document.querySelector('#openMenu').addEventListener('click', () => setModal(true));
document.querySelector('.modal-close').addEventListener('click', () => setModal(false));
modal.addEventListener('click', e => { if (e.target === modal) setModal(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setModal(false); });

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), {threshold: .12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const videos = [...document.querySelectorAll('.motion-card video')];
const videoObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) entry.target.play().catch(() => {});
  else entry.target.pause();
}), {threshold: .2});
videos.forEach(video => videoObserver.observe(video));

document.querySelectorAll('.video-sound').forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.closest('.motion-card').querySelector('video');
    const enableSound = selected.muted;
    videos.forEach(video => { video.muted = true; });
    document.querySelectorAll('.video-sound').forEach(control => {
      control.textContent = 'Sound on';
      control.setAttribute('aria-pressed', 'false');
    });
    selected.muted = !enableSound;
    button.textContent = enableSound ? 'Sound off' : 'Sound on';
    button.setAttribute('aria-pressed', enableSound ? 'true' : 'false');
    selected.play().catch(() => {});
  });
});

const progress = document.querySelector('.scroll-progress');
const updateScrollUI = () => {
  const top = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? top / max : 0})`;
  header.classList.toggle('scrolled', top > 70);
};
window.addEventListener('scroll', updateScrollUI, {passive: true});
updateScrollUI();

const finishIntro = () => {
  setTimeout(() => document.querySelector('.loader')?.classList.add('done'), 320);
  if (window.location.hash) {
    setTimeout(() => {
      document.querySelector(window.location.hash)?.scrollIntoView();
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    }, 700);
  }
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', finishIntro, {once: true});
else finishIntro();
setTimeout(() => document.querySelector('.loader')?.classList.add('done'), 1400);
