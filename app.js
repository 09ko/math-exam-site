(() => {
  const STORAGE_KEY = "math_notebook_exam_history_v1";
  const THEME_KEY = "math_notebook_theme";
  const ARABIC_LETTERS = ["أ", "ب", "ج", "د"];

  const unitsById = Object.fromEntries(window.UNITS.map((u) => [u.id, u]));

  const state = {
    selectedUnits: new Set(window.UNITS.map((u) => u.id)),
    mode: "exam",
    quiz: null, // { questions, answers, flagged, currentIndex, mode, startedAt, durationSec, timerId, lastConfig }
    reviewFilter: "all"
  };

  // ==================== Helpers ====================
  const $ = (id) => document.getElementById(id);

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatTime(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function tagPillHtml(tag) {
    let cls = "pill";
    if (tag.includes("نهائي") || tag.includes("درجات")) cls += " pill-final";
    else if (tag.includes("شهري")) cls += " pill-monthly";
    else if (tag.includes("مهم")) cls += " pill-important";
    return `<span class="${cls}">${tag}</span>`;
  }

  function loadHistory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveHistoryEntry(entry) {
    const list = loadHistory();
    list.unshift(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 40)));
  }

  // ==================== Theme ====================
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    document.documentElement.setAttribute("data-theme", saved);
    $("themeIcon").textContent = saved === "dark" ? "☀️" : "🌙";
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    $("themeIcon").textContent = next === "dark" ? "☀️" : "🌙";
  }

  // ==================== Navigation ====================
  function switchView(viewName) {
    if (state.quiz && state.quiz.timerId && viewName !== "quiz") {
      clearInterval(state.quiz.timerId);
      state.quiz.timerId = null;
    }
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    $(`view-${viewName}`).classList.add("active");
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });
    if (viewName === "home") renderHeroStats();
    if (viewName === "history") renderHistoryView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== Home & Builder ====================
  function renderHeroStats() {
    const history = loadHistory();
    const totalExams = history.length;
    const bestPct = totalExams ? Math.max(...history.map((h) => h.percent)) : 0;
    const markedCount = window.QUESTIONS.filter((q) => q.tags.length > 0).length;
    $("heroStats").innerHTML = `
      <div class="stat-box"><strong>${window.QUESTIONS.length}</strong><span>إجمالي الأسئلة</span></div>
      <div class="stat-box"><strong>${markedCount}</strong><span>أسئلة مهم/نهائي</span></div>
      <div class="stat-box"><strong>${totalExams ? bestPct + "%" : "—"}</strong><span>أعلى درجة لك</span></div>
    `;
  }

  function renderUnitsSelector() {
    const container = $("unitsSelector");
    container.innerHTML = window.UNITS.map((u) => {
      const count = window.QUESTIONS.filter((q) => q.unit === u.id).length;
      const isSelected = state.selectedUnits.has(u.id);
      return `
        <div class="unit-chip ${isSelected ? "selected" : ""}" data-unit="${u.id}" role="checkbox" aria-checked="${isSelected}" tabindex="0">
          <div class="unit-chip-icon">${u.icon}</div>
          <div class="unit-chip-info">
            <div class="unit-chip-title">${u.title}</div>
            <div class="unit-chip-meta">
              <span>${count} أسئلة</span>
              ${u.badges.slice(0, 2).map(tagPillHtml).join("")}
            </div>
          </div>
        </div>
      `;
    }).join("");

    container.querySelectorAll(".unit-chip").forEach((el) => {
      const toggle = () => {
        const id = el.dataset.unit;
        if (state.selectedUnits.has(id)) state.selectedUnits.delete(id);
        else state.selectedUnits.add(id);
        renderUnitsSelector();
        updateAvailableBadge();
      };
      el.addEventListener("click", toggle);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  function getFilteredPool(unitsSet, tagFilter) {
    return window.QUESTIONS.filter((q) => {
      if (!unitsSet.has(q.unit)) return false;
      if (tagFilter === "marked") return q.tags.length > 0;
      if (tagFilter === "نهائي") return q.tags.some((t) => t.includes("نهائي"));
      if (tagFilter === "شهري") return q.tags.some((t) => t.includes("شهري"));
      return true;
    });
  }

  function updateAvailableBadge() {
    const pool = getFilteredPool(state.selectedUnits, $("tagFilter").value);
    $("availableCountBadge").textContent = `متاح: ${pool.length} سؤالاً`;
    $("startCustomBtn").disabled = pool.length === 0;
    $("startLiveBtn").disabled = pool.length === 0;
  }

  // ==================== Quiz Lifecycle ====================
  function prepareQuestionItem(q, doShuffleOptions) {
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
    const opts = doShuffleOptions ? shuffle(indexed) : indexed;
    return {
      ...q,
      displayOptions: opts.map((o) => o.text),
      correctIndex: opts.findIndex((o) => o.isCorrect)
    };
  }

  function startQuiz({ pool, count, mode, durationMin, doShuffle, title }) {
    if (!pool.length) return;
    const ordered = doShuffle ? shuffle(pool) : pool.slice();
    const sliced = count === "all" ? ordered : ordered.slice(0, Number(count));
    const prepared = sliced.map((q) => prepareQuestionItem(q, doShuffle));

    if (state.quiz && state.quiz.timerId) {
      clearInterval(state.quiz.timerId);
    }

    const durationSec = Number(durationMin) > 0 ? Number(durationMin) * 60 : 0;
    state.quiz = {
      title: title || "اختبار مخصص",
      questions: prepared,
      answers: new Array(prepared.length).fill(null),
      revealedExp: new Set(),
      flagged: new Set(),
      currentIndex: 0,
      mode,
      startedAt: Date.now(),
      remainingSec: durationSec,
      durationSec,
      timerId: null,
      lastConfig: { pool, count, mode, durationMin, doShuffle, title }
    };

    $("quizModePill").textContent = mode === "practice" ? "⚡ اختبار مباشر (تصحيح فوري)" : "وضع الاختبار الرسمي";
    $("quizModePill").className = mode === "practice" ? "pill pill-important" : "pill pill-accent";
    $("liveScorePill").classList.toggle("hidden", mode !== "practice");

    const timerEl = $("quizTimer");
    if (durationSec > 0) {
      timerEl.classList.remove("hidden", "urgent");
      timerEl.textContent = `⏱ ${formatTime(durationSec)}`;
      state.quiz.timerId = setInterval(() => {
        state.quiz.remainingSec -= 1;
        timerEl.textContent = `⏱ ${formatTime(state.quiz.remainingSec)}`;
        if (state.quiz.remainingSec <= 120) timerEl.classList.add("urgent");
        if (state.quiz.remainingSec <= 0) {
          clearInterval(state.quiz.timerId);
          state.quiz.timerId = null;
          finishQuiz();
        }
      }, 1000);
    } else {
      timerEl.classList.add("hidden");
    }

    switchView("quiz");
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const qz = state.quiz;
    if (!qz) return;
    const idx = qz.currentIndex;
    const q = qz.questions[idx];
    const userAns = qz.answers[idx];
    const total = qz.questions.length;
    const answeredTotal = qz.answers.filter((a) => a !== null).length;

    $("quizCounter").textContent = `سؤال ${idx + 1} من ${total}`;
    $("answeredCount").textContent = `${answeredTotal} / ${total}`;
    $("quizProgressBar").style.width = `${((idx + 1) / total) * 100}%`;

    if (qz.mode === "practice") {
      let liveCorrect = 0;
      let liveWrong = 0;
      qz.questions.forEach((item, i) => {
        if (qz.answers[i] !== null) {
          if (qz.answers[i] === item.correctIndex) liveCorrect++;
          else liveWrong++;
        }
      });
      $("liveScorePill").textContent = `✓ ${liveCorrect} صح • ✗ ${liveWrong} خطأ`;
    }

    const isFlagged = qz.flagged.has(idx);
    $("flagBtn").textContent = isFlagged ? "🚩 مُميَّز" : "🚩 تمييز";
    $("flagBtn").classList.toggle("btn-warn", isFlagged);
    $("flagBtn").classList.toggle("btn-ghost", !isFlagged);

    const unitObj = unitsById[q.unit];
    $("qMeta").innerHTML = `
      <span class="pill pill-accent">${unitObj.title}</span>
      <span class="pill">صفحة الدفتر: ${q.page}</span>
      ${q.tags.map(tagPillHtml).join("")}
    `;

    $("qPrompt").innerHTML = q.prompt;

    const locked = qz.mode === "practice" && userAns !== null;
    $("optionsList").innerHTML = q.displayOptions
      .map((optHtml, i) => {
        let cls = "option-btn";
        if (qz.mode === "practice" && userAns !== null) {
          if (i === q.correctIndex) cls += " correct";
          else if (i === userAns) cls += " wrong";
        } else if (i === userAns) {
          cls += " selected";
        }
        return `
          <button type="button" class="${cls}" data-opt="${i}" ${locked ? "disabled" : ""}>
            <span class="option-letter">${ARABIC_LETTERS[i] || i + 1}</span>
            <span class="option-content">${optHtml}</span>
          </button>
        `;
      })
      .join("");

    $("optionsList").querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectOption(Number(btn.dataset.opt)));
    });

    const expBox = $("explanationBox");
    const showExpBtn = $("showExpBtn");
    const manualReveal = qz.revealedExp.has(idx);

    if (qz.mode === "practice") {
      showExpBtn.classList.remove("hidden");
      if (userAns !== null) {
        const ok = userAns === q.correctIndex;
        expBox.classList.remove("hidden", "is-correct", "is-wrong");
        expBox.classList.add(ok ? "is-correct" : "is-wrong");
        $("expTitle").textContent = ok ? "✅ إجابة صحيحة! — شرح الحل:" : "❌ إجابة خاطئة — الشرح الصحيح:";
        $("expBody").innerHTML = q.explanation;
        showExpBtn.classList.add("hidden");
      } else if (manualReveal) {
        expBox.classList.remove("hidden", "is-correct", "is-wrong");
        $("expTitle").textContent = "💡 شرح خطوات الحل:";
        $("expBody").innerHTML = q.explanation;
        showExpBtn.textContent = "إخفاء الشرح";
      } else {
        expBox.classList.add("hidden");
        showExpBtn.textContent = "💡 عرض شرح السؤال";
      }
    } else {
      showExpBtn.classList.add("hidden");
      expBox.classList.add("hidden");
    }

    $("prevBtn").disabled = idx === 0;
    $("nextBtn").textContent = idx === total - 1 ? "إنهاء وتسليم الاختبار ✓" : "التالي ←";

    renderNavigatorDots();
  }

  function renderNavigatorDots() {
    const qz = state.quiz;
    $("qDots").innerHTML = qz.questions
      .map((q, i) => {
        const ans = qz.answers[i];
        let cls = "q-dot";
        if (i === qz.currentIndex) cls += " current";
        else if (ans !== null) {
          if (qz.mode === "practice") cls += ans === q.correctIndex ? " correct" : " wrong";
          else cls += " answered";
        }
        if (qz.flagged.has(i)) cls += " flagged";
        return `<button type="button" class="${cls}" data-jump="${i}">${i + 1}</button>`;
      })
      .join("");

    $("qDots").querySelectorAll(".q-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        state.quiz.currentIndex = Number(dot.dataset.jump);
        renderCurrentQuestion();
      });
    });
  }

  function selectOption(optIdx) {
    const qz = state.quiz;
    if (!qz) return;
    if (qz.mode === "practice" && qz.answers[qz.currentIndex] !== null) return;
    qz.answers[qz.currentIndex] = optIdx;
    renderCurrentQuestion();
  }

  function finishQuiz() {
    const qz = state.quiz;
    if (!qz) return;
    if (qz.timerId) {
      clearInterval(qz.timerId);
      qz.timerId = null;
    }

    const elapsedSec = Math.max(1, Math.round((Date.now() - qz.startedAt) / 1000));
    const total = qz.questions.length;
    let correct = 0;
    let unanswered = 0;
    const perUnit = {};

    qz.questions.forEach((q, i) => {
      if (!perUnit[q.unit]) perUnit[q.unit] = { correct: 0, total: 0 };
      perUnit[q.unit].total += 1;
      if (qz.answers[i] === null) unanswered += 1;
      else if (qz.answers[i] === q.correctIndex) {
        correct += 1;
        perUnit[q.unit].correct += 1;
      }
    });

    const wrong = total - correct;
    const percent = Math.round((correct / total) * 100);

    saveHistoryEntry({
      date: new Date().toLocaleString("ar-SA", { dateStyle: "medium", timeStyle: "short" }),
      title: qz.title,
      mode: qz.mode,
      correct,
      total,
      percent,
      elapsedSec,
      perUnit
    });

    renderResultsView({ correct, wrong, unanswered, total, percent, elapsedSec, perUnit });
    switchView("results");
  }

  // ==================== Results & Review ====================
  function renderResultsView({ correct, wrong, unanswered, total, percent, elapsedSec, perUnit }) {
    const circumference = 2 * Math.PI * 52;
    const offset = circumference - (percent / 100) * circumference;
    const ring = $("scoreRingVal");
    ring.style.strokeDashoffset = circumference;
    ring.style.stroke = percent >= 80 ? "var(--emerald)" : percent >= 60 ? "var(--warn)" : "var(--danger)";
    requestAnimationFrame(() => {
      ring.style.strokeDashoffset = offset;
    });

    let grade = "يحتاج مراجعة";
    let headline = "لا بأس، راجع أخطاءك وأعد المحاولة!";
    if (percent >= 90) {
      grade = "ممتاز";
      headline = "أداء رائع جداً! أنت مستعد تماماً للاختبار 🎉";
    } else if (percent >= 80) {
      grade = "جيد جداً";
      headline = "ممتاز! بقيت تفاصيل بسيطة للدرجة الكاملة 👏";
    } else if (percent >= 65) {
      grade = "جيد";
      headline = "مستوى جيد — راجع الوحدات الأقل درجة أدناه 💪";
    }

    $("resultPercent").textContent = `${percent}%`;
    $("resultGrade").textContent = grade;
    $("resultHeadline").textContent = headline;
    $("resultSubline").textContent = `${state.quiz.title} • استغرقت ${formatTime(elapsedSec)}`;

    $("resultKpis").innerHTML = `
      <div class="kpi-chip" style="color:var(--emerald)">✓ صحيحة: ${correct} / ${total}</div>
      <div class="kpi-chip" style="color:var(--danger)">✗ خاطئة: ${wrong - unanswered}</div>
      ${unanswered > 0 ? `<div class="kpi-chip" style="color:var(--muted)">— غير مجاب: ${unanswered}</div>` : ""}
      <div class="kpi-chip">⏱ الوقت: ${formatTime(elapsedSec)}</div>
    `;

    $("retryWrongBtn").classList.toggle("hidden", wrong === 0);

    $("unitBreakdown").innerHTML = Object.entries(perUnit)
      .map(([uid, stats]) => {
        const pct = Math.round((stats.correct / stats.total) * 100);
        const cls = pct >= 80 ? "good" : pct >= 60 ? "mid" : "low";
        return `
          <div class="breakdown-row">
            <strong>${unitsById[uid].title}</strong>
            <div class="breakdown-bar"><div class="breakdown-fill ${cls}" style="width:${pct}%"></div></div>
            <span>${stats.correct}/${stats.total} (${pct}%)</span>
          </div>
        `;
      })
      .join("");

    state.reviewFilter = "all";
    document.querySelectorAll("#reviewFilter .seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.rfilter === "all");
    });
    renderReviewList();
  }

  function renderReviewList() {
    const qz = state.quiz;
    if (!qz) return;
    const filter = state.reviewFilter;

    const items = qz.questions
      .map((q, i) => ({ q, i, userAns: qz.answers[i], ok: qz.answers[i] === q.correctIndex }))
      .filter((item) => {
        if (filter === "wrong") return !item.ok;
        if (filter === "correct") return item.ok;
        return true;
      });

    if (!items.length) {
      $("reviewList").innerHTML = `<p class="muted">لا توجد أسئلة مطابقة لهذا الفلتر.</p>`;
      return;
    }

    $("reviewList").innerHTML = items
      .map(({ q, i, userAns, ok }) => {
        const userText = userAns === null ? "لم تُجب على هذا السؤال" : q.displayOptions[userAns];
        const correctText = q.displayOptions[q.correctIndex];
        return `
          <div class="review-item ${ok ? "ok" : "bad"}">
            <div class="q-meta">
              <span class="pill">${ok ? "✅ صحيح" : "❌ خطأ"} • سؤال ${i + 1}</span>
              <span class="pill pill-accent">${unitsById[q.unit].title}</span>
              <span class="pill">${q.page}</span>
              ${q.tags.map(tagPillHtml).join("")}
            </div>
            <div style="font-weight:700;margin-bottom:8px;">${q.prompt}</div>
            <div class="review-ans-grid">
              <div><strong>إجابتك:</strong> <span style="color:${ok ? "var(--emerald)" : "var(--danger)"}">${userText}</span></div>
              ${!ok ? `<div><strong>الإجابة الصحيحة:</strong> <span style="color:var(--emerald)">${correctText}</span></div>` : ""}
            </div>
            <div class="review-exp-box"><strong>💡 شرح الحل:</strong><br>${q.explanation}</div>
          </div>
        `;
      })
      .join("");
  }

  // ==================== Formulas View ====================
  function renderFormulas(query = "") {
    const q = query.trim().toLowerCase();
    const matched = window.UNITS.filter((u) => {
      if (!q) return true;
      const hay = `${u.title} ${u.summary} ${u.pages} ${u.formulas.map((f) => f.label + " " + f.body).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });

    if (!matched.length) {
      $("formulasContainer").innerHTML = `<div class="card"><p class="muted">لا توجد نتائج مطابقة للبحث «${query}».</p></div>`;
      return;
    }

    $("formulasContainer").innerHTML = matched
      .map(
        (u) => `
      <article class="formula-unit-card">
        <div class="formula-unit-head">
          <div>
            <h3>${u.title}</h3>
            <p class="muted">${u.summary}</p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <span class="pill">${u.pages}</span>
            ${u.badges.map(tagPillHtml).join("")}
            <button class="btn btn-primary btn-sm" data-practice-unit="${u.id}">اختبر هذه الوحدة ←</button>
          </div>
        </div>
        <div class="formula-list">
          ${u.formulas
            .map(
              (f) => `
            <div class="formula-item">
              <strong>${f.label}</strong>
              <div>${f.body}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </article>
    `
      )
      .join("");

    $("formulasContainer").querySelectorAll("[data-practice-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.dataset.practiceUnit;
        const pool = window.QUESTIONS.filter((item) => item.unit === uid);
        startQuiz({
          pool,
          count: "all",
          mode: "practice",
          durationMin: 0,
          doShuffle: true,
          title: `تدريب: ${unitsById[uid].title}`
        });
      });
    });
  }

  // ==================== History View ====================
  function renderHistoryView() {
    const history = loadHistory();
    const totals = {};
    window.UNITS.forEach((u) => {
      totals[u.id] = { correct: 0, total: 0 };
    });

    history.forEach((h) => {
      if (!h.perUnit) return;
      Object.entries(h.perUnit).forEach(([uid, st]) => {
        if (totals[uid]) {
          totals[uid].correct += st.correct;
          totals[uid].total += st.total;
        }
      });
    });

    $("overallMastery").innerHTML = window.UNITS.map((u) => {
      const st = totals[u.id];
      const pct = st.total ? Math.round((st.correct / st.total) * 100) : 0;
      const cls = !st.total ? "" : pct >= 80 ? "good" : pct >= 60 ? "mid" : "low";
      return `
        <div class="breakdown-row">
          <strong>${u.title}</strong>
          <div class="breakdown-bar"><div class="breakdown-fill ${cls}" style="width:${pct}%"></div></div>
          <span>${st.total ? `${pct}% (${st.correct}/${st.total})` : "لم يُختبر"}</span>
        </div>
      `;
    }).join("");

    if (!history.length) {
      $("historyList").innerHTML = `<p class="muted">لم تُجرِ أي اختبار بعد. ابدأ أول اختبار لك من صفحة الاختبارات!</p>`;
      return;
    }

    $("historyList").innerHTML = history
      .map(
        (h) => `
      <div class="history-row">
        <div>
          <strong>${h.title}</strong>
          <div class="muted">${h.date} • ${h.mode === "practice" ? "تدريب فوري" : "اختبار رسمي"} • المدة ${formatTime(h.elapsedSec)}</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <span class="pill ${h.percent >= 80 ? "pill-important" : h.percent >= 60 ? "pill-monthly" : "pill-final"}">
            ${h.percent}% (${h.correct}/${h.total})
          </span>
        </div>
      </div>
    `
      )
      .join("");
  }

  // ==================== Event Wiring ====================
  function bindEvents() {
    $("themeToggle").addEventListener("click", toggleTheme);
    $("brandHome").addEventListener("click", () => switchView("home"));

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    $("selectAllUnits").addEventListener("click", () => {
      window.UNITS.forEach((u) => state.selectedUnits.add(u.id));
      renderUnitsSelector();
      updateAvailableBadge();
    });

    $("clearAllUnits").addEventListener("click", () => {
      state.selectedUnits.clear();
      renderUnitsSelector();
      updateAvailableBadge();
    });

    document.querySelectorAll("#modeSegment .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        document.querySelectorAll("#modeSegment .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    $("tagFilter").addEventListener("change", updateAvailableBadge);

    $("quickFinal").addEventListener("click", () => {
      startQuiz({
        pool: window.QUESTIONS,
        count: 30,
        mode: "exam",
        durationMin: 30,
        doShuffle: true,
        title: "محاكاة الاختبار النهائي (30 سؤالاً)"
      });
    });

    $("quickMarked").addEventListener("click", () => {
      const pool = window.QUESTIONS.filter((q) => q.tags.length > 0);
      startQuiz({
        pool,
        count: "all",
        mode: "practice",
        durationMin: 0,
        doShuffle: true,
        title: "أسئلة مهم / شهري / نهائي"
      });
    });

    $("quickAll").addEventListener("click", () => {
      startQuiz({
        pool: window.QUESTIONS,
        count: "all",
        mode: "practice",
        durationMin: 0,
        doShuffle: false,
        title: "التدريب الشامل على جميع صفحات الدفتر"
      });
    });

    $("startLiveBtn").addEventListener("click", () => {
      const pool = getFilteredPool(state.selectedUnits, $("tagFilter").value);
      startQuiz({
        pool,
        count: $("countSelect").value,
        mode: "practice",
        durationMin: $("timerSelect").value,
        doShuffle: $("shuffleCheck").checked,
        title: `اختبار مباشر (${state.selectedUnits.size} وحدات)`
      });
    });

    $("startCustomBtn").addEventListener("click", () => {
      const pool = getFilteredPool(state.selectedUnits, $("tagFilter").value);
      startQuiz({
        pool,
        count: $("countSelect").value,
        mode: state.mode,
        durationMin: $("timerSelect").value,
        doShuffle: $("shuffleCheck").checked,
        title: `اختبار مخصص (${state.selectedUnits.size} وحدات)`
      });
    });

    $("prevBtn").addEventListener("click", () => {
      if (state.quiz && state.quiz.currentIndex > 0) {
        state.quiz.currentIndex -= 1;
        renderCurrentQuestion();
      }
    });

    $("nextBtn").addEventListener("click", () => {
      if (!state.quiz) return;
      if (state.quiz.currentIndex < state.quiz.questions.length - 1) {
        state.quiz.currentIndex += 1;
        renderCurrentQuestion();
      } else {
        const unanswered = state.quiz.answers.filter((a) => a === null).length;
        if (state.quiz.mode === "exam" && unanswered > 0 && !confirm(`لديك ${unanswered} سؤالاً لم تُجب عليه بعد. هل تريد تسليم الاختبار الآن؟`)) {
          return;
        }
        finishQuiz();
      }
    });

    $("showExpBtn").addEventListener("click", () => {
      if (!state.quiz) return;
      const i = state.quiz.currentIndex;
      if (state.quiz.revealedExp.has(i)) state.quiz.revealedExp.delete(i);
      else state.quiz.revealedExp.add(i);
      renderCurrentQuestion();
    });

    $("flagBtn").addEventListener("click", () => {
      if (!state.quiz) return;
      const i = state.quiz.currentIndex;
      if (state.quiz.flagged.has(i)) state.quiz.flagged.delete(i);
      else state.quiz.flagged.add(i);
      renderCurrentQuestion();
    });

    $("finishEarlyBtn").addEventListener("click", () => {
      if (!state.quiz) return;
      const unanswered = state.quiz.answers.filter((a) => a === null).length;
      if (unanswered > 0 && !confirm(`لديك ${unanswered} سؤالاً لم تُجب عليه بعد. هل تريد تسليم الاختبار الآن؟`)) {
        return;
      }
      finishQuiz();
    });

    $("retryWrongBtn").addEventListener("click", () => {
      if (!state.quiz) return;
      const wrongIds = new Set(
        state.quiz.questions
          .filter((q, i) => state.quiz.answers[i] !== q.correctIndex)
          .map((q) => q.id)
      );
      const pool = window.QUESTIONS.filter((q) => wrongIds.has(q.id));
      startQuiz({
        pool,
        count: "all",
        mode: "practice",
        durationMin: 0,
        doShuffle: true,
        title: "إعادة اختبار الأخطاء فقط"
      });
    });

    $("retakeSameBtn").addEventListener("click", () => {
      if (state.quiz && state.quiz.lastConfig) {
        startQuiz(state.quiz.lastConfig);
      }
    });

    $("backHomeBtn").addEventListener("click", () => switchView("home"));

    document.querySelectorAll("#reviewFilter .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.reviewFilter = btn.dataset.rfilter;
        document.querySelectorAll("#reviewFilter .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderReviewList();
      });
    });

    $("formulaSearch").addEventListener("input", (e) => renderFormulas(e.target.value));

    $("clearHistoryBtn").addEventListener("click", () => {
      if (confirm("هل تريد مسح جميع نتائجك السابقة؟")) {
        localStorage.removeItem(STORAGE_KEY);
        renderHistoryView();
        renderHeroStats();
      }
    });

    // Keyboard shortcuts during active quiz
    document.addEventListener("keydown", (e) => {
      if (!$("view-quiz").classList.contains("active") || !state.quiz) return;
      if (["1", "2", "3", "4"].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const q = state.quiz.questions[state.quiz.currentIndex];
        if (idx < q.displayOptions.length) selectOption(idx);
      } else if (e.key === "Enter") {
        e.preventDefault();
        $("nextBtn").click();
      } else if (e.key === "ArrowLeft") {
        $("nextBtn").click();
      } else if (e.key === "ArrowRight") {
        $("prevBtn").click();
      }
    });
  }

  // ==================== Init ====================
  initTheme();
  renderHeroStats();
  renderUnitsSelector();
  updateAvailableBadge();
  renderFormulas();
  bindEvents();
})();
