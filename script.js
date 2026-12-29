/* ==========================================================================
   Riyad Tofik – Portfolio Script
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- DOM Elements ---------- */
  const html = document.documentElement;
  const navbar = document.getElementById('navbar');
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('back-to-top');
  const yearSpan = document.getElementById('year');
  const typingText = document.getElementById('typing-text');
  const contactForm = document.getElementById('contact-form');
  const nightSky = document.getElementById('night-sky');

  /* ---------- Theme Toggle ---------- */
  function getSavedTheme() {
    return localStorage.getItem('theme') || 'dark';
  }

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
      icon.className = 'fas fa-moon';
      themeToggle.setAttribute('aria-label', 'Switch to light mode');
    } else {
      icon.className = 'fas fa-sun';
      themeToggle.setAttribute('aria-label', 'Switch to dark mode');
    }
  }

  applyTheme(getSavedTheme());

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  /* ---------- Mobile Menu ---------- */
  function closeMenu() {
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  document.addEventListener('click', (e) => {
    if (
      navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !menuToggle.contains(e.target)
    ) {
      closeMenu();
    }
  });

  /* ---------- Navbar Scroll Effect ---------- */
  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ---------- Active Navigation Link ---------- */
  const sections = document.querySelectorAll('section[id]');

  function setActiveLink() {
    const scrollY = window.scrollY + 120;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  /* ---------- Back to Top ---------- */
  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    },
    { passive: true }
  );

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Typing Effect ---------- */
  const roles = [
    'Frontend Developer',
    'UI/UX Enthusiast',
    'Web Designer',
    'JavaScript Developer',
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingTimeout;

  function typeEffect() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingText.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingText.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 50 : 110;

    if (!isDeleting && charIndex === currentRole.length) {
      speed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 400;
    }

    typingTimeout = setTimeout(typeEffect, speed);
  }

  typeEffect();

  // Respect reduced motion for typing
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    clearTimeout(typingTimeout);
    typingText.textContent = roles[0];
  }

  /* ---------- Scroll Reveal ---------- */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ---------- Contact Form Validation ---------- */
  function showError(fieldId, message) {
    const errorEl = document.getElementById(fieldId + '-error');
    if (errorEl) errorEl.textContent = message;
  }

  function clearError(fieldId) {
    const errorEl = document.getElementById(fieldId + '-error');
    if (errorEl) errorEl.textContent = '';
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      let isValid = true;

      clearError('name');
      clearError('email');
      clearError('subject');
      clearError('message');

      if (name.length < 2) {
        showError('name', 'Please enter your name (at least 2 characters).');
        isValid = false;
      }

      if (!validateEmail(email)) {
        showError('email', 'Please enter a valid email address.');
        isValid = false;
      }

      if (subject.length < 2) {
        showError('subject', 'Please enter a subject.');
        isValid = false;
      }

      if (message.length < 10) {
        showError('message', 'Message should be at least 10 characters.');
        isValid = false;
      }

      if (!isValid) return;

      // Build mailto link
      const mailtoLink = `mailto:riyadtofik8@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      )}`;

      window.location.href = mailtoLink;

      contactForm.reset();
    });
  }

  /* ---------- Copyright Year ---------- */
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ---------- Night Sky Generator ---------- */
  function createStars() {
    if (!nightSky) return;

    const fragment = document.createDocumentFragment();
    const starCount = 160;

    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('div');
      star.classList.add('star');

      const size = Math.random() * 2.4 + 0.6;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const duration = Math.random() * 4 + 2;
      const delay = Math.random() * 5;

      star.style.width = size + 'px';
      star.style.height = size + 'px';
      star.style.left = x + '%';
      star.style.top = y + '%';
      star.style.setProperty('--duration', duration + 's');
      star.style.setProperty('--delay', delay + 's');

      // Soft golden tint for a few stars
      if (Math.random() > 0.82) {
        star.style.background = '#f5e6b8';
      }

      fragment.appendChild(star);
    }

    nightSky.appendChild(fragment);
  }

  function createShootingStars() {
    if (!nightSky) return;

    for (let i = 0; i < 4; i++) {
      const shootingStar = document.createElement('div');
      shootingStar.classList.add('shooting-star');

      const x = Math.random() * 80;
      const y = Math.random() * 50;
      const delay = Math.random() * 12 + i * 4;

      shootingStar.style.left = x + '%';
      shootingStar.style.top = y + '%';
      shootingStar.style.setProperty('--delay', delay + 's');

      nightSky.appendChild(shootingStar);
    }
  }

  createStars();
  createShootingStars();

  /* ---------- Smooth Scroll for Older Browsers ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---------- Escape Key Closes Mobile Menu ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
    }
  });
})();