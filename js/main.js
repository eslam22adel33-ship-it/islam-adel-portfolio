/* =========================================================
   Islam Adel Portfolio
   Main JavaScript
========================================================= */

var LINKS = {
  email: "eslam22adel33@gmail.com",
  linkedin: "",
  github: "https://github.com/eslam22adel33-ship-it",
  cv: "",
  repo1: "",
  demo1: "",
  repo2: "",
  demo2: "",
};

/* =========================================================
   LINKS
========================================================= */

(function () {
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var v = LINKS[a.getAttribute("data-link")];

    if (v) {
      a.href = a.getAttribute("data-link") === "email" ? "mailto:" + v : v;

      if (a.getAttribute("data-link") !== "email") {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }

      a.removeAttribute("aria-disabled");
      a.removeAttribute("title");
    } else {
      a.removeAttribute("href");
      a.setAttribute("aria-disabled", "true");
      a.title = "Link coming soon";
    }
  });
})();

/* =========================================================
   MOBILE MENU
========================================================= */

(function () {
  var menu = document.getElementById("menu");
  var list = document.getElementById("navlist");

  if (!menu || !list) return;

  menu.addEventListener("click", function () {
    var open = list.classList.toggle("open");

    menu.setAttribute("aria-expanded", String(open));
  });

  list.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      list.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    }
  });
})();

/* =========================================================
   SCROLL REVEAL
========================================================= */

(function () {
  var items = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      },
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("in");
    });
  }
})();

/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

(function () {
  var links = [].slice.call(document.querySelectorAll("nav a"));

  if (!("IntersectionObserver" in window)) return;

  var sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (link) {
            link.classList.toggle(
              "cur",
              link.getAttribute("href") === "#" + entry.target.id,
            );
          });
        }
      });
    },
    {
      rootMargin: "-45% 0px -50% 0px",
    },
  );

  document.querySelectorAll("main section[id]").forEach(function (section) {
    sectionObserver.observe(section);
  });
})();

/* =========================================================
   SCROLL PROGRESS + BACK TO TOP
========================================================= */

(function () {
  var progress = document.getElementById("scrollProgress");

  var backToTop = document.getElementById("backToTop");

  function updateScrollUI() {
    var scrollTop = window.scrollY;

    var pageHeight = document.documentElement.scrollHeight - window.innerHeight;

    var percentage = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;

    if (progress) {
      progress.style.width = percentage + "%";
    }

    if (backToTop) {
      backToTop.classList.toggle("show", scrollTop > 500);
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });

  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }
})();

/* =========================================================
   DESKTOP MOUSE GLOW
========================================================= */

(function () {
  if (!window.matchMedia("(pointer: fine)").matches) {
    return;
  }

  window.addEventListener(
    "pointermove",
    function (event) {
      document.documentElement.style.setProperty(
        "--mouse-x",
        event.clientX + "px",
      );

      document.documentElement.style.setProperty(
        "--mouse-y",
        event.clientY + "px",
      );
    },
    { passive: true },
  );
})();

/* =========================================================
   PROJECTS
========================================================= */

(function () {
  var grid = document.getElementById("projectsGrid");
  var empty = document.getElementById("projectsEmpty");
  var filters = document.querySelectorAll(".project-filter");

  if (!grid || typeof PROJECTS === "undefined") {
    return;
  }

  function escapeHTML(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function statusLabel(status) {
    if (status === "completed") {
      return "Completed";
    }

    if (status === "in-progress") {
      return "In development";
    }

    return "Planned";
  }

  function statusClass(status) {
    if (status === "completed") {
      return "completed";
    }

    if (status === "in-progress") {
      return "in-progress";
    }

    return "planned";
  }

  function projectCard(project) {
    var featuredClass = project.featured ? " project-card-featured" : "";

    var features = project.features
      .map(function (feature) {
        return "<li>" + escapeHTML(feature) + "</li>";
      })
      .join("");

    var stack = project.stack
      .map(function (tech) {
        return "<span>" + escapeHTML(tech) + "</span>";
      })
      .join("");

    var githubButton = project.links.github
      ? `
        <a
          class="project-link primary"
          href="${escapeHTML(project.links.github)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
          <span>↗</span>
        </a>
      `
      : `
        <span class="project-link disabled">
          GitHub
        </span>
      `;

    var demoButton = project.links.demo
      ? `
        <a
          class="project-link"
          href="${escapeHTML(project.links.demo)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Live Demo
          <span>↗</span>
        </a>
      `
      : `
        <span class="project-link disabled">
          Live Demo
        </span>
      `;

    return `

      <article
        class="project-card${featuredClass} reveal"
        data-categories="${escapeHTML(project.category.join(" "))}"
      >

        <div class="project-card-top">

          <div class="project-status ${statusClass(project.status)}">
            <i></i>
            ${escapeHTML(statusLabel(project.status))}
          </div>

          ${
            project.featured
              ? '<span class="featured-badge">FEATURED</span>'
              : ""
          }

        </div>


        <div class="project-card-content">

          <div class="project-type">
            ${escapeHTML(project.type)}
          </div>

          <h3>
            ${escapeHTML(project.title)}
          </h3>

          <p class="project-description">
            ${escapeHTML(project.description)}
          </p>


          <div class="project-stack">
            ${stack}
          </div>


          <div class="project-info-grid">

            <div>
              <span>MY ROLE</span>
              <strong>
                ${escapeHTML(project.role)}
              </strong>
            </div>

            <div>
              <span>FOCUS</span>
              <strong>
                ${escapeHTML(project.focus)}
              </strong>
            </div>

          </div>


          <details class="project-details">

            <summary>
              View project details
              <span>+</span>
            </summary>


            <div class="project-details-body">

              <div class="detail-block">

                <span class="detail-label">
                  THE PROBLEM
                </span>

                <p>
                  ${escapeHTML(project.problem)}
                </p>

              </div>


              <div class="detail-block">

                <span class="detail-label">
                  THE SOLUTION
                </span>

                <p>
                  ${escapeHTML(project.solution)}
                </p>

              </div>


              <div class="detail-block">

                <span class="detail-label">
                  KEY FEATURES
                </span>

                <ul class="feature-list">
                  ${features}
                </ul>

              </div>

            </div>

          </details>


          <div class="project-actions">

            ${githubButton}

            ${demoButton}

          </div>

        </div>

      </article>

    `;
  }

  function renderProjects(filter) {
    var visibleProjects = PROJECTS.filter(function (project) {
      if (filter === "all") {
        return true;
      }

      return project.category.includes(filter);
    });

    grid.innerHTML = visibleProjects.map(projectCard).join("");

    empty.hidden = visibleProjects.length !== 0;

    var reveals = grid.querySelectorAll(".reveal");

    reveals.forEach(function (element) {
      requestAnimationFrame(function () {
        element.classList.add("in");
      });
    });
  }

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      filters.forEach(function (item) {
        item.classList.remove("active");
      });

      button.classList.add("active");

      renderProjects(button.dataset.filter);
    });
  });

  renderProjects("all");
})();
