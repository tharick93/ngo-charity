document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // DONATION CALCULATOR LOGIC
  // ==========================================
  const freqOneTime = document.getElementById('freq-one-time');
  const freqMonthly = document.getElementById('freq-monthly');
  const presetBtns = document.querySelectorAll('.preset-btn');
  const customInput = document.getElementById('custom-amount-input');
  const impactText = document.getElementById('donation-impact-text');
  const donateSubmitBtn = document.getElementById('donate-action-btn');

  let frequency = 'one-time';
  let amount = 25;

  // Impact messages configuration
  const getImpactMessage = (val, freq) => {
    const isMonthly = freq === 'monthly';
    const multiplier = isMonthly ? 12 : 1;
    
    if (val < 15) {
      return `This $${val} contribution will supply clean hygiene liquid soaps and masks to ${Math.floor(val * 0.25)} students.`;
    } else if (val < 50) {
      return `This $${val} contribution will supply dry grains and nutritional lunches to ${Math.floor(val * 0.5)} children for a whole month.`;
    } else if (val < 150) {
      return `This $${val} contribution compiles complete schooling supply packs (uniform, books, schoolbag) for ${Math.floor(val / 25)} kids.`;
    } else if (val < 500) {
      return `This $${val} contribution establishes clean drinking water lines and taps for ${Math.floor(val / 15)} village residents.`;
    } else {
      return `This $${val} contribution funds complex pediatric health screenings or vocational tailoring workshops for ${Math.floor(val / 200)} mothers.`;
    }
  };

  const updateImpact = () => {
    if (impactText) {
      impactText.textContent = getImpactMessage(amount, frequency);
    }
    if (donateSubmitBtn) {
      donateSubmitBtn.textContent = `Proceed to Secure ${frequency === 'monthly' ? 'Monthly' : 'One-Time'} Donation of $${amount}`;
    }
  };

  // Frequency handlers
  if (freqOneTime && freqMonthly) {
    freqOneTime.addEventListener('click', () => {
      freqOneTime.classList.add('active');
      freqMonthly.classList.remove('active');
      frequency = 'one-time';
      updateImpact();
    });

    freqMonthly.addEventListener('click', () => {
      freqMonthly.classList.add('active');
      freqOneTime.classList.remove('active');
      frequency = 'monthly';
      updateImpact();
    });
  }

  // Preset button handlers
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      amount = parseInt(btn.getAttribute('data-amount'));
      if (customInput) customInput.value = amount;
      updateImpact();
    });
  });

  // Custom amount text listener
  if (customInput) {
    customInput.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      if (!isNaN(val) && val > 0) {
        amount = val;
      } else {
        amount = 0;
      }
      
      // Deactivate presets if it doesn't match
      let matched = false;
      presetBtns.forEach(btn => {
        const btnAmt = parseInt(btn.getAttribute('data-amount'));
        if (btnAmt === amount) {
          btn.classList.add('active');
          matched = true;
        } else {
          btn.classList.remove('active');
        }
      });

      updateImpact();
    });
  }

  // Submit secure donation toast trigger
  if (donateSubmitBtn) {
    donateSubmitBtn.addEventListener('click', () => {
      if (amount <= 0) {
        showToast('Please enter a valid donation amount.', 'error');
        return;
      }
      showToast(`Redirecting to secure gateway for $${amount} donation. Thank you for your kindness!`, 'success');
    });
  }

  // ==========================================
  // EMERGENCY COUNTDOWN TIMER
  // ==========================================
  const countdownDays = document.getElementById('countdown-days');
  const countdownHours = document.getElementById('countdown-hours');
  const countdownMins = document.getElementById('countdown-mins');

  if (countdownDays && countdownHours && countdownMins) {
    // 8 days, 14 hours, 32 minutes from now as seed
    let totalSeconds = (8 * 24 * 3600) + (14 * 3600) + (32 * 60);

    const updateTimer = () => {
      if (totalSeconds <= 0) {
        countdownDays.textContent = '00';
        countdownHours.textContent = '00';
        countdownMins.textContent = '00';
        return;
      }

      totalSeconds--;

      const days = Math.floor(totalSeconds / (24 * 3600));
      const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);

      countdownDays.textContent = days.toString().padStart(2, '0');
      countdownHours.textContent = hours.toString().padStart(2, '0');
      countdownMins.textContent = minutes.toString().padStart(2, '0');
    };

    setInterval(updateTimer, 1000);
  }

  // ==========================================
  // CAMPAIGN BUTTON AUTO-SCROLLER
  // ==========================================
  const campBtns = document.querySelectorAll('.camp-donate-btn');
  campBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cause = btn.getAttribute('data-target-name');
      showToast(`Selected ${cause}. Adjusting payment calculator.`, 'success');
      
      // Auto fill and scroll
      if (customInput) {
        customInput.value = 100;
        customInput.dispatchEvent(new Event('input'));
      }
      customInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  // ==========================================
  // FAQ ACCORDIONS (COLLAPSIBLE PANELS)
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    item.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all FAQs
      faqItems.forEach(i => i.classList.remove('active'));
      
      // Toggle current
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
});
