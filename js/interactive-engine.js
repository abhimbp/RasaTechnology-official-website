/**
 * RASA TECHNOLOGIES — INTERACTIVE ENGINE
 * 1. Hero Service Topology Console
 * 2. AWS-Style Horizontal Peek Showcase Carousel (< 1 / 6 >)
 * 3. Transparent Multi-Service Client Project Cost & Billing Estimator
 */
(function () {
  /* ------------------------------------------------------------------------
     1. HERO SERVICE TOPOLOGY CONSOLE
     ------------------------------------------------------------------------ */
  const CONSOLE_MODES = {
    website: {
      title: "Custom Website + Embedded AI Agent",
      sub: "RESPONSIVE WEB BUILD + 24/7 LEAD ASSISTANT",
      img: "assets/services/service-website.jpg",
      nodes: [
        { step: "01 · DESIGN", label: "Custom Brand UI" },
        { step: "02 · EMBED", label: "Website AI Agent" },
        { step: "03 · CONVERT", label: "CRM + Booking Sync" }
      ],
      metricA: "Launch Speed: <strong>2–3 Weeks</strong>",
      metricB: "Assistant: <b>24/7 Trained Chat</b>",
      metricC: "Stack: <strong>Web + AI Ready</strong>"
    },
    events: {
      title: "Event Management & Ticketing Suite",
      sub: "REGISTRATIONS · QR BADGES · LIVE SCHEDULE",
      img: "assets/services/service-events.jpg",
      nodes: [
        { step: "01 · PORTAL", label: "Event Landing Page" },
        { step: "02 · TICKETS", label: "Checkout + QR Pass" },
        { step: "03 · CHECK-IN", label: "Live Venue Scanner" }
      ],
      metricA: "Setup Time: <strong>2–4 Weeks</strong>",
      metricB: "Capacity: <b>Unlimited Guests</b>",
      metricC: "Mode: <strong>Online & On-Site</strong>"
    },
    graphic: {
      title: "Graphic Design & Brand Systems",
      sub: "LOGOS · SOCIAL KITS · MARKETING COLLATERAL",
      img: "assets/services/service-graphic.jpg",
      nodes: [
        { step: "01 · IDENTITY", label: "Logo & Typography" },
        { step: "02 · VISUALS", label: "Social & Ad Packs" },
        { step: "03 · HANDOFF", label: "Editable Brand Kit" }
      ],
      metricA: "First Concepts: <strong>5 Days</strong>",
      metricB: "Files: <b>SVG · Figma · Print</b>",
      metricC: "Ownership: <strong>100% Client IP</strong>"
    }
  };

  function initHeroConsole() {
    const root = document.querySelector("#hero-command-console");
    if (!root) return;

    const tabs = root.querySelectorAll("[data-console-mode]");
    const imgEl = root.querySelector("#console-img");
    const titleEl = root.querySelector("#console-title");
    const subEl = root.querySelector("#console-sub");
    const pipelineEl = root.querySelector("#console-pipeline");
    const telemetryEl = root.querySelector("#console-telemetry");

    function setMode(key) {
      const cfg = CONSOLE_MODES[key];
      if (!cfg) return;
      tabs.forEach(function (t) {
        const active = t.getAttribute("data-console-mode") === key;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      if (imgEl) imgEl.src = cfg.img;
      if (titleEl) titleEl.textContent = cfg.title;
      if (subEl) subEl.textContent = cfg.sub;
      if (pipelineEl) {
        pipelineEl.innerHTML = cfg.nodes.map(function (n) {
          return '<div class="pipeline-node"><small>' + n.step + "</small><strong>" + n.label + "</strong></div>";
        }).join("");
      }
      if (telemetryEl) {
        telemetryEl.innerHTML = "<span>" + cfg.metricA + "</span><span>" + cfg.metricB + "</span><span>" + cfg.metricC + "</span>";
      }
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        setMode(tab.getAttribute("data-console-mode"));
      });
    });
    setMode("website");
  }

  /* ------------------------------------------------------------------------
     2. AWS-STYLE HORIZONTAL PEEK STORY / SERVICE SHOWCASE CAROUSEL
     ------------------------------------------------------------------------ */
  const AWS_SLIDES = [
    {
      badge: "Web Builder & UI",
      kicker: "RASA WEB STUDIO",
      title: "High-converting custom websites & interactive web builders engineered to launch fast",
      img: "assets/services/service-website.jpg",
      href: "service-detail.html?id=website-builder"
    },
    {
      badge: "AI Website Agents",
      kicker: "24/7 CONVERSATIONAL AI",
      title: "Smart AI chat agents embedded directly inside your website to support customers and book leads",
      img: "assets/services/service-agents.jpg",
      href: "service-detail.html?id=ai-website-agent"
    },
    {
      badge: "Event Management",
      kicker: "EVENTS & TICKETING",
      title: "End-to-end event websites, online ticketing, QR passes, and live venue check-in systems",
      img: "assets/services/service-events.jpg",
      href: "service-detail.html?id=event-management"
    },
    {
      badge: "Graphic Designing",
      kicker: "BRAND & VISUAL IDENTITY",
      title: "Logos, marketing visuals, pitch decks, and social media design kits crafted to stand out",
      img: "assets/services/service-graphic.jpg",
      href: "service-detail.html?id=graphic-designing"
    },
    {
      badge: "Artificial Intelligence",
      kicker: "PRIVATE GEN-AI & RAG",
      title: "Private enterprise AI assistants grounded securely in your company documents and workflows",
      img: "assets/services/service-gen-ai.jpg",
      href: "service-detail.html?id=generative-ai"
    },
    {
      badge: "Cloud & Mobile",
      kicker: "FULL-STACK INFRASTRUCTURE",
      title: "Cross-platform mobile apps, cloud hosting, and automated pipelines that scale with demand",
      img: "assets/services/service-cloud.jpg",
      href: "service-detail.html?id=cloud-platforms"
    }
  ];

  function initAwsCarousel() {
    const carousel = document.querySelector("#aws-story-carousel");
    if (!carousel) return;

    const track = carousel.querySelector(".aws-carousel-track");
    if (!track) return;

    // Append duplicate lead slides so wrapping moves continuously right-to-left
    const renderedSlides = AWS_SLIDES.concat(AWS_SLIDES.slice(0, 2));

    track.innerHTML = renderedSlides.map(function (slide, idx) {
      return (
        '<article class="aws-slide' + (idx === 0 ? " is-active" : "") + '" data-slide-idx="' + idx + '">' +
        '<img src="' + slide.img + '" alt="' + slide.title + '" loading="' + (idx < 2 ? "eager" : "lazy") + '">' +
        '<div class="aws-slide-scrim"></div>' +
        '<span class="aws-slide-badge">' + slide.badge + "</span>" +
        '<div class="aws-slide-content">' +
        '<span class="aws-slide-kicker">' + slide.kicker + "</span>" +
        "<h3>" + slide.title + "</h3>" +
        '<a class="aws-slide-arrow" href="' + slide.href + '">Explore service <span aria-hidden="true">→</span></a>' +
        "</div></article>"
      );
    }).join("");

    const slides = Array.from(track.querySelectorAll(".aws-slide"));
    const realCount = AWS_SLIDES.length;
    let activeIdx = 0;
    let autoTimer = null;
    let isPaused = false;

    function updatePosition(instant) {
      if (instant) track.style.transition = "none";
      else track.style.transition = "";

      const normalized = activeIdx % realCount;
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
        // Force reflow before re-enabling transitions
        void track.offsetWidth;
        track.style.transition = "";
      }

      if (normalized !== activeIdx && !instant && activeIdx >= realCount) {
        setTimeout(function () {
          activeIdx = 0;
          updatePosition(true);
        }, 560);
      }
    }

    function stepNext() {
      activeIdx += 1;
      if (activeIdx > realCount) {
        activeIdx = 0;
        updatePosition(true);
        requestAnimationFrame(function () {
          activeIdx = 1;
          updatePosition(false);
        });
        return;
      }
      updatePosition(false);
    }

    function startAutoSlide() {
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = setInterval(function () {
        if (!isPaused && !document.hidden) stepNext();
      }, 2000);
    }

    carousel.addEventListener("mouseenter", function () { isPaused = true; });
    carousel.addEventListener("mouseleave", function () { isPaused = false; });

    slides.forEach(function (slide, idx) {
      slide.addEventListener("click", function (e) {
        if (idx !== activeIdx) {
          e.preventDefault();
          activeIdx = idx >= realCount ? idx - realCount : idx;
          updatePosition(false);
          startAutoSlide();
        }
      });
    });

    window.addEventListener("resize", function () { updatePosition(true); }, { passive: true });
    requestAnimationFrame(function () {
      updatePosition(true);
      startAutoSlide();
    });
  }

  /* ------------------------------------------------------------------------
     3. CLIENT PROJECT COST & TRANSPARENT BILLING ESTIMATOR
     ------------------------------------------------------------------------ */
  const PRICED_SERVICES = [
    { id: "website-builder", name: "Website Builder", sub: "Responsive site & CMS", inr: [25000, 65000], usd: [800, 1800], weeks: 2 },
    { id: "ai-website-agent", name: "AI Agent in Website", sub: "24/7 trained chat & lead bot", inr: [18000, 45000], usd: [500, 1200], weeks: 1 },
    { id: "graphic-designing", name: "Graphic Designing", sub: "Logo, brand kit & social creatives", inr: [12000, 32000], usd: [400, 950], weeks: 1 },
    { id: "event-management", name: "Event Management Portal", sub: "Ticketing, QR passes & schedule", inr: [40000, 95000], usd: [1100, 2400], weeks: 3 },
    { id: "generative-ai", name: "Custom AI / Private RAG", sub: "Internal document AI assistant", inr: [65000, 150000], usd: [1800, 3800], weeks: 3 },
    { id: "mobile-experiences", name: "Mobile App (iOS/Android)", sub: "Cross-platform mobile product", inr: [80000, 185000], usd: [2200, 4500], weeks: 4 },
    { id: "workflow-automation", name: "Workflow Automation", sub: "CRM, email & billing sync", inr: [22000, 50000], usd: [650, 1400], weeks: 1 },
    { id: "cloud-platforms", name: "Cloud & Security Setup", sub: "Hosting, SSL & backups", inr: [15000, 38000], usd: [450, 1000], weeks: 1 }
  ];

  const TIERS = {
    starter: { label: "Starter Package", mult: 0.85, desc: "Clean essentials to launch fast" },
    growth: { label: "Business Growth", mult: 1.0, desc: "Custom UI, integrations & QA" },
    enterprise: { label: "Enterprise Custom", mult: 1.45, desc: "Dedicated architecture & SLA" }
  };

  const SPEEDS = {
    standard: { label: "Standard Schedule", costMult: 1.0, timeMult: 1.0 },
    rush: { label: "Priority Fast-Track", costMult: 1.2, timeMult: 0.7 }
  };

  function initPricingEstimator() {
    const root = document.querySelector("#client-pricing-estimator");
    if (!root) return;

    const servicesHost = root.querySelector("#estimator-services-list");
    const lineItemsEl = root.querySelector("#estimator-line-items");
    const priceHeroEl = root.querySelector("#estimator-price-range");
    const subEl = root.querySelector("#estimator-timeline-sub");
    const billingCopyEl = root.querySelector("#estimator-billing-copy");
    const currencyBtns = root.querySelectorAll("[data-est-currency]");
    const copyBtn = root.querySelector("#estimator-copy-btn");
    const copyStatus = root.querySelector("#estimator-copy-status");

    const selectedIds = new Set(["website-builder", "ai-website-agent"]);
    let currentTier = "growth";
    let currentSpeed = "standard";
    let currentCurrency = "INR";

    function fmt(n) {
      if (currentCurrency === "INR") {
        const roundedInr = Math.round(n / 500) * 500;
        return "₹" + new Intl.NumberFormat("en-IN").format(roundedInr);
      }
      const roundedUsd = Math.round(n / 50) * 50;
      return "$" + new Intl.NumberFormat("en-US").format(roundedUsd);
    }

    function renderServiceButtons() {
      if (!servicesHost) return;
      servicesHost.innerHTML = PRICED_SERVICES.map(function (srv) {
        const active = selectedIds.has(srv.id);
        return (
          '<button class="estimator-chip' + (active ? " is-selected" : "") + '" type="button" data-est-service="' + srv.id + '" aria-pressed="' + active + '">' +
          '<span class="estimator-chip-text"><strong>' + srv.name + "</strong><span>" + srv.sub + "</span></span>" +
          '<span class="estimator-chip-check" aria-hidden="true">' + (active ? "✓" : "+") + "</span>" +
          "</button>"
        );
      }).join("");

      servicesHost.querySelectorAll("[data-est-service]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const id = btn.getAttribute("data-est-service");
          if (selectedIds.has(id) && selectedIds.size > 1) {
            selectedIds.delete(id);
          } else {
            selectedIds.add(id);
          }
          renderServiceButtons();
          recalculate();
        });
      });
    }

    function recalculate() {
      const tier = TIERS[currentTier];
      const speed = SPEEDS[currentSpeed];
      const factor = tier.mult * speed.costMult;
      const key = currentCurrency === "INR" ? "inr" : "usd";

      let totalMin = 0;
      let totalMax = 0;
      let totalWeeks = 0;
      const chosen = PRICED_SERVICES.filter(function (s) { return selectedIds.has(s.id); });

      chosen.forEach(function (s) {
        totalMin += s[key][0] * factor;
        totalMax += s[key][1] * factor;
        totalWeeks += s.weeks;
      });

      const parallelWeeks = chosen.length > 1 ? Math.max(2, Math.ceil((totalWeeks * 0.68) * speed.timeMult)) : Math.max(1, Math.ceil(totalWeeks * speed.timeMult));

      if (priceHeroEl) {
        priceHeroEl.textContent = fmt(totalMin) + " – " + fmt(totalMax);
      }
      if (subEl) {
        subEl.textContent =
          chosen.length + " service" + (chosen.length > 1 ? "s" : "") + " selected · " +
          tier.label + " · Est. delivery: " + parallelWeeks + "–" + (parallelWeeks + 1) + " weeks";
      }
      if (lineItemsEl) {
        lineItemsEl.innerHTML = chosen.map(function (s) {
          return (
            '<div class="estimator-line"><span>' + s.name + "</span><span>" +
            fmt(s[key][0] * factor) + " – " + fmt(s[key][1] * factor) + "</span></div>"
          );
        }).join("");
      }
      if (billingCopyEl) {
        const retainer = currentCurrency === "INR" ? "₹6,000/mo" : "$150/mo";
        billingCopyEl.innerHTML =
          'No surprise hourly billing. Every fixed-scope project splits cleanly into <strong>40% Kickoff Deposit · 30% Design &amp; Staging Sign-off · 30% Final Launch Handover</strong>. Optional monthly support retainers start at ' + retainer + ".";
      }
    }

    currencyBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentCurrency = btn.getAttribute("data-est-currency") || "INR";
        currencyBtns.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        recalculate();
      });
    });

    root.querySelectorAll("[data-est-tier]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        root.querySelectorAll("[data-est-tier]").forEach(function (b) { b.classList.remove("is-selected"); });
        btn.classList.add("is-selected");
        currentTier = btn.getAttribute("data-est-tier");
        recalculate();
      });
    });

    root.querySelectorAll("[data-est-speed]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        root.querySelectorAll("[data-est-speed]").forEach(function (b) { b.classList.remove("is-selected"); });
        btn.classList.add("is-selected");
        currentSpeed = btn.getAttribute("data-est-speed");
        recalculate();
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        const chosenNames = PRICED_SERVICES.filter(function (s) { return selectedIds.has(s.id); }).map(function (s) { return s.name; }).join(", ");
        const text =
          "Rasa Technologies — Project Estimate (" + currentCurrency + ")\n" +
          "Services: " + chosenNames + "\n" +
          "Tier: " + TIERS[currentTier].label + " (" + SPEEDS[currentSpeed].label + ")\n" +
          "Estimated Range: " + (priceHeroEl ? priceHeroEl.textContent : "") + "\n" +
          "Payment Structure: 40% Kickoff · 30% Staging Demo · 30% Final Launch";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            if (copyStatus) copyStatus.textContent = "Estimate copied to clipboard — ready to paste into your email.";
          }).catch(function () {});
        }
      });
    }

    renderServiceButtons();
    recalculate();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeroConsole();
    initAwsCarousel();
    initPricingEstimator();
  });
})();
