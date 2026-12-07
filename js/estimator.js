/**
 * RASA TECHNOLOGIES - INTERACTIVE AI PROJECT SCOPE & COST ESTIMATOR
 * Real-time dynamic calculation for enterprise AI solution scoping.
 */

class ProjectEstimator {
  constructor(containerSelector = '#project-estimator-widget') {
    this.container = document.querySelector(containerSelector);
    if (!this.container) return;

    this.state = {
      solutionType: 'gen-ai',
      deployment: 'cloud',
      scale: 'pilot'
    };

    this.pricingMatrix = {
      'gen-ai': { baseWeeks: 6, label: 'Enterprise GenAI / Custom LLM' },
      'vision': { baseWeeks: 8, label: 'Computer Vision & Edge QA' },
      'agent': { baseWeeks: 7, label: 'Autonomous Multi-Agent Mesh' },
      'mobile-web': { baseWeeks: 5, label: 'Intelligent Web/Mobile App' }
    };

    this.deploymentMatrix = {
      'cloud': { factor: 1.0, label: 'Secure Cloud VPC (AWS/GCP/Azure)' },
      'on-prem': { factor: 1.35, label: 'Air-Gapped Private On-Premises' },
      'edge': { factor: 1.25, label: 'Embedded Edge Hardware / Jetson' }
    };

    this.scaleMatrix = {
      'mvp': { weeksMult: 0.7, label: 'Rapid Proof-of-Concept (MVP)' },
      'pilot': { weeksMult: 1.0, label: 'Production Pilot (Hardened)' },
      'enterprise': { weeksMult: 1.6, label: 'Global Enterprise Scale' }
    };

    this.init();
  }

  init() {
    this.render();
    this.bindEvents();
    this.updateCalculation();
  }

  render() {
    this.container.innerHTML = `
      <div class="estimator-card">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;">
          <div>
            <span class="section-tag" style="margin-bottom: 0.5rem;">AI Feasibility Calculator</span>
            <h3 style="font-size: 1.6rem;">Estimate Your AI Architecture & Timeline</h3>
          </div>
          <span style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent-cyan); background: rgba(0,242,254,0.1); padding: 4px 10px; border-radius: var(--radius-full);">
            REAL-TIME PARAMETERS
          </span>
        </div>

        <!-- Step 1: Solution Domain -->
        <div style="margin-bottom: 2rem;">
          <label class="estimator-step-title">1. Select AI & IT Solution Focus</label>
          <div class="estimator-options-grid" data-group="solutionType">
            <div class="estimator-option-btn selected" data-value="gen-ai">
              <span class="estimator-option-label">🧠 Generative AI & LLMs</span>
              <span class="estimator-option-desc">Private RAG, Copilots, Vector DBs</span>
            </div>
            <div class="estimator-option-btn" data-value="vision">
              <span class="estimator-option-label">👁️ Computer Vision</span>
              <span class="estimator-option-desc">120 FPS Defect QA, ViT, Jetson</span>
            </div>
            <div class="estimator-option-btn" data-value="agent">
              <span class="estimator-option-label">🤖 Autonomous Agents</span>
              <span class="estimator-option-desc">Multi-agent self-governing meshes</span>
            </div>
            <div class="estimator-option-btn" data-value="mobile-web">
              <span class="estimator-option-label">⚡ Intelligent Web & Mobile</span>
              <span class="estimator-option-desc">Reactive, edge-accelerated apps</span>
            </div>
          </div>
        </div>

        <!-- Step 2: Deployment Target -->
        <div style="margin-bottom: 2rem;">
          <label class="estimator-step-title">2. Target Deployment Architecture</label>
          <div class="estimator-options-grid" data-group="deployment">
            <div class="estimator-option-btn selected" data-value="cloud">
              <span class="estimator-option-label">☁️ Cloud VPC</span>
              <span class="estimator-option-desc">AWS, Google Cloud, or Azure</span>
            </div>
            <div class="estimator-option-btn" data-value="on-prem">
              <span class="estimator-option-label">🛡️ Private On-Premises</span>
              <span class="estimator-option-desc">Zero-data-leakage air-gapped</span>
            </div>
            <div class="estimator-option-btn" data-value="edge">
              <span class="estimator-option-label">📡 Edge & Embedded IoT</span>
              <span class="estimator-option-desc">NVIDIA Jetson, Micro-sensors</span>
            </div>
          </div>
        </div>

        <!-- Step 3: Deployment Scale -->
        <div style="margin-bottom: 2rem;">
          <label class="estimator-step-title">3. Project Scale & Maturity</label>
          <div class="estimator-options-grid" data-group="scale">
            <div class="estimator-option-btn" data-value="mvp">
              <span class="estimator-option-label">🚀 Rapid Prototype (MVP)</span>
              <span class="estimator-option-desc">Fast validation & demo readiness</span>
            </div>
            <div class="estimator-option-btn selected" data-value="pilot">
              <span class="estimator-option-label">⚙️ Production Pilot</span>
              <span class="estimator-option-desc">Hardened, SOC2 & SLA compliant</span>
            </div>
            <div class="estimator-option-btn" data-value="enterprise">
              <span class="estimator-option-label">🌐 Global Enterprise</span>
              <span class="estimator-option-desc">Multi-region high availability</span>
            </div>
          </div>
        </div>

        <!-- Summary & CTA Output -->
        <div class="estimator-summary-box">
          <div>
            <div style="font-size: 0.85rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.25rem;">
              Estimated Delivery Velocity
            </div>
            <div id="estimator-output-timeline" style="font-size: 1.8rem; font-weight: 800; color: var(--accent-cyan); font-family: var(--font-heading);">
              6 - 8 Weeks
            </div>
            <div id="estimator-output-summary" style="font-size: 0.9rem; color: var(--text-secondary); margin-top: 0.25rem;">
              Enterprise GenAI / Custom LLM on Secure Cloud VPC
            </div>
          </div>
          <div>
            <button id="estimator-apply-btn" class="btn btn-primary">
              Auto-Fill Inquiry Form
              <span class="btn-icon-right">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  bindEvents() {
    this.container.addEventListener('click', (e) => {
      const btn = e.target.closest('.estimator-option-btn');
      if (btn) {
        const group = btn.closest('[data-group]');
        const groupName = group.getAttribute('data-group');
        const value = btn.getAttribute('data-value');

        group.querySelectorAll('.estimator-option-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');

        this.state[groupName] = value;
        this.updateCalculation();
      }
    });

    const applyBtn = this.container.querySelector('#estimator-apply-btn');
    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        this.fillInquiryForm();
      });
    }
  }

  updateCalculation() {
    const sol = this.pricingMatrix[this.state.solutionType];
    const dep = this.deploymentMatrix[this.state.deployment];
    const scale = this.scaleMatrix[this.state.scale];

    const estWeeks = Math.round(sol.baseWeeks * dep.factor * scale.weeksMult);
    const minWeeks = Math.max(3, estWeeks - 1);
    const maxWeeks = estWeeks + 2;

    const timelineEl = this.container.querySelector('#estimator-output-timeline');
    const summaryEl = this.container.querySelector('#estimator-output-summary');

    if (timelineEl) timelineEl.textContent = `${minWeeks} - ${maxWeeks} Weeks`;
    if (summaryEl) summaryEl.textContent = `${sol.label} • ${dep.label} • ${scale.label}`;
  }

  fillInquiryForm() {
    const formMsg = document.querySelector('#contact-message');
    const formSubject = document.querySelector('#contact-subject');

    const sol = this.pricingMatrix[this.state.solutionType];
    const dep = this.deploymentMatrix[this.state.deployment];
    const scale = this.scaleMatrix[this.state.scale];

    if (formSubject) {
      formSubject.value = `[AI Scoping] ${sol.label} (${scale.label})`;
    }

    if (formMsg) {
      formMsg.value = `Hello Rasa Technologies team,\n\nWe are interested in collaborating on:\n- Solution Focus: ${sol.label}\n- Deployment Target: ${dep.label}\n- Estimated Scope: ${scale.label}\n\nPlease share availability for an architecture review and technical consultation.\n`;
      formMsg.focus();
    }

    if (window.showToast) {
      window.showToast('Calculator parameters injected into inquiry form below!');
    }

    const contactForm = document.querySelector('#inquiry-form');
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.projectEstimator = new ProjectEstimator();
});

