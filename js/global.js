document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // PAGE LOADER
  // ==========================================
  const loader = document.getElementById('loader-wrapper');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('fade-out');
      }, 500); // 500ms delay for smooth experience
    });
    // Fallback if window.load already fired or takes too long
    setTimeout(() => {
      loader.classList.add('fade-out');
    }, 2500);
  }

  // ==========================================
  // DARK / LIGHT THEME TOGGLE
  // ==========================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'light';

  // Apply default or stored theme
  document.documentElement.setAttribute('data-theme', currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      let newTheme = 'light';
      
      if (activeTheme === 'light') {
        newTheme = 'dark';
      }
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  // ==========================================
  // STICKY NAVBAR & SCROLL DETECTOR
  // ==========================================
  const header = document.querySelector('.navbar-header');
  const handleScroll = () => {
    if (!header) return;

    if (window.scrollY > 30) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Check initially

  // ==========================================
  // MOBILE HAMBURGER MENU
  // ==========================================
  const hamburger = document.getElementById('hamburger-menu');
  const navMenu = document.getElementById('navbar-nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
      // Prevent scrolling when menu is open
      document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ==========================================
  // ACTIVE NAV LINK HIGHLIGHTER
  // ==========================================
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // ==========================================
  // INTERSECTION OBSERVER FOR SCROLL REVEAL
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          // Once revealed, we don't need to observe it again
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12, // Trigger when 12% is visible
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(el => el.classList.add('reveal-active'));
  }

  // ==========================================
  // NEWSLETTER FORM SUBMIT
  // ==========================================
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      if (emailInput && emailInput.value.trim() !== '') {
        // Create custom feedback pop-up
        showToast('Thank you! You have successfully subscribed to our newsletter.', 'success');
        emailInput.value = '';
      }
    });
  }
});

// ==========================================
// TOAST NOTIFICATION UTILITY
// ==========================================
function showToast(message, type = 'success') {
  // Remove existing toast if any
  const existingToast = document.querySelector('.global-toast');
  if (existingToast) existingToast.remove();

  const toast = document.createElement('div');
  toast.className = `global-toast toast-${type}`;
  toast.innerHTML = `
    <div class="toast-content">
      <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
      <span>${message}</span>
    </div>
  `;

  // Inject styles programmatically to avoid dependencies
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    padding: '16px 24px',
    borderRadius: '8px',
    backgroundColor: type === 'success' ? '#10b981' : '#ef4444',
    color: '#ffffff',
    fontWeight: '600',
    fontSize: '0.95rem',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
    zIndex: '9999',
    display: 'flex',
    alignItems: 'center',
    transform: 'translateY(100px)',
    opacity: '0',
    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
  });

  const content = toast.querySelector('.toast-content');
  Object.assign(content.style, {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  });

  document.body.appendChild(toast);

  // Trigger animation
  setTimeout(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  }, 10);

  // Dismiss after 4 seconds
  setTimeout(() => {
    toast.style.transform = 'translateY(30px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}
