document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // ACHIEVEMENTS COUNTER ANIMATION
  // ==========================================
  const achCounts = document.querySelectorAll('.ach-count');

  const animateCounters = () => {
    achCounts.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      let count = 0;
      const speed = 2000 / target; // 2 seconds total

      const updateCount = () => {
        const increment = Math.ceil(target / 80);
        if (count < target) {
          count += increment;
          if (count > target) count = target;
          counter.textContent = count;
          setTimeout(updateCount, 25);
        } else {
          counter.textContent = target + '+';
        }
      };

      updateCount();
    });
  };

  // Observe achievements section
  const achSection = document.querySelector('.achievements-section');
  if (achSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    observer.observe(achSection);
  } else {
    // Fallback
    setTimeout(animateCounters, 1000);
  }
});
