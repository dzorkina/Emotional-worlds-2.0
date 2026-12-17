const viewer = document.querySelector('.screenshot-viewer');
const screenshot = viewer.querySelector('.screenshot-full');
const title = viewer.querySelector('#screenshot-title');

for (const link of document.querySelectorAll('.notebook figure a')) {
  link.addEventListener('click', event => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    screenshot.src = link.href;
    screenshot.alt = link.querySelector('img').alt;
    title.textContent = link.closest('figure').querySelector('figcaption strong').textContent;
    viewer.showModal();
  });
}
