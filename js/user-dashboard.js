document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // TAB PANEL TOGGLER
  // ==========================================
  const navLinks = document.querySelectorAll('.db-nav-link[data-tab]');
  const panels = document.querySelectorAll('.db-panel');
  const sidebar = document.querySelector('.db-sidebar');
  const sidebarToggle = document.getElementById('sidebar-toggle');

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Deactivate all links and panels
      navLinks.forEach(l => l.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      // Activate selected link and panel
      link.classList.add('active');
      const tabName = link.getAttribute('data-tab');
      const targetPanel = document.getElementById(`panel-${tabName}`);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }

      // Close mobile sidebar if open
      if (sidebar && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
      }
    });
  });

  // ==========================================
  // MOBILE SIDEBAR SLIDEOUT TOGGLE
  // ==========================================
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', () => {
      sidebar.classList.toggle('active');
    });
  }

  // Close sidebar clicking outside on mobile
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && sidebar && sidebar.classList.contains('active')) {
      if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
        sidebar.classList.remove('active');
      }
    }
  });

  // ==========================================
  // SYSTEM THEME TOGGLERS (SIDEBAR / MOBILE)
  // ==========================================
  const sidebarThemeToggle = document.getElementById('sidebar-theme-toggle');
  const mobileThemeToggle = document.getElementById('mobile-theme-toggle');

  const toggleTheme = () => {
    const activeTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = activeTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  if (sidebarThemeToggle) {
    sidebarThemeToggle.addEventListener('click', toggleTheme);
  }
  if (mobileThemeToggle) {
    mobileThemeToggle.addEventListener('click', toggleTheme);
  }

  // ==========================================
  // PROFILE DETAILS & SETTINGS AUTO-FILL
  // ==========================================
  const displayNameElements = document.querySelectorAll('#user-display-name, .profile-meta-details h4');
  const settingsNameInput = document.getElementById('settings-username');
  const settingsEmailInput = document.getElementById('settings-email');

  // Fill in email
  const cachedEmail = localStorage.getItem('registeredEmail');
  if (settingsEmailInput && cachedEmail) {
    settingsEmailInput.value = cachedEmail;
    const profileEmail = document.querySelector('.profile-meta-details p strong');
    if (profileEmail) profileEmail.textContent = cachedEmail;
  }

  // Save Settings Form
  const settingsForm = document.getElementById('settings-form-element');
  if (settingsForm) {
    settingsForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const newName = settingsNameInput.value.trim();
      const newEmail = settingsEmailInput.value.trim();

      if (newName === '' || newEmail === '') {
        showToast('Please fill out Name and Email.', 'error');
        return;
      }

      // Update UI elements
      displayNameElements.forEach(el => el.textContent = newName);
      
      const profileEmail = document.querySelector('.profile-meta-details p strong');
      if (profileEmail) profileEmail.textContent = newEmail;

      localStorage.setItem('registeredEmail', newEmail);
      showToast('Account profile settings successfully updated.', 'success');
    });
  }

  // ==========================================
  // PORTAL LOGOUT BUTTON
  // ==========================================
  const logoutBtn = document.getElementById('db-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      showToast('Logging out. Have a wonderful day!', 'success');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1500);
    });
  }
});
