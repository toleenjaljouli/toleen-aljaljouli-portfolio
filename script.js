/* ==========================================================================
   Toleen Al-Jaljouli — Portfolio Interactions & Data
   ========================================================================== */

/* ---------- Experience Data ---------- */
const experience = [
  {
    company: "Manageperts – Business Development & Consultancy",
    role: "Business Development & Operations",
    period: "Sep 2025 – Present",
    type: "Current",
    description:
      "Responsible for business development and consultancy activities supporting organizational growth. My work spans sales strategy, client relationship management, marketing coordination, and training operations, bridging business development with day-to-day operational execution.",
    responsibilities: [
      "Business Development & Client Relationship Management — managing leads, client communication, and follow-up activities.",
      "Sales Strategy & Lead Generation — conducting market and competitor research to support B2B prospect research and client acquisition.",
      "Marketing Campaign Planning & Coordination — preparing proposals, course profiles, contracts, and business documents; supporting marketing content and promotional materials.",
      "Training Programs Coordination — organizing training activities with clients and trainers.",
      "Partnership Development & Corporate Communication — supporting institutional relations and professional client engagement.",
      "Business Growth & Operational Support — maintaining lead data and operational records to support structured business growth.",
    ],
  },
  {
    company: "Al-Furqan Engineering Company",
    role: "Customer Service & Administrative Assistant",
    period: "2024 – 2025",
    type: "Part-time",
    description:
      "Supported daily office operations, customer service, and administrative coordination, including customer inquiries, appointment scheduling, payment recording, and administrative record maintenance.",
    responsibilities: [
      "Customer Service & Client Engagement — handling customer inquiries and follow-ups.",
      "Operations Coordination — managing appointments, interview scheduling, and daily office operations.",
      "Administrative Records — recording payments and maintaining documentation.",
    ],
  },
];

/* ---------- Competency Categories ---------- */
const competencyCategories = [
  {
    category: "Business Development & Strategy",
    items: [
      {
        title: "Business Development",
        desc: "Strategic planning, lead generation, and B2B business growth initiatives.",
      },
      {
        title: "Partnership Coordination",
        desc: "Institutional relations, partnership development, and stakeholder communication.",
      },
    ],
  },
  {
    category: "Sales & Client Relationship Management",
    items: [
      {
        title: "Sales & Lead Generation",
        desc: "Sales strategy development, prospect research, and client acquisition.",
      },
      {
        title: "Client Relationship Management",
        desc: "Corporate communication, client engagement, and professional follow-up.",
      },
    ],
  },
  {
    category: "Marketing & Digital Marketing",
    items: [
      {
        title: "Marketing Strategy",
        desc: "Campaign planning, promotional content, and brand visibility support.",
      },
      {
        title: "Corporate Communication",
        desc: "Professional correspondence, proposal writing, and business documentation.",
      },
    ],
  },
  {
    category: "Training Programs & Operations Management",
    items: [
      {
        title: "Training Operations",
        desc: "Training program scheduling, trainer coordination, and session delivery support.",
      },
      {
        title: "Project Coordination",
        desc: "Training program coordination, operational records, and project execution.",
      },
    ],
  },
  {
    category: "Business Operations & Coordination",
    items: [
      {
        title: "Reporting & Performance Tracking",
        desc: "Sales performance tracking, lead data maintenance, and operational reporting.",
      },
    ],
  },
];

/* ---------- Render Experience ---------- */
function renderExperience() {
  const container = document.getElementById("timeline");
  container.innerHTML = experience
    .map(
      (job) => `
      <article class="timeline-item">
        <div class="timeline-badge">${job.type.charAt(0)}</div>
        <div class="timeline-content">
          <div class="job-meta">
            <span class="job-company">${job.company}</span>
            <span class="job-period">${job.period}</span>
          </div>
          <h3>${job.role}</h3>
          <p class="job-description">${job.description}</p>
          <ul class="job-responsibilities">
            ${job.responsibilities.map((r) => `<li>${r}</li>`).join("")}
          </ul>
        </div>
      </article>
    `
    )
    .join("");
}

/* ---------- Render Competencies (grouped by category) ---------- */
function renderCompetencies() {
  const container = document.getElementById("competencies-grid");
  container.innerHTML = competencyCategories
    .map(
      (cat) => `
      <div class="competency-category">
        <h3 class="competency-category-title">${cat.category}</h3>
        <div class="competency-category-grid">
          ${cat.items
            .map(
              (c) => `
              <article class="competency-card">
                <h4>${c.title}</h4>
                <p>${c.desc}</p>
              </article>
            `
            )
            .join("")}
        </div>
      </div>
    `
    )
    .join("");
}

/* ---------- Mobile Menu ---------- */
function setupMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const nav = document.querySelector(".nav-list");

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen);
  });

  document.querySelectorAll(".nav-list a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- Active Nav Link on Scroll ---------- */
function setupScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-list a");

  window.addEventListener("scroll", () => {
    let current = "";
    const scrollY = window.pageYOffset;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

/* ---------- Footer Year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Initialize ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderExperience();
  renderCompetencies();
  setupMobileMenu();
  setupScrollSpy();
});
