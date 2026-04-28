/**
 * Sohan-Agri — mandi_live.js
 * Aligned with real AMIS scraper data structure:
 *   { source, scraped_at, prices: [{ id, crop, name, market, min, max, avg, change_pct, unit, icon }] }
 *
 * Features:
 *  - City-tab based filtering (Multan, Bahawalpur, DG Khan, etc.)
 *  - IndexedDB offline caching with graceful fallback
 *  - Bilingual commodity names (English + Urdu)
 *  - Search + sort within selected city
 *  - Skeleton loading states
 *  - Live dot + timestamp badge
 */

const API_URL   = "/api/mandi-prices";
const CACHE_KEY = "sohan_mandi_prices_v2";   // bumped version — clears any old cache

// ── STATE ──
let ALL_DATA    = [];    // full prices array from API
let ACTIVE_CITY = "";    // currently selected city tab
let IS_OFFLINE  = false;

// ── URDU COMMODITY NAME MAP ──
// Keys are lowercase substrings matched against item.name
const UR_NAMES = {
    "wheat":           "گندم",
    "rice basmati":    "باسمتی چاول",
    "rice (irri)":     "آئی آر آر آئی چاول",
    "rice kainat":     "کائنات چاول",
    "sugar":           "چینی",
    "brown sugar":     "شکر",
    "maize":           "مکئی",
    "cotton":          "کپاس",
    "potato fresh":    "تازہ آلو",
    "potato store":    "ذخیرہ شدہ آلو",
    "potato":          "آلو",
    "onion":           "پیاز",
    "tomato":          "ٹماٹر",
    "mango":           "آم",
    "banana":          "کیلا",
    "apple":           "سیب",
    "chilli":          "مرچ",
    "green chilli":    "ہری مرچ",
    "red chilli":      "لال مرچ",
    "garlic (china)":  "چینی لہسن",
    "garlic (local)":  "دیسی لہسن",
    "garlic":          "لہسن",
    "ginger":          "ادرک",
    "gram black":      "کالا چنا",
    "gram pulse":      "چنے کی دال",
    "gram white":      "سفید چنا",
    "gram flour":      "بیسن",
    "gram":            "چنا",
    "moong pulse":     "موں کی دال",
    "moong":           "موں",
    "mash pulse":      "ماش کی دال",
    "mash":            "ماش",
    "masoor pulse":    "مسور کی دال",
    "masoor":          "مسور",
    "carrot":          "گاجر",
    "cabbage":         "بند گوبھی",
    "cauliflower":     "پھول گوبھی",
    "spinach":         "پالک",
    "cucumber":        "کھیرا",
    "bitter gourd":    "کریلا",
    "bottle gourd":    "کدو",
    "lady finger":     "بھنڈی",
    "okra":            "بھنڈی",
    "brinjal":         "بینگن",
    "capsicum":        "شملہ مرچ",
    "tinda":           "ٹنڈا",
    "zucchini":        "گھیا توری",
    "turnip":          "شلجم",
    "peas":            "مٹر",
    "watermelon":      "تربوز",
    "melon":           "خربوزہ",
    "sweet musk":      "شیریں خربوزہ",
    "guava":           "امرود",
    "pomegranate":     "انار",
    "grapes":          "انگور",
    "strawberry":      "اسٹرابیری",
    "loquat":          "لوکاٹ",
    "papaya":          "پپیتا",
    "peach":           "آڑو",
    "lemon":           "لیموں",
    "grapefruit":      "چکوترہ",
    "kinnow":          "کنو",
    "orange":          "مالٹا",
    "dates (aseel)":   "اصیل کھجور",
    "dates(irani)":    "ایرانی کھجور",
    "dates":           "کھجور",
    "groundnut":       "مونگ پھلی",
    "mustard":         "سرسوں",
    "rapeseed":        "تاریہ",
    "sesame":          "تِل",
    "sorghum":         "جوار",
    "millet":          "باجرہ",
    "jaggery":         "گڑ",
    "green fodder":    "ہری چارہ",
    "wheat straw":     "گندم کا بھوسہ",
    "sugarcane":       "گنا",
    "suger beet":      "چقندر",
    "sweet potato":    "شکر قندی",
    "cocoyam":         "اروی",
    "mint":            "پودینہ",
    "coriander":       "دھنیا",
    "green chickpeas": "چھولیا",
};

// ── CITY URDU NAMES ──
const CITY_UR = {
    "Multan":          "ملتان",
    "Bahawalpur":      "بہاولپور",
    "Dera Ghazi Khan": "ڈیرہ غازی خان",
    "Khanewal":        "خانیوال",
    "Muzaffargarh":    "مظفرگڑھ",
    "Rahim Yar Khan":  "رحیم یار خان",
    "Lodhran":         "لودھراں",
    "Vehari":          "وہاری",
};

// Stat card "hero" commodities in priority order
const HERO_KEYS = ["wheat", "cotton", "corn", "mango", "potato fresh", "sugar", "rice", "onion"];


// ════════════════════════════════════════════
//  BOOT
// ════════════════════════════════════════════
document.addEventListener("DOMContentLoaded", async () => {
    await loadPrices();
    buildCityTabs();
    renderAll();
});


// ════════════════════════════════════════════
//  DATA LOADING + CACHE
// ════════════════════════════════════════════
async function loadPrices() {
    try {
        const res  = await fetch(API_URL, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();

        ALL_DATA   = json.prices || [];
        IS_OFFLINE = false;

        await saveToCache(json);
        updateStatusBadge(json.scraped_at, false);

    } catch (err) {
        console.warn("[Mandi] API failed, trying cache:", err.message);
        IS_OFFLINE = true;

        const cached = await loadFromCache();
        if (cached) {
            ALL_DATA = cached.prices || [];
            updateStatusBadge(cached.scraped_at, true);
            document.getElementById("offlineBanner")?.classList.add("visible");
        } else {
            ALL_DATA = [];
            updateStatusBadge(null, true);
            document.getElementById("offlineBanner")?.classList.add("visible");
        }
    }
}

// ── IndexedDB helpers ──
function openDB() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open("sohan_agri_db", 2);
        req.onupgradeneeded = e => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains("mandi")) {
                db.createObjectStore("mandi", { keyPath: "key" });
            }
        };
        req.onsuccess = e => resolve(e.target.result);
        req.onerror   = e => reject(e.target.error);
    });
}

async function saveToCache(data) {
    try {
        const db = await openDB();
        const tx = db.transaction("mandi", "readwrite");
        tx.objectStore("mandi").put({ key: CACHE_KEY, data, saved_at: Date.now() });
    } catch (e) { console.warn("[Mandi] Cache write failed", e); }
}

async function loadFromCache() {
    try {
        const db = await openDB();
        return new Promise(resolve => {
            const req = db.transaction("mandi", "readonly").objectStore("mandi").get(CACHE_KEY);
            req.onsuccess = e => resolve(e.target.result ? e.target.result.data : null);
            req.onerror   = () => resolve(null);
        });
    } catch (e) { return null; }
}


// ════════════════════════════════════════════
//  STATUS BADGE
// ════════════════════════════════════════════
function updateStatusBadge(scrapedAt, offline) {
    const pillEl = document.getElementById("lastUpdatedPill");
    const fullEl = document.getElementById("lastUpdatedFull");
    const dotEl  = document.getElementById("liveDot");

    if (offline) {
        if (pillEl) pillEl.textContent = "Offline — Cached Data";
        if (dotEl)  { dotEl.className = "ml-live-dot stale"; }
    } else {
        if (pillEl) pillEl.textContent = `Live — ${scrapedAt || "Just now"}`;
        if (dotEl)  { dotEl.className = "ml-live-dot"; }
    }

    if (fullEl) fullEl.textContent = scrapedAt || "Unknown";
}


// ════════════════════════════════════════════
//  CITY TABS
// ════════════════════════════════════════════
function buildCityTabs() {
    // Extract unique cities from data, preserving natural order
    const cityOrder = ["Multan", "Bahawalpur", "Khanewal", "Muzaffargarh",
                       "Rahim Yar Khan", "Dera Ghazi Khan", "Lodhran", "Vehari"];

    const presentCities = cityOrder.filter(c => ALL_DATA.some(d => d.market === c));
    // Catch any city in data not in our order list
    const extraCities   = [...new Set(ALL_DATA.map(d => d.market))]
                            .filter(c => !presentCities.includes(c)).sort();

    const cities = [...presentCities, ...extraCities];

    // Set default to Multan if available, else first
    if (!ACTIVE_CITY || !cities.includes(ACTIVE_CITY)) {
        ACTIVE_CITY = cities.includes("Multan") ? "Multan" : (cities[0] || "");
    }

    const container = document.getElementById("cityTabs");
    if (!container) return;

    container.innerHTML = cities.map(city => {
        const urName = CITY_UR[city] || city;
        const count  = ALL_DATA.filter(d => d.market === city).length;
        return `
        <button
          class="ml-city-tab ${city === ACTIVE_CITY ? 'active' : ''}"
          onclick="switchCity('${city}')"
          title="${city} — ${urName} (${count} items)"
        >
          <span class="tab-en">${city}</span>
          <span class="tab-ur">${urName}</span>
        </button>`;
    }).join("");
}

window.switchCity = function(city) {
    ACTIVE_CITY = city;
    // Clear search when switching city
    const searchEl = document.getElementById("searchInput");
    if (searchEl) searchEl.value = "";

    // Refresh active tab highlight
    document.querySelectorAll(".ml-city-tab").forEach(btn => {
        btn.classList.toggle("active", btn.querySelector(".tab-en")?.textContent === city);
    });

    renderAll();
};


// ════════════════════════════════════════════
//  MAIN RENDER ORCHESTRATOR
// ════════════════════════════════════════════
function renderAll() {
    const cityData = ALL_DATA.filter(d => d.market === ACTIVE_CITY);

    renderCountBadge(cityData.length);
    renderStatCards(cityData);
    renderTable();          // uses search + sort state internally
    renderTrendCards();     // top movers across ALL cities for regional context
    renderBarChart(cityData);
}


// ════════════════════════════════════════════
//  COUNT BADGE
// ════════════════════════════════════════════
function renderCountBadge(count) {
    const el = document.getElementById("countBadge");
    if (el) el.textContent = `${count} item${count !== 1 ? "s" : ""}`;
}


// ════════════════════════════════════════════
//  STAT CARDS (top 4 hero commodities)
// ════════════════════════════════════════════
function renderStatCards(cityData) {
    const strip = document.getElementById("statsStrip");
    if (!strip) return;

    // Pick hero items in priority order
    let heroes = [];
    for (const key of HERO_KEYS) {
        const match = cityData.find(d => d.name.toLowerCase().includes(key));
        if (match && !heroes.some(h => h.id === match.id)) {
            heroes.push(match);
        }
        if (heroes.length >= 4) break;
    }
    // Fill remaining slots with first commodities in city data
    for (const d of cityData) {
        if (heroes.length >= 4) break;
        if (!heroes.some(h => h.id === d.id)) heroes.push(d);
    }

    if (heroes.length === 0) {
        strip.innerHTML = `<div style="grid-column:1/-1;padding:20px;color:rgba(255,255,255,0.4);text-align:center;">
            No data available for ${ACTIVE_CITY}
        </div>`;
        return;
    }

    strip.innerHTML = heroes.map(item => {
        const urName  = getUrduName(item.name);
        const changeCls = item.change_pct > 0 ? "up" : item.change_pct < 0 ? "down" : "flat";
        const changeStr = item.change_pct > 0 ? `▲ +${item.change_pct}%`
                        : item.change_pct < 0 ? `▼ ${item.change_pct}%`
                        : "No change";
        return `
        <div class="ml-stat-card">
          <div class="ml-stat-icon-row">
            <span class="ml-stat-icon">${item.icon}</span>
            <span class="ml-stat-en">${item.name}</span>
          </div>
          ${urName ? `<div class="ml-stat-ur">${urName}</div>` : ""}
          <div class="ml-stat-price">₨ ${item.avg.toLocaleString()}</div>
          <div class="ml-stat-label">Avg / ${item.unit}</div>
          <div class="ml-stat-change ${changeCls}">${changeStr}</div>
        </div>`;
    }).join("");
}


// ════════════════════════════════════════════
//  MAIN COMMODITY TABLE
// ════════════════════════════════════════════
window.renderTable = function() {
    const tbody   = document.getElementById("tableBody");
    const emptyEl = document.getElementById("emptyState");
    if (!tbody) return;

    let cityData = ALL_DATA.filter(d => d.market === ACTIVE_CITY);

    // Search filter
    const query = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
    if (query) {
        cityData = cityData.filter(d =>
            d.name.toLowerCase().includes(query) ||
            (getUrduName(d.name) || "").includes(query)
        );
    }

    // Sort
    const sort = document.getElementById("sortSelect")?.value || "default";
    if (sort === "avg_high")    cityData.sort((a, b) => b.avg - a.avg);
    if (sort === "avg_low")     cityData.sort((a, b) => a.avg - b.avg);
    if (sort === "name_az")     cityData.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "change_up")   cityData.sort((a, b) => b.change_pct - a.change_pct);
    if (sort === "change_down") cityData.sort((a, b) => a.change_pct - b.change_pct);

    if (cityData.length === 0) {
        tbody.innerHTML = "";
        emptyEl?.classList.remove("hidden");
        renderCountBadge(0);
        return;
    }

    emptyEl?.classList.add("hidden");
    renderCountBadge(cityData.length);

    tbody.innerHTML = cityData.map(item => {
        const urName    = getUrduName(item.name);
        const changeCls = item.change_pct > 0 ? "up" : item.change_pct < 0 ? "down" : "flat";
        const changeStr = item.change_pct > 0 ? `▲ +${item.change_pct}%`
                        : item.change_pct < 0 ? `▼ ${item.change_pct}%`
                        : "—";

        return `
        <tr>
          <td>
            <div class="ml-commodity-cell">
              <div class="ml-commodity-icon-wrap">${item.icon}</div>
              <div class="ml-commodity-texts">
                <div class="ml-commodity-name-en">${item.name}</div>
                ${urName ? `<div class="ml-commodity-name-ur">${urName}</div>` : ""}
              </div>
            </div>
          </td>
          <td class="right"><span class="ml-price-min">₨ ${item.min.toLocaleString()}</span></td>
          <td class="right"><span class="ml-price-max">₨ ${item.max.toLocaleString()}</span></td>
          <td class="right"><span class="ml-price-avg">₨ ${item.avg.toLocaleString()}</span></td>
          <td class="right">
            <span class="ml-change-badge ${changeCls}">${changeStr}</span>
          </td>
          <td><span class="ml-unit-tag">${item.unit}</span></td>
        </tr>`;
    }).join("");
};


// ════════════════════════════════════════════
//  TREND CARDS (top movers — all cities)
// ════════════════════════════════════════════
function renderTrendCards() {
    const el = document.getElementById("trendTable");
    if (!el) return;

    const movers = [...ALL_DATA]
        .filter(d => d.change_pct !== 0)
        .sort((a, b) => Math.abs(b.change_pct) - Math.abs(a.change_pct))
        .slice(0, 6);

    if (movers.length === 0) {
        el.innerHTML = `<tr><td style="color:var(--text-m);font-size:13px;padding:12px 0;">
            No price changes recorded yet.
        </td></tr>`;
        return;
    }

    el.innerHTML = movers.map(item => {
        const urName  = getUrduName(item.name);
        const isUp    = item.change_pct > 0;
        const valColor = isUp ? "#1a6b3a" : "#9b2a2a";
        const valStr   = `${isUp ? "▲ +" : "▼ "}${item.change_pct}%`;
        return `
        <tr>
          <td class="name-cell">
            <span class="en">${item.icon} ${item.name} <span style="color:var(--text-m);font-weight:500;">(${item.market})</span></span>
            ${urName ? `<span class="ur">${urName}</span>` : ""}
          </td>
          <td class="val" style="color:${valColor};">${valStr}</td>
        </tr>`;
    }).join("");
}


// ════════════════════════════════════════════
//  BAR CHART (top 6 by avg price in active city)
// ════════════════════════════════════════════
function renderBarChart(cityData) {
    const el = document.getElementById("barChart");
    if (!el) return;

    if (!cityData || cityData.length === 0) {
        el.innerHTML = `<p style="font-size:13px;color:var(--text-m);">No data for ${ACTIVE_CITY}.</p>`;
        return;
    }

    // Top 6 by avg price
    const top6   = [...cityData].sort((a, b) => b.avg - a.avg).slice(0, 6);
    const maxAvg = top6[0]?.avg || 1;

    el.innerHTML = top6.map((item, i) => {
        const pct    = Math.round((item.avg / maxAvg) * 100);
        const urName = getUrduName(item.name);
        const fillCls = i === 0 ? "" : i < 3 ? "" : "amber";
        return `
        <div class="ml-mini-bar">
          <div class="ml-mini-bar-labels">
            <span class="lbl-en">${item.icon} ${item.name.length > 12 ? item.name.slice(0,11)+"…" : item.name}</span>
            ${urName ? `<span class="lbl-ur">${urName}</span>` : ""}
          </div>
          <div class="ml-mini-bar-track">
            <div class="ml-mini-bar-fill ${fillCls}" style="width:${pct}%;"></div>
          </div>
          <div class="ml-mini-bar-val">₨${(item.avg/1000).toFixed(1)}k</div>
        </div>`;
    }).join("");
}


// ════════════════════════════════════════════
//  URDU NAME LOOKUP (longest-match, case-insensitive)
// ════════════════════════════════════════════
function getUrduName(englishName) {
    const lower = englishName.toLowerCase();
    // Try longest key match first for accuracy
    const keys  = Object.keys(UR_NAMES).sort((a, b) => b.length - a.length);
    for (const key of keys) {
        if (lower.includes(key)) return UR_NAMES[key];
    }
    return "";
}