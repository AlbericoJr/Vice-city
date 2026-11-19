'use strict';

(() => {
  const detailDialog = $('#detail-dialog');
  const galleryDialog = $('#gallery-dialog');
  const galleryImage = $('#lightbox-img');
  let destinationIndex = 0;
  let galleryIndex = 0;
  let touchX = null;

  function openDialog(dialog) {
    if (dialog.open) return;
    dialog.showModal();
    document.body.classList.add('modal-open');
    $('[data-close]', dialog).focus({ preventScroll: true });
  }

  function showPhoto(image, photo) {
    image.src = artwork(photo.id);
    image.alt = photo.alt;
  }

  function showDestination(index) {
    destinationIndex = index;
    const item = destinations[index];
    showPhoto($('#detail-img'), photos[item.photo]);
    $('#detail-kind').textContent = formatIndex(index) + ' / ' + formatCount(destinations.length) + ' · ' + item.kind;
    $('#detail-title').textContent = item.name;
    $('#detail-text').textContent = item.text;
    $('#detail-tip').textContent = item.tip;
    openDialog(detailDialog);
    detailDialog.scrollTop = 0;
  }

  function showGallery(index) {
    galleryIndex = index;
    const photo = photos[index];
    showPhoto(galleryImage, photo);
    $('#lightbox-title').textContent = photo.title;
    $('#gallery-count').textContent = 'IMAGEM ' + formatIndex(index) + ' / ' + formatCount(photos.length);
    openDialog(galleryDialog);
  }

  function stepGallery(delta) {
    showGallery(cycle(galleryIndex, delta, photos.length));
    announce(photos[galleryIndex].title);
  }

  for (const dialog of [detailDialog, galleryDialog]) {
    $('[data-close]', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
  }

  for (const button of $$('[data-dest]')) {
    button.addEventListener('click', () => showDestination(Number(button.dataset.dest)));
  }

  $('#next-dest').addEventListener('click', () => {
    showDestination(cycle(destinationIndex, 1, destinations.length));
    announce(destinations[destinationIndex].name);
  });

  for (const button of $$('[data-gallery]')) {
    button.addEventListener('click', () => showGallery(Number(button.dataset.gallery)));
  }

  $('#lightbox-prev').addEventListener('click', () => stepGallery(-1));
  $('#lightbox-next').addEventListener('click', () => stepGallery(1));
  galleryDialog.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    stepGallery(event.key === 'ArrowRight' ? 1 : -1);
  });

  galleryImage.addEventListener('touchstart', event => {
    touchX = event.touches.length === 1 ? event.touches[0].clientX : null;
  }, { passive: true });

  galleryImage.addEventListener('touchend', event => {
    if (touchX === null) return;
    const distance = event.changedTouches[0].clientX - touchX;
    if (Math.abs(distance) > 55) stepGallery(distance < 0 ? 1 : -1);
    touchX = null;
  }, { passive: true });

  galleryImage.addEventListener('touchcancel', () => { touchX = null; });
})();
