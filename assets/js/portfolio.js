(() => {
  const nav = document.querySelector('.navigation');
  const menu = document.querySelector('.menu-button');
  function closeMenu() {
    menu?.setAttribute('aria-expanded', 'false');
    menu?.setAttribute('aria-label', 'Open navigation');
    nav?.classList.remove('open');
  }
  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') === 'true';
    if (open) closeMenu();
    else {
      menu.setAttribute('aria-expanded', 'true');
      menu.setAttribute('aria-label', 'Close navigation');
      nav?.classList.add('open');
    }
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  window.matchMedia('(min-width: 760px)').addEventListener('change', closeMenu);

  const filters = [...document.querySelectorAll('.filter')];
  const cards = [...document.querySelectorAll('.project-card')];
  const counter = document.querySelector('.results-count');
  filters.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    let visible = 0;
    cards.forEach(card => {
      const matches = filter === 'all' || card.dataset.category.split(' ').includes(filter);
      card.hidden = !matches;
      if (matches) visible++;
    });
    if (counter) counter.textContent = visible + (visible === 1 ? ' project' : ' projects');
  }));

  const links = [...document.querySelectorAll('.navigation a')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  let queued = false;
  function updateNavigation() {
    let active = sections[0]?.id;
    const offset = Math.min(window.innerHeight * 0.35, 180);
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= offset) active = section.id;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 && window.scrollY > 0) active = sections[sections.length - 1]?.id;
    links.forEach(link => {
      if (link.hash === '#' + active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    queued = false;
  }
  if (sections.length) {
    updateNavigation();
    window.addEventListener('scroll', () => {
      if (!queued) { queued = true; requestAnimationFrame(updateNavigation); }
    }, { passive: true });
    window.addEventListener('resize', updateNavigation);
  }
  const contactForm = document.getElementById('contact-form');
  contactForm?.addEventListener('submit', event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    const subject = encodeURIComponent('Portfolio inquiry from ' + name);
    const body = encodeURIComponent(
      'Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message
    );
    window.location.href = 'mailto:tsanika0617@gmail.com?subject=' + subject + '&body=' + body;
  });

  document.querySelector('.print-button')?.addEventListener('click', () => window.print());
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
