document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // CUSTOM CURSOR GLOW
  // ==========================================================================
  const customCursor = document.getElementById('custom-cursor');
  
  if (customCursor) {
    document.addEventListener('mousemove', (e) => {
      customCursor.style.left = `${e.clientX}px`;
      customCursor.style.top = `${e.clientY}px`;
      customCursor.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
      customCursor.style.opacity = '0';
    });
    
    // Add glowing size effect on clickable element hover
    const clickables = document.querySelectorAll('a, button, input, textarea, .project-card, .skill-card');
    clickables.forEach(item => {
      item.addEventListener('mouseenter', () => {
        customCursor.style.width = '450px';
        customCursor.style.height = '450px';
      });
      item.addEventListener('mouseleave', () => {
        customCursor.style.width = '300px';
        customCursor.style.height = '300px';
      });
    });
  }

  // ==========================================================================
  // STICKY HEADER & SCROLL PROGRESS BAR & BACK TO TOP BUTTON
  // ==========================================================================
  const navbarHeader = document.querySelector('.navbar-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Sticky navbar threshold
    if (scrollY > 50) {
      navbarHeader.classList.add('scrolled');
    } else {
      navbarHeader.classList.remove('scrolled');
    }

    // Scroll Progress bar
    if (documentHeight > 0) {
      const percentage = (scrollY / documentHeight) * 100;
      scrollProgress.style.width = `${percentage}%`;
    }

    // Back to top visibility
    if (scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  // Back to top click behavior
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================================================
  // MOBILE NAVIGATION HAMBURGER MENU
  // ==========================================================================
  const menuBtn = document.getElementById('menu-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking nav links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuBtn.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  // ==========================================================================
  // THEME SWITCHER (Dark/Light Toggle)
  // ==========================================================================
  const themeToggle = document.getElementById('theme-toggle');
  
  // Set default theme from localStorage
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      
      let theme = 'dark';
      if (document.body.classList.contains('light-theme')) {
        theme = 'light';
      }
      localStorage.setItem('theme', theme);
    });
  }

  // ==========================================================================
  // TYPEWRITER ANIMATION
  // ==========================================================================
  const typedTextSpan = document.getElementById('typed-text');
  const textArray = ["Web Developer", "Frontend Developer", "AI Enthusiast", "SY Computer Engineering Undergraduate"];
  const typingSpeed = 100;
  const erasingSpeed = 50;
  const newTextDelay = 2000; // Delay between text cycles
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      if (typedTextSpan) {
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingSpeed);
      }
    } else {
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      if (typedTextSpan) {
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingSpeed);
      }
    } else {
      textArrayIndex++;
      if (textArrayIndex >= textArray.length) textArrayIndex = 0;
      setTimeout(type, typingSpeed + 500);
    }
  }

  // Start typing on load
  if (textArray.length) setTimeout(type, newTextDelay);

  // ==========================================================================
  // SCROLL TRIGGER ANIMATIONS (Intersection Observer)
  // ==========================================================================
  const animElements = document.querySelectorAll('.fade-up-init');
  const skillCards = document.querySelectorAll('.skill-card');

  const animationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-up-active');
        
        // Custom sub-trigger: If it is a skill card, trigger progress bar load
        if (entry.target.classList.contains('skill-card')) {
          const fill = entry.target.querySelector('.progress-bar-fill');
          const skillVal = entry.target.getAttribute('data-skill');
          if (fill) {
            fill.style.width = `${skillVal}%`;
          }
        }
        observer.unobserve(entry.target); // Stop observing once triggered
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  animElements.forEach(el => {
    animationObserver.observe(el);
  });
  
  skillCards.forEach(card => {
    animationObserver.observe(card);
  });

  // ==========================================================================
  // ACTIVE SCROLL LINKING
  // ==========================================================================
  const sections = document.querySelectorAll('section');
  const menuLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPos = window.scrollY + 200; // Offset for detection

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      menuLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });

  // ==========================================================================
  // CANVAS BACKGROUND PARTICLES ENGINE
  // ==========================================================================
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null, radius: 120 };

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    // Resize canvas
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    }
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor(x, y, dx, dy, size, color) {
        this.x = x;
        this.y = y;
        this.dx = dx;
        this.dy = dy;
        this.size = size;
        this.color = color;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
      }

      update() {
        // Bounce off canvas boundaries
        if (this.x + this.size > canvas.width || this.x - this.size < 0) {
          this.dx = -this.dx;
        }
        if (this.y + this.size > canvas.height || this.y - this.size < 0) {
          this.dy = -this.dy;
        }

        this.x += this.dx;
        this.y += this.dy;

        // Interaction with mouse
        if (mouse.x !== null && mouse.y !== null) {
          let diffX = this.x - mouse.x;
          let diffY = this.y - mouse.y;
          let distance = Math.sqrt(diffX * diffX + diffY * diffY);
          
          if (distance < mouse.radius) {
            // Push particle away slightly
            const force = (mouse.radius - distance) / mouse.radius;
            this.x += (diffX / distance) * force * 3;
            this.y += (diffY / distance) * force * 3;
          }
        }

        this.draw();
      }
    }

    function initParticles() {
      particles = [];
      // Dynamic particle count depending on screen width
      const totalParticles = Math.floor((canvas.width * canvas.height) / 13000);
      
      // Select visual color palette based on theme (Light vs Dark mode colors)
      const particleColor = document.body.classList.contains('light-theme') 
        ? 'rgba(79, 70, 229, 0.15)' 
        : 'rgba(0, 212, 255, 0.2)';

      for (let i = 0; i < totalParticles; i++) {
        let size = Math.random() * 2 + 1;
        let x = Math.random() * (canvas.width - size * 2) + size;
        let y = Math.random() * (canvas.height - size * 2) + size;
        let dx = (Math.random() - 0.5) * 0.4;
        let dy = (Math.random() - 0.5) * 0.4;

        particles.push(new Particle(x, y, dx, dy, size, particleColor));
      }
    }

    // Connect particles in proximity
    function connect() {
      let maxDistance = 100;
      let lineColor = document.body.classList.contains('light-theme')
        ? 'rgba(79, 70, 229, '
        : 'rgba(108, 99, 255, ';

      for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
          let distSq = ((particles[a].x - particles[b].x) ** 2) + ((particles[a].y - particles[b].y) ** 2);
          if (distSq < maxDistance * maxDistance) {
            let opacity = 1 - (Math.sqrt(distSq) / maxDistance);
            ctx.strokeStyle = lineColor + opacity * 0.15 + ')';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        particle.update();
      });
      
      connect();
      requestAnimationFrame(animate);
    }

    // Initialize & start loop
    resizeCanvas();
    animate();

    // Re-initialize particles on theme change to match correct colors
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        // Simple delay to let the class apply
        setTimeout(() => {
          initParticles();
        }, 50);
      });
    }
  }

  // ==========================================================================
  // INTERACTIVE MESSAGE FORM HANDLER (Mock Submit)
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Capture inputs
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;

      // Visual sending indicator
      formStatus.className = 'form-status';
      formStatus.textContent = 'Sending transmission...';

      // Mock latency
      setTimeout(() => {
        formStatus.className = 'form-status success';
        formStatus.innerHTML = `<i class="fa-solid fa-circle-check"></i> Transmission received successfully! Thank you, ${name}.`;
        
        // Reset form
        contactForm.reset();
      }, 1500);
    });
  }
});
