'use strict';

(() => {
  const nav = $('#main-nav');
  const menuToggle = $('.menu-toggle');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    setIcon(menuToggle, open ? 'x' : 'menu');
  }
  menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('click', event => {
    if (nav.classList.contains('open') && (!event.target.closest('.site-head') || event.target.closest('a'))) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });
  matchMedia('(max-width:680px)').addEventListener('change', () => setMenu(false));

  const hero = $('.hero');
  const motionLayer = $('.hero-motion');
  let sceneIndex = 0;
  let sceneRequest = 0;
  async function changeScene(delta) {
    const request = ++sceneRequest;
    sceneIndex = cycle(sceneIndex, delta, scenes.length);
    const scene = scenes[sceneIndex];
    const id = photos[scene.photo].id;
    const picture = document.createElement('picture');
    picture.className = 'hero-art entering';
    const img = new Image();
    img.alt = '';
    picture.append(img);
    motionLayer.append(picture);
    img.src = artwork(id);
    try {
      await img.decode();
    } catch {
      picture.remove();
      if (request === sceneRequest) announce('A imagem não carregou. Tente trocar a paisagem novamente.');
      return;
    }
    if (request !== sceneRequest) {
      picture.remove();
      return;
    }
    $('#scene-name').textContent = scene.location;
    $('#scene-index').textContent = formatIndex(sceneIndex);
    const previous = $$('.hero-art', motionLayer).filter(el => el !== picture);
    requestAnimationFrame(() => picture.classList.remove('entering'));
    setTimeout(() => previous.forEach(el => el.remove()), 540);
  }
  $('#scene-prev').addEventListener('click', () => changeScene(-1));
  $('#scene-next').addEventListener('click', () => changeScene(1));

  const reducedMotion = matchMedia('(prefers-reduced-motion:reduce)');
  const finePointer = matchMedia('(hover:hover) and (pointer:fine)');
  function resetPointer() {
    motionLayer.style.setProperty('--mx', '0px');
    motionLayer.style.setProperty('--my', '0px');
  }
  hero.addEventListener('pointermove', event => {
    if (reducedMotion.matches || !finePointer.matches || event.pointerType === 'touch') return;
    const rect = hero.getBoundingClientRect();
    motionLayer.style.setProperty('--mx', ((event.clientX - rect.left) / rect.width - .5) * 18 + 'px');
    motionLayer.style.setProperty('--my', ((event.clientY - rect.top) / rect.height - .5) * 10 + 'px');
  });
  hero.addEventListener('pointerleave', resetPointer);
  reducedMotion.addEventListener('change', resetPointer);

  const navLinks = $$('a', nav);
  const sections = navLinks.map(link => $(link.hash));
  const progress = $('.page-progress');
  let scrollScheduled = false;
  function updateScroll() {
    scrollScheduled = false;
    const y = window.scrollY;
    const range = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (range > 0 ? Math.min(1, Math.max(0, y / range)) : 0) + ')';
    if (!reducedMotion.matches && y < hero.offsetHeight + 100) motionLayer.style.setProperty('--sy', Math.min(y * .07, 12) + 'px');
    let current = 0;
    const threshold = Math.min(210, window.innerHeight * 0.3);
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= threshold) current = i;
    });
    if (range > 0 && y >= range - 2) current = sections.length - 1;
    navLinks.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function scheduleScroll() {
    if (scrollScheduled) return;
    scrollScheduled = true;
    requestAnimationFrame(updateScroll);
  }
  window.addEventListener('scroll', scheduleScroll, { passive: true });
  window.addEventListener('resize', scheduleScroll);
  updateScroll();
  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(({target, isIntersecting}) => {
        if (!isIntersecting) return;
        target.classList.add('revealed');
        reveal.unobserve(target);
      });
    }, {threshold: .12});
    $$('.dest-card, .receiver, .gallery-card').forEach(el => reveal.observe(el));
  }
})();
