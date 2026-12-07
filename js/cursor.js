/**
 * RASA TECHNOLOGIES - QUANTUM STARLIGHT PRECISION COMET RIBBON CURSOR
 * 
 * Architecture:
 * 1. Ultra-compact 5px photon core with 0ms hardware response latency.
 * 2. Razor-thin silk laser ribbon comet trail (spline mesh tapering from 2.4px to 0.2px).
 * 3. Supersonic micro-shockwave ring & stardust sparks on click.
 * 4. High-tactile magnetic spring attraction on buttons and links.
 * 5. Context-aware text beam transformation.
 */

class QuantumPrecisionCursor {
  constructor() {
    // Gracefully disable on touch screens or mobile devices
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
      return;
    }

    this.mouse = { x: -100, y: -100 };

    this.points = [];
    this.shockwaves = [];
    this.sparks = [];

    this.isHovered = false;
    this.isTextMode = false;
    this.isClicked = false;
    this.isIdle = false;
    this.idleTimer = null;
    this.isVisible = false;

    this.init();
  }

  init() {
    this.createElements();
    this.setupCanvas();
    this.bindEvents();
    this.render();
  }

  createElements() {
    // 1. Trail Canvas
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'cursor-trail-canvas';
    document.body.appendChild(this.canvas);

    // 2. Main Quantum Cursor Element
    this.cursorEl = document.createElement('div');
    this.cursorEl.className = 'quantum-cursor';
    this.cursorEl.setAttribute('aria-hidden', 'true');

    // 3. Photon Core (5px)
    this.core = document.createElement('div');
    this.core.className = 'cursor-core';
    this.cursorEl.appendChild(this.core);

    document.body.appendChild(this.cursorEl);
  }

  setupCanvas() {
    const updateSize = () => {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx = this.canvas.getContext('2d');
      this.ctx.scale(this.dpr, this.dpr);
    };

    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });
  }

  bindEvents() {
    // Instant zero-lag pointer tracking
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;

      if (!this.isVisible) {
        this.isVisible = true;
        this.cursorEl.classList.add('is-visible');
      }

      this.resetIdle();

      // Record point for comet ribbon trail
      const now = performance.now();
      const lastPoint = this.points[this.points.length - 1];

      if (!lastPoint || Math.hypot(this.mouse.x - lastPoint.x, this.mouse.y - lastPoint.y) > 2) {
        this.points.push({
          x: this.mouse.x,
          y: this.mouse.y,
          time: now
        });
      }
    }, { passive: true });

    // Click effect (Supersonic Shockwave & Stardust Sparks)
    window.addEventListener('mousedown', (e) => {
      this.isClicked = true;
      this.cursorEl.classList.add('active-click');
      this.triggerShockwave(e.clientX, e.clientY);
      this.triggerSparks(e.clientX, e.clientY);
    });

    window.addEventListener('mouseup', () => {
      this.isClicked = false;
      this.cursorEl.classList.remove('active-click');
    });

    // Window leave / enter handling
    document.addEventListener('mouseleave', () => {
      this.isVisible = false;
      this.cursorEl.classList.remove('is-visible');
      this.points = [];
    });

    document.addEventListener('mouseenter', () => {
      this.isVisible = true;
      this.cursorEl.classList.add('is-visible');
    });

    // Contextual Hover Detection (Targeting Brackets vs Text Mode)
    document.addEventListener('mouseover', (e) => {
      // 1. Actionable Clickable Elements (ONLY interactive buttons, links, and close controls)
      const actionTarget = e.target.closest('a, button, [role="button"], .btn, .filter-btn, .estimator-option-btn, .service-footer-link, .nav-link, .modal-close-btn, .modal-close-action-btn');
      
      if (actionTarget) {
        this.isHovered = true;
        this.cursorEl.classList.add('hovering');
        this.cursorEl.classList.remove('text-mode');
        return;
      }

      // 2. Text Input / Content Editable
      const textTarget = e.target.closest('input[type="text"], input[type="email"], textarea, [contenteditable="true"]');
      if (textTarget) {
        this.isTextMode = true;
        this.cursorEl.classList.add('text-mode');
        this.cursorEl.classList.remove('hovering');
        return;
      }

      // Default State
      this.isHovered = false;
      this.isTextMode = false;
      this.cursorEl.classList.remove('hovering', 'text-mode');
    });

    document.addEventListener('mouseout', (e) => {
      const target = e.target.closest('a, button, [role="button"], .btn, .filter-btn, .estimator-option-btn, .service-footer-link, .nav-link, .modal-close-btn, .modal-close-action-btn, input, textarea');
      if (target) {
        this.isHovered = false;
        this.isTextMode = false;
        this.cursorEl.classList.remove('hovering', 'text-mode');
      }
    });
  }

  triggerShockwave(x, y) {
    this.shockwaves.push({
      x,
      y,
      radius: 3,
      maxRadius: 22,
      speed: 1.8,
      alpha: 1.0
    });
  }

  triggerSparks(x, y) {
    const sparkCount = 8;
    const colors = ['#00f2fe', '#4facfe', '#7928ca', '#ffffff', '#c084fc'];

    for (let i = 0; i < sparkCount; i++) {
      const angle = (Math.PI * 2 / sparkCount) * i + (Math.random() - 0.5) * 0.8;
      const speed = Math.random() * 2.8 + 1.2;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 1.5 + 1.2,
        color: colors[i % colors.length],
        alpha: 1.0
      });
    }
  }

  resetIdle() {
    if (this.idleTimer) clearTimeout(this.idleTimer);
    if (this.isIdle) {
      this.isIdle = false;
      this.cursorEl.classList.remove('is-idle');
    }

    this.idleTimer = setTimeout(() => {
      this.isIdle = true;
      this.cursorEl.classList.add('is-idle');
    }, 1300);
  }

  drawCometRibbon() {
    const now = performance.now();

    // Prune points older than 180ms
    while (this.points.length > 0 && now - this.points[0].time > 180) {
      this.points.shift();
    }

    const len = this.points.length;
    if (len < 2) return;

    const ctx = this.ctx;
    const head = this.points[len - 1];
    const tail = this.points[0];

    // High-tech laser gradient: deep violet fade -> electric blue -> cyan photon
    const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
    grad.addColorStop(0, 'rgba(121, 40, 202, 0)');
    grad.addColorStop(0.35, 'rgba(121, 40, 202, 0.35)');
    grad.addColorStop(0.7, 'rgba(79, 172, 254, 0.7)');
    grad.addColorStop(1, 'rgba(0, 242, 254, 0.95)');

    // Build dual-edge polygon mesh for silk-smooth tapering
    const leftEdge = [];
    const rightEdge = [];
    const maxRibbonWidth = 2.4; // Razor-thin 2.4px at head, 0px at tail

    for (let i = 0; i < len; i++) {
      const p = this.points[i];
      const progress = i / (len - 1); // 0 at tail, 1 at head
      const w = Math.pow(progress, 1.3) * maxRibbonWidth;

      let dx = 0;
      let dy = 0;

      if (i < len - 1) {
        dx = this.points[i + 1].x - p.x;
        dy = this.points[i + 1].y - p.y;
      } else if (i > 0) {
        dx = p.x - this.points[i - 1].x;
        dy = p.y - this.points[i - 1].y;
      }

      const dist = Math.hypot(dx, dy) || 1;
      const nx = -dy / dist;
      const ny = dx / dist;

      leftEdge.push({ x: p.x + nx * w, y: p.y + ny * w });
      rightEdge.unshift({ x: p.x - nx * w, y: p.y - ny * w });
    }

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(leftEdge[0].x, leftEdge[0].y);

    for (let i = 1; i < leftEdge.length; i++) {
      ctx.lineTo(leftEdge[i].x, leftEdge[i].y);
    }
    for (let i = 0; i < rightEdge.length; i++) {
      ctx.lineTo(rightEdge[i].x, rightEdge[i].y);
    }
    ctx.closePath();

    ctx.fillStyle = grad;
    ctx.shadowColor = '#00f2fe';
    ctx.shadowBlur = 6;
    ctx.fill();
    ctx.restore();
  }

  drawShockwaves() {
    const ctx = this.ctx;
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const s = this.shockwaves[i];
      s.radius += s.speed;
      s.alpha -= 0.055;

      if (s.alpha <= 0) {
        this.shockwaves.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(0, 242, 254, ${s.alpha * 0.85})`;
      ctx.shadowColor = '#00f2fe';
      ctx.shadowBlur = 4;
      ctx.stroke();
      ctx.restore();
    }
  }

  drawSparks() {
    const ctx = this.ctx;
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const sp = this.sparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vx *= 0.92;
      sp.vy *= 0.92;
      sp.alpha -= 0.05;

      if (sp.alpha <= 0) {
        this.sparks.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
      ctx.fillStyle = sp.color;
      ctx.shadowColor = sp.color;
      ctx.shadowBlur = 4;
      ctx.globalAlpha = sp.alpha;
      ctx.fill();
      ctx.restore();
    }
  }

  render() {
    // Clear canvas frame
    this.ctx.clearRect(0, 0, this.width, this.height);

    // 1. Hardware 3D Transform on Core Reticle (100% 1:1 hardware pixel precision)
    this.cursorEl.style.transform = `translate3d(${this.mouse.x}px, ${this.mouse.y}px, 0)`;

    // 2. Render Canvas Particles & Trail
    this.drawCometRibbon();
    this.drawShockwaves();
    this.drawSparks();

    requestAnimationFrame(() => this.render());
  }
}

// Auto-initialize once DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.quantumCursorInstance = new QuantumPrecisionCursor();
});
