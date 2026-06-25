document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // ROLE SELECTION CARD INTERACTION
  // ==========================================
  const roleCards = document.querySelectorAll('.role-card');
  let selectedRole = 'user'; // Default active role

  roleCards.forEach(card => {
    // Add click event
    card.addEventListener('click', () => {
      roleCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      selectedRole = card.getAttribute('data-role');
    });

    // Support keyboard activation (tab index support)
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  // ==========================================
  // PASSWORD VISIBILITY TOGGLER
  // ==========================================
  const toggleEye = document.querySelector('.password-toggle-eye');
  const passwordInput = document.getElementById('login-password');

  if (toggleEye && passwordInput) {
    toggleEye.addEventListener('click', () => {
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      
      const icon = toggleEye.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-eye');
        icon.classList.toggle('fa-eye-slash');
      }
    });
  }

  // ==========================================
  // PREFILL REGISTERED EMAIL (FROM SIGNUP)
  // ==========================================
  const emailInput = document.getElementById('login-email');
  const cachedEmail = localStorage.getItem('registeredEmail');
  if (emailInput && cachedEmail) {
    emailInput.value = cachedEmail;
  }

  // ==========================================
  // FORGOT PASSWORD LINK TRIGGER
  // ==========================================
  const forgotLink = document.getElementById('forgot-password-link');
  if (forgotLink) {
    forgotLink.addEventListener('click', (e) => {
      e.preventDefault();
      const emailVal = emailInput ? emailInput.value.trim() : '';
      if (emailVal !== '') {
        showToast(`Reset instructions dispatched to: ${emailVal}`, 'success');
      } else {
        showToast('Please type your registered email address first.', 'error');
      }
    });
  }

  // ==========================================
  // LOGIN FORM DISPATCHER & REDIRECTS
  // ==========================================
  const loginForm = document.getElementById('login-form-element');

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const emailVal = emailInput.value.trim();
      const passwordVal = passwordInput.value;

      if (emailVal === '' || passwordVal === '') {
        showToast('Please enter both email and password.', 'error');
        return;
      }

      // Check remember me setting to preserve state
      const rememberCheckbox = document.getElementById('login-remember');
      if (rememberCheckbox && rememberCheckbox.checked) {
        localStorage.setItem('rememberedUser', emailVal);
      } else {
        localStorage.removeItem('rememberedUser');
      }

      // Dynamic feedback based on role
      if (selectedRole === 'admin') {
        showToast('Admin Credentials Verified. Accessing Admin Portal...', 'success');
        
        setTimeout(() => {
          window.location.href = 'admin-dashboard.html';
        }, 1500);
      } else {
        showToast('Donor Credentials Verified. Welcome back!', 'success');
        
        setTimeout(() => {
          window.location.href = 'user-dashboard.html';
        }, 1500);
      }
    });
  }
});
