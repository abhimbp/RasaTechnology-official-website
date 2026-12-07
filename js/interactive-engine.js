/**
 * RASA TECHNOLOGIES — INTERACTIVE ENGINE
 * 1. Hero Service Topology Console
 * 2. Rasa.com Stacked-Card Workflow / Services Carousel (01/06 .. 06/06)
 * 3. Transparent Client Cost & Billing Estimator (INR ₹ default + USD $ switch)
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
     2. RASA.COM STACKED-CARD WORKFLOW / SERVICES CAROUSEL (01/06 .. 06/06)
     ------------------------------------------------------------------------ */
  const STACK_SLIDES = [
    {
      title: "Launch with a custom website",
      uiTitle: "Website Builder & CMS",
      badge: "✓ Built",
      img: "assets/services/service-website.jpg",
      flowLeft: "responsive_pages",
      flowRight: "seo_analytics",
      prompt: "Build a fast business website with modern UI blocks, lead forms, and CMS control",
      desc: "Craft clean, high-converting websites tailored to your brand—built mobile-first with custom pages, speed tuning, and zero messy templates.",
      href: "service-detail.html?id=website-builder"
    },
    {
      title: "Embed a 24/7 AI agent",
      uiTitle: "Website AI Concierge",
      badge: "✓ Active",
      img: "assets/services/service-agents.jpg",
      flowLeft: "answer_visitor",
      flowRight: "book_calendar",
      prompt: "Add an AI assistant to my website that answers questions and books qualified leads",
      desc: "Put an intelligent chat agent right inside your site. Trained on your services and pricing, it assists visitors around the clock and escalates to humans smoothly.",
      href: "service-detail.html?id=ai-website-agent"
    },
    {
      title: "Shape a memorable brand",
      uiTitle: "Graphic Design & Identity",
      badge: "✓ Designed",
      img: "assets/services/service-graphic.jpg",
      flowLeft: "logo_guidelines",
      flowRight: "social_creatives",
      prompt: "Create a cohesive brand identity kit with logos, color system, and ad creatives",
      desc: "Stand out instantly across web and social with cohesive logo systems, pitch deck layouts, marketing creatives, and clean visual guidelines.",
      href: "service-detail.html?id=graphic-designing"
    },
    {
      title: "Run seamless live events",
      uiTitle: "Event Management Portal",
      badge: "✓ Ready",
      img: "assets/services/service-events.jpg",
      flowLeft: "ticket_checkout",
      flowRight: "qr_checkin_pass",
      prompt: "Launch an event registration site with online ticketing and instant QR guest passes",
      desc: "Manage ticketing, attendee sign-ups, live speaker schedules, and fast QR door check-in from one unified event portal.",
      href: "service-detail.html?id=event-management"
    },
    {
      title: "Ground AI in your docs",
      uiTitle: "Private Enterprise RAG",
      badge: "✓ Verified",
      img: "assets/services/service-gen-ai.jpg",
      flowLeft: "search_company_docs",
      flowRight: "cited_answer",
      prompt: "Build a private assistant over our PDFs and SOPs with strict source citations",
      desc: "Keep proprietary company knowledge private while giving teams instant, verifiable answers from internal files and SOPs.",
      href: "service-detail.html?id=generative-ai"
    },
    {
      title: "Scale on cloud & mobile",
      uiTitle: "Mobile & Cloud Ops",
      badge: "✓ Deployed",
      img: "assets/services/service-cloud.jpg",
      flowLeft: "ios_android_app",
      flowRight: "auto_scale_cloud",
      prompt: "Ship iOS and Android apps connected to dependable cloud hosting and backups",
      desc: "Pair native-feel mobile experiences with reliable cloud infrastructure, automated deployments, and continuous monitoring.",
      href: "service-detail.html?id=cloud-platforms"
    }
  ];

  function initRasaStackedCarousel() {
    const root = document.querySelector("#rasa-velocity-carousel");
    if (!root) return;

    const stickyFrame = root.querySelector(".rasa-sticky-frame");
    const parallaxBg = root.querySelector(".rasa-parallax-bg");
    const parallaxRing = root.querySelector(".rasa-parallax-ring");
    const stackBack = root.querySelector(".rasa-stack-back");
    const stackMid = root.querySelector(".rasa-stack-mid");
    const leftCol = root.querySelector(".rasa-carousel-left");
    const rightCol = root.querySelector(".rasa-carousel-desc");
    const countEl = root.querySelector("#rasa-step-count");
    const barsEl = root.querySelector("#rasa-step-bars");
    const titleEl = root.querySelector("#rasa-carousel-title");
    const cardEl = root.querySelector("#rasa-stack-card");
    const descEl = root.querySelector("#rasa-carousel-desc");
    const linkEl = root.querySelector("#rasa-carousel-link");
    const prevBtn = root.querySelector("#rasa-prev");
    const nextBtn = root.querySelector("#rasa-next");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let activeIdx = -1;
    let switchTimeout = null;
    let rafPending = false;
    let lastLocalOffset = 0;

    if (barsEl) {
      barsEl.innerHTML = STACK_SLIDES.map(function (s, idx) {
        return '<button class="rasa-step-dash' + (idx === 0 ? " is-active" : "") + '" type="button" data-rasa-step="' + idx + '" aria-label="Go to service ' + (idx + 1) + ': ' + s.uiTitle + '"></button>';
      }).join("");

      barsEl.querySelectorAll("[data-rasa-step]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          jumpToSlide(Number(btn.getAttribute("data-rasa-step")));
        });
      });
    }

    function applyCardParallax(localOffset) {
      if (reduceMotion || !cardEl) return;
      const cardY = localOffset * -14;
      const mediaImg = cardEl.querySelector(".rasa-ui-media img");
      const promptBox = cardEl.querySelector(".rasa-prompt-box");

      if (!cardEl.classList.contains("is-exit-up") && !cardEl.classList.contains("is-exit-down")) {
        cardEl.style.transform = "translate3d(0, " + cardY.toFixed(1) + "px, 0)";
      }
      if (mediaImg) {
        mediaImg.style.transform = "scale(1.12) translate3d(0, " + (localOffset * -20).toFixed(1) + "px, 0)";
      }
      if (promptBox) {
        promptBox.style.transform = "translate3d(0, " + (localOffset * -26).toFixed(1) + "px, 0)";
      }
    }

    function renderCard(slide, direction) {
      if (!cardEl) return;
      if (switchTimeout) clearTimeout(switchTimeout);

      const exitClass = direction < 0 ? "is-exit-down" : "is-exit-up";
      const enterOffset = direction < 0 ? "-18px" : "22px";
      if (activeIdx !== -1 && !reduceMotion) {
        cardEl.style.transform = "";
        cardEl.classList.remove("is-exit-up", "is-exit-down");
        cardEl.classList.add(exitClass);
      }

      switchTimeout = setTimeout(function () {
        cardEl.innerHTML =
          '<div class="rasa-ui-window">' +
          '<div class="rasa-ui-header">' +
          '<span class="rasa-ui-title-pill"><span class="rasa-ui-dot" aria-hidden="true">❖</span> ' + slide.uiTitle + "</span>" +
          '<span class="rasa-status-mint">' + slide.badge + "</span>" +
          "</div>" +
          '<div class="rasa-ui-media"><img src="' + slide.img + '" alt="' + slide.uiTitle + '"></div>' +
          '<div class="rasa-ui-flow-box">' +
          '<span class="rasa-ui-chip">' + slide.flowLeft + "</span>" +
          '<span aria-hidden="true">→</span>' +
          '<span class="rasa-ui-chip">' + slide.flowRight + "</span>" +
          "</div>" +
          "</div>" +
          '<div class="rasa-prompt-box">' +
          '<div class="rasa-prompt-text">' + slide.prompt + '<span class="rasa-prompt-cursor" aria-hidden="true"></span></div>' +
          '<div class="rasa-prompt-actions">' +
          '<span>+</span>' +
          '<a class="rasa-prompt-send" href="' + slide.href + '" aria-label="Explore ' + slide.uiTitle + '">↑</a>' +
          "</div>" +
          "</div>";

        cardEl.classList.remove("is-exit-up", "is-exit-down");
        if (!reduceMotion) {
          cardEl.style.transition = "none";
          cardEl.style.opacity = "0.5";
          cardEl.style.transform = "translate3d(0, " + enterOffset + ", 0) scale(0.98)";
          void cardEl.offsetWidth;
          cardEl.style.transition = "";
          cardEl.style.opacity = "1";
          applyCardParallax(lastLocalOffset);
        }
      }, activeIdx === -1 ? 0 : 120);
    }

    function setSlide(idx) {
      const clamped = Math.max(0, Math.min(STACK_SLIDES.length - 1, idx));
      if (clamped === activeIdx) return;
      const direction = clamped > activeIdx ? 1 : -1;
      const slide = STACK_SLIDES[clamped];

      renderCard(slide, direction);
      activeIdx = clamped;

      if (countEl) {
        countEl.innerHTML = "<strong>" + String(activeIdx + 1).padStart(2, "0") + "</strong>/" + String(STACK_SLIDES.length).padStart(2, "0");
      }
      if (barsEl) {
        barsEl.querySelectorAll(".rasa-step-dash").forEach(function (b, i) {
          b.classList.toggle("is-active", i === activeIdx);
        });
      }
      if (titleEl) titleEl.textContent = slide.title;
      if (descEl) descEl.textContent = slide.desc;
      if (linkEl) linkEl.href = slide.href;
    }

    function getScrollGeometry() {
      const header = document.querySelector(".site-header");
      const headerH = header ? header.offsetHeight : 76;
      const frameH = stickyFrame ? stickyFrame.offsetHeight : window.innerHeight;
      const travel = root.offsetHeight - frameH;
      const startTop = root.getBoundingClientRect().top + window.scrollY - headerH;
      return { travel: travel, startTop: startTop };
    }

    function syncSlideToScroll() {
      rafPending = false;
      const geom = getScrollGeometry();
      if (geom.travel <= 80) return;

      const scrolledInto = window.scrollY - geom.startTop;
      const progress = Math.max(0, Math.min(0.9999, scrolledInto / geom.travel));
      const exactStep = progress * STACK_SLIDES.length;
      const targetIdx = Math.floor(exactStep);
      const localProgress = exactStep - targetIdx; // 0..1 within active slide
      const localOffset = localProgress - 0.5;   // -0.5..+0.5 for balanced parallax
      lastLocalOffset = localOffset;

      setSlide(targetIdx);

      if (!reduceMotion) {
        // Different speeds for background, mid-stack, columns & foreground
        if (parallaxBg) {
          parallaxBg.style.transform = "translate3d(0, " + ((progress - 0.5) * -95).toFixed(1) + "px, 0)";
        }
        if (parallaxRing) {
          parallaxRing.style.transform =
            "translate3d(0, " + ((progress - 0.5) * 110).toFixed(1) + "px, 0) rotate(" + (progress * 28).toFixed(1) + "deg)";
        }
        if (stackBack) {
          stackBack.style.transform = "translate3d(-50%, " + (localOffset * 18).toFixed(1) + "px, 0) scale(" + (0.98 + localProgress * 0.03).toFixed(3) + ")";
        }
        if (stackMid) {
          stackMid.style.transform = "translate3d(-50%, " + (localOffset * 10).toFixed(1) + "px, 0) scale(" + (0.99 + localProgress * 0.02).toFixed(3) + ")";
        }
        if (leftCol) {
          leftCol.style.transform = "translate3d(0, " + (localOffset * 16).toFixed(1) + "px, 0)";
        }
        if (rightCol) {
          rightCol.style.transform = "translate3d(0, " + (localOffset * -18).toFixed(1) + "px, 0)";
        }
        applyCardParallax(localOffset);
      }
    }

    function jumpToSlide(idx) {
      const target = (idx + STACK_SLIDES.length) % STACK_SLIDES.length;
      const geom = getScrollGeometry();
      if (geom.travel > 80) {
        const targetY = geom.startTop + ((target + 0.15) / STACK_SLIDES.length) * geom.travel;
        window.scrollTo({ top: targetY, behavior: "smooth" });
      } else {
        setSlide(target);
      }
    }

    window.addEventListener("scroll", function () {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(syncSlideToScroll);
      }
    }, { passive: true });

    window.addEventListener("resize", syncSlideToScroll, { passive: true });

    if (prevBtn) prevBtn.addEventListener("click", function () { jumpToSlide(activeIdx - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { jumpToSlide(activeIdx + 1); });

    setSlide(0);
    syncSlideToScroll();
  }

  /* ------------------------------------------------------------------------
     3. CLIENT PROJECT COST & TRANSPARENT BILLING ESTIMATOR (INR DEFAULT + USD)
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
    starter: { label: "Starter Package", mult: 0.85 },
    growth: { label: "Business Growth", mult: 1.0 },
    enterprise: { label: "Enterprise Custom", mult: 1.45 }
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

  /* ------------------------------------------------------------------------
     4. CONTINUOUS HORIZONTAL STAGGERED MARQUEE STRIP ("What building looks like")
     ------------------------------------------------------------------------ */
  const MARQUEE_CARDS = [
    { brand: "Web Studio", tag: "WEB BUILDER", pastel: "pastel-mint", stat: "2–3 Wks", label: "Custom responsive website launch" },
    { brand: "AI Concierge", tag: "WEBSITE AI", pastel: "pastel-lavender", stat: "24/7", label: "Visitor chat & lead capture active" },
    { brand: "Event Hub", tag: "EVENTS & QR", pastel: "pastel-butter", stat: "QR Pass", label: "Ticketing & instant venue check-in" },
    { brand: "Brand Craft", tag: "GRAPHIC DESIGN", pastel: "pastel-peach", stat: "100% IP", label: "Full editable brand & social kits" },
    { brand: "Private RAG", tag: "ENTERPRISE AI", pastel: "pastel-sky", stat: "0 Egress", label: "Source-cited internal doc answers" },
    { brand: "Cloud Core", tag: "DEVOPS & APPS", pastel: "pastel-rose", stat: "99.9%", label: "Target hosting & mobile reliability" }
  ];

  function initContinuousMarquee() {
    const track = document.querySelector("#rasa-marquee-track");
    if (!track) return;

    const doubled = MARQUEE_CARDS.concat(MARQUEE_CARDS);
    track.innerHTML = doubled.map(function (c) {
      return (
        '<article class="rasa-marquee-card">' +
        '<div class="rasa-marquee-top">' +
        '<span class="rasa-marquee-brand">✦ ' + c.brand + "</span>" +
        '<span class="rasa-pastel-pill ' + c.pastel + '">' + c.tag + "</span>" +
        "</div>" +
        "<div>" +
        '<div class="rasa-marquee-stat">' + c.stat + "</div>" +
        '<p class="rasa-marquee-label">' + c.label + "</p>" +
        "</div></article>"
      );
    }).join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeroConsole();
    initRasaStackedCarousel();
    initContinuousMarquee();
    initPricingEstimator();
  });
})();
