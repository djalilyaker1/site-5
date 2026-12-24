(() => {
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.progress');
  const sections = [...document.querySelectorAll('main .section')];
  const links = [...header.querySelectorAll('a[href^="#"]:not(.brand)')];
  const services = [...document.querySelectorAll('.services-list details')];

  let activeSection;
  function followSection() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const fraction = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    progress.style.transform = 'scaleX(' + fraction + ')';
    const current = sections.filter(item => item.getBoundingClientRect().top < header.offsetHeight + innerHeight * .28).pop();
    const id = fraction > .999 ? 'contact' : current?.id;
    if (id === activeSection) return;
    activeSection = id;
    links.forEach(link => {
      if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  // Ouvre la bonne fiche avant le défilement, même depuis une ancienne URL.
  function showService(hash) {
    const target = services.find(item => hash === '#' + item.id);
    if (!target) return;
    services.forEach(item => { item.open = item === target; });
    // Garde l’intitulé de la rubrique visible si la fiche tient sous la barre fixe.
    const sectionTop = target.closest("section").getBoundingClientRect().top;
    const box = target.getBoundingClientRect();
    const offset = Math.min(box.top - sectionTop, innerHeight - header.offsetHeight - box.height - 24);
    target.style.scrollMarginTop = Math.max(16, offset) + "px";
  }
  document.querySelectorAll('.trades a').forEach(link => {
    link.addEventListener('click', () => showService(link.hash));
  });
  window.addEventListener('hashchange', () => showService(location.hash));
  showService(location.hash);

  // La chasse d’Orbitron est plus large que celle des polices de remplacement.
  const title = document.querySelector('h1');
  function fitHeadline() {
    title.style.removeProperty('font-size');
    const word = title.querySelector('em');
    if (!word || document.documentElement.lang === 'ar') return;
    const room = title.clientWidth * (innerWidth > 760 ? .96 : .99);
    const size = parseFloat(getComputedStyle(title).fontSize);
    const width = word.getBoundingClientRect().width;
    if (width > room) title.style.fontSize = (size * room / width) + 'px';
  }

  function refresh() {
    fitHeadline();
    followSection();
  }
  window.addEventListener('scroll', followSection, { passive: true });
  window.addEventListener('resize', refresh);
  window.addEventListener('languagechange', refresh);
  document.fonts.ready.then(refresh);
  document.fonts.addEventListener("loadingdone", refresh);
  if ('ResizeObserver' in window) new ResizeObserver(followSection).observe(document.body);
  refresh();
})();
