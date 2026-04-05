/* ══════════════════════════════════════════
   FISIO ROYALE — script.js
   ══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── Navbar: scroll style + mobile toggle ─── */
  const navbar   = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  // Scroll → add .scrolled class
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ─── Smooth scroll for anchor links ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-h')) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ─── Reveal on scroll (IntersectionObserver) ─── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');

  // Assign stagger delays
  const staggerGroups = {};
  document.querySelectorAll('.reveal-stagger').forEach(el => {
    const parent = el.parentElement;
    if (!staggerGroups.has) staggerGroups[parent] = staggerGroups[parent] || [];
    staggerGroups[parent].push(el);
  });
  Object.values(staggerGroups).forEach(group => {
    group.forEach((el, i) => { el.style.setProperty('--i', i); });
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ─── Hero elements animate in on load ─── */
  setTimeout(() => {
    document.querySelectorAll('.hero .reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('revealed'), i * 130);
    });
  }, 200);

  /* ─── Active nav link on scroll ─── */
  const sections = document.querySelectorAll('section[id]');
  const navLinksList = document.querySelectorAll('.nav-links a');

  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinksList.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => activeObserver.observe(s));

  /* ─── Parallax subtle on hero ─── */
  const heroBg = document.querySelector('.hero-bg-pattern');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroBg.style.transform = `translateY(${y * 0.3}px)`;
    }, { passive: true });
  }

  /* ─── Counter animation for stats ─── */
  function animateCounter(el) {
    const text = el.textContent.trim();
    const match = text.match(/^(\+)?(\d+)(\%|x)?$/i);
    if (!match) return;
    const prefix = match[1] || '';
    const end    = parseInt(match[2]);
    const suffix = match[3] || '';
    const duration = 1500;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = prefix + Math.floor(eased * end) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const statNums = document.querySelectorAll('.stat-num');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => statObserver.observe(el));

  /* ─── Service card tilt on hover (desktop) ─── */
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.servico-card, .promo-card, .equipe-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-6px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
        card.style.transition = 'transform 0.1s ease';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.4s ease';
      });
    });
  }

  /* ─── WhatsApp FAB pulse ring ─── */
  const fab = document.querySelector('.fab-whatsapp');
  if (fab) {
    // Create pulse ring
    const ring = document.createElement('span');
    ring.style.cssText = `
      position:absolute;inset:-8px;border-radius:50%;
      border:2px solid rgba(37,211,102,0.5);
      animation:fab-ring 2s ease infinite;
    `;
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fab-ring {
        0%{transform:scale(1);opacity:.7}
        100%{transform:scale(1.5);opacity:0}
      }
    `;
    document.head.appendChild(style);
    fab.style.position = 'fixed';
    fab.appendChild(ring);
  }

  console.log('%c✦ Fisio Royale — Saúde e Bem Estar', 'color:#C9A84C;font-size:16px;font-weight:bold;');
});
