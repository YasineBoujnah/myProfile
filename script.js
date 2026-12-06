(() => {
  const TARGET_EMAIL = "yassineboujnah567@gmail.com";
  const GITHUB_USER = "YasineBoujnah";

  // Optional static form providers (paste your free key/endpoint to enable silent static delivery on GitHub Pages / Vercel):
  // 1) Web3Forms (free, no password): get an access key in 15s at https://web3forms.com/#start for yassineboujnah567@gmail.com
  const WEB3FORMS_ACCESS_KEY = "";
  // 2) Formspree (optional alternative): e.g. "https://formspree.io/f/xxxxxxxx"
  const FORMSPREE_ENDPOINT = "";

  const PROJECTS = [
    {
      title: "Smart E-Commerce Inventory Hub",
      repo: "SoaProject",
      date: "11/2026",
      categories: ["fullstack"],
      description:
        "Decoupled SOA platform with a Java 25 / Spring Boot 4 REST API, Spring Data JPA, H2 database, Java record DTOs, live currency exchange via RestClient (open.er-api.com), and a React + Vite KPI dashboard.",
      tags: ["Java 25", "Spring Boot 4", "React 18", "Vite", "H2", "REST"],
      repoUrl: "https://github.com/YasineBoujnah/SoaProject",
      liveUrl: null
    },
    {
      title: "Education Suite Platform",
      repo: "Education",
      date: "04/2026",
      categories: ["fullstack", "frontend"],
      description:
        "3-module monorepo combining a Spring Boot 4 (Java 17) REST & SOAP backend with MySQL, JWT auth (jjwt), and two Angular 16 portals for Administration (Chart.js analytics) and Students.",
      tags: ["Spring Boot", "Angular 16", "MySQL", "JWT", "SOAP", "Chart.js"],
      repoUrl: "https://github.com/YasineBoujnah/Education",
      liveUrl: null
    },
    {
      title: "Real-Time Chat Application",
      repo: "chat",
      date: "09/2026",
      categories: ["fullstack"],
      description:
        "Real-time 2-user messaging platform powered by Spring WebSockets + STOMP.js, Angular frontend, Spring Data JPA persistence on MySQL, Gradle build, and Docker deployment configuration.",
      tags: ["Spring Boot", "WebSockets", "STOMP.js", "Angular", "MySQL", "Docker"],
      repoUrl: "https://github.com/YasineBoujnah/chat",
      liveUrl: null
    },
    {
      title: "Image to PDF Converter",
      repo: "imagetopdf",
      date: "09/2026",
      categories: ["frontend", "live"],
      description:
        "Privacy-first client-side Angular 16 & TypeScript web tool converting PNG, JPG, and WebP batches into multi-page, aspect-ratio-preserved PDFs entirely in the browser using jsPDF.",
      tags: ["Angular 16", "TypeScript", "jsPDF", "html2canvas"],
      repoUrl: "https://github.com/YasineBoujnah/imagetopdf",
      liveUrl: "https://imagetopdf-gamma.vercel.app/"
    },
    {
      title: "Classic Cars Showcase",
      repo: "Old_Car_Angular",
      date: "01/2026",
      categories: ["frontend", "live"],
      description:
        "Angular 17 SSR catalog for classic and antique vehicles featuring live search filtering, detailed car modals, interactive SweetAlert2 alerts, and full CRUD operations backed by JSON Server.",
      tags: ["Angular 17 SSR", "TypeScript", "Bootstrap 5", "SweetAlert2"],
      repoUrl: "https://github.com/YasineBoujnah/Old_Car_Angular",
      liveUrl: "https://old-car-angular.vercel.app/"
    },
    {
      title: "Angular E-Commerce Storefront",
      repo: "ecomerce_angular",
      date: "01/2026",
      categories: ["frontend", "live"],
      description:
        "Server-Side Rendered Angular 17 e-commerce interface built with ng-bootstrap, Bootstrap Icons, modular routing, and automated GitHub Pages deployment.",
      tags: ["Angular 17 SSR", "ng-bootstrap", "TypeScript", "CSS3"],
      repoUrl: "https://github.com/YasineBoujnah/ecomerce_angular",
      liveUrl: "https://YasineBoujnah.github.io/ecomerce_angular/"
    },
    {
      title: "Task Master Dashboard",
      repo: "task",
      date: "12/2025",
      categories: ["frontend"],
      description:
        "Glassmorphic Angular 17 task-management web app with real-time search, SweetAlert2 CRUD feedback, and persistent REST storage via JSON Server.",
      tags: ["Angular 17", "TypeScript", "Bootstrap 5", "JSON Server"],
      repoUrl: "https://github.com/YasineBoujnah/task",
      liveUrl: null
    },
    {
      title: "Library Management System",
      repo: "libraryy.github.io",
      date: "12/2025",
      categories: ["fullstack"],
      description:
        "Full-stack PHP and MySQL management system supporting book catalogs with cover image uploads, client accounts, reservation workflows, and an admin dashboard.",
      tags: ["PHP", "MySQL", "HTML5", "CSS3"],
      repoUrl: "https://github.com/YasineBoujnah/libraryy.github.io",
      liveUrl: null
    },
    {
      title: "Food & Restaurant Showcase",
      repo: "food",
      date: "01/2026",
      categories: ["frontend"],
      description:
        "Responsive multi-section restaurant and culinary showcase page built from scratch with semantic HTML5 and custom CSS3 layouts.",
      tags: ["HTML5", "CSS3", "Responsive UI"],
      repoUrl: "https://github.com/YasineBoujnah/food",
      liveUrl: null
    }
  ];

  // Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Theme Toggle
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("yb-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  const themeBtn = document.getElementById("themeToggle");
  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("yb-theme", next);
  });

  // Mobile Menu
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuBtn?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
  }

  // Copy Email buttons
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied: ${text}`);
    } catch {
      showToast(text);
    }
  }
  document.getElementById("copyEmailHero")?.addEventListener("click", () => copyText(TARGET_EMAIL));
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.getAttribute("data-copy")));
  });

  // Render Projects
  const projectsGrid = document.getElementById("projectsGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");

  function renderProjects(filter = "all") {
    if (!projectsGrid) return;
    const filtered =
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.categories.includes(filter));

    projectsGrid.innerHTML = filtered
      .map(
        (p) => `
      <article class="card project-card">
        <div class="project-card__top">
          <span class="project-card__cat">${escapeHtml(p.repo)}</span>
          <span class="project-card__date">${escapeHtml(p.date)}</span>
        </div>
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.description)}</p>
        <div class="project-card__tags">
          ${p.tags.map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="project-card__actions">
          <a href="${escapeAttr(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="proj-link">
            <span>GitHub Repo</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7"/><polyline points="7 7 17 7 17 17"/></svg>
          </a>
          ${
            p.liveUrl
              ? `<a href="${escapeAttr(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="proj-link proj-link--live">
                  <span>Live Demo</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </a>`
              : ""
          }
        </div>
      </article>
    `
      )
      .join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderProjects(btn.dataset.filter || "all");
    });
  });

  renderProjects("all");

  // Refresh public repo count from GitHub API silently if online
  fetch(`https://api.github.com/users/${GITHUB_USER}`)
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      const countEl = document.getElementById("repoCount");
      if (data && typeof data.public_repos === "number" && countEl) {
        countEl.textContent = String(data.public_repos);
      }
    })
    .catch(() => {});

  // Contact Form -> 3-tier delivery:
  // 1) Node SMTP backend (/api/contact) when running server.js with Gmail App Password
  // 2) Web3Forms / Formspree when configured for static hosting (GitHub Pages / Vercel)
  // 3) Instant pre-filled Gmail Web Compose + Mail App + Copy Message fallback
  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const feedbackEl = document.getElementById("formFeedback");
  const gmailComposeBtn = document.getElementById("gmailComposeBtn");
  const mailtoBtn = document.getElementById("mailtoFallbackBtn");

  function getFormValues() {
    return {
      name: document.getElementById("senderName")?.value.trim() || "",
      email: document.getElementById("senderEmail")?.value.trim() || "",
      subject: document.getElementById("subject")?.value.trim() || "",
      message: document.getElementById("message")?.value.trim() || ""
    };
  }

  function buildMailtoHref(vals = getFormValues()) {
    const subject = vals.subject || "Portfolio Contact — Ahmed Yassine Boujnah";
    const body = `${vals.message}\n\n---\nFrom: ${vals.name}${vals.email ? ` (${vals.email})` : ""}`;
    return `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function buildGmailWebUrl(vals = getFormValues()) {
    const subject = vals.subject || "Portfolio Contact — Ahmed Yassine Boujnah";
    const body = `${vals.message}\n\n---\nFrom: ${vals.name}${vals.email ? ` (${vals.email})` : ""}`;
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      TARGET_EMAIL
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function validateForm(vals) {
    if (!vals.name || !vals.email || !vals.subject || !vals.message) {
      return "Please fill in your name, email, subject, and message.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vals.email)) {
      return "Please enter a valid email address.";
    }
    return null;
  }

  function renderDeliveryOptions(vals, headingText) {
    if (!feedbackEl) return;
    const gmailUrl = buildGmailWebUrl(vals);
    const mailtoUrl = buildMailtoHref(vals);

    feedbackEl.className = "form-feedback";
    feedbackEl.innerHTML = `
      <div class="feedback-card">
        <p>${escapeHtml(headingText)}</p>
        <div class="feedback-actions">
          <a href="${escapeAttr(gmailUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--sm btn--primary">Send via Gmail Web</a>
          <a href="${escapeAttr(mailtoUrl)}" class="btn btn--sm btn--ghost">Open Mail App</a>
          <button type="button" class="btn btn--sm btn--ghost" id="copyFormattedMsgBtn">Copy Message</button>
        </div>
      </div>
    `;

    document.getElementById("copyFormattedMsgBtn")?.addEventListener("click", () => {
      const formatted = `To: ${TARGET_EMAIL}\nSubject: ${vals.subject}\nFrom: ${vals.name} (${vals.email})\n\n${vals.message}`;
      copyText(formatted);
    });
  }

  gmailComposeBtn?.addEventListener("click", () => {
    const vals = getFormValues();
    window.open(buildGmailWebUrl(vals), "_blank", "noopener,noreferrer");
  });

  mailtoBtn?.addEventListener("click", () => {
    window.location.href = buildMailtoHref();
  });

  async function tryBackendSmtp(vals) {
    if (window.location.protocol === "file:") return { available: false };
    const host = window.location.hostname;
    if (host.endsWith("github.io") || host.endsWith("vercel.app") || host.endsWith("netlify.app")) {
      return { available: false };
    }
    try {
      const res = await fetch("api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(vals)
      });
      const ct = res.headers.get("content-type") || "";
      if (!ct.includes("application/json")) return { available: false };
      const data = await res.json();
      if (res.ok && data.ok) return { available: true, sent: true };
      return { available: true, sent: false, configured: data.configured !== false, error: data.error };
    } catch {
      return { available: false };
    }
  }

  async function tryWeb3Forms(vals) {
    if (!WEB3FORMS_ACCESS_KEY) return false;
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        name: vals.name,
        email: vals.email,
        replyto: vals.email,
        from_name: vals.name,
        subject: `[Portfolio] ${vals.subject}`,
        message: vals.message
      })
    });
    const data = await res.json().catch(() => ({}));
    return Boolean(res.ok && data.success);
  }

  async function tryFormspree(vals) {
    if (!FORMSPREE_ENDPOINT) return false;
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: vals.name,
        email: vals.email,
        _replyto: vals.email,
        _subject: `[Portfolio] ${vals.subject}`,
        message: vals.message
      })
    });
    return res.ok;
  }

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!feedbackEl || !submitBtn) return;

    const honey = form.querySelector('input[name="_honey"]')?.value;
    if (honey) return;

    const vals = getFormValues();
    const validationError = validateForm(vals);
    if (validationError) {
      feedbackEl.className = "form-feedback form-feedback--err";
      feedbackEl.textContent = validationError;
      return;
    }

    submitBtn.disabled = true;
    feedbackEl.className = "form-feedback form-feedback--info";
    feedbackEl.textContent = `Sending your message to ${TARGET_EMAIL}...`;

    try {
      const smtpResult = await tryBackendSmtp(vals);
      if (smtpResult.sent) {
        feedbackEl.className = "form-feedback form-feedback--ok";
        feedbackEl.textContent = `Message sent directly to ${TARGET_EMAIL}! Thank you for reaching out.`;
        form.reset();
        showToast("Email sent successfully!");
        return;
      }

      if (await tryWeb3Forms(vals)) {
        feedbackEl.className = "form-feedback form-feedback--ok";
        feedbackEl.textContent = `Message delivered to ${TARGET_EMAIL}! Thank you for reaching out.`;
        form.reset();
        showToast("Email sent successfully!");
        return;
      }

      if (await tryFormspree(vals)) {
        feedbackEl.className = "form-feedback form-feedback--ok";
        feedbackEl.textContent = `Message delivered to ${TARGET_EMAIL}! Thank you for reaching out.`;
        form.reset();
        showToast("Email sent successfully!");
        return;
      }

      renderDeliveryOptions(
        vals,
        "Your message is ready to send! Choose Gmail Web (instant in browser), your default email app, or copy the message:"
      );
    } catch {
      renderDeliveryOptions(
        vals,
        "Your message is ready to send! Use Gmail Web below, your email app, or copy the formatted message:"
      );
    } finally {
      submitBtn.disabled = false;
    }
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }
})();
