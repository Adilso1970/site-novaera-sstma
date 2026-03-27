/* Nova Era SSTMA — Main JS */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Mobile menu --- */
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* --- Active nav link --- */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  /* --- Scroll reveal --- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.card, .dif-card, .service-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  /* --- Contact form --- */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = '✅ Mensagem enviada!';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = 'Enviar Mensagem';
        btn.disabled = false;
        form.reset();
      }, 3500);
    });
  }
  /* WHATSAPP_DIRECT_START */
  const whatsappPhone = '5519982191688';
  const whatsappText  = encodeURIComponent('Olá! Vim pelo site da Nova Era SSTMA e gostaria de mais informações.');
  const whatsappDesktop = `https://web.whatsapp.com/send?phone=${whatsappPhone}&text=${whatsappText}`;
  const whatsappMobile  = `https://wa.me/${whatsappPhone}?text=${whatsappText}`;
  const isMobileDevice  = /Android|iPhone|iPad|iPod|Mobile|Windows Phone/i.test(navigator.userAgent);

  document.querySelectorAll('a[href*="wa.me"], a[href*="api.whatsapp.com"], a[href*="web.whatsapp.com"]').forEach(a => {
    a.setAttribute('href', isMobileDevice ? whatsappMobile : whatsappDesktop);
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');
  });
  /* WHATSAPP_DIRECT_END */
  /* HOME_CARDS_EXPANSIVEIS_START */
  document.querySelectorAll('.service-preview-card .card-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.service-preview-card');
      const expanded = btn.getAttribute('aria-expanded') === 'true';

      document.querySelectorAll('.service-preview-card').forEach(other => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.card-toggle');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!expanded) {
        card.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
  /* HOME_CARDS_EXPANSIVEIS_END */
});
