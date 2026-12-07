/**
 * RASA TECHNOLOGIES - 60 FPS SCROLL ANIMATION & DIRECTION ENGINE
 * Upward & Downward Scroll Triggers, Directional Parallax, and Smooth Inertia
 */

class ScrollAnimationEngine {
  constructor() {
    this.lastScrollY = window.scrollY;
    this.scrollDirection = 'down';
    this.ticking = false;
    this.revealObserver = null;

    this.init();
  }

  init() {
    this.setupIntersectionObserver();
    this.bindScrollEvents();
    this.setupSmoothAnchors();
    this.setupScreenSizeObserver();

    // Fallback safeguard: Ensure any elements in the viewport become visible
    setTimeout(() => {
      this.checkViewportVisibility();
    }, 250);

    // Secondary fallback to guarantee no content remains stuck at opacity:0
    setTimeout(() => {
      this.forceVisibleAll();
    }, 1200);
  }

  setupIntersectionObserver() {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.05
    };

    this.revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');

          // Trigger number counter if target contains a counter
          if (entry.target.classList.contains('stat-item') || entry.target.querySelector('[data-counter]')) {
            this.animateCounters(entry.target);
          }
        }
      });
    }, observerOptions);

    this.observeAll();
  }

  observeAll() {
    if (!this.revealObserver) return;

    const revealElements = document.querySelectorAll(
      '.reveal-up, .reveal-down, .reveal-left, .reveal-right, .reveal-scale, .glass-card, .service-card, .project-card, .stat-item'
    );

    revealElements.forEach(el => {
      // Ensure appropriate base reveal class is assigned if missing
      if (!el.classList.contains('reveal-up') && 
          !el.classList.contains('reveal-down') && 
          !el.classList.contains('reveal-left') && 
          !el.classList.contains('reveal-right')) {
        el.classList.add('reveal-up');
      }

      // Check if element is already inside the viewport
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (inView) {
        el.classList.add('is-visible');
        if (el.classList.contains('stat-item') || el.querySelector('[data-counter]')) {
          this.animateCounters(el);
        }
      }

      this.revealObserver.observe(el);
    });
  }

  checkViewportVisibility() {
    const elements = document.querySelectorAll('.reveal-up, .reveal-down, .reveal-left, .reveal-right, .glass-card');
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100 && rect.bottom > -100) {
        el.classList.add('is-visible');
      }
    });
  }

  forceVisibleAll() {
    const elements = document.querySelectorAll('.reveal-up:not(.is-visible), .reveal-down:not(.is-visible)');
    elements.forEach(el => {
      el.classList.add('is-visible');
    });
  }

  bindScrollEvents() {
    const header = document.querySelector('.site-header');
    let isHeaderScrolled = false;

    window.addEventListener('scroll', () => {
      if (!this.ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;

          // Header blur trigger: only mutate DOM when threshold state actually changes
          if (header) {
            const shouldBeScrolled = currentScrollY > 40;
            if (shouldBeScrolled !== isHeaderScrolled) {
              isHeaderScrolled = shouldBeScrolled;
              header.classList.toggle('scrolled', shouldBeScrolled);
            }
          }

          this.lastScrollY = currentScrollY;
          this.ticking = false;
        });

        this.ticking = true;
      }
    }, { passive: true });
  }

  setupSmoothAnchors() {
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (anchor) {
        const targetId = anchor.getAttribute('href');
        if (targetId && targetId !== '#') {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            const headerOffset = 80;
            const elementPosition = targetEl.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }
        }
      }
    });

    const backToTopBtn = document.querySelector('.back-to-top-btn');
    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }
  }

  animateCounters(container) {
    const counterElements = container.querySelectorAll('[data-counter]');
    counterElements.forEach(counter => {
      if (counter.dataset.counted === 'true') return;
      counter.dataset.counted = 'true';

      const targetValue = parseFloat(counter.getAttribute('data-counter'));
      const suffix = counter.getAttribute('data-suffix') || '';
      const prefix = counter.getAttribute('data-prefix') || '';
      const duration = 1800;
      const startTime = performance.now();

      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const currentValue = (targetValue * easeOut);

        if (targetValue % 1 === 0) {
          counter.textContent = `${prefix}${Math.floor(currentValue)}${suffix}`;
        } else {
          counter.textContent = `${prefix}${currentValue.toFixed(1)}${suffix}`;
        }

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = `${prefix}${targetValue}${suffix}`;
        }
      };

      requestAnimationFrame(updateCounter);
    });
  }

  setupScreenSizeObserver() {
    const updateScreenIndicator = () => {
      const width = window.innerWidth;
      let label = 'Desktop';
      if (width < 480) label = 'Mobile (XS)';
      else if (width < 768) label = 'Phone';
      else if (width < 1024) label = 'Tablet';
      else if (width < 1440) label = 'Laptop';
      else label = 'Ultra-Wide PC';

      window.dispatchEvent(new CustomEvent('screenSizeChanged', { detail: { width, label } }));

      const indicator = document.querySelector('.screen-indicator');
      if (indicator) {
        indicator.textContent = `${label} • ${width}px`;
      }
    };

    window.addEventListener('resize', updateScreenIndicator, { passive: true });
    updateScreenIndicator();
  }
}

// Global hook to refresh observers
window.refreshScrollAnimations = function() {
  if (window.scrollEngine) {
    window.scrollEngine.observeAll();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.scrollEngine = new ScrollAnimationEngine();
});
