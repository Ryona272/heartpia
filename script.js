// =======================
// DOM 取得
// =======================
const bioLevelFishInput = document.getElementById("bioLevelFish");
const bioLevelInsectInput = document.getElementById("bioLevelInsect");
const bioLevelBirdInput = document.getElementById("bioLevelBird");
const bioLevelShellInput = document.getElementById("bioLevelShell");
const searchInputShell = document.getElementById("searchInputShell");
const timeFilterShell = document.getElementById("timeFilterShell");
const weatherFilterShell = document.getElementById("weatherFilterShell");
const sortShellSelect = document.getElementById("sortShell");
const resultShell = document.getElementById("resultShell");
const acquiredToggleShell = document.getElementById("acquiredToggleShell");
const star5ToggleShell = document.getElementById("star5ToggleShell");
const masterToggleShell = document.getElementById("masterToggleShell");
const starMasterModeToggleShell = document.getElementById(
  "starMasterModeToggleShell",
);
const totalCountShellEl = document.getElementById("totalCountShell");
const displayCountShellEl = document.getElementById("displayCountShell");
const acquiredCountShellEl = document.getElementById("acquiredCountShell");
const star5CountShellEl = document.getElementById("star5CountShell");
const masterCountShellEl = document.getElementById("masterCountShell");
const resetFilterBtnShell = document.getElementById("resetFilterBtnShell");
const seasonFilter = document.getElementById("seasonFilter");
const hobbyFilter = document.getElementById("hobbyFilter");
const place1Filter = document.getElementById("place1Filter");
const place2Filter = document.getElementById("place2Filter");
const timeFilter = document.getElementById("timeFilter");
const weatherFilter = document.getElementById("weatherFilter");
const searchInput = document.getElementById("searchInput");
const searchSuggestions = document.getElementById("searchSuggestions");
const result = document.getElementById("result");
const zukanPage = document.getElementById("page-zukan");
const zukanSearchPage = document.getElementById("zukanSearchPage");
const zukanCardsPage = document.getElementById("zukanCardsPage");
const zukanBookStage = document.getElementById("zukanBookStage");
const acquiredToggle = document.getElementById("acquiredToggle");
const star5Toggle = document.getElementById("star5Toggle");
const masterToggle = document.getElementById("masterToggle");
const starMasterModeToggle = document.getElementById("starMasterModeToggle");
const totalCountEl = document.getElementById("totalCount");
const displayCountEl = document.getElementById("displayCount");
const acquiredCountEl = document.getElementById("acquiredCount");
const star5CountEl = document.getElementById("star5Count");
const masterCountEl = document.getElementById("masterCount");
const userLevelGardenPage2Input = document.getElementById(
  "userLevelGardenPage2",
);
const userLevelCookingPage2Input = document.getElementById(
  "userLevelCookingPage2",
);
const seasonFilterPage2 = document.getElementById("seasonFilterPage2");
const sortPage2Select = document.getElementById("sortPage2");
const searchInputPage2 = document.getElementById("searchInputPage2");
const ingredientSearchInputPage2 = document.getElementById(
  "ingredientSearchInputPage2",
);
const cookingIngredientSearchWrap = document.getElementById(
  "cookingIngredientSearchWrap",
);
const hobbyFilterPage2 = document.getElementById("hobbyFilterPage2");
const hobbyModeFilterPage2 = document.getElementById("hobbyModeFilterPage2");
const cookingTypeCategoryPage2 = document.getElementById(
  "cookingTypeCategoryPage2",
);
const cookingTypeDetailPage2 = document.getElementById(
  "cookingTypeDetailPage2",
);
const resultPage2 = document.getElementById("resultPage2");
const acquiredTogglePage2 = document.getElementById("acquiredTogglePage2");
const star5TogglePage2 = document.getElementById("star5TogglePage2");
const masterTogglePage2 = document.getElementById("masterTogglePage2");
const starMasterModeTogglePage2 = document.getElementById(
  "starMasterModeTogglePage2",
);
const totalCountPage2El = document.getElementById("totalCountPage2");
const displayCountPage2El = document.getElementById("displayCountPage2");
const acquiredCountPage2El = document.getElementById("acquiredCountPage2");
const star5CountPage2El = document.getElementById("star5CountPage2");
const masterCountPage2El = document.getElementById("masterCountPage2");
const recommendPage2El = document.getElementById("recommendPage2");
const catTabsEl = document.getElementById("catTabs");
const catNameInput = document.getElementById("catNameInput");
const catResetBtn = document.getElementById("catResetBtn");
const catVisibleCount = document.getElementById("catVisibleCount");
const catSearchInput = document.getElementById("catSearchInput");
const catPlace1Filter = document.getElementById("catPlace1Filter");
const catPlace2Filter = document.getElementById("catPlace2Filter");
const catTimeFilter = document.getElementById("catTimeFilter");
const catWeatherFilter = document.getElementById("catWeatherFilter");
const cat5ExcludedToggleWrap = document.getElementById(
  "cat5ExcludedToggleWrap",
);
const cat5ExcludedToggle = document.getElementById("cat5ExcludedToggle");
const resultPage3 = document.getElementById("resultPage3");
const resetFilterBtn = document.getElementById("resetFilterBtn");
const resetFilterBtnPage2 = document.getElementById("resetFilterBtnPage2");
const resetFilterBtnCat = document.getElementById("resetFilterBtnCat");
const dogTabsEl = document.getElementById("dogTabs");
const dogNameInput = document.getElementById("dogNameInput");
const dogResetBtn = document.getElementById("dogResetBtn");
const dogVisibleCount = document.getElementById("dogVisibleCount");
const dogSearchInput = document.getElementById("dogSearchInput");
const resultPageDog = document.getElementById("resultPageDog");
const dog5ExcludedToggleWrap = document.getElementById(
  "dog5ExcludedToggleWrap",
);
const dog5ExcludedToggle = document.getElementById("dog5ExcludedToggle");
const resultPageWild = document.getElementById("resultPageWild");
const eventnameFilterWrap = document.getElementById("eventnameFilterWrap");
const eventnameFilter = document.getElementById("eventnameFilter");
const fishSubFilter = document.getElementById("fishSubFilter");
const eventnameFilterPage2Wrap = document.getElementById(
  "eventnameFilterPage2Wrap",
);
const eventnameFilterPage2 = document.getElementById("eventnameFilterPage2");

let showAcquired = true;
let showFiveStar = true;
let showMaster = true;
let starMasterFilterMode = "or";
const zukanLandscapeQuery = window.matchMedia("(orientation: landscape)");
let showAcquiredPage2 = true;
let showFiveStarPage2 = true;
let showMasterPage2 = true;
let starMasterFilterModePage2 = "or";
let showAcquiredShell = true;
let showFiveStarShell = true;
let showMasterShell = true;
let starMasterFilterModeShell = "or";

function getActiveBookHobby() {
  if (!zukanLandscapeQuery.matches) return "";
  const hobbyByBook = {
    fish: "釣り",
    insect: "虫捕り",
    bird: "野鳥観察",
    gardening: "園芸",
    cooking: "料理",
  };
  return hobbyByBook[document.documentElement.dataset.activeBookId] || "";
}

function matchesStarMasterFilter(
  mode,
  showFiveStar,
  showMaster,
  fiveStar,
  master,
) {
  const matchesStar5Filter = !showFiveStar && fiveStar;
  const matchesMasterFilter = !showMaster && master;
  return mode === "and"
    ? (!showFiveStar || !showMaster) &&
        (showFiveStar || fiveStar) &&
        (showMaster || master)
    : matchesStar5Filter || matchesMasterFilter;
}

function normalizeKanaForSearch(value) {
  return value
    .normalize("NFKC")
    .replace(/[\u30A1-\u30F6]/g, (character) =>
      String.fromCharCode(character.charCodeAt(0) - 0x60),
    )
    .toLowerCase();
}

const PLACE1_BACKGROUND_IMAGE_NAMES = new Set([
  "森林",
  "温泉山",
  "漁村",
  "花畑",
]);

// 水系場所アイコン（海・川・湖）
const ALL_PLACE1_MAIN = [
  { key: "中心街", emoji: "🏪" },
  { key: "郊外", emoji: "🌾" },
  { key: "ホーム", emoji: "🏠" },
  { key: "森林", emoji: "🌲" },
  { key: "温泉山", emoji: "♨️" },
  { key: "花畑", emoji: "🌸" },
  { key: "漁村", emoji: "🎣" },
];

const WATER_PLACE_ICONS = {
  海: "⚓",
  川: "🛶",
  湖: "🦆",
  水辺: "🔵",
  "★特殊": "⭐",
};

const WATER_PLACE_CLASSES = {
  川: "place-water-badge--river",
  湖: "place-water-badge--lake",
  海: "place-water-badge--sea",
  水辺: "place-water-badge--waterside",
  "★特殊": "place-water-badge--special",
};

// フェス判定用定数（フェス系シーズン値のセット）
const FESTIVAL_SEASON_VALUES = new Set([
  "dreamlightfes",
  "blockfes",
  "primitivefes",
  "yuyaNoShukai",
]);

// その他イベント判定用定数（イベント系シーズン値のセット）
const OTHER_EVENT_SEASON_VALUES = new Set(["otherevent"]);
// 現在開催中のシーズン・フェス（ここを編集して開催状況を管理）
const ACTIVE_SEASONS = new Set();
// 現在開催中のその他イベント名（ここを編集して開催状況を管理）
const ACTIVE_EVENT_NAMES = new Set(["大空を翔ける天馬"]);

// シーズン・フェスのラベルマップ
const SEASON_LABELS = {
  normal: "通常",
  snowseason: "スノーシーズン",
  whaleseason: "ホエールシーズン",
  dreamlightfes: "ドリームライトフェス",
  blockfes: "ブロック市街地フェス",
  primitivefes: "原始の呼び声フェス",
  yuyaNoShukai: "幽夜の集いフェス",
  otherevent: "その他イベント",
};

/**
 * seasonが配列の場合（例：["snowseason","normal"]）、
 * "normal"以外の最初の要素をプライマリシーズンとして返す。
 * 文字列の場合はそのまま返す。
 */
function getPrimarySeasonValue(seasonValue) {
  if (Array.isArray(seasonValue)) {
    return seasonValue.find((v) => v !== "normal") ?? "normal";
  }
  return seasonValue;
}

/** プライマリシーズン値がフェス系かどうかを判定する */
function isFestivalSeason(seasonValue) {
  return FESTIVAL_SEASON_VALUES.has(getPrimarySeasonValue(seasonValue));
}

function isNameOnlyFestivalItem(item) {
  return (
    getPrimarySeasonValue(item.season) === "yuyaNoShukai" &&
    Array.isArray(item.rarityData) &&
    item.rarityData.length === 0 &&
    !["places1", "places2", "times", "weathers"].some(
      (key) => Array.isArray(item[key]) && item[key].length > 0,
    )
  );
}

function hasCreatureStar5Checkbox(item) {
  return !item.noStar && !isNameOnlyFestivalItem(item);
}

function hasCreatureMasterCheckbox(item) {
  return item.season === "normal" && !item.noStar;
}

/** プライマリシーズン値がその他イベント系かどうかを判定する */
function isOtherEvent(seasonValue) {
  return OTHER_EVENT_SEASON_VALUES.has(getPrimarySeasonValue(seasonValue));
}

function formatBookSeasonLabel(seasonValue, label) {
  const season = getPrimarySeasonValue(seasonValue);
  return season === "normal" || isOtherEvent(season)
    ? label
    : `～${label}～`;
}

/** 単体狙いの競合数に含める、現在出現可能な生物かを判定する */
function isCurrentlyAvailableForBestEnv(creature) {
  const seasons = Array.isArray(creature.season)
    ? creature.season
    : [creature.season ?? "normal"];

  return seasons.some((season) => {
    if (season === "normal") return true;
    if (!ACTIVE_SEASONS.has(season)) return false;
    return (
      season !== "otherevent" || ACTIVE_EVENT_NAMES.has(creature.eventname)
    );
  });
}

function isWeatherAvailableAtTime(time, weather) {
  return !(time === "00-06" && weather === "虹");
}

function getCreatureWeathersAtTime(creature, time) {
  return (creature.weathers || []).filter((weather) =>
    isWeatherAvailableAtTime(time, weather),
  );
}

function getCreatureWeatherOptions(creature) {
  return [
    ...new Set(
      (creature.times || []).flatMap((time) =>
        getCreatureWeathersAtTime(creature, time),
      ),
    ),
  ];
}

function canWeatherSetOccurAtTime(time, weathers) {
  return weathers.every((weather) => isWeatherAvailableAtTime(time, weather));
}

function getBestEnvCompetitionGroupKey(creature) {
  if (
    !["釣り", "虫捕り", "海洋清掃"].includes(creature.hobby)
  ) {
    return null;
  }
  if (creature.hobby !== "釣り") return creature.hobby;

  const shadow = creature.fishShadow;
  if (!["大", "中", "小", "金"].includes(shadow)) return null;
  return `釣り:${shadow === "金" ? "金" : "通常"}`;
}

function getBestEnvPlaceEntries(creature) {
  const places2 = creature.places2 || [];
  if (places2.length > 0) {
    return places2.map((place) => ({
      key: `場所2:${place}`,
      place,
    }));
  }
  return (creature.places1 || []).map((place) => ({
    key: `場所1:${place}`,
    place,
  }));
}

/**
 * プライマリシーズン値が「通常でもフェスでもその他イベントでもない」
 * 特定シーズン（snowseason など）かどうかを判定する
 */
function isRegularSeason(seasonValue) {
  const primary = getPrimarySeasonValue(seasonValue);
  return (
    primary &&
    primary !== "normal" &&
    !FESTIVAL_SEASON_VALUES.has(primary) &&
    !OTHER_EVENT_SEASON_VALUES.has(primary)
  );
}

// seasonが配列で"normal"を含むアイテム（通常フィルターでも表示するが、プライマリ枠に表示）
// 例：["snowseason","normal"] → 通常フィルター時にも表示しつつ、snowseasonの枠にも入る
function isMultiSeasonNormal(seasonValue) {
  return Array.isArray(seasonValue) && seasonValue.includes("normal");
}

/**
 * カード背景画像として使う場所1の名前を返す。
 * 優先順：① 現在選択中の場所1 → ② 背景画像セットに含まれる場所 → ③ 汎用名以外の場所
 * @param {string[]} places1 - このクリーチャーの場所1リスト
 * @returns {string} 背景画像名（空文字の場合は背景なし）
 */
function getPlace1BackgroundName(places1 = []) {
  if (!Array.isArray(places1) || places1.length === 0) return "";

  // フィルターで選択中の場所1が含まれ、かつ背景画像がある場所ならそれを使う
  const selectedPlace1 = zukanLandscapeQuery.matches
    ? ""
    : place1Filter.value;
  if (
    selectedPlace1 &&
    places1.includes(selectedPlace1) &&
    PLACE1_BACKGROUND_IMAGE_NAMES.has(selectedPlace1)
  ) {
    return selectedPlace1;
  }

  // 背景画像がある場所を優先
  const availablePlace = places1.find((place) =>
    PLACE1_BACKGROUND_IMAGE_NAMES.has(place),
  );
  return availablePlace || "";
}

//図鑑の入力ミスの確認

// 場所1と場所2の結びつかないマップ
const place1ToExcludedPlace2Map = {
  郊外: [
    "森の湖",
    "温泉山の湖",
    "草原の湖",
    "浅水川",
    "霞川",
    "静川",
    "巨木の川",
  ],
  森林: [
    "郊外の湖",
    "温泉山の湖",
    "草原の湖",
    "旧海",
    "クジラ海",
    "そよ風の海",
    "「海釣り」",
    "浅水川",
    "霞川",
    "静川",
    "巨木の川",
  ],
  温泉山: [
    "郊外の湖",
    "森の湖",
    "草原の湖",
    "東海",
    "クジラ海",
    "そよ風の海",
    "「海釣り」",
    "浅水川",
    "霞川",
    "静川",
    "巨木の川",
  ],
  花畑: [
    "郊外の湖",
    "森の湖",
    "温泉山の湖",
    "東海",
    "旧海",
    "そよ風の海",
    "「海釣り」",
    "浅水川",
    "霞川",
    "静川",
    "巨木の川",
  ],
  漁村: ["東海", "旧海", "クジラ海", "浅水川", "霞川", "静川", "巨木の川"],
  海: [
    "郊外の湖",
    "森の湖",
    "温泉山の湖",
    "草原の湖",
    "浅水川",
    "霞川",
    "静川",
    "巨木の川",
    "「虫コイコイ」",
    "「巣ごもり」",
    "「虫寄せ装置」",
    "「ブランクの頭」",
    "「スプリンター・ビー」",
    "「アクターバト」",
  ],
};

// 場所2のイベントクエスト場所 → 対応シーズンのマップ
// （「海釣り」「虫コイコイ」「巣ごもり」は通常season扱いなので含めない）
const PLACE2_SEASON_TAGS = {
  "「氷晶の魚」": ["snowseason"],
  "「氷晶の蝶」": ["snowseason"],
  "「冬季採録」": ["snowseason"],
  "「浅海の魚群」": ["whaleseason"],
  "「タコ・エンターテインメント」": ["dreamlightfes"],
  "「スプリンター・ビー」": ["dreamlightfes"],
  "「アクターバト」": ["dreamlightfes"],
  "「(特殊)積み木魚」": ["blockfes"],
  "「(特殊)積み木虫」": ["blockfes"],
  "「(特殊)積み木鳥」": ["blockfes"],
  "「原始の泉」": ["primitivefes"],
  "「原始の大樹」": ["primitivefes"],
  "「原始の断崖」": ["primitivefes"],
};

// =======================
// 趣味カード色ヘルパー（CSS変数でインライン設定）
// 新趣味追加時はここにエントリを追加するだけでよい
// =======================
const HOBBY_CARD_COLORS = {
  釣り: {
    from: "#77adda",
    to: "#c2e0f7",
    text: "#0d47a1",
    fromL: "#e3f2fd",
    toL: "#f1f8ff",
  },
  虫捕り: {
    from: "#7eca81",
    to: "#c5efcf",
    text: "#1b5e20",
    fromL: "#e8f5e9",
    toL: "#f1f8f6",
  },
  野鳥観察: {
    from: "#edbd74",
    to: "#ebd6a9",
    text: "#f55617",
    fromL: "#fff9e6",
    toL: "#fffef0",
  },
  "園芸(花)": {
    from: "#f48cb1",
    to: "#fde0ec",
    text: "#7b1a4b",
    fromL: "#fce8f3",
    toL: "#fff5fb",
  },
  販売食材: {
    from: "#7ec8ff",
    to: "#dff3ff",
    text: "#0d4f7a",
    fromL: "#e8f5ff",
    toL: "#f6fbff",
  },
  料理: {
    from: "#ffd45a",
    to: "#ffefb4",
    text: "#835700",
    fromL: "#fff5d9",
    toL: "#fffcef",
  },
  園芸: {
    from: "#f48cb1",
    to: "#fde0ec",
    text: "#7b1a4b",
    fromL: "#fce8f3",
    toL: "#fff5fb",
  },
  海洋清掃: {
    from: "#3db8ce",
    to: "#a8e4f0",
    text: "#0a4f64",
    fromL: "#c8ecf5",
    toL: "#e4f7fb",
  },
};

const MAX_CREATURE_LEVEL_BY_HOBBY = new Map();
creatures.forEach((creature) => {
  if (!Number.isFinite(creature.level)) return;
  const maxLevel = MAX_CREATURE_LEVEL_BY_HOBBY.get(creature.hobby) || 0;
  MAX_CREATURE_LEVEL_BY_HOBBY.set(
    creature.hobby,
    Math.max(maxLevel, creature.level),
  );
});

function blendHexColor(start, end, amount) {
  const channels = [1, 3, 5].map((offset) => {
    const startChannel = parseInt(start.slice(offset, offset + 2), 16);
    const endChannel = parseInt(end.slice(offset, offset + 2), 16);
    return Math.round(
      startChannel + (endChannel - startChannel) * amount,
    )
      .toString(16)
      .padStart(2, "0");
  });
  return `#${channels.join("")}`;
}

function getCreatureCardLevelStyle(hobby, level) {
  const colors = HOBBY_CARD_COLORS[hobby];
  if (!colors) return "";

  const maxLevel = MAX_CREATURE_LEVEL_BY_HOBBY.get(hobby) || 1;
  const currentLevel = Number.isFinite(level)
    ? Math.min(Math.max(level, 1), maxLevel)
    : 1;
  const progress =
    maxLevel > 1 ? (currentLevel - 1) / (maxLevel - 1) : 1;
  const fromStart = blendHexColor(colors.fromL, "#ffffff", 0.18);
  const toStart = blendHexColor(colors.toL, "#ffffff", 0.18);
  const fromEnd = blendHexColor(colors.from, "#000000", 0.65);
  const toEnd = blendHexColor(colors.to, "#000000", 0.65);
  const from = blendHexColor(fromStart, fromEnd, progress);
  const to = blendHexColor(toStart, toEnd, progress);
  const text = progress >= 0.6 ? "#ffffff" : colors.text;
  return `--hc-from:${from};--hc-to:${to};--hc-text:${text}`;
}

function getHobbyCardStyle(hobby, unlocked) {
  const c = HOBBY_CARD_COLORS[hobby];
  if (!c) return "";
  return unlocked
    ? `--hc-from:${c.from};--hc-to:${c.to};--hc-text:${c.text}`
    : `--hc-from:${c.fromL};--hc-to:${c.toL};--hc-text:#666`;
}

function getPage2HobbyCardStyle(item, gardenLevel, cookingLevel) {
  const unlocked =
    getEffectiveLevelPage2(item, gardenLevel, cookingLevel) >=
    (item.level ?? 1);
  let key = "料理";
  if (isPage2GardeningFlower(item) || isPage2GardeningFood(item))
    key = "園芸(花)";
  else if (isPage2StoreIngredient(item)) key = "販売食材";
  return getHobbyCardStyle(key, unlocked);
}

// =======================
// 検索リセット
// =======================

/** ページ1・2のシーズンフィルターを「すべて」に設定する */
function applyDefaultSeasons() {
  if (seasonFilter) {
    seasonFilter.value = "";
    if (eventnameFilter) eventnameFilter.style.visibility = "hidden";
  }
  if (seasonFilterPage2) {
    seasonFilterPage2.value = "";
    if (eventnameFilterPage2) {
      eventnameFilterPage2.value = "";
    }
  }
}

/** ページ1（生物図鑑）の全フィルター条件をリセット */
function resetFiltersPage1() {
  if (searchInput) searchInput.value = "";
  if (hobbyFilter)
    hobbyFilter.value = zukanLandscapeQuery.matches
      ? getActiveBookHobby()
      : "";
  if (!zukanLandscapeQuery.matches) activeFilterBookKey = "creatures";
  if (fishSubFilter) {
    fishSubFilter.value = "";
    fishSubFilter.style.display = "none";
  }
  if (seasonFilter) {
    seasonFilter.value = "";
  }
  if (eventnameFilter) {
    eventnameFilter.value = "";
    eventnameFilter.style.visibility = "hidden";
  }
  if (place1Filter) place1Filter.value = "";
  updatePlace2Options();
  if (place2Filter) place2Filter.value = "";
  if (timeFilter) timeFilter.value = "";
  if (weatherFilter) weatherFilter.value = "";
  saveFilterState();
  filterCreatures();
}

/** ペーコ2（園芸・料理）の全フィルター条件をリセット */
function resetFiltersPage2() {
  if (searchInputPage2) searchInputPage2.value = "";
  if (ingredientSearchInputPage2) ingredientSearchInputPage2.value = "";
  if (seasonFilterPage2) seasonFilterPage2.value = "";
  if (eventnameFilterPage2) {
    eventnameFilterPage2.value = "";
    eventnameFilterPage2.style.visibility = "hidden";
  }
  const hf = document.getElementById("hobbyFilterPage2");
  if (hf)
    hf.value = zukanLandscapeQuery.matches
      ? getActiveBookHobby()
      : "";
  if (!zukanLandscapeQuery.matches) activeFilterBookKey = "production";
  const hmf = document.getElementById("hobbyModeFilterPage2");
  if (hmf) hmf.value = "";
  if (cookingTypeCategoryPage2) cookingTypeCategoryPage2.value = "料理";
  updateCookingTypeDetailOptions();
  if (cookingTypeDetailPage2) cookingTypeDetailPage2.value = "";
  syncPage2SearchInputs();
  saveFilterState();
  filterAndRenderPage2();
}

/** 海洋清掃ページの全フィルター条件をリセット */
function resetFiltersShell() {
  if (searchInputShell) searchInputShell.value = "";
  if (timeFilterShell) timeFilterShell.value = "";
  if (weatherFilterShell) weatherFilterShell.value = "";
  saveFilterState();
  filterShell();
}

function filterShell() {
  const level = Number(bioLevelShellInput?.value) || 10;
  const time = timeFilterShell?.value || "";
  const weather = weatherFilterShell?.value || "";
  const keyword = (searchInputShell?.value || "").trim().toLowerCase();
  const sortVal = zukanLandscapeQuery.matches
    ? "default"
    : sortShellSelect?.value || "default";

  let filtered = oceanCleaningCreatures.filter((c) => {
    if (c.level > level) return false;
    if (time && !c.times?.includes(time)) return false;
    if (weather) {
      const w = c.weathers || [];
      if (weather === "all_three") {
        const match = ["晴れ", "雨(雪)", "虹"];
        if (w.length !== match.length || !match.every((x) => w.includes(x)))
          return false;
      } else if (weather === "rainbow_only") {
        if (!(w.length === 1 && w[0] === "虹")) return false;
      } else if (weather === "exclude_sunny") {
        const match = ["雨(雪)", "虹"];
        if (w.length !== match.length || !match.every((x) => w.includes(x)))
          return false;
      } else if (weather === "exclude_rain") {
        const match = ["晴れ", "虹"];
        if (w.length !== match.length || !match.every((x) => w.includes(x)))
          return false;
      } else if (weather === "include_sunny") {
        if (!w.includes("晴れ")) return false;
      } else if (weather === "include_rain") {
        if (!w.includes("雨(雪)")) return false;
      } else if (weather === "include_rainbow") {
        if (!w.includes("虹")) return false;
      }
    }
    if (!showAcquiredShell && c.acquired) return false;
    if (!showFiveStarShell && !hasCreatureStar5Checkbox(c)) return false;
    if (!showMasterShell && !hasCreatureMasterCheckbox(c)) return false;
    if (
      matchesStarMasterFilter(
        starMasterFilterModeShell,
        showFiveStarShell,
        showMasterShell,
        c.fiveStar || c.noStar,
        c.master || c.noStar,
      )
    )
      return false;
    if (keyword && !c.name.toLowerCase().includes(keyword)) return false;
    return true;
  });

  if (sortVal === "level") {
    filtered.sort((a, b) => (a.level ?? 0) - (b.level ?? 0));
  } else if (sortVal === "sell") {
    filtered.sort(
      (a, b) =>
        (b.rarityData?.[0]?.price ?? 0) - (a.rarityData?.[0]?.price ?? 0),
    );
  } else if (sortVal === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name, "ja"));
  }

  renderList(
    filtered,
    { 海洋清掃: level },
    { outputEl: resultShell, updateCounters: updateCountersShell },
  );
  updateActiveChipsShell();
}

/** ページ3（にゃんこ）の名前検索をリセット */
function resetFiltersCat() {
  if (catSearchInput) catSearchInput.value = "";
  renderPage3FishList();
  saveFilterState("animals");
}

// =======================
// アクティブフィルターチップ
// =======================

function renderActiveFilterChips(containerId, chips, applyFilter) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.replaceChildren();

  chips.forEach(({ label, clear }) => {
    const chip = document.createElement("button");
    chip.className = "active-chip";
    chip.type = "button";
    chip.append(document.createTextNode(`${label} `));
    const clearMark = document.createElement("span");
    clearMark.className = "active-chip-x";
    clearMark.textContent = "×";
    chip.appendChild(clearMark);
    chip.addEventListener("click", () => {
      clear();
      saveFilterState();
      applyFilter();
    });
    container.appendChild(chip);
  });
}

/** ページ1のアクティブなフィルター条件をチップとして表示し、クリックで解除できるようにする */
function updateActiveChips1() {
  const chips = [];
  const season = seasonFilter?.value;
  if (season) {
    const evName = eventnameFilter?.value;
    const label = evName ? evName : SEASON_LABELS[season] || season;
    chips.push({
      label,
      clear: () => {
        if (seasonFilter) seasonFilter.value = "";
        if (eventnameFilter) {
          eventnameFilter.value = "";
          eventnameFilter.style.visibility = "hidden";
        }
      },
    });
  }
  if (place1Filter?.value)
    chips.push({
      label: `地域区分：${place1Filter.value}`,
      clear: () => {
        place1Filter.value = "";
        updatePlace2Options();
        if (place2Filter) place2Filter.value = "";
      },
    });
  if (place2Filter?.value)
    chips.push({
      label: `地域詳細：${place2Filter.value}`,
      clear: () => {
        place2Filter.value = "";
      },
    });
  if (timeFilter?.value)
    chips.push({
      label: `時間：${timeFilter.value}`,
      clear: () => {
        timeFilter.value = "";
      },
    });
  if (weatherFilter?.value)
    chips.push({
      label: `天候`,
      clear: () => {
        weatherFilter.value = "";
      },
    });
  if (!zukanLandscapeQuery.matches && hobbyFilter?.value)
    chips.push({
      label: `趣味：${hobbyFilter.value}`,
      clear: () => {
        hobbyFilter.value = "";
        if (fishSubFilter) {
          fishSubFilter.value = "";
          fishSubFilter.style.display = "none";
        }
      },
    });

  renderActiveFilterChips(
    "activeChips1",
    chips,
    filterCreatures,
  );
}

/** ページ2のアクティブなフィルター条件をチップとして表示する */
function updateActiveChips2() {
  const chips = [];
  const season2 = seasonFilterPage2?.value;
  if (season2) {
    const evName2 = eventnameFilterPage2?.value;
    chips.push({
      label: evName2 || SEASON_LABELS[season2] || season2,
      clear: () => {
        if (seasonFilterPage2) seasonFilterPage2.value = "";
        if (eventnameFilterPage2) {
          eventnameFilterPage2.value = "";
          eventnameFilterPage2.style.visibility = "hidden";
        }
      },
    });
  }
  if (!zukanLandscapeQuery.matches && hobbyFilterPage2?.value)
    chips.push({
      label: `趣味：${hobbyFilterPage2.value}`,
      clear: () => {
        hobbyFilterPage2.value = "";
      },
    });
  if (!zukanLandscapeQuery.matches && hobbyModeFilterPage2?.value)
    chips.push({
      label: `種別：${hobbyModeFilterPage2.value}`,
      clear: () => {
        hobbyModeFilterPage2.value = "";
      },
    });
  renderActiveFilterChips(
    "activeChips2",
    chips,
    filterAndRenderPage2,
  );
}

/** 海洋清掃のアクティブなフィルター条件をチップとして表示する */
function updateActiveChipsShell() {
  const chips = [];
  if (timeFilterShell?.value)
    chips.push({
      label: `時間：${
        timeFilterShell.selectedOptions[0]?.textContent || timeFilterShell.value
      }`,
      clear: () => {
        timeFilterShell.value = "";
      },
    });
  if (weatherFilterShell?.value)
    chips.push({
      label: "天候",
      clear: () => {
        weatherFilterShell.value = "";
      },
    });

  renderActiveFilterChips(
    "activeChipsShell",
    chips,
    filterShell,
  );
}

// =======================
// フィルター処理
// =======================

/**
 * 現在の全フィルター値を読み取り、creatures配列を絞り込んで renderList() を呼び出す。
 * 「獲得非ON」「★5非ON」などのグローバルトグル状態も適用する。
 */
function filterCreatures() {
  updateFishSubFilterOptions();
  const fishLevel = Number(bioLevelFishInput?.value) || 10;
  const insectLevel = Number(bioLevelInsectInput?.value) || 10;
  const birdLevel = Number(bioLevelBirdInput?.value) || 10;
  const hobbyLevelMap = {
    釣り: fishLevel,
    虫捕り: insectLevel,
    野鳥観察: birdLevel,
  };
  const season = seasonFilter.value;
  const hobby = hobbyFilter.value;
  const place1 = place1Filter.value;
  const place2 = place2Filter.value;
  const time = timeFilter.value;
  const weather = weatherFilter.value;
  const keyword = normalizeKanaForSearch(searchInput.value.trim());

  const filtered = creatures.filter((c) => {
    if (c.hobby === "海洋清掃") return false;
    const hobbyLevel = hobbyLevelMap[c.hobby];
    if (hobbyLevel !== undefined && c.level > hobbyLevel) return false;

    // シーズン/フェスフィルター（1つのセレクトボックスで一括管理）
    if (season) {
      if (season === "normal") {
        // 通常アイテムのみ表示（配列seasonの通常兼用アイテムも含む）
        if (c.season !== "normal" && !isMultiSeasonNormal(c.season))
          return false;
      } else if (season === "allseason") {
        // 全てのシーズン（normal を除く）
        if (
          c.season === "normal" ||
          isFestivalSeason(c.season) ||
          isOtherEvent(c.season)
        )
          return false;
      } else if (season === "allfes") {
        // 全てのフェスを表示
        if (!isFestivalSeason(c.season)) return false;
      } else if (season === "allotherevent") {
        // 全てのその他イベント + 通常も表示
        if (!isOtherEvent(c.season) && c.season !== "normal") return false;
      } else if (isRegularSeason(season)) {
        // 特定シーズン（snowseason など）+ 通常も表示（配列seasonも対応）
        const primary = getPrimarySeasonValue(c.season);
        if (primary !== season && c.season !== "normal") return false;
      } else if (isFestivalSeason(season)) {
        // 特定フェス（dreamlightfes など）+ 通常も表示
        const primary = getPrimarySeasonValue(c.season);
        if (primary !== season && c.season !== "normal") return false;
      } else if (isOtherEvent(season)) {
        // その他イベント + 通常も表示
        if (!isOtherEvent(c.season) && c.season !== "normal") return false;
      }
    }

    // eventnameフィルター（常時適用）
    const evName = eventnameFilter.value;
    if (evName && isOtherEvent(c.season) && c.eventname !== evName)
      return false;

    if (hobby && c.hobby !== hobby) return false;

    // 釣り種別サブフィルター
    const fishSub = fishSubFilter?.value || "";
    if (fishSub && c.hobby === "釣り") {
      if (fishSub === "cooking" && !cookingFishNameSet.has(c.name))
        return false;
      if (fishSub === "seafish" && !cookingSeaFishNameSet.has(c.name))
        return false;
      if (fishSub === "cat" && !normalFishNameSet.has(c.name)) return false;
      if (fishSub.startsWith("fav-")) {
        const catLabel = fishSub.slice(4);
        const hasFav = catStates.some(
          (cat) =>
            ((cat.name || "猫").trim() || "猫") === catLabel &&
            Array.isArray(cat.favoriteFishNames) &&
            cat.favoriteFishNames.includes(c.name),
        );
        if (!hasFav) return false;
      }
    }

    if (place1 && !c.places1?.includes(place1)) return false;
    if (place2 && !c.places2?.includes(place2)) return false;
    if (time && !c.times?.includes(time)) return false;
    if (weather) {
      const w = c.weathers || [];
      if (weather === "all_three") {
        const match = ["晴れ", "雨(雪)", "虹"];
        if (w.length !== match.length || !match.every((x) => w.includes(x)))
          return false;
      } else if (weather === "rainbow_only") {
        if (!(w.length === 1 && w[0] === "虹")) return false;
      } else if (weather === "exclude_sunny") {
        const match = ["雨(雪)", "虹"];
        if (w.length !== match.length || !match.every((x) => w.includes(x)))
          return false;
      } else if (weather === "exclude_rain") {
        const match = ["晴れ", "虹"];
        if (w.length !== match.length || !match.every((x) => w.includes(x)))
          return false;
      } else if (weather === "include_sunny") {
        if (!w.includes("晴れ")) return false;
      } else if (weather === "include_rain") {
        if (!w.includes("雨(雪)")) return false;
      } else if (weather === "include_rainbow") {
        if (!w.includes("虹")) return false;
      }
    }
    // グローバル toggles: OFF にすると該当済みを非表示
    if (!showAcquired && c.acquired) return false;
    if (!showFiveStar && !hasCreatureStar5Checkbox(c)) return false;
    if (!showMaster && !hasCreatureMasterCheckbox(c)) return false;
    if (
      matchesStarMasterFilter(
        starMasterFilterMode,
        showFiveStar,
        showMaster,
        c.fiveStar,
        c.master,
      )
    )
      return false;

    if (
      keyword &&
      !normalizeKanaForSearch(c.name).includes(keyword)
    ) {
      return false;
    }
    return true;
  });

  // 通常アイテムを末尾に移動（シーズン/イベント選択時）
  const evNameSort = eventnameFilter.value;
  if ((season && season !== "normal") || evNameSort) {
    filtered.sort((a, b) => {
      const aN = a.season === "normal" ? 1 : 0;
      const bN = b.season === "normal" ? 1 : 0;
      return aN - bN;
    });
  }

  renderList(filtered, hobbyLevelMap);
  updateActiveChips1();
}

function syncZukanBookLayout() {
  if (!zukanPage) return;

  zukanPage.classList.toggle("book-mode", zukanLandscapeQuery.matches);
  if (zukanSearchPage) zukanSearchPage.hidden = false;
  if (zukanCardsPage) zukanCardsPage.hidden = false;
}

function setupZukanBook() {
  if (!zukanPage) return;

  const syncLayout = () => syncZukanBookLayout();
  const syncLocationFilters = () => filterCreatures();
  if (typeof zukanLandscapeQuery.addEventListener === "function") {
    zukanLandscapeQuery.addEventListener("change", syncLayout);
    zukanLandscapeQuery.addEventListener("change", syncLocationFilters);
  } else {
    zukanLandscapeQuery.addListener(syncLayout);
    zukanLandscapeQuery.addListener(syncLocationFilters);
  }
  window.addEventListener("resize", syncLayout);
  syncZukanBookLayout();
}

function setupBookCatalogPagers() {
  const landscapeQuery = window.matchMedia("(orientation: landscape)");
  const PAGE_JUMP_LONG_PRESS_MS = 400;
  const PAGE_JUMP_REPEAT_MS = 900;
  const definitions = [
    {
      resultId: "result",
      panelId: "zukanCardsPage",
      indicatorId: "zukanPageIndicator",
      pageJumpId: "pageJumpCreatures",
    },
    {
      resultId: "resultPage2",
      panelId: null,
      indicatorId: "page2PageIndicator",
      pageJumpId: "pageJumpPage2",
    },
    {
      resultId: "resultShell",
      panelId: null,
      indicatorId: "shellPageIndicator",
      pageJumpId: "pageJumpShell",
    },
    {
      resultId: "testResult",
      panelId: null,
      navigationHostId: "page-test",
      cardSelector: ".test-chip",
      pageSize: 8,
      hideNavigation: true,
      recommendationSpread: true,
      pageJumpId: "pageJumpRecommendations",
    },
    {
      resultId: "resultPage3",
      panelId: "animalSection-cat",
      navigationHostId: "page-cat",
      cardSelector: ".pet-book-spread",
      animalSpread: true,
      petType: "cat",
      pageJumpId: "pageJumpCat",
    },
    {
      resultId: "resultPageDog",
      panelId: "animalSection-dog",
      navigationHostId: "page-cat",
      cardSelector: ".pet-book-spread",
      animalSpread: true,
      petType: "dog",
      pageJumpId: "pageJumpDog",
    },
    {
      resultId: "resultPageWild",
      panelId: "animalSection-wild",
      navigationHostId: "page-cat",
      cardSelector: ".wild-animal-card",
      animalSpread: true,
      pageJumpId: "pageJumpWild",
    },
  ];

  definitions.forEach((definition) => {
    const {
      resultId,
      panelId,
      navigationHostId,
      indicatorId,
      cardSelector,
      pageSize,
      hideNavigation = false,
      animalSpread = false,
      recommendationSpread = false,
      petType,
      pageJumpId,
    } = definition;
    const resultRoot = document.getElementById(resultId);
    const panel = panelId
      ? document.getElementById(panelId)
      : resultRoot?.closest(".library-book-column-right");
    const navigationHost = navigationHostId
      ? document.getElementById(navigationHostId)
      : panel;
    const pageJump = pageJumpId
      ? document.getElementById(pageJumpId)
      : null;
    const pageJumpButtons = pageJump
      ? [...pageJump.querySelectorAll("button[data-page-action]")]
      : [];
    const pageJumpCounter = pageJump
      ? document.createElement("span")
      : null;
    if (pageJumpCounter) {
      pageJumpCounter.className = "catalog-page-count";
      pageJumpCounter.setAttribute("aria-live", "polite");
      pageJumpCounter.setAttribute("aria-atomic", "true");
      pageJump.appendChild(pageJumpCounter);
    }
    const gestureSurface = panel?.closest(".page");
    const indicator = indicatorId
      ? document.getElementById(indicatorId)
      : hideNavigation
        ? null
        : document.createElement("span");
    if (
      !resultRoot ||
      !panel ||
      !navigationHost ||
      !gestureSurface ||
      (!indicator && !hideNavigation)
    ) {
      return;
    }
    indicator?.classList.add("book-page-indicator");

    const getCardPageSize = () =>
      typeof pageSize === "function" ? pageSize() : pageSize || 1;
    let pages = [];
    let currentPage = 0;
    let currentAnchorNames = [];
    let activePetSlot =
      petType === "cat"
        ? activeCatIndex
        : petType === "dog"
          ? activeDogIndex
          : null;
    let pointerStart = null;
    let touchStart = null;
    let suppressNextClick = false;
    let clickSuppressionTimer = null;
    let activePageTurn = null;
    let isPageTurning = false;
    let pageJumpPress = null;
    let suppressPageJumpClick = false;
    let pageJumpClickSuppressionTimer = null;

    resultRoot.classList.add("book-paged-result-list");
    if (!animalSpread) panel.classList.add("book-paged-results");
    panel.tabIndex = 0;
    panel.setAttribute(
      "aria-label",
      "本の紙面をドラッグして項目をめくります。右ページから左へ引くと次へ、左ページから右へ引くと前へ進みます。",
    );

    const navigation = hideNavigation ? null : document.createElement("nav");
    let previousButton = null;
    let nextButton = null;
    if (navigation) {
      navigation.className = "book-spread-navigation";
      navigation.setAttribute("aria-label", "図鑑のページ送り");
      previousButton = document.createElement("button");
      previousButton.type = "button";
      previousButton.className = "book-spread-previous";
      previousButton.setAttribute("aria-label", "前の項目");
      previousButton.textContent = "‹";
      nextButton = document.createElement("button");
      nextButton.type = "button";
      nextButton.className = "book-spread-next";
      nextButton.setAttribute("aria-label", "次の項目");
      nextButton.textContent = "›";
      navigation.append(previousButton, indicator, nextButton);
      navigationHost.appendChild(navigation);
    }

    const spreadMoves = new WeakMap();
    const itemSelector = cardSelector || ".card-flip";
    const cardsIn = (element) => [...element.querySelectorAll(itemSelector)];
    const hasVisibleCard = (element) =>
      Boolean(element.querySelector(`${itemSelector}:not([hidden])`));
    const syncPetBookPage = () => {
      if (
        !petType ||
        document.getElementById("animalTypeSelect")?.value !== petType
      ) {
        return;
      }
      const page = document.getElementById("page-cat");
      const mode = currentPage === 0 ? "profile" : "candidates";
      if (!page || page.dataset.petPageMode === mode) return;
      page.dataset.petPageMode = mode;
      document.dispatchEvent(new Event("heartpia:petbook-pagechange"));
    };
    const syncPageJump = () => {
      if (!pageJump) return;
      pageJump.hidden =
        !landscapeQuery.matches ||
        pages.length === 0 ||
        (animalSpread && Boolean(panel.closest("[hidden]")));
      if (pageJumpCounter) {
        pageJumpCounter.textContent = `${pages.length ? currentPage + 1 : 0}/${pages.length}`;
      }
      const lastPage = pages.length - 1;
      pageJumpButtons.forEach((button) => {
        const action = button.dataset.pageAction;
        button.disabled =
          pages.length === 0 ||
          ((action === "first" || action === "previous") && currentPage <= 0) ||
          ((action === "next" || action === "last") &&
            currentPage >= lastPage);
      });
    };

    const moveCardDetailsToSpread = (card) => {
      if (spreadMoves.has(card)) return;
      const front = card.querySelector(".card-front");
      const back = card.querySelector(".card-back");
      if (!front || !back) return;

      const detailsSelector =
        resultId === "resultPage2"
          ? ".page2-book-details"
          : ".card-location-column, .card-time-row, .card-weather-row, .cat-card-info, .fish-use-icons, .note";
      const detailNodes = [...front.querySelectorAll(detailsSelector)];
      const controlRow = front.querySelector(".card-control-row");
      if (controlRow) detailNodes.push(controlRow);

      const moves = detailNodes.map((node) => {
        const placeholder = document.createComment("card spread position");
        node.before(placeholder);
        return { node, placeholder };
      });
      const details = document.createDocumentFragment();
      detailNodes
        .filter((node) => node !== controlRow)
        .forEach((node) => details.appendChild(node));
      back.insertBefore(details, back.querySelector(".rarity-list"));
      if (controlRow) back.appendChild(controlRow);
      spreadMoves.set(card, {
        moves,
        role: card.getAttribute("role"),
        tabIndex: card.getAttribute("tabindex"),
        ariaLabel: card.getAttribute("aria-label"),
      });
      card.setAttribute("role", "group");
      card.removeAttribute("tabindex");
      card.setAttribute(
        "aria-label",
        `${card.dataset.name || "図鑑カード"}の図鑑情報`,
      );
    };

    const restoreCardDetails = (card) => {
      const state = spreadMoves.get(card);
      if (!state) return;
      state.moves.forEach(({ node, placeholder }) => {
        placeholder.before(node);
        placeholder.remove();
      });
      if (state.role === null) card.removeAttribute("role");
      else card.setAttribute("role", state.role);
      if (state.tabIndex === null) card.removeAttribute("tabindex");
      else card.setAttribute("tabindex", state.tabIndex);
      if (state.ariaLabel === null) card.removeAttribute("aria-label");
      else card.setAttribute("aria-label", state.ariaLabel);
      spreadMoves.delete(card);
    };

    const update = ({ preserveAnchor = false } = {}) => {
      let anchorNames = preserveAnchor ? currentAnchorNames : [];
      const cards = cardsIn(resultRoot);
      if (petType) {
        const nextSlot = petType === "cat" ? activeCatIndex : activeDogIndex;
        if (nextSlot !== activePetSlot) {
          activePetSlot = nextSlot;
          currentPage = 0;
          currentAnchorNames = [];
          anchorNames = [];
        }
      }
      if (landscapeQuery.matches) {
        cards.forEach(moveCardDetailsToSpread);
      } else {
        cards.forEach(restoreCardDetails);
      }
      const groups = [
        ...resultRoot.querySelectorAll(".creature-group"),
      ].filter((group) => !group.parentElement.closest(".creature-group"));

      if (!landscapeQuery.matches) {
        currentAnchorNames = [];
        cards.forEach((card) => {
          card.hidden = false;
          card.classList.remove("flipped");
        });
        resultRoot
          .querySelectorAll(
            ".creature-group, .creature-group-content, .page2-subgroup, .season-event-sub, .page2-subgroup-title",
          )
          .forEach((element) => {
            element.hidden = false;
          });
        if (navigation) navigation.hidden = true;
        if (indicator) indicator.hidden = true;
        syncPageJump();
        syncPetBookPage();
        return;
      }

      pages = [];
      const assignedCards = new Set();
      const appendGroupPages = (group, groupCards) => {
        const pageSize = getCardPageSize();
        for (let start = 0; start < groupCards.length; start += pageSize) {
          const pageCards = groupCards.slice(start, start + pageSize);
          pageCards.forEach((card) => assignedCards.add(card));
          pages.push({ group, cards: pageCards });
        }
      };

      groups.forEach((group) => {
        const groupCards = cards.filter(
          (card) => card.closest(".creature-group") === group,
        );
        const subgroups = [
          ...group.querySelectorAll(".page2-subgroup"),
        ].filter((subgroup) =>
          groupCards.some(
            (card) => card.closest(".page2-subgroup") === subgroup,
          ),
        );

        if (subgroups.length > 0) {
          subgroups.forEach((subgroup) => {
            appendGroupPages(
              group,
              groupCards.filter(
                (card) => card.closest(".page2-subgroup") === subgroup,
              ),
            );
          });
        } else {
          appendGroupPages(group, groupCards);
        }
      });
      appendGroupPages(
        null,
        cards.filter((card) => !assignedCards.has(card)),
      );

      if (anchorNames.length > 0) {
        let anchorPage = -1;
        for (const name of anchorNames) {
          anchorPage = pages.findIndex((page) =>
            page.cards.some((card) => card.dataset.name === name),
          );
          if (anchorPage >= 0) break;
        }
        if (anchorPage >= 0) currentPage = anchorPage;
      }
      currentPage = Math.max(0, Math.min(currentPage, pages.length - 1));
      const visibleCards = new Set(pages[currentPage]?.cards || []);
      cards.forEach((card) => {
        card.hidden = !visibleCards.has(card);
        card.classList.remove("flipped");
      });

      resultRoot
        .querySelectorAll(".creature-group-content, .page2-subgroup")
        .forEach((element) => {
          element.hidden = !hasVisibleCard(element);
        });
      resultRoot.querySelectorAll(".season-event-sub").forEach((heading) => {
        const content = heading.nextElementSibling;
        if (content?.matches(".creature-group-content, .page2-subgroup")) {
          heading.hidden = content.hidden;
        }
      });
      resultRoot.querySelectorAll(".page2-subgroup-title").forEach((heading) => {
        const content = heading.nextElementSibling;
        if (content?.matches(".creature-group-content")) {
          heading.hidden = content.hidden;
        }
      });
      groups.forEach((group) => {
        group.hidden = !hasVisibleCard(group);
      });
      currentAnchorNames =
        petType && currentPage === 0
          ? []
          : (pages[currentPage]?.cards
              .map((card) => card.dataset.name)
              .filter(Boolean) || []);

      if (indicator) {
        indicator.hidden = pages.length === 0;
        indicator.textContent = pages.length
          ? `${currentPage + 1} / ${pages.length}`
          : "";
      }
      if (navigation) {
        navigation.hidden =
          !landscapeQuery.matches ||
          pages.length === 0 ||
          (animalSpread && Boolean(panel.closest("[hidden]")));
      }
      if (previousButton) previousButton.disabled = currentPage <= 0;
      if (nextButton) nextButton.disabled = currentPage >= pages.length - 1;
      syncPageJump();
      syncPetBookPage();
    };

    resultRoot.addEventListener("heartpia:reveal-card", (event) => {
      const name = event.detail?.name;
      if (typeof name !== "string") return;

      update();
      if (landscapeQuery.matches) {
        const pageIndex = pages.findIndex((page) =>
          page.cards.some((card) => card.dataset.name === name),
        );
        if (pageIndex < 0) return;
        currentPage = pageIndex;
        update();
      }

      const card = cardsIn(resultRoot).find(
        (item) => item.dataset.name === name && !item.hidden,
      );
      card?.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    const clearPageTurn = () => {
      if (!activePageTurn) return;
      window.clearTimeout(activePageTurn.fallbackTimer);
      activePageTurn.animation.onfinish = null;
      activePageTurn.animation.cancel();
      activePageTurn.overlay.remove();
      activePageTurn = null;
      isPageTurning = false;
    };
    const cloneTurnPage = (source, side, layout) => {
      if (animalSpread || recommendationSpread) {
        if (!source) return null;
        const sheet = document.createElement("div");
        sheet.className = `library-book-sheet ${
          side === "left" ? "is-left-sheet" : "is-right-sheet"
        }`;
        sheet.setAttribute("aria-hidden", "true");
        sheet.inert = true;
        sheet.style.cssText =
          "position:absolute;inset:0;overflow:hidden;";

        const pageClone = source.cloneNode(true);
        pageClone.removeAttribute("id");
        pageClone.removeAttribute("hidden");
        pageClone.querySelectorAll("[id]").forEach((element) => {
          element.removeAttribute("id");
        });
        pageClone.setAttribute("aria-hidden", "true");
        pageClone.inert = true;
        pageClone.style.setProperty("position", "absolute", "important");
        pageClone.style.setProperty("top", "0", "important");
        pageClone.style.setProperty(
          "left",
          side === "left" ? "0" : "-100%",
          "important",
        );
        pageClone.style.setProperty("width", "200%", "important");
        pageClone.style.setProperty("height", "100%", "important");
        pageClone.style.setProperty("max-width", "none", "important");
        pageClone.style.setProperty("margin", "0", "important");
        pageClone.style.setProperty(
          "opacity",
          window.getComputedStyle(source).opacity,
          "important",
        );
        pageClone.style.setProperty("pointer-events", "none", "important");
        sheet.appendChild(pageClone);
        return sheet;
      }

      const sourceCard = source?.closest(".card-flip");
      const faceBounds = layout.faceBounds[side];
      if (!source || !sourceCard || !faceBounds) return null;
      const cardClone = sourceCard.cloneNode(false);
      cardClone.classList.remove("flipped");
      cardClone.classList.add(
        "library-book-sheet",
        side === "left" ? "is-left-sheet" : "is-right-sheet",
      );
      cardClone.removeAttribute("id");
      cardClone.removeAttribute("hidden");
      cardClone.setAttribute("aria-hidden", "true");
      cardClone.inert = true;

      const pageClone = source.cloneNode(true);
      pageClone.removeAttribute("id");
      pageClone.querySelectorAll("[id]").forEach((element) => {
        element.removeAttribute("id");
      });
      pageClone.style.setProperty("opacity", "1", "important");
      pageClone.style.setProperty("pointer-events", "none", "important");
      const pageLeft =
        side === "left"
          ? layout.listBounds.left
          : layout.listBounds.left + layout.listBounds.width / 2;
      pageClone.style.setProperty("inset", "auto", "important");
      pageClone.style.setProperty(
        "left",
        `${faceBounds.left - pageLeft}px`,
        "important",
      );
      pageClone.style.setProperty(
        "top",
        `${faceBounds.top - layout.listBounds.top}px`,
        "important",
      );
      pageClone.style.setProperty("width", `${faceBounds.width}px`, "important");
      pageClone.style.setProperty("height", `${faceBounds.height}px`, "important");
      const sourceGroup = sourceCard.closest(".creature-group");
      if (sourceGroup) {
        const groupStyle = window.getComputedStyle(sourceGroup);
        if (
          groupStyle.backgroundColor !== "rgba(0, 0, 0, 0)" ||
          groupStyle.backgroundImage !== "none"
        ) {
          const groupBackground = document.createElement("div");
          groupBackground.className = "book-page-turn-group-background";
          groupBackground.style.cssText =
            "position:absolute;inset:0;z-index:0;pointer-events:none;";
          groupBackground.style.background = groupStyle.background;
          cardClone.appendChild(groupBackground);
          pageClone.style.setProperty("z-index", "1", "important");
        }
      }
      cardClone.appendChild(pageClone);
      return cardClone;
    };
    const createRecommendationSpread = (pageIndex) => {
      const spread = document.createElement("div");
      spread.className = "recommendation-book-turn-spread";
      pages[pageIndex]?.cards.forEach((card) => {
        const clone = card.cloneNode(true);
        clone.hidden = false;
        spread.appendChild(clone);
      });
      return spread;
    };
    const createPageTurnOverlay = (nextPage, direction) => {
      const currentCard = pages[currentPage]?.cards[0];
      const nextCard = pages[nextPage]?.cards[0];
      const listBounds = resultRoot.getBoundingClientRect();
      const panelBounds = panel.getBoundingClientRect();
      const layout = {
        listBounds,
        faceBounds: {
          left: currentCard
            ?.querySelector(".card-front")
            ?.getBoundingClientRect(),
          right: currentCard
            ?.querySelector(".card-back")
            ?.getBoundingClientRect(),
        },
      };
      const isForward = direction > 0;
      const currentStatic = recommendationSpread
        ? createRecommendationSpread(currentPage)
        : animalSpread
          ? currentCard
        : currentCard?.querySelector(
            isForward ? ".card-front" : ".card-back",
          );
      const currentLeaf = recommendationSpread
        ? createRecommendationSpread(currentPage)
        : animalSpread
          ? currentCard
        : currentCard?.querySelector(
            isForward ? ".card-back" : ".card-front",
          );
      const nextLeaf = recommendationSpread
        ? createRecommendationSpread(nextPage)
        : animalSpread
          ? nextCard
        : nextCard?.querySelector(
            isForward ? ".card-front" : ".card-back",
          );
      const staticContent = cloneTurnPage(
        currentStatic,
        isForward ? "left" : "right",
        layout,
      );
      const frontContent = cloneTurnPage(
        currentLeaf,
        isForward ? "right" : "left",
        layout,
      );
      const backContent = cloneTurnPage(
        nextLeaf,
        isForward ? "left" : "right",
        layout,
      );
      if (!staticContent || !frontContent || !backContent) return null;

      if (listBounds.width <= 0 || listBounds.height <= 0) return null;

      const overlay = document.createElement("div");
      overlay.className = "book-paged-result-list book-page-turn-overlay";
      overlay.setAttribute("aria-hidden", "true");
      overlay.style.left = `${listBounds.left - panelBounds.left}px`;
      overlay.style.top = `${listBounds.top - panelBounds.top}px`;
      overlay.style.width = `${listBounds.width}px`;
      overlay.style.height = `${listBounds.height}px`;

      const blocker = document.createElement("div");
      blocker.className = "book-page-turn-blocker";
      const staticPage = document.createElement("div");
      staticPage.className = `book-page-turn-static ${
        isForward ? "is-left" : "is-right"
      }`;
      staticPage.appendChild(staticContent);

      const leaf = document.createElement("div");
      leaf.className = `book-page-turn-leaf ${
        isForward ? "turn-forward" : "turn-back"
      }`;
      const front = document.createElement("div");
      front.className = "book-page-turn-face book-page-turn-front";
      front.appendChild(frontContent);
      const back = document.createElement("div");
      back.className = "book-page-turn-face book-page-turn-back";
      back.appendChild(backContent);
      leaf.append(front, back);
      overlay.append(blocker, staticPage, leaf);
      panel.appendChild(overlay);
      return { overlay, leaf, isForward };
    };
    const turnPage = (direction) => {
      if (!landscapeQuery.matches || pages.length < 2 || isPageTurning) {
        return false;
      }
      const nextPage = currentPage + direction;
      if (nextPage < 0 || nextPage >= pages.length) return false;

      const turn = createPageTurnOverlay(nextPage, direction);
      currentPage = nextPage;
      update();
      if (!turn || typeof turn.leaf.animate !== "function") {
        turn?.overlay.remove();
        return true;
      }

      const duration = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches
        ? 1
        : 820;
      turn.overlay.style.setProperty("--book-turn-ms", `${duration}ms`);
      const animation = turn.leaf.animate(
        [
          { transform: "rotateY(0deg)" },
          { transform: `rotateY(${turn.isForward ? -180 : 180}deg)` },
        ],
        {
          duration,
          easing: "cubic-bezier(0.42, 0, 0.58, 1)",
          fill: "forwards",
        },
      );
      isPageTurning = true;
      const pageTurn = {
        overlay: turn.overlay,
        animation,
        fallbackTimer: null,
      };
      activePageTurn = pageTurn;
      const completeTurn = () => {
        if (activePageTurn !== pageTurn) return;
        clearPageTurn();
      };
      animation.onfinish = completeTurn;
      pageTurn.fallbackTimer = window.setTimeout(
        completeTurn,
        duration + 400,
      );
      return true;
    };
    const jumpToPage = (pageIndex) => {
      if (!landscapeQuery.matches || pages.length === 0 || isPageTurning) return;
      currentPage = Math.max(0, Math.min(pageIndex, pages.length - 1));
      update();
    };
    const clearPageJumpClickSuppression = () => {
      suppressPageJumpClick = false;
      window.clearTimeout(pageJumpClickSuppressionTimer);
      pageJumpClickSuppressionTimer = null;
    };
    const suppressClickAfterPageJumpRepeat = () => {
      clearPageJumpClickSuppression();
      suppressPageJumpClick = true;
      pageJumpClickSuppressionTimer = window.setTimeout(
        clearPageJumpClickSuppression,
        500,
      );
    };
    const stopPageJumpRepeat = (event, shouldSuppressClick = false) => {
      const press = pageJumpPress;
      if (!press || (event && event.pointerId !== press.pointerId)) return;

      window.clearTimeout(press.delayTimer);
      window.clearTimeout(press.repeatTimer);
      pageJumpPress = null;
      if (press.didRepeat && shouldSuppressClick) {
        suppressClickAfterPageJumpRepeat();
      }
    };
    const repeatPageJumpTurn = (press) => {
      if (pageJumpPress !== press) return;
      if (press.button.disabled) {
        stopPageJumpRepeat();
        return;
      }
      if (!turnPage(press.direction)) {
        press.repeatTimer = window.setTimeout(
          () => repeatPageJumpTurn(press),
          100,
        );
        return;
      }

      press.didRepeat = true;
      press.repeatTimer = window.setTimeout(
        () => repeatPageJumpTurn(press),
        PAGE_JUMP_REPEAT_MS,
      );
    };
    pageJump?.addEventListener("pointerdown", (event) => {
      const button =
        event.target instanceof Element
          ? event.target.closest("button[data-page-action]")
          : null;
      if (
        !button ||
        button.disabled ||
        !event.isPrimary ||
        (event.pointerType === "mouse" && event.button !== 0) ||
        pageJumpPress
      ) {
        return;
      }

      const direction =
        button.dataset.pageAction === "previous"
          ? -1
          : button.dataset.pageAction === "next"
            ? 1
            : 0;
      if (!direction) return;

      const press = {
        button,
        direction,
        pointerId: event.pointerId,
        didRepeat: false,
        delayTimer: null,
        repeatTimer: null,
      };
      pageJumpPress = press;
      button.setPointerCapture(event.pointerId);
      press.delayTimer = window.setTimeout(
        () => repeatPageJumpTurn(press),
        PAGE_JUMP_LONG_PRESS_MS,
      );
    });
    pageJump?.addEventListener("pointerup", (event) =>
      stopPageJumpRepeat(event, true),
    );
    pageJump?.addEventListener("pointercancel", (event) =>
      stopPageJumpRepeat(event),
    );
    pageJump?.addEventListener("lostpointercapture", (event) =>
      stopPageJumpRepeat(event),
    );
    window.addEventListener("blur", () => stopPageJumpRepeat());
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopPageJumpRepeat();
    });
    pageJump?.addEventListener("contextmenu", (event) => {
      const button =
        event.target instanceof Element
          ? event.target.closest(
              'button[data-page-action="previous"], button[data-page-action="next"]',
            )
          : null;
      if (button) event.preventDefault();
    });
    pageJump?.addEventListener("click", (event) => {
      if (suppressPageJumpClick) {
        clearPageJumpClickSuppression();
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      const button =
        event.target instanceof Element
          ? event.target.closest("button[data-page-action]")
          : null;
      if (!button || button.disabled) return;
      switch (button.dataset.pageAction) {
        case "first":
          jumpToPage(0);
          break;
        case "previous":
          turnPage(-1);
          break;
        case "next":
          turnPage(1);
          break;
        case "last":
          jumpToPage(pages.length - 1);
          break;
      }
    });
    const turnPageFromSwipe = (start, clientX, clientY) => {
      const deltaX = clientX - start.x;
      const deltaY = clientY - start.y;
      const swipeThreshold = Math.max(
        24,
        Math.min(48, panel.clientWidth * 0.08),
      );
      if (Math.max(Math.abs(deltaX), Math.abs(deltaY)) >= 8) {
        suppressSwipeClick();
      }
      if (
        Math.abs(deltaX) < swipeThreshold ||
        Math.abs(deltaX) < Math.abs(deltaY)
      ) {
        return;
      }
      const bounds = gestureSurface.getBoundingClientRect();
      const isLeftPage = start.x < bounds.left + bounds.width / 2;
      if ((isLeftPage && deltaX < 0) || (!isLeftPage && deltaX > 0)) return;
      turnPage(isLeftPage ? -1 : 1);
    };
    previousButton?.addEventListener("click", () => turnPage(-1));
    nextButton?.addEventListener("click", () => turnPage(1));

    const clearClickSuppression = () => {
      suppressNextClick = false;
      window.clearTimeout(clickSuppressionTimer);
      clickSuppressionTimer = null;
    };
    const suppressSwipeClick = () => {
      clearClickSuppression();
      suppressNextClick = true;
      clickSuppressionTimer = window.setTimeout(
        clearClickSuppression,
        500,
      );
    };

    const observer = new MutationObserver((mutations) => {
      const preserveAnchor = mutations.some(({ target }) =>
        resultRoot.contains(target),
      );
      update({ preserveAnchor });
    });
    observer.observe(resultRoot, { childList: true, subtree: true });
    if (animalSpread) {
      observer.observe(panel, {
        attributes: true,
        attributeFilter: ["hidden"],
      });
      document
        .getElementById("animalTypeSelect")
        ?.addEventListener("change", () => {
          if (
            petType &&
            document.getElementById("animalTypeSelect")?.value === petType
          ) {
            currentPage = 0;
          }
          update();
        });
      if (petType) {
        document.addEventListener("heartpia:bookchange", () => {
          if (document.documentElement.dataset.activeBookId !== "animals")
            return;
          currentPage = 0;
          update();
        });
        const renderPetItems =
          petType === "cat" ? renderPage3FishList : renderPageDogList;
        if (typeof landscapeQuery.addEventListener === "function") {
          landscapeQuery.addEventListener("change", renderPetItems);
        } else {
          landscapeQuery.addListener(renderPetItems);
        }
      }
    }

    const isActiveAnimalPanel = () =>
      !animalSpread ||
      panel.id ===
        `animalSection-${document.getElementById("animalTypeSelect")?.value}`;
    gestureSurface.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary) return;
      if (!isActiveAnimalPanel()) {
        pointerStart = null;
        return;
      }
      clearClickSuppression();
      if (
        !landscapeQuery.matches ||
        event.target.closest(".book-page-turn-overlay") ||
        (event.pointerType === "mouse" && event.button !== 0) ||
        event.target.closest("input, button, select, textarea, a, label")
      ) {
        pointerStart = null;
        return;
      }
      pointerStart = {
        x: event.clientX,
        y: event.clientY,
        pointerId: event.pointerId,
      };
      const captureTarget = panel.contains(event.target)
        ? panel
        : gestureSurface;
      captureTarget.setPointerCapture(event.pointerId);
    });
    gestureSurface.addEventListener("pointerup", (event) => {
      if (!pointerStart || event.pointerId !== pointerStart.pointerId) return;
      const start = pointerStart;
      pointerStart = null;
      if (event.pointerType === "touch") touchStart = null;
      turnPageFromSwipe(start, event.clientX, event.clientY);
    });
    gestureSurface.addEventListener("pointercancel", (event) => {
      if (pointerStart?.pointerId === event.pointerId) pointerStart = null;
    });
    gestureSurface.addEventListener(
      "touchstart",
      (event) => {
        if (
          !isActiveAnimalPanel() ||
          !landscapeQuery.matches ||
          event.target.closest(".book-page-turn-overlay") ||
          event.touches.length !== 1 ||
          event.target.closest("input, button, select, textarea, a, label")
        ) {
          touchStart = null;
          return;
        }
        const touch = event.changedTouches[0] || event.touches[0];
        touchStart = {
          x: touch.clientX,
          y: touch.clientY,
          identifier: touch.identifier,
        };
      },
      { passive: true },
    );
    gestureSurface.addEventListener(
      "touchend",
      (event) => {
        if (!touchStart) return;
        const start = touchStart;
        let touch = null;
        for (let index = 0; index < event.changedTouches.length; index += 1) {
          const item = event.changedTouches.item(index);
          if (item.identifier === start.identifier) {
            touch = item;
            break;
          }
        }
        touchStart = null;
        if (touch) turnPageFromSwipe(start, touch.clientX, touch.clientY);
      },
      { passive: true },
    );
    gestureSurface.addEventListener("touchcancel", () => {
      touchStart = null;
    });
    gestureSurface.addEventListener(
      "click",
      (event) => {
        if (!suppressNextClick) return;
        clearClickSuppression();
        event.preventDefault();
        event.stopPropagation();
      },
      true,
    );
    resultRoot.addEventListener("contextmenu", (event) => {
      if (event.target.closest("img")) event.preventDefault();
    });
    resultRoot.addEventListener("dragstart", (event) => {
      if (event.target.closest("img")) event.preventDefault();
    });
    panel.addEventListener(
      "click",
      (event) => {
        if (suppressNextClick) {
          clearClickSuppression();
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        if (
          !landscapeQuery.matches ||
          event.target.closest(
            ".book-page-turn-overlay, .card, .test-chip, .book-page-indicator, input, button, select, a, textarea",
          )
        ) {
          return;
        }
        const bounds = panel.getBoundingClientRect();
        const edgeWidth = Math.max(18, Math.min(34, bounds.width * 0.08));
        if (event.clientX <= bounds.left + edgeWidth) turnPage(-1);
        else if (event.clientX >= bounds.right - edgeWidth) turnPage(1);
      },
      true,
    );
    panel.addEventListener("keydown", (event) => {
      if (event.target.closest("input, button, select, textarea")) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        turnPage(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        turnPage(-1);
      }
    });

    const syncOrientation = () => {
      clearPageTurn();
      currentPage = 0;
      update();
    };
    window.addEventListener("resize", syncOrientation);
    if (typeof landscapeQuery.addEventListener === "function") {
      landscapeQuery.addEventListener("change", syncOrientation);
    } else {
      landscapeQuery.addListener(syncOrientation);
    }

    update();
  });

}

/**
 * 獲得/★5/マスタートグルボタンのUI状態（クラス・テキスト・aria-pressed）を
 * 内部変数 showAcquired / showFiveStar / showMaster に合わせて更新する
 */
function updateToggleButton(button, active, label) {
  button.classList.toggle("active", active);
  button.setAttribute("aria-pressed", active.toString());
  button.textContent = label;
}

function updateStarMasterModeToggle(button, mode, showFiveStar, showMaster) {
  const label = mode.toUpperCase();
  button.dataset.mode = mode;
  button.textContent = label;
  button.setAttribute("aria-label", `★5とマスターの絞り込み条件: ${label}`);
  button.setAttribute("aria-pressed", (mode === "and").toString());
  button.disabled = showFiveStar || showMaster;
}

function updateToggleButtons() {
  updateToggleButton(acquiredToggle, showAcquired, "獲得");
  updateToggleButton(star5Toggle, showFiveStar, "★5");
  updateToggleButton(masterToggle, showMaster, "マスター");
  if (starMasterModeToggle)
    updateStarMasterModeToggle(
      starMasterModeToggle,
      starMasterFilterMode,
      showFiveStar,
      showMaster,
    );
}

const STORAGE_KEY = "heartpia-state-v2";
const LEGACY_STORAGE_KEY = "heartpia-state";
const FILTER_STORAGE_KEY = "heartpia-filters-v2";
const LEGACY_FILTER_STORAGE_KEY = "heartpia-filters-v1";
const PORTRAIT_HOBBY_FILTERS_KEY = "heartpia-portrait-hobby-filters-v1";
const PAGE3_STORAGE_KEY = "heartpia-page3-cat-state-v1";
const CREATURE_FILTER_FIELDS = [
  "searchInput",
  "hobbyFilter",
  "fishSubFilter",
  "bioLevelFish",
  "bioLevelInsect",
  "bioLevelBird",
  "seasonFilter",
  "eventnameFilter",
  "timeFilter",
  "place1Filter",
  "place2Filter",
  "weatherFilter",
];
const PAGE2_FILTER_FIELDS = [
  "searchInputPage2",
  "hobbyFilterPage2",
  "hobbyModeFilterPage2",
  "userLevelGardenPage2",
  "userLevelCookingPage2",
  "seasonFilterPage2",
  "eventnameFilterPage2",
  "sortPage2",
];
const COOKING_FILTER_FIELDS = [
  ...PAGE2_FILTER_FIELDS,
  "ingredientSearchInputPage2",
  "cookingTypeCategoryPage2",
  "cookingTypeDetailPage2",
];
const FILTER_FIELDS_BY_BOOK = {
  fish: CREATURE_FILTER_FIELDS,
  insect: CREATURE_FILTER_FIELDS,
  bird: CREATURE_FILTER_FIELDS,
  creatures: CREATURE_FILTER_FIELDS,
  gardening: PAGE2_FILTER_FIELDS,
  cooking: COOKING_FILTER_FIELDS,
  production: PAGE2_FILTER_FIELDS,
  animals: [
    "animalTypeSelect",
    "catSearchInput",
    "catPlace1Filter",
    "catPlace2Filter",
    "catTimeFilter",
    "catWeatherFilter",
    "dogSearchInput",
  ],
  cleaning: [
    "bioLevelShell",
    "searchInputShell",
    "timeFilterShell",
    "weatherFilterShell",
    "sortShell",
  ],
};
const FILTER_HOBBY_BY_BOOK = {
  fish: "釣り",
  insect: "虫捕り",
  bird: "野鳥観察",
  gardening: "園芸",
  cooking: "料理",
};
let activeFilterBookKey = null;
let restoringFilterState = false;
let rebuildCatPlace2Options = null;
let catFilterOptionsReady = false;

function getCreatureFilterBookKey(hobby) {
  if (hobby === "釣り") return "fish";
  if (hobby === "虫捕り") return "insect";
  if (hobby === "野鳥観察") return "bird";
  return "creatures";
}

function getPage2FilterBookKey(hobby) {
  if (hobby === "園芸") return "gardening";
  if (hobby === "料理" || hobby === "採取・販売") return "cooking";
  return "production";
}

function getFilterBookKeyForPage(pageId) {
  if (zukanLandscapeQuery.matches) {
    const activeBookId = document.documentElement.dataset.activeBookId;
    if (FILTER_FIELDS_BY_BOOK[activeBookId]) return activeBookId;
    const savedBookId = localStorage.getItem("activeBook");
    return FILTER_FIELDS_BY_BOOK[savedBookId] ? savedBookId : "fish";
  }

  const activePageId =
    pageId ||
    document.querySelector(".page.active")?.id ||
    localStorage.getItem("activeTab") ||
    "page-zukan";
  if (activePageId === "page-zukan")
    return getCreatureFilterBookKey(hobbyFilter?.value || "");
  if (activePageId === "page-info")
    return getPage2FilterBookKey(hobbyFilterPage2?.value || "");
  if (activePageId === "page-cat") return "animals";
  if (activePageId === "page-shell") return "cleaning";
  if (activePageId === "page-test") return "recommendations";
  return "settings";
}

function savePortraitHobbyFilterState(onlyIfMissing = false) {
  if (
    onlyIfMissing &&
    localStorage.getItem(PORTRAIT_HOBBY_FILTERS_KEY) !== null
  ) {
    return;
  }
  const state = {
    hobbyFilter: hobbyFilter?.value ?? "",
    hobbyFilterPage2: hobbyFilterPage2?.value ?? "",
    hobbyModeFilterPage2: hobbyModeFilterPage2?.value ?? "",
  };
  localStorage.setItem(PORTRAIT_HOBBY_FILTERS_KEY, JSON.stringify(state));
}

function restorePortraitHobbyFilterState() {
  const raw = localStorage.getItem(PORTRAIT_HOBBY_FILTERS_KEY);
  if (!raw) return false;
  try {
    const state = JSON.parse(raw);
    if (hobbyFilter && state.hobbyFilter != null)
      hobbyFilter.value = state.hobbyFilter;
    if (hobbyFilterPage2 && state.hobbyFilterPage2 != null)
      hobbyFilterPage2.value = state.hobbyFilterPage2;
    updateFishSubFilterOptions();
    updateFishSubFilterVisibility();
    updatePage2SubFilterOptions();
    if (hobbyModeFilterPage2 && state.hobbyModeFilterPage2 != null)
      hobbyModeFilterPage2.value = state.hobbyModeFilterPage2;
    return true;
  } catch (error) {
    console.warn("縦画面フィルターの復元に失敗しました。", error);
    return false;
  }
}

function getDefaultFilterState(bookKey) {
  const state = {};
  for (const field of FILTER_FIELDS_BY_BOOK[bookKey] || []) {
    state[field] = "";
  }
  if ("hobbyFilter" in state)
    state.hobbyFilter = FILTER_HOBBY_BY_BOOK[bookKey] || "";
  if ("hobbyFilterPage2" in state)
    state.hobbyFilterPage2 = FILTER_HOBBY_BY_BOOK[bookKey] || "";
  if ("seasonFilter" in state)
    state.seasonFilter = "";
  if ("seasonFilterPage2" in state)
    state.seasonFilterPage2 = "";
  ["bioLevelFish", "bioLevelInsect", "bioLevelBird", "userLevelGardenPage2",
    "userLevelCookingPage2", "bioLevelShell"].forEach((field) => {
    if (field in state) state[field] = "1";
  });
  if ("sortPage2" in state) state.sortPage2 = "default";
  if ("sortShell" in state) state.sortShell = "default";
  if ("animalTypeSelect" in state) state.animalTypeSelect = "cat";
  return state;
}

function migrateLegacyFilterState() {
  const legacyRaw = localStorage.getItem(LEGACY_FILTER_STORAGE_KEY);
  if (!legacyRaw) return {};
  try {
    const legacy = JSON.parse(legacyRaw);
    if (!legacy || typeof legacy !== "object") return {};
    const migrated = {};
    const copyFields = (bookKey, fields) => {
      const state = {};
      fields.forEach((field) => {
        if (Object.prototype.hasOwnProperty.call(legacy, field))
          state[field] = legacy[field];
      });
      if (Object.keys(state).length) migrated[bookKey] = state;
    };

    copyFields(
      getCreatureFilterBookKey(legacy.hobbyFilter),
      CREATURE_FILTER_FIELDS,
    );
    copyFields(
      getPage2FilterBookKey(legacy.hobbyFilterPage2),
      PAGE2_FILTER_FIELDS,
    );
    copyFields("animals", FILTER_FIELDS_BY_BOOK.animals);
    copyFields("cleaning", FILTER_FIELDS_BY_BOOK.cleaning);
    localStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(migrated));
    return migrated;
  } catch (error) {
    console.warn("旧フィルター状態の移行に失敗しました。", error);
    return {};
  }
}

function readFilterStates() {
  const raw = localStorage.getItem(FILTER_STORAGE_KEY);
  if (!raw) return migrateLegacyFilterState();
  try {
    const states = JSON.parse(raw);
    return states && typeof states === "object" ? states : {};
  } catch (error) {
    console.warn("フィルター状態の読み込みに失敗しました。", error);
    return {};
  }
}

function saveFilterState(
  bookKey = activeFilterBookKey || getFilterBookKeyForPage(),
  overrides = {},
) {
  if (restoringFilterState || !FILTER_FIELDS_BY_BOOK[bookKey]) return false;
  const states = readFilterStates();
  const state = {};
  FILTER_FIELDS_BY_BOOK[bookKey].forEach((field) => {
    const control = document.getElementById(field);
    if (control) state[field] = control.value;
    else if (states[bookKey]?.[field] != null)
      state[field] = states[bookKey][field];
  });
  Object.assign(state, overrides);
  if (FILTER_HOBBY_BY_BOOK[bookKey] && "hobbyFilter" in state)
    state.hobbyFilter = FILTER_HOBBY_BY_BOOK[bookKey];
  if (bookKey === "creatures") state.hobbyFilter = "";
  states[bookKey] = state;
  localStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(states));
  if (!zukanLandscapeQuery.matches) savePortraitHobbyFilterState();
  return true;
}

function switchPortraitFilterBook(nextBookKey, categoryField) {
  if (zukanLandscapeQuery.matches || nextBookKey === activeFilterBookKey) return;
  const previousBookKey = activeFilterBookKey;
  if (FILTER_FIELDS_BY_BOOK[previousBookKey]) {
    const overrides = {};
    if (categoryField === "hobbyFilterPage2") {
      const savedPreviousState = readFilterStates()[previousBookKey];
      overrides.hobbyFilterPage2 =
        savedPreviousState?.hobbyFilterPage2 ??
        FILTER_HOBBY_BY_BOOK[previousBookKey] ??
        "";
    }
    saveFilterState(previousBookKey, overrides);
  }
  loadFilterState(nextBookKey);
}

function applyAnimalFilterState(state) {
  const animalTypeSelect = document.getElementById("animalTypeSelect");
  if (animalTypeSelect && state.animalTypeSelect != null) {
    animalTypeSelect.value = state.animalTypeSelect;
    const type = animalTypeSelect.value;
    const catSection = document.getElementById("animalSection-cat");
    const dogSection = document.getElementById("animalSection-dog");
    const wildSection = document.getElementById("animalSection-wild");
    if (catSection) catSection.hidden = type !== "cat";
    if (dogSection) dogSection.hidden = type !== "dog";
    if (wildSection) wildSection.hidden = type !== "wild";
  }
  if (catSearchInput) catSearchInput.value = state.catSearchInput || "";
  if (dogSearchInput) dogSearchInput.value = state.dogSearchInput || "";
  if (!catFilterOptionsReady) return;

  if (catPlace1Filter) catPlace1Filter.value = state.catPlace1Filter || "";
  rebuildCatPlace2Options?.(catPlace1Filter?.value || "");
  if (catPlace2Filter) catPlace2Filter.value = state.catPlace2Filter || "";
  if (catTimeFilter) catTimeFilter.value = state.catTimeFilter || "";
  if (catWeatherFilter) catWeatherFilter.value = state.catWeatherFilter || "";
}

function syncPage2SearchInputs() {
  const isCookingBookTypeFilter = isCookingBookTypeFilterActive();
  const isRecipeSearch = isCookingBookTypeFilter
    ? cookingTypeCategoryPage2?.value === "料理" &&
      cookingTypeDetailPage2?.value !== "食材"
    : hobbyFilterPage2?.value === "料理";
  if (cookingIngredientSearchWrap)
    cookingIngredientSearchWrap.hidden = !isRecipeSearch;
  if (searchInputPage2) {
    const label = isRecipeSearch
      ? "料理名で検索"
      : isCookingBookTypeFilter
        ? "食材名で検索"
        : "名前で検索";
    searchInputPage2.placeholder = label;
    searchInputPage2.setAttribute("aria-label", label);
  }
}

let page2OtherEventOption = null;

function syncPage2SeasonFilterOptions() {
  if (!seasonFilterPage2 || !eventnameFilterPage2) return;
  page2OtherEventOption ??= seasonFilterPage2.querySelector(
    'option[value="otherevent"]',
  );
  const isGardening = hobbyFilterPage2?.value === "園芸";
  if (isGardening) {
    if (seasonFilterPage2.value === "otherevent") seasonFilterPage2.value = "";
    page2OtherEventOption?.remove();
  } else if (page2OtherEventOption && !page2OtherEventOption.isConnected) {
    seasonFilterPage2.appendChild(page2OtherEventOption);
  }
  const isOther = !isGardening && seasonFilterPage2.value === "otherevent";
  if (!isOther) eventnameFilterPage2.value = "";
  eventnameFilterPage2.style.visibility = isOther ? "visible" : "hidden";
}

function applyFilterState(bookKey, state) {
  if (bookKey === "fish" || bookKey === "insect" || bookKey === "bird" ||
      bookKey === "creatures") {
    const hobby =
      bookKey === "creatures"
        ? ""
        : FILTER_HOBBY_BY_BOOK[bookKey] || state.hobbyFilter || "";
    if (hobbyFilter) hobbyFilter.value = hobby;
    if (bioLevelFishInput) bioLevelFishInput.value = state.bioLevelFish || "1";
    if (bioLevelInsectInput)
      bioLevelInsectInput.value = state.bioLevelInsect || "1";
    if (bioLevelBirdInput) bioLevelBirdInput.value = state.bioLevelBird || "1";
    if (seasonFilter) seasonFilter.value = state.seasonFilter || "";
    if (eventnameFilter) {
      eventnameFilter.value = state.eventnameFilter || "";
      eventnameFilter.style.visibility =
        seasonFilter?.value === "otherevent" ? "visible" : "hidden";
    }
    updateFishSubFilterOptions();
    if (fishSubFilter) fishSubFilter.value = state.fishSubFilter || "";
    updatePlace1Options();
    if (place1Filter) place1Filter.value = state.place1Filter || "";
    updatePlace2Options();
    if (place2Filter) place2Filter.value = state.place2Filter || "";
    if (timeFilter) timeFilter.value = state.timeFilter || "";
    if (weatherFilter) weatherFilter.value = state.weatherFilter || "";
    if (searchInput) searchInput.value = state.searchInput || "";
    updateFishSubFilterVisibility();
    return;
  }

  if (bookKey === "gardening" || bookKey === "cooking" ||
      bookKey === "production") {
    if (hobbyFilterPage2)
      hobbyFilterPage2.value =
        state.hobbyFilterPage2 ??
        FILTER_HOBBY_BY_BOOK[bookKey] ??
        "";
    if (bookKey === "cooking" && cookingTypeCategoryPage2) {
      const savedCategory = state.cookingTypeCategoryPage2;
      const hasSavedCategory =
        savedCategory === "料理" || savedCategory === "食材";
      const legacyPrimary = state.hobbyFilterPage2;
      const legacySubType = state.hobbyModeFilterPage2;
      const category = hasSavedCategory
        ? savedCategory
        : legacyPrimary === "採取・販売"
          ? "食材"
          : "料理";
      const detail = hasSavedCategory
        ? state.cookingTypeDetailPage2 || ""
        : legacyPrimary === "採取・販売"
          ? legacySubType === "販売食材"
            ? "販売"
            : legacySubType === "採取食材"
              ? "採取"
              : ""
          : legacySubType === "料理のみ"
            ? "料理"
            : legacySubType === "料理食材"
              ? "食材"
              : "";
      cookingTypeCategoryPage2.value = category;
      updateCookingTypeDetailOptions();
      if (cookingTypeDetailPage2) cookingTypeDetailPage2.value = detail;
    }
    syncPage2SeasonFilterOptions();
    if (seasonFilterPage2) {
      seasonFilterPage2.value = state.seasonFilterPage2 || "";
      if (seasonFilterPage2.selectedIndex < 0) seasonFilterPage2.value = "";
    }
    if (eventnameFilterPage2) {
      eventnameFilterPage2.value = state.eventnameFilterPage2 || "";
    }
    syncPage2SeasonFilterOptions();
    updatePage2SubFilterOptions();
    if (hobbyModeFilterPage2)
      hobbyModeFilterPage2.value = state.hobbyModeFilterPage2 || "";
    if (userLevelGardenPage2Input)
      userLevelGardenPage2Input.value = state.userLevelGardenPage2 || "1";
    if (userLevelCookingPage2Input)
      userLevelCookingPage2Input.value = state.userLevelCookingPage2 || "1";
    if (sortPage2) sortPage2.value = state.sortPage2 || "default";
    if (searchInputPage2) searchInputPage2.value = state.searchInputPage2 || "";
    if (ingredientSearchInputPage2) {
      ingredientSearchInputPage2.value =
        bookKey === "cooking" ? state.ingredientSearchInputPage2 || "" : "";
    }
    syncPage2SearchInputs();
    return;
  }

  if (bookKey === "animals") {
    applyAnimalFilterState(state);
    return;
  }

  if (bookKey === "cleaning") {
    if (bioLevelShellInput)
      bioLevelShellInput.value = state.bioLevelShell || "1";
    if (searchInputShell) searchInputShell.value = state.searchInputShell || "";
    if (timeFilterShell) timeFilterShell.value = state.timeFilterShell || "";
    if (weatherFilterShell)
      weatherFilterShell.value = state.weatherFilterShell || "";
    if (sortShellSelect) sortShellSelect.value = state.sortShell || "default";
  }
}

function loadFilterState(bookKey = getFilterBookKeyForPage()) {
  if (!FILTER_FIELDS_BY_BOOK[bookKey]) return false;
  const states = readFilterStates();
  const savedState = states[bookKey];
  const state = {
    ...getDefaultFilterState(bookKey),
    ...(savedState && typeof savedState === "object" ? savedState : {}),
  };
  restoringFilterState = true;
  try {
    applyFilterState(bookKey, state);
    activeFilterBookKey = bookKey;
  } finally {
    restoringFilterState = false;
  }
  return Boolean(savedState);
}

function restoreFilterStateForBook(bookKey) {
  if (!FILTER_FIELDS_BY_BOOK[bookKey]) return;
  loadFilterState(bookKey);
  if (bookKey === "fish" || bookKey === "insect" || bookKey === "bird" ||
      bookKey === "creatures") {
    filterCreatures();
  } else if (bookKey === "gardening" || bookKey === "cooking" ||
      bookKey === "production") {
    filterAndRenderPage2();
  } else if (bookKey === "animals") {
    document
      .getElementById("animalTypeSelect")
      ?.dispatchEvent(new Event("change", { bubbles: true }));
    renderPage3FishList();
    renderPageDogList();
  } else if (bookKey === "cleaning") {
    filterShell();
  }
}

function restoreFilterStateForPage(pageId) {
  const bookKey = getFilterBookKeyForPage(pageId);
  if (FILTER_FIELDS_BY_BOOK[bookKey]) restoreFilterStateForBook(bookKey);
}

function getSavedFilterStateForBook(bookKey) {
  return readFilterStates()[bookKey] || null;
}

function getBookHobbyLevel(bookKey, field, control) {
  const savedValue = getSavedFilterStateForBook(bookKey)?.[field];
  const rawValue =
    activeFilterBookKey === bookKey
      ? control?.value ?? savedValue
      : savedValue ?? control?.value;
  const value = Number(rawValue);
  return Number.isFinite(value) && value >= 1 ? value : 1;
}

window.saveFilterStateForBook = saveFilterState;
window.restoreFilterStateForBook = restoreFilterStateForBook;
window.restoreFilterStateForPage = restoreFilterStateForPage;

/**
 * 各クリーチャーの獲得/★5/マスター状態と
 * トグル表示状態を localStorage（STORAGE_KEY）に保存する。
 */
function saveState() {
  const payload = {
    showAcquired,
    showFiveStar,
    showMaster,
    starMasterFilterMode,
    showAcquiredPage2,
    showFiveStarPage2,
    showMasterPage2,
    starMasterFilterModePage2,
    showAcquiredShell,
    showFiveStarShell,
    showMasterShell,
    starMasterFilterModeShell,
    creatures: creatures.map((c) => ({
      id: c.id ?? c.name,
      name: c.name,
      acquired: !!c.acquired,
      fiveStar: !!c.fiveStar,
      master: !!c.master,
    })),
    page2: page2Creatures.map((c) => ({
      id: c.id ?? c.name,
      name: c.name,
      acquired: !!c.acquired,
      fiveStar: !!c.fiveStar,
      master: !!c.master,
    })),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

/**
 * localStorageから各クリーチャーの獲得/★5/マスター状態と
 * トグル表示状態を復元する。
 * 旧ストレージキー（LEGACY_STORAGE_KEY）もフォールバックとして対応する。
 */
function loadState() {
  let raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    raw = localStorage.getItem(LEGACY_STORAGE_KEY);
  }
  if (!raw) return;
  try {
    const obj = JSON.parse(raw);
    if (typeof obj.showAcquired === "boolean") showAcquired = obj.showAcquired;
    if (typeof obj.showFiveStar === "boolean") showFiveStar = obj.showFiveStar;
    if (typeof obj.showMaster === "boolean") showMaster = obj.showMaster;
    if (obj.starMasterFilterMode === "or" || obj.starMasterFilterMode === "and")
      starMasterFilterMode = obj.starMasterFilterMode;
    if (typeof obj.showAcquiredPage2 === "boolean")
      showAcquiredPage2 = obj.showAcquiredPage2;
    if (typeof obj.showFiveStarPage2 === "boolean")
      showFiveStarPage2 = obj.showFiveStarPage2;
    if (typeof obj.showMasterPage2 === "boolean")
      showMasterPage2 = obj.showMasterPage2;
    if (
      obj.starMasterFilterModePage2 === "or" ||
      obj.starMasterFilterModePage2 === "and"
    )
      starMasterFilterModePage2 = obj.starMasterFilterModePage2;
    if (typeof obj.showAcquiredShell === "boolean")
      showAcquiredShell = obj.showAcquiredShell;
    if (typeof obj.showFiveStarShell === "boolean")
      showFiveStarShell = obj.showFiveStarShell;
    if (typeof obj.showMasterShell === "boolean")
      showMasterShell = obj.showMasterShell;
    if (
      obj.starMasterFilterModeShell === "or" ||
      obj.starMasterFilterModeShell === "and"
    )
      starMasterFilterModeShell = obj.starMasterFilterModeShell;
    if (Array.isArray(obj.creatures)) {
      obj.creatures.forEach((stored) => {
        const storedKey = stored.id ?? stored.name;
        const target =
          creatures.find((c) => (c.id ?? c.name) === storedKey) ??
          creatures.find((c) => c.name === stored.name);
        if (!target) return;
        target.acquired = !!stored.acquired;
        target.fiveStar = !!stored.fiveStar;
        target.master = !!stored.master;
      });
    }
    if (Array.isArray(obj.page2)) {
      obj.page2.forEach((stored) => {
        const storedKey = stored.id ?? stored.name;
        const target =
          page2Creatures.find((c) => (c.id ?? c.name) === storedKey) ??
          page2Creatures.find((c) => c.name === stored.name);
        if (!target) return;
        target.acquired = !!stored.acquired;
        target.fiveStar = !!stored.fiveStar;
        target.master = !!stored.master;
      });
    }
  } catch (e) {
    console.warn("状態のロードに失敗しました", e);
  }
}

/**
 * ページ1のカウンター表示（全件数・表示件数・獲得数・★5数・マスター数）を更新する。
 * @param {Array} shownList - 現在表示中のクリーチャー配列
 */
function updateCounters(shownList) {
  if (
    !totalCountEl ||
    !displayCountEl ||
    !acquiredCountEl ||
    !star5CountEl ||
    !masterCountEl
  ) {
    return;
  }
  totalCountEl.textContent = `全件：${creatures.length}`;
  displayCountEl.textContent = `表示：${shownList.length}`;
  acquiredCountEl.textContent = `獲得：${creatures.filter((c) => c.acquired).length}`;
  star5CountEl.textContent = `★5：${creatures.filter((c) => hasCreatureStar5Checkbox(c) && c.fiveStar).length}`;
  masterCountEl.textContent = `マスター：${creatures.filter((c) => hasCreatureMasterCheckbox(c) && c.master).length}`;
}

/**
 * ページ2のカウンター表示を更新する。
 * 販売食材はページ全件数から除外し、獲得・★5・マスターは各カードにあるチェック欄だけを数える。
 * @param {Array} shownList - 現在表示中のページ2アイテム配列
 */
function updateCountersPage2(shownList) {
  if (
    !totalCountPage2El ||
    !displayCountPage2El ||
    !acquiredCountPage2El ||
    !star5CountPage2El ||
    !masterCountPage2El
  ) {
    return;
  }
  const countableItems = page2Creatures.filter(
    (item) => !isPage2StoreIngredient(item),
  );
  totalCountPage2El.textContent = `全件：${countableItems.length}`;
  displayCountPage2El.textContent = `表示：${shownList.filter((c) => !isPage2StoreIngredient(c)).length}`;
  acquiredCountPage2El.textContent = `獲得：${countableItems.filter((c) => c.acquired).length}`;
  star5CountPage2El.textContent = `★5：${countableItems.filter((c) => hasPage2Star5Checkbox(c) && c.fiveStar).length}`;
  masterCountPage2El.textContent = `マスター：${countableItems.filter((c) => hasPage2MasterCheckbox(c) && c.master).length}`;
}

/**
 * ページ2の獲得/★5/マスタートグルボタンのUI状態を
 * 内部変数 showAcquiredPage2 / showFiveStarPage2 / showMasterPage2 に合わせて更新する
 */
function updateToggleButtonsPage2() {
  if (!acquiredTogglePage2) return;
  updateToggleButton(acquiredTogglePage2, showAcquiredPage2, "獲得");
  updateToggleButton(star5TogglePage2, showFiveStarPage2, "★5");
  updateToggleButton(masterTogglePage2, showMasterPage2, "マスター");
  if (starMasterModeTogglePage2)
    updateStarMasterModeToggle(
      starMasterModeTogglePage2,
      starMasterFilterModePage2,
      showFiveStarPage2,
      showMasterPage2,
    );
}

function updateCountersShell(shownList) {
  if (totalCountShellEl)
    totalCountShellEl.textContent = `全件：${oceanCleaningCreatures.length}`;
  if (displayCountShellEl)
    displayCountShellEl.textContent = `表示：${shownList.length}`;
  if (acquiredCountShellEl)
    acquiredCountShellEl.textContent = `獲得：${oceanCleaningCreatures.filter((c) => c.acquired).length}`;
  if (star5CountShellEl)
    star5CountShellEl.textContent = `★5：${oceanCleaningCreatures.filter((c) => hasCreatureStar5Checkbox(c) && c.fiveStar).length}`;
  if (masterCountShellEl)
    masterCountShellEl.textContent = `マスター：${oceanCleaningCreatures.filter((c) => hasCreatureMasterCheckbox(c) && c.master).length}`;
}

function updateToggleButtonsShell() {
  if (!acquiredToggleShell) return;
  updateToggleButton(acquiredToggleShell, showAcquiredShell, "獲得");
  updateToggleButton(star5ToggleShell, showFiveStarShell, "★5");
  updateToggleButton(masterToggleShell, showMasterShell, "マスター");
  if (starMasterModeToggleShell)
    updateStarMasterModeToggle(
      starMasterModeToggleShell,
      starMasterFilterModeShell,
      showFiveStarShell,
      showMasterShell,
    );
}

// 獲得トグルをOFFにすると、★5・マスタートグルも連動してOFFになる
acquiredToggle.addEventListener("click", () => {
  showAcquired = !showAcquired;

  if (!showAcquired) {
    showFiveStar = false;
    showMaster = false;
  }

  updateToggleButtons();
  saveState();
  filterCreatures();
});

// ★5トグルをONにすると、獲得トグルも連動してONになる
star5Toggle.addEventListener("click", () => {
  showFiveStar = !showFiveStar;

  if (showFiveStar && !showAcquired) {
    showAcquired = true;
  }

  updateToggleButtons();
  saveState();
  filterCreatures();
});

// マスタートグルをONにすると、獲得トグルも連動してONになる
masterToggle.addEventListener("click", () => {
  showMaster = !showMaster;

  if (showMaster && !showAcquired) {
    showAcquired = true;
  }

  updateToggleButtons();
  saveState();
  filterCreatures();
});

starMasterModeToggle?.addEventListener("click", () => {
  starMasterFilterMode = starMasterFilterMode === "or" ? "and" : "or";
  updateToggleButtons();
  saveState();
  filterCreatures();
});

// カード内のチェックボックス変更イベント：獲得/★5/マスターの連動を処理する
// 獲得を外すと ★5・マスターも外れる、★5・マスターをチェックすると獲得も自動でチェックされる
result.addEventListener("change", (e) => {
  const target = e.target;
  const cardName = target.dataset.name;
  if (!cardName) return;

  const creature = creatures.find((c) => c.name === cardName);
  if (!creature) return;

  const card = target.closest(".card");
  const acquiredCheckbox = card?.querySelector(".card-acquired-checkbox");
  const star5Checkbox = card?.querySelector(".card-star5-checkbox");
  const masterCheckbox = card?.querySelector(".card-master-checkbox");

  if (target.classList.contains("card-acquired-checkbox")) {
    creature.acquired = target.checked;

    if (!target.checked) {
      creature.fiveStar = false;
      if (star5Checkbox) star5Checkbox.checked = false;
      creature.master = false;
      if (masterCheckbox) masterCheckbox.checked = false;
    }
  }

  if (target.classList.contains("card-star5-checkbox")) {
    creature.fiveStar = target.checked;

    if (target.checked) {
      creature.acquired = true;
      if (acquiredCheckbox) acquiredCheckbox.checked = true;
    }
  }

  if (target.classList.contains("card-master-checkbox")) {
    creature.master = target.checked;

    if (target.checked) {
      creature.acquired = true;
      if (acquiredCheckbox) acquiredCheckbox.checked = true;
    }
  }

  saveState();
  filterCreatures();
});

resultShell?.addEventListener("change", (e) => {
  const target = e.target;
  const cardName = target.dataset.name;
  if (!cardName) return;
  const creature = creatures.find((c) => c.name === cardName);
  if (!creature) return;
  const card = target.closest(".card");
  const acquiredCheckbox = card?.querySelector(".card-acquired-checkbox");
  const star5Checkbox = card?.querySelector(".card-star5-checkbox");
  const masterCheckbox = card?.querySelector(".card-master-checkbox");
  if (target.classList.contains("card-acquired-checkbox")) {
    creature.acquired = target.checked;
    if (!target.checked) {
      creature.fiveStar = false;
      if (star5Checkbox) star5Checkbox.checked = false;
      creature.master = false;
      if (masterCheckbox) masterCheckbox.checked = false;
    }
  }
  if (target.classList.contains("card-star5-checkbox")) {
    creature.fiveStar = target.checked;
    if (target.checked) {
      creature.acquired = true;
      if (acquiredCheckbox) acquiredCheckbox.checked = true;
    }
  }
  if (target.classList.contains("card-master-checkbox")) {
    creature.master = target.checked;
    if (target.checked) {
      creature.acquired = true;
      if (acquiredCheckbox) acquiredCheckbox.checked = true;
    }
  }
  saveState();
  filterShell();
});

updateToggleButtons();
updateToggleButtonsShell();
// =======================
// 場所1・場所2の選択肢更新
// =======================

/**
 * 選択中の趣味に応じて場所1プルダウンの選択肢を再構築する。
 * 優先順序は固定（priorityOrder 配列）に従う。
 */
/**
 * シーズンフィルターに合致するクリーチャーかを判定する（プルダウン再構築用）。
 * filterCreatures() と同じロジックを適用する。
 */
function matchesSeasonForOptions(c, season) {
  if (!season) return true;
  if (season === "normal")
    return c.season === "normal" || isMultiSeasonNormal(c.season);
  if (season === "allseason")
    return (
      !isFestivalSeason(c.season) &&
      !isOtherEvent(c.season) &&
      c.season !== "normal"
    );
  if (season === "allfes") return isFestivalSeason(c.season);
  if (season === "allotherevent")
    return isOtherEvent(c.season) || c.season === "normal";
  if (isRegularSeason(season) || isFestivalSeason(season)) {
    const primary = getPrimarySeasonValue(c.season);
    return primary === season || c.season === "normal";
  }
  if (isOtherEvent(season))
    return isOtherEvent(c.season) || c.season === "normal";
  return true;
}

/**
 * 釣り種別サブフィルターの選択肢を再構築する。
 * 固定3種（魚-食材・海の魚-食材・猫-エサ）＋好物を設定している猫ごとに追加。
 */
function updateFishSubFilterOptions() {
  if (!fishSubFilter) return;
  const prevValue = fishSubFilter.value;
  fishSubFilter.innerHTML = '<option value="">すべて</option>';
  const opts = [
    { value: "cooking", label: "\u{1F41F} 魚-食材" },
    { value: "seafish", label: "🌊 海の魚-食材" },
    { value: "cat", label: "🐱 猫-エサ" },
  ];
  catStates.forEach((cat) => {
    if (
      Array.isArray(cat.favoriteFishNames) &&
      cat.favoriteFishNames.length > 0
    ) {
      const label = (cat.name || "猫").trim() || "猫";
      opts.push({ value: `fav-${label}`, label: `🐱 ${label}-好物` });
    }
  });
  opts.forEach(({ value, label }) => {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = label;
    fishSubFilter.appendChild(opt);
  });
  if (Array.from(fishSubFilter.options).some((o) => o.value === prevValue)) {
    fishSubFilter.value = prevValue;
  } else {
    fishSubFilter.value = "";
  }
}

/**
 * 趣味フィルターが「釣り」のときだけ釣り種別サブフィルターを表示する。
 * 「釣り」以外になった場合は値もリセットする。
 */
function updateFishSubFilterVisibility() {
  if (!fishSubFilter) return;
  const isFishing = hobbyFilter.value === "釣り";
  fishSubFilter.style.display = isFishing ? "" : "none";
  if (!isFishing) fishSubFilter.value = "";
}

function updatePlace1Options() {
  const hobby = hobbyFilter.value;
  const currentSeason = seasonFilter?.value || "";
  place1Filter.innerHTML = "";
  const optAll = document.createElement("option");
  optAll.value = "";
  optAll.textContent = "すべて";
  place1Filter.appendChild(optAll);

  const places = new Set();
  creatures
    .filter((c) => !hobby || c.hobby === hobby)
    .filter((c) => matchesSeasonForOptions(c, currentSeason))
    .forEach((c) => c.places1?.forEach((p) => places.add(p)));

  // 優先度順の配列
  const priorityOrder = [
    "森林",
    "温泉山",
    "花畑",
    "漁村",
    "中心街",
    "郊外",
    "ホーム",
    "水辺",
    "川",
    "湖",
    "海",
    "★特殊",
  ];

  // 存在する場所のみを優先順に並べる
  const sortedPlaces = priorityOrder.filter((p) => places.has(p));

  sortedPlaces.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p;
    opt.textContent = p;
    place1Filter.appendChild(opt);
  });
}

/**
 * 選択中の趣味・場所1・シーズンに応じて場所2プルダウンの選択肢を再構築する。
 * place1ToExcludedPlace2Map に従って矛盾する場所2を除外し、
 * イベントクエスト場所は現在シーズンに合わせて表示を制御する。
 */
function updatePlace2Options() {
  const hobby = hobbyFilter.value;
  const place1 = place1Filter.value;
  const currentSeason = seasonFilter?.value || "";

  place2Filter.innerHTML = "";
  const optAll = document.createElement("option");
  optAll.value = "";
  optAll.textContent = "すべて";
  place2Filter.appendChild(optAll);

  const places = new Set();
  creatures
    .filter((c) => !hobby || c.hobby === hobby)
    .filter((c) => !place1 || c.places1?.includes(place1))
    .filter((c) => matchesSeasonForOptions(c, currentSeason))
    .forEach((c) => c.places2?.forEach((p) => places.add(p)));

  // 場所1が選択されている場合、結びつかない場所2を除外
  if (place1) {
    const excluded = place1ToExcludedPlace2Map[place1] || [];
    places.forEach((p) => {
      if (excluded.includes(p)) {
        places.delete(p);
      }
    });
  }

  // シーズンに基づくイベントクエスト場所のフィルタリング（安全弁）
  if (currentSeason !== "") {
    Object.entries(PLACE2_SEASON_TAGS).forEach(([place, tags]) => {
      if (!places.has(place)) return;
      let shouldShow;
      if (currentSeason === "normal" || currentSeason === "otherevent") {
        // 通常のみ / その他イベント → snowseason・dreamlightfes 場所は除外
        shouldShow = false;
      } else {
        // 特定シーズン選択時：そのシーズンのタグを持つものだけ表示
        shouldShow = tags.includes(currentSeason);
      }
      if (!shouldShow) places.delete(place);
    });
  }

  // 優先度順の配列
  const priorityOrder2 = [
    "コジカ塔",
    "不思議な松林",
    "ジャンプステージ",
    "森の島",
    "遺跡",
    "火山湖",
    "温泉",
    "石海岸の崖",
    "クジラ山",
    "風車の花畑",
    "パープルビーチ",
    "灯台",
    "波止場",
    "漁村広場",
    "漁村東桟橋",
    "巨木の川",
    "静川",
    "霞川",
    "浅水川",
    "郊外の湖",
    "森の湖",
    "温泉山の湖",
    "草原の湖",
    "東海",
    "旧海",
    "クジラ海",
    "そよ風の海",
    "「海釣り」",
    "「虫コイコイ」",
    "「巣ごもり」",
    "「氷晶の魚」",
    "「氷晶の蝶」",
    "「冬季採録」",
    "「タコ・エンターテインメント」",
    "「スプリンター・ビー」",
    "「アクターバト」",
    "「(特殊)積み木魚」",
    "「(特殊)積み木虫」",
    "「(特殊)積み木鳥」",
    "「虫寄せ装置」",
    "「ブランクの頭」",
  ];

  // 存在する場所のみを優先順に並べる
  const sortedPlaces = priorityOrder2.filter((p) => places.has(p));

  sortedPlaces.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p;
    opt.textContent = p;
    place2Filter.appendChild(opt);
  });
}

// =======================
// 描画処理（2列グリッド）
// =======================

/**
 * フィルター済みクリーチャーリストをシーズングループ別にカード形式で描画する。
 * グループ順序: シーズン → フェス → その他イベント → 通常
 * 同一趣味内で☦2換算売値最高のアイテムに金縁（card-top-price）を付ける。
 * @param {Array} list - 描画対象のクリーチャー配列
 * @param {Object} hobbyLevelMap - 趣味別レベルマップ（アンロック判定に使用）
 */
function renderList(list, hobbyLevelMap, _opts) {
  const _outputEl = _opts?.outputEl || result;
  if (typeof hobbyLevelMap !== "object" || hobbyLevelMap === null)
    hobbyLevelMap = {};
  if (list.length === 0) {
    _outputEl.innerHTML = "<p>条件に合う生き物がいません。</p>";
    if (_outputEl === result) syncZukanBookLayout();
    return;
  }

  // シーズン値ごとにグループ化（シーズン → フェス → その他イベント → 通常 の順）
  const currentSeasonFilter = seasonFilter?.value || "";
  const showMultiInNormal = currentSeasonFilter === "normal";
  const festivalSeasonValues = [
    ...new Set(
      list
        .filter(
          (c) =>
            isFestivalSeason(c.season) &&
            !(showMultiInNormal && isMultiSeasonNormal(c.season)),
        )
        .map((c) => getPrimarySeasonValue(c.season)),
    ),
  ];
  const regularSeasonValues = [
    ...new Set(
      list
        .filter(
          (c) =>
            isRegularSeason(c.season) &&
            !(showMultiInNormal && isMultiSeasonNormal(c.season)),
        )
        .map((c) => getPrimarySeasonValue(c.season)),
    ),
  ];
  // 通常グループ：通常フィルター時はisMultiSeasonNormalをlv1末尾に追加
  let normalGroup;
  if (showMultiInNormal) {
    const pureNormal = list.filter((c) => c.season === "normal");
    const multiNormal = list.filter((c) => isMultiSeasonNormal(c.season));
    const lv1Items = pureNormal.filter((c) => c.level === 1);
    const otherItems = pureNormal.filter((c) => c.level !== 1);
    normalGroup = [...lv1Items, ...multiNormal, ...otherItems];
  } else {
    normalGroup = list.filter((c) => c.season === "normal");
  }
  const otherEventSeasonValues = [
    ...new Set(
      list
        .filter(
          (c) =>
            isOtherEvent(c.season) &&
            !(showMultiInNormal && isMultiSeasonNormal(c.season)),
        )
        .map((c) => getPrimarySeasonValue(c.season)),
    ),
  ];

  // 各趣味で★2換算売値が最高のカードを特定
  const RANKED_HOBBIES = ["釣り", "虫捕り", "野鳥観察"];
  const _getStar2DisplayPrice = (c) => {
    if (!Array.isArray(c.rarityData) || c.rarityData.length === 0) return 0;
    if (c.hobby === "野鳥観察") {
      const s2 = c.rarityData.find((r) => r.star === 2);
      const s1 = c.rarityData.find((r) => r.star === 1);
      return s2?.price ?? (s1 ? s1.price * 4 : 0);
    }
    const s1 = c.rarityData.find((r) => r.star === 1);
    return s1 ? Math.floor(s1.price * 1.5) : 0;
  };
  const topPriceNames = new Set();
  RANKED_HOBBIES.forEach((hobby) => {
    const hobbyItems = list.filter(
      (c) =>
        !isNameOnlyFestivalItem(c) &&
        c.rarityData?.length > 0 &&
        c.hobby === hobby &&
        c.level <= (hobbyLevelMap[hobby] ?? 10),
    );
    if (hobbyItems.length === 0) return;
    let topPrice = -1;
    let topName = null;
    hobbyItems.forEach((c) => {
      const p = _getStar2DisplayPrice(c);
      if (p > topPrice) {
        topPrice = p;
        topName = c.name;
      }
    });
    if (topName) topPriceNames.add(topName);
  });

  // 趣味別の競合数を数え、魚は魚影サイズも一致する個体だけを競合に含める
  const envCountByGroup = new Map();
  const bestEnvCompetitionCreatures = creatures.filter(
    isCurrentlyAvailableForBestEnv,
  );
  bestEnvCompetitionCreatures.forEach((c) => {
    const group = getBestEnvCompetitionGroupKey(c);
    if (!group) return;
    for (const { key: placeKey } of getBestEnvPlaceEntries(c)) {
      for (const t of c.times || []) {
        for (const w of getCreatureWeathersAtTime(c, t)) {
          const key = `${group}|${placeKey}|${t}|${w}`;
          envCountByGroup.set(key, (envCountByGroup.get(key) || 0) + 1);
        }
      }
    }
  });
  creatures.forEach((c) => {
    const group = getBestEnvCompetitionGroupKey(c);
    const places = getBestEnvPlaceEntries(c);
    const times = c.times || [];
    const weathers = c.weathers || [];
    if (!group || !places.length || !times.length || !weathers.length) {
      c._bestEnv = [];
      c._bestEnvPlaceKeys = new Set();
      c._bestEnvRivals = undefined;
      return;
    }
    let min = Infinity;
    const bestCombos = [];
    for (const { key: placeKey, place } of places) {
      for (const t of times) {
        for (const w of getCreatureWeathersAtTime(c, t)) {
          const rivals =
            (envCountByGroup.get(`${group}|${placeKey}|${t}|${w}`) || 1) - 1;
          if (rivals < min) {
            min = rivals;
            bestCombos.length = 0;
            bestCombos.push({ placeKey, place, t, w });
          } else if (rivals === min) bestCombos.push({ placeKey, place, t, w });
        }
      }
    }
    if (bestCombos.length === 0) {
      c._bestEnv = [];
      c._bestEnvPlaceKeys = new Set();
      c._bestEnvRivals = undefined;
      return;
    }
    const bestEnvPlaceKeys = new Set(bestCombos.map((b) => b.placeKey));
    const bestEnvUniq = [];
    for (const { t, w } of bestCombos) {
      if (!bestEnvUniq.some((b) => b.t === t && b.w === w))
        bestEnvUniq.push({ t, w });
    }
    c._bestEnv = bestEnvUniq;
    c._bestEnvPlaceKeys = bestEnvPlaceKeys;
    c._bestEnvRivals = min;
  });

  // カード生成用ヘルパー関数：1件のクリーチャーカードHTMLを返す
  const generateCard = (c) => {
    // 金縁表示対象かどうか
    const isTopPrice = topPriceNames.has(c.name);
    const hobbyStyle = getCreatureCardLevelStyle(c.hobby, c.level);
    const cardClass = `card card-hobby`;
    const primarySeason = getPrimarySeasonValue(c.season ?? "normal");
    const seasonLabel = formatBookSeasonLabel(
      primarySeason,
      primarySeason === "otherevent" && c.eventname
        ? c.eventname
        : SEASON_LABELS[primarySeason] || primarySeason,
    );
    // 場所1の背景画像を取得（場所への視覚的ヒント）
    const placeBackgroundName = getPlace1BackgroundName(c.places1);
    const placeBackgroundMarkup = placeBackgroundName
      ? `<img class="card-place-bg" src="img/other/${placeBackgroundName}.png" alt="" aria-hidden="true" onerror="this.remove()">`
      : "";

    const place1Parts = (c.places1 || []).map((place) =>
      !c.places2?.length && c._bestEnvPlaceKeys?.has(`場所1:${place}`)
        ? `<span class="place1-best-env">${place}</span>`
        : place,
    );
    const place1Value = place1Parts.length ? place1Parts.join(" / ") : "—";
    const place2Parts = (c.places2 || []).map((p) =>
      c._bestEnvPlaceKeys?.has(`場所2:${p}`)
        ? `<span class="place2-best-env">${p}</span>`
        : p,
    );
    const place2Value = place2Parts.length ? place2Parts.join(" / ") : "—";

    const ALL_WEATHERS_CARD = ["晴れ", "雨(雪)", "虹"];
    const weatherSet = new Set(c.weathers || []);
    const star5WeatherSet = new Set(c.star5Weathers || []);
    const star5TimeSet = new Set(c.star5Times || []);
    const bestEnvTimeSet = new Set((c._bestEnv || []).map((e) => e.t));
    const bestEnvWeatherSet = new Set((c._bestEnv || []).map((e) => e.w));
    const bestEnvNoteMarkup = c._bestEnv?.length
      ? `<span class="card-best-env-note">※緑枠は単体狙いのおすすめの環境を表しています。</span>`
      : "";
    const star5NoteMarkup =
      c.hobby === "野鳥観察" &&
      (star5WeatherSet.size > 0 || star5TimeSet.size > 0)
        ? `<span class="card-star5-note">※金枠は★5の天気・時間を表しています。</span>`
        : "";
    const weatherIconsMarkup = ALL_WEATHERS_CARD.map((w) => `<span class="card-weather-chip${weatherSet.has(w) ? "" : " card-weather-chip--off"}${star5WeatherSet.has(w) ? " card-weather-chip--star5" : ""}${bestEnvWeatherSet.has(w) ? " card-weather-chip--best-env" : ""}" data-label="${w}"><img class="card-weather-chip-img" src="img/other/${w}.png" alt="${w}" onerror="this.closest('.card-weather-chip').style.display='none'"></span>`).join("");
    const weatherRowMarkup = (
      className = "card-weather-row",
      includeNotes = true,
    ) =>
      isNameOnlyFestivalItem(c)
        ? ""
        : `<div class="${className}"><span class="card-row-label">天気：</span>${weatherIconsMarkup}${includeNotes ? bestEnvNoteMarkup : ""}</div>`;

    const TIME_SLOTS = [
      { key: "00-06", emoji: "\u{1F319}", dataLabel: "深夜 00:00～06:00" },
      { key: "06-12", emoji: "\u{1F305}", dataLabel: "朝 06:00～12:00" },
      { key: "12-18", emoji: "\u2600\uFE0F", dataLabel: "昼 12:00～18:00" },
      { key: "18-00", emoji: "🌇", dataLabel: "夜 18:00～00:00" },
    ];
    const timeSet = new Set(c.times || []);
    const timeIconsMarkup = TIME_SLOTS.map(({ key, emoji, dataLabel }) => {
      const [tStart, tEnd] = key
        .split("-")
        .map((hour) => hour.padStart(2, "0"));
      return `<span class="card-time-badge${timeSet.has(key) ? " card-time-badge--on" : " card-time-badge--off"}${star5TimeSet.size > 0 && star5TimeSet.has(key) ? " card-time-badge--star5" : ""}${bestEnvTimeSet.has(key) ? " card-time-badge--best-env" : ""}" data-label="${dataLabel}"><span class="card-time-start">${tStart}</span><span class="card-time-icon">${emoji}</span><span class="card-time-end">${tEnd}</span></span>`;
    }).join("");
    const timeRowMarkup = (className = "card-time-row") =>
      isNameOnlyFestivalItem(c)
        ? ""
        : `<div class="${className}"><span class="card-row-label">時間：</span>${timeIconsMarkup}</div>`;

    const star1Data = c.rarityData.find((r) => r.star === 1);
    const star2Data = c.rarityData.find((r) => r.star === 2);
    const baseStar1 = star1Data?.price ?? 0;
    const baseStar2 = star2Data?.price ?? (star1Data ? star1Data.price * 4 : 0);
    const baseStar1Tc = star1Data?.tc ?? 0;
    const baseStar2Tc =
      star2Data?.tc ?? (star1Data ? (star1Data.tc ?? 0) * 4 : 0);
    const star5PriceData = c.rarityData.find((r) => r.star === 5);
    const star5Price =
      c.noStar || c.rarityData.length === 0
        ? null
        : star5PriceData?.price > 0
          ? star5PriceData.price
          : c.hobby === "野鳥観察"
            ? baseStar2 * 8
            : Math.floor(baseStar1 * 8);
    const bookSellPrice =
      c.hobby === "海洋清掃" && c.noStar ? baseStar1 : star5Price;
    const bookSellPriceRarity =
      c.hobby === "海洋清掃" && c.noStar ? "" : "(★5)";

    const star5TcData = c.rarityData.find((r) => r.star === 5);
    const showTc =
      c.season !== "normal" &&
      !isOtherEvent(c.season) &&
      !isMultiSeasonNormal(c.season);
    const star5TcValue =
      !showTc ||
      c.noStar ||
      c.hobby === "海洋清掃" ||
      c.rarityData.length === 0 ||
      isNameOnlyFestivalItem(c)
        ? 0
        : star5TcData?.tc > 0
          ? star5TcData.tc
          : c.hobby === "野鳥観察"
            ? baseStar2Tc * 8
            : Math.floor(baseStar1Tc * 8);
    const star5Tc = star5TcValue > 0 ? star5TcValue : null;

    // レアリティブロック（★1〜★5）の売値・TC計算
    // 野鳥観察は★2基準（★1は4分の1）、それ以外は★1基準（各倍率を乗算）
    const rarityStars = c.noStar ? [1] : [1, 2, 3, 4, 5];
    const rarityBlocks =
      isNameOnlyFestivalItem(c) || c.rarityData.length === 0
        ? isNameOnlyFestivalItem(c)
          ? ""
          : '<div class="note">売値データなし</div>'
        : rarityStars
          .map((star) => {
            const rarity = c.rarityData.find((r) => r.star === star);
            const original = rarity?.price ?? 0;
            const originalTc = rarity?.tc ?? 0;
            let calculatedPrice = 0;
            let calculatedTc = 0;

            if (c.hobby === "野鳥観察") {
              const base = baseStar2;
              const tcBase = baseStar2Tc;
              switch (star) {
                case 1:
                  calculatedPrice = Math.floor(base / 4);
                  calculatedTc = Math.floor(tcBase / 4);
                  break;
                case 2:
                  calculatedPrice = base;
                  calculatedTc = tcBase;
                  break;
                case 3:
                  calculatedPrice = base * 2;
                  calculatedTc = tcBase * 2;
                  break;
                case 4:
                  calculatedPrice = base * 4;
                  calculatedTc = tcBase * 4;
                  break;
                case 5:
                  calculatedPrice = base * 8;
                  calculatedTc = tcBase * 8;
                  break;
              }
            } else if (c.hobby === "海洋清掃") {
              const multiplier = { 2: 2, 3: 3, 4: 4, 5: 8 };
              if (star === 1) {
                calculatedPrice = baseStar1;
                calculatedTc = baseStar1Tc;
              } else {
                calculatedPrice = Math.floor(baseStar1 * (multiplier[star] || 0));
                calculatedTc = Math.floor(baseStar1Tc * (multiplier[star] || 0));
              }
            } else {
              const multiplier = { 2: 1.5, 3: 2, 4: 4, 5: 8 };
              if (star === 1) {
                calculatedPrice = baseStar1;
                calculatedTc = baseStar1Tc;
              } else {
                calculatedPrice = Math.floor(baseStar1 * (multiplier[star] || 0));
                calculatedTc = Math.floor(baseStar1Tc * (multiplier[star] || 0));
              }
            }

            const price = original > 0 ? original : calculatedPrice;
            const tc = originalTc > 0 ? originalTc : calculatedTc;
            const showTcForRarity =
              c.season !== "normal" &&
              !isOtherEvent(c.season) &&
              !isMultiSeasonNormal(c.season);
            return `
      <div class="rarity-block">
        <span class="badge">★${star} 売値：${price}G${showTcForRarity ? ` / TC：${tc}C` : ""}</span>
      </div>
    `;
          })
          .join("");

    const noteLines = getNoteLines(c.note);
    const noteDisplayLines = noteLines.length
      ? noteLines
      : isNameOnlyFestivalItem(c)
        ? []
        : ["特になし"];
    const hasBookCreatureDetails =
      ["釣り", "虫捕り", "野鳥観察", "海洋清掃"].includes(c.hobby) &&
      !isNameOnlyFestivalItem(c);
    const frontTimeRowMarkup = timeRowMarkup();
    const frontWeatherRowMarkup = hasBookCreatureDetails
      ? weatherRowMarkup("card-weather-row", false)
      : weatherRowMarkup();
    const environmentNotesMarkup =
      hasBookCreatureDetails && (bestEnvNoteMarkup || star5NoteMarkup)
        ? `<div class="card-environment-notes">${bestEnvNoteMarkup}${star5NoteMarkup}</div>`
        : "";
    const bookTimeRowMarkup = hasBookCreatureDetails
      ? timeRowMarkup("card-time-row card-environment-row")
      : "";
    const bookWeatherRowMarkup = hasBookCreatureDetails
      ? weatherRowMarkup("card-weather-row card-environment-row", false)
      : "";
    const bookEnvironmentNotesMarkup = hasBookCreatureDetails
      ? `${bestEnvNoteMarkup}${star5NoteMarkup}`
      : "";
    const bookCreatureDetailsMarkup = hasBookCreatureDetails
      ? `<div class="card-book-creature-details">
          <div class="card-location-group">
            <span class="card-location-heading">環境</span>
            ${bookTimeRowMarkup}
            ${bookWeatherRowMarkup}
            ${bookEnvironmentNotesMarkup}
          </div>
          <div class="card-location-group">
            <span class="card-location-heading">備考</span>
            <span class="card-location-value">${noteDisplayLines.join("<br>")}</span>
          </div>
        </div>`
      : "";
    const fishShadowLabel =
      c.hobby === "釣り" && c.fishShadow ? `魚影：${c.fishShadow}` : "";
    // --- にゃんこカード用：好物・偏食・チェックボタン追加 ---
    let catInfoBlock = "";
    if (c.isCatCard) {
      catInfoBlock = `
        <div class="cat-card-info">
          <div class="cat-favorite">好物 <span class="cat-heart">❤️</span> ${c.favorite || ""}</div>
          <div class="cat-picky">偏食 <span class="cat-picky-emoji">🌀</span> ${c.picky || ""}</div>
          <div class="cat-check-row">
            <label><input type="checkbox" class="cat-check-btn" data-name="${c.name}"> チェック</label>
          </div>
        </div>
      `;
    }
    return `
      <div class="card card-flip${c.acquired ? "" : " card-not-acquired"}${hasBookCreatureDetails ? " card-book-moved-environment" : ""}" data-name="${c.name}" role="button" tabindex="0" aria-label="${c.name}の詳細カードを裏返す">
        <div class="card-inner">
          <div class="card-front ${cardClass} card-creature-front" style="${hobbyStyle}">
            ${placeBackgroundMarkup}
            <div class="card-header">
              <span class="card-name" style="--card-name-length:${Array.from(c.name).length}">${c.name}</span>
              <span class="card-book-season">${seasonLabel}</span>
            </div>
            <div class="card-creature-main">
              <div class="card-image-frame">
                ${c.img ? `<img class="card-img" src="${c.img}" alt="${c.name}" loading="eager">` : ""}
              </div>
              <div class="card-location-column">
                <div class="card-location-group">
                  <span class="card-location-heading">生息場所</span>
                  <span class="card-location-value">地域区分：${place1Value}</span>
                  <span class="card-location-value">地域詳細：${place2Value}</span>
                </div>
              </div>
            </div>
            <div class="card-book-meta">
              <span>Lv.${c.level ?? "?"}</span>
              ${fishShadowLabel ? `<span>${fishShadowLabel}</span>` : ""}
              ${bookSellPrice === null ? "" : `<span>売値：${bookSellPrice}G${bookSellPriceRarity}</span>`}
              ${star5Tc === null ? "" : `<span class="card-book-meta-tc">TC：${star5Tc}C(★5)</span>`}
            </div>
            ${isNameOnlyFestivalItem(c) ? '<div class="note">詳細データ未登録</div>' : ""}
            ${frontTimeRowMarkup}
            ${frontWeatherRowMarkup}
            ${environmentNotesMarkup}
            ${catInfoBlock}
            ${
              c.hobby === "釣り"
                ? (() => {
                    const icons = [];
                    if (cookingFishNameSet.has(c.name))
                      icons.push(
                        `<span class="fish-use-icon fish-use-icon--cooking" title="料理「魚」食材">\u{1F41F} 魚-食材</span>`,
                      );
                    if (cookingSeaFishNameSet.has(c.name))
                      icons.push(
                        `<span class="fish-use-icon fish-use-icon--sea" title="料理「海の魚」食材">🌊 海の魚-食材</span>`,
                      );
                    if (normalFishNameSet.has(c.name))
                      icons.push(
                        `<span class="fish-use-icon fish-use-icon--cat" title="にゃんこ">🐱 猫-エサ</span>`,
                      );
                    catStates.forEach((cat) => {
                      if (
                        Array.isArray(cat.favoriteFishNames) &&
                        cat.favoriteFishNames.includes(c.name)
                      ) {
                        const label = (cat.name || "猫").trim() || "猫";
                        icons.push(
                          `<span class="fish-use-icon fish-use-icon--fav" title="${label}の好物">🐱 ${label}-好物</span>`,
                        );
                      }
                    });
                    return icons.length
                      ? `<div class="fish-use-icons">${icons.join("")}</div>`
                      : "";
                  })()
                : ""
            }
            <div class="card-control-row">
              <label><input type="checkbox" class="card-acquired-checkbox" data-name="${c.name}" ${c.acquired ? "checked" : ""} /> 獲得</label>
              ${hasCreatureStar5Checkbox(c) ? `<label><input type="checkbox" class="card-star5-checkbox" data-name="${c.name}" ${c.fiveStar ? "checked" : ""} /> ★5</label>` : ""}
              ${hasCreatureMasterCheckbox(c) ? `<label><input type="checkbox" class="card-master-checkbox" data-name="${c.name}" ${c.master ? "checked" : ""} /> マスター</label>` : ""}
            </div>
          </div>
          <div class="card-back ${cardClass}" style="${hobbyStyle}">
            ${placeBackgroundMarkup}
            <div class="rarity-list">
              ${rarityBlocks}
            </div>
            ${bookCreatureDetailsMarkup}
            ${isNameOnlyFestivalItem(c) ? '<div class="note">詳細データ未登録</div>' : ""}
            ${noteDisplayLines.length ? `<div class="note${hasBookCreatureDetails ? " card-standard-creature-note" : ""}">備考：${noteDisplayLines.join("<br>")}</div>` : ""}
          </div>
        </div>
      </div>
    `;
  };

  // グループごとにセクションを作成
  const sortByHobby = (arr) =>
    [...arr].sort(
      (a, b) =>
        (RANKED_HOBBIES.indexOf(a.hobby) ?? 99) -
        (RANKED_HOBBIES.indexOf(b.hobby) ?? 99),
    );

  let html = "";

  regularSeasonValues.forEach((season) => {
    const group = sortByHobby(
      list.filter((c) => getPrimarySeasonValue(c.season) === season),
    );
    const label = formatBookSeasonLabel(
      season,
      SEASON_LABELS[season] || season,
    );
    html += `<div class="creature-group"><h2>${label}</h2><div class="creature-group-content">${group.map(generateCard).join("")}</div></div>`;
  });

  festivalSeasonValues.forEach((season) => {
    const group = list.filter(
      (c) => getPrimarySeasonValue(c.season) === season,
    );
    const label = formatBookSeasonLabel(
      season,
      SEASON_LABELS[season] || season,
    );
    html += `<div class="creature-group"><h2>${label}</h2><div class="creature-group-content">${group.map(generateCard).join("")}</div></div>`;
  });

  otherEventSeasonValues.forEach((season) => {
    const group = list.filter(
      (c) => getPrimarySeasonValue(c.season) === season,
    );
    const label = SEASON_LABELS[season] || season;
    const evName = eventnameFilter.value;
    let inner = "";
    if (evName) {
      // 特定イベント選択時
      inner = `<p class="season-event-sub">${evName}</p><div class="creature-group-content">${group.map(generateCard).join("")}</div>`;
    } else {
      // すべて：イベント名ごとにサブタイトルで分割
      const eventNames = [
        ...new Set(group.map((c) => c.eventname).filter(Boolean)),
      ];
      const noEventItems = group.filter((c) => !c.eventname);
      eventNames.forEach((en) => {
        const sub = sortByHobby(group.filter((c) => c.eventname === en));
        inner += `<p class="season-event-sub">${en}</p><div class="creature-group-content">${sub.map(generateCard).join("")}</div>`;
      });
      if (noEventItems.length > 0) {
        inner += `<div class="creature-group-content">${sortByHobby(noEventItems).map(generateCard).join("")}</div>`;
      }
    }
    if (inner)
      html += `<div class="creature-group"><h2>${label}</h2>${inner}</div>`;
  });

  if (normalGroup.length > 0) {
    html += `<div class="creature-group"><h2>通常</h2><div class="creature-group-content">${sortByHobby(normalGroup).map(generateCard).join("")}</div></div>`;
  }

  _outputEl.innerHTML = html;
  if (_outputEl === result) syncZukanBookLayout();
  if (_opts?.updateCounters) _opts.updateCounters(list);
  else updateCounters(list);
}

// =======================
// ページ2（園芸・料理・販売食材）
// =======================

/**
 * ページ2アイテムのソート用売値を返す。
 * 販売食材は price.sell、それ以外は rarityData[★1].price を使用する。
 */
function getSellPrice(item) {
  if (isPage2StoreIngredient(item)) {
    return item.price?.sell ?? Number.MAX_SAFE_INTEGER;
  }
  if (!Array.isArray(item.rarityData) || item.rarityData.length === 0) return 0;
  const star1 = item.rarityData.find((r) => r.star === 1);
  return star1?.price ?? item.rarityData[0].price ?? 0;
}

/**
 * ソートキーに応じてソート用の数値を返す。
 * データがない場合は Number.MAX_SAFE_INTEGER（末尾に並ぼう）を返す。
 * @param {object} item - ページ2アイテム
 * @param {string} sortKey - 'level' | 'seedprice' | 'time' | 'sell'
 */
function getPage2SortValue(item, sortKey) {
  if (sortKey === "level") return item.level ?? Number.MAX_SAFE_INTEGER;
  if (sortKey === "seedprice") {
    return item.seedprice ?? Number.MAX_SAFE_INTEGER;
  }
  if (sortKey === "time") return item.time ?? Number.MAX_SAFE_INTEGER;
  if (sortKey === "sell") return getSellPrice(item);
  return item.level ?? Number.MAX_SAFE_INTEGER;
}

// 食材名 → 画像フォルダの対応表（404を出さずに直接解決するため事前構築）
const INGREDIENT_IMAGE_MAP = (() => {
  const map = new Map();
  const add = (folder, arr) => {
    (arr || []).forEach((c) => {
      if (c.name) map.set(c.name, folder);
    });
  };
  add("img/fish", fishingCreatures);
  add("img/insect", insectCreatures);
  add("img/bird", birdCreatures);
  add("img/store-ingredient", storeIngredientCreatures);
  // シーズン・フェス生物も食材マップに追加（whaleseasonCreatures 等の未登録を補完）
  (allSeasonalCreatures || []).forEach((c) => {
    if (!c.name) return;
    if (c.hobby === "釣り") map.set(c.name, "img/fish");
    else if (c.hobby === "虫捕り") map.set(c.name, "img/insect");
    else if (c.hobby === "野鳥観察") map.set(c.name, "img/bird");
  });
  // page2Creatures は hobby 配列で判定
  ([...page2Creatures, ...otherEventPage2Creatures] || []).forEach((c) => {
    if (!c.name) return;
    const hobbies = Array.isArray(c.hobby) ? c.hobby : [c.hobby];
    if (hobbies.includes("園芸")) map.set(c.name, "img/gardening");
    else if (hobbies.includes("料理")) map.set(c.name, "img/cooking");
  });
  // データ配列に存在しない汎用食材プレースホルダー
  const overrides = {
    野菜: "img/gardening",
    小麦: "img/gardening",
    魚: "img/fish",
    果物: "img/store-ingredient",
    肉: "img/store-ingredient",
    キノコ: "img/store-ingredient",
    ジャム: "img/cooking",
    海の魚: "img/fish",
  };
  Object.entries(overrides).forEach(([name, folder]) => map.set(name, folder));
  return map;
})();

/**
 * 食材名から画像パス候補配列を返す。
 * INGREDIENT_IMAGE_MAP でフォルダが判明する場合は1候補のみ返し 404 を回避する。
 * 不明な食材は全フォルダをフォールバック候補として返す。
 * @param {string} ingredientName - 食材名
 * @returns {string[]} 画像パス候補の配列
 */
function buildIngredientImageCandidates(ingredientName) {
  const folder = INGREDIENT_IMAGE_MAP.get(ingredientName);
  const encodedName = encodeURIComponent(ingredientName);
  if (folder) {
    // 対応フォルダが確定している場合は1候補のみ（404なし）
    return [`${folder}/${encodedName}.png`];
  }
  // 不明な食材は全フォルダをフォールバック候補として返す
  const INGREDIENT_IMAGE_FOLDERS = [
    "img/store-ingredient",
    "img/fish",
    "img/gardening",
    "img/insect",
    "img/bird",
    "img/cooking",
  ];
  return INGREDIENT_IMAGE_FOLDERS.map((f) => `${f}/${encodedName}.png`);
}

/**
 * 食材名の配列を受け取り、画像付き食材チップのHTML文字列を返す。
 * 各チップは画像読み込み失敗時に switchIngredientImageSource() でフォールバックする。
 */
function renderFoodItemsWithImages(foodItems = []) {
  if (!Array.isArray(foodItems) || foodItems.length === 0) return "";

  const chips = foodItems
    .map((foodName) => {
      const candidates = buildIngredientImageCandidates(foodName);
      const fallbackData = encodeURIComponent(JSON.stringify(candidates));
      return `
        <span class="food-chip">
          <img class="food-chip-img" src="${candidates[0]}" alt="${foodName}" data-fallbacks="${fallbackData}" data-fallback-index="0" loading="eager" onerror="switchIngredientImageSource(this)">
          <span class="food-chip-text" style="--food-chip-text-length:${Array.from(foodName).length}">${foodName}</span>
        </span>
      `;
    })
    .join("");

  return `
    <div class="food-items-wrap">
     <span class="food-items-label">食材</span>
      <div class="food-items">${chips}</div>
    </div>
  `;
}

/**
 * 食材画像の onerror コールバック。
 * data-fallbacks 属性の候補リストを順番に試し、全て失敗したら画像を非表示にする。
 * @param {HTMLImageElement} img - 読み込み失敗した img 要素
 */
window.switchIngredientImageSource = function switchIngredientImageSource(img) {
  const fallbackRaw = img.getAttribute("data-fallbacks");
  if (!fallbackRaw) {
    img.style.display = "none";
    return;
  }

  let fallbackList;
  try {
    fallbackList = JSON.parse(decodeURIComponent(fallbackRaw));
  } catch {
    img.style.display = "none";
    return;
  }

  const currentIndex = Number(img.getAttribute("data-fallback-index") || "0");
  const nextIndex = currentIndex + 1;
  if (!Array.isArray(fallbackList) || nextIndex >= fallbackList.length) {
    img.style.display = "none";
    return;
  }

  img.setAttribute("data-fallback-index", String(nextIndex));
  img.src = fallbackList[nextIndex];
};

/**
 * アイテムの hobby フィールドを配列として返す。
 * 配列の場合はそのまま、「園芸-食材」のようなハイフン文字列は分割し、
 * 単純な文字列は1要素配列として返す。
 */
function getPage2HobbyParts(item) {
  if (Array.isArray(item.hobby)) return item.hobby;
  if (typeof item.hobby !== "string") return [];
  if (item.hobby.includes("-")) return item.hobby.split("-");
  return [item.hobby];
}

/**
 * note フィールドを行の配列に正規化して返す。
 * 配列・文字列・null のいずれの形式も許容する。
 * @param {string|string[]|null} note
 * @returns {string[]} 空文字列なしの行配列
 */
function getNoteLines(note) {
  if (Array.isArray(note)) {
    return note
      .map((line) =>
        typeof line === "string" ? line.trim() : String(line ?? "").trim(),
      )
      .filter(Boolean);
  }
  if (typeof note === "string" && note.trim()) return [note.trim()];
  return [];
}

/** アイテムが指定の hobby 値を含むかどうかを判定する */
function hasPage2Hobby(item, hobbyValue) {
  if (!hobbyValue) return true;
  if (hobbyValue === "販売食材") return isPage2StoreIngredient(item);
  return getPage2HobbyParts(item).includes(hobbyValue);
}

/** アイテムが園芸系（ルートが「園芸」）かどうかを判定する */
function isPage2Gardening(item) {
  return getPage2HobbyParts(item)[0] === "園芸";
}

/** アイテムが園芸食材（園芸系かつ「食材」サブタイプ）かどうかを判定する */
function isPage2GardeningFood(item) {
  const hobbyParts = getPage2HobbyParts(item);
  return hobbyParts[0] === "園芸" && hobbyParts.includes("食材");
}

/** アイテムが園芸花（園芸系かつ「花」サブタイプ）かどうかを判定する */
function isPage2GardeningFlower(item) {
  const hobbyParts = getPage2HobbyParts(item);
  return hobbyParts[0] === "園芸" && hobbyParts.includes("花");
}

/** アイテムが販売・採取食材（ルートが「販売」または「採取」かつ「食材」）かどうかを判定する */
function isPage2StoreIngredient(item) {
  const hobbyParts = getPage2HobbyParts(item);
  return (
    hobbyParts.length === 2 &&
    hobbyParts[1] === "食材" &&
    (hobbyParts[0] === "採取" || hobbyParts[0] === "販売")
  );
}

function isPage2CookingFailure(item) {
  return item.name === "不気味な食べ物" || item.name === "不気味な飲み物";
}

function hasPage2Star5Checkbox(item) {
  return (
    !isPage2StoreIngredient(item) &&
    !item.noStar &&
    !isPage2CookingFailure(item) &&
    !isNameOnlyFestivalItem(item)
  );
}

function hasPage2MasterCheckbox(item) {
  return (
    !isPage2StoreIngredient(item) &&
    !item.noStar &&
    !isPage2CookingFailure(item) &&
    item.season === "normal"
  );
}

/** アイテムが料理系（ルートが「料理」）かどうかを判定する */
function isPage2Cooking(item) {
  return getPage2HobbyParts(item)[0] === "料理";
}

const COOKING_WAGON_IMAGE_BY_TYPE = {
  stove: "img/other/コンロ.png",
  "penguin-stove": "img/other/ペンギンコンロ.png",
  "whale-stove": "img/other/潮汐コンロ.png",
  "popcorn-wagon": "img/other/ポップコーン移動ワゴン.png",
  "block-wagon": "img/other/積み木移動ワゴン.png",
  "clay-stove": "img/other/粘土の簡易かまど.png",
};

/**
 * 料理アイテムの調理器具画像パスを返す。
 * wagonフィールドが 'none' の場合は空文字列、未設定の場合はコンロ画像を返す。
 */
function getPage2CookingWagonImage(item) {
  if (!isPage2Cooking(item)) return "";

  const wagonType = item.wagon || "stove";
  if (wagonType === "none") return "";

  return (
    COOKING_WAGON_IMAGE_BY_TYPE[wagonType] || COOKING_WAGON_IMAGE_BY_TYPE.stove
  );
}

/**
 * アイテムの趣味に対応する有効なユーザーレベルを返す。
 */
function getEffectiveLevelPage2(item, gardenLevel, cookingLevel) {
  if (isPage2Gardening(item)) return gardenLevel;
  if (isPage2Cooking(item)) return cookingLevel;
  return Math.max(gardenLevel, cookingLevel);
}

/**
 * ページ2アイテムのカードCSSクラスを返す。
 * 園芸系・販売食材系・料理系で背景色が分かれ、アンロック/ロックでも分かれる。
 */
function getPage2CardClass(item, gardenLevel, cookingLevel) {
  const unlocked =
    getEffectiveLevelPage2(item, gardenLevel, cookingLevel) >=
    (item.level ?? 1);
  if (isPage2Gardening(item)) {
    return unlocked
      ? "card-garden-flower-unlocked"
      : "card-garden-flower-locked";
  }
  if (isPage2StoreIngredient(item)) {
    return unlocked ? "card-ingredient-unlocked" : "card-ingredient-locked";
  }
  return unlocked ? "card-cooking-unlocked" : "card-cooking-locked";
}

/**
 * 星1基準価格から各レアリティの売値を計算する（釣りと同じ倍率ルール）。
 * 園芸花・園芸食材はそれぞれ専用の倍率を使用する。
 * @param {object} item - ページ2アイテム @param {number} star - 1〜5
 */
function getRarityPriceLikeFishing(item, star) {
  const star1 = item.rarityData?.find((r) => r.star === 1)?.price ?? 0;
  const original = item.rarityData?.find((r) => r.star === star)?.price ?? 0;
  if (original > 0) return original;

  if (star === 1) return star1;

  if (isPage2GardeningFlower(item)) {
    const multiplier = { 2: 1.5, 3: 2, 4: 2.5, 5: 4 };
    const calculated = star1 * (multiplier[star] || 0);
    return Math.ceil(calculated / 5) * 5;
  }

  if (isPage2GardeningFood(item)) {
    const multiplier = { 2: 1.34, 3: 1.67, 4: 2, 5: 3 };
    return Math.floor(star1 * (multiplier[star] || 0));
  }

  const multiplier = { 2: 1.5, 3: 2, 4: 4, 5: 8 };
  return Math.floor(star1 * (multiplier[star] || 0));
}

/**
 * 星1基準TCから各レアリティのTC値を計算する（getRarityPriceLikeFishing と同じルール）。
 */
function getRarityTcLikeFishing(item, star) {
  const star1 = item.rarityData?.find((r) => r.star === 1)?.tc ?? 0;
  const original = item.rarityData?.find((r) => r.star === star)?.tc ?? 0;
  if (original > 0) return original;

  if (star === 1) return star1;

  if (isPage2GardeningFlower(item)) {
    const multiplier = { 2: 1.5, 3: 2, 4: 2.5, 5: 4 };
    const calculated = star1 * (multiplier[star] || 0);
    return Math.ceil(calculated / 5) * 5;
  }

  if (isPage2GardeningFood(item)) {
    const multiplier = { 2: 1.34, 3: 1.67, 4: 2, 5: 3 };
    return Math.floor(star1 * (multiplier[star] || 0));
  }

  const multiplier = { 2: 1.5, 3: 2, 4: 4, 5: 8 };
  return Math.floor(star1 * (multiplier[star] || 0));
}

/**
 * ページ2のアイテムリストをシーズングループ × 趣味カテゴリ別に分割して描画する。
 * @param {HTMLElement} targetEl - 描画先要素
 * @param {Array} list - 描画対象アイテム配列
 * @param {number} userLevel - 趣味レベル
 */
function renderPage2List(targetEl, list, gardenLevel, cookingLevel) {
  if (!targetEl) return;

  if (list.length === 0) {
    targetEl.innerHTML = `<p>条件に一致するデータがありません。</p>`;
    return;
  }

  // 趣味カテゴリ × シーズングループごとに最高売値アイテムを特定
  const _getPage2Category = (item) => {
    if (isPage2Gardening(item)) return "gardening";
    if (isPage2StoreIngredient(item)) return "store";
    return "cooking";
  };
  const _getPage2SellForRank = (item) => {
    if (isPage2StoreIngredient(item)) return item.price?.sell ?? 0;
    if (!Array.isArray(item.rarityData) || item.rarityData.length === 0)
      return 0;
    const s1 = item.rarityData.find((r) => r.star === 1);
    return s1?.price ?? 0;
  };
  const topPriceNamesP2 = new Set();
  const _p2Groups = new Map();
  list.forEach((item) => {
    const cat = _getPage2Category(item);
    // normalを含む複合seasonアイテムは通常グループに統合して金縁を1つにする
    const season = isMultiSeasonNormal(item.season)
      ? "normal"
      : getPrimarySeasonValue(item.season);
    const key = `${cat}::${season}`;
    if (!_p2Groups.has(key)) _p2Groups.set(key, []);
    _p2Groups.get(key).push(item);
  });
  _p2Groups.forEach((items) => {
    const eligible = items.filter(
      (item) =>
        !isNameOnlyFestivalItem(item) &&
        getEffectiveLevelPage2(item, gardenLevel, cookingLevel) >=
          (item.level ?? 1),
    );
    if (eligible.length === 0) return;
    let topPrice = -1;
    let topName = null;
    eligible.forEach((item) => {
      const p = _getPage2SellForRank(item);
      if (p > topPrice) {
        topPrice = p;
        topName = item.name;
      }
    });
    if (topName) topPriceNamesP2.add(topName);
  });

  const generateItemCard = (item) => {
    const isTopPrice = topPriceNamesP2.has(item.name);
    const cardClass = `card card-hobby`;
    const hobbyStyle = getPage2HobbyCardStyle(item, gardenLevel, cookingLevel);
    const metaLines = [];
    const isStoreIngredient = isPage2StoreIngredient(item);
    const cookingWagonImage = getPage2CookingWagonImage(item);
    const cookingWagonMarkup = cookingWagonImage
      ? `<img class="card-place-bg" src="${cookingWagonImage}" alt="" aria-hidden="true" onerror="this.remove()">`
      : "";
    const primarySeason = getPrimarySeasonValue(item.season ?? "normal");
    const seasonLabel =
      primarySeason === "otherevent" && item.eventname
        ? `～${item.eventname}～`
        : formatBookSeasonLabel(
            primarySeason,
            SEASON_LABELS[primarySeason] || primarySeason,
          );
    const bookDetailMetaLines = [];

    if (item.seedprice != null) {
      const line = `種の値段：${item.seedprice}G`;
      metaLines.push(line);
      bookDetailMetaLines.push(line);
    }
    if (item.time != null) {
      const line = `採取時間：${formatHourToJpTime(item.time)}`;
      metaLines.push(line);
      bookDetailMetaLines.push(line);
    }
    if (item.staminaRecovery != null) {
      const staminaStr = String(item.staminaRecovery).replace(
        /^(\d+)\*(\d+)$/,
        "$1×$2",
      );
      const line = `スタミナ回復量：${staminaStr}`;
      metaLines.push(line);
      bookDetailMetaLines.push(line);
    }
    if (item.buff != null) {
      const buff =
        typeof item.buff === "string" && item.buff.trim() === ""
          ? "なし"
          : item.buff;
      const line = `効果(バフ)：${buff}`;
      metaLines.push(line);
      bookDetailMetaLines.push(line);
    }
    const foodItemsMarkup = renderFoodItemsWithImages(item.food);
    const noteLines = getNoteLines(item.note);
    const noteDisplayLines = noteLines.length
      ? noteLines
      : isNameOnlyFestivalItem(item)
        ? []
        : ["特になし"];
    const hasRarityData =
      Array.isArray(item.rarityData) && item.rarityData.length > 0;
    const salePrice = isStoreIngredient
      ? item.price?.sell
      : hasRarityData
        ? getRarityPriceLikeFishing(item, 5)
        : null;
    const levelLine = [];
    if (item.level != null && !isNameOnlyFestivalItem(item)) {
      levelLine.push(`Lv.${item.level}`);
    }
    if (salePrice != null && Number.isFinite(Number(salePrice)) && Number(salePrice) > 0) {
      levelLine.push(
        `売値：${salePrice}G${isStoreIngredient ? "" : "(★5)"}`,
      );
    }
    const bookMetaLines = [];
    if (levelLine.length) bookMetaLines.push(levelLine.join("　"));
    if (isStoreIngredient) {
      bookDetailMetaLines.push(
        `買値：${item.price?.buy ?? "データなし"}${item.price?.buy != null ? "G" : ""}`,
      );
    }

    const backContent = isStoreIngredient
      ? `<div class="note">買値：${item.price?.buy ?? "データなし"}${item.price?.buy != null ? "G" : ""}<br>売値：${item.price?.sell ?? "データなし"}${item.price?.sell != null ? "G" : ""}</div>`
      : hasRarityData
        ? (item.noRank ? [1] : [1, 2, 3, 4, 5])
            .map((star) => {
              const price = getRarityPriceLikeFishing(item, star);
              const tc = getRarityTcLikeFishing(item, star);
              const showTc =
                item.season !== "normal" &&
                !isOtherEvent(item.season) &&
                !isMultiSeasonNormal(item.season);
              return `
      <div class="rarity-block">
        <span class="badge">★${star} 売値：${price}G${showTc ? ` / TC：${tc}C` : ""}</span>
      </div>
    `;
            })
            .join("")
        : '<div class="note">売値データなし</div>';

    return `
        <article class="card card-flip${item.acquired ? "" : " card-not-acquired"}" data-name="${item.name}" role="button" tabindex="0" aria-label="${item.name}の詳細カードを裏返す">
          <div class="card-inner">
            <div class="card-front ${cardClass} card-creature-front" style="${hobbyStyle}">
              <div class="card-header">
                <span class="card-name" style="--card-name-length:${Array.from(item.name).length}">${item.name}</span>
                <span class="card-book-season">${seasonLabel}</span>
              </div>
              <div class="card-creature-main">
                <div class="card-image-frame">
                  ${item.img ? `<img class="card-img" src="${item.img}" alt="${item.name}" loading="eager">` : ""}
                </div>
              </div>
              <div class="card-book-meta">
                ${bookMetaLines.map((line) => `<span>${line}</span>`).join("")}
              </div>
              <div class="page2-book-details">
                ${isNameOnlyFestivalItem(item) ? '<div class="note">詳細データ未登録</div>' : ""}
                ${bookMetaLines.length ? `<div class="meta page2-portrait-level-meta">${bookMetaLines.join("<br>")}</div>` : ""}
                ${metaLines.length ? `<div class="meta page2-portrait-meta">${metaLines.join("<br>")}</div>` : ""}
                ${bookDetailMetaLines.length ? `<div class="meta page2-book-detail-meta">${bookDetailMetaLines.join("<br>")}</div>` : ""}
                ${foodItemsMarkup}
              </div>
              <div class="card-control-row">
                <label><input type="checkbox" class="card-acquired-checkbox-p2" data-name="${item.name}" ${item.acquired ? "checked" : ""} /> 獲得</label>
                ${hasPage2Star5Checkbox(item) ? `<label><input type="checkbox" class="card-star5-checkbox-p2" data-name="${item.name}" ${item.fiveStar ? "checked" : ""} /> ★5</label>` : ""}
                ${hasPage2MasterCheckbox(item) ? `<label><input type="checkbox" class="card-master-checkbox-p2" data-name="${item.name}" ${item.master ? "checked" : ""} /> マスター</label>` : ""}
              </div>
            </div>
            <div class="card-back ${cardClass}" style="${hobbyStyle}">
              ${cookingWagonMarkup}
              <div class="rarity-list">
                ${backContent}
              </div>
              ${noteDisplayLines.length ? `<div class="note">備考：${noteDisplayLines.join("<br>")}</div>` : ""}
            </div>
          </div>
        </article>
      `;
  };

  const renderCategoryGroup = (title, items) => {
    if (items.length === 0) return "";
    return `<div class="page2-subgroup"><h4 class="page2-subgroup-title">${title}</h4><div class="creature-group-content">${items.map(generateItemCard).join("")}</div></div>`;
  };

  const renderSeasonGroup = (seasonLabel, seasonItems) => {
    const gardeningItems = seasonItems.filter((item) => isPage2Gardening(item));
    const cookingItems = seasonItems.filter((item) => isPage2Cooking(item));
    const storeItems = seasonItems.filter((item) =>
      isPage2StoreIngredient(item),
    );

    const categoryHtml = [
      renderCategoryGroup("園芸", gardeningItems),
      renderCategoryGroup("料理", cookingItems),
      renderCategoryGroup("採取・販売食材", storeItems),
    ]
      .filter(Boolean)
      .join("");

    if (!categoryHtml) return "";
    return `<div class="creature-group"><h3>${seasonLabel}</h3>${categoryHtml}</div>`;
  };

  // シーズン値ごとにグループ化（シーズン → フェス → その他イベント → 通常 の順）
  const currentSeasonFilterP2 = seasonFilterPage2?.value || "";
  const showMultiInNormalP2 = currentSeasonFilterP2 === "normal";
  const festivalSeasonValues = [
    ...new Set(
      list
        .filter(
          (c) =>
            isFestivalSeason(c.season) &&
            !(showMultiInNormalP2 && isMultiSeasonNormal(c.season)),
        )
        .map((c) => getPrimarySeasonValue(c.season)),
    ),
  ];
  const regularSeasonValues = [
    ...new Set(
      list
        .filter(
          (c) =>
            isRegularSeason(c.season) &&
            !(showMultiInNormalP2 && isMultiSeasonNormal(c.season)),
        )
        .map((c) => getPrimarySeasonValue(c.season)),
    ),
  ];
  // 通常グループ：通常フィルター時はisMultiSeasonNormalをlv1末尾に追加
  let normalGroup;
  if (showMultiInNormalP2) {
    const pureNormal = list.filter((c) => c.season === "normal");
    const multiNormal = list.filter((c) => isMultiSeasonNormal(c.season));
    const lv1Items = pureNormal.filter((c) => c.level === 1);
    const otherItems = pureNormal.filter((c) => c.level !== 1);
    normalGroup = [...lv1Items, ...multiNormal, ...otherItems];
  } else {
    normalGroup = list.filter((c) => c.season === "normal");
  }
  const otherEventSeasonValues = [
    ...new Set(
      list
        .filter(
          (c) =>
            isOtherEvent(c.season) &&
            !(showMultiInNormalP2 && isMultiSeasonNormal(c.season)),
        )
        .map((c) => getPrimarySeasonValue(c.season)),
    ),
  ];

  let html = "";

  regularSeasonValues.forEach((season) => {
    const group = list.filter(
      (c) => getPrimarySeasonValue(c.season) === season,
    );
    const label = formatBookSeasonLabel(
      season,
      SEASON_LABELS[season] || season,
    );
    html += renderSeasonGroup(label, group);
  });

  festivalSeasonValues.forEach((season) => {
    const group = list.filter(
      (c) => getPrimarySeasonValue(c.season) === season,
    );
    const label = formatBookSeasonLabel(
      season,
      SEASON_LABELS[season] || season,
    );
    html += renderSeasonGroup(label, group);
  });

  otherEventSeasonValues.forEach((season) => {
    const group = list.filter(
      (c) => getPrimarySeasonValue(c.season) === season,
    );
    const label = SEASON_LABELS[season] || season;
    const evName = eventnameFilterPage2.value;

    const buildCategoryParts = (items, subTitle) => {
      const g = renderCategoryGroup("園芸", items.filter(isPage2Gardening));
      const c = renderCategoryGroup("料理", items.filter(isPage2Cooking));
      const s = renderCategoryGroup(
        "採取・販売食材",
        items.filter(isPage2StoreIngredient),
      );
      const cats = [g, c, s].filter(Boolean).join("");
      return cats ? `<p class="season-event-sub">${subTitle}</p>${cats}` : "";
    };

    let categoryParts = "";
    if (evName) {
      // 特定イベント選択時
      categoryParts = buildCategoryParts(group, evName);
    } else {
      // すべて：イベント名ごとにサブタイトルで分割
      const eventNames = [
        ...new Set(group.map((c) => c.eventname).filter(Boolean)),
      ];
      const noEventItems = group.filter((c) => !c.eventname);
      eventNames.forEach((en) => {
        categoryParts += buildCategoryParts(
          group.filter((c) => c.eventname === en),
          en,
        );
      });
      if (noEventItems.length > 0) {
        const g = renderCategoryGroup(
          "園芸",
          noEventItems.filter(isPage2Gardening),
        );
        const c = renderCategoryGroup(
          "料理",
          noEventItems.filter(isPage2Cooking),
        );
        const s = renderCategoryGroup(
          "採取・販売食材",
          noEventItems.filter(isPage2StoreIngredient),
        );
        categoryParts += [g, c, s].filter(Boolean).join("");
      }
    }
    if (categoryParts)
      html += `<div class="creature-group"><h3>${label}</h3>${categoryParts}</div>`;
  });

  if (normalGroup.length > 0) {
    html += renderSeasonGroup("通常", normalGroup);
  }

  targetEl.innerHTML = html;
}

/**
 * ページ2アイテムのサブタイプを文字列で返す。
 * サブフィルター選択肢の生成に使う。
 */
function getPage2SubType(item) {
  const hobbyParts = getPage2HobbyParts(item);
  const root = hobbyParts[0];

  if (root === "園芸") {
    if (hobbyParts.includes("花")) return "花";
    if (hobbyParts.includes("食材")) return "園芸食材";
  }

  if (root === "料理") {
    if (hobbyParts.includes("食材")) return "料理食材";
    return "料理のみ";
  }

  if (isPage2StoreIngredient(item)) {
    if (root === "採取") return "採取食材";
    if (root === "販売") return "販売食材";
  }

  return "";
}

function isCookingBookTypeFilterActive() {
  return (
    zukanLandscapeQuery.matches &&
    document.documentElement.dataset.activeBookId === "cooking"
  );
}

function updateCookingTypeDetailOptions() {
  if (!cookingTypeCategoryPage2 || !cookingTypeDetailPage2) return;

  const currentValue = cookingTypeDetailPage2.value;
  const options =
    cookingTypeCategoryPage2.value === "食材"
      ? [
          { value: "", label: "すべて" },
          { value: "料理", label: "料理" },
          { value: "販売", label: "販売" },
          { value: "採取", label: "採取" },
        ]
      : [
          { value: "", label: "すべて" },
          { value: "料理", label: "料理" },
          { value: "食材", label: "食材" },
        ];

  cookingTypeDetailPage2.innerHTML = options
    .map((option) => `<option value="${option.value}">${option.label}</option>`)
    .join("");
  cookingTypeDetailPage2.value = options.some(
    (option) => option.value === currentValue,
  )
    ? currentValue
    : "";
}

function matchesCookingBookTypeFilter(item, category, detail) {
  const subType = getPage2SubType(item);

  if (category === "料理") {
    if (detail === "料理") return subType === "料理のみ";
    if (detail === "食材") return subType === "料理食材";
    return detail === "" && isPage2Cooking(item);
  }

  if (category === "食材") {
    if (detail === "料理") return subType === "料理食材";
    if (detail === "販売") return subType === "販売食材";
    if (detail === "採取") return subType === "採取食材";
    return (
      detail === "" &&
      ["料理食材", "販売食材", "採取食材"].includes(subType)
    );
  }

  return false;
}

/**
 * 主フィルター（hobbyFilterPage2）の値に応じて
 * サブフィルター（hobbyModeFilterPage2）の選択肢を再構築する。
 */
function updatePage2SubFilterOptions() {
  if (!hobbyFilterPage2 || !hobbyModeFilterPage2) return;

  const primary = hobbyFilterPage2.value;
  let options = [{ value: "", label: "すべて" }];

  const allSubTypes = [
    { value: "花", label: "花" },
    { value: "園芸食材", label: "園芸食材" },
    { value: "料理のみ", label: "料理のみ" },
    { value: "料理食材", label: "料理食材" },
    { value: "採取食材", label: "採取食材" },
    { value: "販売食材", label: "販売食材" },
  ];

  if (primary === "園芸") {
    options = [
      { value: "", label: "すべて" },
      { value: "花", label: "花" },
      { value: "園芸食材", label: "食材" },
    ];
  } else if (primary === "料理") {
    options = [
      { value: "", label: "すべて" },
      { value: "料理のみ", label: "料理" },
      { value: "料理食材", label: "食材" },
    ];
  } else if (primary === "採取・販売") {
    options = [
      { value: "", label: "すべて" },
      { value: "採取食材", label: "採取食材" },
      { value: "販売食材", label: "販売食材" },
    ];
  } else {
    options = [{ value: "", label: "すべて" }, ...allSubTypes];
  }

  hobbyModeFilterPage2.innerHTML = options
    .map((opt) => `<option value="${opt.value}">${opt.label}</option>`)
    .join("");
}

/**
 * キーワードに対して、名前マッチ＋food配列への直接マッチを返す。
 * 例: "トマト" → トマト, トマトソース（foodに"トマト"を含む料理）
 */
// =======================
// おすすめTop5（ページ2：園芸・料理）
// =======================

/**
 * 全調理レシピ（全シーズン含む）を走査して
 * 食材名 → 使用延べ回数 のマップを返す。
 * 同レシピ内に同名食材が複数あれば複数カウント。
 */
function buildGardeningIngredientUsageMap() {
  const map = new Map();
  for (const item of page2Creatures) {
    if (!isPage2Cooking(item)) continue;
    if (!Array.isArray(item.food)) continue;
    for (const ingredient of item.food) {
      map.set(ingredient, (map.get(ingredient) || 0) + 1);
    }
  }
  return map;
}

/**
 * 園芸アイテムのおすすめスコアを返す。
 * 1次: 料理レシピでの使用延べ回数（多いほど高い）
 * 2次: 育成時間の短さ（同列差別化用・重みは小）
 */
function computeGardeningRecommendScore(item, usageMap) {
  const usage = usageMap.get(item.name) || 0;
  const time = item.time ?? 9999;
  return usage * 10000 - time;
}

/**
 * 料理アイテムのおすすめスコアを返す。
 * 1次: 他の料理の食材になっている（hobby に "食材" を含む）かどうか
 */
function computeCookingRecommendScore(item) {
  return getPage2HobbyParts(item).includes("食材") ? 1 : 0;
}

/**
 * ページ2のおすすめTop5セクションを描画する。
 * ★5 / マスター toggle が ON のとき各々のパネルを表示する。
 * 通常シーズン・レベル解放済みのアイテムのみが対象。
 * 天候・時間に関係なく常時表示。
 */
function renderPage2RecommendTop5(gardenLevel, cookingLevel) {
  if (!recommendPage2El) return;

  const TOP_N = 5;
  const EXCLUDED_NAMES = new Set(["不気味な食べ物", "不気味な飲み物"]);
  const isNormalSeason = (item) => !item.season || item.season === "normal";
  const isLevelOk = (item) =>
    getEffectiveLevelPage2(item, gardenLevel, cookingLevel) >=
    (item.level ?? 1);
  const usageMap = buildGardeningIngredientUsageMap();

  const gardenCandidates = page2Creatures.filter(
    (item) =>
      isPage2Gardening(item) &&
      isNormalSeason(item) &&
      !EXCLUDED_NAMES.has(item.name) &&
      isLevelOk(item),
  );

  const cookingCandidates = page2Creatures.filter(
    (item) =>
      isPage2Cooking(item) &&
      isNormalSeason(item) &&
      !EXCLUDED_NAMES.has(item.name) &&
      isLevelOk(item),
  );

  const getTop5 = (candidates, scoreFn, excludeFn) =>
    candidates
      .filter((item) => !excludeFn(item))
      .map((item) => ({ item, score: scoreFn(item) }))
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return page2Creatures.indexOf(a.item) - page2Creatures.indexOf(b.item);
      })
      .slice(0, TOP_N);

  const renderRankRow = (rank, item, metaLabel) =>
    `<div class="recommend-row">` +
    `<span class="recommend-rank">${rank}</span>` +
    (item.img
      ? `<img class="recommend-img" src="${item.img}" alt="${item.name}" loading="eager" onerror="this.style.display='none'">`
      : "") +
    `<span class="recommend-name">${item.name}</span>` +
    `<span class="recommend-meta">${metaLabel}</span>` +
    `</div>`;

  const buildGardenRows = (excludeFn) =>
    getTop5(
      gardenCandidates,
      (i) => computeGardeningRecommendScore(i, usageMap),
      excludeFn,
    ).map(({ item }, i) => {
      const usage = usageMap.get(item.name) || 0;
      const label =
        usage > 0
          ? `料理で${usage}回使用`
          : `育成${formatHourToJpTime(item.time ?? 0)}`;
      return renderRankRow(i + 1, item, label);
    });

  const buildCookingRows = (excludeFn) =>
    getTop5(cookingCandidates, computeCookingRecommendScore, excludeFn).map(
      ({ item }, i) => {
        const label = getPage2HobbyParts(item).includes("食材")
          ? "料理食材"
          : "料理のみ";
        return renderRankRow(i + 1, item, label);
      },
    );

  const renderPanel = (title, rows) =>
    `<div class="recommend-panel">` +
    `<div class="recommend-panel-title">${title}</div>` +
    (rows.length > 0
      ? rows.join("")
      : `<p class="recommend-empty">対象なし</p>`) +
    `</div>`;

  const renderSection = (titleText, gardenRows, cookingRows) =>
    `<div class="recommend-section">` +
    `<div class="recommend-section-title">${titleText}</div>` +
    `<div class="recommend-panels">` +
    renderPanel("🌿 園芸", gardenRows) +
    renderPanel("🍳 料理", cookingRows) +
    `</div></div>`;

  let html = "";

  if (showFiveStarPage2) {
    html += renderSection(
      `★5 おすすめ順 Top${TOP_N}`,
      buildGardenRows((item) => item.fiveStar),
      buildCookingRows((item) => item.fiveStar),
    );
  }

  if (showMasterPage2) {
    html += renderSection(
      `マスター おすすめ順 Top${TOP_N}`,
      buildGardenRows((item) => item.master),
      buildCookingRows((item) => item.master),
    );
  }

  recommendPage2El.innerHTML = html;
}

/**
 * ページ2の全フィルター値を読み取り、ソート・絞り込みして renderPage2List() を呼び出す。
 */
function filterAndRenderPage2() {
  if (
    !resultPage2 ||
    !userLevelGardenPage2Input ||
    !userLevelCookingPage2Input ||
    !sortPage2Select ||
    !searchInputPage2 ||
    !hobbyFilterPage2 ||
    !hobbyModeFilterPage2 ||
    !cookingTypeCategoryPage2 ||
    !cookingTypeDetailPage2 ||
    !seasonFilterPage2
  ) {
    return;
  }

  syncPage2SeasonFilterOptions();
  const gardenLevel = Number(userLevelGardenPage2Input.value) || 1;
  const cookingLevel = Number(userLevelCookingPage2Input.value) || 1;
  const season = seasonFilterPage2.value;
  const keyword = normalizeKanaForSearch(searchInputPage2.value.trim());
  const sortKey = zukanLandscapeQuery.matches
    ? "default"
    : sortPage2Select.value;
  const primary = hobbyFilterPage2.value;
  const secondary = hobbyModeFilterPage2.value;
  const cookingTypeFilterActive = isCookingBookTypeFilterActive();
  const cookingTypeCategory = cookingTypeFilterActive
    ? cookingTypeCategoryPage2.value
    : "";
  const isCookingSearchCategory = cookingTypeFilterActive
    ? cookingTypeCategory === "料理" &&
      cookingTypeDetailPage2.value !== "食材"
    : primary === "料理";
  const ingredientKeyword =
    isCookingSearchCategory
      ? normalizeKanaForSearch(ingredientSearchInputPage2?.value.trim() || "")
      : "";
  const isCookingSearch =
    isCookingSearchCategory && (keyword || ingredientKeyword);

  const UGLY_FOOD_NAMES = new Set(["不気味な食べ物", "不気味な飲み物"]);
  const filtered = page2Creatures.filter((item) => {
    if (!showAcquiredPage2 && item.acquired) return false;
    if (!showFiveStarPage2 && !hasPage2Star5Checkbox(item)) return false;
    if (!showMasterPage2 && !hasPage2MasterCheckbox(item)) return false;
    const masterCriterion =
      item.master ||
      (!item.master &&
        (isOtherEvent(item.season) || isRegularSeason(item.season)));
    if (
      matchesStarMasterFilter(
        starMasterFilterModePage2,
        showFiveStarPage2,
        showMasterPage2,
        item.fiveStar,
        masterCriterion,
      )
    )
      return false;
    // 不気味な食べ物・飲み物は★5・マスターに無関係のため、それらのtoggleがOFFの時は非表示
    if (
      UGLY_FOOD_NAMES.has(item.name) &&
      (!showFiveStarPage2 || !showMasterPage2)
    )
      return false;
    if (
      keyword &&
      !normalizeKanaForSearch(item.name).includes(keyword)
    )
      return false;
    if (isCookingSearch && !isPage2Cooking(item)) return false;
    if (
      ingredientKeyword &&
      !(
        Array.isArray(item.food) &&
        item.food
          .slice(0, 4)
          .some((ingredient) =>
            typeof ingredient === "string" &&
            normalizeKanaForSearch(ingredient).includes(ingredientKeyword),
          )
      )
    )
      return false;
    if (
      getEffectiveLevelPage2(item, gardenLevel, cookingLevel) <
      (item.level ?? 1)
    ) {
      return false;
    }

    // シーズン/フェスフィルター（1つのセレクトボックスで一括管理）
    if (season) {
      if (season === "normal") {
        // 通常アイテムのみ表示（配列seasonの通常兼用アイテムも含む）
        if (item.season !== "normal" && !isMultiSeasonNormal(item.season))
          return false;
      } else if (season === "allseason") {
        // 全てのシーズン（normal を除く）
        if (
          item.season === "normal" ||
          isFestivalSeason(item.season) ||
          isOtherEvent(item.season)
        )
          return false;
      } else if (season === "allfes") {
        // 全てのフェスを表示
        if (!isFestivalSeason(item.season)) return false;
      } else if (season === "allotherevent") {
        // 全てのその他イベント + 通常も表示
        if (!isOtherEvent(item.season) && item.season !== "normal")
          return false;
      } else if (isRegularSeason(season)) {
        // 特定シーズン（snowseason など）+ 通常も表示（配列seasonも対応）
        const primarySeason = getPrimarySeasonValue(item.season);
        if (primarySeason !== season && item.season !== "normal") return false;
      } else if (isFestivalSeason(season)) {
        // 特定フェス（dreamlightfes など）+ 通常も表示
        const primarySeason = getPrimarySeasonValue(item.season);
        if (primarySeason !== season && item.season !== "normal") return false;
      } else if (isOtherEvent(season)) {
        // その他イベント + 通常も表示
        if (!isOtherEvent(item.season) && item.season !== "normal")
          return false;
      }
    }

    // eventnameフィルター（常時適用）
    const evName = eventnameFilterPage2.value;
    if (evName && isOtherEvent(item.season) && item.eventname !== evName)
      return false;

    if (cookingTypeFilterActive) {
      if (
        !matchesCookingBookTypeFilter(
          item,
          cookingTypeCategory,
          cookingTypeDetailPage2.value,
        )
      )
        return false;
    } else {
      if (primary === "園芸" && !isPage2Gardening(item)) return false;
      if (
        primary === "料理" &&
        !isPage2Cooking(item) &&
        !(zukanLandscapeQuery.matches && isPage2StoreIngredient(item))
      )
        return false;
      if (primary === "採取・販売" && !isPage2StoreIngredient(item))
        return false;

      if (secondary) {
        const isCookingBookIngredient =
          primary === "料理" &&
          zukanLandscapeQuery.matches &&
          secondary === "料理食材" &&
          isPage2StoreIngredient(item);
        if (getPage2SubType(item) !== secondary && !isCookingBookIngredient)
          return false;
      }
    }

    return true;
  });

  // 通常アイテムを末尾に移動（シーズン/イベント選択時）
  const evNameSortP2 = eventnameFilterPage2.value;
  if ((season && season !== "normal") || evNameSortP2) {
    filtered.sort((a, b) => {
      const aN = a.season === "normal" ? 1 : 0;
      const bN = b.season === "normal" ? 1 : 0;
      return aN - bN;
    });
  }

  let sorted;
  if (sortKey === "default") {
    sorted = [...filtered];
  } else if (sortKey === "name") {
    sorted = [...filtered].sort((a, b) => a.name.localeCompare(b.name, "ja"));
  } else {
    sorted = [...filtered].sort((a, b) => {
      const diff =
        getPage2SortValue(a, sortKey) - getPage2SortValue(b, sortKey);
      if (diff !== 0) return diff;
      return page2Creatures.indexOf(a) - page2Creatures.indexOf(b);
    });
  }

  renderPage2List(
    resultPage2,
    sorted,
    gardenLevel,
    cookingLevel,
  );
  updateCountersPage2(sorted);
  renderPage2RecommendTop5(
    getBookHobbyLevel(
      "gardening",
      "userLevelGardenPage2",
      userLevelGardenPage2Input,
    ),
    getBookHobbyLevel(
      "cooking",
      "userLevelCookingPage2",
      userLevelCookingPage2Input,
    ),
  );
  updateActiveChips2();
}

/**
 * ページ2のイベントリスナーを登録し、初回のレンダリングを実行する。
 * DOM要素が存在しない場合は何もしない。
 */
function initPage2() {
  if (
    !resultPage2 ||
    !userLevelGardenPage2Input ||
    !userLevelCookingPage2Input ||
    !sortPage2Select ||
    !searchInputPage2 ||
    !hobbyFilterPage2 ||
    !hobbyModeFilterPage2 ||
    !cookingTypeCategoryPage2 ||
    !cookingTypeDetailPage2 ||
    !seasonFilterPage2
  ) {
    return;
  }

  userLevelGardenPage2Input.addEventListener("change", filterAndRenderPage2);
  userLevelCookingPage2Input.addEventListener("change", filterAndRenderPage2);

  if (acquiredTogglePage2) {
    acquiredTogglePage2.addEventListener("click", () => {
      showAcquiredPage2 = !showAcquiredPage2;
      if (!showAcquiredPage2) {
        showFiveStarPage2 = false;
        showMasterPage2 = false;
      }
      updateToggleButtonsPage2();
      saveState();
      filterAndRenderPage2();
    });
    star5TogglePage2.addEventListener("click", () => {
      showFiveStarPage2 = !showFiveStarPage2;
      if (showFiveStarPage2 && !showAcquiredPage2) showAcquiredPage2 = true;
      updateToggleButtonsPage2();
      saveState();
      filterAndRenderPage2();
    });
    masterTogglePage2.addEventListener("click", () => {
      showMasterPage2 = !showMasterPage2;
      if (showMasterPage2 && !showAcquiredPage2) showAcquiredPage2 = true;
      updateToggleButtonsPage2();
      saveState();
      filterAndRenderPage2();
    });
    updateToggleButtonsPage2();
  }
  starMasterModeTogglePage2?.addEventListener("click", () => {
    starMasterFilterModePage2 =
      starMasterFilterModePage2 === "or" ? "and" : "or";
    updateToggleButtonsPage2();
    saveState();
    filterAndRenderPage2();
  });
  seasonFilterPage2.addEventListener("change", () => {
    syncPage2SeasonFilterOptions();
    filterAndRenderPage2();
  });
  eventnameFilterPage2.addEventListener("change", filterAndRenderPage2);
  sortPage2Select.addEventListener("change", filterAndRenderPage2);
  searchInputPage2.addEventListener("input", filterAndRenderPage2);
  ingredientSearchInputPage2?.addEventListener("input", filterAndRenderPage2);
  hobbyFilterPage2.addEventListener("change", () => {
    switchPortraitFilterBook(
      getPage2FilterBookKey(hobbyFilterPage2.value),
      "hobbyFilterPage2",
    );
    syncPage2SearchInputs();
    updatePage2SubFilterOptions();
    filterAndRenderPage2();
  });
  hobbyModeFilterPage2.addEventListener("change", filterAndRenderPage2);
  cookingTypeCategoryPage2.addEventListener("change", () => {
    updateCookingTypeDetailOptions();
    syncPage2SearchInputs();
    filterAndRenderPage2();
    saveFilterState("cooking");
  });
  cookingTypeDetailPage2.addEventListener("change", () => {
    syncPage2SearchInputs();
    filterAndRenderPage2();
    saveFilterState("cooking");
  });

  updatePage2SubFilterOptions();
  updateCookingTypeDetailOptions();
  filterAndRenderPage2();

  resultPage2.addEventListener("change", (e) => {
    const target = e.target;
    const itemName = target.dataset.name;
    if (!itemName) return;
    const item = page2Creatures.find((c) => c.name === itemName);
    if (!item) return;
    const card = target.closest(".card");
    const acq = card?.querySelector(".card-acquired-checkbox-p2");
    const s5 = card?.querySelector(".card-star5-checkbox-p2");
    const masterP2 = card?.querySelector(".card-master-checkbox-p2");
    if (target.classList.contains("card-acquired-checkbox-p2")) {
      item.acquired = target.checked;
      if (!target.checked) {
        item.fiveStar = false;
        if (s5) s5.checked = false;
        item.master = false;
        if (masterP2) masterP2.checked = false;
      }
    }
    if (target.classList.contains("card-star5-checkbox-p2")) {
      item.fiveStar = target.checked;
      if (target.checked) {
        item.acquired = true;
        if (acq) acq.checked = true;
      }
    }
    if (target.classList.contains("card-master-checkbox-p2")) {
      item.master = target.checked;
      if (target.checked) {
        item.acquired = true;
        if (acq) acq.checked = true;
      }
    }
    saveState();
    filterAndRenderPage2();
  });
}

// =======================
// ページ3（にゃんこの好物）
// =======================

// ストレージキーとにゃんこスロット数の定数
const CAT_SLOT_COUNT = 5;
const DOG_SLOT_COUNT = 3;
const PAGE_DOG_STORAGE_KEY = "heartpia-dog-state-v1";

// キャットフードや動物汎用エサなど、釣り以外の特殊エサアイテム
const catSpecialItems = [
  { name: "キャットフード", img: "img/store-ingredient/キャットフード.png" },
  { name: "動物汎用エサ", img: "img/store-ingredient/動物汎用エサ.png" },
];

// catFishList をもとに normalFishCandidates（エサになる魚 + 特殊アイテム）を構築
const normalFishCandidates = catFishList
  .map((name) => {
    const special = catSpecialItems.find((s) => s.name === name);
    if (special) return special;
    const fish = fishingCreatures.find((f) => f.name === name);
    return fish || null;
  })
  .filter(Boolean);

// 名前をキーにした高速検索用 Set
const normalFishNameSet = new Set(
  normalFishCandidates.map((fish) => fish.name),
);
const cookingFishNameSet = new Set(cookingFishList);
const cookingSeaFishNameSet = new Set(cookingSeaFishList);

// わんこ用特殊アイテムと候補リストを構築
const dogSpecialItems = [
  { name: "ドッグフード", img: "img/store-ingredient/ドッグフード.png" },
  { name: "動物汎用エサ", img: "img/store-ingredient/動物汎用エサ.png" },
  { name: "リンゴ", img: "img/store-ingredient/リンゴ.png" },
  { name: "ヒラタケ", img: "img/store-ingredient/ヒラタケ.png" },
  { name: "シイタケ", img: "img/store-ingredient/シイタケ.png" },
  { name: "マッシュルーム", img: "img/store-ingredient/マッシュルーム.png" },
];
const normalDogCandidates = dogFoodList
  .map((name) => {
    const special = dogSpecialItems.find((s) => s.name === name);
    if (special) return special;
    const cooking = cookingCreatures.find((c) => c.name === name);
    if (cooking)
      return { name: cooking.name, img: `img/cooking/${cooking.name}.png` };
    return null;
  })
  .filter(Boolean);

/** 指定インデックスのにゃんこのデフォルト状態オブジェクトを返す */
function createDefaultCatState(index) {
  return {
    name: `にゃんこ${index + 1}`,
    excludedFishNames: [],
    favoriteFishNames: [],
    pickyFishNames: [],
  };
}

/** CAT_SLOT_COUNT 分のデフォルト状態配列を生成して返す */
function createDefaultCatStates() {
  return Array.from({ length: CAT_SLOT_COUNT }, (_, index) =>
    createDefaultCatState(index),
  );
}

/** 指定インデックスのわんこのデフォルト状態オブジェクトを返す */
function createDefaultDogState(index) {
  return {
    name: `わんこ${index + 1}`,
    excludedFoodNames: [],
    favoriteFoodNames: [],
    pickyFoodNames: [],
  };
}

/** DOG_SLOT_COUNT 分のデフォルト状態配列を生成して返す */
function createDefaultDogStates() {
  return Array.from({ length: DOG_SLOT_COUNT }, (_, i) =>
    createDefaultDogState(i),
  );
}

// アクティブなにゃんこのインデックス、全スロットの状態、普通表示フラグ
let activeCatIndex = 0;
let catStates = createDefaultCatStates();
let showCatNormalItems = false;

// アクティブなわんこのインデックスと全スロットの状態、「普通表示」フラグ
let activeDogIndex = 0;
let dogStates = createDefaultDogStates();
let showDogNormalItems = false;

/** 現在アクティブなにゃんこの状態オブジェクトを返す */
function getActiveCatState() {
  return catStates[activeCatIndex] || createDefaultCatState(activeCatIndex);
}

/** 現在アクティブなわんこの状態オブジェクトを返す */
function getActiveDogState() {
  return dogStates[activeDogIndex] || createDefaultDogState(activeDogIndex);
}

function escapePetHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function petPhotoStorageKey(type, index) {
  return `heartpia_pet_photo_v1_${type}_${index}`;
}

function getPetPhoto(type, index) {
  try {
    return localStorage.getItem(petPhotoStorageKey(type, index)) || "";
  } catch (error) {
    console.error("Heartpia could not read a saved pet photo.", error);
    return "";
  }
}

function removePetPhoto(type, index) {
  try {
    localStorage.removeItem(petPhotoStorageKey(type, index));
    return true;
  } catch (error) {
    console.error("Heartpia could not remove a saved pet photo.", error);
    window.alert(
      "端末に保存した写真を削除できませんでした。ブラウザーの保存領域を確認してください。",
    );
    return false;
  }
}

function handlePetPhotoDeleteClick(event, type, index, rerender) {
  if (!event.target.closest?.("button[data-pet-photo-delete]")) return false;
  showResetConfirm(
    "画像を削除しますか？",
    () => {
      if (removePetPhoto(type, index)) rerender();
    },
  );
  return true;
}

function showPetPhotoError(error, message) {
  console.error("Heartpia could not process a pet photo.", error);
  window.alert(message);
}

let petPhotoCropSession = null;

function setupPetPhotoCropper() {
  const dialog = document.getElementById("petPhotoCropDialog");
  const viewport = dialog?.querySelector("[data-pet-crop-viewport]");
  const preview = dialog?.querySelector("[data-pet-crop-image]");
  const zoomInput = dialog?.querySelector("[data-pet-crop-zoom]");
  const saveButton = dialog?.querySelector("[data-pet-crop-save]");
  const cancelButton = dialog?.querySelector("[data-pet-crop-cancel]");
  if (!dialog || !viewport || !preview || !zoomInput || !saveButton || !cancelButton) return;

  function clampPosition(position, viewportSize, imageSize) {
    return Math.min(0, Math.max(viewportSize - imageSize, position));
  }

  function updateCropLayout() {
    const session = petPhotoCropSession;
    if (!session) return;

    const viewportWidth = viewport.clientWidth;
    const viewportHeight = viewport.clientHeight;
    if (!viewportWidth || !viewportHeight) return;

    const centerX = session.scale
      ? (viewportWidth / 2 - session.x) / session.scale
      : session.image.naturalWidth / 2;
    const centerY = session.scale
      ? (viewportHeight / 2 - session.y) / session.scale
      : session.image.naturalHeight / 2;
    session.baseScale = Math.max(
      viewportWidth / session.image.naturalWidth,
      viewportHeight / session.image.naturalHeight,
    );
    session.scale = session.baseScale * Number(zoomInput.value);
    const imageWidth = session.image.naturalWidth * session.scale;
    const imageHeight = session.image.naturalHeight * session.scale;
    session.x = clampPosition(
      viewportWidth / 2 - centerX * session.scale,
      viewportWidth,
      imageWidth,
    );
    session.y = clampPosition(
      viewportHeight / 2 - centerY * session.scale,
      viewportHeight,
      imageHeight,
    );

    preview.style.width = `${imageWidth}px`;
    preview.style.height = `${imageHeight}px`;
    preview.style.left = `${session.x}px`;
    preview.style.top = `${session.y}px`;
    viewport.classList.add("is-ready");
    saveButton.disabled = false;
  }

  function finishCropSession() {
    if (petPhotoCropSession) {
      URL.revokeObjectURL(petPhotoCropSession.objectUrl);
      petPhotoCropSession = null;
    }
    preview.removeAttribute("src");
    viewport.classList.remove("is-ready");
    saveButton.disabled = true;
  }

  function saveCroppedPhoto() {
    const session = petPhotoCropSession;
    if (!session || saveButton.disabled) return;

    const viewportSize = viewport.clientWidth;
    const sourceSize = viewportSize / session.scale;
    const sourceX = Math.max(0, Math.min(
      session.image.naturalWidth - sourceSize,
      -session.x / session.scale,
    ));
    const sourceY = Math.max(0, Math.min(
      session.image.naturalHeight - sourceSize,
      -session.y / session.scale,
    ));
    const outputSize = Math.max(1, Math.round(sourceSize));
    const canvas = document.createElement("canvas");
    canvas.width = outputSize;
    canvas.height = outputSize;
    const context = canvas.getContext("2d");
    if (!context) {
      showPetPhotoError(
        new Error("The photo crop canvas context is unavailable."),
        "写真を切り抜けませんでした。もう一度お試しください。",
      );
      return;
    }

    try {
      context.fillStyle = "#fffaf0";
      context.fillRect(0, 0, outputSize, outputSize);
      context.drawImage(
        session.image,
        sourceX,
        sourceY,
        sourceSize,
        sourceSize,
        0,
        0,
        outputSize,
        outputSize,
      );
      localStorage.setItem(
        petPhotoStorageKey(session.type, session.index),
        canvas.toDataURL("image/jpeg", 0.88),
      );
    } catch (error) {
      showPetPhotoError(
        error,
        "写真を端末に保存できませんでした。ブラウザーの保存領域を確認してください。",
      );
      return;
    }

    session.rerender();
    dialog.close();
  }

  preview.addEventListener("pointerdown", (event) => {
    const session = petPhotoCropSession;
    if (!session || event.button !== 0) return;
    event.preventDefault();
    session.pointerId = event.pointerId;
    session.pointerStartX = event.clientX;
    session.pointerStartY = event.clientY;
    session.imageStartX = session.x;
    session.imageStartY = session.y;
    preview.setPointerCapture(event.pointerId);
  });
  preview.addEventListener("pointermove", (event) => {
    const session = petPhotoCropSession;
    if (!session || session.pointerId !== event.pointerId) return;
    session.x = clampPosition(
      session.imageStartX + event.clientX - session.pointerStartX,
      viewport.clientWidth,
      session.image.naturalWidth * session.scale,
    );
    session.y = clampPosition(
      session.imageStartY + event.clientY - session.pointerStartY,
      viewport.clientHeight,
      session.image.naturalHeight * session.scale,
    );
    preview.style.left = `${session.x}px`;
    preview.style.top = `${session.y}px`;
  });
  const stopDragging = (event) => {
    if (petPhotoCropSession?.pointerId === event.pointerId) {
      petPhotoCropSession.pointerId = null;
    }
  };
  preview.addEventListener("pointerup", stopDragging);
  preview.addEventListener("pointercancel", stopDragging);
  zoomInput.addEventListener("input", updateCropLayout);
  cancelButton.addEventListener("click", () => dialog.close());
  saveButton.addEventListener("click", saveCroppedPhoto);
  dialog.addEventListener("close", finishCropSession);
  window.addEventListener("resize", updateCropLayout);

  return {
    open({ image, objectUrl, type, index, rerender }) {
      petPhotoCropSession = { image, objectUrl, type, index, rerender, scale: 0 };
      preview.src = objectUrl;
      zoomInput.value = "1";
      saveButton.disabled = true;
      dialog.showModal();
      const session = petPhotoCropSession;
      requestAnimationFrame(() => {
        if (petPhotoCropSession === session) updateCropLayout();
      });
    },
  };
}

let petPhotoCropper;

function handlePetPhotoInput(event, type, index, rerender) {
  const input = event.target.closest("input[data-pet-photo-input]");
  const file = input?.files?.[0];
  if (input) input.value = "";
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    window.alert("画像ファイルを選択してください。");
    return;
  }

  const objectUrl = URL.createObjectURL(file);
  const image = new Image();
  image.onerror = () => {
    URL.revokeObjectURL(objectUrl);
    showPetPhotoError(
      new Error("The selected photo could not be decoded."),
      "この画像形式を読み込めませんでした。別の画像を選んでください。",
    );
  };
  image.onload = () => {
    petPhotoCropper.open({ image, objectUrl, type, index, rerender });
  };
  image.src = objectUrl;
}

function renderPetPreferenceItems(items) {
  if (!items.length) return '<p class="wild-animal-no-data">未設定</p>';
  const chips = items
    .map((item) => {
      const name = escapePetHtml(item.name);
      const nameLength = Math.max(1, Array.from(item.name).length);
      if (!item.img) {
        return `<span class="wild-animal-chip--noimg"><span class="food-chip-text" style="--food-chip-text-length:${nameLength};position:static;display:block;background:none;color:#5a4320;padding:0;">${name}</span></span>`;
      }
      return `<span class="food-chip" title="${name}">
        <img class="food-chip-img" src="${escapePetHtml(item.img)}" alt="${name}" loading="lazy" onerror="this.closest('.food-chip').style.display='none'">
        <span class="food-chip-text" style="--food-chip-text-length:${nameLength}">${name}</span>
      </span>`;
    })
    .join("");
  return `<div class="wild-animal-favorites">${chips}</div>`;
}

function renderPetBookSpreads(type, state, candidateCards, allItems) {
  const index = type === "cat" ? activeCatIndex : activeDogIndex;
  const defaultName = type === "cat" ? `猫${index + 1}` : `わんこ${index + 1}`;
  const name = state.name || defaultName;
  const photo = getPetPhoto(type, index);
  const silhouette = `img/pets/${type}-silhouette.png`;
  const photoSource = escapePetHtml(photo || silhouette);
  const favoriteNames = new Set(
    type === "cat" ? state.favoriteFishNames || [] : state.favoriteFoodNames || [],
  );
  const pickyNames = new Set(
    type === "cat" ? state.pickyFishNames || [] : state.pickyFoodNames || [],
  );
  const favorites = allItems.filter((item) => favoriteNames.has(item.name));
  const picky = allItems.filter((item) => pickyNames.has(item.name));
  const pageHtml = [
    `<article class="pet-book-spread pet-book-spread--profile" data-pet-page="profile">
      <section class="pet-book-page pet-book-page--left" aria-label="${escapePetHtml(name)}のプロフィール">
        <h3 class="pet-profile-name" style="--card-name-length:${Array.from(name).length}">${escapePetHtml(name)}</h3>
        <img class="pet-profile-image" src="${photoSource}" alt="${photo ? `${escapePetHtml(name)}の写真` : `${type === "cat" ? "猫" : "犬"}のシルエット`}">
        <div class="pet-photo-actions">
          <label class="pet-photo-select">
            <span>${photo ? "写真を変更" : "写真を選ぶ"}</span>
            <input type="file" accept="image/*" data-pet-photo-input aria-label="${photo ? "写真を変更" : "写真を選ぶ"}">
          </label>
          ${photo ? '<button type="button" class="pet-photo-delete" data-pet-photo-delete aria-label="画像を削除">画像を削除</button>' : ""}
        </div>
      </section>
      <section class="pet-book-page pet-book-page--right" aria-label="好物と偏食">
        <div class="card-location-group wild-animal-book-section">
          <span class="card-location-heading">好物</span>
          ${renderPetPreferenceItems(favorites)}
        </div>
        <div class="card-location-group wild-animal-book-section">
          <span class="card-location-heading">偏食</span>
          ${renderPetPreferenceItems(picky)}
        </div>
      </section>
    </article>`,
  ];

  for (let start = 0; start < candidateCards.length; start += 8) {
    const cards = candidateCards.slice(start, start + 8);
    const leftCards = cards.slice(0, 4);
    const rightCards = cards.slice(4);
    const rangeLabel = (items, offset) =>
      items.length
        ? `候補 ${start + offset + 1}から${start + offset + items.length}`
        : "候補なし";
    pageHtml.push(
      `<article class="pet-book-spread pet-book-spread--candidates" data-pet-page="candidates">
        <section class="pet-book-page pet-book-page--left" aria-label="${rangeLabel(leftCards, 0)}">
          <div class="pet-candidate-grid">${leftCards.join("")}</div>
        </section>
        <section class="pet-book-page pet-book-page--right" aria-label="${rangeLabel(rightCards, 4)}">
          <div class="pet-candidate-grid">${rightCards.join("")}</div>
        </section>
      </article>`,
    );
  }
  return pageHtml.join("");
}

function renderPetCandidateCard(item, type, state) {
  const isCat = type === "cat";
  const excludedNames = isCat
    ? state.excludedFishNames || []
    : state.excludedFoodNames || [];
  const favoriteNames = isCat
    ? state.favoriteFishNames || []
    : state.favoriteFoodNames || [];
  const pickyNames = isCat
    ? state.pickyFishNames || []
    : state.pickyFoodNames || [];
  const isFavorite = favoriteNames.includes(item.name);
  const isExcluded = excludedNames.includes(item.name);
  const isPicky = pickyNames.includes(item.name);
  const name = escapePetHtml(item.name);
  const image = item.img ? `<img class="cat-fish-img" src="${escapePetHtml(item.img)}" alt="${name}" onerror="this.remove()">` : "";
  const cardClass = [
    "cat-fish-card",
    isFavorite ? "cat-fish-card-favorite" : "",
    !isFavorite && isPicky ? "cat-fish-card-picky" : "",
  ]
    .filter(Boolean)
    .join(" ");

  if (isCat) {
    const fishData = fishingCreatures.find((fish) => fish.name === item.name);
    const waterTags = [];
    if (fishData?.places1?.includes("海")) waterTags.push("⚓ 海");
    if (fishData?.places1?.includes("川")) waterTags.push("🛶 川");
    if (fishData?.places1?.includes("湖")) waterTags.push("🦆 湖");
    const waterBadge = waterTags.length
      ? `<div class="fish-water-badge">${waterTags
          .map((tag) => `<span class="fish-water-tag">${tag}</span>`)
          .join("")}</div>`
      : "";
    return `<article class="${cardClass}">
      ${waterBadge}${image}
      <div class="cat-fish-name">${name}</div>
      <div class="cat-fish-toggle-row">
        <label class="cat-fish-toggle"><input type="checkbox" class="cat-fish-favorite-checkbox" data-fish-name="${name}" ${isFavorite ? "checked" : ""}>好物❤️</label>
        <label class="cat-fish-toggle"><input type="checkbox" class="cat-fish-picky-checkbox" data-fish-name="${name}" ${isPicky ? "checked" : ""}>偏食🌀</label>
        <label class="cat-fish-toggle"><input type="checkbox" class="cat-fish-exclude-checkbox" data-fish-name="${name}" ${isExcluded ? "checked" : ""}>普通</label>
      </div>
    </article>`;
  }

  return `<article class="${cardClass}">
    ${image}
    <div class="cat-fish-name">${name}</div>
    <div class="cat-fish-toggle-row">
      <label class="cat-fish-toggle"><input type="checkbox" class="dog-food-favorite-checkbox" data-food-name="${name}" ${isFavorite ? "checked" : ""}>好物❤️</label>
      <label class="cat-fish-toggle"><input type="checkbox" class="dog-food-picky-checkbox" data-food-name="${name}" ${isPicky ? "checked" : ""}>偏食🌀</label>
      <label class="cat-fish-toggle"><input type="checkbox" class="dog-food-exclude-checkbox" data-food-name="${name}" ${isExcluded ? "checked" : ""}>普通</label>
    </div>
  </article>`;
}

/** わんこの状態を localStorage に保存する */
function saveDogState() {
  localStorage.setItem(
    PAGE_DOG_STORAGE_KEY,
    JSON.stringify({ activeDogIndex, dogStates, showDogNormalItems }),
  );
}

/** localStorage からわんこの状態を読み込む */
function loadDogState() {
  const raw = localStorage.getItem(PAGE_DOG_STORAGE_KEY);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    const nextStates = createDefaultDogStates();
    if (Array.isArray(parsed.dogStates)) {
      const validFoodNames = new Set(normalDogCandidates.map((f) => f.name));
      parsed.dogStates.slice(0, DOG_SLOT_COUNT).forEach((dog, i) => {
        const defaultState = createDefaultDogState(i);
        const name =
          typeof dog.name === "string"
            ? dog.name.slice(0, 20)
            : defaultState.name;
        const excluded = Array.isArray(dog.excludedFoodNames)
          ? dog.excludedFoodNames.filter((n) => validFoodNames.has(n))
          : [];
        const favorites = Array.isArray(dog.favoriteFoodNames)
          ? dog.favoriteFoodNames.filter((n) => validFoodNames.has(n))
          : [];
        const picky = Array.isArray(dog.pickyFoodNames)
          ? dog.pickyFoodNames
              .filter((n) => validFoodNames.has(n))
              .filter(
                (n) => !new Set(favorites).has(n) && !new Set(excluded).has(n),
              )
          : [];
        nextStates[i] = {
          name,
          excludedFoodNames: excluded,
          favoriteFoodNames: favorites,
          pickyFoodNames: picky,
        };
      });
    }
    dogStates = nextStates;
    if (
      typeof parsed.activeDogIndex === "number" &&
      parsed.activeDogIndex >= 0 &&
      parsed.activeDogIndex < DOG_SLOT_COUNT
    ) {
      activeDogIndex = parsed.activeDogIndex;
    }
    if (typeof parsed.showDogNormalItems === "boolean") {
      showDogNormalItems = parsed.showDogNormalItems;
    } else if (typeof parsed.showDog5ExcludedOnly === "boolean") {
      showDogNormalItems = parsed.showDog5ExcludedOnly;
    }
  } catch {
    // パース失敗時はデフォルト状態を使用
  }
}

/** ページ3（にゃんこ）の状態を localStorage に保存する */
function savePage3State() {
  localStorage.setItem(
    PAGE3_STORAGE_KEY,
    JSON.stringify({
      activeCatIndex,
      showCatNormalItems,
      catStates,
    }),
  );
}

/**
 * localStorage からページ3（にゃんこ）の状態を読み込む。
 * 不正なデータや存在しない魚名は除外し、好物と除外の重複も解消する。
 */
function loadPage3State() {
  const raw = localStorage.getItem(PAGE3_STORAGE_KEY);
  if (!raw) return;

  try {
    const parsed = JSON.parse(raw);
    const nextStates = createDefaultCatStates();
    let migratedDefaultNames = false;

    if (Array.isArray(parsed.catStates)) {
      parsed.catStates.slice(0, CAT_SLOT_COUNT).forEach((cat, index) => {
        const defaultState = createDefaultCatState(index);
        const storedName =
          typeof cat?.name === "string" ? cat.name.trim().slice(0, 20) : "";
        const oldDefaultName = `猫${index + 1}`;
        const isOldDefaultName = storedName === oldDefaultName;
        const name = storedName && !isOldDefaultName ? storedName : defaultState.name;
        if (isOldDefaultName) migratedDefaultNames = true;

        const excludedFishNames = Array.isArray(cat?.excludedFishNames)
          ? cat.excludedFishNames
              .filter((fishName) => typeof fishName === "string")
              .filter((fishName) => normalFishNameSet.has(fishName))
          : [];

        const favoriteFishNames = Array.isArray(cat?.favoriteFishNames)
          ? cat.favoriteFishNames
              .filter((fishName) => typeof fishName === "string")
              .filter((fishName) => normalFishNameSet.has(fishName))
          : [];

        const pickyFishNames = Array.isArray(cat?.pickyFishNames)
          ? cat.pickyFishNames
              .filter((fishName) => typeof fishName === "string")
              .filter((fishName) => normalFishNameSet.has(fishName))
          : [];

        const favoriteSet = new Set(favoriteFishNames);
        const cleanedExcluded = excludedFishNames.filter(
          (fishName) => !favoriteSet.has(fishName),
        );
        // 偏食は好物・除外と重複しないよう除去
        const pickySet = new Set(
          pickyFishNames.filter(
            (fishName) =>
              !favoriteSet.has(fishName) &&
              !new Set(cleanedExcluded).has(fishName),
          ),
        );

        nextStates[index] = {
          name,
          excludedFishNames: [...new Set(cleanedExcluded)],
          favoriteFishNames: [...favoriteSet],
          pickyFishNames: [...pickySet],
        };
      });
    }

    catStates = nextStates;

    if (
      Number.isInteger(parsed.activeCatIndex) &&
      parsed.activeCatIndex >= 0 &&
      parsed.activeCatIndex < CAT_SLOT_COUNT
    ) {
      activeCatIndex = parsed.activeCatIndex;
    }

    if (typeof parsed.showCatNormalItems === "boolean") {
      showCatNormalItems = parsed.showCatNormalItems;
    } else if (typeof parsed.showCat5ExcludedOnly === "boolean") {
      showCatNormalItems = parsed.showCat5ExcludedOnly;
    }

    if (migratedDefaultNames) savePage3State();
  } catch (error) {
    console.warn("ページ3の状態ロードに失敗しました", error);
  }
}

/**
 * 「好物じゃない表示」トグルのUI（テキスト・aria-pressed・クラス）を
 * showCatNormalItems 変数に合わせて更新する。
 */
function updateCat5ExcludedToggleUi() {
  if (!cat5ExcludedToggleWrap || !cat5ExcludedToggle) return;

  cat5ExcludedToggleWrap.classList.add("visible");
  cat5ExcludedToggleWrap.setAttribute("aria-hidden", "false");
  cat5ExcludedToggle.disabled = false;
  cat5ExcludedToggle.classList.remove("is-disabled");
  cat5ExcludedToggle.classList.toggle("active", showCatNormalItems);
  cat5ExcludedToggle.setAttribute("aria-pressed", String(showCatNormalItems));
  cat5ExcludedToggle.textContent = `普通表示 ${showCatNormalItems ? "ON" : "OFF"}`;
}

/** わんこの「普通表示」トグルのUI（テキスト・ aria-pressed ・class）を
 * showDogNormalItems 変数に合わせて更新する。
 */
function updateDog5ExcludedToggleUi() {
  if (!dog5ExcludedToggleWrap || !dog5ExcludedToggle) return;
  dog5ExcludedToggleWrap.classList.add("visible");
  dog5ExcludedToggleWrap.setAttribute("aria-hidden", "false");
  dog5ExcludedToggle.disabled = false;
  dog5ExcludedToggle.classList.remove("is-disabled");
  dog5ExcludedToggle.classList.toggle("active", showDogNormalItems);
  dog5ExcludedToggle.setAttribute("aria-pressed", String(showDogNormalItems));
  dog5ExcludedToggle.textContent = `普通表示 ${showDogNormalItems ? "ON" : "OFF"}`;
}

/** わんこタブのUI（アクティブ状態・ボタンテキスト）と名前入力欄を更新する */
function setAnimalTabLabel(button, species, index) {
  button.replaceChildren(species, document.createElement("br"), String(index + 1));
}

function updateDogTabsUi() {
  if (!dogTabsEl) return;
  dogTabsEl.querySelectorAll(".dog-tab").forEach((btn) => {
    const index = Number(btn.dataset.dogIndex || "0");
    setAnimalTabLabel(btn, "犬", index);
    const isActive = index === activeDogIndex;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
  if (dogNameInput) {
    dogNameInput.value = getActiveDogState().name || "";
  }
  updateDog5ExcludedToggleUi();
}

/**
 * アクティブなわんこの食べ物候補リストを描画する。
 * キーワードフィルターを適用し、好物/偏食/普通チェックボックスつきカードを生成する。
 */
function renderPageDogList() {
  if (!resultPageDog) return;

  const activeState = getActiveDogState();
  const excludedSet = new Set(activeState.excludedFoodNames || []);
  const keyword = dogSearchInput?.value.trim().toLowerCase() || "";

  let visibleFood = normalDogCandidates.filter(
    (food) => showDogNormalItems || !excludedSet.has(food.name),
  );
  if (keyword) {
    visibleFood = visibleFood.filter((food) =>
      food.name.toLowerCase().includes(keyword),
    );
  }

  if (dogVisibleCount) {
    dogVisibleCount.textContent = `候補：${visibleFood.length}個`;
  }

  const candidateCards = visibleFood.map((food) =>
    renderPetCandidateCard(food, "dog", activeState),
  );
  if (window.matchMedia("(orientation: landscape)").matches) {
    resultPageDog.innerHTML = renderPetBookSpreads(
      "dog",
      activeState,
      candidateCards,
      normalDogCandidates,
    );
    return;
  }

  resultPageDog.innerHTML = candidateCards.length
    ? candidateCards.join("")
    : '<p class="cat-empty">表示できる食べ物がありません。</p>';
}

/**
 * 野生動物カードを描画する。
 * 各動物の画像と固定の好物3つをカード形式で表示する。
 */
function renderWildAnimalList() {
  if (!resultPageWild) return;
  if (!wildAnimalData || wildAnimalData.length === 0) {
    resultPageWild.innerHTML = '<p class="cat-empty">データがありません。</p>';
    return;
  }
  const activeEvents = wildAnimalData.filter(
    (a) => a.category === "イベント" && a.eventActive,
  );
  const residents = wildAnimalData.filter((a) => a.category === "常駐");
  const inactiveEvents = wildAnimalData.filter(
    (a) => a.category === "イベント" && !a.eventActive,
  );

  const WEATHER_IMG = {
    晴れ: "img/other/晴れ.png",
    "雨(雪)": "img/other/雨(雪).png",
    虹: "img/other/虹.png",
  };

  const renderCard = (animal, grayed = false) => {
    const favHtml =
      animal.favorites && animal.favorites.length > 0
        ? animal.favorites
            .map((fav) =>
              fav.img
                ? `<span class="food-chip">
                <img class="food-chip-img" src="${fav.img}" alt="${fav.name}" onerror="this.closest('.food-chip').style.display='none'">
                <span class="food-chip-text">${fav.name}</span>
               </span>`
                : `<span class="wild-animal-chip--noimg"><span class="food-chip-text" style="position:static;background:none;color:#5a4320;font-size:0.7rem;padding:0;">${fav.name}</span></span>`,
            )
            .join("")
        : '<p class="wild-animal-no-data">好物は後で追加予定</p>';
    const ALL_WEATHERS = ["晴れ", "雨(雪)", "虹"];
    const favWeatherSet = new Set(animal.favoriteWeather || []);
    const weatherHtml = `<div class="wild-animal-weather-row">
            ${ALL_WEATHERS.map((w) => {
              const isFav = favWeatherSet.has(w);
              return `<span class="food-chip${isFav ? " food-chip--weather-fav" : " food-chip--weather-off"}">
                <img class="food-chip-img" src="${WEATHER_IMG[w]}" alt="${w}" onerror="this.closest('.food-chip').style.display='none'">
                <span class="food-chip-text">${w}</span>
               </span>`;
            }).join("")}
          </div>`;
    const badge =
      animal.category === "イベント"
        ? `<span class="wild-animal-event-badge${grayed ? " ended" : ""}">イベント</span>`
        : "";
    const bookStatus = animal.category === "イベント" ? "イベント" : "常設";
    const habitatCategory = animal.habitatCategory || "—";
    const habitatDetail = animal.habitatDetail || "—";
    return `
    <article class="wild-animal-card${grayed ? " grayed" : ""}">
      ${badge}
      ${animal.img ? `<img class="wild-animal-img" src="${animal.img}" alt="${animal.name}" onerror="this.style.display='none'">` : ""}
      <div class="wild-animal-name-container">
        <div class="wild-animal-name" style="--card-name-length:${Array.from(animal.name).length}">${animal.name}</div>
        <div class="wild-animal-book-status">～${bookStatus}～</div>
      </div>
      <div class="wild-animal-book-details">
        <div class="card-location-group wild-animal-book-section wild-animal-habitat">
          <span class="card-location-heading">生息地域</span>
          <span class="card-location-value">地域区分：${habitatCategory}</span>
          <span class="card-location-value">地域詳細：${habitatDetail}</span>
        </div>
        <div class="card-location-group wild-animal-book-section">
          <span class="card-location-heading">好物</span>
          <div class="wild-animal-favorites">${favHtml}</div>
        </div>
        <div class="card-location-group wild-animal-book-section">
          <span class="card-location-heading">好きな天気</span>
          ${weatherHtml}
        </div>
      </div>
    </article>`;
  };

  const renderSection = (heading, animals, grayed = false, gridClass = "") => {
    if (!animals.length) return "";
    return `
    <div class="wild-animal-section">
      <h3 class="wild-animal-section-heading${grayed ? " ended" : ""}">${heading}</h3>
      <div class="wild-animal-grid${gridClass ? " " + gridClass : ""}">${animals.map((a) => renderCard(a, grayed)).join("")}</div>
    </div>`;
  };

  resultPageWild.innerHTML = [
    renderSection(
      "イベント開催中",
      activeEvents,
      false,
      "wild-animal-grid--resident",
    ),
    renderSection("常駐", residents, false, "wild-animal-grid--resident"),
    renderSection(
      "イベント終了",
      inactiveEvents,
      true,
      "wild-animal-grid--resident",
    ),
  ].join("");
}

/**
 * にゃんこタブのUI（アクティブ状態・ボタンテキスト）と
 * 名前入力欄の値を catStates に合わせて更新する。
 */
function updateCatTabsUi() {
  if (!catTabsEl) return;

  catTabsEl.querySelectorAll(".cat-tab").forEach((btn) => {
    const index = Number(btn.dataset.catIndex || "0");
    setAnimalTabLabel(btn, "猫", index);
    const isActive = index === activeCatIndex;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  if (catNameInput) {
    catNameInput.value = getActiveCatState().name || "";
  }

  updateCat5ExcludedToggleUi();
}

/**
 * アクティブなにゃんこのエサ候補魚リストを描画する。
 * 普通表示ONでは通常候補をすべて表示し、OFFでは「普通」設定の魚を除外する。
 * キーワード・場所・時間・天候フィルターも適用する。
 */
function renderPage3FishList() {
  // （排他ロジックは下部で1回だけ追加されるのでここは不要）
  if (!resultPage3) return;

  const activeState = getActiveCatState();
  const excludedSet = new Set(activeState.excludedFishNames || []);
  const isBookView = window.matchMedia("(orientation: landscape)").matches;
  const visibleFish = normalFishCandidates.filter(
    (fish) => showCatNormalItems || !excludedSet.has(fish.name),
  );

  const keyword = catSearchInput?.value.trim().toLowerCase() || "";
  const catP1 = isBookView ? "" : catPlace1Filter?.value || "";
  const catP2 = isBookView ? "" : catPlace2Filter?.value || "";
  const catTime = isBookView ? "" : catTimeFilter?.value || "";
  const catWeather = isBookView ? "" : catWeatherFilter?.value || "";

  let filteredFish = visibleFish;
  if (keyword)
    filteredFish = filteredFish.filter((fish) =>
      fish.name.toLowerCase().includes(keyword),
    );

  if (catP1 || catP2 || catTime || catWeather) {
    filteredFish = filteredFish.filter((fish) => {
      const fd = fishingCreatures.find((f) => f.name === fish.name);
      if (!fd) return false;
      if (catP1 && !fd.places1?.includes(catP1)) return false;
      if (catP2 && !fd.places2?.includes(catP2)) return false;
      if (catTime && !fd.times?.includes(catTime)) return false;
      if (catWeather) {
        const w = fd.weathers || [];
        if (catWeather === "all_three") {
          const match = ["晴れ", "雨(雪)", "虹"];
          if (w.length !== match.length || !match.every((x) => w.includes(x)))
            return false;
        } else if (catWeather === "rainbow_only") {
          if (w.length !== 1 || w[0] !== "虹") return false;
        } else if (catWeather === "exclude_sunny") {
          const match = ["雨(雪)", "虹"];
          if (w.length !== match.length || !match.every((x) => w.includes(x)))
            return false;
        } else if (catWeather === "exclude_rain") {
          const match = ["晴れ", "虹"];
          if (w.length !== match.length || !match.every((x) => w.includes(x)))
            return false;
        } else if (catWeather === "include_sunny") {
          if (!w.includes("晴れ")) return false;
        } else if (catWeather === "include_rain") {
          if (!w.includes("雨(雪)")) return false;
        } else if (catWeather === "include_rainbow") {
          if (!w.includes("虹")) return false;
        }
      }
      return true;
    });
  }

  if (catVisibleCount) {
    catVisibleCount.textContent = `候補：${filteredFish.length}匹`;
  }

  const candidateCards = filteredFish.map((fish) =>
    renderPetCandidateCard(fish, "cat", activeState),
  );
  if (isBookView) {
    resultPage3.innerHTML = renderPetBookSpreads(
      "cat",
      activeState,
      candidateCards,
      normalFishCandidates,
    );
    return;
  }

  resultPage3.innerHTML = candidateCards.length
    ? candidateCards.join("")
    : '<p class="cat-empty">表示できる魚がありません。</p>';

  // チェックボックスの排他制御・状態保存は initPage3 の change イベント委任ハンドラで行う
}

/**
 * リセット確認ダイアログを表示する。
 * はいを押したら onConfirm を呼び出し、いいえ or オーバーレイ外クリックで閉じる。
 * @param {string} message - 確認メッセージ
 * @param {Function} onConfirm - はいが押されたときに実行する関数
 */
function showResetConfirm(message, onConfirm) {
  const existing = document.getElementById("resetConfirmOverlay");
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = "resetConfirmOverlay";
  overlay.className = "reset-confirm-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.innerHTML = `
    <div class="reset-confirm-modal">
      <div class="reset-confirm-message">${message}</div>
      <div class="reset-confirm-buttons">
        <button class="reset-confirm-yes" type="button">はい</button>
        <button class="reset-confirm-no" type="button">いいえ</button>
      </div>
    </div>
  `;

  const close = () => overlay.remove();
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  overlay.querySelector(".reset-confirm-yes").addEventListener("click", () => {
    close();
    onConfirm();
  });
  overlay.querySelector(".reset-confirm-no").addEventListener("click", close);

  document.body.appendChild(overlay);
  overlay.querySelector(".reset-confirm-yes").focus();
}

/**
 * 魚の出現場所・時間・天候をポップアップダイアログで表示する。
 * オーバーレイ外クリックまたは「閉じる」ボタンで閉じる。
 */
function showFishLocationPopup(fishName, places1, places2, times, weathers) {
  const existing = document.getElementById("fishLocationOverlay");
  if (existing) existing.remove();

  const tagsHtml = (items) =>
    items.map((p) => `<span class="fish-location-tag">${p}</span>`).join("");

  const formatTime = (t) => {
    switch (t) {
      case "00-06":
        return "00:00〜06:00";
      case "06-12":
        return "06:00〜12:00";
      case "12-18":
        return "12:00〜18:00";
      case "18-00":
        return "18:00〜00:00";
      default:
        return t;
    }
  };

  const timesSection =
    times && times.length
      ? `<div class="fish-location-section">
        <div class="fish-location-label">時間：</div>
        <div class="fish-location-tags">${tagsHtml(times.map(formatTime))}</div>
      </div>`
      : "";

  const weathersSection =
    weathers && weathers.length
      ? `<div class="fish-location-section">
        <div class="fish-location-label">天候：</div>
        <div class="fish-location-tags">${tagsHtml(weathers)}</div>
      </div>`
      : "";

  const overlay = document.createElement("div");
  overlay.id = "fishLocationOverlay";
  overlay.className = "fish-location-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.innerHTML = `
    <div class="fish-location-modal">
      <div class="fish-location-title">${fishName}</div>
      <div class="fish-location-section">
        <div class="fish-location-label">地域区分：</div>
        <div class="fish-location-tags">${tagsHtml(places1)}</div>
      </div>
      <div class="fish-location-section">
        <div class="fish-location-label">地域詳細：</div>
        <div class="fish-location-tags">${tagsHtml(places2)}</div>
      </div>
      ${timesSection}
      ${weathersSection}
      <button class="fish-location-close" type="button">閉じる</button>
    </div>
  `;

  const close = () => overlay.remove();
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  overlay
    .querySelector(".fish-location-close")
    .addEventListener("click", close);

  document.body.appendChild(overlay);
}

/**
 * ページ3（にゃんこ）のイベントリスナーを登録し、初回の描画を実行する。
 * タブ切り替え・名前入力・好物/除外チェックボックス・カードタップ（ポップアップ）を管理する。
 */
function initPage3() {
  if (!catTabsEl || !catNameInput || !catResetBtn || !resultPage3) return;

  loadPage3State();
  updateCatTabsUi();
  renderPage3FishList();

  catTabsEl.addEventListener("click", (event) => {
    const target = event.target.closest(".cat-tab");
    if (!target) return;

    const index = Number(target.dataset.catIndex || "0");
    if (!Number.isInteger(index) || index < 0 || index >= CAT_SLOT_COUNT) {
      return;
    }

    activeCatIndex = index;
    updateCatTabsUi();
    renderPage3FishList();
    savePage3State();
  });

  if (cat5ExcludedToggle) {
    cat5ExcludedToggle.addEventListener("click", () => {
      showCatNormalItems = !showCatNormalItems;
      updateCat5ExcludedToggleUi();
      renderPage3FishList();
      savePage3State();
    });
  }

  catNameInput.addEventListener("input", () => {
    const current = getActiveCatState();
    current.name = catNameInput.value.slice(0, 20);
    const profileName = resultPage3.querySelector(".pet-profile-name");
    if (profileName) {
      profileName.textContent = current.name;
      profileName.style.setProperty(
        "--card-name-length",
        String(Math.max(1, Array.from(current.name).length)),
      );
    }
    updateCatTabsUi();
    savePage3State();
  });

  if (catSearchInput) {
    catSearchInput.addEventListener("input", () => {
      renderPage3FishList();
      saveFilterState("animals");
    });
  }

  catResetBtn.addEventListener("click", () => {
    showResetConfirm(
      "このにゃんこをリセットしますか？\n名前と好物などの設定と画像が初期化されます。",
      () => {
        removePetPhoto("cat", activeCatIndex);
        const current = getActiveCatState();
        current.name = `にゃんこ${activeCatIndex + 1}`;
        current.excludedFishNames = [];
        current.favoriteFishNames = [];
        current.pickyFishNames = [];
        if (catNameInput) catNameInput.value = current.name;
        updateCatTabsUi();
        renderPage3FishList();
        savePage3State();
      },
    );
  });

  resultPage3.addEventListener("click", (event) => {
    if (
      handlePetPhotoDeleteClick(
        event,
        "cat",
        activeCatIndex,
        renderPage3FishList,
      )
    ) {
      return;
    }
    if (event.target.closest("label") || event.target.closest("input")) return;
    const card = event.target.closest(".cat-fish-card");
    if (!card) return;
    const fishName = card.querySelector(".cat-fish-name")?.textContent?.trim();
    if (!fishName) return;
    const fishData = fishingCreatures.find((f) => f.name === fishName);
    if (!fishData || !fishData.places1 || !fishData.places2) return;
    showFishLocationPopup(
      fishName,
      fishData.places1,
      fishData.places2,
      fishData.times,
      fishData.weathers,
    );
  });

  resultPage3.addEventListener("change", (event) => {
    const target = event.target;
    if (target.closest?.("input[data-pet-photo-input]")) {
      handlePetPhotoInput(event, "cat", activeCatIndex, renderPage3FishList);
      return;
    }
    if (
      !target.classList.contains("cat-fish-exclude-checkbox") &&
      !target.classList.contains("cat-fish-favorite-checkbox") &&
      !target.classList.contains("cat-fish-picky-checkbox") &&
      !target.classList.contains("cat-fish-unfavorite-checkbox")
    ) {
      return;
    }

    const fishName = target.dataset.fishName;
    if (!fishName) return;

    const current = getActiveCatState();
    const excluded = new Set(current.excludedFishNames || []);
    const favorite = new Set(current.favoriteFishNames || []);
    const picky = new Set(current.pickyFishNames || []);

    if (target.classList.contains("cat-fish-exclude-checkbox")) {
      if (target.checked) {
        excluded.add(fishName);
        favorite.delete(fishName);
        picky.delete(fishName); // 偏食をクリア
      } else {
        excluded.delete(fishName);
      }
    }

    if (target.classList.contains("cat-fish-favorite-checkbox")) {
      if (target.checked) {
        if (favorite.size >= 3) {
          target.checked = false;
          return;
        }
        favorite.add(fishName);
        excluded.delete(fishName);
        picky.delete(fishName); // 偏食をクリア
      } else {
        favorite.delete(fishName);
      }
    }

    // 偏食チェック: 好物・好物じゃないを両方クリアする
    if (target.classList.contains("cat-fish-picky-checkbox")) {
      if (target.checked) {
        favorite.delete(fishName);
        excluded.delete(fishName);
        picky.add(fishName);
      } else {
        picky.delete(fishName);
      }
    }

    if (target.classList.contains("cat-fish-unfavorite-checkbox")) {
      if (target.checked) {
        favorite.delete(fishName);
      }
    }

    current.excludedFishNames = [...excluded];
    current.favoriteFishNames = [...favorite];
    current.pickyFishNames = [...picky];

    updateCat5ExcludedToggleUi();
    renderPage3FishList();
    savePage3State();
    // 好物アイコンを生物図鑑に反映
    filterCreatures();
  });
}

/**
 * わんこページを初期化する。
 * ローカルストレージから状態を復元し、タブ・名前入力・リセット・検索・
 * チェックボックスの排他制御イベントをまとめて登録する。
 */
function initPageDog() {
  if (!dogTabsEl || !dogNameInput || !dogResetBtn || !resultPageDog) return;

  loadDogState();
  updateDogTabsUi();
  renderPageDogList();

  dogTabsEl.addEventListener("click", (event) => {
    const target = event.target.closest(".dog-tab");
    if (!target) return;
    const index = Number(target.dataset.dogIndex || "0");
    if (!Number.isInteger(index) || index < 0 || index >= DOG_SLOT_COUNT)
      return;
    activeDogIndex = index;
    updateDogTabsUi();
    renderPageDogList();
    saveDogState();
  });

  if (dog5ExcludedToggle) {
    dog5ExcludedToggle.addEventListener("click", () => {
      showDogNormalItems = !showDogNormalItems;
      updateDog5ExcludedToggleUi();
      renderPageDogList();
      saveDogState();
    });
  }

  dogNameInput.addEventListener("input", () => {
    const current = getActiveDogState();
    current.name = dogNameInput.value.slice(0, 20);
    const profileName = resultPageDog.querySelector(".pet-profile-name");
    if (profileName) {
      profileName.textContent = current.name;
      profileName.style.setProperty(
        "--card-name-length",
        String(Math.max(1, Array.from(current.name).length)),
      );
    }
    updateDogTabsUi();
    saveDogState();
  });

  if (dogSearchInput) {
    dogSearchInput.addEventListener("input", () => {
      renderPageDogList();
      saveFilterState("animals");
    });
  }

  const resetFilterBtnDog = document.getElementById("resetFilterBtnDog");
  if (resetFilterBtnDog) {
    resetFilterBtnDog.addEventListener("click", () => {
      if (dogSearchInput) dogSearchInput.value = "";
      renderPageDogList();
      saveFilterState("animals");
    });
  }

  dogResetBtn.addEventListener("click", () => {
    showResetConfirm(
      "このわんこをリセットしますか？\n名前と好物などの設定と画像が初期化されます。",
      () => {
        removePetPhoto("dog", activeDogIndex);
        const current = getActiveDogState();
        current.name = `わんこ${activeDogIndex + 1}`;
        current.excludedFoodNames = [];
        current.favoriteFoodNames = [];
        current.pickyFoodNames = [];
        if (dogNameInput) dogNameInput.value = current.name;
        updateDogTabsUi();
        renderPageDogList();
        saveDogState();
      },
    );
  });

  resultPageDog.addEventListener("click", (event) => {
    handlePetPhotoDeleteClick(
      event,
      "dog",
      activeDogIndex,
      renderPageDogList,
    );
  });

  resultPageDog.addEventListener("change", (event) => {
    const target = event.target;
    if (target.closest?.("input[data-pet-photo-input]")) {
      handlePetPhotoInput(event, "dog", activeDogIndex, renderPageDogList);
      return;
    }
    if (
      !target.classList.contains("dog-food-exclude-checkbox") &&
      !target.classList.contains("dog-food-favorite-checkbox") &&
      !target.classList.contains("dog-food-picky-checkbox")
    ) {
      return;
    }

    const foodName = target.dataset.foodName;
    if (!foodName) return;

    const current = getActiveDogState();
    const excluded = new Set(current.excludedFoodNames || []);
    const favorite = new Set(current.favoriteFoodNames || []);
    const picky = new Set(current.pickyFoodNames || []);

    if (target.classList.contains("dog-food-exclude-checkbox")) {
      if (target.checked) {
        excluded.add(foodName);
        favorite.delete(foodName);
        picky.delete(foodName);
      } else {
        excluded.delete(foodName);
      }
    }
    if (target.classList.contains("dog-food-favorite-checkbox")) {
      if (target.checked) {
        if (favorite.size >= 3) {
          target.checked = false;
          return;
        }
        favorite.add(foodName);
        excluded.delete(foodName);
        picky.delete(foodName);
      } else {
        favorite.delete(foodName);
      }
    }
    if (target.classList.contains("dog-food-picky-checkbox")) {
      if (target.checked) {
        favorite.delete(foodName);
        excluded.delete(foodName);
        picky.add(foodName);
      } else {
        picky.delete(foodName);
      }
    }

    current.excludedFoodNames = [...excluded];
    current.favoriteFoodNames = [...favorite];
    current.pickyFoodNames = [...picky];
    updateDog5ExcludedToggleUi();
    renderPageDogList();
    saveDogState();
  });
}

/** 野生動物ページを初期化し、動物カードを描画する */
function initPageWild() {
  renderWildAnimalList();
}

/**
 * 動物ページ（にゃんこ・わんこ）スクロール時の名前バーを初期化する。
 * 名前入力欄が画面上部に見えなくなったとき、画面上部に名前を固定表示する。
 */
function initAnimalStickyNameBar() {
  const bar = document.getElementById("animalStickyNameBar");
  if (!bar) return;

  const catNameRow = document.querySelector("#animalSection-cat .cat-name-row");
  const dogNameRow = document.querySelector("#animalSection-dog .cat-name-row");
  const pageCat = document.getElementById("page-cat");
  const animalTypeSelect = document.getElementById("animalTypeSelect");
  const topNav = document.querySelector(".top-nav");

  // 上部ナビが表示されている場合はその高さ分だけ下に配置する
  function updateBarTop() {
    if (topNav && getComputedStyle(topNav).display !== "none") {
      bar.style.top = topNav.offsetHeight + "px";
    } else {
      bar.style.top = "0";
    }
  }

  updateBarTop();
  window.addEventListener("resize", updateBarTop);

  function getActiveAnimalType() {
    return animalTypeSelect ? animalTypeSelect.value : "cat";
  }

  function getCurrentSlotLabel() {
    const type = getActiveAnimalType();
    if (type === "cat") return `猫${activeCatIndex + 1}`;
    if (type === "dog") return `犬${activeDogIndex + 1}`;
    return "";
  }

  function getAnimalLabel() {
    const type = getActiveAnimalType();
    if (type === "cat") return "🐱";
    if (type === "dog") return "🐶";
    return "";
  }

  // バーの表示を更新する（visible=true のとき選択中の番号を表示）
  function refreshBar(visible) {
    if (!pageCat || !pageCat.classList.contains("active")) {
      bar.hidden = true;
      return;
    }
    const type = getActiveAnimalType();
    if (type === "wild") {
      bar.hidden = true;
      return;
    }
    const slotLabel = getCurrentSlotLabel();
    if (visible && slotLabel) {
      bar.textContent = getAnimalLabel() + " " + slotLabel;
      bar.hidden = false;
    } else {
      bar.hidden = true;
    }
  }

  // どちらの名前行が画面外（上方向）にあるかを追跡する
  let catRowHidden = false;
  let dogRowHidden = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const isAbove =
          !entry.isIntersecting && entry.boundingClientRect.top < 0;
        if (entry.target === catNameRow) catRowHidden = isAbove;
        if (entry.target === dogNameRow) dogRowHidden = isAbove;
      });
      const type = getActiveAnimalType();
      const shouldShow =
        (type === "cat" && catRowHidden) || (type === "dog" && dogRowHidden);
      refreshBar(shouldShow);
    },
    { threshold: 0 },
  );

  if (catNameRow) observer.observe(catNameRow);
  if (dogNameRow) observer.observe(dogNameRow);

  // タブ切り替え時にバーのテキストを更新
  document.getElementById("catTabs")?.addEventListener("click", () => {
    if (!bar.hidden) refreshBar(catRowHidden);
  });
  document.getElementById("dogTabs")?.addEventListener("click", () => {
    if (!bar.hidden) refreshBar(dogRowHidden);
  });

  // 動物タイプ切り替え時にバーを再評価
  animalTypeSelect?.addEventListener("change", () => {
    const type = getActiveAnimalType();
    const shouldShow =
      (type === "cat" && catRowHidden) || (type === "dog" && dogRowHidden);
    refreshBar(shouldShow);
  });
}

// =======================
// イベント登録
// =======================

// ページ1フィルター要素の変更イベントをまとめて登録する。
// 趣味・場所1・シーズンが変わる場合はプルダウン再構築も実施する。
[
  bioLevelFishInput,
  bioLevelInsectInput,
  bioLevelBirdInput,
  seasonFilter,
  hobbyFilter,
  place1Filter,
  place2Filter,
  timeFilter,
  weatherFilter,
  fishSubFilter,
].forEach((el) =>
  el.addEventListener("change", () => {
    if (el === hobbyFilter) {
     switchPortraitFilterBook(
       getCreatureFilterBookKey(hobbyFilter.value),
       "hobbyFilter",
     );
      updatePlace1Options();
      updatePlace2Options();
      updateFishSubFilterVisibility();
    } else if (el === fishSubFilter) {
      // サブフィルター変更時は追加処理なし
    } else if (el === place1Filter) {
      updatePlace2Options();
    } else if (el === seasonFilter) {
      const isOther = seasonFilter.value === "otherevent";
      eventnameFilter.style.visibility = isOther ? "visible" : "hidden";
      if (!isOther) eventnameFilter.value = "";
      updatePlace2Options();
    }
    filterCreatures();
  }),
);
eventnameFilter.addEventListener("change", filterCreatures);
searchInput.addEventListener("input", filterCreatures);

function getBioSearchSuggestionNames() {
  const isLandscape = zukanLandscapeQuery.matches;
  const hobby = isLandscape
    ? getActiveBookHobby()
    : hobbyFilter?.value || "";
  if (isLandscape && !hobby) return [];
  return creatures
    .filter(
      (creature) =>
        creature.hobby !== "海洋清掃" &&
        (!hobby || creature.hobby === hobby),
    )
    .map((creature) => creature.name);
}

function getPage2SearchSuggestionNames() {
  const isLandscape = zukanLandscapeQuery.matches;
  const primary = isLandscape
    ? getActiveBookHobby()
    : hobbyFilterPage2?.value || "";
  return page2Creatures
    .filter((item) => {
      if (primary === "園芸") return isPage2Gardening(item);
      if (primary === "料理") return isPage2Cooking(item);
      if (primary === "採取・販売") return isPage2StoreIngredient(item);
      return true;
    })
    .map((item) => item.name);
}

function getCookingIngredientSuggestionNames() {
  return page2Creatures
    .filter(isPage2Cooking)
    .flatMap((item) =>
      Array.isArray(item.food) ? item.food.slice(0, 4) : [],
    );
}

function setupNameSearchSuggestions(input, list, getNames) {
  if (!input || !list) return;

  let activeIndex = -1;
  const close = () => {
    list.hidden = true;
    while (list.firstChild) list.removeChild(list.firstChild);
    activeIndex = -1;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
  };
  const setActive = (index) => {
    const options = Array.from(
      list.querySelectorAll(".search-suggestion-option"),
    );
    if (!options.length) return;
    activeIndex = (index + options.length) % options.length;
    options.forEach((option, optionIndex) => {
      option.setAttribute(
        "aria-selected",
        String(optionIndex === activeIndex),
      );
    });
    input.setAttribute("aria-activedescendant", options[activeIndex].id);
  };
  const update = () => {
    const keyword = normalizeKanaForSearch(input.value.trim());
    const seen = new Set();
    const names = keyword
      ? getNames()
          .filter((name) => {
            if (typeof name !== "string" || seen.has(name)) return false;
            seen.add(name);
            const normalizedName = normalizeKanaForSearch(name);
            return (
              normalizedName.includes(keyword) &&
              normalizedName !== keyword
            );
          })
          .sort((a, b) =>
            normalizeKanaForSearch(a).localeCompare(
              normalizeKanaForSearch(b),
              "ja",
            ),
          )
          .slice(0, 6)
      : [];
    close();
    if (!names.length) return;

    names.forEach((name, index) => {
      const option = document.createElement("button");
      option.type = "button";
      option.id = `${input.id}-suggestion-${index}`;
      option.className = "search-suggestion-option";
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", "false");
      option.textContent = name;
      option.addEventListener("click", () => {
        input.value = name;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        close();
        input.focus();
      });
      list.appendChild(option);
    });
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
  };

  input.setAttribute("role", "combobox");
  input.setAttribute("aria-autocomplete", "list");
  input.setAttribute("aria-controls", list.id);
  input.setAttribute("aria-expanded", "false");
  input.addEventListener("input", update);
  input.addEventListener("focus", update);
  zukanLandscapeQuery.addEventListener("change", update);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      close();
      return;
    }
    if (list.hidden) return;
    const optionCount = list.querySelectorAll(
      ".search-suggestion-option",
    ).length;
    if (!optionCount) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const nextIndex =
        event.key === "ArrowDown"
          ? activeIndex + 1
          : activeIndex <= 0
            ? optionCount - 1
            : activeIndex - 1;
      setActive(nextIndex);
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      list.querySelector(`#${input.id}-suggestion-${activeIndex}`)?.click();
    }
  });
  document.addEventListener("pointerdown", (event) => {
    const wrap = input.closest(".search-input-wrap");
    if (wrap && !wrap.contains(event.target)) close();
  });
}

setupNameSearchSuggestions(
  searchInput,
  searchSuggestions,
  getBioSearchSuggestionNames,
);
setupNameSearchSuggestions(
  searchInputPage2,
  document.getElementById("page2SearchSuggestions"),
  getPage2SearchSuggestionNames,
);
setupNameSearchSuggestions(
  ingredientSearchInputPage2,
  document.getElementById("ingredientSearchSuggestionsPage2"),
  getCookingIngredientSuggestionNames,
);
setupNameSearchSuggestions(
  catSearchInput,
  document.getElementById("catSearchSuggestions"),
  () => normalFishCandidates.map((fish) => fish.name),
);
setupNameSearchSuggestions(
  dogSearchInput,
  document.getElementById("dogSearchSuggestions"),
  () => normalDogCandidates.map((food) => food.name),
);
setupNameSearchSuggestions(
  searchInputShell,
  document.getElementById("shellSearchSuggestions"),
  () => oceanCleaningCreatures.map((creature) => creature.name),
);

// =======================
// 初期セットアップ
// =======================

/**
 * 野鳥観察クリーチャーの rarityData を正規化する。
 * 星2データがなく星1データのみの場合、星2 = 星1 × 4 として設定する。
 */
function normalizeBirdRarityData() {
  creatures.forEach((c) => {
    if (c.hobby === "野鳥観察") {
      const star2 = c.rarityData.find((r) => r.star === 2);
      const star1 = c.rarityData.find((r) => r.star === 1);
      if (!star2 && star1) {
        c.rarityData = [{ star: 2, price: Math.floor(star1.price * 4) }];
      }
    }
  });
}

// =======================
// ページ4（テスト：行動アドバイザー）
// =======================

/**
 * おすすめ図鑑（ページ4）を初期化する。
 * 目的・趣味・シーズン・環境条件に応じて未達項目を表示する。
 */
function initPageTest() {
  const STORAGE_KEY_TEST = "heartpia-test-settings-v1";
  const testPageEl = document.getElementById("page-test");
  const testResultEl = document.getElementById("testResult");
  const testResetButtonEl = document.getElementById("resetFilterBtnTest");
  const testPlace1El = document.getElementById("testPlace1");
  const testPlace2El = document.getElementById("testPlace2");
  const testTimeEl = document.getElementById("testTime");
  const testWeatherEl = document.getElementById("testWeather");
  const testGoalSelectEl = document.getElementById("testGoalSelect");
  const testSortSelectEl = document.getElementById("testSortSelect");
  const testHobbySelectEl = document.getElementById("testHobbySelect");
  const testSeasonSelectEl = document.getElementById("testSeasonSelect");
  const testEventSelectEl = document.getElementById("testEventSelect");
  if (
    !testPageEl ||
    !testResultEl ||
    !testPlace1El ||
    !testPlace2El ||
    !testTimeEl ||
    !testWeatherEl ||
    !testGoalSelectEl ||
    !testSortSelectEl ||
    !testHobbySelectEl ||
    !testSeasonSelectEl ||
    !testEventSelectEl
  )
    return;

  let selectedGoal = testGoalSelectEl.value || "collect";
  function syncTestEmptyState() {
    testPageEl.classList.toggle("recommend-empty", !selectedGoal);
    document.documentElement.classList.toggle(
      "recommend-empty",
      !selectedGoal,
    );
  }

  const ALL_HOBBIES = [
    "釣り",
    "虫捕り",
    "野鳥観察",
    "園芸",
    "料理",
    "海洋清掃",
  ];
  const enabledHobbies = new Set(ALL_HOBBIES);
  function syncEnabledHobbies() {
    enabledHobbies.clear();
    const selectedHobby = testHobbySelectEl.value;
    (selectedHobby ? [selectedHobby] : ALL_HOBBIES).forEach((hobby) =>
      enabledHobbies.add(hobby),
    );
  }

  function getRecommendationItemsForHobby(hobby = testHobbySelectEl.value) {
    if (hobby === "園芸")
      return page2Creatures.filter((item) => isPage2Gardening(item));
    if (hobby === "料理")
      return page2Creatures.filter(
        (item) => isPage2Cooking(item) && !isPage2StoreIngredient(item),
      );
    return creatures.filter((item) => item.hobby === hobby);
  }

  function syncTestEventFilter() {
    const isOtherEvent = testSeasonSelectEl.value === "otherevent";
    testEventSelectEl.hidden = !isOtherEvent;
    if (!isOtherEvent) testEventSelectEl.value = "";
  }

  function buildTestSeasonOptions() {
    const currentSeason = testSeasonSelectEl.value;
    const currentEvent = testEventSelectEl.value;
    const items = getRecommendationItemsForHobby();
    const seasons = new Set(
      items.flatMap((item) => {
        const season = item.season ?? "normal";
        return Array.isArray(season) ? season : [season];
      }),
    );
    const regularPriority = ["normal", "snowseason", "whaleseason"];
    const festivalPriority = [
      "dreamlightfes",
      "blockfes",
      "primitivefes",
      "yuyaNoShukai",
    ];
    const options = [
      ...regularPriority.filter((season) => seasons.has(season)),
      ...festivalPriority.filter((season) => seasons.has(season)),
      ...(seasons.has("otherevent") ? ["otherevent"] : []),
    ];

    testSeasonSelectEl.innerHTML = '<option value="">すべて</option>';
    options.forEach((season) => {
      const option = document.createElement("option");
      option.value = season;
      option.textContent =
        (season === "normal" ? "通常のみ" : SEASON_LABELS[season] || season) +
        (ACTIVE_SEASONS.has(season) ? " 🔥" : "");
      testSeasonSelectEl.appendChild(option);
    });
    testSeasonSelectEl.value = options.includes(currentSeason)
      ? currentSeason
      : "";

    const eventNames = [
      ...new Set(
        items
          .filter((item) => isOtherEvent(item.season))
          .map((item) => item.eventname)
          .filter(Boolean),
      ),
    ];
    testEventSelectEl.innerHTML = '<option value="">すべて</option>';
    eventNames.forEach((name) => {
      const option = document.createElement("option");
      option.value = name;
      option.textContent =
        name + (ACTIVE_EVENT_NAMES.has(name) ? " 🔥" : "");
      testEventSelectEl.appendChild(option);
    });
    testEventSelectEl.value = eventNames.includes(currentEvent)
      ? currentEvent
      : "";
    syncTestEventFilter();
  }

  function matchesTestSeason(item) {
    const selectedSeason = testSeasonSelectEl.value;
    if (!selectedSeason) return true;

    const itemSeason = item.season ?? "normal";
    if (selectedSeason === "normal")
      return itemSeason === "normal" || isMultiSeasonNormal(itemSeason);
    if (isRegularSeason(selectedSeason) || isFestivalSeason(selectedSeason)) {
      return getPrimarySeasonValue(itemSeason) === selectedSeason;
    }
    if (isOtherEvent(selectedSeason)) {
      return (
        isOtherEvent(itemSeason) &&
        (!testEventSelectEl.value ||
          item.eventname === testEventSelectEl.value)
      );
    }
    return true;
  }

  // 場所1プルダウンを初期化（全シーズンの生物）
  function buildTestPlace1Options() {
    const places = new Set();
    creatures.forEach((c) => c.places1?.forEach((p) => places.add(p)));
    const allPlace1Keys = [
      ...ALL_PLACE1_MAIN.map(({ key }) => key),
      ...Object.keys(WATER_PLACE_ICONS),
    ];
    allPlace1Keys.forEach((key) => {
      if (!places.has(key)) return;
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = key;
      testPlace1El.appendChild(opt);
    });
  }

  // 場所2プルダウンを場所1に合わせて更新
  function buildTestPlace2Options(selectedPlace1) {
    const prevValue = testPlace2El.value;
    while (testPlace2El.options.length > 1) testPlace2El.remove(1);
    const places = new Set();
    creatures
      .filter((c) => !selectedPlace1 || c.places1?.includes(selectedPlace1))
      .forEach((c) => c.places2?.forEach((p) => places.add(p)));
    if (selectedPlace1) {
      const excluded = place1ToExcludedPlace2Map[selectedPlace1] || [];
      excluded.forEach((p) => places.delete(p));
    }
    const priorityOrder2 = [
      "コジカ塔",
      "不思議な松林",
      "ジャンプステージ",
      "森の島",
      "遺跡",
      "火山湖",
      "温泉",
      "石海岸の崖",
      "クジラ山",
      "風車の花畑",
      "パープルビーチ",
      "灯台",
      "波止場",
      "漁村広場",
      "漁村東桟橋",
      "巨木の川",
      "静川",
      "霞川",
      "浅水川",
      "郊外の湖",
      "森の湖",
      "温泉山の湖",
      "草原の湖",
      "東海",
      "旧海",
      "クジラ海",
      "そよ風の海",
      "「海釣り」",
      "「虫コイコイ」",
      "虫寄せ装置",
      "「巣ごもり」",
      "ブランクの頭",
      "「海洋清掃」",
    ];
    const sorted = priorityOrder2.filter((p) => places.has(p));
    sorted.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p;
      opt.textContent = p;
      testPlace2El.appendChild(opt);
    });
    testPlace2El.value = Array.from(testPlace2El.options).some(
      (o) => o.value === prevValue,
    )
      ? prevValue
      : "";
  }

  // localStorage 読み込み
  function loadTestSettings() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY_TEST) || "{}");
      if (s.place1) {
        testPlace1El.value = s.place1;
        buildTestPlace2Options(s.place1);
      }
      if (s.place2) testPlace2El.value = s.place2;
      if (s.time) testTimeEl.value = s.time;
      if (s.weather) testWeatherEl.value = s.weather;
      if (
        s.goal &&
        Array.from(testGoalSelectEl.options).some(
          (option) => option.value === s.goal && !option.disabled,
        )
      ) {
        testGoalSelectEl.value = s.goal;
        selectedGoal = s.goal;
      }
      if (
        s.sort &&
        Array.from(testSortSelectEl.options).some(
          (option) => option.value === s.sort,
        )
      ) {
        testSortSelectEl.value = s.sort;
      }
      if (Array.isArray(s.hobbies)) {
        const savedHobbies = s.hobbies.filter((hobby) =>
          ALL_HOBBIES.includes(hobby),
        );
        if (savedHobbies.length === 1) {
          testHobbySelectEl.value = savedHobbies[0];
        }
      }
      if (
        typeof s.hobby === "string" &&
        Array.from(testHobbySelectEl.options).some(
          (option) => option.value === s.hobby,
        )
      ) {
        testHobbySelectEl.value = s.hobby;
      }
      buildTestSeasonOptions();
      if (
        typeof s.season === "string" &&
        Array.from(testSeasonSelectEl.options).some(
          (option) => option.value === s.season,
        )
      ) {
        testSeasonSelectEl.value = s.season;
      }
      if (
        typeof s.event === "string" &&
        Array.from(testEventSelectEl.options).some(
          (option) => option.value === s.event,
        )
      ) {
        testEventSelectEl.value = s.event;
      }
      syncTestEventFilter();
      syncEnabledHobbies();
    } catch (e) {}
  }

  // localStorage 保存
  function saveTestSettings() {
    localStorage.setItem(
      STORAGE_KEY_TEST,
      JSON.stringify({
        place1: testPlace1El.value,
        place2: testPlace2El.value,
        time: testTimeEl.value,
        weather: testWeatherEl.value,
        goal: selectedGoal || "",
        sort: testSortSelectEl.value,
        hobby: testHobbySelectEl.value,
        season: testSeasonSelectEl.value,
        event: testEventSelectEl.value,
        hobbies: [...enabledHobbies],
      }),
    );
  }

  testHobbySelectEl.addEventListener("change", () => {
    buildTestSeasonOptions();
    syncEnabledHobbies();
    saveTestSettings();
    if (selectedGoal) renderTestResults();
  });

  testSeasonSelectEl.addEventListener("change", () => {
    syncTestEventFilter();
    saveTestSettings();
    if (selectedGoal) renderTestResults();
  });

  testEventSelectEl.addEventListener("change", () => {
    saveTestSettings();
    if (selectedGoal) renderTestResults();
  });

  testSortSelectEl.addEventListener("change", () => {
    saveTestSettings();
    if (selectedGoal) renderTestResults();
  });

  testGoalSelectEl.addEventListener("change", () => {
    selectedGoal = testGoalSelectEl.value || null;
    syncTestEmptyState();
    if (selectedGoal) {
      saveTestSettings();
      renderTestResults();
    } else {
      testResultEl.innerHTML =
        '<p class="test-placeholder">目的を選ぶと提案が表示されます。</p>';
      if (recommendPage2El) recommendPage2El.innerHTML = "";
      saveTestSettings();
    }
  });

  document.addEventListener("heartpia:bookchange", () => {
    if (document.documentElement.dataset.activeBookId !== "recommendations")
      return;
    if (selectedGoal) renderTestResults();
    else syncTestEmptyState();
  });

  testResetButtonEl?.addEventListener("click", () => {
    testGoalSelectEl.value = "collect";
    testSortSelectEl.value = "catalog";
    testHobbySelectEl.value = testHobbySelectEl.options[0]?.value || "";
    buildTestSeasonOptions();
    testSeasonSelectEl.value = "";
    testEventSelectEl.value = "";
    syncTestEventFilter();
    testPlace1El.value = "";
    buildTestPlace2Options("");
    testPlace2El.value = "";
    testTimeEl.value = "";
    testWeatherEl.value = "";
    syncEnabledHobbies();
    testGoalSelectEl.dispatchEvent(new Event("change", { bubbles: true }));
  });

  // place1変更でplace2を更新
  testPlace1El.addEventListener("change", () => {
    buildTestPlace2Options(testPlace1El.value);
    saveTestSettings();
    if (selectedGoal) renderTestResults();
  });

  // 状況変更時に再描画・保存
  [
    testPlace2El,
    testTimeEl,
    testWeatherEl,
  ].forEach((el) => {
    el.addEventListener("change", () => {
      saveTestSettings();
      if (selectedGoal) renderTestResults();
    });
  });

  buildTestPlace1Options();
  buildTestPlace2Options("");
  loadTestSettings();
  syncTestEmptyState();
  if (selectedGoal) renderTestResults();

  // ★5売値を計算
  function getStar5Price(c) {
    if (!Array.isArray(c.rarityData) || c.rarityData.length === 0) return 0;
    if (c.hobby === "野鳥観察") {
      const s2 = c.rarityData.find((r) => r.star === 2);
      const s1 = c.rarityData.find((r) => r.star === 1);
      const base = s2?.price ?? (s1 ? s1.price * 4 : 0);
      return base * 8;
    }
    const s1 = c.rarityData.find((r) => r.star === 1);
    return s1 ? Math.floor(s1.price * 8) : 0;
  }

  // ★1売値を計算（現実的な稼ぎの基準）
  function getStar1Price(c) {
    if (!Array.isArray(c.rarityData) || c.rarityData.length === 0) return 0;
    if (c.hobby === "野鳥観察") {
      // 野鳥は★2が取れる前提（★1の4倍）
      const s2 = c.rarityData.find((r) => r.star === 2);
      const s1 = c.rarityData.find((r) => r.star === 1);
      return s2?.price ?? (s1 ? s1.price * 4 : 0);
    }
    const s1 = c.rarityData.find((r) => r.star === 1);
    return s1?.price ?? 0;
  }

  // ★2換算売値を計算（ランキング表示用）
  function getStar2Price(c) {
    if (!Array.isArray(c.rarityData) || c.rarityData.length === 0) return 0;
    if (c.hobby === "野鳥観察") {
      const s2 = c.rarityData.find((r) => r.star === 2);
      const s1 = c.rarityData.find((r) => r.star === 1);
      return s2?.price ?? (s1 ? s1.price * 4 : 0);
    }
    const s1 = c.rarityData.find((r) => r.star === 1);
    return s1 ? Math.floor(s1.price * 1.5) : 0;
  }

  // 状況フィルター
  function getRecommendationHobbyLevels() {
    return {
      釣り: getBookHobbyLevel("fish", "bioLevelFish", bioLevelFishInput),
      虫捕り: getBookHobbyLevel(
        "insect",
        "bioLevelInsect",
        bioLevelInsectInput,
      ),
      野鳥観察: getBookHobbyLevel("bird", "bioLevelBird", bioLevelBirdInput),
      海洋清掃: getBookHobbyLevel(
        "cleaning",
        "bioLevelShell",
        bioLevelShellInput,
      ),
    };
  }

  function getFilteredCreatures(levels) {
    const place1 = testPlace1El.value;
    const place2 = testPlace2El.value;
    const time = testTimeEl.value;
    const weather = testWeatherEl.value;
    return creatures.filter((c) => {
      if (!matchesTestSeason(c)) return false;
      if (c.level > (levels[c.hobby] ?? 1)) return false;
      if (place1 && !c.places1?.includes(place1)) return false;
      if (place2 && !c.places2?.includes(place2)) return false;
      if (time && !c.times?.includes(time)) return false;
      if (weather) {
        const w = c.weathers || [];
        if (weather === "all_three") {
          const match = ["晴れ", "雨(雪)", "虹"];
          if (w.length !== match.length || !match.every((x) => w.includes(x)))
            return false;
        } else if (weather === "rainbow_only") {
          if (!(w.length === 1 && w[0] === "虹")) return false;
        } else if (weather === "exclude_sunny") {
          const match = ["雨(雪)", "虹"];
          if (w.length !== match.length || !match.every((x) => w.includes(x)))
            return false;
        } else if (weather === "exclude_rain") {
          const match = ["晴れ", "虹"];
          if (w.length !== match.length || !match.every((x) => w.includes(x)))
            return false;
        } else if (weather === "include_sunny") {
          if (!w.includes("晴れ")) return false;
        } else if (weather === "include_rain") {
          if (!w.includes("雨(雪)")) return false;
        } else if (weather === "include_rainbow") {
          if (!w.includes("虹")) return false;
        }
      }
      return true;
    });
  }

  // 数値をG表記にフォーマット
  function fmt(n) {
    return n > 0 ? `${n.toLocaleString()}G` : "";
  }

  // 状況テキストを組み立て
  function buildSituationText() {
    const timeLabels = {
      "00-06": "深夜(0〜6時)",
      "06-12": "午前(6〜12時)",
      "12-18": "午後(12〜18時)",
      "18-00": "夜(18〜0時)",
    };
    const weatherLabels = {
      all_three: "晴れ , 雨(雪) , 虹",
      exclude_sunny: "雨(雪) , 虹",
      exclude_rain: "晴れ , 虹",
      rainbow_only: "虹のみ",
      include_sunny: "今 晴れ",
      include_rain: "今 雨or雪",
      include_rainbow: "今 虹",
    };
    const parts = [];
    if (testTimeEl.value)
      parts.push(timeLabels[testTimeEl.value] || testTimeEl.value);
    if (testWeatherEl.value)
      parts.push(weatherLabels[testWeatherEl.value] || testWeatherEl.value);
    return parts.length ? parts.join(" / ") : "全時間・全天候";
  }

  // ホビー別チップ色クラスを返す
  function getChipColorClass(c) {
    if (c.hobby === "釣り") return "chip-fishing";
    if (c.hobby === "虫捕り") return "chip-insect";
    if (c.hobby === "野鳥観察") return "chip-bird";
    if (c.hobby === "海洋清掃") return "chip-shell";
    if (isPage2Gardening(c)) return "chip-gardening";
    if (isPage2StoreIngredient(c)) return "chip-ingredient";
    return "chip-cooking";
  }

  // チップ1件を描画
  function renderChip(c, priceLabel, extraClass = "") {
    const colorClass = getChipColorClass(c);
    const badges = [];
    if (c.acquired)
      badges.push(
        '<span class="test-badge test-badge--acquired" title="獲得済">📖</span>',
      );
    if (c.fiveStar)
      badges.push(
        '<span class="test-badge test-badge--star5" title="★5済">⭐</span>',
      );
    if (c.master)
      badges.push(
        '<span class="test-badge test-badge--master" title="マスター">\u{1F3C6}</span>',
      );
    const imgTag = c.img
      ? `<img class="test-chip-img" src="${c.img}" alt="" onerror="this.style.display='none'">`
      : "";
    const hobbyLabel = Array.isArray(c.hobby) ? c.hobby.join("-") : c.hobby;
    const hobbyKey = Array.isArray(c.hobby) ? c.hobby[0] : c.hobby;
    return (
      `<div class="test-chip ${colorClass}${extraClass ? " " + extraClass : ""}" data-item-name="${c.name}" data-item-hobby="${hobbyKey}">` +
      imgTag +
      `<div class="test-chip-body">` +
      `<span class="test-chip-name">${c.name}</span>` +
      `<span class="test-chip-hobby">${hobbyLabel}</span>` +
      (priceLabel ? `<span class="test-chip-price">${priceLabel}</span>` : "") +
      (badges.length
        ? `<div class="test-chip-badges">${badges.join("")}</div>`
        : "") +
      `</div></div>`
    );
  }

  // チップグリッドを描画
  function renderChips(items, priceFn, emptyText) {
    if (items.length === 0)
      return `<p class="test-empty">${emptyText ?? "該当する生き物がいません。"}</p>`;
    return `<div class="test-chips">${items.map((c) => renderChip(c, priceFn ? priceFn(c) : "")).join("")}</div>`;
  }

  // セクション1件を描画
  function renderSection(title, content) {
    return `<div class="test-section"><h3 class="test-section-title">${title}</h3>${content}</div>`;
  }

  // 結果全体を描画
  function renderTestResults() {
    if (!selectedGoal) return;
    const hobbyLevels = getRecommendationHobbyLevels();
    const filtered = getFilteredCreatures(hobbyLevels).filter((c) =>
      enabledHobbies.has(c.hobby),
    );

    // ── 動的レアリティスコア ──
    // 天候パターン別の体数を集計し重みとする（生き物が増えるほど自動的に重みが変わる）。
    // 天候は希少性をより強調するため ×1.5 倍。
    // 時間は各スロットに固定重みを与える: 00-06（深夜帯）= 1、それ以外 = 2。
    // 野鳥観察は双眼鏡が必要で観察難易度が高いため +3 のボーナス。
    // ★5天候ボーナス: star5Weathersが存在し、かつ現在の天候フィルターにマッチする場合 +5。
    // ★5時間ボーナス: star5Timesが存在し、かつ現在の時間フィルターにマッチする場合 +3。
    // スコアが大きい（負が小さい）ほど希少として上位に表示される。
    const _normalCreatures = creatures.filter((c) => c.season === "normal");
    const _weatherWeight = {};
    _normalCreatures.forEach((c) => {
      const k = (c.weathers || []).slice().sort().join("+");
      _weatherWeight[k] = (_weatherWeight[k] || 0) + 1;
    });
    // 天候フィルター値 → 実際に有効な天候セット
    const _getActiveWeathers = (wf) => {
      const map = {
        all_three: ["晴れ", "雨(雪)", "虹"],
        rainbow_only: ["虹"],
        exclude_sunny: ["雨(雪)", "虹"],
        exclude_rain: ["晴れ", "虹"],
        include_sunny: ["晴れ"],
        include_rain: ["雨(雪)"],
        include_rainbow: ["虹"],
      };
      return new Set(wf && map[wf] ? map[wf] : ["晴れ", "雨(雪)", "虹"]);
    };
    const _activeWeathers = _getActiveWeathers(testWeatherEl.value);
    const _currentTime = testTimeEl.value;
    // 「今」天候フィルターが選ばれている場合の実天候
    const _nowWeatherMap = {
      include_sunny: "晴れ",
      include_rain: "雨(雪)",
      include_rainbow: "虹",
    };
    const _nowWeather = _nowWeatherMap[testWeatherEl.value] || null;
    // 「今」天候フィルター時に、現在の天気で☄5が狙えるか判定
    // star5Weathersが未定義(駚起、虫等)または空配列(未確認)は常にtrue
    const canStar5Now = (c) => {
      const s5w = c.star5Weathers;
      if (!s5w) return true;
      if (!_nowWeather) return true;
      if (s5w.length === 0) return true;
      return s5w.includes(_nowWeather);
    };
    const calcRarityScore = (c) => {
      const wk = (c.weathers || []).slice().sort().join("+");
      const ws = _weatherWeight[wk] || 0;
      const ts = (c.times || []).reduce(
        (sum, t) => sum + (t.startsWith("00") ? 1 : 2),
        0,
      );
      const hobbyBonus = c.hobby === "野鳥観察" ? 3 : 0;
      // 「今〇〇」フィルター選択時のみ★5ボーナスを加算（それ以外は通常評価）
      const isNowFilter = !!_nowWeather;
      const s5w = c.star5Weathers || [];
      const weatherBonus =
        isNowFilter && s5w.length > 0
          ? s5w.includes(_nowWeather)
            ? 30
            : 0
          : 0;
      const s5t = c.star5Times || [];
      const timeBonus =
        isNowFilter &&
        s5t.length > 0 &&
        _currentTime &&
        s5t.includes(_currentTime)
          ? 15
          : 0;
      return -(ws * 1.5 + ts - hobbyBonus - weatherBonus - timeBonus);
    };
    // マスター用：★5ボーナスなしの通常評価
    const calcRarityScoreBase = (c) => {
      const wk = (c.weathers || []).slice().sort().join("+");
      const ws = _weatherWeight[wk] || 0;
      const ts = (c.times || []).reduce(
        (sum, t) => sum + (t.startsWith("00") ? 1 : 2),
        0,
      );
      const hobbyBonus = c.hobby === "野鳥観察" ? 3 : 0;
      return -(ws * 1.5 + ts - hobbyBonus);
    };
    const fishLevel = hobbyLevels.釣り;
    const insectLevel = hobbyLevels.虫捕り;
    const birdLevel = hobbyLevels.野鳥観察;
    const cleaningLevel = hobbyLevels.海洋清掃;
    const gardenLevel = getBookHobbyLevel(
      "gardening",
      "userLevelGardenPage2",
      userLevelGardenPage2Input,
    );
    const cookingLevel = getBookHobbyLevel(
      "cooking",
      "userLevelCookingPage2",
      userLevelCookingPage2Input,
    );
    const creatureLvls = {
      釣り: fishLevel,
      虫捕り: insectLevel,
      野鳥観察: birdLevel,
      海洋清掃: cleaningLevel,
    };
    const situationText = buildSituationText();
    let html = "";

    // 園芸・料理（通常種・趣味Lv以下）※販売食材は除外
    const filteredPage2 = page2Creatures.filter(
      (item) =>
        matchesTestSeason(item) &&
        !isPage2StoreIngredient(item) &&
        (isPage2Gardening(item)
          ? enabledHobbies.has("園芸") &&
            (item.level ?? 1) <= gardenLevel
          : enabledHobbies.has("料理") &&
            (item.level ?? 1) <= cookingLevel),
    );

    const getRecommendationDifficulty = (item) =>
      isPage2Gardening(item) || isPage2Cooking(item)
        ? Number(item.level) || 1
        : calcRarityScoreBase(item);
    function sortRecommendationItems(items) {
      const sortMode = testSortSelectEl.value;
      if (sortMode === "catalog") return items;
      const direction = sortMode === "easy" ? 1 : -1;
      return items
        .map((item, index) => ({ item, index }))
        .sort((a, b) => {
          const difference =
            getRecommendationDifficulty(a.item) -
            getRecommendationDifficulty(b.item);
          return difference === 0
            ? a.index - b.index
            : difference * direction;
        })
        .map(({ item }) => item);
    }

    // ── 目的別アドバイス ──
    if (["collect", "star5", "master"].includes(selectedGoal)) {
      const excludedFoodNames = new Set([
        "不気味な食べ物",
        "不気味な飲み物",
      ]);
      let items;

      if (selectedGoal === "collect") {
        items = [...filtered, ...filteredPage2].filter((item) => !item.acquired);
      } else if (selectedGoal === "star5") {
        items = [
          ...filtered.filter(
            (item) =>
              !item.fiveStar &&
              !item.noStar &&
              canStar5Now(item) &&
              !item.noStar5Data &&
              !excludedFoodNames.has(item.name),
          ),
          ...filteredPage2.filter(
            (item) =>
              !item.fiveStar && !excludedFoodNames.has(item.name),
          ),
        ];
      } else {
        items = [
          ...filtered.filter(
            (item) =>
              !item.master &&
              !item.noStar &&
              !excludedFoodNames.has(item.name),
          ),
          ...filteredPage2.filter(
            (item) =>
              !item.master && !excludedFoodNames.has(item.name),
          ),
        ];
      }

      const sortedItems = sortRecommendationItems(items);
      if (sortedItems.length > 0) {
        html = `<div class="test-chips">${sortedItems
          .map((item) => renderChip(item, ""))
          .join("")}</div>`;
      }
    } else {
      switch (selectedGoal) {
      case "money": {
        const allUnlocked = [...filtered, ...filteredPage2];

        // 趣味キーを取得（creatures は string、page2 は array）
        const getItemHobbyKey = (c) =>
          Array.isArray(c.hobby) ? c.hobby[0] : c.hobby;

        // 趣味ごとのベースライン: 趣味レベル1で取れるアイテムの平均価格
        const allForBaseline = [
          ...creatures.filter((c) => c.season === "normal"),
          ...page2Creatures.filter(
            (c) => c.season === "normal" && !isPage2StoreIngredient(c),
          ),
        ];
        const baselines = {};
        ["釣り", "虫捕り", "野鳥観察", "園芸", "料理", "海洋清掃"].forEach(
          (key) => {
            const hobbyItems = allForBaseline.filter(
              (c) => getItemHobbyKey(c) === key && (c.level ?? 1) <= 1,
            );
            const prices = hobbyItems
              .map((c) => {
                if (!Array.isArray(c.rarityData) || c.rarityData.length === 0)
                  return 0;
                if (c.hobby === "野鳥観察") {
                  const s2 = c.rarityData.find((r) => r.star === 2);
                  const s1 = c.rarityData.find((r) => r.star === 1);
                  return s2?.price ?? (s1 ? s1.price * 4 : 0);
                }
                return c.rarityData.find((r) => r.star === 1)?.price ?? 0;
              })
              .filter((p) => p > 0);
            baselines[key] =
              prices.length > 0
                ? prices.reduce((a, b) => a + b, 0) / prices.length
                : 1;
          },
        );

        // 生物・料理は★1価格ベース（★5は確約できないため）÷ 趣味Lv1アイテムの平均価格
        // 野鳥観察は1回で3羽取れるため×3
        const getScore = (c) => {
          const qty = c.hobby === "野鳥観察" ? 3 : 1;
          return (
            (getStar1Price(c) * qty) / (baselines[getItemHobbyKey(c)] || 1)
          );
        };

        // 園芸プランター数（趣味レベルによる）
        const getGardenFoodPlanters = (lv) => {
          if (lv >= 10) return 40;
          if (lv >= 7) return 30;
          if (lv >= 4) return 20;
          return 10;
        };
        const getGardenFlowerPlanters = (lv) => {
          if (lv >= 10) return 60;
          if (lv >= 8) return 40;
          if (lv >= 5) return 24;
          if (lv >= 3) return 12;
          return 0;
        };
        const getGardenQuantity = (item) =>
          isPage2GardeningFlower(item)
            ? getGardenFlowerPlanters(gardenLevel)
            : getGardenFoodPlanters(gardenLevel);

        // 園芸効率スコア: 花は★5価格（チェーンメカニクスで量産可）、食材は★1価格（確実収入）
        const getGardenEfficiency = (item) => {
          const qty = getGardenQuantity(item);
          if (qty === 0) return 0;
          const price = isPage2GardeningFlower(item)
            ? getStar5Price(item)
            : getStar1Price(item);
          return (price * qty) / (item.time || 1);
        };

        const topNormalized = [...allUnlocked]
          .sort((a, b) => getScore(b) - getScore(a))
          .slice(0, 10);

        const gardenUnlocked = filteredPage2.filter(
          (item) => isPage2Gardening(item) && getGardenQuantity(item) > 0,
        );
        const gardenFood = gardenUnlocked.filter(
          (item) => !isPage2GardeningFlower(item),
        );
        const gardenFlower = gardenUnlocked.filter((item) =>
          isPage2GardeningFlower(item),
        );
        const topGardenFood = [...gardenFood]
          .sort((a, b) => getGardenEfficiency(b) - getGardenEfficiency(a))
          .slice(0, 5);
        const topGardenFlower = [...gardenFlower]
          .sort((a, b) => getGardenEfficiency(b) - getGardenEfficiency(a))
          .slice(0, 5);

        const gardenLabel = (c) => {
          const qty = getGardenQuantity(c);
          const eff = getGardenEfficiency(c);
          return `${Math.round(eff).toLocaleString()}G/h (${qty}個)`;
        };

        let gardenContent = "";
        if (!enabledHobbies.has("園芸")) {
          gardenContent = '<p class="test-empty">園芸は非表示です。</p>';
        } else if (topGardenFood.length > 0 || topGardenFlower.length > 0) {
          if (topGardenFood.length > 0) {
            gardenContent += `<p class="test-cat-label">食材 Top 5</p>`;
            gardenContent += renderChips(topGardenFood, gardenLabel);
          }
          if (topGardenFlower.length > 0) {
            gardenContent += `<p class="test-cat-label">花 Top 5</p>`;
            gardenContent += renderChips(topGardenFlower, gardenLabel);
          }
        } else {
          gardenContent =
            '<p class="test-empty">条件に合う園芸アイテムがありません。</p>';
        }

        // ① 生物（釣り・虫捕り・野鳥観察）
        const topCreatures = [...filtered]
          .sort((a, b) => getScore(b) - getScore(a))
          .slice(0, 10);

        // ③ 料理
        const cookingUnlocked = filteredPage2.filter(
          (item) => !isPage2Gardening(item),
        );
        const topCooking = [...cookingUnlocked]
          .sort((a, b) => getScore(b) - getScore(a))
          .slice(0, 10);

        html += renderSection(
          `① 生物 Top 10 ─ 趣味Lv1比較`,
          renderChips(
            topCreatures,
            (c) =>
              `${getScore(c).toFixed(1)}倍${c.hobby === "野鳥観察" ? "（×3）" : ""} / ★1: ${fmt(getStar1Price(c))}`,
            "今の条件で取れる生き物がありません。",
          ),
        );
        html += renderSection(`② 園芸 効率ランキング`, gardenContent);
        html += renderSection(
          `③ 料理 Top 10 ─ 料理Lv1比較`,
          !enabledHobbies.has("料理")
            ? '<p class="test-empty">料理は非表示です。</p>'
            : renderChips(
                topCooking,
                (c) =>
                  `${getScore(c).toFixed(1)}倍 / ★1: ${fmt(getStar1Price(c))}`,
                "条件に合う料理アイテムがありません。",
              ),
        );
        break;
      }
      case "collect": {
        const unacquired = [...filtered, ...filteredPage2].filter(
          (c) => !c.acquired,
        );
        const topUnacquired = [...unacquired]
          .filter((c) => Array.isArray(c.times))
          .sort((a, b) => calcRarityScoreBase(b) - calcRarityScoreBase(a))
          .slice(0, 10);
        if (topUnacquired.length > 0) {
          html += renderSection(
            `おすすめ Top10 ─ 出現条件が厳しい順`,
            renderChips(topUnacquired),
          );
        }
        html += renderSection(
          `今取れる未獲得 ─ ${unacquired.length}種`,
          renderChips(unacquired),
        );
        const allUnacquired = [
          ...creatures.filter(
            (c) =>
              enabledHobbies.has(c.hobby) &&
              c.season === "normal" &&
              !c.acquired &&
              c.level <= (creatureLvls[c.hobby] ?? 1),
          ),
          ...page2Creatures.filter(
            (item) =>
              enabledHobbies.has(
                isPage2Gardening(item) ? "園芸" : "料理",
              ) &&
              item.season === "normal" &&
              !item.acquired &&
              !isPage2StoreIngredient(item) &&
              (isPage2Gardening(item)
                ? (item.level ?? 1) <= gardenLevel
                : (item.level ?? 1) <= cookingLevel),
          ),
        ];
        html += renderSection(
          `未獲得（全体） ─ ${allUnacquired.length}種`,
          renderChips(allUnacquired),
        );
        break;
      }
      case "star5": {
        const _UGLY_NAMES = new Set(["不気味な食べ物", "不気味な飲み物"]);
        const notStar5 = [...filtered].filter(
          (c) =>
            !c.fiveStar &&
            !c.noStar &&
            canStar5Now(c) &&
            !_UGLY_NAMES.has(c.name) &&
            !c.noStar5Data,
        );

        // ── 生物★5 おすすめ環境（マスターと同じロジック・対象が★5未達に変わる） ──
        {
          const S5_TIMES = ["00-06", "06-12", "12-18", "18-00"];
          const S5_WEATHERS = ["晴れ", "雨(雪)", "虹"];
          const S5_TIME_LABELS = {
            "00-06": "🌙",
            "06-12": "🌅",
            "12-18": "☀️",
            "18-00": "🌇",
          };
          const S5_WEATHER_LABELS = {
            "\u6674\u308c":
              '<img src="img/other/晴れ.png" class="env-weather-img" alt="晴れ">',
            "\u96e8(\u96ea)":
              '<img src="img/other/雨(雪).png" class="env-weather-img" alt="雨(雪)">',
            "\u8679":
              '<img src="img/other/虹.png" class="env-weather-img" alt="虹">',
          };
          const S5_HOBBY_META = [
            {
              hobby: "\u91e3\u308a",
              level: fishLevel,
              icon: "\u{1F41F}",
              label: "\u91e3\u308a",
            },
            {
              hobby: "\u866B\u6355\u308a",
              level: insectLevel,
              icon: "\u{1F98B}",
              label: "\u866B\u6355\u308a",
            },
            {
              hobby: "\u91ce\u9ce5\u89b3\u5bdf",
              level: birdLevel,
              icon: "\u{1F426}",
              label: "\u91ce\u9ce5\u89b3\u5bdf",
            },
            {
              hobby: "\u6d77\u6d0b\u6e05\u6383",
              level: cleaningLevel,
              icon: "\u{1F41A}",
              label: "\u6d77\u6d0b\u6e05\u6383",
            },
          ];
          const _s5WeatherMap = {
            all_three: ["\u6674\u308c", "\u96e8(\u96ea)", "\u8679"],
            rainbow_only: ["\u8679"],
            exclude_sunny: ["\u96e8(\u96ea)", "\u8679"],
            exclude_rain: ["\u6674\u308c", "\u8679"],
            include_sunny: ["\u6674\u308c"],
            include_rain: ["\u96e8(\u96ea)"],
            include_rainbow: ["\u8679"],
          };
          const _s5NowWeatherMap = {
            include_sunny: "\u6674\u308c",
            include_rain: "\u96e8(\u96ea)",
            include_rainbow: "\u8679",
          };
          const _s5SetWeatherMap = {
            all_three: {
              required: ["\u6674\u308c", "\u96e8(\u96ea)", "\u8679"],
              exact: false,
            },
            rainbow_only: { required: ["\u8679"], exact: true },
            exclude_sunny: {
              required: ["\u96e8(\u96ea)", "\u8679"],
              exact: true,
            },
            exclude_rain: { required: ["\u6674\u308c", "\u8679"], exact: true },
          };
          const s5Place1 = testPlace1El.value || "";
          const s5Place2 = testPlace2El.value || "";
          const s5Time = testTimeEl.value || "";
          const s5WeatherRaw = testWeatherEl.value || "";
          const s5Weathers = s5WeatherRaw
            ? (_s5WeatherMap[s5WeatherRaw] ?? null)
            : null;
          const s5NowWeather = _s5NowWeatherMap[s5WeatherRaw] ?? null;
          const s5SetWeatherDef = _s5SetWeatherMap[s5WeatherRaw] ?? null;
          const s5AllFixed = s5Place2 && s5Time && s5WeatherRaw;

          const _s5CondParts = [];
          if (s5Place1) _s5CondParts.push(s5Place1);
          if (s5Place2) _s5CondParts.push(s5Place2);
          if (s5Time) _s5CondParts.push(S5_TIME_LABELS[s5Time] ?? s5Time);
          if (s5WeatherRaw)
            _s5CondParts.push(
              `${s5Weathers ? s5Weathers.map((w) => S5_WEATHER_LABELS[w] ?? w).join("/") : s5WeatherRaw}`,
            );
          const s5SectionTitle =
            `⭐ 生物 ★5 おすすめ環境` +
            (_s5CondParts.length ? `　${_s5CondParts.join("　")}` : "");

          const calcS5EnvTop = (hobbyName, userLevel) => {
            let targets = creatures.filter(
              (c) =>
                c.hobby === hobbyName &&
                c.season === "normal" &&
                !c.fiveStar &&
                !c.noStar &&
                (c.level ?? 1) <= userLevel,
            );
            if (s5Place1) {
              targets = targets.filter((c) =>
                (c.places1 || []).includes(s5Place1),
              );
            }
            if (targets.length === 0) return [];

            const getEffP = (c) => {
              const p2 = (c.places2 || []).filter((p) => p);
              return p2.length > 0 ? p2 : c.places1 || [];
            };

            let wFiltered = targets;
            if (s5NowWeather) {
              wFiltered = targets.filter((c) =>
                (c.weathers || []).includes(s5NowWeather),
              );
            } else if (s5SetWeatherDef) {
              const { required, exact } = s5SetWeatherDef;
              wFiltered = targets.filter((c) => {
                const w = c.weathers || [];
                if (exact)
                  return (
                    w.length === required.length &&
                    required.every((wx) => w.includes(wx))
                  );
                return required.every((wx) => w.includes(wx));
              });
            }
            if (wFiltered.length === 0) return [];

            const placesToSearch = s5Place2
              ? [s5Place2]
              : [...new Set(wFiltered.flatMap((c) => getEffP(c)))];
            const timesToSearch = s5Time ? [s5Time] : S5_TIMES;
            const allCombos = [];

            if (s5NowWeather || !s5SetWeatherDef) {
              const wIter = s5NowWeather ? [s5NowWeather] : S5_WEATHERS;
              for (const place of placesToSearch) {
                for (const time of timesToSearch) {
                  for (const weather of wIter) {
                    if (!isWeatherAvailableAtTime(time, weather)) continue;
                    const matching = wFiltered.filter(
                      (c) =>
                        getEffP(c).includes(place) &&
                        (c.times || []).includes(time) &&
                        getCreatureWeathersAtTime(c, time).includes(weather),
                    );
                    if (!matching.length) continue;
                    allCombos.push({
                      place,
                      time,
                      weather,
                      matching,
                      count: matching.length,
                      score:
                        matching.length * 1000 +
                        matching.reduce((s, c) => s + (c.level ?? 1), 0),
                    });
                  }
                }
              }
            } else {
              const wLabel = s5SetWeatherDef.required.join("/");
              for (const place of placesToSearch) {
                for (const time of timesToSearch) {
                  if (
                    !canWeatherSetOccurAtTime(
                      time,
                      s5SetWeatherDef.required,
                    )
                  ) {
                    continue;
                  }
                  const matching = wFiltered.filter(
                    (c) =>
                      getEffP(c).includes(place) &&
                      (c.times || []).includes(time),
                  );
                  if (!matching.length) continue;
                  allCombos.push({
                    place,
                    time,
                    weather: wLabel,
                    matching,
                    count: matching.length,
                    score:
                      matching.length * 1000 +
                      matching.reduce((s, c) => s + (c.level ?? 1), 0),
                  });
                }
              }
            }

            allCombos.sort((a, b) => b.score - a.score);
            if (!allCombos.length) return [];
            const best = allCombos[0];
            const bestNames = new Set(best.matching.map((c) => c.name));
            const eqTimes = allCombos
              .filter(
                (co) =>
                  co.place === best.place &&
                  co.weather === best.weather &&
                  co.matching.length === best.matching.length &&
                  co.matching.every((c) => bestNames.has(c.name)),
              )
              .map((co) => co.time);
            return [
              { ...best, times: S5_TIMES.filter((t) => eqTimes.includes(t)) },
            ];
          };

          let s5EnvHtml = "";
          if (!s5AllFixed) {
            for (const { hobby, level, icon, label } of S5_HOBBY_META) {
              if (!enabledHobbies.has(hobby)) continue;
              const topCombos = calcS5EnvTop(hobby, level);
              if (topCombos.length === 0) {
                s5EnvHtml += `<p class="test-cat-label">${label}：★5未達なし</p>`;
                continue;
              }
              s5EnvHtml += `<p class="test-cat-label">${label}</p>`;
              const combo = topCombos[0];
              const timesArr = combo.times ?? [combo.time];
              const _activeTimes = new Set(s5Time ? [s5Time] : timesArr);
              const timeLabel = ["00-06", "06-12", "12-18", "18-00"]
                .map((t) => {
                  const [f, hr] = t.split("-");
                  const cls = _activeTimes.has(t)
                    ? "env-time-badge"
                    : "env-time-badge env-time-badge--off";
                  return `<span class="${cls}"><span class="card-time-start">${f}</span>${S5_TIME_LABELS[t]}<span class="card-time-end">${hr}</span></span>`;
                })
                .join("");
              const envBadge =
                `<span class="bio-env-badge">` +
                `\u{1F4CD}${combo.place}\u3000` +
                `${timeLabel}\u3000` +
                `<span class="env-weather-chip">${S5_WEATHER_LABELS[combo.weather] ?? combo.weather}</span>` +
                `</span>` +
                `<span class="bio-env-count"> \u2192 ${combo.count}\u7a2e\u540c\u6642\u2605\uff15\u72d9\u3044\u53ef</span>`;
              const chipsHtml = `<div class="test-chips">${combo.matching
                .slice()
                .sort((a, b) => (b.level ?? 1) - (a.level ?? 1))
                .map((c) => renderChip(c, `Lv${c.level ?? 1}`))
                .join("")}</div>`;
              s5EnvHtml +=
                `<div class="bio-env-combo bio-env-combo--top">` +
                `<div class="bio-env-combo-header">${envBadge}</div>` +
                chipsHtml +
                `</div>`;
            }
          }
          if (s5EnvHtml) html += renderSection(s5SectionTitle, s5EnvHtml);
        }
        const topNotStar5 = [...notStar5]
          .filter((c) => Array.isArray(c.times))
          .sort((a, b) => {
            // 「今〇〇」フィルター時の優先ルール:
            // 雨選択 → star5Weathersに"雨(雪)"を含む鳥を優先
            // 虹選択 → star5Weathersに"虹"を含み、かつ"雨(雪)"を含まない鳥を優先
            //          （"雨(雪)"でも★5が出る鳥は通常評価）
            if (_nowWeather) {
              const isPriority = (c) => {
                const s5w = c.star5Weathers || [];
                if (!s5w.includes(_nowWeather)) return false;
                if (_nowWeather === "虹" && s5w.includes("雨(雪)"))
                  return false;
                return true;
              };
              const aExclusive = isPriority(a) ? 1 : 0;
              const bExclusive = isPriority(b) ? 1 : 0;
              if (bExclusive !== aExclusive) return bExclusive - aExclusive;
            }
            return calcRarityScoreBase(b) - calcRarityScoreBase(a);
          })
          .slice(0, 10);
        if (topNotStar5.length > 0) {
          html += renderSection(
            `⭐ 生物 ★5 おすすめ Top10 ─ 出現条件が厳しい順`,
            renderChips(topNotStar5),
          );
        }
        html += renderSection(
          `⭐ 生物 ★5を増やす ─ 今取れる${notStar5.length}種`,
          renderChips(notStar5, (c) => `★5: ${fmt(getStar5Price(c))}`),
        );
        // 園芸・料理 ★5未達セクション（趣味ボタンがONのときのみ表示）
        {
          const notStar5Garden = filteredPage2.filter(
            (item) =>
              isPage2Gardening(item) &&
              !item.fiveStar &&
              !_UGLY_NAMES.has(item.name),
          );
          const notStar5Cooking = filteredPage2.filter(
            (item) =>
              !isPage2Gardening(item) &&
              !item.fiveStar &&
              !_UGLY_NAMES.has(item.name),
          );
          if (enabledHobbies.has("園芸")) {
            html += renderSection(
              `⭐ 園芸 ★5を増やす ─ ${notStar5Garden.length}種`,
              renderChips(
                notStar5Garden,
                null,
                "★5未達の園芸アイテムはありません。",
              ),
            );
          }
          if (enabledHobbies.has("料理")) {
            html += renderSection(
              `⭐ 料理 ★5を増やす ─ ${notStar5Cooking.length}種`,
              renderChips(
                notStar5Cooking,
                null,
                "★5未達の料理アイテムはありません。",
              ),
            );
          }
        }
        break;
      }
      case "master": {
        const _UGLY_NAMES = new Set(["不気味な食べ物", "不気味な飲み物"]);
        const notMaster = [...filtered].filter(
          (c) =>
            c.season === "normal" &&
            !c.master &&
            !c.noStar &&
            !_UGLY_NAMES.has(c.name),
        );

        // ── 生物マスター おすすめ環境 ──
        // 場所2・時間・天気のプルダウンを考慮して探索範囲を絞る。
        // 3つすべて指定済みの場合はセクション自体を非表示にする。
        const BIO_ENV_TIMES = ["00-06", "06-12", "12-18", "18-00"];
        const BIO_ENV_WEATHERS = ["晴れ", "雨(雪)", "虹"];
        const BIO_ENV_TIME_LABELS = {
          "00-06": "🌙",
          "06-12": "🌅",
          "12-18": "☀️",
          "18-00": "🌇",
        };
        const BIO_ENV_WEATHER_LABELS = {
          晴れ: '<img src="img/other/晴れ.png" class="env-weather-img" alt="晴れ">',
          "雨(雪)":
            '<img src="img/other/雨(雪).png" class="env-weather-img" alt="雨(雪)">',
          虹: '<img src="img/other/虹.png" class="env-weather-img" alt="虹">',
        };
        const BIO_ENV_HOBBY_META = [
          { hobby: "釣り", level: fishLevel, icon: "\u{1F41F}", label: "釣り" },
          {
            hobby: "虫捕り",
            level: insectLevel,
            icon: "\u{1F98B}",
            label: "虫捕り",
          },
          {
            hobby: "野鳥観察",
            level: birdLevel,
            icon: "\u{1F426}",
            label: "野鳥観察",
          },
          {
            hobby: "海洋清掃",
            level: cleaningLevel,
            icon: "\u{1F41A}",
            label: "海洋清掃",
          },
        ];

        // 天候フィルター値 → 実際の天候リスト（null = 制約なし）
        const _bioWeatherMap = {
          all_three: ["晴れ", "雨(雪)", "虹"],
          rainbow_only: ["虹"],
          exclude_sunny: ["雨(雪)", "虹"],
          exclude_rain: ["晴れ", "虹"],
          include_sunny: ["晴れ"],
          include_rain: ["雨(雪)"],
          include_rainbow: ["虹"],
        };
        // 「今 X」型：その天候を含む生物なら対象（OR的）
        const _bioNowWeatherMap = {
          include_sunny: "晴れ",
          include_rain: "雨(雪)",
          include_rainbow: "虹",
        };
        // AND型セット：生物の出現天候が指定セットを全て含む必要がある
        //   exact=true の場合は exactly その1種のみ（rainbow_only）
        const _bioSetWeatherMap = {
          all_three: { required: ["晴れ", "雨(雪)", "虹"], exact: false },
          rainbow_only: { required: ["虹"], exact: true },
          exclude_sunny: { required: ["雨(雪)", "虹"], exact: true },
          exclude_rain: { required: ["晴れ", "虹"], exact: true },
        };
        const bioFixedPlace1 = testPlace1El.value || "";
        const bioFixedPlace2 = testPlace2El.value || "";
        const bioFixedTime = testTimeEl.value || "";
        const bioFixedWeathersRaw = testWeatherEl.value || "";
        const bioFixedWeathers = bioFixedWeathersRaw
          ? (_bioWeatherMap[bioFixedWeathersRaw] ?? null)
          : null;
        // 天候フィルター種別を判定
        const bioNowWeather = _bioNowWeatherMap[bioFixedWeathersRaw] ?? null;
        const bioSetWeatherDef = _bioSetWeatherMap[bioFixedWeathersRaw] ?? null;

        // 場所2 + 時間 + 天気 すべて指定されたらセクションを表示しない
        const bioAllFixed =
          bioFixedPlace2 && bioFixedTime && bioFixedWeathersRaw;

        // セクションタイトルに絞り込み条件を付記
        const _bioCondParts = [];
        if (bioFixedPlace1) _bioCondParts.push(bioFixedPlace1);
        if (bioFixedPlace2) _bioCondParts.push(bioFixedPlace2);
        if (bioFixedTime)
          _bioCondParts.push(BIO_ENV_TIME_LABELS[bioFixedTime] ?? bioFixedTime);
        if (bioFixedWeathersRaw)
          _bioCondParts.push(
            `${bioFixedWeathers ? bioFixedWeathers.map((w) => BIO_ENV_WEATHER_LABELS[w] ?? w).join("/") : bioFixedWeathersRaw}`,
          );
        const bioEnvSectionTitle =
          `🏆 生物 マスター おすすめ環境(同時狙い最多)` +
          (_bioCondParts.length ? `　${_bioCondParts.join("　")}` : "");

        /**
         * 指定趣味のマスター未達通常種について、
         * 最も多くの種が重なる (場所2, 時間帯, 天気) 組み合わせ Top1 を返す。
         * プルダウンで指定済みの軸はその値に固定して探索する。
         */
        const calcBioEnvTop = (
          hobbyName,
          userLevel,
          weatherPriority = false,
        ) => {
          let targets = creatures.filter(
            (c) =>
              c.hobby === hobbyName &&
              c.season === "normal" &&
              !c.master &&
              !c.noStar &&
              (c.level ?? 1) <= userLevel,
          );
          // 場所1 指定時：その場所1 に出現する生物のみに絞る
          if (bioFixedPlace1) {
            targets = targets.filter((c) =>
              (c.places1 || []).includes(bioFixedPlace1),
            );
          }
          if (targets.length === 0) return [];

          // 場所2 が空の生物は場所1 をフォールバックとして使う
          const getEffectivePlaces = (c) => {
            const p2 = (c.places2 || []).filter((p) => p);
            return p2.length > 0 ? p2 : c.places1 || [];
          };

          // ── 天候による事前フィルタリング ──
          // 「今 X」型：creature.weathers に X が含まれていればOK（OR的）
          // AND型セット：creature.weathers が required を全て含む必要がある
          //              rainbow_only は exact = true で weathers が ["虹"] のみ
          let weatherFiltered = targets;
          if (bioNowWeather) {
            weatherFiltered = targets.filter((c) =>
              (c.weathers || []).includes(bioNowWeather),
            );
          } else if (bioSetWeatherDef) {
            const { required, exact } = bioSetWeatherDef;
            weatherFiltered = targets.filter((c) => {
              const w = c.weathers || [];
              if (exact) {
                return (
                  w.length === required.length &&
                  required.every((wx) => w.includes(wx))
                );
              }
              return required.every((wx) => w.includes(wx));
            });
          }
          if (weatherFiltered.length === 0) return [];

          // 探索範囲：place2 指定があればその値に固定
          // place1 指定時はその場所1 配下の place2 候補のみに絞る
          const placesToSearch = bioFixedPlace2
            ? [bioFixedPlace2]
            : [
                ...new Set(
                  weatherFiltered.flatMap((c) => getEffectivePlaces(c)),
                ),
              ];
          const timesToSearch = bioFixedTime ? [bioFixedTime] : BIO_ENV_TIMES;

          let allCombos = [];

          if (bioNowWeather || !bioSetWeatherDef) {
            // 「今 X」型 or 天候指定なし：weather 軸もループ
            const weathersToIterate = bioNowWeather
              ? [bioNowWeather]
              : BIO_ENV_WEATHERS;
            for (const place of placesToSearch) {
              for (const time of timesToSearch) {
                for (const weather of weathersToIterate) {
                  if (!isWeatherAvailableAtTime(time, weather)) continue;
                  const matching = weatherFiltered.filter(
                    (c) =>
                      getEffectivePlaces(c).includes(place) &&
                      (c.times || []).includes(time) &&
                      getCreatureWeathersAtTime(c, time).includes(weather),
                  );
                  if (matching.length === 0) continue;
                  const count = matching.length;
                  const levelSum = matching.reduce(
                    (s, c) => s + (c.level ?? 1),
                    0,
                  );
                  allCombos.push({
                    place,
                    time,
                    weather,
                    matching,
                    count,
                    score: count * 1000 + levelSum,
                  });
                }
              }
            }
          } else {
            // AND型セット：weather 軸なし、事前フィルタ済みの生物だけで (place, time) を探索
            // combo.weather にはセットのラベルを入れる
            const weatherLabel = bioSetWeatherDef.required.join("/");
            for (const place of placesToSearch) {
              for (const time of timesToSearch) {
                if (
                  !canWeatherSetOccurAtTime(time, bioSetWeatherDef.required)
                ) {
                  continue;
                }
                const matching = weatherFiltered.filter(
                  (c) =>
                    getEffectivePlaces(c).includes(place) &&
                    (c.times || []).includes(time),
                );
                if (matching.length === 0) continue;
                const count = matching.length;
                const levelSum = matching.reduce(
                  (s, c) => s + (c.level ?? 1),
                  0,
                );
                allCombos.push({
                  place,
                  time,
                  weather: weatherLabel,
                  matching,
                  count,
                  score: count * 1000 + levelSum,
                });
              }
            }
          }

          if (weatherPriority && !bioFixedWeathersRaw) {
            const weatherRank = { 晴れ: 0, "雨(雪)": 1, 虹: 2 };

            // 場所ごとに「全時間帯を通して」必要な天候を先に決める。
            // 時間帯ごとに判定すると、別の時間に虹限定/雨限定がいる場所でも
            // 晴れがおすすめに出てしまうのを防ぐため。
            //   虹限定（晴れ・雨(雪)では出ない）が1種でもいる → 虹
            //   虹限定はいないが晴れでは出ない種がいる        → 雨(雪)
            //   全種が晴れで出る                              → 晴れ
            const requiredWeatherByPlace = new Map();
            for (const place of placesToSearch) {
              const here = weatherFiltered.filter(
                (c) =>
                  getEffectivePlaces(c).includes(place) &&
                  getCreatureWeatherOptions(c).length > 0,
              );
              if (here.length === 0) continue;
              const hasRainbowOnly = here.some((c) => {
                const w = getCreatureWeatherOptions(c);
                return (
                  w.includes("虹") &&
                  !w.includes("晴れ") &&
                  !w.includes("雨(雪)")
                );
              });
              const hasNonSunny = here.some((c) =>
                getCreatureWeatherOptions(c).some(
                  (weather) => weather !== "晴れ",
                ),
              );
              requiredWeatherByPlace.set(
                place,
                hasRainbowOnly ? "虹" : hasNonSunny ? "雨(雪)" : "晴れ",
              );
            }

            // 各場所は決定した天候の組み合わせのみを候補に残し、
            // 天候の出やすさ（晴れ>雨(雪)>虹）を最優先にしてから
            // 同時マスター数（スコア）で比較する。
            allCombos = allCombos.filter(
              (combo) =>
                requiredWeatherByPlace.get(combo.place) === combo.weather,
            );
            allCombos.sort((a, b) => {
              const rankDiff =
                (weatherRank[a.weather] ?? 3) - (weatherRank[b.weather] ?? 3);
              return rankDiff || b.score - a.score;
            });
          } else {
            allCombos.sort((a, b) => b.score - a.score);
          }
          if (allCombos.length === 0) return [];

          const best = allCombos[0];
          const bestNames = new Set(best.matching.map((c) => c.name));

          // 同じ place・weather で matching セットが一致する全時間帯を収集
          const equivalentTimes = allCombos
            .filter(
              (co) =>
                co.place === best.place &&
                co.weather === best.weather &&
                co.matching.length === best.matching.length &&
                co.matching.every((c) => bestNames.has(c.name)),
            )
            .map((co) => co.time);

          // BIO_ENV_TIMES の順番で並べる
          const sortedTimes = BIO_ENV_TIMES.filter((t) =>
            equivalentTimes.includes(t),
          );

          return [{ ...best, times: sortedTimes }];
        };

        const renderBioEnvCombo = (combo, weatherFocused = false) => {
          const timesArr = combo.times ?? [combo.time];
          const _activeTimes = new Set(
            bioFixedTime ? [bioFixedTime] : timesArr,
          );
          const timeLabel = ["00-06", "06-12", "12-18", "18-00"]
            .map((t) => {
              const [f, hr] = t.split("-");
              const cls = _activeTimes.has(t)
                ? "env-time-badge"
                : "env-time-badge env-time-badge--off";
              return `<span class="${cls}"><span class="card-time-start">${f}</span>${BIO_ENV_TIME_LABELS[t]}<span class="card-time-end">${hr}</span></span>`;
            })
            .join("");
          const envBadge =
            `<span class="bio-env-badge">` +
            `\u{1F4CD}${combo.place}\u3000` +
            `${timeLabel}\u3000` +
            `<span class="env-weather-chip">${BIO_ENV_WEATHER_LABELS[combo.weather] ?? combo.weather}</span>` +
            `</span>` +
            `<span class="bio-env-count"> \u2192 ${combo.count}種同時マスター狙い可${
              weatherFocused && combo.weather === "晴れ"
                ? "（雨(雪)/虹限定の生物無し）"
                : weatherFocused && combo.weather === "雨(雪)"
                  ? "（虹限定の生物無し）"
                  : ""
            }</span>`;
          const chipsHtml = `<div class="test-chips">${combo.matching
            .slice()
            .sort((a, b) => (b.level ?? 1) - (a.level ?? 1))
            .map((c) => renderChip(c, `Lv${c.level ?? 1}`))
            .join("")}</div>`;
          return (
            `<div class="bio-env-combo bio-env-combo--top">` +
            `<div class="bio-env-combo-header">${envBadge}</div>` +
            chipsHtml +
            `</div>`
          );
        };

        // 既存の効率重視おすすめ
        let bioEnvHtml = "";
        // 天候の出やすさを優先する追加おすすめ
        let bioWeatherEnvHtml = "";
        if (!bioAllFixed) {
          for (const { hobby, level, label } of BIO_ENV_HOBBY_META) {
            if (!enabledHobbies.has(hobby)) continue;

            const topCombo = calcBioEnvTop(hobby, level)[0];
            bioEnvHtml += topCombo
              ? `<p class="test-cat-label">${label}</p>${renderBioEnvCombo(topCombo)}`
              : `<p class="test-cat-label">${label}：マスター未達なし</p>`;

            const weatherTopCombo = calcBioEnvTop(hobby, level, true)[0];
            bioWeatherEnvHtml += weatherTopCombo
              ? `<p class="test-cat-label">${label}</p>${renderBioEnvCombo(weatherTopCombo, true)}`
              : `<p class="test-cat-label">${label}：マスター未達なし</p>`;
          }
        }

        if (bioEnvHtml) {
          html += renderSection(bioEnvSectionTitle, bioEnvHtml);
        }
        if (bioWeatherEnvHtml) {
          html += renderSection(
            `🏆 生物 マスター おすすめ環境(天候重視)`,
            bioWeatherEnvHtml,
          );
        }

        // ── 以下、Top10 と全件リスト ──
        const notMasterGarden = filteredPage2.filter(
          (item) =>
            isPage2Gardening(item) &&
            !item.master &&
            !_UGLY_NAMES.has(item.name),
        );
        const notMasterCooking = filteredPage2.filter(
          (item) =>
            !isPage2Gardening(item) &&
            !item.master &&
            !_UGLY_NAMES.has(item.name),
        );
        const topNotMaster = [...notMaster]
          .filter((c) => Array.isArray(c.times))
          .sort((a, b) => calcRarityScoreBase(b) - calcRarityScoreBase(a))
          .slice(0, 10);
        if (topNotMaster.length > 0) {
          html += renderSection(
            `🏆 生物 マスター おすすめ Top10 ─ 出現条件が厳しい順`,
            renderChips(topNotMaster),
          );
        }
        // 園芸・料理 マスター おすすめ Top10（趣味ボタンがONのときのみ表示）
        if (enabledHobbies.has("園芸") && notMasterGarden.length > 0) {
          // マスター用使用マップ：
          //   - season === "normal" の文字列のみ（イベント通常化アイテムを除外）
          //   - マスター完了済みの料理は除外（残りのマスター目標に必要な食材のみ集計）
          //   - item.food 内の重複食材はそのまま複数カウント（例：ジャム系は同一食材4個）
          const _masterCookingUsageMap = new Map();
          for (const cookItem of page2Creatures) {
            if (!isPage2Cooking(cookItem)) continue;
            if (cookItem.season !== "normal") continue;
            if (cookItem.master) continue;
            if (!Array.isArray(cookItem.food)) continue;
            for (const ingredient of cookItem.food) {
              _masterCookingUsageMap.set(
                ingredient,
                (_masterCookingUsageMap.get(ingredient) || 0) + 1,
              );
            }
          }
          const topNotMasterGarden = [...notMasterGarden]
            .sort(
              (a, b) =>
                computeGardeningRecommendScore(b, _masterCookingUsageMap) -
                computeGardeningRecommendScore(a, _masterCookingUsageMap),
            )
            .slice(0, 10);
          html += renderSection(
            `🏆 園芸 マスター おすすめ Top10 ─ 料理での使用回数順`,
            renderChips(topNotMasterGarden),
          );
        }
        if (enabledHobbies.has("料理") && notMasterCooking.length > 0) {
          // 料理マスター用使用マップ：
          //   - season === "normal" の文字列のみ（イベント通常化アイテムを除外）
          //   - マスター完了済みでも走査対象に含める
          //   - item.food 内の重複食材はそのまま複数カウント
          const _masterCookingIngredientMap = new Map();
          for (const cookItem of page2Creatures) {
            if (!isPage2Cooking(cookItem)) continue;
            if (cookItem.season !== "normal") continue;
            if (!Array.isArray(cookItem.food)) continue;
            for (const ingredient of cookItem.food) {
              _masterCookingIngredientMap.set(
                ingredient,
                (_masterCookingIngredientMap.get(ingredient) || 0) + 1,
              );
            }
          }
          const _dogFoodSet = new Set(dogFoodList);
          // スコア優先順位：食材使用回数 > スタミナ回復量 = 売値 > わんこエサ > バフ
          const _cookScore = (item) => {
            const ingredientCount =
              _masterCookingIngredientMap.get(item.name) || 0;
            // "75*4" → 300、単値 75 → 75
            const staminaTotal = String(item.staminaRecovery || 0)
              .split("*")
              .reduce((a, b) => Number(a) * Number(b), 1);
            const price = item.rarityData?.[0]?.price ?? 0;
            const dogBonus = _dogFoodSet.has(item.name) ? 10 : 0;
            const buffBonus = item.buff && item.buff !== "なし" ? 1 : 0;
            return (
              ingredientCount * 10000 +
              staminaTotal +
              price +
              dogBonus +
              buffBonus
            );
          };
          const topNotMasterCooking = [...notMasterCooking]
            .sort((a, b) => _cookScore(b) - _cookScore(a))
            .slice(0, 10);
          html += renderSection(
            `🏆 料理 マスター おすすめ Top10 ─ 食材回数・スタミナ・売値順`,
            renderChips(topNotMasterCooking),
          );
        }
        html += renderSection(
          `🏆 生物 マスターを増やす ─ 今取れる通常種${notMaster.length}種`,
          renderChips(notMaster),
        );
        // 園芸・料理 マスター全件（趣味ボタンがONのときのみ表示）
        if (enabledHobbies.has("園芸")) {
          html += renderSection(
            `🏆 園芸 マスターを増やす ─ ${notMasterGarden.length}種`,
            renderChips(
              notMasterGarden,
              null,
              "マスター未達の園芸アイテムはありません。",
            ),
          );
        }
        if (enabledHobbies.has("料理")) {
          html += renderSection(
            `🏆 料理 マスターを増やす ─ ${notMasterCooking.length}種`,
            renderChips(
              notMasterCooking,
              null,
              "マスター未達の料理アイテムはありません。",
            ),
          );
        }
        break;
      }
      case "cat": {
        const catFood = filtered.filter((c) => normalFishNameSet.has(c.name));

        const allPickyFishNames = new Set(
          catStates.flatMap((cat) => cat.pickyFishNames || []),
        );

        // スコア計算（ソート用のみ）
        const getCatScore = (c) => {
          let score = 0;
          const w = c.weathers || [];
          if (w.includes("晴れ")) score -= 2;
          if (w.includes("雨(雪)")) score -= 1;
          score -= (c.times || []).length;
          catStates.forEach((cat) => {
            if ((cat.excludedFishNames || []).includes(c.name)) score -= 5;
          });
          if (allPickyFishNames.has(c.name)) score -= 5;
          return score;
        };

        // ① 各猫の好物セクション（猫ごとに個別ボックス）
        const catsWithFav = catStates.filter(
          (cat) => (cat.favoriteFishNames || []).length > 0,
        );
        const allFavNameSet = new Set(
          catStates.flatMap((cat) => cat.favoriteFishNames || []),
        );

        // ── にゃんこのエサ おすすめ環境 ──
        // 出現条件（場所2・時間・天候）の組み合わせを探索し、一度に多く捕れる環境Top1を表示。
        // スコア: エサ魚数 × 1000 + 好物魚数 × 500（好物が多い環境を優先）
        {
          const CAT_TIMES = ["00-06", "06-12", "12-18", "18-00"];
          const CAT_WEATHERS = ["\u6674\u308c", "\u96e8(\u96ea)", "\u8679"];
          const CAT_TIME_LABELS = {
            "00-06": "🌙",
            "06-12": "🌅",
            "12-18": "☀️",
            "18-00": "🌇",
          };
          const CAT_WEATHER_LABELS = {
            "\u6674\u308c":
              '<img src="img/other/晴れ.png" class="env-weather-img" alt="晴れ">',
            "\u96e8(\u96ea)":
              '<img src="img/other/雨(雪).png" class="env-weather-img" alt="雨(雪)">',
            "\u8679":
              '<img src="img/other/虹.png" class="env-weather-img" alt="虹">',
          };
          const _catWeatherMap = {
            all_three: ["\u6674\u308c", "\u96e8(\u96ea)", "\u8679"],
            rainbow_only: ["\u8679"],
            exclude_sunny: ["\u96e8(\u96ea)", "\u8679"],
            exclude_rain: ["\u6674\u308c", "\u8679"],
            include_sunny: ["\u6674\u308c"],
            include_rain: ["\u96e8(\u96ea)"],
            include_rainbow: ["\u8679"],
          };
          const _catNowWeatherMap = {
            include_sunny: "\u6674\u308c",
            include_rain: "\u96e8(\u96ea)",
            include_rainbow: "\u8679",
          };
          const _catSetWeatherMap = {
            all_three: {
              required: ["\u6674\u308c", "\u96e8(\u96ea)", "\u8679"],
              exact: false,
            },
            rainbow_only: { required: ["\u8679"], exact: true },
            exclude_sunny: {
              required: ["\u96e8(\u96ea)", "\u8679"],
              exact: true,
            },
            exclude_rain: { required: ["\u6674\u308c", "\u8679"], exact: true },
          };
          const catEnvPlace1 = testPlace1El.value || "";
          const catEnvPlace2 = testPlace2El.value || "";
          const catEnvTime = testTimeEl.value || "";
          const catEnvWeatherRaw = testWeatherEl.value || "";
          const catEnvAllFixed = catEnvPlace2 && catEnvTime && catEnvWeatherRaw;
          const catEnvWeathers = catEnvWeatherRaw
            ? (_catWeatherMap[catEnvWeatherRaw] ?? null)
            : null;
          const catNowWeather = _catNowWeatherMap[catEnvWeatherRaw] ?? null;
          const catSetWeatherDef = _catSetWeatherMap[catEnvWeatherRaw] ?? null;

          // 対象：釣りLv以下の通常エサ魚全種（現在の絞り込みに依存しない）
          let catEnvTargets = creatures.filter(
            (c) =>
              c.hobby === "\u91e3\u308a" &&
              c.season === "normal" &&
              normalFishNameSet.has(c.name) &&
              (c.level ?? 1) <= fishLevel,
          );
          if (catEnvPlace1) {
            catEnvTargets = catEnvTargets.filter((c) =>
              (c.places1 || []).includes(catEnvPlace1),
            );
          }

          const getEffPCat = (c) => {
            const p2 = (c.places2 || []).filter((p) => p);
            return p2.length > 0 ? p2 : c.places1 || [];
          };

          // 天候によるフィルタリング
          let catWeatherFiltered = catEnvTargets;
          if (catNowWeather) {
            catWeatherFiltered = catEnvTargets.filter((c) =>
              (c.weathers || []).includes(catNowWeather),
            );
          } else if (catSetWeatherDef) {
            const { required, exact } = catSetWeatherDef;
            catWeatherFiltered = catEnvTargets.filter((c) => {
              const w = c.weathers || [];
              if (exact)
                return (
                  w.length === required.length &&
                  required.every((wx) => w.includes(wx))
                );
              return required.every((wx) => w.includes(wx));
            });
          }

          if (!catEnvAllFixed && catWeatherFiltered.length > 0) {
            const placesToSearch = catEnvPlace2
              ? [catEnvPlace2]
              : [...new Set(catWeatherFiltered.flatMap((c) => getEffPCat(c)))];
            const timesToSearch = catEnvTime ? [catEnvTime] : CAT_TIMES;
            const allCombos = [];

            if (catNowWeather || !catSetWeatherDef) {
              const wIter = catNowWeather ? [catNowWeather] : CAT_WEATHERS;
              for (const place of placesToSearch) {
                for (const time of timesToSearch) {
                  for (const weather of wIter) {
                    if (!isWeatherAvailableAtTime(time, weather)) continue;
                    const matching = catWeatherFiltered.filter(
                      (c) =>
                        getEffPCat(c).includes(place) &&
                        (c.times || []).includes(time) &&
                        getCreatureWeathersAtTime(c, time).includes(weather),
                    );
                    if (!matching.length) continue;
                    const favCount = matching.filter((c) =>
                      allFavNameSet.has(c.name),
                    ).length;
                    allCombos.push({
                      place,
                      time,
                      weather,
                      matching,
                      count: matching.length,
                      score: matching.length * 1000 + favCount * 500,
                    });
                  }
                }
              }
            } else {
              const weatherLabel = catSetWeatherDef.required.join("/");
              for (const place of placesToSearch) {
                for (const time of timesToSearch) {
                  if (
                    !canWeatherSetOccurAtTime(
                      time,
                      catSetWeatherDef.required,
                    )
                  ) {
                    continue;
                  }
                  const matching = catWeatherFiltered.filter(
                    (c) =>
                      getEffPCat(c).includes(place) &&
                      (c.times || []).includes(time),
                  );
                  if (!matching.length) continue;
                  const favCount = matching.filter((c) =>
                    allFavNameSet.has(c.name),
                  ).length;
                  allCombos.push({
                    place,
                    time,
                    weather: weatherLabel,
                    matching,
                    count: matching.length,
                    score: matching.length * 1000 + favCount * 500,
                  });
                }
              }
            }

            if (allCombos.length > 0) {
              allCombos.sort((a, b) => b.score - a.score);
              const best = allCombos[0];
              const bestNames = new Set(best.matching.map((c) => c.name));
              const eqTimes = allCombos
                .filter(
                  (co) =>
                    co.place === best.place &&
                    co.weather === best.weather &&
                    co.matching.length === best.matching.length &&
                    co.matching.every((c) => bestNames.has(c.name)),
                )
                .map((co) => co.time);
              const sortedTimes = CAT_TIMES.filter((t) => eqTimes.includes(t));
              const timesArr =
                sortedTimes.length > 0 ? sortedTimes : [best.time];
              const _activeTimes = new Set(
                catEnvTime ? [catEnvTime] : timesArr,
              );
              const timeLabel = ["00-06", "06-12", "12-18", "18-00"]
                .map((t) => {
                  const [f, hr] = t.split("-");
                  const cls = _activeTimes.has(t)
                    ? "env-time-badge"
                    : "env-time-badge env-time-badge--off";
                  return `<span class="${cls}"><span class="card-time-start">${f}</span>${CAT_TIME_LABELS[t]}<span class="card-time-end">${hr}</span></span>`;
                })
                .join("");

              const _catCondParts = [];
              if (catEnvPlace1) _catCondParts.push(catEnvPlace1);
              if (catEnvPlace2) _catCondParts.push(catEnvPlace2);
              if (catEnvTime)
                _catCondParts.push(CAT_TIME_LABELS[catEnvTime] ?? catEnvTime);
              if (catEnvWeatherRaw)
                _catCondParts.push(
                  `${catEnvWeathers ? catEnvWeathers.map((w) => CAT_WEATHER_LABELS[w] ?? w).join("/") : catEnvWeatherRaw}`,
                );
              const catEnvSectionTitle =
                `\u{1F43E} \u304a\u3059\u3059\u3081\u74b0\u5883` +
                (_catCondParts.length
                  ? `\u3000${_catCondParts.join("\u3000")}`
                  : "");

              const favCountBest = best.matching.filter((c) =>
                allFavNameSet.has(c.name),
              ).length;
              const envBadge =
                `<span class="bio-env-badge">` +
                `\u{1F4CD}${best.place}\u3000` +
                `${timeLabel}\u3000` +
                `<span class="env-weather-chip">${CAT_WEATHER_LABELS[best.weather] ?? best.weather}</span>` +
                `</span>` +
                `<span class="bio-env-count"> \u2192 ${best.count}\u7a2e${favCountBest > 0 ? `\uff08\u597d\u7269${favCountBest}\u7a2e\u542b\u3080\uff09` : ""}</span>`;
              const chipsHtml = `<div class="test-chips">${best.matching
                .slice()
                .sort((a, b) => {
                  const aFav = allFavNameSet.has(a.name) ? 1 : 0;
                  const bFav = allFavNameSet.has(b.name) ? 1 : 0;
                  return (
                    bFav - aFav ||
                    calcRarityScoreBase(b) - calcRarityScoreBase(a)
                  );
                })
                .map((c) =>
                  renderChip(
                    c,
                    "",
                    allFavNameSet.has(c.name) ? "test-chip--favorite" : "",
                  ),
                )
                .join("")}</div>`;

              html += renderSection(
                catEnvSectionTitle,
                `<div class="bio-env-combo bio-env-combo--top">` +
                  `<div class="bio-env-combo-header">${envBadge}</div>` +
                  chipsHtml +
                  `</div>`,
              );
            }
          }
        }

        catsWithFav.forEach((cat) => {
          const favSet = new Set(cat.favoriteFishNames || []);
          const favFood = catFood.filter((c) => favSet.has(c.name));
          if (favFood.length > 0) {
            html += renderSection(
              `\u{1F43E} ${cat.name || "猫"}の好物`,
              `<div class="test-chips">${favFood.map((c) => renderChip(c, "", "test-chip--favorite")).join("")}</div>`,
            );
          }
        });

        // ② おすすめ Top10（スコア順・-25点以下除外）
        const topFood = [...catFood]
          .filter((c) => getCatScore(c) > -25)
          .sort((a, b) => getCatScore(b) - getCatScore(a))
          .slice(0, 10);
        if (topFood.length > 0) {
          html += renderSection(
            `\u{1F43E} おすすめ Top10 ─ 希少・猫チェック少ない順`,
            `<div class="test-chips">${topFood.map((c) => renderChip(c, "", allFavNameSet.has(c.name) ? "test-chip--favorite" : "")).join("")}</div>`,
          );
        }

        // ③ 一覧（全件・スコア順）
        const allSorted = [...catFood].sort(
          (a, b) => getCatScore(b) - getCatScore(a),
        );
        if (allSorted.length > 0) {
          html += renderSection(
            `\u{1F43E} 一覧 ─ ${catFood.length}種`,
            `<div class="test-chips">${allSorted.map((c) => renderChip(c, "")).join("")}</div>`,
          );
        } else {
          html += renderSection(
            `\u{1F43E} にゃんこのエサ`,
            '<p class="test-empty">今の状況でエサになる魚はいません。</p>',
          );
        }

        break;
      }
      case "whatnow": {
        // ── 何をしよう？（ロジック未実装） ──
        html += renderSection(
          `🤔 何をしよう？`,
          '<p class="test-empty">このゴールのロジックはまだ実装中です。</p>',
        );
        break;
      }
      }
    }

    // ── 末尾：今の状況で捕れる生き物 ──
    /* html += renderSection(
      `\u{1F4CD} ${situationText}で捕れる生き物（${filtered.length}種）`,
      renderChips(filtered, (c) => fmt(getStar2Price(c))),
    ); */

    testResultEl.innerHTML = html;

    // recommendPage2 の内容をクリア（各 goal で直接レンダリングしているため不要）
    if (recommendPage2El) recommendPage2El.innerHTML = "";
  }
}

// =======================
// メイン初期化
// =======================

/**
 * レベル選択プルダウンの選択肢をデータの最大レベルに基づいて動的に生成する。
 * @param {HTMLSelectElement} selectEl - 対象の select 要素
 * @param {Array} dataArray - level フィールドを持つデータ配列
 */
function populateLevelSelect(selectEl, dataArray) {
  if (!selectEl || !dataArray?.length) return;
  const currentValue = selectEl.value;
  const maxLevel = Math.max(...dataArray.map((d) => d.level ?? 1));
  selectEl.innerHTML = "";
  for (let i = 1; i <= maxLevel; i++) {
    const opt = document.createElement("option");
    opt.value = String(i);
    opt.textContent = String(i);
    selectEl.appendChild(opt);
  }
  // 以前の値が範囲内であれば復元、そうでなければ最大値を選択
  const parsed = parseInt(currentValue, 10);
  selectEl.value =
    parsed >= 1 && parsed <= maxLevel ? String(parsed) : String(maxLevel);
}

/**
 * アプリ全体の初期化処理。
 * 1. localStorage から状態を復元
 * 2. フィルターのプルダウン選択肢を構築
 * 3. 各ページを初期化してレンダリングを実行
 */
function init() {
  petPhotoCropper = setupPetPhotoCropper();
  setupZukanBook();
  setupBookCatalogPagers();

  // 各趣味の最大レベルをデータから読み取り、プルダウン選択肢を動的に生成する
  populateLevelSelect(bioLevelFishInput, fishingCreatures);
  populateLevelSelect(bioLevelInsectInput, insectCreatures);
  populateLevelSelect(bioLevelBirdInput, birdCreatures);
  populateLevelSelect(bioLevelShellInput, oceanCleaningCreatures);
  populateLevelSelect(userLevelGardenPage2Input, gardeningCreatures);
  populateLevelSelect(userLevelCookingPage2Input, cookingCreatures);

  loadState();
  saveState(); // 旧ローカル保存キーから復元した状態を新キーへ保存
  updateToggleButtons();
  updateToggleButtonsPage2();
  updateToggleButtonsShell();
  normalizeBirdRarityData();

  // hobby / time / weather
  const hobbies = new Set(creatures.map((c) => c.hobby));
  hobbies.forEach((h) => {
    if (h === "海洋清掃") return; // 海洋清掃は専用ページで管理
    const opt = document.createElement("option");
    opt.value = h;
    opt.textContent = h;
    hobbyFilter.appendChild(opt);
  });

  // 時間の先頭に「すべて」を追加
  timeFilter.innerHTML = '<option value="">すべて</option>';

  const times = new Set();
  creatures.forEach((c) => {
    c.times?.forEach((t) => times.add(t));
  });
  Array.from(times)
    .sort()
    .forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent =
        t === "00-06"
          ? "00:00〜06:00"
          : t === "06-12"
            ? "06:00〜12:00"
            : t === "12-18"
              ? "12:00〜18:00"
              : t === "18-00"
                ? "18:00〜00:00"
                : t;
      timeFilter.appendChild(opt);
    });
  // 天候（固定選択肢のためHTML側に定義済み。動的構築不要）

  // 海洋清掃ページの時間フィルター初期化
  if (timeFilterShell) {
    timeFilterShell.innerHTML = '<option value="">すべて</option>';
    const shellTimes = new Set();
    oceanCleaningCreatures.forEach((c) =>
      c.times?.forEach((t) => shellTimes.add(t)),
    );
    Array.from(shellTimes)
      .sort()
      .forEach((t) => {
        const opt = document.createElement("option");
        opt.value = t;
        opt.textContent =
          t === "00-06"
            ? "00:00〜06:00"
            : t === "06-12"
              ? "06:00〜12:00"
              : t === "12-18"
                ? "12:00〜18:00"
                : t === "18-00"
                  ? "18:00〜00:00"
                  : t;
        timeFilterShell.appendChild(opt);
      });
  }
  // シーズンとフェスの出現する values を収集
  const seasons = new Set(creatures.map((c) => c.season || "normal"));
  const page2Seasons = new Set(
    page2Creatures?.map((item) => item.season || "normal") || [],
  );
  const allSeasons = new Set([...seasons, ...page2Seasons]);

  // シーズンとフェスを分類
  const regularSeasons = new Set();
  const festivals = new Set();
  const otherEvents = new Set();
  allSeasons.forEach((s) => {
    if (isFestivalSeason(s)) {
      festivals.add(s);
    } else if (isOtherEvent(s)) {
      otherEvents.add(s);
    } else {
      regularSeasons.add(s);
    }
  });

  // シーズンラベルマップ
  // シーズンラベルマップ（プルダウン表示用。通常のみはフィルター専用の表現）
  const seasonLabels = { ...SEASON_LABELS, normal: "通常のみ" };

  // シーズンフィルター初期化（シーズンとフェスを一括管理）
  seasonFilter.innerHTML = '<option value="">すべて</option>';
  const seasonPriority = ["normal", "snowseason", "whaleseason"];
  const festivalPriority = [
    "dreamlightfes",
    "blockfes",
    "primitivefes",
    "yuyaNoShukai",
  ];
  const otherEventPriority = ["otherevent"];
  const sortedRegularSeasons = seasonPriority.filter((s) =>
    regularSeasons.has(s),
  );
  const sortedFestivals = festivalPriority.filter((f) => festivals.has(f));

  sortedRegularSeasons.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s;
    opt.textContent =
      (seasonLabels[s] || s) + (ACTIVE_SEASONS.has(s) ? " 🔥" : "");
    seasonFilter.appendChild(opt);
  });

  sortedFestivals.forEach((f) => {
    const opt = document.createElement("option");
    opt.value = f;
    opt.textContent =
      (seasonLabels[f] || f) + (ACTIVE_SEASONS.has(f) ? " 🔥" : "");
    seasonFilter.appendChild(opt);
  });

  otherEventPriority.forEach((o) => {
    const opt = document.createElement("option");
    opt.value = o;
    opt.textContent =
      (seasonLabels[o] || o) + (ACTIVE_SEASONS.has(o) ? " 🔥" : "");
    seasonFilter.appendChild(opt);
  });

  // eventnameフィルター初期化
  const page1OtherEventItems = creatures.filter((c) => isOtherEvent(c.season));
  const page2OtherEventItems = page2Creatures.filter((item) =>
    isOtherEvent(item.season),
  );

  const page1Eventnames = [
    ...new Set(page1OtherEventItems.map((c) => c.eventname).filter(Boolean)),
  ];
  const page2Eventnames = [
    ...new Set(
      page2OtherEventItems.map((item) => item.eventname).filter(Boolean),
    ),
  ];

  // page1: othereventがなければ選択肢も消しプルダウンは常に非表示
  eventnameFilter.innerHTML = '<option value="">すべて</option>';
  page1Eventnames.forEach((name) => {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = name + (ACTIVE_EVENT_NAMES.has(name) ? " 🔥" : "");
    eventnameFilter.appendChild(opt);
  });
  if (page1Eventnames.length === 0) {
    eventnameFilter.style.visibility = "hidden";
    // 「その他イベント」選択肢をseasonFilterから除去
    Array.from(seasonFilter.options).forEach((opt) => {
      if (opt.value === "otherevent") opt.remove();
    });
  }

  // page2: 通常通り
  eventnameFilterPage2.innerHTML = '<option value="">すべて</option>';
  page2Eventnames.forEach((name) => {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = name + (ACTIVE_EVENT_NAMES.has(name) ? " 🔥" : "");
    eventnameFilterPage2.appendChild(opt);
  });
  // イベント名フィルターは「その他イベント」選択時のみ表示
  eventnameFilterPage2.style.visibility = "hidden";
  // ページ2用シーズンフィルター初期化
  seasonFilterPage2.innerHTML = '<option value="">すべて</option>';

  sortedRegularSeasons.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s;
    opt.textContent =
      (seasonLabels[s] || s) + (ACTIVE_SEASONS.has(s) ? " 🔥" : "");
    seasonFilterPage2.appendChild(opt);
  });

  sortedFestivals.forEach((f) => {
    const opt = document.createElement("option");
    opt.value = f;
    opt.textContent =
      (seasonLabels[f] || f) + (ACTIVE_SEASONS.has(f) ? " 🔥" : "");
    seasonFilterPage2.appendChild(opt);
  });

  otherEventPriority.forEach((o) => {
    const opt = document.createElement("option");
    opt.value = o;
    opt.textContent =
      (seasonLabels[o] || o) + (ACTIVE_SEASONS.has(o) ? " 🔥" : "");
    seasonFilterPage2.appendChild(opt);
  });

  updatePlace1Options();
  updatePlace2Options();
  loadFilterState();

  filterCreatures();
  initPage2();

  // にゃんこフィルター選択肢を構築（釣りデータから）
  if (catPlace1Filter && catPlace2Filter && catTimeFilter && catWeatherFilter) {
    const catFishData = fishingCreatures.filter((f) =>
      normalFishNameSet.has(f.name),
    );

    // 場所1
    const catPlaces1 = new Set();
    catFishData.forEach((f) => f.places1?.forEach((p) => catPlaces1.add(p)));
    const priorityOrder = [
      "森林",
      "温泉山",
      "花畑",
      "漁村",
      "中心街",
      "郊外",
      "ホーム",
      "水辺",
      "川",
      "湖",
      "海",
      "★特殊",
    ];
    priorityOrder
      .filter((p) => catPlaces1.has(p))
      .forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p;
        opt.textContent = p;
        catPlace1Filter.appendChild(opt);
      });

    // 場所2（場所1連動で更新）
    const priorityOrder2 = [
      "コジカ塔",
      "不思議な松林",
      "ジャンプステージ",
      "森の島",
      "遺跡",
      "火山湖",
      "温泉",
      "石海岸の崖",
      "クジラ山",
      "風車の花畑",
      "パープルビーチ",
      "灯台",
      "波止場",
      "漁村広場",
      "漁村東桟橋",
      "巨木の川",
      "静川",
      "霞川",
      "浅水川",
      "郊外の湖",
      "森の湖",
      "温泉山の湖",
      "草原の湖",
      "東海",
      "旧海",
      "クジラ海",
      "そよ風の海",
      "「海釣り」",
      "「虫コイコイ」",
      "「巣ごもり」",
      "「虫寄せ装置」",
      "「ブランクの頭」",
    ];

    function buildCatPlace2Options(selectedPlace1) {
      const prevValue = catPlace2Filter.value;
      // 先頭の空オプション以外を削除
      while (catPlace2Filter.options.length > 1) {
        catPlace2Filter.remove(1);
      }
      const filtered = selectedPlace1
        ? catFishData.filter((f) => f.places1?.includes(selectedPlace1))
        : catFishData;
      const catPlaces2 = new Set();
      filtered.forEach((f) => f.places2?.forEach((p) => catPlaces2.add(p)));
      // 生物図鑑と同様に place1ToExcludedPlace2Map で除外
      if (selectedPlace1) {
        const excluded = place1ToExcludedPlace2Map[selectedPlace1] || [];
        excluded.forEach((p) => catPlaces2.delete(p));
      }
      priorityOrder2
        .filter((p) => catPlaces2.has(p))
        .forEach((p) => {
          const opt = document.createElement("option");
          opt.value = p;
          opt.textContent = p;
          catPlace2Filter.appendChild(opt);
        });
      // 以前の値が引き続き有効なら維持、そうでなければリセット
      if (
        Array.from(catPlace2Filter.options).some((o) => o.value === prevValue)
      ) {
        catPlace2Filter.value = prevValue;
      } else {
        catPlace2Filter.value = "";
      }
    }

    rebuildCatPlace2Options = buildCatPlace2Options;
    buildCatPlace2Options(catPlace1Filter.value);

    // 時間
    const catTimes = new Set();
    catFishData.forEach((f) => f.times?.forEach((t) => catTimes.add(t)));
    Array.from(catTimes)
      .sort()
      .forEach((t) => {
        const opt = document.createElement("option");
        opt.value = t;
        opt.textContent =
          t === "00-06"
            ? "00:00〜06:00"
            : t === "06-12"
              ? "06:00〜12:00"
              : t === "12-18"
                ? "12:00〜18:00"
                : t === "18-00"
                  ? "18:00〜00:00"
                  : t;
        catTimeFilter.appendChild(opt);
      });

    // 天候（固定選択肢のためHTML側に定義済み。動的構築不要）

    catFilterOptionsReady = true;
    applyAnimalFilterState({
      ...getDefaultFilterState("animals"),
      ...(getSavedFilterStateForBook("animals") || {}),
    });

    // イベントリスナー
    catPlace1Filter.addEventListener("change", () => {
      buildCatPlace2Options(catPlace1Filter.value);
      renderPage3FishList();
      saveFilterState();
    });
    [catPlace2Filter, catTimeFilter, catWeatherFilter].forEach((el) => {
      el.addEventListener("change", renderPage3FishList);
      el.addEventListener("change", () => saveFilterState());
    });
  }

  initPage3();
  initPageDog();
  initPageWild();
  initAnimalStickyNameBar();

  // 動物タイプ切り替えセレクター
  const animalTypeSelect = document.getElementById("animalTypeSelect");
  if (animalTypeSelect) {
    animalTypeSelect.addEventListener("change", () => {
      const type = animalTypeSelect.value;
      const catSection = document.getElementById("animalSection-cat");
      const dogSection = document.getElementById("animalSection-dog");
      const wildSection = document.getElementById("animalSection-wild");
      if (catSection) catSection.hidden = type !== "cat";
      if (dogSection) dogSection.hidden = type !== "dog";
      if (wildSection) wildSection.hidden = type !== "wild";
      saveFilterState();
    });
  }

  initPageTest();

  // 全フィルター変更時に自動保存
  [
    hobbyFilter,
    bioLevelFishInput,
    bioLevelInsectInput,
    bioLevelBirdInput,
    seasonFilter,
    eventnameFilter,
    timeFilter,
    place1Filter,
    place2Filter,
    weatherFilter,
    hobbyFilterPage2,
    hobbyModeFilterPage2,
    userLevelGardenPage2Input,
    userLevelCookingPage2Input,
    seasonFilterPage2,
    eventnameFilterPage2,
    sortPage2,
    fishSubFilter,
  ].forEach((el) =>
    el?.addEventListener("change", () => saveFilterState()),
  );
  searchInput?.addEventListener("input", () => saveFilterState());
  searchInputPage2?.addEventListener("input", () => saveFilterState());
  ingredientSearchInputPage2?.addEventListener("input", () =>
    saveFilterState(),
  );

  // 検索リセットボタン
  resetFilterBtn?.addEventListener("click", resetFiltersPage1);
  resetFilterBtnPage2?.addEventListener("click", resetFiltersPage2);
  resetFilterBtnCat?.addEventListener("click", resetFiltersCat);
  [
    bioLevelShellInput,
    timeFilterShell,
    weatherFilterShell,
    sortShellSelect,
  ].forEach((el) => {
    el?.addEventListener("change", () => saveFilterState());
    el?.addEventListener("change", filterShell);
  });
  searchInputShell?.addEventListener("input", () => {
    filterShell();
    saveFilterState();
  });
  resetFilterBtnShell?.addEventListener("click", resetFiltersShell);
  acquiredToggleShell?.addEventListener("click", () => {
    showAcquiredShell = !showAcquiredShell;
    if (!showAcquiredShell) {
      showFiveStarShell = false;
      showMasterShell = false;
    }
    updateToggleButtonsShell();
    saveState();
    filterShell();
  });
  star5ToggleShell?.addEventListener("click", () => {
    showFiveStarShell = !showFiveStarShell;
    if (showFiveStarShell && !showAcquiredShell) showAcquiredShell = true;
    updateToggleButtonsShell();
    saveState();
    filterShell();
  });
  masterToggleShell?.addEventListener("click", () => {
    showMasterShell = !showMasterShell;
    if (showMasterShell && !showAcquiredShell) showAcquiredShell = true;
    updateToggleButtonsShell();
    saveState();
    filterShell();
  });
  starMasterModeToggleShell?.addEventListener("click", () => {
    starMasterFilterModeShell =
      starMasterFilterModeShell === "or" ? "and" : "or";
    updateToggleButtonsShell();
    saveState();
    filterShell();
  });
  filterShell();
  document.addEventListener("heartpia:bookchange", () => {
    if (document.documentElement.dataset.activeBookId === "cleaning")
      filterShell();
  });
}

// =======================
// 食材チップ 長押し拡大
// =======================

/**
 * 料理カードの食材チップを長押し（400ms）すると拡大ポップアップを表示する。
 * タッチ（スマホ）とマウス（PC）の両方に対応する。
 * 長押し後のクリックでカードがフリップしないようにキャプチャ段階でブロックする。
 */
(function setupFoodChipZoom() {
  const LONG_PRESS_MS = 400;
  let zoomEl = null;
  let longPressTimer = null;
  let pendingCancel = false;

  function getOrCreateZoom() {
    if (!zoomEl) {
      zoomEl = document.createElement("div");
      zoomEl.id = "food-chip-zoom";
      zoomEl.innerHTML =
        '<img id="food-chip-zoom-img" src="" alt="">' +
        '<div id="food-chip-zoom-text"></div>';
      document.body.appendChild(zoomEl);
    }
    return zoomEl;
  }

  function showZoom(chip) {
    const el = getOrCreateZoom();
    const zoomImg = el.querySelector("#food-chip-zoom-img");
    const zoomText = el.querySelector("#food-chip-zoom-text");

    if (chip.classList.contains("food-chip")) {
      const img = chip.querySelector(".food-chip-img");
      const text = chip.querySelector(".food-chip-text");
      if (!img || !text) return;
      zoomImg.src = img.src;
      zoomImg.alt = img.alt;
      zoomImg.style.display = "";
      zoomText.textContent = text.textContent;
    } else {
      const label = chip.dataset.label;
      if (!label) return;
      const chipImg = chip.querySelector(".card-weather-chip-img");
      if (chipImg) {
        zoomImg.src = chipImg.src;
        zoomImg.alt = chipImg.alt;
        zoomImg.style.display = "";
      } else {
        zoomImg.style.display = "none";
      }
      zoomText.textContent = label;
    }

    const rect = chip.getBoundingClientRect();
    // ポップアップをチップの上に配置（固定値: 幅120px + 余白）
    const hasImg = zoomImg.style.display !== "none";
    el.classList.toggle("text-only", !hasImg);
    const popupW = hasImg ? 120 : el.offsetWidth || 120;
    const popupH = hasImg ? 164 : 52; // image(120)+padding(16)+gap(6)+text(~22) or text only
    let left = rect.left + rect.width / 2 - popupW / 2;
    let top = rect.top - popupH - 8;

    left = Math.max(8, Math.min(window.innerWidth - popupW - 8, left));
    if (top < 8) top = rect.bottom + 8;

    el.style.left = left + "px";
    el.style.top = top + "px";
    el.classList.add("visible");
  }

  function hideZoom() {
    if (zoomEl) zoomEl.classList.remove("visible");
  }

  // タッチ (スマホ)
  document.addEventListener(
    "touchstart",
    function (e) {
      const chip = e.target.closest(
        ".food-chip, .card-time-badge, .card-weather-chip",
      );
      if (!chip) return;
      pendingCancel = false;
      clearTimeout(longPressTimer);
      longPressTimer = setTimeout(function () {
        pendingCancel = true;
        showZoom(chip);
      }, LONG_PRESS_MS);
    },
    { passive: true },
  );

  document.addEventListener("touchend", function () {
    clearTimeout(longPressTimer);
    if (pendingCancel) hideZoom();
  });

  document.addEventListener("touchcancel", function () {
    clearTimeout(longPressTimer);
    hideZoom();
    pendingCancel = false;
  });

  // マウス (PC)
  document.addEventListener("mousedown", function (e) {
    const chip = e.target.closest(
      ".food-chip, .card-time-badge, .card-weather-chip",
    );
    if (!chip) return;
    pendingCancel = false;
    clearTimeout(longPressTimer);
    longPressTimer = setTimeout(function () {
      pendingCancel = true;
      showZoom(chip);
    }, LONG_PRESS_MS);
  });

  document.addEventListener("mouseup", function () {
    clearTimeout(longPressTimer);
    if (pendingCancel) hideZoom();
  });

  // 料理食材画像の長押しメニュー（新しいタブ/保存）を抑止
  document.addEventListener(
    "contextmenu",
    function (e) {
      if (e.target.closest(".food-chip-img, .card-weather-chip-img")) {
        e.preventDefault();
      }
    },
    true,
  );

  document.addEventListener(
    "dragstart",
    function (e) {
      if (e.target.closest(".food-chip-img, .card-weather-chip-img")) {
        e.preventDefault();
      }
    },
    true,
  );

  // ウィンドウ外にカーソルが出たときにリセット
  document.addEventListener("mouseleave", function (e) {
    if (e.target === document.documentElement) {
      clearTimeout(longPressTimer);
      hideZoom();
      pendingCancel = false;
    }
  });

  // 長押し後のクリックでカードがフリップしないようにキャプチャ段階でブロック
  document.addEventListener(
    "click",
    function (e) {
      if (pendingCancel) {
        e.stopPropagation();
        pendingCancel = false;
      }
    },
    true,
  );
})();


init();
