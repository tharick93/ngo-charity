document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // INTERACTIVE CANVAS PARTICLES
  // ==========================================
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particlesArray = [];
  const maxParticles = 40;

  // Track mouse coordinates
  let mouse = {
    x: null,
    y: null,
    radius: 100
  };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Window resize handler
  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Particle template
  class Particle {
    constructor(x, y) {
      this.x = x || Math.random() * canvas.width;
      this.y = y || Math.random() * canvas.height + canvas.height;
      this.size = Math.random() * 8 + 3;
      this.speedX = Math.random() * 1.5 - 0.75;
      this.speedY = Math.random() * -1.5 - 0.5; // Rise upward
      
      // Theme matching colors
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      this.color = Math.random() > 0.5 ? '#3b82f6' : '#10b981';
      this.opacity = Math.random() * 0.4 + 0.15;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.fill();
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Wrap boundaries or reset
      if (this.y < -10) {
        this.y = canvas.height + 10;
        this.x = Math.random() * canvas.width;
      }
      if (this.x < -10 || this.x > canvas.width + 10) {
        this.speedX = -this.speedX;
      }

      // Simple mouse proximity push
      if (mouse.x !== null && mouse.y !== null) {
        let dx = this.x - mouse.x;
        let dy = this.y - mouse.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          this.x += (dx / distance) * force * 4;
          this.y += (dy / distance) * force * 4;
        }
      }
    }
  }

  // Populate particles
  const init = () => {
    particlesArray = [];
    for (let i = 0; i < maxParticles; i++) {
      particlesArray.push(new Particle());
    }
  };

  // Spawn particles on click
  window.addEventListener('click', (e) => {
    // Spawns 6 new particles at click coordinate
    for (let i = 0; i < 6; i++) {
      const p = new Particle(e.x, e.y);
      p.speedY = Math.random() * -3 - 1; // Rise faster
      particlesArray.push(p);
      
      // Limit overflow array size
      if (particlesArray.length > 70) {
        particlesArray.shift();
      }
    }
  });

  // Loop runner
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particlesArray.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  };

  init();
  animate();
});
