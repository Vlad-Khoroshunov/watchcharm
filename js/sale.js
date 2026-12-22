document.addEventListener('DOMContentLoaded', () => {
  const saleItems = document.querySelectorAll('.sale-item');
  const salePreviewImg = document.querySelector('.sale-preview-img');

  saleItems.forEach(item => {
    item.addEventListener('click', () => {
      saleItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      const thumb = item.querySelector('img');
      if (!thumb) return;

      // в большое окно ставим крупную версию, а не растянутую миниатюру
      salePreviewImg.src = thumb.dataset.full;
      salePreviewImg.alt = thumb.alt;
    });
  });
});
