/* =========================================================
   EDIT ONLY THIS OBJECT TO CUSTOMIZE THE ENTIRE SITE.
   Nothing below PORTFOLIO_DATA needs to change for normal use.
   ========================================================= */
const PORTFOLIO_DATA = {
  name: "Hemanth",
  role: "B.Tech CSE Student (2nd Year)",
  taglineRoles: [
    "B.Tech CSE Student (2nd Year)",
    "Aspiring Software Engineer",
    "Problem Solver",
    "Learning in Public"
  ],
  location: "India", // TODO: replace with your city, e.g. "Hyderabad, India"
  bio: "Computer Science Engineering student who loves all things tech — and cricket on the weekends.",
  aboutParagraphs: [
    "I'm <strong>Hemanth</strong>, a <strong>Computer Science Engineering</strong> student who's always drawn to anything tech-related — I enjoy exploring new tools, tinkering with code, and figuring out how things work.",
    "Outside of coursework, you'll usually find me on the cricket field — playing cricket is one of my favorite ways to unwind, along with a few other things I'm always happy to talk about. On the tech side, I'm building on my basics in <strong>C, Java, and JavaScript</strong>, alongside <strong>HTML/CSS</strong> and version control with <strong>Git &amp; GitHub</strong>."
  ],
  email: "pallehemanthkumarreddy0@gmail.com", // TODO: confirm this — your message cut off before the domain, double-check it's correct
  githubUsername: "octocat", // TODO: replace with your real GitHub username
  resumeUrl: "assets/resume.pdf",
  photoUrl: "assets/profile.jpg", // TODO: add your photo here (see assets/README.md)
  social: {
    github: "https://github.com/your-handle",   // TODO
    linkedin: "https://linkedin.com/in/your-handle", // TODO
    twitter: "", // TODO or leave blank to hide
    leetcode: "" // TODO or leave blank to hide
  },

  skills: [
    {
      category: "Languages",
      items: ["C", "Java", "JavaScript"]
    },
    {
      category: "Web & Tools",
      items: ["HTML", "CSS", "Git", "GitHub"]
    }
    // TODO: add more categories as you learn — e.g.
    // { category: "Currently Learning", items: ["Python", "DSA"] }
  ],

  projects: [
    {
      name: "TaskFlow",
      description: "A collaborative task manager with real-time boards, drag-and-drop, and team activity feeds.",
      tech: ["React", "Node.js", "MongoDB", "Socket.io"],
      github: "https://github.com/octocat/taskflow",
      live: "https://taskflow.example.com",
      featured: true
    },
    {
      name: "DevWeather",
      description: "A minimalist weather dashboard for developers — CLI-style UI, geolocation, and 5-day forecasts.",
      tech: ["JavaScript", "REST APIs", "CSS3"],
      github: "https://github.com/octocat/devweather",
      live: "https://devweather.example.com",
      featured: false
    },
    {
      name: "StudyBuddy",
      description: "Spaced-repetition flashcard app with progress analytics, built for exam prep.",
      tech: ["React", "TypeScript", "Firebase"],
      github: "https://github.com/octocat/studybuddy",
      live: "",
      featured: true
    },
    {
      name: "Algo Visualizer",
      description: "Interactive visualizations for sorting and pathfinding algorithms with adjustable speed and array size.",
      tech: ["JavaScript", "HTML5", "CSS3"],
      github: "https://github.com/octocat/algo-visualizer",
      live: "https://algoviz.example.com",
      featured: false
    },
    {
      name: "ExpenseIQ",
      description: "Personal finance tracker with category insights and monthly trend charts.",
      tech: ["Next.js", "PostgreSQL", "Tailwind CSS"],
      github: "https://github.com/octocat/expenseiq",
      live: "",
      featured: false
    },
    {
      name: "Campus Connect API",
      description: "A REST API powering a campus events + clubs platform, with role-based auth.",
      tech: ["Node.js", "Express", "MongoDB", "REST APIs"],
      github: "https://github.com/octocat/campus-connect-api",
      live: "",
      featured: false
    }
  ],

  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "// TODO — your college/university name",
      duration: "Currently in 2nd Year", // TODO: replace with real years, e.g. "2024 — 2028 (expected)"
      score: "// TODO — CGPA or percentage so far",
      description: "// TODO — key coursework so far, e.g. Data Structures, DBMS, OOP, Computer Networks.",
      hash: "a3f9c1e"
    },
    {
      degree: "// TODO — your +2 / high school details (or delete this entire entry)",
      institution: "// TODO — school/college name",
      duration: "// TODO — years",
      score: "// TODO — percentage",
      description: "// TODO — stream / highlights.",
      hash: "7d21b6f"
    }
  ],

  certifications: [
    { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: "2025", url: "#" },
    { name: "Meta Front-End Developer", issuer: "Coursera / Meta", year: "2024", url: "#" },
    { name: "Data Structures & Algorithms", issuer: "GeeksforGeeks", year: "2024", url: "#" },
    { name: "Problem Solving (Intermediate)", issuer: "HackerRank", year: "2023", url: "#" }
  ]
};

/* ========================================================= */
/*  RENDERING                                                  */
/* ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  document.title = `${PORTFOLIO_DATA.name} · Portfolio`;
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderEducation();
  renderCertifications();
  renderContact();
  wireTheme();
  wireNav();
  wireScrollSpy();
  wireReveal();
  wireContactForm();
  loadGithubStats();
  wireHeroCanvas();
  document.getElementById("footerYear").textContent = new Date().getFullYear();
  document.getElementById("footerName").textContent = PORTFOLIO_DATA.name;
  document.getElementById("brandPath").textContent = `~/${PORTFOLIO_DATA.name.toLowerCase().replace(/\s+/g, "-")}`;
});

function iconFor(kind) {
  const icons = {
    github: '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-1.02-.01-1.86-2.78.62-3.37-1.22-3.37-1.22-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.9-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><path d="M6.94 5a2 2 0 1 1-4-.02 2 2 0 0 1 4 .02ZM3.5 8.75h3.9V21H3.5V8.75ZM10.2 8.75h3.74v1.68h.05c.52-.96 1.79-1.98 3.68-1.98 3.94 0 4.67 2.52 4.67 5.8V21h-3.9v-5.85c0-1.4-.03-3.2-1.98-3.2-1.98 0-2.29 1.5-2.29 3.1V21H10.2V8.75Z"/></svg>',
    twitter: '<svg viewBox="0 0 24 24"><path d="M20.3 7.03c.01.18.01.36.01.55 0 5.6-4.26 12.06-12.06 12.06-2.4 0-4.63-.7-6.5-1.9.33.04.66.05 1.01.05 1.98 0 3.8-.67 5.26-1.8-1.86-.03-3.42-1.26-3.96-2.94.26.04.52.07.8.07.38 0 .76-.05 1.11-.14-1.94-.4-3.4-2.1-3.4-4.16v-.05c.57.32 1.23.5 1.92.53a4.15 4.15 0 0 1-1.85-3.46c0-.76.2-1.47.56-2.08a11.8 11.8 0 0 0 8.55 4.33 4.16 4.16 0 0 1 7.08-3.79 8.3 8.3 0 0 0 2.64-1 4.17 4.17 0 0 1-1.83 2.3 8.35 8.35 0 0 0 2.39-.65 8.9 8.9 0 0 1-2.08 2.13Z"/></svg>',
    leetcode: '<svg viewBox="0 0 24 24"><path d="M13.5 2 4.8 11.03c-.6.62-.6 1.32 0 1.94l4.94 5.1c1.14 1.18 3.02 1.18 4.16 0l3.24-3.34a1.4 1.4 0 0 0 0-1.94 1.35 1.35 0 0 0-1.94 0l-3.24 3.34a.6.6 0 0 1-.86 0l-4.94-5.1a.6.6 0 0 1 0-.86L15.24 2Zm5.1 12.9-2.02 2.08a1.35 1.35 0 0 0 0 1.94c.53.55 1.4.55 1.94 0l2.02-2.08a1.4 1.4 0 0 0 0-1.94 1.35 1.35 0 0 0-1.94 0Z"/></svg>',
    external: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4 10 14M6 4H4v16h16v-2"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4V4Zm0 0 8 8 8-8"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 22s7-6.1 7-12A7 7 0 0 0 5 10c0 5.9 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>'
  };
  return icons[kind] || "";
}

function renderHero() {
  document.getElementById("heroName").textContent = PORTFOLIO_DATA.name;
  document.getElementById("heroLocation").textContent = `→ ${PORTFOLIO_DATA.location}`;
  document.getElementById("heroBio").textContent = PORTFOLIO_DATA.bio;
  document.getElementById("resumeBtn").href = PORTFOLIO_DATA.resumeUrl;

  // profile photo card — falls back to initials if no photo is found
  const photoImg = document.getElementById("heroPhoto");
  const photoFallback = document.getElementById("heroPhotoFallback");
  const initials = PORTFOLIO_DATA.name.trim().split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
  photoFallback.textContent = initials;
  photoFallback.style.display = "none";
  photoImg.style.display = "block";
  photoImg.alt = PORTFOLIO_DATA.name;
  photoImg.src = PORTFOLIO_DATA.photoUrl;
  photoImg.addEventListener("error", () => {
    photoImg.style.display = "none";
    photoFallback.style.display = "flex";
  });
  document.getElementById("profileCardName").textContent = PORTFOLIO_DATA.name;
  document.getElementById("profileCardRole").textContent = PORTFOLIO_DATA.role;

  const socialEl = document.getElementById("heroSocial");
  const links = [
    ["github", PORTFOLIO_DATA.social.github],
    ["linkedin", PORTFOLIO_DATA.social.linkedin],
    ["twitter", PORTFOLIO_DATA.social.twitter],
    ["leetcode", PORTFOLIO_DATA.social.leetcode]
  ];
  socialEl.innerHTML = links
    .filter(([, url]) => url)
    .map(([kind, url]) => `<a class="social-link" href="${url}" target="_blank" rel="noopener" aria-label="${kind}">${iconFor(kind)}</a>`)
    .join("");

  typewriter(document.getElementById("heroRole"), PORTFOLIO_DATA.taglineRoles);
}

function typewriter(el, words) {
  let wordIndex = 0, charIndex = 0, deleting = false;
  const tick = () => {
    const word = words[wordIndex];
    if (!deleting) {
      charIndex++;
      el.textContent = word.slice(0, charIndex);
      if (charIndex === word.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      charIndex--;
      el.textContent = word.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(tick, deleting ? 35 : 65);
  };
  tick();
}

function renderAbout() {
  document.getElementById("aboutText").innerHTML = PORTFOLIO_DATA.aboutParagraphs.map(p => `<p>${p}</p>`).join("");
}

function renderSkills() {
  const wrap = document.getElementById("skillsWrap");
  wrap.innerHTML = PORTFOLIO_DATA.skills.map(group => `
    <div class="skill-group">
      <p class="skill-group__title">// ${group.category}</p>
      <div class="skill-tags">
        ${group.items.map(s => `<span class="skill-tag">${s}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

let activeFilter = "all";
function renderProjects() {
  const allTech = Array.from(new Set(PORTFOLIO_DATA.projects.flatMap(p => p.tech))).sort();
  const filterBar = document.getElementById("filterBar");
  filterBar.innerHTML = ["all", ...allTech]
    .map(t => `<button class="filter-chip ${t === "all" ? "active" : ""}" data-filter="${t}">${t === "all" ? "all" : t}</button>`)
    .join("");
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    [...filterBar.children].forEach(c => c.classList.toggle("active", c === btn));
    applyFilter();
  });

  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = PORTFOLIO_DATA.projects.map(p => `
    <article class="project-card reveal" data-tech="${p.tech.join("|")}">
      <div class="project-card__head">
        <span class="project-card__name">${p.name}</span>
        ${p.featured ? '<span class="project-card__featured">featured</span>' : ""}
      </div>
      <p class="project-card__desc">${p.description}</p>
      <div class="project-card__tech">
        ${p.tech.map(t => `<span class="tech-pill">${t}</span>`).join("")}
      </div>
      <div class="project-card__links">
        ${p.github ? `<a class="card-link" href="${p.github}" target="_blank" rel="noopener">${iconFor("github")} Code</a>` : ""}
        ${p.live ? `<a class="card-link" href="${p.live}" target="_blank" rel="noopener">${iconFor("external")} Live</a>` : ""}
      </div>
    </article>
  `).join("");
}

function applyFilter() {
  document.querySelectorAll(".project-card").forEach(card => {
    const techs = card.dataset.tech.split("|");
    const show = activeFilter === "all" || techs.includes(activeFilter);
    card.classList.toggle("hide", !show);
  });
}

function renderEducation() {
  const log = document.getElementById("educationLog");
  log.innerHTML = PORTFOLIO_DATA.education.map(ed => `
    <div class="log-entry reveal">
      <p class="log-entry__meta"><span class="log-entry__hash">#${ed.hash}</span><span>${ed.duration}</span></p>
      <p class="log-entry__title">${ed.degree}</p>
      <p class="log-entry__sub">${ed.institution} — ${ed.score}</p>
      <p class="log-entry__desc">${ed.description}</p>
    </div>
  `).join("");
}

function renderCertifications() {
  const grid = document.getElementById("certsGrid");
  grid.innerHTML = PORTFOLIO_DATA.certifications.map(c => `
    <a class="cert-card reveal" href="${c.url}" target="_blank" rel="noopener">
      <span class="cert-card__badge">${c.issuer.slice(0,1)}</span>
      <span>
        <p class="cert-card__name">${c.name}</p>
        <p class="cert-card__meta">${c.issuer} · ${c.year}</p>
      </span>
    </a>
  `).join("");
}

function renderContact() {
  const list = document.getElementById("contactList");
  const rows = [
    ["mail", `mailto:${PORTFOLIO_DATA.email}`, PORTFOLIO_DATA.email],
    ["pin", null, PORTFOLIO_DATA.location],
    ["github", PORTFOLIO_DATA.social.github, "GitHub"],
    ["linkedin", PORTFOLIO_DATA.social.linkedin, "LinkedIn"]
  ];
  list.innerHTML = rows
    .filter(([, , text]) => text)
    .map(([kind, url, text]) => url
      ? `<li><a href="${url}" target="_blank" rel="noopener">${iconFor(kind)} ${text}</a></li>`
      : `<li><a href="#" onclick="return false;" style="cursor:default;">${iconFor(kind)} ${text}</a></li>`
    ).join("");
}

/* ========================================================= */
/*  GITHUB API INTEGRATION                                     */
/* ========================================================= */
async function loadGithubStats() {
  const username = PORTFOLIO_DATA.githubUsername;
  const grid = document.getElementById("statsGrid");
  if (!username) return;
  try {
    const userRes = await fetch(`https://api.github.com/users/${username}`);
    if (!userRes.ok) throw new Error("user fetch failed");
    const user = await userRes.json();

    const reposRes = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`);
    const repos = reposRes.ok ? await reposRes.json() : [];
    const totalStars = Array.isArray(repos) ? repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0) : 0;
    const yearsOnGithub = Math.max(1, new Date().getFullYear() - new Date(user.created_at).getFullYear());

    const stats = [
      [user.public_repos ?? "—", "repos"],
      [user.followers ?? "—", "followers"],
      [totalStars, "stars earned"],
      [yearsOnGithub, "years on GitHub"]
    ];
    grid.innerHTML = stats.map(([num, label]) => `
      <div class="stat-card"><span class="stat-num">${num}</span><span class="stat-label">${label}</span></div>
    `).join("");
  } catch (err) {
    grid.innerHTML = `<div class="stat-card" style="grid-column:1/-1;"><span class="stat-label">GitHub stats unavailable right now — check back shortly.</span></div>`;
  }
}

/* ========================================================= */
/*  HERO BACKGROUND: floating geometric shapes                 */
/* ========================================================= */
function wireHeroCanvas() {
  const container = document.getElementById("heroShapes");
  if (!container) return;
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const shapeTypes = ["circle", "square", "triangle", "hex"];
  const colorVars = ["--hero-a", "--hero-b", "--hero-c", "--hero-d"];
  const styles = getComputedStyle(document.documentElement);
  const colors = colorVars.map(v => styles.getPropertyValue(v).trim());

  const SHAPE_COUNT = 16;
  const frag = document.createDocumentFragment();

  for (let i = 0; i < SHAPE_COUNT; i++) {
    const el = document.createElement("span");
    const type = shapeTypes[i % shapeTypes.length];
    const color = colors[i % colors.length];
    const size = Math.round(24 + Math.random() * 60); // 24–84px
    const top = Math.random() * 100;
    const left = Math.random() * 100;
    const driftX = Math.round((Math.random() - 0.5) * 140); // px
    const driftY = Math.round((Math.random() - 0.5) * 140);
    const floatDur = (10 + Math.random() * 12).toFixed(1); // 10–22s
    const spinDur = (18 + Math.random() * 22).toFixed(1); // 18–40s
    const delay = (Math.random() * -20).toFixed(1);
    const opacity = (0.28 + Math.random() * 0.34).toFixed(2);

    el.className = `float-shape float-shape--${type}`;
    el.style.top = `${top}%`;
    el.style.left = `${left}%`;
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.background = color;
    el.style.opacity = opacity;
    el.style.setProperty("--driftX", `${driftX}px`);
    el.style.setProperty("--driftY", `${driftY}px`);
    el.style.animationDuration = `${floatDur}s, ${spinDur}s`;
    el.style.animationDelay = `${delay}s, ${delay}s`;

    frag.appendChild(el);
  }
  container.appendChild(frag);

  if (reduceMotion) return; // shapes render statically, no motion

  // gentle parallax: shapes drift slightly toward/away from the cursor
  const hero = document.getElementById("hero");
  if (!hero) return;
  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    container.style.transform = `translate(${px * -14}px, ${py * -14}px)`;
  });
  hero.addEventListener("mouseleave", () => {
    container.style.transform = "translate(0,0)";
  });
}

/* ========================================================= */
/*  THEME TOGGLE                                                */
/* ========================================================= */
function wireTheme() {
  const root = document.documentElement;
  const sun = document.getElementById("iconSun");
  const moon = document.getElementById("iconMoon");

  // Default to visitor's OS preference; falls back to dark.
  // NOTE: once deployed on your own domain (outside this preview),
  // you can persist the choice with localStorage.setItem('theme', theme).
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  let theme = prefersLight ? "light" : "dark";
  applyTheme(theme);

  document.getElementById("themeToggle").addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    applyTheme(theme);
  });

  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    sun.style.display = t === "dark" ? "block" : "none";
    moon.style.display = t === "dark" ? "none" : "block";
  }
}

/* ========================================================= */
/*  NAV: mobile menu + active tab highlight                    */
/* ========================================================= */
function wireNav() {
  const hamburger = document.getElementById("hamburger");
  const mobileNav = document.getElementById("mobileNav");
  hamburger.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(open));
  });
  mobileNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  }));
}

function wireScrollSpy() {
  const sections = ["about", "skills", "projects", "education", "certifications", "contact"];
  const tabs = document.querySelectorAll(".tab");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        tabs.forEach(t => t.classList.toggle("active", t.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

/* ========================================================= */
/*  SCROLL REVEAL                                               */
/* ========================================================= */
function wireReveal() {
  document.querySelectorAll(".about__grid, .skills__wrap, .certs__grid, .contact__grid").forEach(el => el.classList.add("reveal"));
  const revealEls = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
}

/* ========================================================= */
/*  CONTACT FORM                                                */
/*  Uses Formspree (https://formspree.io) — free tier, no       */
/*  backend needed. Replace YOUR_FORM_ID below with your own    */
/*  ID after creating a free form at formspree.io.               */
/*  Falls back to a mailto link if the request fails.            */
/* ========================================================= */
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

function wireContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const submitBtn = document.getElementById("cfSubmit");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);

    if (FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
      const mailto = `mailto:${PORTFOLIO_DATA.email}?subject=${encodeURIComponent("Portfolio contact from " + data.get("name"))}&body=${encodeURIComponent(data.get("message") + "\n\n— " + data.get("name") + " (" + data.get("email") + ")")}`;
      window.location.href = mailto;
      status.textContent = "// Formspree not configured — opening your email client instead.";
      status.className = "form-status";
      return;
    }

    submitBtn.textContent = "sending…";
    status.textContent = "";
    status.className = "form-status";
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data
      });
      if (res.ok) {
        status.textContent = "✓ message sent — thanks! I'll reply soon.";
        status.className = "form-status ok";
        form.reset();
      } else {
        throw new Error("send failed");
      }
    } catch (err) {
      status.textContent = "✗ something went wrong — email me directly instead.";
      status.className = "form-status err";
    } finally {
      submitBtn.textContent = "send_message()";
    }
  });
}
