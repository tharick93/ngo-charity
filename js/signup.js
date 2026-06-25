document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // PASSWORD VISIBILITY TOGGLER
  // ==========================================
  const toggleEye = document.querySelector('.password-toggle-eye');
  const passwordInput = document.getElementById('signup-password');

  if (toggleEye && passwordInput) {
    toggleEye.addEventListener('click', () => {
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      
      // Toggle eye icon class
      const icon = toggleEye.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-eye');
        icon.classList.toggle('fa-eye-slash');
      }
    });
  }

  // ==========================================
  // INPUT VALIDATIONS (REAL-TIME FEEDBACK)
  // ==========================================
  const emailInput = document.getElementById('signup-email');
  const emailHelper = document.getElementById('email-helper');
  const passHelper = document.getElementById('password-helper');
  const confirmInput = document.getElementById('signup-confirm-password');
  const confirmHelper = document.getElementById('confirm-password-helper');

  // Email format check
  if (emailInput && emailHelper) {
    emailInput.addEventListener('input', () => {
      const val = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
      if (val === '') {
        emailInput.classList.remove('valid', 'invalid');
        emailHelper.textContent = '';
      } else if (emailRegex.test(val)) {
        emailInput.classList.remove('invalid');
        emailInput.classList.add('valid');
        emailHelper.textContent = 'Email format is valid';
        emailHelper.className = 'validation-helper success';
      } else {
        emailInput.classList.remove('valid');
        emailInput.classList.add('invalid');
        emailHelper.textContent = 'Invalid email address format';
        emailHelper.className = 'validation-helper error';
      }
    });
  }

  // Password length check
  if (passwordInput && passHelper) {
    passwordInput.addEventListener('input', () => {
      const val = passwordInput.value;
      if (val === '') {
        passwordInput.classList.remove('valid', 'invalid');
        passHelper.textContent = '';
      } else if (val.length >= 8) {
        passwordInput.classList.remove('invalid');
        passwordInput.classList.add('valid');
        passHelper.textContent = 'Password strength is sufficient';
        passHelper.className = 'validation-helper success';
      } else {
        passwordInput.classList.remove('valid');
        passwordInput.classList.add('invalid');
        passHelper.textContent = 'Password must be at least 8 characters';
        passHelper.className = 'validation-helper error';
      }
      
      // Trigger confirm password recheck if it has value
      if (confirmInput && confirmInput.value !== '') {
        confirmInput.dispatchEvent(new Event('input'));
      }
    });
  }

  // Confirm password match check
  if (confirmInput && confirmHelper && passwordInput) {
    confirmInput.addEventListener('input', () => {
      const val = confirmInput.value;
      const passVal = passwordInput.value;
      
      if (val === '') {
        confirmInput.classList.remove('valid', 'invalid');
        confirmHelper.textContent = '';
      } else if (val === passVal) {
        confirmInput.classList.remove('invalid');
        confirmInput.classList.add('valid');
        confirmHelper.textContent = 'Passwords match';
        confirmHelper.className = 'validation-helper success';
      } else {
        confirmInput.classList.remove('valid');
        confirmInput.classList.add('invalid');
        confirmHelper.textContent = 'Passwords do not match';
        confirmHelper.className = 'validation-helper error';
      }
    });
  }

  // ==========================================
  // SIGNUP FORM SUBMISSION
  // ==========================================
  const signupForm = document.getElementById('signup-form-element');
  const termsCheckbox = document.getElementById('signup-terms');

  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Check final validation states
      const hasErrors = document.querySelectorAll('.portal-input.invalid').length > 0;
      if (hasErrors) {
        showToast('Please correct the validation errors first.', 'error');
        return;
      }

      if (termsCheckbox && !termsCheckbox.checked) {
        showToast('You must agree to the Terms and Conditions.', 'error');
        return;
      }

      const name = document.getElementById('signup-name').value.trim();
      const email = emailInput.value.trim();

      // Cache email in localStorage for auto-filling login page
      localStorage.setItem('registeredEmail', email);

      showToast(`Registration successful! Welcome, ${name}. Redirecting to Login...`, 'success');

      // Clear form
      signupForm.reset();

      // Redirect after 2 seconds
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 2000);
    });
  }
});
