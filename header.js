(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const sections = Array.from(header.querySelectorAll('nav a[href^="#"]'), link => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  })).filter(item => item.section);
  let currentLink;

  function updateSection() {
    if (!sections.length) return;

    // The last section can reach the end of the page before it reaches the header.
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
    const readingLine = Math.max(header.offsetHeight + 64, window.innerHeight * 0.3);
    const active = atEnd ? sections.at(-1) : sections.findLast(
      item => item.section.getBoundingClientRect().top <= readingLine
    );
    if (currentLink === active?.link) return;
    currentLink?.removeAttribute('aria-current');
    currentLink = active?.link;
    currentLink?.setAttribute('aria-current', 'location');
  }

  function updateHeader() {
    header.classList.toggle('is-compact', window.scrollY >= window.innerHeight);
    updateSection();
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('resize', updateHeader);
  window.addEventListener('pageshow', updateHeader);
  if (sections.length) new ResizeObserver(updateSection).observe(document.querySelector('main'));
  updateHeader();
})();
