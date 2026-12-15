/**
 * Abha Dhandre — AbhaOS 7 Interactive Portfolio Logic
 */
(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const DESKTOP_BREAKPOINT = 860;

  const state = {
    topZ: 60,
    activeWindow: "welcome",
    workFilter: "all",
    defaultPositions: {},
  };

  const announcer = document.getElementById("sr-announcer");
  const startBtn = document.getElementById("start-btn");
  const startMenu = document.getElementById("start-menu");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function announce(msg) {
    if (!announcer) return;
    announcer.textContent = "";
    window.setTimeout(() => {
      announcer.textContent = msg;
    }, 30);
  }

  function isDesktop() {
    return window.innerWidth >= DESKTOP_BREAKPOINT;
  }

  /* ========================================================================
     1. Populate About, Work, Résumé & Contact from PORTFOLIO_DATA
     ======================================================================== */
  function renderAbout() {
    const container = document.getElementById("about-content");
    if (!container) return;

    const skillsHtml = data.skills
      .map(
        (group) => `
        <div class="info-card">
          <h4 class="skill-group-title">${escapeHtml(group.group)}</h4>
          <div class="tag-row">
            ${group.items.map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`).join("")}
          </div>
        </div>
      `
      )
      .join("");

    const activitiesHtml = data.activities
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    container.innerHTML = `
      <div class="section-block">
        <h3 class="block-heading">Profile</h3>
        <div class="info-card">
          <p class="card-desc" style="margin-top:0">${escapeHtml(data.profileSummary)}</p>
          <div class="tag-row">
            ${data.languages.map((lang) => `<span class="skill-pill">Language: ${escapeHtml(lang)}</span>`).join("")}
          </div>
        </div>
      </div>

      <div class="section-block">
        <h3 class="block-heading">Education</h3>
        <div class="info-card">
          <div class="card-top-row">
            <h4 class="card-title">${escapeHtml(data.education.degree)}</h4>
            <span class="card-badge">CGPA: ${escapeHtml(data.education.cgpa)}</span>
          </div>
          <p class="card-desc" style="margin-bottom:0">
            ${escapeHtml(data.education.institution)} • ${escapeHtml(data.education.standing)}
          </p>
        </div>
      </div>

      <div class="section-block">
        <h3 class="block-heading">Technical Skills</h3>
        <div class="skills-grid">${skillsHtml}</div>
      </div>

      <div class="section-block">
        <h3 class="block-heading">Activities &amp; Volunteering</h3>
        <div class="info-card">
          <ul class="clean-list">${activitiesHtml}</ul>
        </div>
      </div>
    `;
  }

  function renderWork(filter) {
    const container = document.getElementById("work-content");
    if (!container) return;

    const showExp = filter === "all" || filter === "experience";
    const showProj = filter === "all" || filter === "projects";
    const showHack = filter === "all" || filter === "hackathons";

    let html = "";

    if (showExp) {
      html += `
        <div class="section-block">
          <h3 class="block-heading">Experience</h3>
          ${data.experience
            .map(
              (exp) => `
            <article class="info-card">
              <div class="card-top-row">
                <div>
                  <h4 class="card-title">${escapeHtml(exp.role)}</h4>
                  <span class="card-meta">${escapeHtml(exp.organization)}</span>
                </div>
                <span class="card-badge">${escapeHtml(exp.period)}</span>
              </div>
              <p class="card-desc">${escapeHtml(exp.summary)}</p>
              <div class="tag-row">
                ${exp.tags.map((t) => `<span class="skill-pill">${escapeHtml(t)}</span>`).join("")}
              </div>
            </article>
          `
            )
            .join("")}
        </div>
      `;
    }

    if (showProj) {
      html += `
        <div class="section-block">
          <h3 class="block-heading">Projects</h3>
          ${data.projects
            .map((proj) => {
              const linksHtml =
                proj.repoUrl || proj.demoUrl
                  ? `<div class="hero-cta-row" style="margin-top:10px">
                      ${proj.repoUrl ? `<a class="btn-secondary-aero" href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ""}
                      ${proj.demoUrl ? `<a class="btn-secondary-aero" href="${escapeHtml(proj.demoUrl)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ""}
                     </div>`
                  : `<div class="sample-slot-note">${escapeHtml(proj.screenshotNote)}</div>`;

              return `
              <article class="info-card ${proj.isSample ? "is-sample" : ""}">
                <div class="card-top-row">
                  <div>
                    <h4 class="card-title">${escapeHtml(proj.title)}</h4>
                    <span class="card-meta">${escapeHtml(proj.category)}</span>
                  </div>
                  <span class="card-badge">${escapeHtml(proj.badge)}</span>
                </div>
                <p class="card-desc">${escapeHtml(proj.summary)}</p>
                <div class="tag-row">
                  ${proj.tags.map((t) => `<span class="skill-pill">${escapeHtml(t)}</span>`).join("")}
                </div>
                ${linksHtml}
              </article>
            `;
            })
            .join("")}
        </div>
      `;
    }

    if (showHack) {
      html += `
        <div class="section-block">
          <h3 class="block-heading">Hackathons &amp; Leadership</h3>
          <div class="achievement-grid">
            ${data.achievements
              .map((ach) => {
                const icon =
                  ach.tier === "winner" ? "🏆" : ach.tier === "runner" ? "🥉" : "🎤";
                return `
                  <div class="achievement-item">
                    <span class="trophy-dot" aria-hidden="true">${icon}</span>
                    <span>${escapeHtml(ach.title)}</span>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    }

    container.innerHTML = html;
  }

  function renderResume() {
    const container = document.getElementById("resume-content");
    if (!container) return;

    const o = data.owner;
    container.innerHTML = `
      <header class="resume-sheet-header">
        <h3>${escapeHtml(o.name.toUpperCase())}</h3>
        <p>${escapeHtml(o.degreeHeadline)}</p>
        <p>
          ${escapeHtml(o.phone)} •
          <a href="mailto:${escapeHtml(o.email)}">${escapeHtml(o.email)}</a> •
          ${escapeHtml(o.location)} •
          <a href="${escapeHtml(o.github)}" target="_blank" rel="noopener noreferrer">GitHub</a> •
          <a href="${escapeHtml(o.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </p>
      </header>

      <div class="resume-section">
        <h4>Profile</h4>
        <p>${escapeHtml(data.profileSummary)}</p>
      </div>

      <div class="resume-section">
        <h4>Education</h4>
        <p>
          <strong>${escapeHtml(data.education.degree)}</strong> |
          ${escapeHtml(data.education.institution)}<br />
          CGPA: ${escapeHtml(data.education.cgpa)}
        </p>
      </div>

      <div class="resume-section">
        <h4>Experience</h4>
        ${data.experience
          .map(
            (exp) => `
          <p><strong>${escapeHtml(exp.organization)} — ${escapeHtml(exp.role)}</strong> | ${escapeHtml(exp.period)}</p>
          <ul class="clean-list"><li>${escapeHtml(exp.summary)}</li></ul>
        `
          )
          .join("")}
      </div>

      <div class="resume-section">
        <h4>Projects</h4>
        ${data.projects
          .filter((p) => !p.isSample)
          .map(
            (p) => `
          <p>
            <strong>${escapeHtml(p.title)}</strong><br />
            ${escapeHtml(p.summary)}<br />
            <em>Achievement: ${escapeHtml(p.badge)}</em>
          </p>
        `
          )
          .join("")}
      </div>

      <div class="resume-section">
        <h4>Achievements &amp; Leadership</h4>
        <ul class="clean-list">
          ${data.achievements.map((a) => `<li>${escapeHtml(a.title)}</li>`).join("")}
        </ul>
      </div>

      <div class="resume-section">
        <h4>Technical Skills</h4>
        ${data.skills
          .map(
            (s) =>
              `<p style="margin:4px 0"><strong>${escapeHtml(s.group)}:</strong> ${escapeHtml(s.items.join(", "))}</p>`
          )
          .join("")}
      </div>

      <div class="resume-section">
        <h4>Additional Activities &amp; Languages</h4>
        <ul class="clean-list">
          ${data.activities.map((act) => `<li>${escapeHtml(act)}</li>`).join("")}
        </ul>
        <p style="margin-top:8px"><strong>Languages:</strong> ${escapeHtml(data.languages.join(" | "))}</p>
      </div>
    `;
  }

  function renderContact() {
    const container = document.getElementById("contact-content");
    if (!container) return;

    const o = data.owner;
    container.innerHTML = `
      <div class="section-block">
        <h3 class="block-heading">Direct Links</h3>
        <div class="contact-grid">
          <div class="contact-tile">
            <div>
              <span class="contact-label">Email</span>
              <a class="contact-val" href="mailto:${escapeHtml(o.email)}">${escapeHtml(o.email)}</a>
            </div>
            <button type="button" class="copy-btn" data-copy="${escapeHtml(o.email)}">Copy</button>
          </div>

          <div class="contact-tile">
            <div>
              <span class="contact-label">Phone</span>
              <a class="contact-val" href="tel:${escapeHtml(o.phone)}">${escapeHtml(o.phone)}</a>
            </div>
            <button type="button" class="copy-btn" data-copy="${escapeHtml(o.phone)}">Copy</button>
          </div>

          <div class="contact-tile">
            <div>
              <span class="contact-label">GitHub</span>
              <a class="contact-val" href="${escapeHtml(o.github)}" target="_blank" rel="noopener noreferrer">
                github.com/gloomingtwilight ↗
              </a>
            </div>
          </div>

          <div class="contact-tile">
            <div>
              <span class="contact-label">LinkedIn</span>
              <a class="contact-val" href="${escapeHtml(o.linkedin)}" target="_blank" rel="noopener noreferrer">
                linkedin.com/in/abha-dhandre ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      <form class="contact-form" id="mailto-form">
        <h3 class="block-heading" style="margin-bottom:2px">Quick Message Draft</h3>
        <div class="form-field">
          <label for="contact-subject">Subject</label>
          <input id="contact-subject" type="text" placeholder="Internship / Collaboration Inquiry" required />
        </div>
        <div class="form-field">
          <label for="contact-message">Message</label>
          <textarea id="contact-message" rows="3" placeholder="Hi Abha, I saw your portfolio and..." required></textarea>
        </div>
        <div class="hero-cta-row">
          <button type="submit" class="btn-primary-aero">Open in Email Client ↗</button>
          <a
            class="btn-secondary-aero"
            href="${escapeHtml(o.resumeFile)}"
            download="${escapeHtml(o.resumeDownloadName)}"
          >
            Download Résumé PDF
          </a>
        </div>
        <p class="form-note">
          Location: ${escapeHtml(o.location)} • Draft opens in your default mail app addressed to ${escapeHtml(o.email)}.
        </p>
      </form>
    `;

    container.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy");
        try {
          await navigator.clipboard.writeText(value);
          const prev = btn.textContent;
          btn.textContent = "Copied!";
          announce(`Copied ${value} to clipboard`);
          window.setTimeout(() => {
            btn.textContent = prev;
          }, 1500);
        } catch {
          announce(`Copy manually: ${value}`);
        }
      });
    });

    const form = document.getElementById("mailto-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const subject = document.getElementById("contact-subject").value.trim();
        const body = document.getElementById("contact-message").value.trim();
        const href = `mailto:${encodeURIComponent(o.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = href;
      });
    }
  }

  /* ========================================================================
     2. Window Management (Desktop)
     ======================================================================== */
  function getWindowEl(id) {
    return document.querySelector(`.aero-window[data-window="${id}"]`);
  }

  function updateTaskbarState() {
    document.querySelectorAll("[data-task-window]").forEach((tab) => {
      const id = tab.getAttribute("data-task-window");
      const win = getWindowEl(id);
      if (!win) return;
      const isOpen = win.classList.contains("is-open") && !win.classList.contains("is-minimized");
      const isActive = win.classList.contains("is-active") && isOpen;
      tab.classList.toggle("is-open", win.classList.contains("is-open"));
      tab.classList.toggle("is-active", isActive);
    });
  }

  function focusWindow(id) {
    const target = getWindowEl(id);
    if (!target) return;

    document.querySelectorAll(".aero-window").forEach((w) => {
      w.classList.remove("is-active");
    });

    state.topZ += 1;
    target.style.zIndex = String(state.topZ);
    target.classList.add("is-active");
    state.activeWindow = id;
    updateTaskbarState();
  }

  function clampWindowPosition(win) {
    if (!isDesktop() || win.classList.contains("is-maximized")) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const taskbarH = 48;
    const rect = win.getBoundingClientRect();
    const width = Math.min(rect.width || 680, vw - 32);

    let left = parseFloat(win.style.left) || 160;
    let top = parseFloat(win.style.top) || 40;

    const minLeft = vw > 980 ? 122 : 16;
    const maxLeft = Math.max(minLeft, vw - width - 16);
    const maxTop = Math.max(16, vh - taskbarH - 160);

    left = Math.min(Math.max(left, minLeft), maxLeft);
    top = Math.min(Math.max(top, 14), maxTop);

    win.style.left = `${Math.round(left)}px`;
    win.style.top = `${Math.round(top)}px`;
  }

  function openWindow(id) {
    if (!isDesktop()) {
      const target = getWindowEl(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    const win = getWindowEl(id);
    if (!win) return;

    const wasOpen = win.classList.contains("is-open");
    win.classList.add("is-open");
    win.classList.remove("is-minimized");

    if (!wasOpen) {
      clampWindowPosition(win);
    }

    focusWindow(id);
    closeStartMenu(false);
  }

  function minimizeWindow(id) {
    const win = getWindowEl(id);
    if (!win) return;
    win.classList.add("is-minimized");
    win.classList.remove("is-active");
    updateTaskbarState();
  }

  function closeWindow(id) {
    const win = getWindowEl(id);
    if (!win) return;
    win.classList.remove("is-open", "is-minimized", "is-maximized", "is-active");
    updateTaskbarState();
  }

  function toggleMaximize(id) {
    const win = getWindowEl(id);
    if (!win) return;
    win.classList.toggle("is-maximized");
    focusWindow(id);
  }

  function resetWindows() {
    document.querySelectorAll(".aero-window").forEach((win) => {
      const id = win.getAttribute("data-window");
      win.classList.remove("is-open", "is-minimized", "is-maximized", "is-active");
      const def = state.defaultPositions[id];
      if (def) {
        win.style.left = def.left;
        win.style.top = def.top;
      }
    });
    openWindow("welcome");
    announce("Reset desktop layout to Welcome window");
  }

  function initDragging() {
    document.querySelectorAll("[data-drag-handle]").forEach((handle) => {
      const win = handle.closest(".aero-window");
      if (!win) return;

      let dragging = false;
      let startX = 0;
      let startY = 0;
      let origLeft = 0;
      let origTop = 0;

      handle.addEventListener("pointerdown", (e) => {
        if (!isDesktop()) return;
        if (e.target.closest("button")) return;
        if (win.classList.contains("is-maximized")) return;

        dragging = true;
        focusWindow(win.getAttribute("data-window"));
        startX = e.clientX;
        startY = e.clientY;
        const rect = win.getBoundingClientRect();
        origLeft = rect.left;
        origTop = rect.top;
        handle.setPointerCapture(e.pointerId);
      });

      handle.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const nextLeft = Math.min(Math.max(origLeft + dx, 8), vw - 140);
        const nextTop = Math.min(Math.max(origTop + dy, 8), vh - 96);
        win.style.left = `${Math.round(nextLeft)}px`;
        win.style.top = `${Math.round(nextTop)}px`;
      });

      const stopDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        if (handle.hasPointerCapture(e.pointerId)) {
          handle.releasePointerCapture(e.pointerId);
        }
      };

      handle.addEventListener("pointerup", stopDrag);
      handle.addEventListener("pointercancel", stopDrag);
    });
  }

  /* ========================================================================
     4. Start Menu & Clock & Fun Widget
     ======================================================================== */
  function openStartMenu() {
    if (!startMenu || !startBtn) return;
    startMenu.hidden = false;
    startBtn.setAttribute("aria-expanded", "true");
  }

  function closeStartMenu(returnFocus) {
    if (!startMenu || !startBtn) return;
    if (!startMenu.hidden) {
      startMenu.hidden = true;
      startBtn.setAttribute("aria-expanded", "false");
      if (returnFocus) startBtn.focus();
    }
  }

  function updateClock() {
    const timeEl = document.getElementById("clock-time");
    const dateEl = document.getElementById("clock-date");
    if (!timeEl || !dateEl) return;
    const now = new Date();
    timeEl.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    dateEl.textContent = now.toLocaleDateString([], { month: "short", day: "numeric" });
  }

  /* ========================================================================
     5. Bind Events & Initialize
     ======================================================================== */
  function init() {
    // Save default window offsets for reset
    document.querySelectorAll(".aero-window").forEach((win) => {
      const id = win.getAttribute("data-window");
      state.defaultPositions[id] = {
        left: win.style.left,
        top: win.style.top,
      };
      clampWindowPosition(win);
      win.addEventListener("pointerdown", () => {
        if (isDesktop()) focusWindow(id);
      });
    });

    renderAbout();
    renderWork("all");
    renderResume();
    renderContact();
    initDragging();

    // Open window triggers (desktop icons, welcome quick links, start menu)
    document.querySelectorAll("[data-open-window]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        openWindow(trigger.getAttribute("data-open-window"));
      });
    });

    // Taskbar tabs toggle or focus
    document.querySelectorAll("[data-task-window]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const id = tab.getAttribute("data-task-window");
        const win = getWindowEl(id);
        if (!win) return;
        const isVisibleAndActive =
          win.classList.contains("is-open") &&
          !win.classList.contains("is-minimized") &&
          win.classList.contains("is-active");
        if (isVisibleAndActive) {
          minimizeWindow(id);
        } else {
          openWindow(id);
        }
      });
    });

    // Window control buttons
    document.querySelectorAll("[data-minimize]").forEach((btn) => {
      btn.addEventListener("click", () => minimizeWindow(btn.getAttribute("data-minimize")));
    });
    document.querySelectorAll("[data-maximize]").forEach((btn) => {
      btn.addEventListener("click", () => toggleMaximize(btn.getAttribute("data-maximize")));
    });
    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeWindow(btn.getAttribute("data-close")));
    });

    // Reset layout
    const resetBtn = document.getElementById("reset-windows-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetWindows);
    }

    // Work filter tabs
    document.querySelectorAll("[data-work-filter]").forEach((tab) => {
      tab.addEventListener("click", () => {
        const filter = tab.getAttribute("data-work-filter");
        state.workFilter = filter;
        document.querySelectorAll("[data-work-filter]").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderWork(filter);
      });
    });

    // Start menu toggle & outside click / Escape
    if (startBtn && startMenu) {
      startBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (startMenu.hidden) openStartMenu();
        else closeStartMenu(false);
      });

      document.addEventListener("click", (e) => {
        if (!startMenu.hidden && !startMenu.contains(e.target) && e.target !== startBtn) {
          closeStartMenu(false);
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeStartMenu(true);
      }
    });

    window.addEventListener("resize", () => {
      if (isDesktop()) {
        document.querySelectorAll(".aero-window.is-open").forEach(clampWindowPosition);
      }
    });

    updateClock();
    window.setInterval(updateClock, 30000);
    updateTaskbarState();
  }

  init();
})();
