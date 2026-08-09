/* ===================================
   Pizzeria Margherita - Main JS
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Smooth Scroll for Internal Links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href.length < 2) return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  // ---- Header Shadow on Scroll ----
  const header = document.querySelector('header');
  
  const toggleHeaderShadow = () => {
    if (window.scrollY > 10) {
      header.classList.add('shadow-md');
    } else {
      header.classList.remove('shadow-md');
    }
  };

  window.addEventListener('scroll', toggleHeaderShadow, { passive: true });
  toggleHeaderShadow(); // init

  // ---- WhatsApp Float: Tooltip hide on mobile after tap ----
  const floatingWa = document.querySelector('.floating-wa');
  if (floatingWa && 'ontouchstart' in window) {
    floatingWa.addEventListener('click', (e) => {
      // Allow default navigation, but hide tooltip on mobile
      const tooltip = floatingWa.querySelector('.absolute.right-full');
      if (tooltip) tooltip.style.display = 'none';
    });
  }

  // ---- Lazy Reveal Animation on Scroll (optional) ----
  const revealElements = document.querySelectorAll('.menu-card, .bg-white.rounded-2xl');
  
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    revealElements.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => observer.observe(el));
  }

});