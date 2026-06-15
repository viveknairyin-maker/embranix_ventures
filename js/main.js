// Embranix Ventures Shared JS

// Team Data
const TEAM = [
  {
    name: "Vikram K. Singhal",
    role: "Managing Partner",
    image: "assets/team/vikram.jpg",
    bio: "Former enterprise software founder and venture operator. Alumnus of IIT Delhi and Wharton Business School."
  },
  {
    name: "Claire Chen",
    role: "Director of Technical Acquisition",
    image: "assets/team/claire.jpg",
    bio: "Ex-Google DeepMind research engineer. Specialized in AI infrastructure and clinical technology translations."
  },
  {
    name: "Rohan Das",
    role: "VP of Product Engineering",
    image: "assets/team/rohan.jpg",
    bio: "Veteran software architect. Helps student founders scale raw academic prototypes into enterprise-grade systems."
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // Page Fade-in on load
  document.body.classList.add('page-loaded');

  // Navigation Logic
  setupNavigation();

  // Scroll Reveal
  setupScrollReveal();

  // Equity Counter
  setupEquityCounter();

  // Image Fallback Setup
  setupImageFallbacks();
});

// Setup Navigation Active State & Hamburger Menu
function setupNavigation() {
  // Highlight active page
  let path = window.location.pathname.split('/').pop();
  if (path === '' || path === '/' || !path) {
    path = 'index.html';
  }
  
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === path) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Hamburger & mobile drawer toggle
  const hamburger = document.querySelector('.hamburger');
  const mobileDrawer = document.querySelector('.mobile-drawer');

  if (hamburger && mobileDrawer) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileDrawer.classList.toggle('open');
      document.body.classList.toggle('menu-open');
    });

    // Close drawer on link click
    mobileDrawer.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileDrawer.classList.remove('open');
        document.body.classList.remove('menu-open');
      });
    });
  }

  // Scroll transparency changes on Navbar
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(253, 248, 248, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
      } else {
        navbar.style.backgroundColor = 'rgba(253, 248, 248, 0.85)';
        navbar.style.boxShadow = 'none';
      }
    });
  }
}

// Intersection Observer for Scroll Reveals
function setupScrollReveal() {
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null,
    threshold: 0.05,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.reveal-up').forEach(el => {
    revealObserver.observe(el);
  });
}

// Equity Counter (Animate from 0 to 47%)
function setupEquityCounter() {
  const counterEl = document.querySelector('.counter-animate');
  if (!counterEl) return;

  const counterCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  };

  const counterObserver = new IntersectionObserver(counterCallback, {
    root: null,
    threshold: 0.3
  });

  counterObserver.observe(counterEl);
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target') || '47', 10);
  let current = 0;
  const duration = 2000; // 2 seconds
  const startTime = performance.now();

  function update(timestamp) {
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing out quadratic
    const easeProgress = progress * (2 - progress);
    current = Math.floor(easeProgress * target);
    
    el.textContent = current + '%';

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target + '%';
    }
  }

  requestAnimationFrame(update);
}

// Fallback logic for broken images
function setupImageFallbacks() {
  document.querySelectorAll('img').forEach(img => {
    // Check if already broken
    if (img.complete && img.naturalHeight === 0) {
      replaceWithPlaceholder(img);
    } else {
      img.addEventListener('error', () => {
        replaceWithPlaceholder(img);
      });
    }
  });
}

function replaceWithPlaceholder(img) {
  // Get initials from alt text
  const altText = img.getAttribute('alt') || 'Startup Logo';
  const initials = altText
    .split(' ')
    .map(word => word[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  const placeholder = document.createElement('div');
  placeholder.className = 'image-placeholder';
  placeholder.textContent = initials;
  
  // Maintain dimensions if styled inline or in CSS
  const originalWidth = img.clientWidth || img.getAttribute('width');
  const originalHeight = img.clientHeight || img.getAttribute('height');
  if (originalWidth) placeholder.style.width = originalWidth + 'px';
  if (originalHeight) placeholder.style.height = originalHeight + 'px';
  
  // Hide image and append placeholder
  img.style.display = 'none';
  if (img.parentNode) {
    img.parentNode.appendChild(placeholder);
  }
}
