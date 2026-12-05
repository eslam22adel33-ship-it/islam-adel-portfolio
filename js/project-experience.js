/* =====================================================
   ISLAM ADEL — PROJECT EXPERIENCE
   Project covers + case study modal + image gallery
===================================================== */

(() => {
  const grid = document.getElementById("projectsGrid");

  if (!grid || typeof PROJECTS === "undefined") return;

  const escapeHTML = (value = "") =>
    String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#039;",
        })[char],
    );

  const modal = document.createElement("div");
  modal.className = "case-modal";
  modal.id = "caseModal";
  modal.setAttribute("aria-hidden", "true");

  modal.innerHTML = `
    <div class="case-modal-backdrop" data-close-case></div>
    <article class="case-modal-panel" role="dialog"
      aria-modal="true" aria-labelledby="caseTitle">
      <button class="case-close" type="button"
        aria-label="Close project details" data-close-case>×</button>
      <div id="caseContent"></div>
    </article>
  `;

  document.body.appendChild(modal);

  const content = modal.querySelector("#caseContent");

  function openCase(project) {
    const gallery = (project.gallery || []).filter(Boolean);

    content.innerHTML = `
      <span class="case-eyebrow">PROJECT CASE STUDY</span>
      <h2 id="caseTitle">${escapeHTML(project.title)}</h2>
      <p class="case-type">${escapeHTML(project.type || "")}</p>

      <div class="case-cover">
        <img src="${escapeHTML(project.cover || "")}"
          alt="${escapeHTML(project.title)} preview"
          onerror="this.parentElement.classList.add('image-missing'); this.remove();">
        <span class="case-cover-fallback">${escapeHTML(project.title)}</span>
      </div>

      <div class="case-overview">
        <div>
          <span>MY ROLE</span>
          <strong>${escapeHTML(project.role || "Developer")}</strong>
        </div>
        <div>
          <span>MAIN FOCUS</span>
          <strong>${escapeHTML(project.focus || "Development")}</strong>
        </div>
        <div>
          <span>STATUS</span>
          <strong>${escapeHTML(project.status || "Project")}</strong>
        </div>
      </div>

      <section class="case-section">
        <h3>Overview</h3>
        <p>${escapeHTML(project.description || "")}</p>
      </section>

      <section class="case-section">
        <h3>The Problem</h3>
        <p>${escapeHTML(project.problem || "")}</p>
      </section>

      <section class="case-section">
        <h3>The Solution</h3>
        <p>${escapeHTML(project.solution || "")}</p>
      </section>

      <section class="case-section">
        <h3>Key Features</h3>
        <ul class="case-features">
          ${(project.features || [])
            .map((feature) => `<li>${escapeHTML(feature)}</li>`)
            .join("")}
        </ul>
      </section>

      <section class="case-section">
        <h3>Technologies</h3>
        <div class="case-stack">
          ${(project.stack || [])
            .map((item) => `<span>${escapeHTML(item)}</span>`)
            .join("")}
        </div>
      </section>

      ${
        gallery.length
          ? `
        <section class="case-section">
          <h3>Project Gallery</h3>
          <div class="case-gallery">
            ${gallery
              .map(
                (src, index) => `
              <img src="${escapeHTML(src)}"
                alt="${escapeHTML(project.title)} screenshot ${index + 1}"
                loading="lazy"
                onerror="this.style.display='none'">
            `,
              )
              .join("")}
          </div>
        </section>
      `
          : ""
      }

      <div class="case-actions">
        ${
          project.links?.github
            ? `
          <a href="${escapeHTML(project.links.github)}"
             target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>
        `
            : ""
        }
        ${
          project.links?.demo
            ? `
          <a href="${escapeHTML(project.links.demo)}"
             target="_blank" rel="noopener noreferrer">Live Demo ↗</a>
        `
            : ""
        }
      </div>
    `;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("case-modal-open");
    modal.querySelector(".case-close").focus();
  }

  function closeCase() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("case-modal-open");
  }

  function enhanceCards() {
    const cards = grid.querySelectorAll(".project-card");

    cards.forEach((card) => {
      if (card.dataset.caseEnhanced === "true") return;

      const heading = card.querySelector("h2, h3, h4");
      if (!heading) return;

      const project = PROJECTS.find(
        (item) => item.title.trim() === heading.textContent.trim(),
      );

      if (!project) return;

      card.dataset.caseEnhanced = "true";

      const cover = document.createElement("div");
      cover.className = "project-cover";

      const image = document.createElement("img");
      image.src = project.cover || "";
      image.alt = `${project.title} preview`;
      image.loading = "lazy";

      image.onerror = () => {
        cover.classList.add("image-missing");
        image.remove();
      };

      const fallback = document.createElement("span");
      fallback.textContent = project.title;

      cover.append(image, fallback);
      card.prepend(cover);

      const detailsButton = document.createElement("button");
      detailsButton.type = "button";
      detailsButton.className = "project-case-button";
      detailsButton.textContent = "Explore Case Study ↗";
      detailsButton.addEventListener("click", () => openCase(project));

      card.appendChild(detailsButton);
    });
  }

  grid.addEventListener("click", (event) => {
    if (event.target.closest("[data-open-case]")) {
      const id = event.target.closest("[data-open-case]").dataset.openCase;
      const project = PROJECTS.find((item) => item.id === id);
      if (project) openCase(project);
    }
  });

  modal.addEventListener("click", (event) => {
    if (event.target.closest("[data-close-case]")) closeCase();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeCase();
    }
  });

  const observer = new MutationObserver(enhanceCards);
  observer.observe(grid, { childList: true, subtree: true });

  enhanceCards();
})();
