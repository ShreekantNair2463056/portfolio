/* ============================================
   script.js — Portfolio interactivity
   Handles: nav scrolling, mobile menu, scroll
   animations, active link highlighting
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons (replaces <i data-lucide="..."> with SVGs)
  if (window.lucide) {
    lucide.createIcons();
  }

  // ---- DOM References ----
  const navbar    = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  const allLinks  = document.querySelectorAll('.nav-link');
  const sections  = document.querySelectorAll('.section');

  // ============================================
  // 1. NAVBAR — Scroll background change
  // ============================================
  function handleNavScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });


  // ============================================
  // 2. MOBILE MENU — Hamburger toggle
  // ============================================
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click (mobile)
  allLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });


  // ============================================
  // 3. ACTIVE NAV LINK — Highlight on scroll
  // ============================================
  function updateActiveLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        allLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });


  // ============================================
  // 4. SCROLL-IN ANIMATIONS — Intersection Observer
  //    Adds .fade-in to elements, reveals them
  //    when they enter the viewport
  // ============================================
  const animateTargets = document.querySelectorAll(
    '.about-content, .skill-category, .timeline-item, ' +
    '.project-card, .edu-card, .certifications, .contact-card'
  );

  // Add fade-in class to all targets
  animateTargets.forEach(el => el.classList.add('fade-in'));

  // Observe and reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // animate once
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    }
  );

  animateTargets.forEach(el => observer.observe(el));


  // ============================================
  // 5. SMOOTH SCROLL — For anchor links (fallback
  //    for browsers without CSS scroll-behavior)
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  // ============================================
  // 6. STAGGERED ANIMATION — Add slight delays
  //    to cards so they cascade in
  // ============================================
  function staggerElements(selector) {
    const elements = document.querySelectorAll(selector);
    elements.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.1}s`;
    });
  }

  staggerElements('.skill-category');
  staggerElements('.project-card');
  staggerElements('.contact-card');
  staggerElements('.cert-item');
});
