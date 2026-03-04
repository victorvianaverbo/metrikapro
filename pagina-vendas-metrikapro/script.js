/**
 * MetrikaPRO - Landing Page Scripts
 * Counter animation + AOS init
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ===== AOS ===== */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      once: true,
      offset: 80,
      disableMutationObserver: true
    });
  }

  /* ===== Counter Animation ===== */
  function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          observer.unobserve(el);
          runCounter(el);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(el => observer.observe(el));
  }

  function runCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const prefix = el.dataset.prefix || '';
    const isDecimal = el.dataset.decimal === 'true';
    const duration = 1500;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      let formatted;
      if (isDecimal) {
        const val = (current / 100).toFixed(2);
        formatted = prefix + val.replace('.', ',');
      } else {
        formatted = prefix + current.toLocaleString('pt-BR');
      }

      el.textContent = formatted;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  animateCounters();

  /* ===== Bar animation on hero chart ===== */
  function animateHeroBars() {
    const bars = document.querySelectorAll('.hero .chart-bars .bar');
    if (!bars.length) return;

    bars.forEach((bar, i) => {
      const finalHeight = bar.style.height;
      bar.style.height = '0%';
      bar.style.transition = 'none';

      setTimeout(() => {
        bar.style.transition = 'height 800ms cubic-bezier(0.34, 1.56, 0.64, 1)';
        bar.style.height = finalHeight;
      }, 500 + i * 100);
    });
  }

  animateHeroBars();

  /* ===== Mobile Nav ===== */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const closeMenu = document.querySelector('.close-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

  function toggleMenu() {
    mobileNav.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', toggleMenu);
    closeMenu.addEventListener('click', toggleMenu);
    mobileLinks.forEach(link => link.addEventListener('click', () => {
      mobileNav.classList.remove('active');
      document.body.style.overflow = '';
    }));
  }

  /* ===== FAQ Accordion ===== */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Close all others
      faqItems.forEach(other => {
        other.classList.remove('active');
        const otherAnswer = other.querySelector('.faq-answer');
        if (otherAnswer) otherAnswer.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

});
