(() => {
  const data = window.PORTFOLIO || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const safeUrl = value => { try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? url.href : ''; } catch { return ''; } };

  const personal = data.personal || {};
  if (personal.fullName) {
    $('#profile-name').textContent = personal.displayName || personal.fullName;
    $('#footer-name').textContent = personal.fullName;
    document.title = `${personal.fullName} — ${personal.title || 'Portfolio'}`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = `${personal.fullName} — ${personal.title || 'aspiring software developer'}. Information Technology student exploring software development through projects in web development, databases, and algorithms.`;
    const socialTitle = document.querySelector('meta[property="og:title"]');
    if (socialTitle) socialTitle.content = `${personal.fullName} | ${personal.title || 'Portfolio'}`;
    const profileTitle = $('#profile-title');
    if (profileTitle) profileTitle.textContent = personal.title || 'Aspiring Software Developer';
  }

  // Loading screen, with a failsafe so a slow font or script never traps the visitor.
  const loader = $('.loader');
  const dismissLoader = () => loader?.classList.add('done');
  window.addEventListener('load', () => setTimeout(dismissLoader, 280));
  setTimeout(dismissLoader, 1800);

  // Persist theme preference; system preference is the first visit default.
  const themeButton = $('.theme-toggle');
  const themeIcon = $('.theme-icon');
  const applyTheme = theme => {
    document.body.classList.toggle('light', theme === 'light');
    themeIcon.textContent = theme === 'light' ? '☾' : '☼';
    themeButton.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'dark' : 'light'} theme`);
    try { localStorage.setItem('fhatheen-theme', theme); } catch {}
  };
  let savedTheme = '';
  try { savedTheme = localStorage.getItem('fhatheen-theme') || ''; } catch {}
  applyTheme(savedTheme || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
  themeButton.addEventListener('click', () => applyTheme(document.body.classList.contains('light') ? 'dark' : 'light'));

  // Mobile menu.
  const menuButton = $('.menu-toggle');
  const navLinks = $('.nav-links');
  const closeMenu = () => { navLinks.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open navigation menu'); };
  menuButton.addEventListener('click', () => {
    const opening = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(opening));
    menuButton.setAttribute('aria-label', opening ? 'Close navigation menu' : 'Open navigation menu');
    navLinks.classList.toggle('open', opening);
  });
  $$('.nav-links a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

  // Sticky nav and active section indicator.
  const nav = $('.nav');
  const sections = $$('main section[id]');
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      $$('.nav-links a').forEach(a => a.classList.toggle('active', a.hash === `#${entry.target.id}`));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => navObserver.observe(section));
  const updateNav = () => nav.classList.toggle('scrolled', window.scrollY > 24);
  window.addEventListener('scroll', updateNav, { passive: true }); updateNav();

  // Scroll reveals.
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach(element => revealObserver.observe(element));

  // Data driven skills.
  const skillRoot = $('#skill-groups');
  const skillIcons = { 'Programming Languages': '⌘', 'Frontend Development': '▤', Database: '◉', 'Tools & Technologies': '⚙', 'Currently Learning': '↗' };
  (data.skills || []).forEach(group => {
    const card = document.createElement('article'); card.className = 'skill-group reveal';
    const head = document.createElement('div'); head.className = 'skill-group-head';
    const icon = document.createElement('span'); icon.className = 'skill-icon'; icon.textContent = group.icon || skillIcons[group.category] || '✳';
    const title = document.createElement('h3'); title.textContent = group.category;
    head.append(icon, title); card.append(head);
    const pills = document.createElement('div'); pills.className = 'skill-pills';
    (group.items || []).forEach(item => { const pill = document.createElement('span'); pill.className = 'skill-pill'; pill.textContent = typeof item === 'string' ? item : item.name; pills.append(pill); });
    if (!group.items?.length) { const empty = document.createElement('span'); empty.className = 'skill-empty'; empty.textContent = 'Add skills as you learn them'; pills.append(empty); }
    card.append(pills); skillRoot.append(card); revealObserver.observe(card);
  });

  // Projects are only rendered when the owner adds a completed project with real links.
  const projectRoot = $('#project-grid');
  const projects = (data.projects || []).filter(project => project.name && project.description);
  $('#project-count').textContent = `${projects.length} ${projects.length === 1 ? 'project' : 'projects'}`;
  $('#empty-projects').hidden = projects.length > 0;
  projects.forEach(project => {
    const card = document.createElement('article'); card.className = 'project-card reveal';
    const preview = document.createElement('div'); preview.className = 'project-preview';
    if (safeUrl(project.image)) { const img = document.createElement('img'); img.src = safeUrl(project.image); img.alt = project.imageAlt || `Preview of ${project.name}`; img.loading = 'lazy'; preview.append(img); }
    const info = document.createElement('div'); info.className = 'project-info';
    const title = document.createElement('h3'); title.textContent = project.name;
    const description = document.createElement('p'); description.textContent = project.description;
    const tech = document.createElement('div'); tech.className = 'project-tech';
    (project.technologies || []).forEach(name => { const tag = document.createElement('span'); tag.textContent = name; tech.append(tag); });
    const links = document.createElement('div'); links.className = 'project-links';
    [['github', 'GitHub ↗'], ['demo', 'Live demo ↗']].forEach(([key, label]) => { const href = safeUrl(project[key]); if (!href) return; const a = document.createElement('a'); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = label; links.append(a); });
    info.append(title, description, tech, links); card.append(preview, info); projectRoot.append(card); revealObserver.observe(card);
  });

  // Education values are kept in the editable data file; intentionally keep placeholders visible until filled.
  const edu = data.education || {};
  if (edu.college || edu.degree || edu.department || edu.academicYear || edu.details) {
    $('.edu-content h3').textContent = edu.degree || edu.department || 'Academic journey';
    $('.edu-content p').textContent = [edu.college, edu.academicYear, edu.details].filter(Boolean).join(' · ');
    $('.edu-status').hidden = true;
  }

  // Achievements.
  const achievementRoot = $('#achievement-grid');
  const achievements = (data.achievements || []).filter(item => item.title && item.description);
  $('#empty-achievements').hidden = achievements.length > 0;
  achievements.forEach(item => {
    const card = document.createElement('article'); card.className = 'achievement-card reveal';
    const icon = document.createElement('span'); icon.className = 'ach-icon'; icon.textContent = '✳';
    const title = document.createElement('h3'); title.textContent = item.title;
    const description = document.createElement('p'); description.textContent = item.description;
    card.append(icon, title, description);
    if (item.date) { const time = document.createElement('time'); time.textContent = item.date; card.append(time); }
    const link = safeUrl(item.link); if (link) { const a = document.createElement('a'); a.className = 'achievement-link'; a.href = link; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = 'View credential ↗'; card.append(a); }
    achievementRoot.append(card); revealObserver.observe(card);
  });

  // Contact links are absent when not configured, so no fake social destinations are exposed.
  const contact = data.contact || {};
  if (contact.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
    $('#email-link').href = `mailto:${contact.email}`;
    $('#contact-edit-hint').hidden = true;
  } else {
    $('#email-link').hidden = true;
    $('#contact-edit-hint').hidden = false;
  }
  const icons = { linkedin: 'in', github: '⌘' };
  [['linkedin', contact.linkedin], ['github', contact.github]].forEach(([name, value]) => {
    const href = safeUrl(value); if (!href) return;
    const a = document.createElement('a'); a.className = 'social-link'; a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('aria-label', name); a.title = name[0].toUpperCase() + name.slice(1); a.textContent = icons[name]; $('#social-links').append(a);
  });

  // Optional public visitor counter. API credentials are not used; namespace and key are public identifiers.
  const counter = data.visitorCounter || {};
  if (counter.namespace && counter.key) {
    const ns = encodeURIComponent(counter.namespace); const key = encodeURIComponent(counter.key);
    fetch(`https://api.countapi.xyz/hit/${ns}/${key}`, { cache: 'no-store' })
      .then(response => { if (!response.ok) throw new Error('Counter unavailable'); return response.json(); })
      .then(result => { if (Number.isFinite(result.value)) { $('#visitor-number').textContent = result.value.toLocaleString(); $('#visitor-count').hidden = false; } })
      .catch(() => {});
  }
  $('#year').textContent = new Date().getFullYear();

  // Lightweight canvas particles; respects reduced-motion and pauses when the tab is hidden.
  const canvas = $('.particle-canvas');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext('2d'); let width = 0, height = 0, particles = [], frame = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect(); const dpr = Math.min(devicePixelRatio || 1, 2);
      width = rect.width; height = rect.height; canvas.width = width * dpr; canvas.height = height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const amount = Math.min(55, Math.max(22, Math.floor(width / 24)));
      particles = Array.from({ length: amount }, () => ({ x: Math.random() * width, y: Math.random() * height, r: Math.random() * 1.4 + .4, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22 }));
    };
    const draw = () => {
      if (document.hidden) { requestAnimationFrame(draw); return; }
      ctx.clearRect(0, 0, width, height); const light = document.body.classList.contains('light');
      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > width) p.vx *= -1; if (p.y < 0 || p.y > height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = light ? 'rgba(24,140,177,.32)' : 'rgba(93,202,224,.5)'; ctx.fill();
        for (let j = i + 1; j < particles.length; j++) { const q = particles[j], dx = p.x - q.x, dy = p.y - q.y, dist = Math.hypot(dx, dy); if (dist < 92) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.strokeStyle = light ? `rgba(24,140,177,${(1 - dist / 92) * .09})` : `rgba(93,202,224,${(1 - dist / 92) * .13})`; ctx.stroke(); } }
      });
      frame = requestAnimationFrame(draw);
    };
    const observer = new ResizeObserver(resize); observer.observe(canvas); resize(); draw();
    window.addEventListener('pagehide', () => cancelAnimationFrame(frame), { once: true });
  }
})();
