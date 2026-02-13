// script.js
// Mobile nav toggle, contact form -> mailto, small UI helpers

document.addEventListener('DOMContentLoaded', function () {
  // Update footer year
  const year = new Date().getFullYear();
  document.getElementById('year').textContent = year;

  // Mobile menu toggle
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      nav.classList.toggle('open');
      // Simple inline style for mobile open/close; keep JS small for beginners
      if (nav.classList.contains('open')) {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.position = 'absolute';
        nav.style.right = '18px';
        nav.style.top = '68px';
        nav.style.background = 'rgba(6,9,13,0.95)';
        nav.style.padding = '12px';
        nav.style.borderRadius = '10px';
      } else {
        nav.style.display = '';
        nav.style.position = '';
        nav.style.background = '';
        nav.style.padding = '';
      }
    });
  }

  // Contact form: build a mailto and open default mail client
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = encodeURIComponent(document.getElementById('name').value.trim());
      const email = encodeURIComponent(document.getElementById('email').value.trim());
      const message = encodeURIComponent(document.getElementById('message').value.trim());

      if (!name || !email || !message) {
        alert('Please fill all fields.');
        return;
      }

      const to = 'Kesavmorathoti10@gmail.com';
      const subject = encodeURIComponent(`Portfolio contact from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${decodeURIComponent(message)}`);

      // Open mail client
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    });
  }

  // Small reveal-on-scroll for cards (beginner-friendly)
  const revealEls = document.querySelectorAll('.card, .skill-card, .hero-card');
  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.9;
    revealEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < triggerBottom) {
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
        el.style.transition = 'all 450ms cubic-bezier(.2,.9,.2,1)';
      } else {
        el.style.opacity = 0;
        el.style.transform = 'translateY(14px)';
      }
    });
  };
  // Initialize styles for reveal elements
  revealEls.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(14px)';
  });
  revealOnScroll();
  window.addEventListener('scroll', revealOnScroll, { passive: true });
});