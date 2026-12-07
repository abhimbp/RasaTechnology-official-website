document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".site-nav");
  const menuToggle = document.querySelector(".menu-toggle");
  const motionOff = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const services = typeof RASA_SERVICES !== "undefined" ? RASA_SERVICES : [
    { id: "website-builder", title: "Website Builder & Custom Web Development" },
    { id: "ai-website-agent", title: "AI Agent Integration for Websites" },
    { id: "graphic-designing", title: "Graphic Designing & Brand Identity" },
    { id: "event-management", title: "Event Management & Ticketing Portals" },
    { id: "generative-ai", title: "Private Enterprise AI & RAG Systems" },
    { id: "workflow-automation", title: "Business Workflow Automation" }
  ];

  const projects = typeof RASA_PROJECTS !== "undefined" ? RASA_PROJECTS : [
    { id: "brand-web-studio", title: "Modern Business Website + Conversion Funnel" },
    { id: "website-ai-concierge", title: "24/7 AI Concierge Embedded in Website" },
    { id: "event-hub-portal", title: "LiveSummit — Event & Ticketing Platform" },
    { id: "brand-identity-system", title: "StudioBrand — Graphic & Visual Identity Kit" },
    { id: "knowledge-search", title: "NeuroVault — Private Knowledge AI" },
    { id: "steady-foundation", title: "CloudScale — Hosting & Zero-Trust Ops" }
  ];

  function makeLink(label, href, current) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    if (current) link.setAttribute("aria-current", "page");
    return link;
  }

  function makeDropdown(anchor, title, kicker, headline, overview, items) {
    if (!anchor || !nav) return;
    const details = document.createElement("details");
    details.className = "nav-dropdown";
    const summary = document.createElement("summary");
    summary.innerHTML = title + ' <span class="nav-chevron" aria-hidden="true">⌄</span>';
    if (anchor.hasAttribute("aria-current")) summary.classList.add("is-current");

    const panel = document.createElement("div");
    panel.className = "mega-menu";
    const intro = document.createElement("div");
    intro.className = "mega-intro";
    const label = document.createElement("span");
    label.className = "mega-kicker";
    label.textContent = kicker;
    const strong = document.createElement("strong");
    strong.textContent = headline;
    const overviewLink = makeLink(overview, anchor.href, anchor.hasAttribute("aria-current"));
    intro.append(label, strong, overviewLink);

    const links = document.createElement("div");
    links.className = "mega-links";
    items.forEach(function (item) {
      links.appendChild(makeLink(item.label, item.href));
    });
    panel.append(intro, links);
    details.append(summary, panel);
    anchor.replaceWith(details);

    details.addEventListener("mouseenter", function () {
      if (window.matchMedia("(min-width: 768px)").matches) details.open = true;
    });
    details.addEventListener("mouseleave", function () {
      if (!details.contains(document.activeElement)) details.open = false;
    });
    details.addEventListener("focusin", function () { details.open = true; });
    details.addEventListener("focusout", function (event) {
      if (!details.contains(event.relatedTarget)) details.open = false;
    });
    details.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        details.open = false;
        summary.focus();
      }
    });
  }

  makeDropdown(
    nav && nav.querySelector('a[href="services.html"]'),
    "Services", "OUR CAPABILITIES", "Websites, AI agents, design, events & cloud", "View all 10 services",
    services.map(function (item) {
      return { label: item.title, href: "service-detail.html?id=" + encodeURIComponent(item.id) };
    })
  );

  makeDropdown(
    nav && nav.querySelector('a[href="projects.html"]'),
    "Work", "SOLUTION SHOWCASE", "Ready-to-customize digital products", "Explore all solutions",
    projects.slice(0, 6).map(function (item) {
      return { label: item.title, href: "project-detail.html?id=" + encodeURIComponent(item.id) };
    })
  );

  if (nav) {
    const searchButton = document.createElement("button");
    searchButton.className = "search-toggle";
    searchButton.type = "button";
    searchButton.setAttribute("aria-label", "Open site search");
    searchButton.setAttribute("aria-expanded", "false");
    searchButton.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4.2 4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

    const ctaAnchor = nav.querySelector(".nav-cta");
    nav.insertBefore(searchButton, ctaAnchor || null);

    const form = document.createElement("div");
    form.className = "search-panel";
    form.hidden = true;
    form.innerHTML = '<form role="search"><label class="sr-only" for="site-search-input">Search Rasa Technologies</label><input id="site-search-input" type="search" placeholder="Search Website Builder, AI Agent, Event Management, Graphic Design..."><button type="submit">Search</button></form><div class="search-results" aria-live="polite"></div>';
    header.appendChild(form);

    const input = form.querySelector("input");
    const results = form.querySelector(".search-results");
    const searchable = [
      { label: "Home", href: "index.html" },
      { label: "Services", href: "services.html" },
      { label: "Pricing & Scope Estimator", href: "index.html#pricing-section" },
      { label: "Work Showcase", href: "projects.html" },
      { label: "About", href: "about.html" },
      { label: "Contact", href: "contact.html" }
    ]
      .concat(services.map(function (item) { return { label: item.title, href: "service-detail.html?id=" + encodeURIComponent(item.id) }; }))
      .concat(projects.map(function (item) { return { label: item.title, href: "project-detail.html?id=" + encodeURIComponent(item.id) }; }));

    function showSearchResults() {
      const query = input.value.trim().toLowerCase();
      results.replaceChildren();
      if (query.length < 2) return;
      searchable.filter(function (item) { return item.label.toLowerCase().includes(query); }).slice(0, 8).forEach(function (item) {
        results.appendChild(makeLink(item.label, item.href));
      });
      if (!results.children.length) {
        const empty = document.createElement("span");
        empty.textContent = "No matching services found.";
        results.appendChild(empty);
      }
    }

    searchButton.addEventListener("click", function () {
      const open = form.hidden;
      form.hidden = !open;
      searchButton.setAttribute("aria-expanded", String(open));
      searchButton.setAttribute("aria-label", open ? "Close site search" : "Open site search");
      if (open) input.focus();
    });
    input.addEventListener("input", showSearchResults);
    form.querySelector("form").addEventListener("submit", function (event) {
      event.preventDefault();
      showSearchResults();
      const first = results.querySelector("a");
      if (first) first.click();
    });
  }

  let backdrop = null;
  if (header && nav && menuToggle) {
    backdrop = document.createElement("button");
    backdrop.type = "button";
    backdrop.className = "mobile-backdrop";
    backdrop.setAttribute("aria-label", "Close navigation");
    backdrop.tabIndex = -1;
    header.insertBefore(backdrop, header.querySelector(".container"));

    function setMenu(open) {
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-visible", open);
      document.body.classList.toggle("menu-open", open);
      if (open) nav.querySelector("a,summary,button")?.focus();
    }

    menuToggle.addEventListener("click", function () {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });
    backdrop.addEventListener("click", function () {
      setMenu(false);
      menuToggle.focus();
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 767px)").matches) setMenu(false);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuToggle.focus();
      }
    });
  }

  function updateHeader() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const topButton = document.createElement("button");
  topButton.className = "back-to-top";
  topButton.type = "button";
  topButton.setAttribute("aria-label", "Back to top");
  topButton.textContent = "↑";
  document.body.appendChild(topButton);
  topButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: motionOff ? "auto" : "smooth" });
  });
  window.addEventListener("scroll", function () {
    topButton.classList.toggle("is-visible", window.scrollY > 540);
  }, { passive: true });

  document.querySelectorAll("[data-current-year]").forEach(function (node) {
    node.textContent = new Date().getFullYear();
  });

  if (typeof renderAwsCapabilityHub === "function") {
    renderAwsCapabilityHub("#aws-capabilities-hub");
  }
  if (typeof renderServices === "function") {
    renderServices("#home-services-grid", 6);
    renderDetailedServices("#detailed-services-container");
  }
  if (typeof renderProjects === "function") {
    renderProjects("#home-projects-grid", "all");
    renderProjects("#projects-grid-container", "all");
  }

  const revealObserver = "IntersectionObserver" in window && !motionOff
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -30px 0px", threshold: 0.04 })
    : null;

  function observeReveals(root) {
    const scope = root || document;
    const nodes = [];
    if (scope.matches && scope.matches(".reveal")) nodes.push(scope);
    if (scope.querySelectorAll) nodes.push.apply(nodes, scope.querySelectorAll(".reveal"));
    nodes.forEach(function (node) {
      if (revealObserver) revealObserver.observe(node);
      else node.classList.add("is-visible");
    });
  }
  observeReveals();

  const contentObserver = new MutationObserver(function (records) {
    records.forEach(function (record) {
      record.addedNodes.forEach(function (node) {
        if (node.nodeType === 1) observeReveals(node);
      });
    });
  });

  ["#home-services-grid", "#detailed-services-container", "#home-projects-grid", "#projects-grid-container"].forEach(function (selector) {
    const target = document.querySelector(selector);
    if (target) contentObserver.observe(target, { childList: true });
  });

  document.querySelectorAll("[data-project-filter]").forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.getAttribute("data-project-filter");
      document.querySelectorAll("[data-project-filter]").forEach(function (option) {
        const active = option === button;
        option.classList.toggle("is-active", active);
        option.setAttribute("aria-pressed", String(active));
      });
      if (typeof renderProjects === "function") renderProjects("#projects-grid-container", filter);
      observeReveals(document.querySelector("#projects-grid-container"));
    });
  });

  const video = document.querySelector(".feature-video");
  if (video) {
    if (motionOff) {
      video.autoplay = false;
      video.controls = true;
      video.pause();
    } else if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) video.play().catch(function () {});
          else video.pause();
        });
      }, { threshold: 0.2 });
      observer.observe(video);
    }
  }

  const form = document.querySelector("#inquiry-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const name = form.elements.namedItem("name").value.trim();
      const email = form.elements.namedItem("email").value.trim();
      const topic = form.elements.namedItem("subject").value.trim();
      const message = form.elements.namedItem("message").value.trim();
      const body = "Name: " + name + "\nEmail: " + email + "\nService: " + topic + "\n\n" + message;
      const mailto = "mailto:contact@rasatech.ai?subject=" + encodeURIComponent("[Project Inquiry] " + topic) + "&body=" + encodeURIComponent(body);
      const status = document.querySelector("#form-status");
      if (status) status.textContent = "Opening a draft in your email app. Review it there and send when ready.";
      window.location.href = mailto;
    });
  }
});
