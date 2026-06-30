/* ─────────────────────────────────────────────────────────────
   script.js — Portfolio interactivity & dynamic rendering
   Reads content from data.js (DATA object)
   ───────────────────────────────────────────────────────────── */


// ── 1. Render content from data.js ───────────────────────────

// Projects
const projectsGrid = document.getElementById('projects-grid');
DATA.projects.forEach(p => {
  const card = document.createElement('div');
  card.className = 'project-card';
  if (p.featured) card.classList.add('featured');
  if (p.img) card.classList.add('has-preview');
  card.style.cursor = 'pointer';
  card.innerHTML = `
    <div class="project-preview">${p.img ? `<img src="${p.img}" alt="${p.title} preview" loading="lazy"/>` : ''}</div>
    <span class="project-num">${p.num}</span>
    <p class="project-tag">${p.tag}</p>
    <h3 class="project-title">${p.title}</h3>
    <p class="project-desc">${p.desc}</p>
    <a href="${p.link}" class="project-link" target="_blank" rel="noopener">${p.linkText} <span class="arrow">&#8594;</span></a>
  `;
  card.addEventListener('click', e => {
    if (!e.target.closest('.project-link')) {
      window.open(p.link, '_blank', 'noopener');
    }
  });
  projectsGrid.appendChild(card);
});

// Skills
const skillsGroups = document.getElementById('skills-groups');
DATA.skills.forEach(group => {
  const div = document.createElement('div');
  div.innerHTML = `
    <p class="skill-group-label">${group.group}</p>
    <div class="skill-tags">
      ${group.tags.map(t => `<span class="skill-tag">${t}</span>`).join('')}
    </div>
  `;
  skillsGroups.appendChild(div);
});

// Certifications
const certsList = document.getElementById('certs-list');
DATA.certifications.forEach(c => {
  const div = document.createElement('div');
  div.className = 'cert-item';
  Object.assign(div.dataset, {
    num: c.num, title: c.title, issuer: c.issuer,
    date: c.date, skills: c.skills.join(','),
    link: c.link, img: c.img
  });
  div.innerHTML = `
    <span class="cert-num">${c.num}</span>
    <div>
      <p class="cert-name">${c.title}</p>
      <p class="cert-issuer">${c.issuer}</p>
    </div>
    <span class="cert-year">${c.date}</span>
  `;
  certsList.appendChild(div);
});

// Contact
const contactLinks = document.getElementById('contact-links');
DATA.contact.forEach(c => {
  const a = document.createElement('a');
  a.href = c.href;
  a.className = 'contact-link';
  if (c.target) a.target = c.target;
  a.innerHTML = `
    <div>
      <p class="contact-link-label">${c.label}</p>
      <p class="contact-link-value">${c.value}</p>
    </div>
    <span class="contact-link-arrow">&#8599;</span>
  `;
  contactLinks.appendChild(a);
});


// ── 2. Hero canvas: particle network ─────────────────────────
(function () {
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d');
  const COUNT = 72, MAX_DIST = 140;
  const ACCENT = [0, 229, 192], BLUE = [0, 153, 255];
  let W, H;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function Particle() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.vx = (Math.random() - .5) * .4;
    this.vy = (Math.random() - .5) * .4;
    this.r = Math.random() * 1.5 + .5;
    this.c = Math.random() > .5 ? ACCENT : BLUE;
    this.alpha = Math.random() * .5 + .3;
  }
  Particle.prototype.update = function () {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > W) this.vx *= -1;
    if (this.y < 0 || this.y > H) this.vy *= -1;
  };

  const particles = Array.from({ length: COUNT }, () => new Particle());

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < MAX_DIST) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${a.c},${(1 - dist / MAX_DIST) * .18})`;
          ctx.lineWidth = .6;
          ctx.stroke();
        }
      }
    }
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.c},${p.alpha})`;
      ctx.fill();
      p.update();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();


// ── 3. Custom cursor (removed — using browser default) ───────


// ── 4. Scroll reveal ─────────────────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


// ── 5. Cert slide panel ──────────────────────────────────────
const panel = document.getElementById('cert-panel');
const overlay = document.getElementById('cert-overlay');
const cpClose = document.getElementById('cp-close');

function openPanel(el) {
  const d = el.dataset;
  document.getElementById('cp-num').textContent = d.num;
  document.getElementById('cp-title').textContent = d.title;
  document.getElementById('cp-issuer').textContent = d.issuer;
  document.getElementById('cp-date').textContent = d.date;

  const skillsEl = document.getElementById('cp-skills');
  skillsEl.innerHTML = d.skills.split(',')
    .map(s => `<span class="cp-skill">${s.trim()}</span>`).join('');

  const img = document.getElementById('cp-img');
  const previewText = document.getElementById('cp-preview-text');
  const previewIcon = document.querySelector('.cp-preview-icon');
  const hasImg = d.img && d.img.length > 0;
  img.src = hasImg ? d.img : '';
  img.classList.toggle('loaded', hasImg);
  previewText.style.display = hasImg ? 'none' : '';
  previewIcon.style.display = hasImg ? 'none' : '';

  // "View Certificate" opens the local image file in a new tab
  const certLink = document.getElementById('cp-link');
  certLink.href = d.link || '#';
  certLink.target = '_blank';
  certLink.rel = 'noopener';

  panel.classList.add('open');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePanel() {
  panel.classList.remove('open');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('click', e => {
  const item = e.target.closest('.cert-item');
  if (item) openPanel(item);
});
cpClose.addEventListener('click', closePanel);
overlay.addEventListener('click', closePanel);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });


// ── 6. Nav active highlight ──────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 200) current = s.id; });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--accent)' : '';
  });
}, { passive: true });
