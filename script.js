/**
 * SHIMELIS REGASSA | PORTFOLIO INTERACTION ENGINE
 * - Dynamic Typing
 * - Interactive Developer Terminal
 * - Ambient Mesh Canvas
 * - Project Filter System & Architectural Modals
 * - Active Scroll Spy & Mobile Navigation
 * - Clipboard Toast Notifications
 */

// --- 1. DYNAMIC TYPING EFFECT ---
const phrases = [
  "Competitive Programmer & DSA Specialist",
  "Full-Stack Web & Systems Developer",
  "Computer Science & Engineering Student @ ASTU",
  "Algorithmic Problem Solver (O(N log N))",
  "Clean Code & Resilient Architecture Enthusiast"
];

let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;
const typingDelay = 80;
const deletingDelay = 40;
const pauseDelay = 1800;

function handleTyping() {
  const typedEl = document.getElementById("typed");
  if (!typedEl) return;

  const currentPhrase = phrases[phraseIdx];

  if (!isDeleting) {
    typedEl.textContent = currentPhrase.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === currentPhrase.length) {
      isDeleting = true;
      setTimeout(handleTyping, pauseDelay);
      return;
    }
  } else {
    typedEl.textContent = currentPhrase.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }

  setTimeout(handleTyping, isDeleting ? deletingDelay : typingDelay);
}

// --- 2. AMBIENT PARTICLE MESH CANVAS ---
function initAmbientCanvas() {
  const canvas = document.getElementById("ambient-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particleCount = Math.min(width > 768 ? 45 : 20, 50);
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.8 + 0.8,
      color: Math.random() > 0.5 ? "rgba(127, 119, 221, " : "rgba(56, 189, 248, "
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.18;
          ctx.strokeStyle = `rgba(127, 119, 221, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw particles
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color + "0.65)";
      ctx.fill();
    });

    requestAnimationFrame(render);
  }

  render();
}

// --- 3. INTERACTIVE DEVELOPER CLI TERMINAL ---
const terminalHistory = [];
let historyIndex = -1;

const CLI_COMMANDS = {
  help: () => `
<div class="term-line term-output-res">
  <strong>Available CLI Commands:</strong><br>
  &nbsp;&nbsp;<span class="term-cmd-highlight">whoami</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Display developer bio & academic profile<br>
  &nbsp;&nbsp;<span class="term-cmd-highlight">skills</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Technical skills and algorithmic stack<br>
  &nbsp;&nbsp;<span class="term-cmd-highlight">projects</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Inspect flagship & featured systems<br>
  &nbsp;&nbsp;<span class="term-cmd-highlight">cp</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Competitive programming profiles and ratings<br>
  &nbsp;&nbsp;<span class="term-cmd-highlight">solve</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Run simulated algorithmic test suite in C++<br>
  &nbsp;&nbsp;<span class="term-cmd-highlight">contact</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Direct reach-out channels (Email, Telegram)<br>
  &nbsp;&nbsp;<span class="term-cmd-highlight">clear</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Clear the terminal window
</div>`,

  whoami: () => `
<div class="term-line term-output-res">
  <strong>Shimelis Regassa</strong><br>
  &bull; University: Adama Science and Technology University (ASTU)<br>
  &bull; Program: B.Sc. in Computer Science and Engineering (3rd Year)<br>
  &bull; Focus: Competitive Programming, Discrete Algorithms & Full-Stack Systems<br>
  &bull; Location: Adama, Ethiopia &middot; Open to remote & on-site software roles
</div>`,

  skills: () => `
<div class="term-line term-output-res">
  <strong>Languages:</strong> Python 3, JavaScript (ES6+), Java (OOP &amp; Swing), C++, SQL, HTML5/CSS3<br>
  <strong>Algorithms (From GitHub Solved Tags):</strong> Sliding Window, Two Pointers, Prefix Sum, Monotonic Stack, Backtracking, Dynamic Programming, Binary Search &amp; Union-Find<br>
  <strong>Frontend &amp; Web:</strong> HTML5, CSS3 (Flexbox/Grid), Vanilla JS, React / TypeScript, LocalStorage<br>
  <strong>Backend &amp; DB:</strong> Node.js, Express.js, RESTful APIs, SQLite &amp; Relational Schemas
</div>`,

  projects: () => `
<div class="term-line term-output-res">
  <strong>0. EthioAgri — National Agricultural Trade &amp; Advisory Portal (LIVE)</strong><br>
  &nbsp;&nbsp;&bull; Live URL: <a href="https://ethioagri-web.vercel.app" target="_blank" style="color:#34d399">https://ethioagri-web.vercel.app</a><br>
  &nbsp;&nbsp;&bull; Repos: <a href="https://github.com/ShimelisRegassa/ethioagri-web" target="_blank" style="color:#38bdf8">ethioagri-web</a> &amp; <a href="https://github.com/ShimelisRegassa/ethioagri-api" target="_blank" style="color:#38bdf8">ethioagri-api</a><br>
  &nbsp;&nbsp;&bull; Stack: Next.js 15, NestJS, PostgreSQL, TypeScript, Tailwind CSS, EN/OM/AM<br><br>
  <strong>1. Mo'ata Zewude Furniture &amp; Workshop OS (v2.4)</strong><br>
  &nbsp;&nbsp;&bull; Repo: <a href="https://github.com/ShimelisRegassa/Carpenter-platform" target="_blank" style="color:#38bdf8">github.com/ShimelisRegassa/Carpenter-platform</a><br>
  &nbsp;&nbsp;&bull; Stack: Node.js, Express, SQLite, Vanilla JS, Trilingual EN/OM/AM<br><br>
  <strong>2. Student Directory — Academic Roster App</strong><br>
  &nbsp;&nbsp;&bull; Repo: <a href="https://github.com/ShimelisRegassa/Student-Directory" target="_blank" style="color:#38bdf8">github.com/ShimelisRegassa/Student-Directory</a><br>
  &nbsp;&nbsp;&bull; Stack: HTML5, CSS3 Flexbox, ES6+ JS, LocalStorage, XSS Sanitization<br><br>
  <strong>3. AgroDigital Platform</strong><br>
  &nbsp;&nbsp;&bull; Repo: <a href="https://github.com/ShimelisRegassa/Digital-Agriculture" target="_blank" style="color:#38bdf8">github.com/ShimelisRegassa/Digital-Agriculture</a><br>
  &nbsp;&nbsp;&bull; Highlights: 8 offline-first agricultural modules for farmers.<br><br>
  <strong>4. CP Practice Vaults (LeetCode + Codeforces + ASTU CP)</strong><br>
  &nbsp;&nbsp;&bull; 480+ archived solutions in Python &amp; Java across 3 GitHub repositories.
</div>`,

  cp: () => `
<div class="term-line term-output-res">
  <strong>Competitive Programming Handles &amp; GitHub Status:</strong><br>
  &bull; Codeforces:&nbsp;&nbsp;<a href="https://codeforces.com/profile/shime" target="_blank" style="color:#60a5fa">@shime</a> (285+ solutions on GitHub)<br>
  &bull; LeetCode:&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://leetcode.com/u/shimexR/" target="_blank" style="color:#fbbf24">@shimexR</a> (153+ solved: 79 Easy, 69 Med, 5 Hard)<br>
  &bull; HackerRank:&nbsp;&nbsp;<a href="https://www.hackerrank.com/profile/shimelisregassa6" target="_blank" style="color:#34d399">@shimelisregassa6</a><br>
  &bull; Top Tags:&nbsp;&nbsp;&nbsp;&nbsp;Sliding Window, Two Pointers, Prefix Sum, Monotonic Stack, DP, Backtracking
</div>`,

  solve: () => `
<div class="term-line term-success">
  [PYTHON] Running python3 sliding_window_test.py...<br>
  [RUNNER] Executing Test Cases:<br>
  &nbsp;&nbsp;&check; Test Case #1 (Sliding Window, N=10^5): PASSED [12ms]<br>
  &nbsp;&nbsp;&check; Test Case #2 (Prefix Sum + HashMap): PASSED [9ms]<br>
  &nbsp;&nbsp;&check; Test Case #3 (Monotonic Stack Edge Cases): PASSED [4ms]<br>
  <strong>&gt;&gt; VERDICT: ACCEPTED (AC) 🟢 | Time: O(N) | Memory: Optimal</strong>
</div>`,

  contact: () => `
<div class="term-line term-output-res">
  &bull; Email:&nbsp;&nbsp;&nbsp;&nbsp;<a href="mailto:shimelisregassa6@gmail.com" style="color:#38bdf8">shimelisregassa6@gmail.com</a><br>
  &bull; Telegram:&nbsp;<a href="https://t.me/Redeemed2334" target="_blank" style="color:#38bdf8">@Redeemed2334</a><br>
  &bull; LinkedIn:&nbsp;<a href="https://www.linkedin.com/in/shimelis-regassa-8391563b1/" target="_blank" style="color:#38bdf8">shimelis-regassa</a><br>
  &bull; GitHub:&nbsp;&nbsp;&nbsp;<a href="https://github.com/ShimelisRegassa" target="_blank" style="color:#38bdf8">github.com/ShimelisRegassa</a>
</div>`,

  clear: () => "CLEAR"
};

function runCommand(cmdString) {
  const terminalBody = document.getElementById("terminalOutput");
  const cleanCmd = cmdString.trim().toLowerCase();

  if (!cleanCmd) return;

  // Append user input
  const inputLine = document.createElement("div");
  inputLine.className = "term-line";
  inputLine.innerHTML = `<span class="term-prompt">shimelis@astu:~$</span> <span class="term-output-cmd">${escapeHTML(cmdString)}</span>`;
  terminalBody.appendChild(inputLine);

  terminalHistory.push(cmdString);
  historyIndex = terminalHistory.length;

  if (cleanCmd === "clear") {
    clearTerminal();
    return;
  }

  const handler = CLI_COMMANDS[cleanCmd];
  const responseLine = document.createElement("div");

  if (handler) {
    responseLine.innerHTML = handler();
  } else {
    responseLine.className = "term-line term-error";
    responseLine.innerHTML = `command not found: <code>${escapeHTML(cmdString)}</code>. Type <span class="term-cmd-highlight">help</span> for valid commands.`;
  }

  terminalBody.appendChild(responseLine);
  terminalBody.scrollTop = terminalBody.scrollHeight;
}

function clearTerminal() {
  const terminalBody = document.getElementById("terminalOutput");
  if (terminalBody) {
    terminalBody.innerHTML = `
      <div class="term-line welcome-text"><span>Terminal cleared. Shell ready.</span></div>
      <div class="term-line text-muted"><span>Type <code class="term-cmd-highlight">help</code> to see command list.</span></div>
    `;
  }
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, tag => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[tag] || tag));
}

// --- 4. PROJECT FILTER ENGINE ---
function initProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        const categories = card.getAttribute("data-category") || "";
        if (filterValue === "all" || categories.includes(filterValue)) {
          card.style.display = "flex";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 50);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(15px)";
          setTimeout(() => {
            card.style.display = "none";
          }, 250);
        }
      });
    });
  });
}

// --- 5. PROJECT ARCHITECTURE MODAL VIEWER ---
const PROJECT_MODAL_DETAILS = {
  ethioagri: {
    title: "EthioAgri — National Agricultural Trade & Advisory Portal",
    sub: "Full-Stack Agricultural Commerce, Advisory & Logistics Platform",
    overview: "Live at https://ethioagri-web.vercel.app (API hosted on Railway at https://ethioagri-api-production-d6a1e672.up.railway.app). Built to connect Ethiopian farmers directly with verified buyers, cooperatives, transport fleets, warehouses, machinery providers, and agronomists.",
    architecture: [
      "Frontend & Localization: Next.js 15 App Router with full English, Afaan Oromoo (OM), and Amharic (AM) runtime translation across 28 routes.",
      "Backend & Database: NestJS modular REST API backed by PostgreSQL with Zod validation, JWT + HTTP-only refresh cookie rotation, MFA, and multi-role RBAC.",
      "End-to-End Trade & Logistics: Marketplace listings, counter-offers, delivery arrangements (buyer-arranged, seller-arranged, or platform-assisted transport), and cooperative bulk aggregation.",
      "Secure Media & AI Agronomy: Signed/authenticated Cloudinary uploads for receipts and verification documents, plus a multilingual crop advisory & symptom-checking AI assistant with consultant escalation."
    ]
  },
  carpenter: {
    title: "Mo'ata Zewude Furniture & Workshop OS (v2.4)",
    sub: "Full-Stack Enterprise Operating System & Client Portal",
    overview: "Built to digitize operations for an artisanal woodworking manufacturer, strictly adhering to the Software Requirements Specification v2.4 and Ethiopia PDP Proclamation 1321/2024.",
    architecture: [
      "Trilingual Localization Engine (i18n): Real-time dynamic switching between English, Afaan Oromoo (OM), and Amharic (አማርኛ) across all interfaces.",
      "Indicative Takeoff & Pricing Estimator: Millimeter-precise algorithmic calculation combining timber volume, joinery complexity, Blum hardware, and VAT 15%.",
      "Ethiopian Payment Rails: Native workflows for telebirr, CBE Birr, Awash Birr, and Chapa.",
      "Quarantined Receipt Storage (AC-05, AC-44): Deposition screenshots scanned with SHA-256 cryptographic content hashes before finance staff verification.",
      "Separation of Duties (AC-48): Quotes creators cannot approve payments; receipts verify against bank ledgers.",
      "Audio/Video Testimonial Hub: Waveform audio playback, captioned videos, and verified Fayda ID client reviews."
    ]
  },
  agro: {
    title: "AgroDigital — Precision Agriculture Platform",
    sub: "Client-Side Progressive Agricultural Web Application",
    overview: "Engineered to empower local farmers with accessible agronomy tools, market price discovery, and transport dispatch without requiring continuous internet connectivity.",
    architecture: [
      "Offline-First Architecture: Zero-dependency state machine persisted entirely inside localStorage.",
      "Crop Advisor Engine: Rule-based soil type and rainfall matching recommendations.",
      "Market Index Tracker: Dynamic pricing comparison across regional agricultural trading hubs.",
      "Farm Diary & Logistics: Per-farmer inventory and tractor/truck transport dispatch request tracker."
    ]
  }
};

function openProjectModal(key) {
  const modal = document.getElementById("projectModal");
  const modalContainer = document.getElementById("modalDynamicContent");
  const data = PROJECT_MODAL_DETAILS[key];

  if (!modal || !modalContainer || !data) return;

  modalContainer.innerHTML = `
    <div class="modal-header">
      <h3>${data.title}</h3>
      <div class="modal-sub">${data.sub}</div>
    </div>
    <div class="modal-body">
      <div class="modal-section-title">System Overview</div>
      <p class="modal-text">${data.overview}</p>
      
      <div class="modal-section-title">Core Engineering &amp; Architectural Highlights</div>
      <ul class="modal-specs-list">
        ${data.architecture.map(item => `<li><i class="ti ti-check"></i><span>${item}</span></li>`).join("")}
      </ul>
    </div>
  `;

  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  if (modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "auto";
  }
}

// Close modal on outside click
window.addEventListener("click", e => {
  const modal = document.getElementById("projectModal");
  if (e.target === modal) {
    closeProjectModal();
  }
});

// --- 6. CLIPBOARD & TOAST SYSTEM ---
function copyText(text, successMsg) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(successMsg || "Copied to clipboard!");
  }).catch(() => {
    showToast("Copy failed, please copy manually.");
  });
}

function copyManifest() {
  const manifestData = {
    name: "Shimelis Regassa",
    institution: "Adama Science & Technology University (ASTU)",
    department: "Computer Science & Engineering",
    github: "github.com/ShimelisRegassa (13 Repos)",
    primaryLanguages: ["Python", "JavaScript (ES6+)", "Java", "C++"],
    problemSolving: {
      leetcodeSolved: "153+ (79 Easy, 69 Med, 5 Hard)",
      codeforcesSolutions: "285+ Archived Solutions",
      masteredPatterns: ["Sliding Window", "Two Pointers", "Prefix Sum", "Monotonic Stack", "DP"]
    },
    status: "Ready to build & solve problems"
  };
  copyText(JSON.stringify(manifestData, null, 2), "Manifest JSON copied to clipboard!");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}

// --- 7. CONTACT FORM SUBMISSION ---
function handleContactSubmit(e) {
  e.preventDefault();
  const name = document.getElementById("contactName").value;
  showToast(`Thank you, ${name}! Your message has been prepared.`);
  e.target.reset();
}

// --- 8. ACTIVE NAVIGATION SPY & MOBILE MENU ---
function initNavigation() {
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener("click", () => {
      hamburgerBtn.classList.toggle("open");
      mobileMenu.classList.toggle("open");
    });

    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        hamburgerBtn.classList.remove("open");
        mobileMenu.classList.remove("open");
      });
    });
  }

  // Scroll Spy for Nav Highlighting
  const sections = document.querySelectorAll("section[id]");

  function updateActiveNav() {
    const scrollPos = window.scrollY + 140;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("data-section") === id) {
            link.classList.add("active");
          }
        });
        mobileLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("data-section") === id) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav);
  updateActiveNav();
}

// --- 9. TERMINAL INPUT LISTENER ---
function initTerminal() {
  const terminalInput = document.getElementById("terminalInput");
  if (!terminalInput) return;

  terminalInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      const cmd = terminalInput.value;
      terminalInput.value = "";
      runCommand(cmd);
    } else if (e.key === "ArrowUp") {
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = terminalHistory[historyIndex] || "";
      }
      e.preventDefault();
    } else if (e.key === "ArrowDown") {
      if (historyIndex < terminalHistory.length - 1) {
        historyIndex++;
        terminalInput.value = terminalHistory[historyIndex] || "";
      } else {
        historyIndex = terminalHistory.length;
        terminalInput.value = "";
      }
      e.preventDefault();
    }
  });
}

// --- 10. INITIALIZATION ON DOM READY ---
document.addEventListener("DOMContentLoaded", () => {
  handleTyping();
  initAmbientCanvas();
  initNavigation();
  initProjectFilters();
  initTerminal();
});
