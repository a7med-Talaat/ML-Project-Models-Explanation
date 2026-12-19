(function () {
  const projects = window.ML_MODELS_GUIDE || [];
  let activeProjectId = projects[0] ? projects[0].id : null;
  let langMode = "both";
  let searchTerm = "";

  const tabsEl = document.getElementById("projectTabs");
  const navEl = document.getElementById("modelNav");
  const heroEl = document.getElementById("heroSection");
  const scoreEl = document.getElementById("scoreboardSection");
  const modelsEl = document.getElementById("modelsContainer");
  const searchEl = document.getElementById("searchInput");
  const themeBtn = document.getElementById("themeToggle");
  const sidebarEl = document.getElementById("sidebar");
  const backdropEl = document.getElementById("sidebarBackdrop");
  const menuToggleBtn = document.getElementById("menuToggle");
  const closeSidebarBtn = document.getElementById("closeSidebar");

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setSidebarOpen(open) {
    if (!sidebarEl || !backdropEl) return;
    sidebarEl.classList.toggle("open", open);
    backdropEl.classList.toggle("open", open);
    if (menuToggleBtn) menuToggleBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  }

  function applyLangClass() {
    document.body.classList.remove("lang-both", "lang-en", "lang-ar");
    document.body.classList.add(`lang-${langMode}`);
  }

  function renderTabs() {
    tabsEl.innerHTML = projects
      .map(
        (p) => `
        <button class="project-tab ${p.id === activeProjectId ? "active" : ""}" data-id="${p.id}">
          ${esc(p.tab_label)}
        </button>`
      )
      .join("");

    tabsEl.querySelectorAll(".project-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProjectId = btn.dataset.id;
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function renderAll() {
    const project = projects.find((p) => p.id === activeProjectId);
    if (!project) return;
    renderTabs();
    applyLangClass();

    heroEl.innerHTML = `
      <span class="badge">${esc(project.badge)}</span>
      <h1 class="lang-en-only">${esc(project.title_en)}</h1>
      <div class="hero-ar lang-ar-only" dir="rtl">${esc(project.title_ar)}</div>
      <div class="hero-desc-en lang-en-only">${esc(project.desc_en)}</div>
      <div class="hero-desc-ar lang-ar-only" dir="rtl">${esc(project.desc_ar)}</div>
    `;

    scoreEl.innerHTML = `
      <div class="scoreboard-title">
        <span class="lang-en-only">📊 Scoreboard — ${esc(project.metric_label_en)}</span>
        <span class="lang-ar-only" dir="rtl">الترتيب الفعلي — ${esc(project.metric_label_ar)}</span>
      </div>
      ${project.models
        .map(
          (m) => `
        <div class="score-row">
          <div class="score-name">${m.is_winner ? "🏆 " : ""}${esc(m.short_name)}</div>
          <div class="bar-track">
            <div class="bar-fill ${m.is_winner ? "winner" : m.is_baseline ? "baseline" : ""}" style="width: ${m.bar_pct}%"></div>
          </div>
          <div class="score-val">${esc(m.score_short)}</div>
        </div>`
        )
        .join("")}
    `;

    const q = searchTerm.trim().toLowerCase();
    const filtered = !q
      ? project.models
      : project.models.filter((m) => JSON.stringify(m).toLowerCase().includes(q));

    navEl.innerHTML = filtered
      .map(
        (m) => `
        <a href="#${project.id}-${m.id}">
          <span>${m.icon} ${esc(m.short_name)}</span>
          <span>${m.is_winner ? "🏆" : m.is_baseline ? "📏" : ""}</span>
        </a>`
      )
      .join("");

    navEl.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        if (window.innerWidth <= 900) setSidebarOpen(false);
      });
    });

    if (filtered.length === 0) {
      modelsEl.innerHTML = `<div class="empty-state">No models matched "<strong>${esc(searchTerm)}</strong>".</div>`;
      return;
    }

    modelsEl.innerHTML = filtered
      .map(
        (m) => `
        <article class="model-card ${m.is_winner ? "winner-card" : ""}" id="${project.id}-${m.id}">
          <div class="model-head">
            <div class="model-title-wrap">
              <div class="model-icon">${m.icon}</div>
              <div>
                <div class="model-name-en">${esc(m.name_en)}</div>
                <div class="model-name-ar lang-ar-only" dir="rtl">${esc(m.name_ar)}</div>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${m.is_winner ? '<span class="pill winner">🏆 Best Model</span>' : ""}
              ${m.is_baseline ? '<span class="pill baseline">Baseline</span>' : ""}
              <span class="pill score">${esc(m.score_badge)}</span>
            </div>
          </div>

          <div class="model-body">
            <div>
              <div class="section-label">💡 Real-Life Analogy / زي إيه في حياتنا؟</div>
              <div class="pair-grid">
                <div class="box-en analogy-en lang-en-only">${esc(m.analogy_en)}</div>
                <div class="box-ar analogy-ar lang-ar-only" dir="rtl">${esc(m.analogy_ar)}</div>
              </div>
            </div>

            <div>
              <div class="section-label">⚙️ How It Works Step by Step / بيشتغل إزاي خطوة بخطوة؟</div>
              <div class="pair-grid">
                <div class="box-en lang-en-only">
                  <ol class="steps-list">
                    ${m.steps_en.map((s) => `<li>${esc(s)}</li>`).join("")}
                  </ol>
                </div>
                <div class="box-ar lang-ar-only" dir="rtl">
                  <ol class="steps-list ar">
                    ${m.steps_ar.map((s) => `<li>${esc(s)}</li>`).join("")}
                  </ol>
                </div>
              </div>
            </div>

            <div>
              <div class="section-label">🔧 Numbers &amp; Settings in This Project / الأرقام والإعدادات</div>
              <div class="params-grid">
                ${m.params
                  .map(
                    ([k, en, ar]) => `
                  <div class="param-card">
                    <div class="param-key">${esc(k)}</div>
                    <div class="param-en lang-en-only">${esc(en)}</div>
                    <div class="param-ar lang-ar-only" dir="rtl">${esc(ar)}</div>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="pros-cons-grid">
              <div class="pc-box pros">
                <div class="pc-title">✅ Strengths / مميزاته</div>
                <div class="lang-en-only">${esc(m.pros_en)}</div>
                <div class="pc-ar lang-ar-only" dir="rtl">${esc(m.pros_ar)}</div>
              </div>
              <div class="pc-box cons">
                <div class="pc-title">⚠️ Weaknesses / عيوبه</div>
                <div class="lang-en-only">${esc(m.cons_en)}</div>
                <div class="pc-ar lang-ar-only" dir="rtl">${esc(m.cons_ar)}</div>
              </div>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".lang-switch button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      langMode = btn.dataset.lang;
      applyLangClass();
    });
  });

  searchEl.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderAll();
  });

  themeBtn.addEventListener("click", () => {
    const html = document.documentElement;
    const isLight = html.getAttribute("data-theme") === "light";
    html.setAttribute("data-theme", isLight ? "dark" : "light");
    themeBtn.textContent = isLight ? "☀️" : "🌙";
  });

  if (menuToggleBtn) {
    menuToggleBtn.addEventListener("click", () => {
      setSidebarOpen(!sidebarEl.classList.contains("open"));
    });
  }
  if (closeSidebarBtn) closeSidebarBtn.addEventListener("click", () => setSidebarOpen(false));
  if (backdropEl) backdropEl.addEventListener("click", () => setSidebarOpen(false));
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) setSidebarOpen(false);
  });

  renderAll();
})();
