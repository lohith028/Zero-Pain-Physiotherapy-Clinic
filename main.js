document.addEventListener('DOMContentLoaded', () => {
  // 1. Navbar Scroll
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Hamburger
  const menuToggle = document.querySelector('.menu-toggle');
  const navOpenClass = 'nav-open';

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      header.classList.toggle(navOpenClass);
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !isExpanded);
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!header.contains(e.target) && header.classList.contains(navOpenClass)) {
        header.classList.remove(navOpenClass);
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && header.classList.contains(navOpenClass)) {
        header.classList.remove(navOpenClass);
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.focus();
      }
    });
  }

  // 3. FAQ Accordion
  const accordions = document.querySelectorAll('.accordion-btn');
  accordions.forEach(btn => {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      // Close all others
      accordions.forEach(otherBtn => {
        otherBtn.setAttribute('aria-expanded', 'false');
      });
      // Toggle current
      btn.setAttribute('aria-expanded', String(!isExpanded));
    });
  });

  // 4. Form Validation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      let isValid = true;
      
      // Name
      const name = document.getElementById('name');
      if (!name.value.trim()) {
        showError(name);
        isValid = false;
      } else {
        removeError(name);
      }

      // Phone
      const phone = document.getElementById('phone');
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(phone.value.trim())) {
        showError(phone);
        isValid = false;
      } else {
        removeError(phone);
      }

      // Service
      const service = document.getElementById('service');
      if (!service.value) {
        showError(service);
        isValid = false;
      } else {
        removeError(service);
      }

      // Date
      const date = document.getElementById('date');
      if (date && date.value) {
        const selectedDate = new Date(date.value);
        const today = new Date();
        today.setHours(0,0,0,0);
        if (selectedDate < today) {
          showError(date, 'Please select a future date.');
          isValid = false;
        } else {
          removeError(date);
        }
      }

      if (!isValid) {
        e.preventDefault();
      } else {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        if (submitBtn) {
          submitBtn.textContent = 'Sending...';
          submitBtn.disabled = true;
        }
      }
    });

    function showError(input, customMsg = null) {
      const group = input.closest('.form-group');
      if (group) {
        group.classList.add('error');
        if (customMsg) {
          const msgEl = group.querySelector('.error-message');
          if (msgEl) msgEl.textContent = customMsg;
        }
      }
    }
    function removeError(input) {
      const group = input.closest('.form-group');
      if (group) group.classList.remove('error');
    }
  }

  // 5. Navbar Active State
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav-links a');
  const currentPath = window.location.pathname;
  navLinks.forEach(link => {
    const linkPath = new URL(link.href).pathname;
    if (currentPath === linkPath || (currentPath === '/' && linkPath.endsWith('index.html'))) {
      link.classList.add('active');
    }
  });

  // 6. Scroll Reveal
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(reveal => {
    revealObserver.observe(reveal);
  });
  
  // Prevent past dates in date picker
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }
});
