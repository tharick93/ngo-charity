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
      navLinks.forEach(l => l.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      link.classList.add('active');
      const tabName = link.getAttribute('data-tab');
      const targetPanel = document.getElementById(`panel-${tabName}`);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }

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
  // CRUD SIMULATIONS: DELETE ROW HANDLER
  // ==========================================
  const setupDeleteHandlers = () => {
    const deleteBtns = document.querySelectorAll('.btn-delete');
    deleteBtns.forEach(btn => {
      // Clear previous listeners to avoid duplicates
      btn.replaceWith(btn.cloneNode(true));
    });

    // Re-select and bind fresh listeners
    const freshDeleteBtns = document.querySelectorAll('.btn-delete');
    freshDeleteBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const rowId = btn.getAttribute('data-target-row');
        const row = document.getElementById(rowId);
        if (row) {
          row.style.opacity = '0';
          row.style.transform = 'scale(0.9)';
          setTimeout(() => {
            row.remove();
            showToast('Record successfully deleted from database.', 'success');
          }, 300);
        }
      });
    });
  };

  // Initial binding
  setupDeleteHandlers();

  // ==========================================
  // CRUD SIMULATIONS: APPROVE VOLUNTEER
  // ==========================================
  const approveBtns = document.querySelectorAll('.btn-approve');
  approveBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const statusId = btn.getAttribute('data-status-id');
      const statusLabel = document.getElementById(statusId);
      
      if (statusLabel) {
        statusLabel.className = 'status-tag success';
        statusLabel.textContent = 'Approved';
        showToast('Volunteer application has been approved.', 'success');
        
        // Disable or remove approval button
        btn.style.display = 'none';
      }
    });
  });

  // ==========================================
  // CRUD SIMULATIONS: CREATE CALENDAR EVENT
  // ==========================================
  const eventForm = document.getElementById('event-creator-form');
  const eventsList = document.getElementById('admin-events-list');

  if (eventForm && eventsList) {
    eventForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const title = document.getElementById('event-title').value.trim();
      const rawDate = document.getElementById('event-date').value;

      if (title === '' || rawDate === '') {
        showToast('Please fill out all event fields.', 'error');
        return;
      }

      // Format date
      const dateObj = new Date(rawDate);
      const day = dateObj.getDate().toString().padStart(2, '0');
      const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const month = monthNames[dateObj.getMonth()];

      const uniqueId = `admin-event-${Date.now()}`;

      // Build event item node
      const eventCard = document.createElement('div');
      eventCard.className = 'event-row-card';
      eventCard.id = uniqueId;
      eventCard.innerHTML = `
        <div class="event-row-date">
          <span class="day">${day}</span>
          <span class="month">${month}</span>
        </div>
        <div class="event-row-info">
          <h3>${title}</h3>
          <button class="btn-invoice btn-delete" data-target-row="${uniqueId}"><i class="fa-solid fa-trash"></i> Cancel Event</button>
        </div>
      `;

      eventsList.appendChild(eventCard);
      showToast(`Event "${title}" successfully deployed to central calendar.`, 'success');

      // Reset form
      eventForm.reset();

      // Bind delete listener to the new button
      setupDeleteHandlers();
    });
  }

  // ==========================================
  // REPORT DOWNLOAD SIMULATOR
  // ==========================================
  const reportBtns = document.querySelectorAll('.report-dl-btn');
  reportBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const docName = btn.getAttribute('data-doc');
      showToast(`Downloading: ${docName}... Please wait.`, 'success');
    });
  });

  // ==========================================
  // PORTAL LOGOUT BUTTON
  // ==========================================
  const logoutBtn = document.getElementById('db-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      showToast('Admin Console closed. Signing out...', 'success');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1500);
    });
  }
});
