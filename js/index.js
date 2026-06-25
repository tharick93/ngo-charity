document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // HERO TYPING EFFECT
  // ==========================================
  const words = ["grace", "hope", "future", "empowerment"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpan = document.querySelector('.typing-text');

  function typeEffect() {
    if (!typingSpan) return;
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      typingSpan.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingSpan.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let typingSpeed = 150;
    if (isDeleting) {
      typingSpeed /= 2; // Delete faster
    }

    if (!isDeleting && charIndex === currentWord.length) {
      typingSpeed = 2000; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  setTimeout(typeEffect, 1000);

  // ==========================================
  // COUNTER ANIMATIONS (IMPACT STATS)
  // ==========================================
  const stats = document.querySelectorAll('.stat-number');
  
  const animateStats = () => {
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'));
      const format = stat.textContent.includes('$') || stat.getAttribute('data-target').startsWith('$');
      let count = 0;
      const speed = 2000 / target; // complete animation in 2 seconds
      
      const updateCount = () => {
        const increment = Math.ceil(target / 100);
        if (count < target) {
          count += increment;
          if (count > target) count = target;
          
          // Format based on target size
          if (target >= 1000000) {
            stat.textContent = (target === 2400000 ? '$' : '') + (count / 1000000).toFixed(1) + 'M';
          } else if (target >= 1000) {
            stat.textContent = (count / 1000).toFixed(1) + 'K';
          } else {
            stat.textContent = count;
          }
          
          setTimeout(updateCount, 15);
        } else {
          if (target >= 1000000) {
            stat.textContent = (target === 2400000 ? '$' : '') + (target / 1000000).toFixed(1) + 'M+';
          } else if (target >= 1000) {
            stat.textContent = (target / 1000).toFixed(1) + 'K+';
          } else {
            stat.textContent = target + '+';
          }
        }
      };
      
      updateCount();
    });
  };

  // Trigger counters when stats section is in view
  const statsSection = document.querySelector('.stats-section');
  if (statsSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStats();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    observer.observe(statsSection);
  } else {
    // Fallback
    setTimeout(animateStats, 1000);
  }

  // ==========================================
  // SUCCESS STORIES SLIDER
  // ==========================================
  const sliderCards = [
    {
      quote: "Before Stackly Foundation constructed a clean borehole near our village, I had to walk 6km every morning to fetch water. Now, I have extra time to study and my grades have risen!",
      author: "Amara Kiprop",
      role: "Student, Baringo County"
    },
    {
      quote: "My small sewing shop was struggling until Stackly provided the Skill Development Grant and sewing machines. I have hired two women and now support my family fully.",
      author: "Elena Rostova",
      role: "Livelihood Beneficiary"
    }
  ];

  const ctrlBtns = document.querySelectorAll('.slide-ctrl-btn');
  const quoteText = document.querySelector('.success-story-text');
  const authorName = document.querySelector('.success-author h4');
  const authorRole = document.querySelector('.success-author p');

  ctrlBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      ctrlBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const index = parseInt(btn.getAttribute('data-slide'));
      
      if (quoteText && authorName && authorRole && sliderCards[index]) {
        // Fade effect
        const successCard = document.querySelector('.success-card');
        successCard.style.opacity = '0';
        successCard.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
          quoteText.textContent = `"${sliderCards[index].quote}"`;
          authorName.textContent = sliderCards[index].author;
          authorRole.textContent = sliderCards[index].role;
          successCard.style.opacity = '1';
          successCard.style.transform = 'translateY(0)';
        }, 300);
      }
    });
  });
});
