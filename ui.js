// =======================
// ページ定義（ここに1行追加するだけで新ページ対応）
// row: 1=メインタブ行、row: 2=ドロワーグリッド2行目以降
// =======================
const PAGE_DEFS = [
  {
    id: "page-zukan",
    label: "生物図鑑",
    shortLabel: "生物",
    icon: "🐟",
    row: 1,
  },
  {
    id: "page-info",
    label: "生産図鑑",
    shortLabel: "生産",
    icon: "🌿",
    row: 1,
  },
  {
    id: "page-cat",
    label: "動物図鑑",
    shortLabel: "動物",
    icon: "🐱",
    row: 1,
  },
  {
    id: "page-test",
    label: "おすすめ",
    shortLabel: "おすすめ",
    icon: "⭐",
    row: 1,
  },
  {
    id: "page-shell",
    label: "海洋清掃",
    shortLabel: "海洋清掃",
    icon: "🐚",
    row: 1,
  },
  {
    id: "page-settings",
    label: "その他",
    shortLabel: "その他",
    icon: "⚙️",
    row: 2,
  },
];

const BOOK_DEFS = [
  {
    key: "fish",
    pageId: "page-zukan",
    label: "魚",
    icon: "🐟",
    iconImage: "img/fish/ヨーロピアンパーチ.png",
    hobby: "釣り",
  },
  {
    key: "insect",
    pageId: "page-zukan",
    label: "虫",
    icon: "🐛",
    iconImage: "img/insect/ナナホシテントウ.png",
    hobby: "虫捕り",
  },
  {
    key: "bird",
    pageId: "page-zukan",
    label: "鳥",
    icon: "🐦",
    iconImage: "img/bird/コマドリ.png",
    hobby: "野鳥観察",
  },
  {
    key: "gardening",
    pageId: "page-info",
    label: "園芸",
    icon: "🌱",
    iconImage: "img/gardening/トマト.png",
    hobby: "園芸",
  },
  {
    key: "cooking",
    pageId: "page-info",
    label: "料理",
    icon: "🍳",
    iconImage: "img/cooking/トリュフパイ.png",
    hobby: "料理",
  },
  {
    key: "animals",
    pageId: "page-cat",
    label: "動物",
    icon: "🐱",
    iconImage: "img/animal/パンダ.png",
  },
  {
    key: "recommendations",
    pageId: "page-test",
    label: "おすすめ",
    icon: "⭐",
  },
  {
    key: "cleaning",
    pageId: "page-shell",
    label: "海洋清掃",
    icon: "🐚",
    iconImage: "img/shell/破損した貝殻.png",
  },
  { key: "settings", pageId: "page-settings", label: "その他", icon: "⚙️" },
];

// 現在ナビに表示中の行番号
let activeNavRow = 1;
let activeNavPageId = "page-zukan";
let activeBookId = null;
const landscapeBookQuery = window.matchMedia("(orientation: landscape)");
let fullscreenToggleButton;
let fullscreenTransitionPending = false;
let fullscreenHint;
let fullscreenHintTimer;
const LANDSCAPE_ONLY_DISABLED_PAGE_IDS = new Set(["page-test"]);
const LANDSCAPE_ONLY_DISABLED_BOOK_KEYS = new Set([
  "recommendations",
]);
const bookControlPlaceholders = new Map();
let bookShelfHome;
let bookShelfDetail;
let bookShelfHeader;
let bookShelfControls;
let bookShelfDetailTitle;

function showFullscreenHint(message) {
  if (!fullscreenHint) {
    fullscreenHint = document.createElement("div");
    fullscreenHint.className = "landscape-fullscreen-hint";
    fullscreenHint.setAttribute("role", "status");
    fullscreenHint.setAttribute("aria-live", "polite");
    document.body.append(fullscreenHint);
  }
  fullscreenHint.textContent = message;
  fullscreenHint.hidden = false;
  window.clearTimeout(fullscreenHintTimer);
  fullscreenHintTimer = window.setTimeout(() => {
    fullscreenHint.hidden = true;
  }, 6000);
}

function canToggleFullscreen() {
  return document.fullscreenElement
    ? typeof document.exitFullscreen === "function"
    : Boolean(
        document.fullscreenEnabled &&
          typeof document.documentElement.requestFullscreen === "function",
      );
}

function syncFullscreenToggle() {
  if (!fullscreenToggleButton) return;
  const isFullscreen = Boolean(document.fullscreenElement);
  const supported = canToggleFullscreen();
  fullscreenToggleButton.textContent = isFullscreen
    ? "ウィンドウ"
    : supported
      ? "全画面"
      : "全画面非対応";
  fullscreenToggleButton.setAttribute(
    "aria-label",
    isFullscreen
      ? "ウィンドウ表示に戻す"
      : supported
        ? "全画面表示に切り替える"
        : "このブラウザーでは全画面表示に対応していません",
  );
  fullscreenToggleButton.setAttribute("aria-pressed", String(isFullscreen));
  fullscreenToggleButton.title = isFullscreen
    ? "ウィンドウ表示に戻す"
    : supported
      ? "全画面表示に切り替える"
      : "iPhone/iPadではホーム画面に追加して起動してください。";
  fullscreenToggleButton.disabled = fullscreenTransitionPending;
}

async function toggleFullscreen() {
  if (fullscreenTransitionPending) return;
  if (!canToggleFullscreen()) {
    showFullscreenHint(
      "このブラウザーでは全画面表示に対応していません。iPhone/iPadではホーム画面に追加して起動してください。",
    );
    return;
  }

  fullscreenTransitionPending = true;
  syncFullscreenToggle();
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await document.documentElement.requestFullscreen({
        navigationUI: "hide",
      });
    }
  } catch (error) {
    console.error("Heartpia could not toggle fullscreen mode.", error);
    showFullscreenHint("全画面表示を切り替えられませんでした。");
  } finally {
    fullscreenTransitionPending = false;
    syncFullscreenToggle();
  }
}

document.addEventListener("fullscreenchange", syncFullscreenToggle);

const makeBookControlGroup = (pageSelector, suffix) => [
  `${pageSelector} .view-switch`,
  `${pageSelector} .status-summary`,
  `${pageSelector} .search-box`,
  `${pageSelector} #filterToggleBtn${suffix}`,
  `${pageSelector} #activeChips${suffix}`,
  `${pageSelector} #filterPanel${suffix}`,
];
const zukanBookControls = makeBookControlGroup("#page-zukan", "1");
const infoBookControls = makeBookControlGroup("#page-info", "2");
const cleaningBookControls = makeBookControlGroup("#page-shell", "Shell");

const BOOK_CONTROL_GROUPS = {
  fish: zukanBookControls,
  insect: zukanBookControls,
  bird: zukanBookControls,
  gardening: infoBookControls,
  cooking: infoBookControls,
  animals: [
    "#page-cat > .animal-type-selector",
    "#animalSection-cat > .cat-controls",
    "#animalSection-dog > .cat-controls",
  ],
  recommendations: [
    "#page-test .test-desc",
    "#page-test .test-goal-row",
    "#page-test .test-hobby-filter-row",
    "#page-test .library-book-column-left > .controls",
  ],
  cleaning: cleaningBookControls,
  settings: [],
};

function isLandscapeBookView() {
  return landscapeBookQuery.matches;
}

function syncOrientationAvailability() {
  const isLandscape = isLandscapeBookView();
  PAGE_DEFS.forEach((page) => {
    if (LANDSCAPE_ONLY_DISABLED_PAGE_IDS.has(page.id)) {
      page.disabled = isLandscape;
    }
  });
  BOOK_DEFS.forEach((book) => {
    if (LANDSCAPE_ONLY_DISABLED_BOOK_KEYS.has(book.key)) {
      book.disabled = isLandscape;
    }
  });

  document.querySelectorAll(".nav-drawer .drawer-item").forEach((button) => {
    const page = PAGE_DEFS.find((item) => item.id === button.dataset.target);
    if (!page) return;
    button.disabled = Boolean(page.disabled);
    button.setAttribute("aria-disabled", String(Boolean(page.disabled)));
  });
  document.querySelectorAll(".book-selector").forEach((button) => {
    const book = BOOK_DEFS.find((item) => item.key === button.dataset.bookId);
    if (!book) return;
    button.disabled = Boolean(book.disabled);
    button.setAttribute("aria-disabled", String(Boolean(book.disabled)));
  });
  updateAllNavTabs();
}

function setupFilterPanel(toggleBtnId, panelId) {
  const button = document.getElementById(toggleBtnId);
  const panel = document.getElementById(panelId);
  if (!button || !panel) return;

  const stateKey = `filterPanel_${panelId}`;
  const updateVisibility = () => {
    const landscape = isLandscapeBookView();
    button.hidden = landscape;
    const isOpen =
      landscape || localStorage.getItem(stateKey) === "true";
    panel.hidden = !isOpen;
    button.setAttribute("aria-expanded", String(isOpen));
  };

  updateVisibility();
  button.addEventListener("click", (event) => {
    event.preventDefault();
    if (isLandscapeBookView()) return;
    const isOpen = panel.hidden;
    panel.hidden = !isOpen;
    button.setAttribute("aria-expanded", String(isOpen));
    localStorage.setItem(stateKey, String(isOpen));
  });
  if (typeof landscapeBookQuery.addEventListener === "function") {
    landscapeBookQuery.addEventListener("change", updateVisibility);
  } else {
    landscapeBookQuery.addListener(updateVisibility);
  }
}

setupFilterPanel("filterToggleBtn1", "filterPanel1");
setupFilterPanel("filterToggleBtn2", "filterPanel2");
setupFilterPanel("filterToggleBtnShell", "filterPanelShell");

function setupPortraitFilterPersistence() {
  syncOrientationAvailability();
  const syncOrientation = (event) => {
    syncOrientationAvailability();
    if (event.matches) {
      window.saveFilterStateForBook?.();
      window.savePortraitHobbyFilterState?.();
      const activePageId =
        document.querySelector(".page.active")?.id || "page-zukan";
      const currentHobby =
        activePageId === "page-zukan"
          ? document.getElementById("hobbyFilter")?.value
          : activePageId === "page-info"
            ? document.getElementById("hobbyFilterPage2")?.value
            : "";
      const normalizedHobby =
        currentHobby === "採取・販売" ? "料理" : currentHobby;
      const book =
        BOOK_DEFS.find(
          (item) =>
            !item.disabled &&
            item.pageId === activePageId &&
            (!normalizedHobby || item.hobby === normalizedHobby),
        ) ||
        BOOK_DEFS.find(
          (item) => !item.disabled && item.pageId === activePageId,
        );
      if (book) switchTab(book.pageId, book.key);
      else if (PAGE_DEFS.find((page) => page.id === activePageId)?.disabled)
        switchTab("page-zukan");
      return;
    }

    window.restorePortraitHobbyFilterState?.();
    activeBookId = null;
    delete document.documentElement.dataset.activeBookId;
    const activePageId =
      document.querySelector(".page.active")?.id || "page-zukan";
    window.restoreFilterStateForPage?.(activePageId);
    window.filterCreatures?.();
    window.filterAndRenderPage2?.();
    window.filterShell?.();
    window.saveFilterStateForBook?.();
  };
  if (typeof landscapeBookQuery.addEventListener === "function") {
    landscapeBookQuery.addEventListener("change", syncOrientation);
  } else {
    landscapeBookQuery.addListener(syncOrientation);
  }
}

function setupBookShelfOrientation() {
  const syncOrientation = () => {
    if (isLandscapeBookView()) {
      if (activeBookId) {
        const book = BOOK_DEFS.find((item) => item.key === activeBookId);
        if (book) {
          showBookShelfConditions(book);
          document.getElementById(book.pageId)?.classList.add("book-mode");
        }
      } else {
        showBookShelfList();
        document.querySelectorAll(".page.book-mode").forEach((page) => {
          page.classList.remove("book-mode");
        });
      }
      return;
    }

    restoreBookControls();
    document.querySelectorAll(".page.book-mode").forEach((page) => {
      page.classList.remove("book-mode");
    });
    delete document.documentElement.dataset.bookOpen;
    if (!document.querySelector(".page.active")) {
      const savedTab = localStorage.getItem("activeTab");
      switchTab(
        savedTab && document.getElementById(savedTab) ? savedTab : "page-zukan",
      );
    }
  };
  if (typeof landscapeBookQuery.addEventListener === "function") {
    landscapeBookQuery.addEventListener("change", syncOrientation);
  } else {
    landscapeBookQuery.addListener(syncOrientation);
  }
}

function groupByRow(defs) {
  return defs.reduce((acc, p) => {
    const r = p.row || 1;
    (acc[r] = acc[r] || []).push(p);
    return acc;
  }, {});
}

function buildBookShelf() {
  const shelf = document.getElementById("bookShelf");
  if (!shelf) return;

  shelf.replaceChildren();
  bookShelfHome = document.createElement("div");
  bookShelfHome.className = "book-shelf-home";
  const heading = document.createElement("h2");
  heading.className = "book-shelf-heading";
  heading.textContent = "図鑑";
  bookShelfHome.appendChild(heading);

  const books = document.createElement("div");
  books.className = "book-shelf-books";
  const coreBooks = document.createElement("div");
  coreBooks.className = "book-shelf-core";
  const additionalBooks = document.createElement("div");
  additionalBooks.className = "book-shelf-additions";
  BOOK_DEFS.forEach((book, index) => {
    const button = document.createElement("button");
    button.className = "book-selector";
    button.type = "button";
    button.dataset.target = book.pageId;
    button.dataset.bookId = book.key;
    button.disabled = Boolean(book.disabled);
    button.setAttribute("aria-disabled", String(Boolean(book.disabled)));
    button.setAttribute("aria-label", book.label);
    button.setAttribute("aria-pressed", "false");
    const iconMarkup = book.iconImage
      ? `<img src="${book.iconImage}" alt="" loading="lazy">`
      : book.icon;
    button.innerHTML = `<span class="book-selector-icon" aria-hidden="true">${iconMarkup}</span><span class="book-selector-label">${book.label}</span>`;
    button.addEventListener("click", () => switchTab(book.pageId, book.key));
    (index < 9 ? coreBooks : additionalBooks).appendChild(button);
  });
  books.append(coreBooks, additionalBooks);
  bookShelfHome.appendChild(books);
  fullscreenToggleButton = document.createElement("button");
  fullscreenToggleButton.className = "book-shelf-display-toggle";
  fullscreenToggleButton.type = "button";
  fullscreenToggleButton.addEventListener("click", toggleFullscreen);
  bookShelfHome.appendChild(fullscreenToggleButton);
  syncFullscreenToggle();
  shelf.appendChild(bookShelfHome);

  bookShelfDetail = document.createElement("section");
  bookShelfDetail.className = "book-shelf-detail";
  bookShelfDetail.hidden = true;
  bookShelfHeader = document.createElement("div");
  bookShelfHeader.className = "book-shelf-header";
  const backButton = document.createElement("button");
  backButton.className = "book-shelf-back";
  backButton.type = "button";
  backButton.textContent = "← 図鑑一覧";
  backButton.addEventListener("click", returnToBookList);
  bookShelfDetailTitle = document.createElement("h2");
  bookShelfDetailTitle.className = "book-shelf-book-title";
  bookShelfHeader.append(backButton, bookShelfDetailTitle);
  bookShelfControls = document.createElement("div");
  bookShelfControls.className = "book-shelf-controls";
  bookShelfDetail.append(bookShelfHeader, bookShelfControls);
  shelf.appendChild(bookShelfDetail);
  shelf.dataset.view = "list";

  new Set(Object.values(BOOK_CONTROL_GROUPS).flat()).forEach((selector) => {
    const node = document.querySelector(selector);
    if (!node || bookControlPlaceholders.has(node)) return;
    const placeholder = document.createElement("span");
    placeholder.className = "book-control-placeholder";
    placeholder.hidden = true;
    node.before(placeholder);
    bookControlPlaceholders.set(node, placeholder);
  });
  document
    .getElementById("animalTypeSelect")
    ?.addEventListener("change", syncAnimalBookControls);
  document.addEventListener("heartpia:petbook-pagechange", syncAnimalBookControls);
}

function restoreBookControls() {
  for (const [node, placeholder] of bookControlPlaceholders) {
    if (placeholder.isConnected) placeholder.before(node);
  }
  document
    .querySelectorAll(".cat-controls")
    .forEach((group) => {
      group
        .querySelectorAll(
          ".cat-name-row, .cat5-toggle-wrap, .cat-search-row, .cat-filter-controls, #resetFilterBtnCat, #resetFilterBtnDog, #catVisibleCount, #dogVisibleCount",
        )
        .forEach((element) => {
          element.hidden = false;
        });
    });
  [
    ["#page-zukan .zukan-search-box", "resetFilterBtn"],
    ["#page-info .search-box", "resetFilterBtnPage2"],
    ["#page-shell .search-box", "resetFilterBtnShell"],
  ].forEach(([searchSelector, buttonId]) => {
    const searchBox = document.querySelector(searchSelector);
    const resetFilterButton = document.getElementById(buttonId);
    if (
      searchBox &&
      resetFilterButton &&
      !searchBox.contains(resetFilterButton)
    ) {
      searchBox.appendChild(resetFilterButton);
    }
  });
}

function getBookResetFilterButton(bookKey) {
  const buttonIdByBook = {
    fish: "resetFilterBtn",
    insect: "resetFilterBtn",
    bird: "resetFilterBtn",
    gardening: "resetFilterBtnPage2",
    cooking: "resetFilterBtnPage2",
    cleaning: "resetFilterBtnShell",
  };
  const buttonId = buttonIdByBook[bookKey];
  return buttonId ? document.getElementById(buttonId) : null;
}

function moveBookResetFilterButtonToHeader(bookKey) {
  const resetFilterButton = getBookResetFilterButton(bookKey);
  if (resetFilterButton) bookShelfHeader.appendChild(resetFilterButton);
}

function showBookShelfList() {
  restoreBookControls();
  if (bookShelfControls) bookShelfControls.replaceChildren();
  if (bookShelfHeader) delete bookShelfHeader.dataset.bookId;
  if (bookShelfHome) bookShelfHome.hidden = false;
  if (bookShelfDetail) bookShelfDetail.hidden = true;
  const shelf = document.getElementById("bookShelf");
  if (shelf) shelf.dataset.view = "list";
}

function showBookShelfConditions(book) {
  if (!book || !bookShelfControls) return;
  restoreBookControls();
  bookShelfControls.replaceChildren();
  bookShelfControls.dataset.bookId = book.key;
  bookShelfHeader.dataset.bookId = book.key;
  bookShelfDetailTitle.textContent = book.label;

  const animalControlsPanel =
    book.key === "animals" ? document.createElement("div") : null;
  if (animalControlsPanel) {
    animalControlsPanel.className = "animal-controls-panel";
    bookShelfControls.appendChild(animalControlsPanel);
  }

  const entries = BOOK_CONTROL_GROUPS[book.key] || [];
  entries.forEach((selector) => {
    const node = document.querySelector(selector);
    if (!node) return;
    if (book.key === "animals" && selector.includes("animalSection-")) {
      const kind = selector.includes("animalSection-cat") ? "cat" : "dog";
      let group = animalControlsPanel.querySelector(
        `[data-animal-controls="${kind}"]`,
      );
      if (!group) {
        group = document.createElement("div");
        group.className = "book-shelf-control-group";
        group.dataset.animalControls = kind;
        animalControlsPanel.appendChild(group);
      }
      group.appendChild(node);
    } else if (animalControlsPanel) {
      animalControlsPanel.appendChild(node);
    } else {
      bookShelfControls.appendChild(node);
    }
  });

  moveBookResetFilterButtonToHeader(book.key);

  if (book.key === "settings") {
    const message = document.createElement("p");
    message.className = "book-shelf-no-conditions";
    message.textContent = "このページに検索条件はありません。";
    bookShelfControls.appendChild(message);
  } else if (book.key === "animals") {
    syncAnimalBookControls();
  } else if (entries.length === 0) {
    const message = document.createElement("p");
    message.className = "book-shelf-no-conditions";
    message.textContent = "検索条件はありません。";
    bookShelfControls.appendChild(message);
  }

  if (bookShelfHome) bookShelfHome.hidden = true;
  if (bookShelfDetail) bookShelfDetail.hidden = false;
  const shelf = document.getElementById("bookShelf");
  if (shelf) shelf.dataset.view = "conditions";
}

function syncAnimalBookControls() {
  const activeType = document.getElementById("animalTypeSelect")?.value;
  const animalPage = document.getElementById("page-cat");
  if (animalPage && activeType) {
    animalPage.dataset.activeAnimalType = activeType;
  }
  bookShelfControls
    ?.querySelectorAll("[data-animal-controls]")
    .forEach((group) => {
      group.hidden = group.dataset.animalControls !== activeType;
      if (group.dataset.animalControls !== activeType) return;

      const isCandidatePage =
        animalPage?.dataset.petPageMode === "candidates";
      const nameRow = group.querySelector(".cat-name-row");
      const normalToggle = group.querySelector(".cat5-toggle-wrap");
      const searchRow = group.querySelector(".cat-search-row");
      const filterControls = group.querySelector(".cat-filter-controls");
      const resetSearch = group.querySelector(
        "#resetFilterBtnCat, #resetFilterBtnDog",
      );
      const visibleCount = group.querySelector(
        "#catVisibleCount, #dogVisibleCount",
      );

      if (activeType === "cat" || activeType === "dog") {
        if (nameRow) nameRow.hidden = isCandidatePage;
        if (normalToggle) normalToggle.hidden = !isCandidatePage;
        if (searchRow) searchRow.hidden = !isCandidatePage;
        if (filterControls) filterControls.hidden = true;
        if (resetSearch) resetSearch.hidden = true;
        if (visibleCount) visibleCount.hidden = true;
      }
    });
}

function returnToBookList() {
  if (activeBookId) window.saveFilterStateForBook?.(activeBookId);
  restoreBookControls();
  activeBookId = null;
  delete document.documentElement.dataset.activeBookId;
  document.documentElement.dataset.bookOpen = "false";
  document.querySelectorAll(".page.active").forEach((page) => {
    page.classList.remove("active");
  });
  document.querySelectorAll(".page.book-mode").forEach((page) => {
    page.classList.remove("book-mode");
  });
  localStorage.removeItem("activeBook");
  showBookShelfList();
  updateAllNavTabs();
  document.dispatchEvent(new Event("heartpia:bookchange"));
}

// =======================
// ナビボタン生成
// =======================
function buildNav() {
  [".top-nav", ".bottom-nav"].forEach((selector) => {
    const nav = document.querySelector(selector);
    if (!nav) return;
    nav.innerHTML = "";

    // 4枚のタブプレースホルダー（updateAllNavTabsで内容を塗り替える）
    for (let i = 0; i < 4; i++) {
      const btn = document.createElement("button");
      btn.className = "tab";
      btn.setAttribute("aria-pressed", "false");
      nav.appendChild(btn);
    }

    // ハンバーガーボタンラッパー
    const wrap = document.createElement("div");
    wrap.className = "nav-drawer-wrap";
    const drawerBtn = document.createElement("button");
    drawerBtn.className = "nav-drawer-btn";
    drawerBtn.setAttribute("aria-expanded", "false");
    drawerBtn.setAttribute("aria-label", "全ページメニュー");
    drawerBtn.textContent = "≡";
    wrap.appendChild(drawerBtn);
    nav.appendChild(wrap);

    // ドロワー（navの直接子要素にすることでナビ全幅に配置可能）
    const drawer = document.createElement("div");
    drawer.className = "nav-drawer";
    drawer.hidden = true;

    // 行ごとにグリッド行を生成
    const rows = groupByRow(PAGE_DEFS);
    Object.keys(rows)
      .map(Number)
      .sort()
      .forEach((rowNum, idx) => {
        if (idx > 0) {
          const sep = document.createElement("div");
          sep.className = "nav-drawer-sep";
          drawer.appendChild(sep);
        }
        const rowDiv = document.createElement("div");
        rowDiv.className = "nav-drawer-row";
        rows[rowNum].forEach((p) => {
          const item = document.createElement("button");
          item.className = "drawer-item";
          item.dataset.target = p.id;
          item.disabled = Boolean(p.disabled);
          item.setAttribute("aria-disabled", String(Boolean(p.disabled)));
          item.setAttribute("aria-label", p.label);
          item.innerHTML = `<span class="drawer-item-icon">${p.icon}</span><span class="drawer-item-label">${p.shortLabel}</span>`;
          if (!p.disabled) {
            item.addEventListener("click", () => {
              activeNavRow = p.row || 1;
              updateAllNavTabs();
              closeDrawer(drawerBtn, drawer);
              switchTab(p.id);
            });
          }
          rowDiv.appendChild(item);
        });
        drawer.appendChild(rowDiv);
      });

    nav.appendChild(drawer);

    drawerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (drawerBtn.getAttribute("aria-expanded") === "true") {
        closeDrawer(drawerBtn, drawer);
      } else {
        // 他のナビのドロワーを閉じる
        document.querySelectorAll(".nav-drawer:not([hidden])").forEach((d) => {
          d.hidden = true;
          const b = d.closest(".nav-tabs")?.querySelector(".nav-drawer-btn");
          if (b) b.setAttribute("aria-expanded", "false");
        });
        openDrawer(drawerBtn, drawer);
      }
    });
  });

  buildBookShelf();
  updateAllNavTabs();
}

function updateAllNavTabs() {
  const rows = groupByRow(PAGE_DEFS);
  const activePage = PAGE_DEFS.find((p) => p.id === activeNavPageId);
  const pages =
    activePage?.id === "page-shell" ? [activePage] : rows[activeNavRow] || [];
  [".top-nav", ".bottom-nav"].forEach((selector) => {
    const nav = document.querySelector(selector);
    if (!nav) return;
    const tabs = [...nav.querySelectorAll(".tab")];
    tabs.forEach((tab, i) => {
      const p = pages[i];
      if (p) {
        tab.dataset.target = p.id;
        tab.disabled = Boolean(p.disabled);
        tab.setAttribute("aria-disabled", String(Boolean(p.disabled)));
        tab.setAttribute("aria-label", p.label);
        tab.innerHTML = `<span class="nav-tab-icon">${p.icon}</span><span class="nav-tab-label">${p.shortLabel}</span>`;
        tab.hidden = false;
        tab.classList.remove("nav-tab-empty");
        tab.onclick = p.disabled ? null : () => switchTab(p.id);
      } else {
        tab.hidden = false;
        tab.disabled = false;
        tab.removeAttribute("aria-disabled");
        tab.classList.add("nav-tab-empty");
        tab.onclick = null;
      }
    });
  });

  document.querySelectorAll(".book-selector").forEach((button) => {
    const isActive = button.dataset.bookId === activeBookId;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function openDrawer(btn, drawer) {
  btn.setAttribute("aria-expanded", "true");
  drawer.hidden = false;
}

function closeDrawer(btn, drawer) {
  btn.setAttribute("aria-expanded", "false");
  drawer.hidden = true;
}

// ドロワー外クリックで閉じる
document.addEventListener("click", () => {
  document.querySelectorAll(".nav-drawer:not([hidden])").forEach((drawer) => {
    drawer.hidden = true;
    const b = drawer.closest(".nav-tabs")?.querySelector(".nav-drawer-btn");
    if (b) b.setAttribute("aria-expanded", "false");
  });
});

// ▼ タブ切り替え（上部／下部共通）

/**
 * 指定ターゲットのタブをアクティブにし、対応するページを表示する。
 * アクティブなタブ名は localStorage に保存し、リロード後に復元できるようにする。
 * @param {string} target - タブの data-target 属性値（ページ要素の id と一致）
 */
function switchTab(target, bookKey) {
  // 対象ページの row に合わせナビ行を切り替える
  const def = PAGE_DEFS.find((p) => p.id === target);
  const requestedBook = BOOK_DEFS.find(
    (item) =>
      item.key ===
      (bookKey ||
        (isLandscapeBookView() && target === "page-cat" ? "animals" : null)),
  );
  if (def?.disabled || requestedBook?.disabled) return;
  const book = isLandscapeBookView()
    ? requestedBook
    : null;
  const previousBookId = activeBookId;
  if (isLandscapeBookView()) {
    if (previousBookId)
      window.saveFilterStateForBook?.(previousBookId);
  } else {
    window.saveFilterStateForBook?.();
  }
  document.querySelectorAll(".page.book-mode").forEach((page) => {
    page.classList.remove("book-mode");
  });
  if (book) {
    window.savePortraitHobbyFilterState?.(true);
    activeBookId = book.key;
    document.documentElement.dataset.activeBookId = book.key;
    document.documentElement.dataset.bookOpen = "true";
    localStorage.setItem("activeBook", book.key);
    window.restoreFilterStateForBook?.(book.key);

    const filterId =
      book.pageId === "page-zukan"
        ? "hobbyFilter"
        : book.pageId === "page-info"
          ? "hobbyFilterPage2"
          : null;
    const filter = filterId && document.getElementById(filterId);
    if (filter) {
      filter.dispatchEvent(new Event("change", { bubbles: true }));
    }
  } else if (isLandscapeBookView()) {
    activeBookId = null;
    delete document.documentElement.dataset.activeBookId;
    document.documentElement.dataset.bookOpen = "false";
    localStorage.removeItem("activeBook");
    showBookShelfList();
  } else {
    restoreBookControls();
  }
  if (def) {
    activeNavPageId = target;
    const targetRow = def.row || 1;
    activeNavRow = targetRow;
    updateAllNavTabs();
  }

  // 現在表示中のページのスクロール位置を保存
  const currentPage = document.querySelector(".page.active");
  if (currentPage) {
    localStorage.setItem("scrollPos_" + currentPage.id, window.scrollY);
  }

  // 動物ページを離れる場合は名前バーを非表示にする
  const bar = document.getElementById("animalStickyNameBar");
  if (bar && target !== "page-cat") bar.hidden = true;

  document.querySelectorAll(".nav-tabs .tab").forEach((t) => {
    const isTarget = t.dataset.target === target;
    t.classList.toggle("active", isTarget);
    t.setAttribute("aria-pressed", isTarget ? "true" : "false");
  });
  // ドロワー内アイテムのアクティブ状態も更新
  document.querySelectorAll(".nav-drawer .drawer-item").forEach((t) => {
    t.classList.toggle("active", t.dataset.target === target);
  });
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));
  const pageEl = document.getElementById(target);
  if (pageEl && !(isLandscapeBookView() && !book)) {
    pageEl.classList.add("active");
  }
  if (book) {
    pageEl?.classList.add("book-mode");
    showBookShelfConditions(book);
  } else if (!isLandscapeBookView()) {
    window.restoreFilterStateForPage?.(target);
  }
  document.dispatchEvent(new Event("heartpia:bookchange"));
  localStorage.setItem("activeTab", target);

  // 切り替え先のページのスクロール位置を復元
  const savedScroll = localStorage.getItem("scrollPos_" + target);
  window.scrollTo(0, savedScroll ? parseInt(savedScroll, 10) : 0);
}

document.addEventListener("DOMContentLoaded", () => {
  // ナビを PAGE_DEFS から生成（タブclickハンドラはupdateAllNavTabs内で登録）
  buildNav();
  setupPortraitFilterPersistence();

  // 検索クリア（×）ボタン
  const clearSearch1 = document.getElementById("clearSearchBtn");
  const clearSearch2 = document.getElementById("clearSearchBtnPage2");
  const clearIngredientSearch2 = document.getElementById(
    "clearIngredientSearchPage2",
  );
  const clearSearchShell = document.getElementById("clearSearchBtnShell");
  if (clearSearch1) {
    clearSearch1.addEventListener("click", () => {
      const inp = document.getElementById("searchInput");
      if (inp) {
        inp.value = "";
        inp.dispatchEvent(new Event("input"));
      }
    });
  }
  if (clearSearch2) {
    clearSearch2.addEventListener("click", () => {
      const inp = document.getElementById("searchInputPage2");
      if (inp) {
        inp.value = "";
        inp.dispatchEvent(new Event("input"));
      }
    });
  }
  if (clearIngredientSearch2) {
    clearIngredientSearch2.addEventListener("click", () => {
      const inp = document.getElementById("ingredientSearchInputPage2");
      if (inp) {
        inp.value = "";
        inp.dispatchEvent(new Event("input"));
      }
    });
  }
  if (clearSearchShell) {
    clearSearchShell.addEventListener("click", () => {
      const inp = document.getElementById("searchInputShell");
      if (inp) {
        inp.value = "";
        inp.dispatchEvent(new Event("input"));
      }
    });
  }

  // リロード時に最後に開いていたタブを復元
  const savedTab = localStorage.getItem("activeTab");
  if (isLandscapeBookView()) {
    switchTab("page-zukan");
  } else {
    const savedPage = PAGE_DEFS.find(
      (page) => page.id === savedTab && !page.disabled,
    );
    switchTab(savedPage?.id || "page-zukan");
  }
  setupBookShelfOrientation();

});

// ▼ カードのフリップ

// クリックイベント: インタラクティブな要素（ボタン・入力欄・食材チップ等）以外をクリックした場合に
// 一番近い .card-flip をフリップ（表裏反転）させる
document.addEventListener("click", (e) => {
  if (
    isLandscapeBookView() &&
    document.documentElement.dataset.bookOpen === "true"
  ) {
    return;
  }
  const interactiveTarget = e.target.closest(
    "a, button, input, select, label, textarea, .food-chip, .food-chip-img",
  );
  if (interactiveTarget) return;

  const card = e.target.closest(".card-flip");
  if (!card) return;
  e.stopPropagation(); // 裏面クリックのバブリングを止める
  card.classList.toggle("flipped");
});

// キーボード操作: Enter または Space キーでフォーカス中のカードをフリップする
document.addEventListener("keydown", (e) => {
  if (
    isLandscapeBookView() &&
    document.documentElement.dataset.bookOpen === "true"
  ) {
    return;
  }
  const card = e.target.closest(".card-flip");
  if (!card) return;
  if (e.key !== "Enter" && e.key !== " ") return;

  e.preventDefault();
  card.classList.toggle("flipped");
});

// タブ・ボタン等に対して pointerdown 時に is-pressed クラスを付与し
// 押下中のビジュアルフィードバック（スケール縮小など）を実現する
const PRESSABLE_SELECTOR =
  ".nav-tabs .tab, .view-switch button, .filter-toggle, .cat-tab, #catResetBtn";

// 押下開始: is-pressed クラスを追加
document.addEventListener("pointerdown", (e) => {
  const target = e.target.closest(PRESSABLE_SELECTOR);
  if (!target) return;
  target.classList.add("is-pressed");
});

// 押下終了: is-pressed クラスを除去
document.addEventListener("pointerup", () => {
  document
    .querySelectorAll(`${PRESSABLE_SELECTOR}.is-pressed`)
    .forEach((el) => el.classList.remove("is-pressed"));
});

// キャンセル（スクロール等）時も is-pressed クラスを除去
document.addEventListener("pointercancel", () => {
  document
    .querySelectorAll(`${PRESSABLE_SELECTOR}.is-pressed`)
    .forEach((el) => el.classList.remove("is-pressed"));
});

// ▼ おすすめカードの長押しで図鑑ページへジャンプ
(function () {
  let _lpTimer = null;
  let _lpX = 0;
  let _lpY = 0;
  let _lpChip = null;
  let _suppressNextClick = false;

  function cancelLP() {
    if (_lpTimer) {
      clearTimeout(_lpTimer);
      _lpTimer = null;
    }
    if (_lpChip) {
      _lpChip.classList.remove("test-chip--lp-active");
      _lpChip = null;
    }
  }

  document.addEventListener("pointerdown", (e) => {
    const chip = e.target.closest(".test-chip[data-item-name]");
    if (!chip) return;
    _lpX = e.clientX;
    _lpY = e.clientY;
    _lpChip = chip;
    chip.classList.add("test-chip--lp-active");
    _lpTimer = setTimeout(() => {
      _lpTimer = null;
      const c = _lpChip;
      _lpChip = null;
      if (c) {
        c.classList.remove("test-chip--lp-active");
        _suppressNextClick = true;
        jumpToZukan(c);
      }
    }, 500);
  });

  document.addEventListener("pointermove", (e) => {
    if (!_lpTimer) return;
    const dx = e.clientX - _lpX;
    const dy = e.clientY - _lpY;
    if (Math.sqrt(dx * dx + dy * dy) > 10) cancelLP();
  });

  document.addEventListener("pointerup", cancelLP);
  document.addEventListener("pointercancel", cancelLP);

  // 長押し後の click（チップ展開）を抑制する
  document.addEventListener(
    "click",
    (e) => {
      if (!_suppressNextClick) return;
      _suppressNextClick = false;
      if (e.target.closest(".test-chip[data-item-name]")) {
        e.stopImmediatePropagation();
      }
    },
    true,
  );

  function revealCardInBook(resultId, name, delay) {
    setTimeout(
      () => {
        const resultRoot = document.getElementById(resultId);
        resultRoot?.dispatchEvent(
          new CustomEvent("heartpia:reveal-card", { detail: { name } }),
        );
      },
      delay != null ? delay : 80,
    );
  }

  function jumpToZukan(chip) {
    const name = chip.dataset.itemName;
    const hobby = chip.dataset.itemHobby;
    const isCreature = ["釣り", "虫捕り", "野鳥観察"].includes(hobby);
    const isShell = hobby === "海洋清掃";
    const targetPage = isCreature
      ? "page-zukan"
      : isShell
        ? "page-shell"
        : "page-info";
    const targetBook = BOOK_DEFS.find(
      (book) =>
        book.hobby === hobby ||
        (hobby === "採取・販売" && book.key === "cooking") ||
        (isShell && book.key === "cleaning"),
    );

    switchTab(targetPage, targetBook?.key);

    if (isCreature) {
      // おすすめページの場所・時間・天候を生物図鑑フィルターに反映
      const p1 = document.getElementById("testPlace1").value;
      const p2 = document.getElementById("testPlace2").value;
      const time = document.getElementById("testTime").value;
      const weather = document.getElementById("testWeather").value;

      // カードを確実に表示するためにキーワード・趣味・シーズンをリセット
      searchInput.value = "";
      if (!landscapeBookQuery.matches && hobbyFilter) {
        hobbyFilter.value = "";
      }
      if (typeof fishSubFilter !== "undefined" && fishSubFilter)
        fishSubFilter.value = "";
      seasonFilter.value = "";
      if (eventnameFilter) {
        eventnameFilter.value = "";
        eventnameFilter.style.visibility = "hidden";
      }

      place1Filter.value = p1;
      updatePlace2Options();
      place2Filter.value = p2;
      timeFilter.value = time;
      weatherFilter.value = weather;

      // ★5/マスターOFFで対象カードが非表示にならないようONにする
      showAcquired = true;
      showFiveStar = true;
      showMaster = true;
      updateToggleButtons();
      filterCreatures();

      // カードへスクロール（setTimeout でレイアウト確定を待つ）
      revealCardInBook("result", name);
    } else if (isShell) {
      // 海洋清掃ページへ：検索・キーワードをリセットして対象カードへスクロール
      if (searchInputShell) searchInputShell.value = "";
      if (timeFilterShell)
        timeFilterShell.value = document.getElementById("testTime").value;
      if (weatherFilterShell)
        weatherFilterShell.value = document.getElementById("testWeather").value;

      // ★5/マスターOFFで対象カードが非表示にならないようONにする
      showAcquiredShell = true;
      showFiveStarShell = true;
      showMasterShell = true;
      updateToggleButtonsShell();
      filterShell();

      revealCardInBook("resultShell", name);
    } else {
      // 園芸・料理ページへ：趣味フィルターをセットして対象カードへスクロール
      searchInputPage2.value = "";
      if (ingredientSearchInputPage2) ingredientSearchInputPage2.value = "";
      seasonFilterPage2.value = "";
      if (eventnameFilterPage2) {
        eventnameFilterPage2.value = "";
        eventnameFilterPage2.style.visibility = "hidden";
      }
      hobbyModeFilterPage2.value = "";
      const hobbyVal = ["園芸", "料理", "採取・販売"].includes(hobby)
        ? landscapeBookQuery.matches && hobby === "採取・販売"
          ? "料理"
          : hobby
        : "";
      document.getElementById("hobbyFilterPage2").value = hobbyVal;

      // ★5/マスターOFFで対象カードが非表示にならないようONにする
      showAcquiredPage2 = true;
      showFiveStarPage2 = true;
      showMasterPage2 = true;
      updateToggleButtonsPage2();
      filterAndRenderPage2();

      revealCardInBook("resultPage2", name);
    }
  }
})();

// ▼ 先頭に戻るボタン
// スクロール量が 300px を超えたらボタンを表示し、クリックで最上部にスムーススクロールする
(function setupBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 300) {
        btn.hidden = false;
      } else {
        btn.hidden = true;
      }
    },
    { passive: true },
  );

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
