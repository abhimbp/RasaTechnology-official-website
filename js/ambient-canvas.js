/**
 * RASA TECHNOLOGIES - AMBIENT CANVAS BACKGROUND
 * Reference: Tympanus Ambient Canvas Backgrounds (Demo 4: Coalesce)
 * Engineered for stable 60 FPS, high DPI rendering, and dynamic Dark/Light theme switching.
 */

class AmbientCanvas {
  constructor(containerSelector = '.content--canvas') {
    this.container = document.querySelector(containerSelector);
    if (!this.container) return;

    // Mathematics & Geometry helpers
    this.PI = Math.PI;
    this.HALF_PI = 0.5 * Math.PI;
    this.TAU = 2 * Math.PI;
    this.cos = Math.cos;
    this.sin = Math.sin;
    this.abs = Math.abs;
    this.sqrt = Math.sqrt;
    this.pow = Math.pow;
    this.atan2 = Math.atan2;

    // Performance adaptation based on screen width (optimized for silky 60+ FPS)
    const isMobile = window.innerWidth < 768;
    this.particleCount = isMobile ? 80 : 160;
    this.particlePropCount = 9;
    this.particlePropsLength = this.particleCount * this.particlePropCount;

    // Coalesce Dynamics Parameters
    this.baseTTL = 100;
    this.rangeTTL = 450;
    this.baseSpeed = 0.12;
    this.rangeSpeed = 0.85;
    this.baseSize = 2;
    this.rangeSize = 9;
    
    // Theme-driven Color settings
    this.baseHue = 180; // Cyan base
    this.rangeHue = 100; // Across cyan to violet
    this.backgroundColor = 'hsla(222, 45%, 5%, 1)';
    this.glowFilter1 = 'blur(8px) brightness(200%)';
    this.glowFilter2 = 'blur(4px) brightness(180%)';

    this.tick = 0;
    this.center = [0, 0];
    this.mouse = { x: null, y: null, active: false };
    this.isRunning = true;
    this.animationFrameId = null;

    this.init();
  }

  rand(n) {
    return n * Math.random();
  }

  fadeInOut(t, m) {
    const hm = 0.5 * m;
    return this.abs((t + hm) % m - hm) / hm;
  }

  lerp(n1, n2, speed) {
    return (1 - speed) * n1 + speed * n2;
  }

  angle(x1, y1, x2, y2) {
    return this.atan2(y2 - y1, x2 - x1);
  }

  init() {
    this.createCanvas();
    this.updateThemeSettings();
    this.resize();
    this.initParticles();
    this.bindEvents();
    this.draw();
  }

  createCanvas() {
    this.canvas = {
      a: document.createElement('canvas'), // In-memory buffer
      b: document.createElement('canvas')  // Screen presentation
    };

    this.canvas.b.className = 'canvas-interactive';
    this.canvas.b.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 0;
    `;

    this.container.appendChild(this.canvas.b);

    this.ctx = {
      a: this.canvas.a.getContext('2d'),
      b: this.canvas.b.getContext('2d')
    };
  }

  updateThemeSettings() {
    // Pure Dark Obsidian theme
    this.backgroundColor = 'hsla(222, 45%, 5%, 1)';
    this.baseHue = 175; // Neon cyan to electric violet & emerald
    this.rangeHue = 110;
    this.glowFilter1 = 'blur(8px) brightness(200%)';
    this.glowFilter2 = 'blur(4px) brightness(180%)';
  }

  resize() {
    const { innerWidth, innerHeight } = window;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.a.width = innerWidth * dpr;
    this.canvas.a.height = innerHeight * dpr;
    this.ctx.a.scale(dpr, dpr);

    this.canvas.b.width = innerWidth;
    this.canvas.b.height = innerHeight;

    this.width = innerWidth;
    this.height = innerHeight;

    this.center[0] = 0.5 * this.width;
    this.center[1] = 0.5 * this.height;
  }

  initParticles() {
    this.tick = 0;
    this.particleProps = new Float32Array(this.particlePropsLength);

    for (let i = 0; i < this.particlePropsLength; i += this.particlePropCount) {
      this.initParticle(i);
    }
  }

  initParticle(i) {
    const x = this.rand(this.width);
    const y = this.rand(this.height);
    const theta = this.angle(x, y, this.center[0], this.center[1]);
    const vx = this.cos(theta) * 4;
    const vy = this.sin(theta) * 4;
    const life = 0;
    const ttl = this.baseTTL + this.rand(this.rangeTTL);
    const speed = this.baseSpeed + this.rand(this.rangeSpeed);
    const size = this.baseSize + this.rand(this.rangeSize);
    const hue = this.baseHue + this.rand(this.rangeHue);

    this.particleProps.set([x, y, vx, vy, life, ttl, speed, size, hue], i);
  }

  updateParticle(i) {
    const i2 = 1 + i, i3 = 2 + i, i4 = 3 + i, i5 = 4 + i, i6 = 5 + i, i7 = 6 + i, i8 = 7 + i, i9 = 8 + i;
    
    let x = this.particleProps[i];
    let y = this.particleProps[i2];
    
    // Target anchor (center or subtle mouse shift)
    let targetX = this.center[0];
    let targetY = this.center[1];

    if (this.mouse.active && this.mouse.x !== null) {
      // Subtle gravitational attraction to cursor position
      targetX = this.lerp(this.center[0], this.mouse.x, 0.35);
      targetY = this.lerp(this.center[1], this.mouse.y, 0.35);
    }

    // Coalesce orbital vector calculation
    const theta = this.angle(x, y, targetX, targetY) + 0.75 * this.HALF_PI;
    const vx = this.lerp(this.particleProps[i3], 2 * this.cos(theta), 0.05);
    const vy = this.lerp(this.particleProps[i4], 2 * this.sin(theta), 0.05);
    
    let life = this.particleProps[i5];
    const ttl = this.particleProps[i6];
    const speed = this.particleProps[i7];
    const x2 = x + vx * speed;
    const y2 = y + vy * speed;
    const size = this.particleProps[i8];
    const hue = this.particleProps[i9];

    this.drawParticle(x, y, theta, life, ttl, size, hue);

    life++;

    this.particleProps[i] = x2;
    this.particleProps[i2] = y2;
    this.particleProps[i3] = vx;
    this.particleProps[i4] = vy;
    this.particleProps[i5] = life;

    if (life > ttl) {
      this.initParticle(i);
    }
  }

  drawParticle(x, y, theta, life, ttl, size, hue) {
    const xRel = x - (0.5 * size);
    const yRel = y - (0.5 * size);
    const alpha = this.fadeInOut(life, ttl);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';

    this.ctx.a.save();
    this.ctx.a.lineCap = 'round';
    this.ctx.a.lineWidth = 1;
    this.ctx.a.strokeStyle = `hsla(${hue}, 100%, 65%, ${alpha})`;

    this.ctx.a.beginPath();
    this.ctx.a.translate(xRel, yRel);
    this.ctx.a.rotate(theta);
    this.ctx.a.translate(-xRel, -yRel);
    this.ctx.a.strokeRect(xRel, yRel, size, size);
    this.ctx.a.closePath();
    this.ctx.a.restore();
  }

  drawParticles() {
    for (let i = 0; i < this.particlePropsLength; i += this.particlePropCount) {
      this.updateParticle(i);
    }
  }

  render() {
    this.ctx.b.save();
    this.ctx.b.globalCompositeOperation = 'lighter';
    this.ctx.b.drawImage(this.canvas.a, 0, 0, this.width, this.height);
    this.ctx.b.restore();
  }

  draw() {
    if (!this.isRunning) return;

    this.tick++;

    this.ctx.a.clearRect(0, 0, this.width, this.height);

    this.ctx.b.fillStyle = this.backgroundColor;
    this.ctx.b.fillRect(0, 0, this.width, this.height);

    this.drawParticles();
    this.render();

    this.animationFrameId = window.requestAnimationFrame(() => this.draw());
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.initParticles();
    }, { passive: true });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.mouse.active = true;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      this.mouse.active = false;
      this.mouse.x = null;
      this.mouse.y = null;
    });

    // Pause rendering when tab is hidden to save energy & GPU
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.isRunning = false;
        if (this.animationFrameId) cancelAnimationFrame(this.animationFrameId);
      } else {
        this.isRunning = true;
        this.draw();
      }
    });

    // Listen for custom theme switch event
    window.addEventListener('themeChanged', () => {
      this.updateThemeSettings();
    });
  }
}

// Auto-initialize once DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.ambientBackground = new AmbientCanvas();
});

