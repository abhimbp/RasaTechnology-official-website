/* Complete Client Services Catalog Rendered in Rasa.com Stacked-Stone Editorial Style */
const RASA_SERVICES = [
  {
    id: "website-builder",
    title: "Website Builder & Custom Web Development",
    image: "assets/services/service-website.jpg",
    group: "Web & Design",
    status: "Launch Ready",
    desc: "Fast, conversion-focused business websites, landing pages, CMS builds, and online stores tailored to your brand.",
    highlights: ["Responsive UI & SEO", "Custom Landing Pages", "Speed & Analytics"]
  },
  {
    id: "ai-website-agent",
    title: "AI Agent Integration for Websites",
    image: "assets/services/service-agents.jpg",
    group: "AI & Automation",
    status: "24/7 Active",
    desc: "Embed an intelligent 24/7 AI assistant directly on your website to answer visitor questions, book demos, and capture leads.",
    highlights: ["Visitor Chat Agent", "Lead & Booking Sync", "Trained on Your Site"]
  },
  {
    id: "graphic-designing",
    title: "Graphic Designing & Brand Identity",
    image: "assets/services/service-graphic.jpg",
    group: "Web & Design",
    status: "Custom Craft",
    desc: "Logos, full brand identity kits, social media creatives, pitch decks, product packaging, and clean marketing visuals.",
    highlights: ["Logo & Brand Kit", "Social & Ad Packs", "Pitch Decks"]
  },
  {
    id: "event-management",
    title: "Event Management & Ticketing Portals",
    image: "assets/services/service-events.jpg",
    group: "Digital Platforms",
    status: "Scale Ready",
    desc: "End-to-end event websites, online ticket checkout, QR pass generation, attendee check-in apps, and live schedules.",
    highlights: ["Ticket Checkout", "QR Pass Check-In", "Live Schedules"]
  },
  {
    id: "generative-ai",
    title: "Private Enterprise AI & RAG Systems",
    image: "assets/services/service-gen-ai.jpg",
    group: "AI & Automation",
    status: "Zero Egress",
    desc: "Private company copilots and document search assistants grounded strictly in your internal knowledge with source citations.",
    highlights: ["Private LLMs", "Document Search", "Source Citations"]
  },
  {
    id: "workflow-automation",
    title: "Business Workflow Automation",
    image: "assets/services/service-analytics.jpg",
    group: "AI & Automation",
    status: "Automated",
    desc: "Eliminate manual copy-paste work by connecting your forms, CRM, invoicing, Slack, and email into automated pipelines.",
    highlights: ["CRM & Email Sync", "Auto Invoicing", "Approval Gates"]
  },
  {
    id: "computer-vision",
    title: "Computer Vision & Visual Analytics",
    image: "assets/services/service-vision.jpg",
    group: "AI & Automation",
    status: "Real-Time",
    desc: "Automated visual quality checks, smart camera object detection, and real-time video inspection at the edge.",
    highlights: ["Defect Inspection", "Camera Streams", "Edge Inference"]
  },
  {
    id: "cloud-platforms",
    title: "Cloud Hosting, DevOps & Scaling",
    image: "assets/services/service-cloud.jpg",
    group: "Cloud & Apps",
    status: "99.9% Target",
    desc: "Reliable cloud infrastructure on AWS, GCP, or Vercel with automated backups, CI/CD pipelines, and uptime monitoring.",
    highlights: ["Zero-Downtime", "Cloud Tuning", "24/7 Alerts"]
  },
  {
    id: "mobile-experiences",
    title: "Mobile App Development (iOS & Android)",
    image: "assets/services/service-apps.jpg",
    group: "Cloud & Apps",
    status: "iOS & Android",
    desc: "Clean, fast cross-platform iOS and Android apps built for booking, e-commerce, customer portals, and field teams.",
    highlights: ["iOS & Android", "Offline Sync", "Store Launch"]
  },
  {
    id: "cybersecurity",
    title: "Security Audits & Zero-Trust Hardening",
    image: "assets/services/service-cyber.jpg",
    group: "Cloud & Apps",
    status: "Hardened",
    desc: "Practical access control, SSL/API hardening, vulnerability audits, and data-privacy compliance for growing teams.",
    highlights: ["Access Control", "API Hardening", "Compliance"]
  }
];

const AWS_HUB_TABS = [
  { key: "featured", label: "All Popular Services", ids: ["website-builder", "ai-website-agent", "graphic-designing", "event-management", "generative-ai", "workflow-automation"] },
  { key: "web-design", label: "Websites, Design & Events", ids: ["website-builder", "graphic-designing", "event-management"] },
  { key: "ai", label: "AI Agents & Automation", ids: ["ai-website-agent", "generative-ai", "workflow-automation", "computer-vision"] },
  { key: "cloud", label: "Mobile, Cloud & Security", ids: ["mobile-experiences", "cloud-platforms", "cybersecurity"] }
];

function rasaServiceCardHtml(service, index) {
  const delay = (index % 6) * 80;
  return (
    '<article class="rasa-service-card" style="--reveal-delay:' + delay + 'ms" id="' + service.id + '">' +
    '<div class="rasa-card-media-wrap">' +
    '<div class="rasa-card-media">' +
    '<img src="' + service.image + '" alt="' + service.title + '" loading="lazy">' +
    '<span class="rasa-glass-badge">✓ ' + (service.status || "Built") + "</span>" +
    "</div>" +
    "</div>" +
    '<div class="rasa-card-body">' +
    '<span class="rasa-card-group">' + service.group + "</span>" +
    "<h3>" + service.title + "</h3>" +
    "<p>" + service.desc + "</p>" +
    '<div class="rasa-card-chips">' +
    service.highlights.map(function (h) { return "<span>" + h + "</span>"; }).join("") +
    "</div>" +
    '<div class="rasa-card-footer">' +
    '<a class="rasa-card-link" href="service-detail.html?id=' + encodeURIComponent(service.id) + '">Explore service <span class="rasa-arrow" aria-hidden="true">→</span></a>' +
    "</div>" +
    "</div></article>"
  );
}

function attachCardInteractions(scope) {
  if (!scope) return;
  const cards = Array.from(scope.querySelectorAll(".rasa-service-card"));
  if (!cards.length) return;

  // Spotlight cursor glow tracking
  cards.forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", (e.clientX - rect.left) + "px");
      card.style.setProperty("--mouse-y", (e.clientY - rect.top) + "px");
    }, { passive: true });
  });

  // Staggered IntersectionObserver entrance (80ms delay)
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    cards.forEach(function (c) { obs.observe(c); });
  } else {
    cards.forEach(function (c) { c.classList.add("is-visible"); });
  }
}

function hubSlideHtml(service, idx, total) {
  return (
    '<article class="hub-slide' + (idx === 0 ? " is-active" : "") + '" data-hub-slide="' + idx + '">' +
    '<img src="' + service.image + '" alt="' + service.title + '" loading="' + (idx < 2 ? "eager" : "lazy") + '">' +
    '<div class="hub-slide-scrim"></div>' +
    '<span class="hub-slide-cat">' + service.group + "</span>" +
    '<span class="rasa-glass-badge" style="top:22px;right:24px;">✓ ' + (service.status || "Built") + "</span>" +
    '<div class="hub-slide-content">' +
    "<h3>" + service.title + "</h3>" +
    "<p>" + service.desc + "</p>" +
    '<div class="hub-slide-chips">' +
    service.highlights.map(function (h) { return "<span>" + h + "</span>"; }).join("") +
    "</div>" +
    '<a class="hub-slide-link" href="service-detail.html?id=' + encodeURIComponent(service.id) + '">Explore service <span class="rasa-arrow" aria-hidden="true">→</span></a>' +
    "</div></article>"
  );
}

function renderAwsCapabilityHub(containerSelector) {
  const root = document.querySelector(containerSelector);
  if (!root) return;

  let autoTimer = null;
  let onResizeRef = null;
  window.addEventListener("resize", function () {
    if (onResizeRef) onResizeRef();
  }, { passive: true });

  function renderTab(tabKey) {
    if (autoTimer) clearInterval(autoTimer);
    const tab = AWS_HUB_TABS.find(function (t) { return t.key === tabKey; }) || AWS_HUB_TABS[0];
    const items = tab.ids
      .map(function (id) { return RASA_SERVICES.find(function (s) { return s.id === id; }); })
      .filter(Boolean);

    // Duplicate lead slide when 3+ items so horizontal loop glides cleanly
    const rendered = items.length > 1 ? items.concat(items.slice(0, 2)) : items;

    root.innerHTML =
      '<div class="container">' +
      '<div class="aws-tabs-bar" role="tablist" aria-label="Filter client services">' +
      AWS_HUB_TABS.map(function (t) {
        const active = t.key === tab.key;
        return '<button class="aws-tab-btn' + (active ? " is-active" : "") + '" type="button" role="tab" aria-selected="' + active + '" data-aws-tab="' + t.key + '">' + t.label + "</button>";
      }).join("") +
      "</div>" +
      "</div>" +
      '<div class="hub-carousel-viewport">' +
      '<button class="hub-nav-btn hub-nav-prev" type="button" aria-label="Previous service">‹</button>' +
      '<div class="hub-carousel-track">' +
      rendered.map(function (item, idx) { return hubSlideHtml(item, idx, items.length); }).join("") +
      "</div>" +
      '<button class="hub-nav-btn hub-nav-next" type="button" aria-label="Next service">›</button>' +
      "</div>";

    const viewport = root.querySelector(".hub-carousel-viewport");
    const track = root.querySelector(".hub-carousel-track");
    const slides = Array.from(root.querySelectorAll(".hub-slide"));
    const prevBtn = root.querySelector(".hub-nav-prev");
    const nextBtn = root.querySelector(".hub-nav-next");
    const realCount = items.length;
    let activeIdx = 0;
    let paused = false;

    function updatePosition(instant) {
      if (!track || !slides.length) return;
      if (instant) track.style.transition = "none";
      else track.style.transition = "";

      slides.forEach(function (s, i) {
        s.classList.toggle("is-active", i === activeIdx || (activeIdx === realCount && i === realCount));
      });

      const slideEl = slides[activeIdx];
      if (!slideEl) return;
      const slideWidth = slideEl.getBoundingClientRect().width;
      const gap = 24;
      const offset = activeIdx * (slideWidth + gap);
      track.style.transform = "translate3d(-" + offset + "px, 0, 0)";

      if (instant) {
        void track.offsetWidth;
        track.style.transition = "";
      }

      if (activeIdx >= realCount && !instant && realCount > 1) {
        setTimeout(function () {
          activeIdx = 0;
          updatePosition(true);
        }, 780);
      }
    }

    function stepTo(nextIdx) {
      if (realCount <= 1) return;
      if (nextIdx < 0) {
        activeIdx = realCount - 1;
        updatePosition(false);
        return;
      }
      if (nextIdx > realCount) {
        activeIdx = 0;
        updatePosition(true);
        requestAnimationFrame(function () {
          activeIdx = 1;
          updatePosition(false);
        });
        return;
      }
      activeIdx = nextIdx;
      updatePosition(false);
    }

    function startTimer() {
      if (autoTimer) clearInterval(autoTimer);
      if (realCount <= 1) return;
      autoTimer = setInterval(function () {
        if (!paused && !document.hidden) stepTo(activeIdx + 1);
      }, 4800);
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { stepTo(activeIdx - 1); startTimer(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { stepTo(activeIdx + 1); startTimer(); });

    if (viewport) {
      viewport.addEventListener("mouseenter", function () { paused = true; });
      viewport.addEventListener("mouseleave", function () { paused = false; });
    }

    slides.forEach(function (slide, idx) {
      slide.addEventListener("click", function (e) {
        if (idx !== activeIdx) {
          e.preventDefault();
          activeIdx = idx >= realCount ? idx - realCount : idx;
          updatePosition(false);
          startTimer();
        }
      });
    });

    onResizeRef = function () { updatePosition(true); };
    requestAnimationFrame(function () {
      updatePosition(true);
      startTimer();
    });

    root.querySelectorAll("[data-aws-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        renderTab(btn.getAttribute("data-aws-tab"));
      });
    });
  }

  renderTab("featured");
}

function renderServices(selector, limit) {
  const target = document.querySelector(selector);
  if (!target) return;
  target.innerHTML = RASA_SERVICES.slice(0, limit || 6).map(function (item, idx) {
    return rasaServiceCardHtml(item, idx);
  }).join("");
  attachCardInteractions(target);
}

function renderDetailedServices(selector) {
  const target = document.querySelector(selector);
  if (!target) return;
  target.innerHTML = RASA_SERVICES.map(function (service, index) {
    return (
      '<article class="rasa-catalog-row reveal" id="' + service.id + '">' +
      '<div class="rasa-catalog-thumb">' +
      '<img src="' + service.image + '" alt="' + service.title + '" loading="lazy">' +
      '<span class="rasa-glass-badge">✓ ' + (service.status || "Ready") + "</span>" +
      "</div>" +
      '<div class="rasa-catalog-body">' +
      '<span class="rasa-card-group">' + String(index + 1).padStart(2, "0") + " · " + service.group + "</span>" +
      "<h3>" + service.title + "</h3>" +
      "<p>" + service.desc + "</p>" +
      '<div class="rasa-card-chips">' +
      service.highlights.map(function (h) { return "<span>" + h + "</span>"; }).join("") +
      "</div>" +
      '<div class="rasa-card-footer">' +
      '<a class="rasa-card-link" href="service-detail.html?id=' + encodeURIComponent(service.id) + '">View details &amp; deliverables <span class="rasa-arrow" aria-hidden="true">→</span></a>' +
      "</div>" +
      "</div></article>"
    );
  }).join("");
}
