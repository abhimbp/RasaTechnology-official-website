/* Complete Client Services Catalog (Basic + AI + Cloud) & AWS-Style Hub Renderer */
const RASA_SERVICES = [
  {
    id: "website-builder",
    title: "Website Builder & Custom Web Development",
    image: "assets/services/service-website.jpg",
    group: "Web & Design",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M9 20V9"/></svg>',
    desc: "Fast, conversion-focused business websites, landing pages, CMS builds, and online stores tailored to your brand.",
    highlights: ["Responsive UI & SEO", "Custom Landing Pages", "Speed & Analytics Setup"]
  },
  {
    id: "ai-website-agent",
    title: "AI Agent Integration for Websites",
    image: "assets/services/service-agents.jpg",
    group: "AI & Automation",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><circle cx="9" cy="10" r="1"/><circle cx="15" cy="10" r="1"/></svg>',
    desc: "Embed an intelligent 24/7 AI assistant directly on your website to answer visitor questions, book demos, and capture qualified leads.",
    highlights: ["24/7 Visitor Chat", "Lead Capture & Booking", "Trained On Your Content"]
  },
  {
    id: "graphic-designing",
    title: "Graphic Designing & Brand Identity",
    image: "assets/services/service-graphic.jpg",
    group: "Web & Design",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/></svg>',
    desc: "Logos, full brand identity kits, social media creatives, pitch decks, product packaging, and clean marketing visuals.",
    highlights: ["Logos & Brand Guidelines", "Social & Ad Creatives", "Pitch Decks & UI Assets"]
  },
  {
    id: "event-management",
    title: "Event Management & Ticketing Portals",
    image: "assets/services/service-events.jpg",
    group: "Digital Platforms",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M9 16l2 2 4-4"/></svg>',
    desc: "End-to-end event websites, online ticket checkout, QR pass generation, attendee check-in apps, and live schedules.",
    highlights: ["Registration & Ticketing", "QR Pass Check-In", "Live Speaker Schedules"]
  },
  {
    id: "generative-ai",
    title: "Private Enterprise AI & RAG Systems",
    image: "assets/services/service-gen-ai.jpg",
    group: "AI & Automation",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 6v6l4 2"/><circle cx="18" cy="6" r="3"/></svg>',
    desc: "Private company copilots and document search assistants grounded strictly in your internal knowledge with source citations.",
    highlights: ["Private LLMs", "Document Search", "Zero Data Leakage"]
  },
  {
    id: "workflow-automation",
    title: "Business Workflow Automation",
    image: "assets/services/service-analytics.jpg",
    group: "AI & Automation",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    desc: "Eliminate manual copy-paste work by connecting your forms, CRM, invoicing, Slack, and email into automated pipelines.",
    highlights: ["CRM & Email Sync", "Automated Invoicing", "Human Approval Rules"]
  },
  {
    id: "computer-vision",
    title: "Computer Vision & Visual Analytics",
    image: "assets/services/service-vision.jpg",
    group: "AI & Automation",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    desc: "Automated visual quality checks, smart camera object detection, and real-time video inspection at the edge.",
    highlights: ["Defect Inspection", "Camera Streams", "Edge Processing"]
  },
  {
    id: "cloud-platforms",
    title: "Cloud Hosting, DevOps & Scaling",
    image: "assets/services/service-cloud.jpg",
    group: "Cloud & Apps",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
    desc: "Reliable cloud infrastructure on AWS, GCP, or Vercel with automated backups, CI/CD pipelines, and uptime monitoring.",
    highlights: ["Zero-Downtime Deploys", "Cloud Optimization", "24/7 Monitoring"]
  },
  {
    id: "mobile-experiences",
    title: "Mobile App Development (iOS & Android)",
    image: "assets/services/service-apps.jpg",
    group: "Cloud & Apps",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01"/></svg>',
    desc: "Clean, fast cross-platform iOS and Android apps built for booking, e-commerce, customer portals, and field teams.",
    highlights: ["iOS & Android", "Push & Offline Sync", "App Store Launch"]
  },
  {
    id: "cybersecurity",
    title: "Security Audits & Zero-Trust Hardening",
    image: "assets/services/service-cyber.jpg",
    group: "Cloud & Apps",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    desc: "Practical access control, SSL/API hardening, vulnerability audits, and data-privacy compliance for growing teams.",
    highlights: ["Access Control", "API Hardening", "Compliance Ready"]
  }
];

const AWS_HUB_TABS = [
  { key: "featured", label: "All Popular Services", spotlightId: "website-builder", gridIds: ["ai-website-agent", "graphic-designing", "event-management", "generative-ai", "workflow-automation", "mobile-experiences"] },
  { key: "web-design", label: "Websites, Design & Events", spotlightId: "website-builder", gridIds: ["graphic-designing", "event-management", "ai-website-agent"] },
  { key: "ai", label: "AI Agents & Automation", spotlightId: "ai-website-agent", gridIds: ["generative-ai", "workflow-automation", "computer-vision"] },
  { key: "cloud", label: "Mobile, Cloud & Security", spotlightId: "cloud-platforms", gridIds: ["mobile-experiences", "cybersecurity", "event-management"] }
];

function awsTileHtml(service) {
  return (
    '<article class="aws-service-tile reveal is-visible" id="' + service.id + '">' +
    '<div class="aws-tile-head">' +
    '<div class="aws-tile-icon" aria-hidden="true">' + service.icon + "</div>" +
    '<span class="aws-tile-category">' + service.group + "</span>" +
    "</div>" +
    "<h3>" + service.title + "</h3>" +
    "<p>" + service.desc + "</p>" +
    '<a class="aws-tile-link" href="service-detail.html?id=' + encodeURIComponent(service.id) + '">Explore service <span aria-hidden="true">→</span></a>' +
    "</article>"
  );
}

function renderAwsCapabilityHub(containerSelector) {
  const root = document.querySelector(containerSelector);
  if (!root) return;

  function renderTab(tabKey) {
    const tab = AWS_HUB_TABS.find(function (t) { return t.key === tabKey; }) || AWS_HUB_TABS[0];
    const spotlight = RASA_SERVICES.find(function (s) { return s.id === tab.spotlightId; }) || RASA_SERVICES[0];
    const gridServices = tab.gridIds
      .map(function (id) { return RASA_SERVICES.find(function (s) { return s.id === id; }); })
      .filter(Boolean);

    root.innerHTML =
      '<div class="aws-tabs-bar" role="tablist" aria-label="Filter client services">' +
      AWS_HUB_TABS.map(function (t) {
        const active = t.key === tab.key;
        return '<button class="aws-tab-btn' + (active ? " is-active" : "") + '" type="button" role="tab" aria-selected="' + active + '" data-aws-tab="' + t.key + '">' + t.label + "</button>";
      }).join("") +
      "</div>" +
      '<div class="aws-spotlight">' +
      "<div>" +
      '<span class="aws-spotlight-kicker">FEATURED SERVICE · ' + spotlight.group + "</span>" +
      "<h3>" + spotlight.title + "</h3>" +
      "<p>" + spotlight.desc + "</p>" +
      '<div class="aws-spotlight-points">' +
      spotlight.highlights.map(function (h) { return "<span>" + h + "</span>"; }).join("") +
      "</div>" +
      '<div class="button-row">' +
      '<a class="button button-primary" href="service-detail.html?id=' + encodeURIComponent(spotlight.id) + '">Explore ' + spotlight.group + ' <span aria-hidden="true">→</span></a>' +
      '<a class="button button-quiet" href="index.html#pricing-section">Estimate Price</a>' +
      "</div>" +
      "</div>" +
      '<div class="aws-spotlight-media">' +
      '<img src="' + spotlight.image + '" alt="' + spotlight.title + '" loading="lazy">' +
      "</div>" +
      "</div>" +
      '<div class="aws-service-grid">' +
      gridServices.map(awsTileHtml).join("") +
      "</div>";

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
  target.innerHTML = RASA_SERVICES.slice(0, limit || 6).map(awsTileHtml).join("");
}

function renderDetailedServices(selector) {
  const target = document.querySelector(selector);
  if (!target) return;
  target.innerHTML = RASA_SERVICES.map(function (service, index) {
    return (
      '<article class="aws-catalog-row reveal" id="' + service.id + '">' +
      '<div class="aws-catalog-thumb">' +
      '<img src="' + service.image + '" alt="' + service.title + '" loading="lazy">' +
      "</div>" +
      '<div class="aws-catalog-copy">' +
      '<span class="service-number">' + String(index + 1).padStart(2, "0") + " · " + service.group + "</span>" +
      "<h3>" + service.title + "</h3>" +
      "<p>" + service.desc + "</p>" +
      '<a class="aws-tile-link" href="service-detail.html?id=' + encodeURIComponent(service.id) + '">View details &amp; deliverables <span aria-hidden="true">→</span></a>' +
      "</div></article>"
    );
  }).join("");
}
