document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // CONTACT FORM VALIDATION & SUBMIT
  // ==========================================
  const contactForm = document.getElementById('contact-form-element');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve values
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      // Validate
      if (name === '' || email === '' || subject === '' || message === '') {
        showToast('Please fill out all required fields.', 'error');
        return;
      }

      // Simple email match regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      // Success Feedback
      showToast(`Thank you, ${name}! Your inquiry has been sent to our coordinators.`, 'success');

      // Clear input fields
      contactForm.reset();
    });
  }
});
