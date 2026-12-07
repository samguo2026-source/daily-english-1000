(() => {
  "use strict";

  /* =========================================================
     data & constants
     ========================================================= */

  const DESKTOP_PAGE_SIZE = 20;
  const MOBILE_PAGE_SIZE = 10;
  const STORAGE_KEYS = {
    mastered: "dailyEnglish1000.mastered.v1",
    favorites: "dailyEnglish1000.favorites.v1",
    settings: "dailyEnglish1000.settings.v1",
    hideChinese: "dailyEnglish1000.hideChinese.v1"
  };

  const CATEGORY_BY_ID = new Map(CATEGORIES.map((category) => [category.id, category]));
  const ALL_SENTENCES = SENTENCES.map((sentence, index) => {
    const category = CATEGORY_BY_ID.get(sentence.cat);
    return {
      ...sentence,
      id: sentence.id || `${sentence.cat}-${String(index + 1).padStart(4, "0")}`,
      number: index + 1,
      categoryName: category?.name || sentence.cat,
      categoryColor: category?.color || "#d25e3b"
    };
  });
  const SENTENCE_BY_ID = new Map(ALL_SENTENCES.map((sentence) => [sentence.id, sentence]));

  const SEARCH_INDEX = new Map(
    ALL_SENTENCES.map((sentence) => [
      sentence.id,
      normalizeSearch([sentence.en, sentence.zh].join(" "))
    ])
  );

  const STATUS_LABELS = {
    all: "全部",
    learning: "未掌握",
    mastered: "已掌握",
    favorites: "收藏"
  };

  /* =========================================================
     state & elements
     ========================================================= */

  const state = {
    query: "",
    category: "all",
    filter: "all",
    page: 1,
    hideChinese: false
  };

  const study = {
    mastered: loadSet(STORAGE_KEYS.mastered),
    favorites: loadSet(STORAGE_KEYS.favorites)
  };

  const settings = loadSettings();

  const elements = {
    body: document.body,
    heroForm: document.getElementById("heroSearchForm"),
    heroInput: document.getElementById("heroSearchInput"),
    libraryForm: document.getElementById("librarySearchForm"),
    libraryInput: document.getElementById("librarySearchInput"),
    clearSearch: document.getElementById("clearSearch"),
    headerSearch: document.getElementById("headerSearch"),
    categoryTabs: document.getElementById("categoryTabs"),
    statusFilter: document.getElementById("statusFilter"),
    sentenceGrid: document.getElementById("sentenceGrid"),
    resultSummary: document.getElementById("resultSummary"),
    pagination: document.getElementById("pagination"),
    libraryFrame: document.querySelector(".library-frame"),
    hideChineseToggle: document.getElementById("hideChineseToggle"),
    masteredCount: document.getElementById("masteredCount"),
    favoriteCount: document.getElementById("favoriteCount"),
    progressPercent: document.getElementById("progressPercent"),
    progressBar: document.getElementById("progressBar"),
    progressHint: document.getElementById("progressHint"),
    progressCard: document.getElementById("progressCard"),
    navProgress: document.getElementById("navProgress"),
    heroNumber: document.getElementById("heroNumber"),
    heroEnglish: document.getElementById("heroEnglish"),
    heroChinese: document.getElementById("heroChinese"),
    heroPlay: document.getElementById("heroPlay"),
    heroShuffle: document.getElementById("heroShuffle"),
    settingsDialog: document.getElementById("settingsDialog"),
    settingsButton: document.getElementById("settingsButton"),
    settingsClose: document.getElementById("settingsClose"),
    settingsDone: document.getElementById("settingsDone"),
    voiceSelect: document.getElementById("voiceSelect"),
    voiceNote: document.getElementById("voiceNote"),
    rateRange: document.getElementById("rateRange"),
    rateOutput: document.getElementById("rateOutput"),
    testWord: document.getElementById("testWord"),
    testSentence: document.getElementById("testSentence"),
    speechDock: document.getElementById("speechDock"),
    speechKind: document.getElementById("speechKind"),
    speechText: document.getElementById("speechText"),
    speechStop: document.getElementById("speechStop"),
    toast: document.getElementById("toast")
  };

  const speech = {
    synth: "speechSynthesis" in window ? window.speechSynthesis : null,
    voices: [],
    run: 0,
    dockTimer: 0,
    activeButton: null,
    activeCard: null
  };

  let heroSentence = null;
  let toastTimer = 0;
  let searchTimer = 0;
  let resizeTimer = 0;
  let firstRender = true;
  let composing = false;
  let lastPageSize = getPageSize();

  /* =========================================================
     storage helpers
     ========================================================= */

  function loadSet(key) {
    try {
      const raw = window.localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : []);
    } catch {
      return new Set();
    }
  }

  function saveSet(key, set) {
    try {
      window.localStorage.setItem(key, JSON.stringify([...set]));
    } catch {
      /* 本地文件或隐私模式下可能不可写，不影响当前会话 */
    }
  }

  function loadSettings() {
    const defaults = { voiceURI: "", rate: 0.9 };
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.settings);
      const parsed = raw ? JSON.parse(raw) : null;
      if (!parsed || typeof parsed !== "object") return defaults;
      const rate = Number(parsed.rate);
      return {
        voiceURI: typeof parsed.voiceURI === "string" ? parsed.voiceURI : "",
        rate: Number.isFinite(rate) ? Math.min(1.2, Math.max(0.6, rate)) : defaults.rate
      };
    } catch {
      return defaults;
    }
  }

  function saveSettings() {
    try {
      window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {
      /* 忽略存储失败 */
    }
  }

  function loadHideChinese() {
    try {
      return window.localStorage.getItem(STORAGE_KEYS.hideChinese) === "1";
    } catch {
      return false;
    }
  }

  /* =========================================================
     text helpers
     ========================================================= */

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };
      return entities[character];
    });
  }

  function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function normalizeSearch(value) {
    return String(value ?? "")
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, " ")
      .trim();
  }

  function tokenizeQuery(value) {
    const normalized = normalizeSearch(value);
    if (!normalized) return [];
    const parts = normalized.match(/[\u3400-\u9fff]+|[a-z0-9]+(?:['-][a-z0-9]+)*/g) || [];
    return [...new Set(parts.filter(Boolean))];
  }

  function highlightTokens(value, tokens) {
    if (!tokens.length) return escapeHtml(value);

    const prepared = [...new Set(tokens)]
      .filter(Boolean)
      .sort((left, right) => right.length - left.length);

    if (!prepared.length) return escapeHtml(value);

    const pattern = new RegExp(`(${prepared.map(escapeRegExp).join("|")})`, "gi");
    return String(value)
      .split(pattern)
      .map((part, index) =>
        index % 2 === 1 ? `<mark>${escapeHtml(part)}</mark>` : escapeHtml(part)
      )
      .join("");
  }

  function safeColor(value) {
    return /^#[0-9a-f]{3,8}$/i.test(String(value || "")) ? value : "#d25e3b";
  }

  function formatRate(value) {
    return String(Number(value).toFixed(2)).replace(/0+$/, "").replace(/\.$/, "");
  }

  function padNumber(value) {
    return String(value).padStart(3, "0");
  }

  function getPageSize() {
    return window.matchMedia("(max-width: 760px)").matches
      ? MOBILE_PAGE_SIZE
      : DESKTOP_PAGE_SIZE;
  }

  /* =========================================================
     search & filters
     ========================================================= */

  function matchesQuery(sentence, tokens) {
    if (!tokens.length) return true;
    const haystack = SEARCH_INDEX.get(sentence.id) || "";
    return tokens.every((token) => haystack.includes(token));
  }

  function matchesStatus(sentence) {
    switch (state.filter) {
      case "mastered":
        return study.mastered.has(sentence.id);
      case "learning":
        return !study.mastered.has(sentence.id);
      case "favorites":
        return study.favorites.has(sentence.id);
      default:
        return true;
    }
  }

  function getResults() {
    const tokens = tokenizeQuery(state.query);
    const base = ALL_SENTENCES.filter(
      (sentence) => matchesStatus(sentence) && matchesQuery(sentence, tokens)
    );

    const categoryCounts = new Map();
    base.forEach((sentence) => {
      categoryCounts.set(sentence.cat, (categoryCounts.get(sentence.cat) || 0) + 1);
    });

    const list =
      state.category === "all"
        ? base
        : base.filter((sentence) => sentence.cat === state.category);

    return { tokens, base, list, categoryCounts };
  }

  /* =========================================================
     rendering: category tabs
     ========================================================= */

  function renderCategories(categoryCounts, baseCount) {
    const tabs = [
      `<button class="category-tab" type="button" data-category="all" aria-pressed="${
        state.category === "all"
      }" style="--tab-color:#21322b">
        <span class="tab-mark" aria-hidden="true"></span>
        全部
        <span class="tab-count">${baseCount}</span>
      </button>`,
      ...CATEGORIES.map(
        (category) => `
          <button class="category-tab" type="button" data-category="${escapeHtml(
            category.id
          )}" aria-pressed="${state.category === category.id}" style="--tab-color:${safeColor(
            category.color
          )}">
            <span class="tab-mark" aria-hidden="true"></span>
            ${escapeHtml(category.name)}
            <span class="tab-count">${categoryCounts.get(category.id) || 0}</span>
          </button>
        `
      )
    ];

    elements.categoryTabs.innerHTML = tabs.join("");
  }

  /* =========================================================
     rendering: sentence cards
     ========================================================= */

  function markWord(word, tokens) {
    const lower = word.toLowerCase();
    const shouldMark = tokens.some((token) => {
      if (!/^[a-z0-9']+$/i.test(token)) return false;
      return token.length === 1 ? lower === token : lower.includes(token);
    });

    return shouldMark ? `<mark>${escapeHtml(word)}</mark>` : escapeHtml(word);
  }

  function spellWords(text, tokens) {
    const wordPattern = /[A-Za-z0-9]+(?:['’][A-Za-z0-9]+)*(?:-[A-Za-z0-9]+)*/g;
    let output = "";
    let lastIndex = 0;
    let match;

    while ((match = wordPattern.exec(text)) !== null) {
      output += escapeHtml(text.slice(lastIndex, match.index));
      const word = match[0];
      output += `<button class="word" type="button" data-word="${escapeHtml(
        word
      )}" aria-label="朗读单词 ${escapeHtml(word)}" title="点击朗读 ${escapeHtml(
        word
      )}">${markWord(word, tokens)}</button>`;
      lastIndex = match.index + word.length;
    }

    output += escapeHtml(text.slice(lastIndex));
    return output;
  }

  function sentenceCard(sentence, index, tokens, animate) {
    const mastered = study.mastered.has(sentence.id);
    const favorite = study.favorites.has(sentence.id);
    const category = CATEGORY_BY_ID.get(sentence.cat);
    const categoryStyle = `--cat-color:${safeColor(category?.color)}`;

    return `
      <article
        class="sentence-card${mastered ? " is-mastered" : ""}${
          animate ? "" : " no-anim"
        }"
        data-id="${escapeHtml(sentence.id)}"
        style="--i:${Math.min(index, 10)};${categoryStyle}"
      >
        <div class="card-top">
          <span class="card-number">${padNumber(sentence.number)}</span>
          <span class="card-category">${escapeHtml(sentence.categoryName)}</span>
          <div class="card-tools">
            <button
              class="card-icon-button${favorite ? " is-active" : ""}"
              type="button"
              data-action="favorite"
              aria-pressed="${favorite}"
              aria-label="${favorite ? "取消收藏" : "收藏这句话"}"
              title="${favorite ? "取消收藏" : "收藏"}"
            >
              <svg class="icon" aria-hidden="true"><use href="#i-heart"></use></svg>
            </button>
            <button
              class="learn-toggle${mastered ? " is-active" : ""}"
              type="button"
              data-action="learn"
              aria-pressed="${mastered}"
              aria-label="${mastered ? "取消已掌握标记" : "标记为已掌握"}"
            >
              <svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>
              <span>${mastered ? "已掌握" : "标记掌握"}</span>
            </button>
          </div>
        </div>

        <p class="english" lang="en">${spellWords(sentence.en, tokens)}</p>
        <p class="chinese" lang="zh-CN"${
          state.hideChinese
            ? ' tabindex="0" role="button" aria-label="显示中文翻译" title="点击显示中文翻译"'
            : ""
        }>${highlightTokens(sentence.zh, tokens)}</p>

        <div class="card-bottom">
          <button class="play-sentence" type="button" data-action="play" aria-label="播放整句：${escapeHtml(
            sentence.en
          )}">
            <svg class="icon" aria-hidden="true"><use href="#i-play"></use></svg>
            播放整句
          </button>
          <button class="slow-sentence" type="button" data-action="slow" aria-label="慢速播放整句：${escapeHtml(
            sentence.en
          )}">
            <svg class="icon" aria-hidden="true"><use href="#i-volume"></use></svg>
            0.7×
          </button>
          <span class="word-hint">点单词发音</span>
          <button class="copy-sentence" type="button" data-action="copy" aria-label="复制这句中英文">
            <svg class="icon" aria-hidden="true"><use href="#i-copy"></use></svg>
          </button>
        </div>
      </article>
    `;
  }

  function renderEmpty() {
    const category = state.category === "all" ? null : CATEGORY_BY_ID.get(state.category);
    let kicker = "NO MATCHES";
    let title = "没有找到匹配的句子";
    let copy = "换一个更短的关键词，或者清除筛选后再看看。";

    if (!state.query && state.filter === "favorites") {
      kicker = "YOUR FAVORITES";
      title = "收藏夹还是空的";
      copy = "在句子卡片右上角点一下爱心，想反复练的句子就会出现在这里。";
    } else if (!state.query && state.filter === "mastered") {
      kicker = "PROGRESS";
      title = "还没有标记已掌握的句子";
      copy = "学会一句，就点一下卡片上的「标记掌握」。进度会保存在这台设备里。";
    } else if (!state.query && state.filter === "learning") {
      kicker = "ALL DONE";
      title = "这 1000 句都掌握了";
      copy = "可以切回「全部」，随机挑几句复习，或者继续练发音。";
    } else if (state.query) {
      kicker = "SEARCH";
      title = "这次没有搜到";
      copy = `试试更短的关键词，比如「咖啡」而不是完整句子，或只保留英文关键词。`;
    }

    if (category && !state.query && state.filter === "all") {
      title = `「${category.name}」暂时没有句子`;
      copy = "换一个场景，或者清除筛选查看全部 1000 句。";
    }

    elements.sentenceGrid.innerHTML = `
      <div class="empty-state">
        <span class="empty-kicker">${kicker}</span>
        <strong>${escapeHtml(title)}</strong>
        <p>${escapeHtml(copy)}</p>
        <div class="empty-actions">
          ${
            state.query
              ? `<button class="empty-button primary" type="button" data-empty="clear-search">清空搜索</button>`
              : `<button class="empty-button primary" type="button" data-empty="show-all">查看全部 1000 句</button>`
          }
          ${
            state.query || state.filter !== "all" || state.category !== "all"
              ? `<button class="empty-button" type="button" data-empty="reset-all">重置所有筛选</button>`
              : ""
          }
        </div>
      </div>
    `;
  }

  function renderCards(list, tokens, animate) {
    if (!list.length) {
      renderEmpty();
      return;
    }

    const pageSize = getPageSize();
    const start = (state.page - 1) * pageSize;
    const pageItems = list.slice(start, start + pageSize);
    elements.sentenceGrid.innerHTML = pageItems
      .map((sentence, index) => sentenceCard(sentence, index, tokens, animate))
      .join("");
  }

  function applyChineseMode() {
    elements.sentenceGrid.querySelectorAll(".chinese").forEach((node) => {
      if (state.hideChinese) {
        node.tabIndex = 0;
        node.setAttribute("role", "button");
        node.setAttribute("aria-label", "显示中文翻译");
        node.title = "点击显示中文翻译";
      } else {
        node.removeAttribute("tabindex");
        node.removeAttribute("role");
        node.removeAttribute("aria-label");
        node.removeAttribute("title");
      }
    });
  }

  /* =========================================================
     rendering: summary, pagination, progress
     ========================================================= */

  function renderSummary(list) {
    const total = list.length;
    const pageSize = getPageSize();
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const page = Math.min(state.page, totalPages);
    const start = total ? (page - 1) * pageSize + 1 : 0;
    const end = Math.min(page * pageSize, total);
    const filterLabel = state.filter === "all" ? "" : STATUS_LABELS[state.filter];
    const category =
      state.category === "all" ? null : CATEGORY_BY_ID.get(state.category);

    let summary;

    if (!total) {
      summary = state.query
        ? `没有找到与「<em>${escapeHtml(state.query.trim())}</em>」相关的句子`
        : "当前筛选下没有句子";
    } else {
      const parts = [`共 <strong>${total}</strong> 句`];
      if (category) parts.push(escapeHtml(category.name));
      if (filterLabel) parts.push(escapeHtml(filterLabel));
      if (state.query.trim()) {
        parts.push(`搜索「<em>${escapeHtml(state.query.trim())}</em>」`);
      }
      summary = `${parts.join(" · ")} · 第 ${start}–${end} 句`;
    }

    elements.resultSummary.innerHTML = summary;
    elements.resultSummary.dataset.total = String(total);
    elements.resultSummary.dataset.page = String(page);
    const pageSizeNote = document.getElementById("pageSizeNote");
    if (pageSizeNote) pageSizeNote.textContent = `每页 ${pageSize} 句`;
    return { total, totalPages, page };
  }

  function buildPageList(current, total) {
    if (total <= 7) {
      return Array.from({ length: total }, (_, index) => index + 1);
    }

    if (current <= 4) {
      return [1, 2, 3, 4, 5, "ellipsis", total];
    }

    if (current >= total - 3) {
      return [1, "ellipsis", total - 4, total - 3, total - 2, total - 1, total];
    }

    return [1, "ellipsis", current - 1, current, current + 1, "ellipsis", total];
  }

  function renderPagination(totalPages, currentPage) {
    if (totalPages <= 1) {
      elements.pagination.innerHTML = "";
      return;
    }

    const pages = buildPageList(currentPage, totalPages);
    const buttons = pages.map((page) =>
      page === "ellipsis"
        ? `<span class="page-ellipsis" aria-hidden="true">…</span>`
        : `<button class="page-button" type="button" data-page="${page}" ${
            page === currentPage ? 'aria-current="page"' : ""
          } aria-label="第 ${page} 页">${page}</button>`
    );

    elements.pagination.innerHTML = `
      <button class="page-button" type="button" data-page="${currentPage - 1}" ${
        currentPage === 1 ? "disabled" : ""
      } aria-label="上一页">
        <svg class="icon" aria-hidden="true"><use href="#i-arrow-left"></use></svg>
      </button>
      ${buttons.join("")}
      <button class="page-button" type="button" data-page="${currentPage + 1}" ${
        currentPage === totalPages ? "disabled" : ""
      } aria-label="下一页">
        <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"></use></svg>
      </button>
    `;
  }

  function updateProgress() {
    const total = ALL_SENTENCES.length;
    let mastered = 0;
    ALL_SENTENCES.forEach((sentence) => {
      if (study.mastered.has(sentence.id)) mastered += 1;
    });

    const favoriteCount = ALL_SENTENCES.reduce(
      (count, sentence) => count + (study.favorites.has(sentence.id) ? 1 : 0),
      0
    );
    const percent = total ? (mastered / total) * 100 : 0;

    elements.masteredCount.textContent = mastered.toLocaleString("en-US");
    elements.favoriteCount.textContent = favoriteCount.toLocaleString("en-US");
    elements.progressPercent.textContent = `${Number(percent.toFixed(1))}%`;
    elements.progressBar.style.width = `${percent}%`;

    if (mastered >= total) {
      elements.progressHint.textContent = "全部掌握，回去随机复习吧";
    } else if (mastered === 0) {
      elements.progressHint.textContent = "每天 10 句，100 天走完";
    } else {
      elements.progressHint.textContent = `还差 ${(total - mastered).toLocaleString(
        "en-US"
      )} 句`;
    }
  }

  /* =========================================================
     main render
     ========================================================= */

  function render(options = {}) {
    const { animate = true } = options;
    const results = getResults();
    const totalPages = Math.max(1, Math.ceil(results.list.length / getPageSize()));

    if (state.page > totalPages) state.page = totalPages;
    if (state.page < 1) state.page = 1;

    const summary = renderSummary(results.list);
    renderCategories(results.categoryCounts, results.base.length);
    renderCards(results.list, results.tokens, animate);
    applyChineseMode();
    renderPagination(summary.totalPages, summary.page);
    updateProgress();
    updateSearchControls();

    if (firstRender) {
      firstRender = false;
      elements.body.classList.add("is-ready");
    }
  }

  function updateSearchControls() {
    const hasQuery = Boolean(state.query.trim());
    elements.clearSearch.hidden = !hasQuery;
    elements.heroInput.value = state.query;
    elements.libraryInput.value = state.query;
    elements.hideChineseToggle.setAttribute("aria-pressed", String(state.hideChinese));
    const use = elements.hideChineseToggle.querySelector("use");
    const label = elements.hideChineseToggle.querySelector("span");
    if (use) use.setAttribute("href", state.hideChinese ? "#i-eye" : "#i-eye-off");
    if (label) label.textContent = state.hideChinese ? "显示中文" : "隐藏中文";
  }

  /* =========================================================
     study actions
     ========================================================= */

  function toggleFavorite(id) {
    if (study.favorites.has(id)) {
      study.favorites.delete(id);
      showToast("已取消收藏");
    } else {
      study.favorites.add(id);
      showToast("已加入收藏");
    }
    saveSet(STORAGE_KEYS.favorites, study.favorites);
    render({ animate: false });
  }

  function toggleMastered(id) {
    if (study.mastered.has(id)) {
      study.mastered.delete(id);
      showToast("已取消「掌握」标记");
    } else {
      study.mastered.add(id);
      showToast("这句已掌握 · 进度已保存");
    }
    saveSet(STORAGE_KEYS.mastered, study.mastered);
    render({ animate: false });
  }

  async function copySentence(sentence) {
    const text = `${sentence.en}\n${sentence.zh}`;
    let copied = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      textarea.style.pointerEvents = "none";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      textarea.remove();
    }

    showToast(copied ? "已复制中英文句子" : "复制失败，请手动选择文本");
  }

  /* =========================================================
     speech
     ========================================================= */

  function showSpeechDock(kind, text) {
    window.clearTimeout(speech.dockTimer);
    elements.speechKind.textContent = kind;
    elements.speechText.textContent = text;
    elements.speechDock.hidden = false;
  }

  function clearSpeechHighlights() {
    if (speech.activeButton?.isConnected) {
      speech.activeButton.classList.remove("is-speaking");
    }
    if (speech.activeCard?.isConnected) {
      speech.activeCard.classList.remove("is-playing");
    }
    speech.activeButton = null;
    speech.activeCard = null;
  }

  function finishSpeech(run) {
    if (run !== speech.run) return;
    clearSpeechHighlights();
    window.clearTimeout(speech.dockTimer);
    speech.dockTimer = window.setTimeout(() => {
      if (run === speech.run) elements.speechDock.hidden = true;
    }, 480);
  }

  function cancelSpeech() {
    speech.run += 1;
    clearSpeechHighlights();
    window.clearTimeout(speech.dockTimer);
    elements.speechDock.hidden = true;
    if (speech.synth) speech.synth.cancel();
  }

  function speak(text, options = {}) {
    if (!speech.synth || typeof window.SpeechSynthesisUtterance !== "function") {
      showToast("当前浏览器不支持语音合成，请使用 Chrome、Edge 或 Safari");
      return;
    }

    const {
      rate = settings.rate,
      kind = "整句朗读",
      button = null,
      card = null
    } = options;

    speech.synth.cancel();
    clearSpeechHighlights();
    speech.run += 1;
    const run = speech.run;

    const utterance = new window.SpeechSynthesisUtterance(
      String(text).replace(/[’‘]/g, "'")
    );
    utterance.lang = "en-US";
    utterance.rate = rate;
    utterance.pitch = 1;
    utterance.volume = 1;

    const voice = speech.voices.find((item) => item.voiceURI === settings.voiceURI);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang || "en-US";
    }

    if (button) {
      speech.activeButton = button;
      button.classList.add("is-speaking");
    }

    if (card) {
      speech.activeCard = card;
      card.classList.add("is-playing");
    }

    showSpeechDock(kind, text);

    utterance.onend = () => finishSpeech(run);
    utterance.onerror = (event) => {
      if (run !== speech.run) return;
      finishSpeech(run);
      if (event.error !== "canceled" && event.error !== "interrupted") {
        showToast("发音没有成功，请检查系统语音或音量设置");
      }
    };

    try {
      speech.synth.speak(utterance);
    } catch {
      finishSpeech(run);
      showToast("发音没有成功，请稍后再试");
    }
  }

  function speakWord(word, button) {
    speak(word, { rate: 0.84, kind: "单词发音", button });
  }

  function speakSentence(sentence, options = {}) {
    const card = document.querySelector(
      `.sentence-card[data-id="${window.CSS?.escape ? window.CSS.escape(sentence.id) : sentence.id}"]`
    );
    speak(sentence.en, {
      rate: options.slow ? 0.68 : settings.rate,
      kind: options.slow ? "慢速跟读" : "整句朗读",
      card
    });
  }

  function refreshVoices() {
    if (!speech.synth) {
      elements.voiceNote.textContent = "当前浏览器不支持语音合成。";
      return;
    }

    const allVoices = speech.synth.getVoices?.() || [];
    speech.voices = allVoices
      .filter((voice) => /^en([-_]|$)/i.test(voice.lang || ""))
      .sort((left, right) => {
        const leftUS = /^en[-_]US/i.test(left.lang) ? 0 : 1;
        const rightUS = /^en[-_]US/i.test(right.lang) ? 0 : 1;
        if (leftUS !== rightUS) return leftUS - rightUS;
        return left.name.localeCompare(right.name);
      });

    const previousValue = elements.voiceSelect.value;
    const selectedValue =
      speech.voices.find((voice) => voice.voiceURI === settings.voiceURI)?.voiceURI ||
      (speech.voices.some((voice) => voice.voiceURI === previousValue) ? previousValue : "");

    elements.voiceSelect.innerHTML = [
      `<option value="">系统默认英语音色</option>`,
      ...speech.voices.map(
        (voice) =>
          `<option value="${escapeHtml(voice.voiceURI)}">${escapeHtml(
            voice.name
          )} · ${escapeHtml(voice.lang)}</option>`
      )
    ].join("");

    elements.voiceSelect.value = selectedValue;

    if (speech.voices.length) {
      const usCount = speech.voices.filter((voice) => /^en[-_]US/i.test(voice.lang)).length;
      elements.voiceNote.textContent = `已找到 ${speech.voices.length} 个英语音色${
        usCount ? `（${usCount} 个美式）` : ""
      }，推荐选择 en-US 音色。`;
    } else {
      elements.voiceNote.textContent =
        "系统暂时没有可用的英语音色，浏览器会尝试使用默认语音；可在系统设置中安装英语语音包。";
    }
  }

  /* =========================================================
     hero card
     ========================================================= */

  function renderHero(sentence) {
    heroSentence = sentence;
    elements.heroNumber.textContent = padNumber(sentence.number);
    elements.heroEnglish.innerHTML = spellWords(sentence.en, []);
    elements.heroChinese.textContent = sentence.zh;
    elements.heroPlay.setAttribute("aria-label", `播放整句：${sentence.en}`);
  }

  function dayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / 86400000);
  }

  function pickHero(offset = 0) {
    if (!ALL_SENTENCES.length) return;
    const index =
      offset === 0
        ? dayOfYear() % ALL_SENTENCES.length
        : Math.floor(Math.random() * ALL_SENTENCES.length);
    renderHero(ALL_SENTENCES[index]);
  }

  /* =========================================================
     search actions
     ========================================================= */

  function scrollToLibrary() {
    if (!elements.libraryFrame) return;
    const top =
      elements.libraryFrame.getBoundingClientRect().top +
      window.scrollY -
      (window.innerWidth <= 760 ? 78 : 88);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    window.scrollTo({ top, behavior });
  }

  function focusLibrarySearch() {
    scrollToLibrary();
    window.setTimeout(() => {
      elements.libraryInput.focus({ preventScroll: true });
      elements.libraryInput.select();
    }, 260);
  }

  function setQuery(value, options = {}) {
    const nextValue = String(value ?? "");
    const wasEmpty = !state.query.trim();

    window.clearTimeout(searchTimer);
    state.query = nextValue;
    if (wasEmpty && nextValue.trim()) {
      state.category = "all";
      state.filter = "all";
      updateStatusFilter();
    }
    state.page = 1;
    updateSearchControls();
    render();

    if (options.scroll) scrollToLibrary();
    if (options.focus) {
      elements.libraryInput.focus({ preventScroll: true });
    }
  }

  function clearSearch(options = {}) {
    window.clearTimeout(searchTimer);
    state.query = "";
    state.page = 1;
    updateSearchControls();
    render();
    if (options.focus) elements.libraryInput.focus({ preventScroll: true });
  }

  function selectScene(categoryId) {
    if (!CATEGORY_BY_ID.has(categoryId)) return;
    window.clearTimeout(searchTimer);
    state.query = "";
    state.category = categoryId;
    state.filter = "all";
    state.page = 1;
    updateSearchControls();
    updateStatusFilter();
    render();
    scrollToLibrary();

    const active = elements.categoryTabs.querySelector(
      `[data-category="${categoryId}"]`
    );
    active?.focus({ preventScroll: true });
  }

  function resetAllFilters() {
    window.clearTimeout(searchTimer);
    state.query = "";
    state.category = "all";
    state.filter = "all";
    state.page = 1;
    updateSearchControls();
    updateStatusFilter();
    render();
  }

  function updateStatusFilter() {
    elements.statusFilter.querySelectorAll("[data-filter]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === state.filter));
    });
  }

  /* =========================================================
     toast
     ========================================================= */

  function showToast(message) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.hidden = false;
    toastTimer = window.setTimeout(() => {
      elements.toast.hidden = true;
    }, 2200);
  }

  /* =========================================================
     events: search & filters
     ========================================================= */

  function handleSearchInput(value) {
    const wasEmpty = !state.query.trim();
    state.query = value;

    if (wasEmpty && value.trim()) {
      state.category = "all";
      state.filter = "all";
      state.page = 1;
      updateStatusFilter();
    }

    state.page = 1;
    elements.heroInput.value = value;
    elements.libraryInput.value = value;
    elements.clearSearch.hidden = !value.trim();

    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => render(), 140);
  }

  elements.heroInput.addEventListener("input", (event) => {
    if (composing || event.isComposing) return;
    handleSearchInput(event.target.value);
  });

  elements.libraryInput.addEventListener("input", (event) => {
    if (composing || event.isComposing) return;
    handleSearchInput(event.target.value);
  });

  [elements.heroInput, elements.libraryInput].forEach((input) => {
    input.addEventListener("compositionstart", () => {
      composing = true;
    });
    input.addEventListener("compositionend", (event) => {
      composing = false;
      handleSearchInput(event.target.value);
    });
  });

  elements.heroForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = elements.heroInput.value.trim();
    setQuery(value, { scroll: true });
  });

  elements.libraryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = elements.libraryInput.value.trim();
    setQuery(value);
    scrollToLibrary();
  });

  elements.clearSearch.addEventListener("click", () => clearSearch({ focus: true }));

  document.querySelectorAll(".quick-chip").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.category) {
        selectScene(button.dataset.category);
      } else {
        setQuery(button.dataset.query || "", { scroll: true });
      }
    });
  });

  elements.headerSearch.addEventListener("click", focusLibrarySearch);

  elements.categoryTabs.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;

    state.category = button.dataset.category;
    state.page = 1;
    render();

    const active = elements.categoryTabs.querySelector(
      `[data-category="${state.category}"]`
    );
    active?.focus({ preventScroll: true });
  });

  elements.statusFilter.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    state.filter = button.dataset.filter;
    state.page = 1;
    updateStatusFilter();
    render();

    button.focus({ preventScroll: true });
  });

  elements.hideChineseToggle.addEventListener("click", () => {
    state.hideChinese = !state.hideChinese;
    elements.body.classList.toggle("hide-zh", state.hideChinese);
    if (!state.hideChinese) {
      elements.sentenceGrid
        .querySelectorAll(".zh-revealed")
        .forEach((card) => card.classList.remove("zh-revealed"));
    }
    applyChineseMode();
    try {
      window.localStorage.setItem(STORAGE_KEYS.hideChinese, state.hideChinese ? "1" : "0");
    } catch {
      /* ignore */
    }
    updateSearchControls();
  });

  /* =========================================================
     events: sentence cards
     ========================================================= */

  elements.sentenceGrid.addEventListener("click", (event) => {
    const wordButton = event.target.closest("[data-word]");
    if (wordButton) {
      event.preventDefault();
      speakWord(wordButton.dataset.word || "", wordButton);
      return;
    }

    const card = event.target.closest(".sentence-card");
    if (!card) {
      const emptyButton = event.target.closest("[data-empty]");
      if (emptyButton) {
        if (emptyButton.dataset.empty === "clear-search") {
          clearSearch({ focus: false });
        } else {
          resetAllFilters();
        }
      }
      return;
    }

    if (state.hideChinese && event.target.closest(".chinese")) {
      if (!card.classList.contains("zh-revealed")) {
        card.classList.add("zh-revealed");
        return;
      }
    }

    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;

    const sentence = SENTENCE_BY_ID.get(card.dataset.id);
    if (!sentence) return;

    switch (actionButton.dataset.action) {
      case "favorite":
        toggleFavorite(sentence.id);
        break;
      case "learn":
        toggleMastered(sentence.id);
        break;
      case "play":
        speakSentence(sentence);
        break;
      case "slow":
        speakSentence(sentence, { slow: true });
        break;
      case "copy":
        copySentence(sentence);
        break;
      default:
        break;
    }
  });

  elements.pagination.addEventListener("click", (event) => {
    const button = event.target.closest("[data-page]");
    if (!button || button.disabled) return;
    const page = Number(button.dataset.page);
    if (!Number.isFinite(page)) return;

    state.page = page;
    render({ animate: false });
    scrollToLibrary();
  });

  elements.sentenceGrid.addEventListener("keydown", (event) => {
    if (!state.hideChinese || (event.key !== "Enter" && event.key !== " ")) return;
    const chinese = event.target.closest(".chinese");
    if (!chinese) return;
    const card = chinese.closest(".sentence-card");
    if (!card || card.classList.contains("zh-revealed")) return;
    event.preventDefault();
    card.classList.add("zh-revealed");
  });

  elements.speechStop.addEventListener("click", cancelSpeech);

  /* =========================================================
     events: hero card
     ========================================================= */

  elements.heroEnglish.addEventListener("click", (event) => {
    const wordButton = event.target.closest("[data-word]");
    if (!wordButton) return;
    event.preventDefault();
    speakWord(wordButton.dataset.word || "", wordButton);
  });

  elements.heroPlay.addEventListener("click", () => {
    if (heroSentence) {
      speak(heroSentence.en, {
        rate: settings.rate,
        kind: "今日句子",
        card: document.querySelector(".daily-card")
      });
    }
  });

  elements.heroShuffle.addEventListener("click", () => {
    cancelSpeech();
    if (ALL_SENTENCES.length < 2) return;
    let next = heroSentence;
    for (let attempt = 0; attempt < 8 && next?.id === heroSentence?.id; attempt += 1) {
      next = ALL_SENTENCES[Math.floor(Math.random() * ALL_SENTENCES.length)];
    }
    renderHero(next);
  });

  /* =========================================================
     events: settings
     ========================================================= */

  function syncSettingsUI() {
    elements.rateRange.value = String(settings.rate);
    elements.rateOutput.textContent = `${formatRate(settings.rate)}×`;
    if (speech.voices.length) {
      elements.voiceSelect.value = speech.voices.some(
        (voice) => voice.voiceURI === settings.voiceURI
      )
        ? settings.voiceURI
        : "";
    }
  }

  function openSettings() {
    refreshVoices();
    syncSettingsUI();
    if (typeof elements.settingsDialog.showModal === "function") {
      elements.settingsDialog.showModal();
    } else {
      elements.settingsDialog.setAttribute("open", "");
    }
    elements.body.classList.add("modal-open");
  }

  function closeSettings() {
    if (typeof elements.settingsDialog.close === "function") {
      elements.settingsDialog.close();
    } else {
      elements.settingsDialog.removeAttribute("open");
    }
    elements.body.classList.remove("modal-open");
  }

  elements.settingsButton.addEventListener("click", openSettings);
  elements.settingsClose.addEventListener("click", closeSettings);
  elements.settingsDone.addEventListener("click", closeSettings);

  elements.settingsDialog.addEventListener("click", (event) => {
    if (event.target === elements.settingsDialog) closeSettings();
  });

  elements.settingsDialog.addEventListener("close", () => {
    elements.body.classList.remove("modal-open");
  });

  elements.voiceSelect.addEventListener("change", () => {
    settings.voiceURI = elements.voiceSelect.value;
    saveSettings();
    const voice = speech.voices.find((item) => item.voiceURI === settings.voiceURI);
    showToast(voice ? `已切换为 ${voice.name}` : "已使用系统默认英语音色");
  });

  elements.rateRange.addEventListener("input", () => {
    settings.rate = Number(elements.rateRange.value);
    elements.rateOutput.textContent = `${formatRate(settings.rate)}×`;
    saveSettings();
  });

  elements.testWord.addEventListener("click", () => {
    speak("hello", { rate: 0.84, kind: "试听单词" });
  });

  elements.testSentence.addEventListener("click", () => {
    speak("Nice to meet you. How are you today?", {
      rate: settings.rate,
      kind: "试听句子"
    });
  });

  /* =========================================================
     events: keyboard
     ========================================================= */

  document.addEventListener("keydown", (event) => {
    if (elements.settingsDialog.open) return;

    const active = document.activeElement;
    const isTyping =
      active &&
      (active.tagName === "INPUT" ||
        active.tagName === "TEXTAREA" ||
        active.tagName === "SELECT" ||
        active.isContentEditable);

    const isShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
    if (isShortcut) {
      event.preventDefault();
      focusLibrarySearch();
      return;
    }

    if (event.key === "/" && !isTyping && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      focusLibrarySearch();
      return;
    }

    if (event.key === "Escape" && active === elements.libraryInput && state.query) {
      event.preventDefault();
      clearSearch({ focus: true });
      return;
    }

    if (event.key === "Escape" && active === elements.heroInput && state.query) {
      event.preventDefault();
      clearSearch({ focus: true });
    }
  });

  elements.navProgress.addEventListener("click", (event) => {
    event.preventDefault();
    elements.progressCard.scrollIntoView({ behavior: "smooth", block: "center" });
    elements.progressCard.classList.remove("pulse");
    window.requestAnimationFrame(() => elements.progressCard.classList.add("pulse"));
  });

  window.addEventListener("pagehide", () => {
    if (speech.synth) speech.synth.cancel();
  });

  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      const nextPageSize = getPageSize();
      if (nextPageSize === lastPageSize) return;
      lastPageSize = nextPageSize;
      state.page = 1;
      render({ animate: false });
    }, 180);
  });

  if (speech.synth) {
    if ("onvoiceschanged" in speech.synth) {
      speech.synth.onvoiceschanged = refreshVoices;
    }
    window.setTimeout(refreshVoices, 120);
    window.setTimeout(refreshVoices, 900);
  }

  /* =========================================================
     boot
     ========================================================= */

  function init() {
    state.hideChinese = loadHideChinese();
    elements.body.classList.toggle("hide-zh", state.hideChinese);
    updateStatusFilter();
    updateSearchControls();
    pickHero();
    refreshVoices();
    render();
  }

  init();
})();
