/* Solution Blueprints Rendered in Rasa.com Stacked-Stone Editorial Style */
const RASA_PROJECTS = [
  {
    id: "brand-web-studio",
    title: "Modern Business Website + Conversion Funnel",
    category: "software",
    label: "Web Builder",
    image: "assets/services/service-website.jpg",
    desc: "Responsive marketing site with high-speed pages, lead capture forms, CMS editing, and built-in SEO."
  },
  {
    id: "website-ai-concierge",
    title: "24/7 AI Concierge Embedded in Website",
    category: "ai",
    label: "AI Web Agent",
    image: "assets/services/service-agents.jpg",
    desc: "Custom-trained chat agent living inside your site to answer FAQs, qualify buyers, and book calendar calls."
  },
  {
    id: "event-hub-portal",
    title: "LiveSummit — Event & Ticketing Platform",
    category: "software",
    label: "Event Management",
    image: "assets/services/service-events.jpg",
    desc: "Full event registration website, tier ticketing, instant QR badges, and attendee check-in dashboard."
  },
  {
    id: "brand-identity-system",
    title: "StudioBrand — Graphic & Visual Identity Kit",
    category: "design",
    label: "Graphic Design",
    image: "assets/services/service-graphic.jpg",
    desc: "Complete logo system, typography guidelines, social media templates, and clean presentation visuals."
  },
  {
    id: "knowledge-search",
    title: "NeuroVault — Private Knowledge AI",
    category: "ai",
    label: "Generative AI",
    image: "assets/services/service-gen-ai.jpg",
    desc: "Search internal company PDFs, SOPs, and contracts with accurate, source-cited answers."
  },
  {
    id: "steady-foundation",
    title: "CloudScale — Hosting & Zero-Trust Ops",
    category: "systems",
    label: "Cloud & Security",
    image: "assets/services/service-cloud.jpg",
    desc: "Automated cloud deployment, SSL security, uptime monitoring, and clean backups built for growth."
  }
];

function projectCard(project, index) {
  const delay = ((index || 0) % 6) * 80;
  return (
    '<article class="rasa-service-card" style="--reveal-delay:' + delay + 'ms" data-project-category="' + project.category + '">' +
    '<a class="project-card-hit" href="project-detail.html?id=' + encodeURIComponent(project.id) + '" aria-label="View ' + project.title + '">' +
    '<div class="rasa-card-media-wrap">' +
    '<div class="rasa-card-media">' +
    '<img src="' + project.image + '" alt="' + project.title + '" loading="lazy">' +
    '<span class="rasa-glass-badge">✓ Blueprint</span>' +
    "</div>" +
    "</div>" +
    '<div class="rasa-card-body">' +
    '<span class="rasa-card-group">' + project.label + "</span>" +
    "<h3>" + project.title + "</h3>" +
    "<p>" + project.desc + "</p>" +
    '<div class="rasa-card-footer">' +
    '<span class="rasa-card-link">Inspect solution <span class="rasa-arrow" aria-hidden="true">→</span></span>' +
    "</div>" +
    "</div></a></article>"
  );
}

function renderProjects(selector, filter) {
  const target = document.querySelector(selector);
  if (!target) return;
  const filtered = RASA_PROJECTS.filter(function (project) {
    return !filter || filter === "all" || project.category === filter;
  });
  target.innerHTML = filtered.map(function (project, idx) {
    return projectCard(project, idx);
  }).join("");
  if (typeof attachCardInteractions === "function") {
    attachCardInteractions(target);
  } else {
    target.querySelectorAll(".rasa-service-card").forEach(function (c) {
      c.classList.add("is-visible");
      c.addEventListener("mousemove", function (e) {
        const rect = c.getBoundingClientRect();
        c.style.setProperty("--mouse-x", (e.clientX - rect.left) + "px");
        c.style.setProperty("--mouse-y", (e.clientY - rect.top) + "px");
      }, { passive: true });
    });
  }
}
