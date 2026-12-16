(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;

  function updateHeader() {
    header.classList.toggle('is-compact', window.scrollY >= window.innerHeight);
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('resize', updateHeader);
  window.addEventListener('pageshow', updateHeader);
  updateHeader();
})();
