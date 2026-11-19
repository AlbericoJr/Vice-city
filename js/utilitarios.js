'use strict';

// Os arquivos são carregados com defer, na ordem definida em index.html.
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const formatCount = number => String(number).padStart(2, '0');
const formatIndex = index => formatCount(index + 1);
const cycle = (index, delta, length) => (index + delta + length) % length;
const artwork = id => 'assets/imagens/' + id + '.webp';

function announce(message) {
  $('#announcement').textContent = message;
}

function setIcon(control, name) {
  const current = $('[data-lucide]', control);
  if (current.getAttribute('data-lucide') === name) return;
  const placeholder = document.createElement('i');
  placeholder.setAttribute('data-lucide', name);
  placeholder.setAttribute('aria-hidden', 'true');
  current.replaceWith(placeholder);
  lucide.createIcons({ icons: lucide.icons, root: control });
}

lucide.createIcons({ icons: lucide.icons });
