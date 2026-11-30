(() => {
  const entry = document.getElementById('brandEntry');
  if (entry) {
    if (entry.hasAttribute('open') && typeof entry.close === 'function') entry.close();
    entry.remove();
  }
  document.body.classList.remove('entry-open');
})();
