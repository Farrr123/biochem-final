/**
 * Aswan University — Agricultural Biochemistry 1 Final Review Platform
 * Pure Vanilla JS — 100% Offline-First (works directly via file:// or http://)
 */

(function () {
  "use strict";

  const STORAGE_KEY = "aswan_biochem1_progress_v1";
  const THEME_KEY = "aswan_biochem1_theme_v1";

  let DATA = null;
  let CONTENT = null;

  const CAT_ORDER = ["intro", "carbohydrates", "lipids", "proteins", "nucleic_acids", "vitamins", "hormones_enzymes"];

  function mergeContent() {
    if (!CONTENT) return;
    (CONTENT.comparisons || []).forEach((c) => {
      const i = DATA.comparisons.findIndex((x) => x.id === c.id);
      if (i >= 0) DATA.comparisons[i] = c;
      else DATA.comparisons.push(c);
    });
    DATA.comparisons.forEach((c) => {
      if (CONTENT.comp_images && CONTENT.comp_images[c.id]) c.imgs = [""].concat(CONTENT.comp_images[c.id]).slice(1);
      if (CONTENT.comp_badges && CONTENT.comp_badges[c.id]) c.badge = CONTENT.comp_badges[c.id];
    });
    DATA.comparisons = DATA.comparisons
      .map((c, i) => ({ c, i }))
      .sort((a, b) => CAT_ORDER.indexOf(a.c.category) - CAT_ORDER.indexOf(b.c.category) || a.i - b.i)
      .map((x) => x.c);

    if (Array.isArray(CONTENT.exam_gaps) && CONTENT.exam_gaps.length) {
      DATA.exam_gaps = CONTENT.exam_gaps;
    }
    if (CONTENT.ibn_khaldun) {
      DATA.ibn_khaldun = CONTENT.ibn_khaldun;
    }
    if (Array.isArray(CONTENT.quiz) && CONTENT.quiz.length) {
      DATA.quiz = CONTENT.quiz;
    }
    if (CONTENT.dashboard_updates && Array.isArray(CONTENT.dashboard_updates.add_high_frequency)) {
      CONTENT.dashboard_updates.add_high_frequency.forEach((item) => {
        if (!DATA.dashboard.high_frequency.some((x) => x.title === item.title)) {
          DATA.dashboard.high_frequency.push(item);
        }
      });
    }
  }
  let PROMPTS = null;
  let state = {
    activeSection: "dashboard",
    activeChapter: "ch1_intro",
    formulaFilter: "all",
    formulaQuery: "",
    compFilter: "all",
    activeTreeNode: "np",
    activeSub: {},
    masteredChapters: {},
    masteredFormulas: {},
    quizAnswers: {},
  };

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      if (saved.masteredChapters) state.masteredChapters = saved.masteredChapters;
      if (saved.masteredFormulas) state.masteredFormulas = saved.masteredFormulas;
      if (saved.quizAnswers) state.quizAnswers = saved.quizAnswers;
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          masteredChapters: state.masteredChapters,
          masteredFormulas: state.masteredFormulas,
          quizAnswers: state.quizAnswers,
        })
      );
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Inline markup: **bold**  `ltr chem text`  and line breaks */
  function fmt(str) {
    return esc(str)
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/`(.+?)`/g, '<span dir="ltr" class="ltr font-mono chem">$1</span>')
      .replace(/\n/g, "<br/>");
  }

  function cell(c) {
    if (typeof c === "string" && c.startsWith("img:")) {
      const parts = c.slice(4).split("||");
      return (
        `<img class="cmp-img" src="${esc(parts[0])}" alt="" loading="lazy"/>` +
        (parts[1] ? `<div class="cmp-cap">${fmt(parts[1])}</div>` : "")
      );
    }
    return fmt(c);
  }

  function freqBadge(text) {
    if (!text) return "";
    const hot = text.indexOf("🔥") === 0;
    const star = text.indexOf("⭐") === 0 || text.indexOf("🎯") === 0;
    return `<span class="freq-badge ${hot ? "hot" : star ? "star" : "note"}">${esc(text)}</span>`;
  }

  function renderComp(comp) {
    const imgRow = comp.imgs
      ? `<tr class="img-row"><td>الصيغة البنائية</td>${comp.imgs
          .map((s) => `<td>${s ? `<img class="cmp-img" src="${esc(s)}" alt="" loading="lazy"/>` : ""}</td>`)
          .join("")}</tr>`
      : "";
    return `
      <div id="${esc(comp.id)}" class="card cmp-card ${comp.headers.length > 3 || comp.rows.length > 3 ? "cmp-wide" : ""}">
        <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
          <h3 class="font-extrabold text-base" style="margin:0;">${esc(comp.title)}</h3>
          ${freqBadge(comp.badge) || `<span class="badge badge-amber">${esc(comp.badge || "")}</span>`}
        </div>
        <div class="table-wrap">
          <table class="exam-table">
            <thead><tr>${comp.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
            <tbody>
              ${imgRow}
              ${comp.rows.map((r) => `<tr>${r.map((c) => `<td>${cell(c)}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  function renderBlock(b) {
    switch (b.t) {
      case "card":
        return `
          <div class="card content-card">
            <div class="flex items-start justify-between gap-2 mb-2 flex-wrap">
              <h4 class="font-extrabold text-base" style="margin:0;">${esc(b.title)}</h4>
              ${freqBadge(b.freq)}
            </div>
            <ul class="pts">${(b.points || []).map((p) => `<li>${fmt(p)}</li>`).join("")}</ul>
            ${blockExtras(b)}
          </div>`;
      case "table":
        return `
          <div class="card content-card span-all">
            <div class="flex items-start justify-between gap-2 mb-2 flex-wrap">
              <h4 class="font-extrabold text-base" style="margin:0;">${esc(b.title)}</h4>
              ${freqBadge(b.freq)}
            </div>
            <div class="table-wrap">
              <table class="exam-table">
                <thead><tr>${b.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                <tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${cell(c)}</td>`).join("")}</tr>`).join("")}</tbody>
              </table>
            </div>
            ${blockExtras(b)}
          </div>`;
      case "compref": {
        const comp = DATA.comparisons.find((c) => c.id === b.id);
        return comp ? `<div class="span-all compref-block">${renderComp(comp)}</div>` : "";
      }
      case "flow":
        return `
          <div class="card content-card span-all">
            <h4 class="font-extrabold text-sm" style="margin:0 0 0.5rem;">${esc(b.title)}</h4>
            <div class="flow-row">
              ${b.steps.map((s, i) => `<div class="flow-step">${fmt(s)}</div>${i < b.steps.length - 1 ? '<div class="flow-arrow">⟵</div>' : ""}`).join("")}
            </div>
          </div>`;
      case "gap": {
        const g = DATA.exam_gaps.find((x) => x.id === b.id);
        return g ? `<div class="span-all gap-inline">${renderGapBox(g)}</div>` : "";
      }
      case "infographic": {
        const inf = PROMPTS && PROMPTS.infographics ? PROMPTS.infographics.find((i) => i.id === b.id) : null;
        if (!inf) return "";
        return `
          <div class="infographic-slot span-all">
            <img src="${esc(inf.target_filename)}" alt="${esc(inf.title_ar)}"
                 onload="this.parentNode.classList.add('loaded')" onerror="this.remove()"/>
            <div class="ph">
              <div class="font-extrabold">🎨 مكان الإنفوجرافيك: ${esc(inf.title_ar)}</div>
              <div class="text-xs muted mt-1">${esc(inf.exam_link || "")}</div>
              <div class="text-xs muted mt-1">الملف المتوقع: <span dir="ltr" class="ltr font-mono">${esc(inf.target_filename)}</span></div>
            </div>
            <div class="inf-labels">${(inf.html_overlay_labels_ar || []).map((l) => `<span class="badge badge-blue">${esc(l)}</span>`).join("")}</div>
          </div>`;
      }
      default:
        return "";
    }
  }

  function blockExtras(b) {
    let h = "";
    if (b.hook) h += `<div class="hook-box"><span class="tag">🧠 شفرة حفظ</span> ${fmt(b.hook)}</div>`;
    (b.traps || []).forEach((t) => {
      h += `<div class="trap-box"><span class="tag">⚠️ فخ</span> ${fmt(String(t).replace(/^⚠️\s*/, ""))}</div>`;
    });
    if (b.imgs) {
      h += `<div class="thumb-row">${b.imgs
        .map(
          (im) =>
            `<figure class="thumb" data-zoom-src="${esc(im.src)}" data-zoom-title="${esc(im.cap)}"><img src="${esc(im.src)}" alt="${esc(im.cap)}" loading="lazy"/><figcaption>${esc(im.cap)}</figcaption></figure>`
        )
        .join("")}</div>`;
    }
    return h;
  }

  function renderChapterContent(ch, content) {
    const active = state.activeSub[ch.id] || content.tabs[0].id;
    const tabs = `
      <div class="sub-tabs no-print">
        ${content.tabs
          .map(
            (t) =>
              `<button class="sub-tab ${t.id === active ? "active" : ""}" data-sub-ch="${esc(ch.id)}" data-sub="${esc(t.id)}">${esc(t.label)}</button>`
          )
          .join("")}
      </div>`;
    const panes = content.tabs
      .map(
        (t) => `
        <div class="tab-pane ${t.id === active ? "" : "sub-hide"}" data-tab="${esc(t.id)}">
          <h4 class="tab-print-title print-only">${esc(ch.number + ". " + ch.short_title + " — " + t.label)}</h4>
          <div class="content-grid print-grid-2">
            ${content.blocks.filter((b) => b.tab === t.id).map(renderBlock).join("")}
          </div>
        </div>`
      )
      .join("");
    return tabs + panes;
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
    }
    updateThemeBtn();
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    } catch (_) {}
    updateThemeBtn();
  }

  function updateThemeBtn() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    const isDark = document.documentElement.classList.contains("dark");
    btn.textContent = isDark ? "☀️ نهاري" : "🌙 ليلي";
  }

  function switchSection(secId, focusId) {
    state.activeSection = secId;
    document.querySelectorAll(".view-panel").forEach((el) => {
      el.classList.toggle("hidden", el.dataset.section !== secId);
    });
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.target === secId);
    });
    if (focusId) {
      setTimeout(() => {
        const target = document.getElementById(focusId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.style.outline = "2px solid #059669";
          setTimeout(() => (target.style.outline = ""), 1600);
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function calcProgress() {
    const totalCh = DATA.chapters.length;
    const doneCh = DATA.chapters.filter((c) => state.masteredChapters[c.id]).length;
    const totalF = DATA.formulas.length;
    const doneF = DATA.formulas.filter((f) => state.masteredFormulas[f.id]).length;
    const totalQ = DATA.quiz.length;
    const correctQ = DATA.quiz.filter((q) => state.quizAnswers[q.id] === q.correct).length;
    const pct = Math.round(((doneCh + doneF + correctQ) / (totalCh + totalF + totalQ)) * 100);
    return { totalCh, doneCh, totalF, doneF, totalQ, correctQ, pct };
  }

  function renderGapBox(gap) {
    const isWarn = gap.style === "warning" || (gap.badge && gap.badge.indexOf("تحذير خلط") !== -1);
    const boxCls = isWarn ? "exam-warn-box" : "exam-gap-box";
    const badgeCls = isWarn ? "exam-warn-badge" : "exam-gap-badge";
    const titleCls = isWarn ? "exam-warn-title" : "exam-gap-title";
    const codeColor = isWarn ? "var(--warn-badge-bg)" : "var(--gap-badge-bg)";
    return `
      <div class="${boxCls}">
        <div class="${badgeCls}">${esc(gap.badge)}</div>
        <h4 class="${titleCls}">${esc(gap.title)}</h4>
        <p class="text-xs muted mb-2">${fmt(gap.why_gap)}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${gap.items
            .map(
              (it) => `
            <div style="background: var(--bg-card); border: 1px solid var(--border); border-radius: 8px; padding: 0.45rem 0.65rem;">
              <div class="text-xs font-extrabold" style="color: ${codeColor};">${esc(it.code)} — ${esc(it.name)}</div>
              <div class="text-xs mt-1">${fmt(it.desc)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  /* 1. DASHBOARD & EXAM RADAR */
  function renderDashboard() {
    const p = calcProgress();
    const wrap = document.getElementById("dashboardMount");
    if (!wrap) return;

    wrap.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4 print-grid-3">
        <div class="card" style="grid-column: span 2 / span 2;">
          <div class="flex items-center justify-between mb-2">
            <span class="font-extrabold text-base">📊 عدّاد الإنجاز الشامل</span>
            <span class="badge badge-emerald text-sm">${p.pct}% جاهزية</span>
          </div>
          <div class="progress-track mb-2"><div class="progress-fill" style="width:${p.pct}%"></div></div>
          <div class="flex flex-wrap gap-3 text-xs muted">
            <span>📚 الأبواب: <b>${p.doneCh}/${p.totalCh}</b></span>
            <span>🧪 الصيغ المتقنة: <b>${p.doneF}/${p.totalF}</b></span>
            <span>🎯 محاكي الفخاخ: <b>${p.correctQ}/${p.totalQ}</b></span>
          </div>
        </div>
        <div class="card">
          <div class="text-xs muted font-bold">النماذج المحللة</div>
          <div class="text-2xl font-extrabold mt-1" style="color:var(--emerald-600);">7 + 3</div>
          <div class="text-xs muted mt-1">7 نماذج كاملة + تحديثات 2024/2026</div>
        </div>
        <div class="card">
          <div class="text-xs muted font-bold">أصول الصيغ البنائية</div>
          <div class="text-2xl font-extrabold mt-1" style="color:var(--blue-600);">${DATA.formulas.length} SVG</div>
          <div class="text-xs muted mt-1">دقيقة كيميائياً 100% + تعمل Offline</div>
        </div>
      </div>

      <div class="mb-4">
        <div class="flex items-center justify-between mb-2">
          <h3 class="font-extrabold text-lg" style="margin:0;">🔺 مثلث القمة (تكرر في 100% من الامتحانات السبعة — 7/7)</h3>
          <span class="badge badge-emerald">العمود الفقري للورقة</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 print-grid-3">
          ${DATA.dashboard.top_triangle
            .map(
              (item) => `
            <div class="card triangle-card" data-jump-sec="${esc(item.target_section)}" data-jump-id="${esc(item.target_id)}">
              <div class="flex items-center justify-between mb-2">
                <span class="badge badge-emerald">${esc(item.question_slot)}</span>
                <span class="font-extrabold text-sm" style="color:var(--emerald-700);">${esc(item.frequency)}</span>
              </div>
              <h4 class="font-extrabold text-base" style="margin:0 0 0.35rem;">${esc(item.title)}</h4>
              <p class="text-xs muted" style="margin:0;">${fmt(item.key_tip)}</p>
              <div class="text-xs font-bold mt-2 no-print" style="color:var(--emerald-600);">انتقال مباشر ⟵</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4 print-grid-2">
        <div class="card">
          <h4 class="font-extrabold text-base mb-2" style="margin:0 0 0.5rem;">🔥 أسئلة شبه مؤكدة (تكررت 5 – 6 مرات)</h4>
          <ul style="margin:0; padding-right:1.1rem;" class="text-sm">
            ${DATA.dashboard.semi_certain
              .map(
                (x) =>
                  `<li class="mb-2"><b>${esc(x.title)}</b> <span class="badge badge-amber">${esc(x.freq)}</span> <span class="text-xs muted">(${esc(x.slot)})</span></li>`
              )
              .join("")}
          </ul>
        </div>
        <div class="card">
          <h4 class="font-extrabold text-base mb-2" style="margin:0 0 0.5rem;">📌 أسئلة عالية التكرار (تكررت 3 – 4 مرات)</h4>
          <ul style="margin:0; padding-right:1.1rem;" class="text-sm">
            ${DATA.dashboard.high_frequency
              .map(
                (x) =>
                  `<li class="mb-2"><b>${esc(x.title)}</b> <span class="badge badge-blue">${esc(x.freq)}</span> <span class="text-xs muted">(${esc(x.slot)})</span></li>`
              )
              .join("")}
          </ul>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
          <h3 class="font-extrabold text-base" style="margin:0;">🛡️ الثغرات الامتحانية الهامة وتحذير الخلط (مكملة للمنهج)</h3>
          <div class="flex items-center gap-2">
            <span class="exam-gap-badge" style="margin:0;">⚠️ فجوة امتحانية هامة</span>
            <span class="exam-warn-badge" style="margin:0;">⚠️ تحذير خلط</span>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 print-grid-2">
          ${DATA.exam_gaps.map(renderGapBox).join("")}
        </div>
      </div>
    `;

    wrap.querySelectorAll("[data-jump-sec]").forEach((card) => {
      card.addEventListener("click", () => {
        switchSection(card.dataset.jumpSec, card.dataset.jumpId);
      });
    });
  }

  /* 2. SEVEN CHAPTERS (SKELETON CARDS + TABS) */
  function renderChapters() {
    const tabsEl = document.getElementById("chapterTabs");
    const bodyEl = document.getElementById("chaptersMount");
    if (!tabsEl || !bodyEl) return;

    tabsEl.innerHTML = DATA.chapters
      .map((ch) => {
        const done = !!state.masteredChapters[ch.id];
        return `
          <button class="chapter-pill ${state.activeChapter === ch.id ? "active" : ""}" data-ch="${esc(ch.id)}">
            ${done ? "✅ " : ""}${ch.number}. ${esc(ch.short_title)}
          </button>
        `;
      })
      .join("");

    tabsEl.querySelectorAll(".chapter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeChapter = btn.dataset.ch;
        renderChapters();
      });
    });

    const promptMap = {};
    if (PROMPTS && PROMPTS.infographics) {
      PROMPTS.infographics.forEach((inf) => (promptMap[inf.id] = inf));
    }
    const gapMap = {};
    DATA.exam_gaps.forEach((g) => (gapMap[g.id] = g));

    bodyEl.innerHTML = DATA.chapters
      .map((ch) => {
        const isVisible = state.activeChapter === ch.id;
        const done = !!state.masteredChapters[ch.id];
        const content = CONTENT && CONTENT.chapters ? CONTENT.chapters[ch.id] : null;
        const linkedInf = [ch.infographic_id, ch.secondary_infographic_id]
          .filter(Boolean)
          .map((id) => promptMap[id])
          .filter(Boolean);

        return `
          <div class="chapter-print-card card ${isVisible ? "" : "hidden"}" data-chapter-card="${esc(ch.id)}">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="badge badge-${esc(ch.weight_color)}">${esc(ch.exam_weight)}</span>
                  ${content ? '<span class="badge badge-emerald">✅ المحتوى مكتمل</span>' : '<span class="badge badge-slate">هيكل المرحلة 1 جاهز لحقن الشرح</span>'}
                </div>
                <h3 class="font-extrabold text-xl mt-2" style="margin-bottom:0;">${esc(ch.title)}</h3>
              </div>
              <label class="mastery-check">
                <input type="checkbox" data-ch-done="${esc(ch.id)}" ${done ? "checked" : ""}/>
                <span>أتممت مراجعة الباب</span>
              </label>
            </div>

            <div class="flex flex-wrap gap-1 mb-3">
              ${ch.quick_tags.map((t) => `<span class="badge badge-slate"># ${esc(t)}</span>`).join("")}
            </div>

            ${
              content
                ? ""
                : `<div class="grid grid-cols-1 md:grid-cols-2 gap-3 print-grid-2">
              ${ch.sections
                .map(
                  (sec, idx) => `
                <div style="background:var(--bg-subtle); border:1px solid var(--border); border-radius:10px; padding:0.75rem;">
                  <div class="text-xs font-extrabold" style="color:var(--emerald-600);">بطاقة فهم سريع ${idx + 1}</div>
                  <div class="font-bold text-sm mt-1">${esc(sec.title)}</div>
                  <div class="text-xs muted mt-2" style="border-top:1px dashed var(--border-strong); padding-top:0.35rem;">
                    ⏳ ${esc(sec.summary_slot)}
                  </div>
                </div>
              `
                )
                .join("")}
            </div>`
            }

            ${
              !content && linkedInf.length
                ? `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3">
                ${linkedInf
                  .map(
                    (inf) => `
                  <div class="visual-slot">
                    <div class="font-extrabold" style="color:var(--blue-700);">🎨 إنفوجرافيك مفاهيمي (Nano Banana): ${esc(inf.title_ar)}</div>
                    <div class="text-xs muted mt-1">${esc(inf.exam_link)}</div>
                    <div class="text-xs mt-1">مسار الأصل: <span class="font-mono">${esc(inf.target_filename)}</span> (البرومت جاهز في <code>assets/visual_prompts.json</code>)</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            `
                : ""
            }

            ${content ? renderChapterContent(ch, content) : ch.gap_ids.map((gid) => (gapMap[gid] ? renderGapBox(gapMap[gid]) : "")).join("")}
          </div>
        `;
      })
      .join("");

    bodyEl.querySelectorAll("[data-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeSub[btn.dataset.subCh] = btn.dataset.sub;
        renderChapters();
      });
    });

    bodyEl.querySelectorAll("[data-zoom-src]").forEach((el) => {
      el.addEventListener("click", () => openModal(el.dataset.zoomSrc, el.dataset.zoomTitle));
    });

    bodyEl.querySelectorAll("[data-ch-done]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.masteredChapters[cb.dataset.chDone] = cb.checked;
        saveProgress();
        renderChapters();
        renderDashboard();
      });
    });
  }

  /* 3. CHEMICAL FORMULA LAB (QUESTION 1) */
  function renderFormulas() {
    const mount = document.getElementById("formulasMount");
    const countBadge = document.getElementById("formulaCount");
    if (!mount) return;

    const q = state.formulaQuery.trim().toLowerCase();
    const list = DATA.formulas.filter((f) => {
      if (state.formulaFilter === "top" && !f.is_top) return false;
      if (state.formulaFilter === "ibn_khaldun" && !f.is_ibn_khaldun) return false;
      if (
        !["all", "top", "ibn_khaldun"].includes(state.formulaFilter) &&
        f.category !== state.formulaFilter
      ) {
        return false;
      }
      if (q) {
        const hay = `${f.name_ar} ${f.name_en} ${f.aliases} ${f.formula_text} ${f.tag}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });

    if (countBadge) countBadge.textContent = `${list.length} مركب`;

    if (!list.length) {
      mount.innerHTML = `<div class="card text-center muted">لا توجد مركبات مطابقة للبحث الحالي.</div>`;
      return;
    }

    mount.innerHTML = list
      .map((f) => {
        const done = !!state.masteredFormulas[f.id];
        const freqBadgeClass =
          f.freq >= 5 ? "badge-rose" : f.freq >= 3 ? "badge-amber" : f.is_ibn_khaldun ? "badge-violet" : "badge-blue";
        return `
          <article id="${esc(f.id)}" class="card formula-card">
            <div class="flex items-start justify-between gap-2">
              <div>
                <h3 class="font-extrabold text-base" style="margin:0;">${esc(f.name_ar)} <span class="text-xs muted font-semibold">(${esc(f.name_en)})</span></h3>
                <div class="text-xs muted">${esc(f.aliases)}</div>
              </div>
              <span class="badge ${freqBadgeClass}">${esc(f.freq_label)}</span>
            </div>

            <div class="formula-img-wrap" data-zoom-src="${esc(f.svg)}" data-zoom-title="${esc(f.name_ar + " — " + f.name_en)}">
              <img src="${esc(f.svg)}" alt="${esc(f.name_ar)}" loading="lazy"/>
            </div>

            <div class="flex items-center justify-between flex-wrap gap-2">
              <span dir="ltr" class="ltr font-mono text-xs font-bold" style="background:var(--bg-subtle); padding:0.2rem 0.5rem; border-radius:6px;">${esc(f.formula_text)}</span>
              <span class="badge badge-emerald">${esc(f.tag)}</span>
            </div>

            <div class="steps-box">
              <div class="font-extrabold text-xs" style="color:var(--emerald-700);">✍️ إزاي ترسمه في الورقة في 10 ثواني:</div>
              <ol>
                ${f.draw_steps.map((s) => `<li>${fmt(s)}</li>`).join("")}
              </ol>
            </div>

            <div class="text-xs" style="color:var(--amber-700); background:var(--amber-50); padding:0.4rem 0.65rem; border-radius:8px;">
              <b>💡 تنبيه امتحاني:</b> ${fmt(f.trap)}
            </div>

            <div class="flex items-center justify-between mt-1 no-print">
              <label class="mastery-check">
                <input type="checkbox" data-formula-done="${esc(f.id)}" ${done ? "checked" : ""}/>
                <span>${done ? "أتقنت رسمه ✓" : "علّم كـ متقَن"}</span>
              </label>
              <button class="btn text-xs" data-zoom-src="${esc(f.svg)}" data-zoom-title="${esc(f.name_ar + " — " + f.name_en)}">🔍 تكبير</button>
            </div>
          </article>
        `;
      })
      .join("");

    mount.querySelectorAll("[data-formula-done]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.masteredFormulas[cb.dataset.formulaDone] = cb.checked;
        saveProgress();
        renderFormulas();
        renderDashboard();
      });
    });

    mount.querySelectorAll("[data-zoom-src]").forEach((el) => {
      el.addEventListener("click", () => openModal(el.dataset.zoomSrc, el.dataset.zoomTitle));
    });
  }

  /* 4. EQUATIONS & INTERACTIVE NUCLEIC ACIDS DIAGRAM (QUESTION 2) */
  function renderEquations() {
    const treeMount = document.getElementById("nucleicTreeMount");
    const eqMount = document.getElementById("equationsMount");
    if (!treeMount || !eqMount) return;

    const byLevel = [[], [], [], [], []];
    DATA.nucleic_tree_nodes.forEach((n) => byLevel[n.level].push(n));
    const activeNode =
      DATA.nucleic_tree_nodes.find((n) => n.id === state.activeTreeNode) || DATA.nucleic_tree_nodes[0];

    treeMount.innerHTML = `
      <div class="tree-wrap" id="nucleic-tree">
        <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
          <div>
            <span class="badge badge-emerald">مثلث القمة 7/7 — السؤال الثاني</span>
            <h3 class="font-extrabold text-lg mt-1" style="margin-bottom:0;">🧬 الرسم التخطيطي التفاعلي لتحلل البروتينات والأحماض النووية</h3>
          </div>
          <span class="text-xs muted no-print">اضغط على أي مربع في المخطط لعرض التفاصيل والإنزيمات</span>
        </div>

        ${byLevel
          .map(
            (nodes, idx) => `
          <div class="tree-level">
            ${nodes
              .map(
                (n) => `
              <button class="tree-node ${n.id === activeNode.id ? "active" : ""}" data-tree-id="${esc(n.id)}">
                <div class="font-extrabold text-sm">${esc(n.title)}</div>
                <div class="text-xs muted">${esc(n.sub)}</div>
              </button>
            `
              )
              .join("")}
          </div>
          ${idx < byLevel.length - 1 ? `<div class="tree-arrow">▼</div>` : ""}
        `
          )
          .join("")}

        <div class="tree-detail">
          <div class="text-xs font-extrabold" style="color:var(--emerald-600);">📌 شرح العنصر المحدد: ${esc(activeNode.title)}</div>
          <p class="text-sm mt-1" style="margin-bottom:0;">${esc(activeNode.detail)}</p>
        </div>
      </div>
    `;

    treeMount.querySelectorAll("[data-tree-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTreeNode = btn.dataset.treeId;
        renderEquations();
      });
    });

    const rnaGap = DATA.exam_gaps.find((g) => g.id === "gap_rna_types");
    eqMount.innerHTML = `
      ${rnaGap ? renderGapBox(rnaGap) : ""}
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 print-grid-2">
        ${DATA.equations
          .map(
            (eq) => `
          <div class="card">
            <div class="flex items-center justify-between gap-2 mb-1">
              <span class="badge badge-blue">${esc(eq.chapter)}</span>
            </div>
            <h4 class="font-extrabold text-sm mt-1" style="margin-bottom:0.4rem;">${esc(eq.title)}</h4>
            <div dir="ltr" class="ltr font-mono text-xs p-3 w-full" style="background:var(--bg-subtle); border-radius:8px; border:1px solid var(--border); overflow-x:auto;">
              ${esc(eq.formula)}
            </div>
            <p class="text-xs muted mt-2" style="margin-bottom:0;">${fmt(eq.note)}</p>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  /* 5. COMPARISON MATRIX (QUESTION 3) */
  function renderComparisons() {
    const mount = document.getElementById("comparisonsMount");
    if (!mount) return;

    const list = DATA.comparisons.filter((c) => {
      if (state.compFilter === "all") return true;
      if (state.compFilter === "top") return c.is_top;
      return c.category === state.compFilter;
    });

    mount.innerHTML = list.map((comp) => renderComp(comp)).join("");
  }

  /* 6. IBN KHALDUN PREDICTIONS + SELF-TEST TRAP QUIZ */
  function renderIbnKhaldunAndQuiz() {
    const predMount = document.getElementById("predictionsMount");
    const quizMount = document.getElementById("quizMount");
    if (!predMount || !quizMount) return;

    const ik = DATA.ibn_khaldun;
    const gapMap = {};
    DATA.exam_gaps.forEach((g) => (gapMap[g.id] = g));
    const radarGaps = (ik.gap_ids || []).map((id) => gapMap[id]).filter(Boolean);

    predMount.innerHTML = `
      <div class="card mb-4">
        <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
          <h3 class="font-extrabold text-lg" style="margin:0;">🎯 الأسئلة الغادرة والمرشحة بقوة 2027</h3>
          <span class="badge badge-violet">محاكاة امتحان الغد 60 درجة</span>
        </div>
        <p class="text-sm muted mb-3">${fmt(ik.intro)}</p>

        ${
          ik.exam_shift && ik.exam_shift.length
            ? `<div class="grid grid-cols-1 md:grid-cols-3 gap-2 mb-3 print-grid-3">
                ${ik.exam_shift
                  .map(
                    (s) => `
                  <div style="background:var(--bg-subtle); border:1px solid var(--border); border-radius:9px; padding:0.55rem 0.7rem;">
                    <div class="text-xs font-extrabold" style="color:var(--blue-700);">📅 ${esc(s.era)}</div>
                    <div class="text-xs mt-1">${fmt(s.pattern)}</div>
                  </div>`
                  )
                  .join("")}
              </div>`
            : ""
        }

        ${
          ik.priority_highlights && ik.priority_highlights.length
            ? `<div class="grid grid-cols-1 md:grid-cols-3 gap-2 mb-4 print-grid-3">
                ${ik.priority_highlights
                  .map(
                    (h) => `
                  <div style="background:var(--emerald-50); border:1px solid var(--emerald-600); border-radius:9px; padding:0.55rem 0.7rem;">
                    <div class="text-xs font-extrabold" style="color:var(--emerald-700);">${esc(h.title)}</div>
                    <div class="text-xs mt-1">${fmt(h.text)}</div>
                  </div>`
                  )
                  .join("")}
              </div>`
            : ""
        }

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 print-grid-2">
          <div>
            <h4 class="font-extrabold text-sm mb-2">🧪 ${ik.candidate_compounds.length} مركبات مرشحة بقوة للسؤال الأول (الغدر + الإضافات):</h4>
            <div class="table-wrap">
              <table class="exam-table">
                <thead><tr><th>المركب</th><th>الصيغة / التركيب</th><th>سبب الترجيح</th></tr></thead>
                <tbody>
                  ${ik.candidate_compounds
                    .map(
                      (c) =>
                        `<tr><td>${fmt(c.name)}</td><td class="text-xs">${fmt(c.formula)}</td><td>${fmt(c.reason)}</td></tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
            ${ik.reserve_note ? `<div class="text-xs muted mt-2">📌 ${fmt(ik.reserve_note)}</div>` : ""}
          </div>

          <div class="flex flex-col gap-3">
            <div>
              <h4 class="font-extrabold text-sm mb-2">⚡ ${ik.short_explain_traps.length} أسئلة «اشرح باختصار» غادرة وأولوية قصوى:</h4>
              <div class="flex flex-col gap-2">
                ${ik.short_explain_traps
                  .map(
                    (t) => `
                  <div style="background:var(--bg-subtle); border:1px solid var(--border); border-radius:8px; padding:0.5rem 0.7rem;">
                    <div class="font-extrabold text-xs">${fmt(t.title)}</div>
                    <div class="text-xs muted mt-1">${fmt(t.key)}</div>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>

            ${
              ik.priority_comparisons && ik.priority_comparisons.length
                ? `<div>
                    <h4 class="font-extrabold text-sm mb-2">📋 ${ik.priority_comparisons.length} مقارنات عالية الأولوية والغدر:</h4>
                    <div class="flex flex-col gap-2">
                      ${ik.priority_comparisons
                        .map(
                          (mc) => `
                        <div class="radar-comp-jump" data-jump-comp="${esc(mc.target || "")}" style="background:var(--bg-subtle); border:1px solid var(--border); border-radius:8px; padding:0.45rem 0.7rem; cursor:pointer;">
                          <div class="font-extrabold text-xs">${fmt(mc.title)}</div>
                          <div class="text-xs muted mt-1">${fmt(mc.key)}</div>
                        </div>`
                        )
                        .join("")}
                    </div>
                  </div>`
                : ""
            }
          </div>
        </div>

        ${
          ik.three_traps && ik.three_traps.length
            ? `<div class="trap-box mt-3">
                <span class="tag">⚠️ 3 أفخاخ لا تدخل اللجنة دون معرفتها</span>
                <ul class="pts mt-1" style="margin-bottom:0;">
                  ${ik.three_traps.map((tr) => `<li>${fmt(tr)}</li>`).join("")}
                </ul>
              </div>`
            : ""
        }

        ${
          radarGaps.length
            ? `<div class="radar-gaps-wrap mt-4">
                <h4 class="font-extrabold text-sm mb-2">🛡️ الثغرات الامتحانية الهامة وتحذير الخلط (من التقرير المعدّل):</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${radarGaps.map(renderGapBox).join("")}
                </div>
              </div>`
            : ""
        }

        <div class="mt-4">
          <h4 class="font-extrabold text-sm mb-2">📝 محاكاة امتحان الغد (60 درجة = 20 + 20 + 20 — بضغط وقت الامتحان الحقيقي):</h4>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 print-grid-3">
            ${ik.mock_exam_60
              .map(
                (sec) => `
              <div style="background:var(--bg-subtle); border:1px solid var(--border); border-radius:10px; padding:0.7rem;">
                <div class="font-extrabold text-xs mb-2" style="color:var(--violet-700);">${esc(sec.q)}</div>
                <ol style="margin:0; padding-right:1.1rem;" class="text-xs">
                  ${sec.items.map((it) => `<li class="mb-1">${fmt(it)}</li>`).join("")}
                </ol>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    predMount.querySelectorAll("[data-jump-comp]").forEach((el) => {
      el.addEventListener("click", () => {
        if (el.dataset.jumpComp) {
          state.compFilter = "all";
          document.querySelectorAll("[data-comp-filter]").forEach((b) => b.classList.toggle("active", b.dataset.compFilter === "all"));
          renderComparisons();
          switchSection("comparisons", el.dataset.jumpComp);
        }
      });
    });

    // Interactive Quiz
    const answered = Object.keys(state.quizAnswers).length;
    const correctCount = DATA.quiz.filter((q) => state.quizAnswers[q.id] === q.correct).length;

    quizMount.innerHTML = `
      <div class="card">
        <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
          <div>
            <h3 class="font-extrabold text-lg" style="margin:0;">🎯 محاكي الاختبار الذاتي — ${DATA.quiz.length} سؤال فخ على كل الأبواب السبعة</h3>
            <p class="text-xs muted mt-1" style="margin:0;">3 أسئلة فخاخ مركّزة لكل باب مع تصحيح فوري وتفسير علمي من واقع امتحانات جامعة أسوان.</p>
          </div>
          <div class="flex items-center gap-2 quiz-controls">
            <span class="badge badge-emerald text-sm">النتيجة: ${correctCount} / ${DATA.quiz.length} (أجبت ${answered})</span>
            <button id="resetQuizBtn" class="btn text-xs">🔄 إعادة الاختبار</button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 print-grid-2">
          ${DATA.quiz
            .map((q, idx) => {
              const picked = state.quizAnswers[q.id];
              const isAnswered = picked !== undefined;
              const tagCls = q.tag.includes("⚠️") ? "badge-rose" : q.tag.includes("🔥") ? "badge-amber" : "badge-blue";
              return `
                <div class="quiz-card" style="background:var(--bg-subtle); border:1px solid var(--border); border-radius:10px; padding:0.85rem;">
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <span class="badge ${tagCls}">${esc(q.tag)}</span>
                    <span class="text-xs muted font-bold">سؤال ${idx + 1}</span>
                  </div>
                  <div class="font-bold text-sm mb-2">${fmt(q.question)}</div>
                  <div>
                    ${q.options
                      .map((opt, oi) => {
                        let cls = "quiz-opt";
                        if (isAnswered) {
                          if (oi === q.correct) cls += " is-correct";
                          else if (oi === picked && picked !== q.correct) cls += " is-wrong";
                        }
                        return `<button class="${cls}" data-qid="${esc(q.id)}" data-oid="${oi}" ${isAnswered ? "disabled" : ""}>${fmt(opt)}</button>`;
                      })
                      .join("")}
                  </div>
                  ${
                    isAnswered
                      ? `<div class="text-xs mt-2 p-2 no-print" style="background:var(--bg-card); border-radius:8px; border:1px solid var(--border);">
                          <b>${picked === q.correct ? "✅ إجابة صحيحة!" : "❌ راجع الفخ:"}</b> ${fmt(q.explanation)}
                        </div>`
                      : ""
                  }
                  <div class="text-xs muted print-only mt-1"><b>الإجابة الصحيحة:</b> ${fmt(q.options[q.correct])} — ${fmt(q.explanation)}</div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;

    quizMount.querySelectorAll("[data-qid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizAnswers[btn.dataset.qid] = Number(btn.dataset.oid);
        saveProgress();
        renderIbnKhaldunAndQuiz();
        renderDashboard();
      });
    });

    const resetBtn = document.getElementById("resetQuizBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.quizAnswers = {};
        saveProgress();
        renderIbnKhaldunAndQuiz();
        renderDashboard();
      });
    }
  }

  /* Zoom Lightbox Modal */
  function openModal(src, title) {
    const modal = document.getElementById("zoomModal");
    const img = document.getElementById("zoomImg");
    const lbl = document.getElementById("zoomTitle");
    if (!modal || !img || !lbl) return;
    img.src = src;
    img.alt = title;
    lbl.textContent = title;
    modal.classList.remove("hidden");
  }

  function closeModal() {
    const modal = document.getElementById("zoomModal");
    if (modal) modal.classList.add("hidden");
  }

  /* Wire Global Controls */
  function bindControls() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchSection(btn.dataset.target));
    });

    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    const printBtn = document.getElementById("printPdfBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        // Ensure formula & comparison filters show ALL items for complete 18-22p A4 PDF export
        const prevFF = state.formulaFilter;
        const prevFQ = state.formulaQuery;
        const prevCF = state.compFilter;
        state.formulaFilter = "all";
        state.formulaQuery = "";
        state.compFilter = "all";
        renderFormulas();
        renderComparisons();
        setTimeout(() => {
          window.print();
          state.formulaFilter = prevFF;
          state.formulaQuery = prevFQ;
          state.compFilter = prevCF;
          renderFormulas();
          renderComparisons();
        }, 120);
      });
    }

    document.querySelectorAll("[data-formula-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.formulaFilter = btn.dataset.formulaFilter;
        document.querySelectorAll("[data-formula-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderFormulas();
      });
    });

    const searchInput = document.getElementById("formulaSearch");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.formulaQuery = e.target.value;
        renderFormulas();
      });
    }

    document.querySelectorAll("[data-comp-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.compFilter = btn.dataset.compFilter;
        document.querySelectorAll("[data-comp-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderComparisons();
      });
    });

    const closeBtn = document.getElementById("closeModalBtn");
    const modal = document.getElementById("zoomModal");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  async function bootstrap() {
    initTheme();
    loadProgress();

    // Offline-first: prefer bundled window.BIOCHEM_DATA (works over file://), fallback to fetch()
    if (window.BIOCHEM_DATA) {
      DATA = window.BIOCHEM_DATA;
      PROMPTS = window.VISUAL_PROMPTS || null;
      CONTENT = window.CHAPTER_CONTENT || null;
    } else {
      const res = await fetch("data/chapters_skeleton.json");
      DATA = await res.json();
      try {
        const pr = await fetch("assets/visual_prompts.json");
        PROMPTS = await pr.json();
      } catch (_) {}
      try {
        const cr = await fetch("data/chapters_content.json");
        CONTENT = await cr.json();
      } catch (_) {}
    }

    mergeContent();

    bindControls();
    renderDashboard();
    renderChapters();
    renderFormulas();
    renderEquations();
    renderComparisons();
    renderIbnKhaldunAndQuiz();
    switchSection("dashboard");
  }

  document.addEventListener("DOMContentLoaded", bootstrap);
})();
