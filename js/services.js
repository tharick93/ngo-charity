document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // SERVICE STATISTICS COUNTERS
  // ==========================================
  const statCounts = document.querySelectorAll('.stat-count');

  const animateStats = () => {
    statCounts.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      let count = 0;
      const speed = 2000 / target; // 2 seconds total

      const updateCount = () => {
        const increment = Math.ceil(target / 80);
        if (count < target) {
          count += increment;
          if (count > target) count = target;
          
          if (target >= 1000000) {
            counter.textContent = (count / 1000000).toFixed(1) + 'M';
          } else if (target >= 1000) {
            counter.textContent = (count / 1000).toFixed(1) + 'K';
          } else {
            counter.textContent = count;
          }
          
          setTimeout(updateCount, 25);
        } else {
          if (target >= 1000000) {
            counter.textContent = (target / 1000000).toFixed(1) + 'M+';
          } else if (target >= 1000) {
            counter.textContent = (target / 1000).toFixed(1) + 'K+';
          } else {
            counter.textContent = target + '+';
          }
        }
      };

      updateCount();
    });
  };

  // Observe statistics section
  const statsSection = document.querySelector('.service-stats-section');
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
});
