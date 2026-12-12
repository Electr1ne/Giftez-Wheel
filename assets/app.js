const GIFTEZ_CONFIG = {
  BOT_API_URL: (window.GIFTEZ_API_URL || localStorage.getItem("giftez_api_url") || "https://bot-1795292735-3673-electr1ne.bothost.tech"),
  CHANNEL_USERNAME: "gift_e_z",
  SECOND_CHANNEL_USERNAME: "giftezup_tg",
  ADMIN_IDS: [963968579],
  CACHE_KEY: "giftezup_winter_cache_v13",
  EASTER_2021_DEADLINE_TS: 1798750800,
  IMAGES: {
    daily: "./daily.png",
    starter: "./starter.png",
    morozniy: "./morozniy.png",
    sever: "./sever.png",
    newyear: "./newyear.png",
    rose: "./rose.png",
    bear: "./bear.png",
    gift: "./gift.png",
    heart: "./heart.png",
    bottle: "./bottle.png",
    cake: "./cake.png",
    rocket: "./rocket.png",
    ring: "./ring.png",
    nothing: "./nothing.png",
    popit: "./popit.png",
    badge: "./badge.png"
  }
};

const USER_BADGES_META = {
  retro_2021: {
    id: "retro_2021",
    title: "Архив #2021",
    icon: "./badge.png",
    desc: "Секретный значок для тех, кто сам нашёл скрытую частоту до наступления нового года."
  }
};

const GIFTS_CATALOG = {
  bear:   { id: "bear",   name: "Мишка",   stars: 15,  payout: 13, icon: "bear.png" },
  heart:  { id: "heart",  name: "Сердце",  stars: 15,  payout: 13, icon: "heart.png" },
  rose:   { id: "rose",   name: "Роза",    stars: 25,  payout: 21, icon: "rose.png" },
  gift:   { id: "gift",   name: "Коробка", stars: 25,  payout: 21, icon: "gift.png" },
  bottle: { id: "bottle", name: "Напиток", stars: 50,  payout: 43, icon: "bottle.png" },
  cake:   { id: "cake",   name: "Торт",    stars: 50,  payout: 43, icon: "cake.png" },
  rocket: { id: "rocket", name: "Ракета",  stars: 50,  payout: 43, icon: "rocket.png" },
  ring:   { id: "ring",   name: "Кольцо",  stars: 100, payout: 85, icon: "ring.png" }
};

const FALLBACK_SVG = {
  bear: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 64 64" fill="none"><circle cx="18" cy="18" r="8" fill="#0284c7"/><circle cx="46" cy="18" r="8" fill="#0284c7"/><circle cx="32" cy="34" r="18" fill="#38bdf8"/><ellipse cx="32" cy="38" rx="8" ry="6" fill="#e0f2fe"/><circle cx="26" cy="30" r="2.2" fill="#0f172a"/><circle cx="38" cy="30" r="2.2" fill="#0f172a"/><circle cx="32" cy="36" r="2.5" fill="#0f172a"/></svg>`)}`,
  rose: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 64 64" fill="none"><path d="M32 34V56" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/><path d="M20 22C20 14 26 10 32 10C38 10 44 14 44 22C44 30 38 35 32 35C26 35 20 30 20 22Z" fill="#f43f5e"/><circle cx="32" cy="21" r="4" fill="#ffe4e6"/></svg>`)}`,
  heart: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 64 64" fill="none"><path d="M32 52C32 52 12 38 12 23C12 16 17 11 23 11C27 11 30 13 32 16C34 13 37 11 41 11C47 11 52 16 52 23C52 38 32 52 32 52Z" fill="#ec4899"/></svg>`)}`,
  gift: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 64 64" fill="none"><rect x="12" y="26" width="40" height="28" rx="6" fill="#6366f1"/><rect x="10" y="18" width="44" height="10" rx="4" fill="#818cf8"/><rect x="29" y="18" width="6" height="36" fill="#fbbf24"/></svg>`)}`,
  bottle: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 64 64" fill="none"><rect x="24" y="22" width="16" height="32" rx="6" fill="#38bdf8"/><rect x="28" y="10" width="8" height="12" rx="2" fill="#fbbf24"/></svg>`)}`,
  cake: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 64 64" fill="none"><rect x="14" y="30" width="36" height="22" rx="6" fill="#818cf8"/><rect x="30" y="16" width="4" height="14" fill="#fbbf24"/></svg>`)}`,
  rocket: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 64 64" fill="none"><path d="M32 10C40 18 44 30 42 42H22C20 30 24 18 32 10Z" fill="#38bdf8"/><circle cx="32" cy="28" r="5" fill="#e0f2fe"/><path d="M26 42L32 54L38 42H26Z" fill="#fbbf24"/></svg>`)}`,
  ring: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="36" r="15" stroke="#fbbf24" stroke-width="5"/><polygon points="32,10 24,19 32,24 40,19" fill="#7dd3fc"/></svg>`)}`,
  nothing: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg>`)}`,
  badge: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.1"><rect x="2" y="5" width="20" height="14" rx="3" fill="#0f172a"/><circle cx="8" cy="12" r="2.2"/><circle cx="16" cy="12" r="2.2"/><line x1="10.2" y1="12" x2="13.8" y2="12"/></svg>`)}`
};

const DEFAULT_CASES_LIST = [
  {
    id: "daily",
    page: "case-daily.html",
    name: "Ежедневный кейс",
    price: 0,
    reroll_price: 0,
    is_daily: true,
    badge: "24Ч",
    icon: "daily.png",
    fallbackKey: "gift",
    items: [
      { label: "Ничего", type: "nothing", gift: "nothing", icon: "nothing.png" },
      { label: "1 ★", type: "stars", gift: "stars", icon: "star" },
      { label: "2–5 ★", type: "stars", gift: "stars", icon: "star" },
      { label: "Мишка (15 ★)", type: "gift", gift: "bear", icon: "bear.png" },
      { label: "Роза (25 ★)", type: "gift", gift: "rose", icon: "rose.png" }
    ]
  },
  {
    id: "starter",
    page: "case-starter.html",
    name: "Стартовый",
    price: 5,
    reroll_price: 3,
    is_daily: false,
    badge: "ЗИМА",
    icon: "starter.png",
    fallbackKey: "bear",
    items: [
      { label: "1–2 ★", type: "stars", gift: "stars", icon: "star" },
      { label: "3–5 ★", type: "stars", gift: "stars", icon: "star" },
      { label: "Мишка (15 ★)", type: "gift", gift: "bear", icon: "bear.png" },
      { label: "Роза (25 ★)", type: "gift", gift: "rose", icon: "rose.png" }
    ]
  },
  {
    id: "morozniy",
    page: "case-morozniy.html",
    name: "Морозный",
    price: 12,
    reroll_price: 7,
    is_daily: false,
    badge: "ТОП",
    icon: "morozniy.png",
    fallbackKey: "rose",
    items: [
      { label: "2–5 ★", type: "stars", gift: "stars", icon: "star" },
      { label: "6–11 ★", type: "stars", gift: "stars", icon: "star" },
      { label: "Сердце (15 ★)", type: "gift", gift: "heart", icon: "heart.png" },
      { label: "Коробка (25 ★)", type: "gift", gift: "gift", icon: "gift.png" },
      { label: "Напиток (50 ★)", type: "gift", gift: "bottle", icon: "bottle.png" }
    ]
  },
  {
    id: "sever",
    page: "case-sever.html",
    name: "Северный",
    price: 25,
    reroll_price: 15,
    is_daily: false,
    badge: "NEW",
    icon: "sever.png",
    fallbackKey: "rocket",
    items: [
      { label: "5–12 ★", type: "stars", gift: "stars", icon: "star" },
      { label: "13–22 ★", type: "stars", gift: "stars", icon: "star" },
      { label: "Торт (50 ★)", type: "gift", gift: "cake", icon: "cake.png" },
      { label: "Ракета (50 ★)", type: "gift", gift: "rocket", icon: "rocket.png" },
      { label: "Кольцо (100 ★)", type: "gift", gift: "ring", icon: "ring.png" }
    ]
  },
  {
    id: "newyear",
    page: "case-newyear.html",
    name: "Новогодний",
    price: 50,
    reroll_price: 30,
    is_daily: false,
    badge: "VIP",
    icon: "newyear.png",
    fallbackKey: "ring",
    items: [
      { label: "25–45 ★", type: "stars", gift: "stars", icon: "star" },
      { label: "55–85 ★", type: "stars", gift: "stars", icon: "star" },
      { label: "100–140 ★", type: "stars", gift: "stars", icon: "star" },
      { label: "Кольцо (100 ★)", type: "gift", gift: "ring", icon: "ring.png" },
      { label: "Джекпот 200–250 ★", type: "stars", gift: "stars", icon: "star" }
    ]
  }
];

const tg = window.Telegram?.WebApp;
if (tg) {
  try {
    tg.ready();
    tg.expand();
  } catch (_) {}
}

function prefetchAppPages() {
  const pages = ["index.html", "requests.html", "bonuses.html", "profile.html", "upgrader.html", "case-daily.html", "advent.html"];
  pages.forEach((href) => {
    if (document.querySelector(`link[rel="prefetch"][href="${href}"]`)) return;
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.href = href;
    document.head.appendChild(link);
  });
}

function getCurrentTgUserId() {
  const uid = tg?.initDataUnsafe?.user?.id;
  return uid ? Number(uid) : 0;
}

function checkIsAdmin(stateObj = null) {
  const uid = getCurrentTgUserId();
  if (uid && GIFTEZ_CONFIG.ADMIN_IDS.includes(uid)) {
    return true;
  }
  return Boolean(stateObj && stateObj.is_admin);
}

function apiUrl(path) {
  const base = (GIFTEZ_CONFIG.BOT_API_URL || "").replace(/\/+$/, "");
  return `${base}${path}`;
}

function getImageSrc(key) {
  if (!key) return FALLBACK_SVG.bear;
  if (key.endsWith(".png")) return `./${key}`;
  return GIFTEZ_CONFIG.IMAGES[key] || FALLBACK_SVG[key] || FALLBACK_SVG.bear;
}

function getFallbackSrc(key) {
  const clean = String(key || "bear").replace(".png", "");
  return FALLBACK_SVG[clean] || FALLBACK_SVG.bear;
}

function navigateToPage(targetFile) {
  const cleanTarget = String(targetFile || "index.html").replace(/^\/+/, "");
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  if (currentFile === cleanTarget) return;
  window.location.href = cleanTarget;
}

function openChannelByUsername(usernameOrHandle) {
  const handle = String(usernameOrHandle || GIFTEZ_CONFIG.CHANNEL_USERNAME || "gift_e_z")
    .trim()
    .replace(/^@+/, "")
    .replace(/^https?:\/\/t\.me\//i, "")
    .split("/")[0];
  const url = `https://t.me/${handle}`;
  if (tg && typeof tg.openTelegramLink === "function") {
    tg.openTelegramLink(url);
  } else {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

function openRequiredChannels(channelsList = null) {
  const rawList = Array.isArray(channelsList) && channelsList.length
    ? channelsList
    : [GIFTEZ_CONFIG.CHANNEL_USERNAME, GIFTEZ_CONFIG.SECOND_CHANNEL_USERNAME];
  rawList.forEach((ch, idx) => {
    setTimeout(() => openChannelByUsername(ch), idx * 240);
  });
}

async function fetchAdventState() {
  if (!tg?.initData) return { ok: false, message: "Открой в Telegram" };
  const r = await fetch(apiUrl("/api/bonus/advent/state"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ initData: tg.initData })
  });
  return r.json();
}

async function claimAdventDay(day) {
  if (!tg?.initData) return { ok: false, message: "Открой в Telegram" };
  const r = await fetch(apiUrl("/api/bonus/advent/claim"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ initData: tg.initData, day: Number(day) })
  });
  return r.json();
}

/* =========================================================
   ЗНАЧКИ ПОЛЬЗОВАТЕЛЕЙ, ПЛАШКА «АРХИВ #2021» И УВЕДОМЛЕНИЕ О НАХОДКЕ
========================================================= */
function ensureBadgeStylesAndModal() {
  if (!document.getElementById("giftezBadgeStyles")) {
    const styleEl = document.createElement("style");
    styleEl.id = "giftezBadgeStyles";
    styleEl.textContent = `
      .gz-user-badge-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        padding: 0;
        border: 0;
        background: transparent;
        cursor: pointer;
        flex-shrink: 0;
        vertical-align: middle;
        border-radius: 6px;
        transition: transform 0.14s ease;
      }
      .gz-user-badge-btn.is-profile {
        width: 30px;
        height: 30px;
      }
      .gz-user-badge-btn:active {
        transform: scale(0.88);
      }
      .gz-user-badge-btn img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        display: block;
        filter: drop-shadow(0 0 6px rgba(56, 189, 248, 0.58));
      }
      .gz-logo-lock-inline {
        display: none;
        align-items: center;
        gap: 3px;
        margin-top: 2px;
      }
      .gz-logo-lock-inline.open {
        display: inline-flex;
      }
      .gz-lock-digit {
        width: 14px;
        height: 16px;
        border-radius: 4px;
        background: rgba(15, 23, 42, 0.95);
        border: 1px solid rgba(148, 163, 184, 0.28);
        color: #94a3b8;
        font-size: 10px;
        font-weight: 900;
        font-variant-numeric: tabular-nums;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .gz-lock-digit.active {
        border-color: #38bdf8;
        color: #ffffff;
        box-shadow: 0 0 6px rgba(56, 189, 248, 0.45);
      }
      .gz-lock-digit.done {
        border-color: rgba(52, 211, 153, 0.55);
        color: #6ee7b7;
      }
      .gz-lock-sep {
        color: rgba(148, 163, 184, 0.5);
        font-size: 9px;
        font-weight: 900;
      }
      .gz-badge-sheet {
        width: 100%;
        max-width: 340px;
        background: #0d1322;
        border: 1px solid var(--border-strong);
        border-radius: 22px;
        padding: 18px 16px;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 10px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.78);
        animation: enterSoft 0.18s ease;
      }
      .gz-badge-sheet-icon {
        width: 60px;
        height: 60px;
        border-radius: 16px;
        background: radial-gradient(circle at 50% 35%, rgba(56, 189, 248, 0.24), rgba(15, 23, 42, 0.9));
        border: 1px solid rgba(125, 211, 252, 0.42);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 10px;
      }
      .gz-badge-sheet-icon img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        filter: drop-shadow(0 0 10px rgba(56, 189, 248, 0.65));
      }
    `;
    document.head.appendChild(styleEl);
  }

  if (!document.getElementById("gzBadgeInfoBackdrop")) {
    const bd = document.createElement("div");
    bd.id = "gzBadgeInfoBackdrop";
    bd.className = "backdrop";
    bd.innerHTML = `
      <div class="gz-badge-sheet" onclick="event.stopPropagation()">
        <div class="gz-badge-sheet-icon">
          <img id="gzBadgeModalImg" src="./badge.png" onerror="this.src=getFallbackSrc('badge')" alt="" />
        </div>
        <div style="font-size:17px;font-weight:900;color:#f8fafc;" id="gzBadgeModalTitle">Архив #2021</div>
        <div style="font-size:13px;color:#e2e8f0;line-height:1.48;white-space:normal;word-break:break-word;" id="gzBadgeModalDesc">
          Секретный значок для тех, кто сам нашёл скрытую частоту до наступления нового года.
        </div>
        <button type="button" class="btn-main" id="gzBadgeModalCloseBtn" style="height:40px;min-height:40px;margin-top:4px;">Понятно</button>
      </div>
    `;
    bd.onclick = () => bd.classList.remove("open");
    document.body.appendChild(bd);
    document.getElementById("gzBadgeModalCloseBtn").onclick = () => bd.classList.remove("open");
  }
}

function showEasterCassetteNotice(titleText, bodyText) {
  ensureBadgeStylesAndModal();
  const imgEl = document.getElementById("gzBadgeModalImg");
  const titleEl = document.getElementById("gzBadgeModalTitle");
  const descEl = document.getElementById("gzBadgeModalDesc");
  if (imgEl) imgEl.src = "./badge.png";
  if (titleEl) titleEl.textContent = titleText;
  if (descEl) descEl.textContent = bodyText;
  document.getElementById("gzBadgeInfoBackdrop").classList.add("open");
}

function openBadgeInfoModal(badgeId = "retro_2021") {
  ensureBadgeStylesAndModal();
  const meta = USER_BADGES_META[badgeId] || USER_BADGES_META.retro_2021;
  const imgEl = document.getElementById("gzBadgeModalImg");
  const titleEl = document.getElementById("gzBadgeModalTitle");
  const descEl = document.getElementById("gzBadgeModalDesc");
  if (imgEl) imgEl.src = meta.icon;
  if (titleEl) titleEl.textContent = meta.title;
  if (descEl) descEl.textContent = meta.desc;
  document.getElementById("gzBadgeInfoBackdrop").classList.add("open");
}

function renderUserBadgesInline(badges, variant = "default") {
  if (!Array.isArray(badges) || !badges.length) return "";
  ensureBadgeStylesAndModal();
  const extraCls = variant === "profile" ? " is-profile" : "";
  return badges
    .map((bId) => {
      const meta = USER_BADGES_META[bId];
      if (!meta) return "";
      return `<button type="button" class="gz-user-badge-btn${extraCls}" title="${escapeHtml(meta.title)}" onclick="event.preventDefault();event.stopPropagation();openBadgeInfoModal('${escapeHtml(meta.id)}');"><img src="${escapeHtml(meta.icon)}" onerror="this.src=getFallbackSrc('badge')" alt="" /></button>`;
    })
    .join("");
}

let volumePct = Number(localStorage.getItem("giftez_vol_pct") ?? 62);
let lastNonZeroVolume = volumePct > 0 ? volumePct : 62;
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playTick() {
  if (volumePct <= 0) return;
  try {
    const c = getAudioCtx();
    const osc = c.createOscillator();
    const gain = c.createGain();
    const peak = (volumePct / 100) * 0.22;
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, c.currentTime);
    osc.frequency.exponentialRampToValueAtTime(170, c.currentTime + 0.032);
    gain.gain.setValueAtTime(Math.max(0.0005, peak), c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.032);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start();
    osc.stop(c.currentTime + 0.034);
  } catch (_) {}
}

function playWin() {
  if (volumePct <= 0) return;
  try {
    const c = getAudioCtx();
    const peak = (volumePct / 100) * 0.34;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "sine";
      const t = c.currentTime + i * 0.09;
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(Math.max(0.0005, peak), t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.29);
    });
  } catch (_) {}
}

function toggleGlobalMute() {
  if (volumePct > 0) {
    lastNonZeroVolume = volumePct;
    volumePct = 0;
  } else {
    volumePct = lastNonZeroVolume || 62;
  }
  localStorage.setItem("giftez_vol_pct", String(volumePct));
  syncMuteButtonUI();
  if (volumePct > 0) playTick();
}

function syncMuteButtonUI() {
  const btn = document.getElementById("globalMuteBtn");
  if (!btn) return;
  const muted = volumePct <= 0;
  btn.classList.toggle("muted", muted);
  btn.innerHTML = muted
    ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`
    : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`;
}

function startSnowfall() {
  if (document.getElementById("snowCanvas")) return;
  const c = document.createElement("canvas");
  c.id = "snowCanvas";
  c.className = "snow-canvas";
  document.body.prepend(c);

  const g = c.getContext("2d");
  let w = (c.width = window.innerWidth);
  let h = (c.height = window.innerHeight);

  window.addEventListener("resize", () => {
    w = c.width = window.innerWidth;
    h = c.height = window.innerHeight;
  });

  const flakes = Array.from({ length: 24 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1 + Math.random() * 2,
    vy: 0.35 + Math.random() * 0.65,
    vx: -0.22 + Math.random() * 0.44,
    a: 0.25 + Math.random() * 0.42
  }));

  function loop() {
    g.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.vy;
      f.x += f.vx;
      if (f.y > h) {
        f.y = -4;
        f.x = Math.random() * w;
      }
      if (f.x > w) f.x = 0;
      if (f.x < 0) f.x = w;

      g.beginPath();
      g.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      g.fillStyle = `rgba(224, 242, 254, ${f.a})`;
      g.fill();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

let toastTimer = null;
function toast(msg) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}

function escapeHtml(v) {
  return String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function cleanUsername(v) {
  return String(v || "").trim().replace(/^@+/, "").replace(/[^a-zA-Z0-9_]/g, "");
}

function getUserCacheKey() {
  // Telegram WebView may preserve sessionStorage between account switches.
  // Never reuse one player's cached balance/profile for another player.
  const uid = getCurrentTgUserId();
  return `${GIFTEZ_CONFIG.CACHE_KEY}_v14_${uid || "guest"}`;
}

function saveCache(state) {
  try {
    sessionStorage.setItem(getUserCacheKey(), JSON.stringify(state));
  } catch (_) {}
}

function loadCache() {
  try {
    const raw = sessionStorage.getItem(getUserCacheKey());
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function decomposeWithdrawClient(cost) {
  const n = Math.floor(Number(cost || 0));
  if (n < 15) return null;
  let best = null;
  for (let c100 = Math.floor(n / 100); c100 >= 0; c100--) {
    const r100 = n - c100 * 100;
    for (let c50 = Math.floor(r100 / 50); c50 >= 0; c50--) {
      const r50 = r100 - c50 * 50;
      for (let c25 = Math.floor(r50 / 25); c25 >= 0; c25--) {
        const r25 = r50 - c25 * 25;
        if (r25 % 15 === 0) {
          const c15 = r25 / 15;
          const totalItems = c100 + c50 + c25 + c15;
          if (!best || totalItems < best.totalItems) {
            const payout = c100 * 85 + c50 * 43 + c25 * 21 + c15 * 13;
            const parts = [];
            if (c100) parts.push(`${c100}× Кольцо (100→85 ★)`);
            if (c50) parts.push(`${c50}× Пакет 50★ (50→43 ★)`);
            if (c25) parts.push(`${c25}× Роза/Коробка (25→21 ★)`);
            if (c15) parts.push(`${c15}× Мишка/Сердце (15→13 ★)`);
            best = { cost: n, payout, totalItems, breakdown: parts.join(", ") };
          }
        }
      }
    }
  }
  return best;
}

function getNearestWithdrawSuggestionsClient(rawAmount) {
  const target = Math.max(15, Math.floor(Number(rawAmount || 15)));
  const found = [];
  for (let x = 15; x <= target + 60; x += 5) {
    const dec = decomposeWithdrawClient(x);
    if (dec) found.push(dec);
  }
  found.sort((a, b) => Math.abs(a.cost - target) - Math.abs(b.cost - target) || a.cost - b.cost);
  return found.slice(0, 4);
}

function renderSystemLockScreen(mode) {
  if (checkIsAdmin()) return;

  const isUpd = mode === "update";
  document.body.className = "locked-body";
  document.body.innerHTML = `
    <div class="lock-screen">
      <div class="lock-clock">
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1">
          <circle cx="12" cy="12" r="9"></circle>
          <polyline points="12 7 12 12 15.5 14"></polyline>
        </svg>
      </div>
      <h1 style="font-size:21px;font-weight:900;">${isUpd ? "Идёт обновление" : "Идут технические работы"}</h1>
      <p style="font-size:13.5px;color:var(--muted);line-height:1.45;">
        ${isUpd ? "Обновляем GiftezUp и готовим зимние новинки. Скоро вернёмся!" : "Исправляем и улучшаем работу сервиса. Скоро вернёмся!"}
      </p>
      <span class="lock-caption">${isUpd ? "Устанавливаем обновление" : "Работы уже ведутся"}</span>
    </div>
  `;
}

/* =========================================================
   4-ЗНАЧНЫЙ КОДОВЫЙ ЗАМОК ВНУТРИ ШАПКИ ЛОГОТИПА (2-0-2-1)
========================================================= */
function bindLogoEasterLock(brandEl, state, onRefresh) {
  ensureBadgeStylesAndModal();

  let digits = [0, 0, 0, 0];
  let slotIdx = 0;
  let active = false;
  let lockSubmitting = false;
  let stepTimer = null;
  let expireTimer = null;

  const subEl = brandEl.querySelector(".sub");
  const lockBox = document.createElement("div");
  lockBox.className = "gz-logo-lock-inline";
  lockBox.innerHTML = `
    <span class="gz-lock-digit" data-ld="0">0</span>
    <span class="gz-lock-sep">•</span>
    <span class="gz-lock-digit" data-ld="1">0</span>
    <span class="gz-lock-sep">•</span>
    <span class="gz-lock-digit" data-ld="2">0</span>
    <span class="gz-lock-sep">•</span>
    <span class="gz-lock-digit" data-ld="3">0</span>
  `;

  if (subEl && subEl.parentNode) {
    subEl.parentNode.insertBefore(lockBox, subEl.nextSibling);
  } else {
    brandEl.appendChild(lockBox);
  }

  function renderLockDigits() {
    lockBox.classList.toggle("open", active);
    if (subEl) {
      subEl.style.display = active ? "none" : "";
    }
    lockBox.querySelectorAll("[data-ld]").forEach((el) => {
      const idx = Number(el.getAttribute("data-ld"));
      el.textContent = String(digits[idx]);
      el.classList.toggle("active", active && idx === slotIdx);
      el.classList.toggle("done", active && idx < slotIdx);
    });
  }

  function resetLock() {
    if (stepTimer) clearTimeout(stepTimer);
    if (expireTimer) clearTimeout(expireTimer);
    stepTimer = null;
    expireTimer = null;
    digits = [0, 0, 0, 0];
    slotIdx = 0;
    active = false;
    renderLockDigits();
  }

  async function submitEasterCode(codeStr) {
    if (lockSubmitting) return;
    lockSubmitting = true;
    resetLock();

    if (!tg?.initData) {
      lockSubmitting = false;
      toast("Открой GiftezUp в Telegram");
      return;
    }

    try {
      const r = await fetch(apiUrl("/api/easter/2021"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ initData: tg.initData, code: codeStr })
      });
      const d = await r.json();
      lockSubmitting = false;

      if (d && d.ok) {
        if (Array.isArray(d.badges)) {
          state.badges = d.badges;
          saveCache(state);
        }
        playWin();
        if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred("success");
        const title = d.status === "already" ? "Архив #2021" : "Секрет разгадан!";
        const bodyTxt = d.message || "📼 Кассета перемотана на 2021-й... Воспроизведение начнётся 01.01 в 00:00.";
        showEasterCassetteNotice(title, bodyTxt);
        if (onRefresh) await onRefresh();
      } else if (d && d.message) {
        toast(d.message);
      }
    } catch (_) {
      lockSubmitting = false;
      toast("Ошибка сети");
    }
  }

  function scheduleTimers() {
    if (stepTimer) clearTimeout(stepTimer);
    if (expireTimer) clearTimeout(expireTimer);

    stepTimer = setTimeout(() => {
      if (!active) return;
      if (slotIdx < 3) {
        slotIdx += 1;
        renderLockDigits();
        scheduleTimers();
      } else {
        const finalCode = digits.join("");
        if (finalCode === "2021") {
          submitEasterCode(finalCode);
        } else {
          resetLock();
        }
      }
    }, 1650);

    expireTimer = setTimeout(() => {
      resetLock();
    }, 6500);
  }

  brandEl.onclick = (e) => {
    e.preventDefault();

    const nowSec = Math.floor(Date.now() / 1000);
    const deadlineTs = Number(state.easter_2021_deadline_ts || GIFTEZ_CONFIG.EASTER_2021_DEADLINE_TS);

    if (deadlineTs > 0 && nowSec >= deadlineTs) {
      resetLock();
      navigateToPage("index.html");
      return;
    }

    if (lockSubmitting) return;

    if (!active) {
      active = true;
      slotIdx = 0;
      digits = [1, 0, 0, 0];
    } else {
      digits[slotIdx] = (digits[slotIdx] + 1) % 10;
    }

    playTick();
    if (tg?.HapticFeedback) tg.HapticFeedback.selectionChanged();
    renderLockDigits();

    if (slotIdx === 3 && digits.join("") === "2021") {
      submitEasterCode("2021");
      return;
    }

    scheduleTimers();
  };
}

function mountHeader(state, onRefresh) {
  const host = document.getElementById("headerMount");
  if (!host) return;

  const u = tg?.initDataUnsafe?.user;
  const subLabel = u?.username ? `@${u.username}` : "Новогодний сезон";

  host.innerHTML = `
    <div class="top-bar fade-in">
      <a class="brand-box" href="index.html" id="brandHomeLink">
        <div class="brand-mark">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20 12v10H4V12M2 7h20v5H2zM12 7v15"/><path d="M12 7H7.5a2.5 2.5 0 1 1 2.5-2.5C10 6 12 7 12 7Zm0 0h4.5A2.5 2.5 0 1 0 14 4.5C14 6 12 7 12 7Z"/>
          </svg>
        </div>
        <div class="brand-text">
          <div class="title">GiftezUp</div>
          <div class="sub">${escapeHtml(subLabel)}</div>
        </div>
      </a>

      <div class="top-right">
        <div class="stars-pill">
          <span>★</span>
          <span id="hdrStarsCount">${Number(state.stars_balance || 0)}</span>
        </div>
        <button type="button" class="btn-topup-sm" id="btnOpenWallet">Кошелёк</button>
        <button type="button" class="volume-mute-btn" id="globalMuteBtn" title="Звук"></button>
      </div>
    </div>
  `;

  bindLogoEasterLock(document.getElementById("brandHomeLink"), state, onRefresh);

  syncMuteButtonUI();
  document.getElementById("globalMuteBtn").onclick = toggleGlobalMute;

  let modal = document.getElementById("walletBackdrop");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "walletBackdrop";
    modal.className = "backdrop";
    modal.innerHTML = `
      <div class="wallet-sheet" onclick="event.stopPropagation()">
        <div class="card-head wallet-modal-head">
          <h2 style="font-size:19px;font-weight:900;">Кошелёк</h2>
          <button type="button" class="btn-mini-refresh wallet-close-btn" id="closeWalletBtn" aria-label="Закрыть кошелёк" title="Закрыть">✕</button>
        </div>

        <div class="wallet-tabs">
          <button type="button" class="wallet-tab-btn active" id="wTabDeposit">Пополнение</button>
          <button type="button" class="wallet-tab-btn" id="wTabWithdraw">Вывод</button>
        </div>

        <div class="wallet-balance-card">
          <div class="row-sub">Баланс вашего кошелька</div>
          <div class="wallet-balance-val">
            <span id="wTotalBal">0</span>
            <span style="color:#fde047;">★</span>
          </div>
          <div class="row-sub" id="wWagerNote" style="margin-top:4px;">Доступно к выводу: 0 ★</div>
          <div class="row-sub" id="wPromoNote" style="margin-top:4px;color:#7dd3fc;display:none;"></div>
        </div>

        <div id="wDepositPane" style="display:flex;flex-direction:column;gap:10px;">
          <div class="row-sub">Введите сумму пополнения (от 1 ★)</div>
          <input type="number" class="field-input" id="topupStarsInput" min="1" max="10000" value="50" placeholder="Сумма" />
          <div class="row-sub">Промокод на бонус к пополнению</div>
          <div class="topup-promo-row" style="display:flex;gap:8px;">
            <input type="text" class="field-input" id="topupPromoInput" placeholder="Промокод" autocomplete="off" style="flex:1;min-width:0;" />
            <button type="button" class="btn-soft" id="topupPromoApplyBtn" style="white-space:nowrap;">Применить</button>
          </div>
          <div class="row-sub" id="topupPromoStatus" style="display:none;color:#7dd3fc;"></div>
          <div class="note-box" id="topupPromoPreview" style="display:none;border:1px solid rgba(125,211,252,.35);">
            С промокодом получите: <b id="topupPromoPreviewValue">0 ★</b>
          </div>

          <div class="chips-row-3">
            <button type="button" class="btn-soft" data-star-chip="10">10 ★</button>
            <button type="button" class="btn-soft" data-star-chip="25">25 ★</button>
            <button type="button" class="btn-soft" data-star-chip="50">50 ★</button>
          </div>

          <div class="row-sub">Пакеты пополнения</div>
          <div class="packs-grid-4">
            <button type="button" class="pack-btn" data-star-chip="50">50 ★</button>
            <button type="button" class="pack-btn" data-star-chip="100">100 ★</button>
            <button type="button" class="pack-btn" data-star-chip="250">250 ★</button>
            <button type="button" class="pack-btn" data-star-chip="500">500 ★</button>
          </div>

          <div class="note-box">
            Пополненные звёзды нельзя сразу вывести — сначала их нужно отыграть в кейсах или апгрейдере.
          </div>

          <button type="button" class="btn-main" id="confirmTopupBtn">Пополнить через Stars</button>
        </div>

        <div id="wWithdrawPane" style="display:none;flex-direction:column;gap:10px;">
          <div class="row-sub">Курс вывода (пакеты подарков в звёздах)</div>
          <div class="rate-pills-4">
            <div class="rate-pill" data-wd-preset="15"><span>15 ★</span><span>→ 13 ★</span></div>
            <div class="rate-pill" data-wd-preset="25"><span>25 ★</span><span>→ 21 ★</span></div>
            <div class="rate-pill" data-wd-preset="50"><span>50 ★</span><span>→ 43 ★</span></div>
            <div class="rate-pill" data-wd-preset="100"><span>100 ★</span><span>→ 85 ★</span></div>
          </div>

          <input type="number" class="field-input" id="wdAmountInput" min="15" step="5" value="15" placeholder="Сумма к выводу (напр. 15, 25, 40, 50)" />
          <div class="note-box" id="wdPreviewBox">К получению: <b>13 ★</b></div>
          <div id="wdSuggestionsRow" style="display:none;flex-wrap:wrap;gap:6px;"></div>

          <button type="button" class="btn-main" id="confirmWithdrawBtn">Создать заявку на вывод</button>
        </div>
      </div>
    `;
    modal.onclick = () => modal.classList.remove("open");
    document.body.appendChild(modal);
  }

  function syncWalletModalValues() {
    const total = Number(state.stars_balance || 0);
    const wag = Number(state.wager_left || 0);
    const avail = Math.max(0, total - wag);
    document.getElementById("wTotalBal").textContent = String(total);
    document.getElementById("wWagerNote").textContent = wag > 0
      ? `Доступно к выводу: ${avail} ★ (нужно отыграть ещё ${wag} ★)`
      : `Доступно к выводу: ${avail} ★`;

    const promoEl = document.getElementById("wPromoNote");
    const promo = state.pending_deposit_promo;
    if (promoEl) {
      if (promo && Number(promo.bonus_pct) > 0) {
        const capTxt = Number(promo.max_bonus_stars) > 0 ? `, макс. +${promo.max_bonus_stars} ★` : "";
        promoEl.style.display = "block";
        promoEl.textContent = `Активен промокод ${promo.code}: +${promo.bonus_pct}% к пополнению${capTxt}`;
      } else {
        promoEl.style.display = "none";
        promoEl.textContent = "";
      }
    }
    updateDepositPromoPreview();
  }

  function updateDepositPromoPreview() {
    const preview = document.getElementById("topupPromoPreview");
    const value = document.getElementById("topupPromoPreviewValue");
    const amountInput = document.getElementById("topupStarsInput");
    if (!preview || !value || !amountInput) return;

    const amount = Math.max(0, Math.floor(Number(amountInput.value || 0)));
    const promo = state.pending_deposit_promo;
    if (!promo || Number(promo.bonus_pct) <= 0) {
      preview.style.display = "none";
      return;
    }

    const exactBonus = amount * Number(promo.bonus_pct) / 100;
    let bonus = Math.floor(exactBonus);
    const cap = Number(promo.max_bonus_stars || 0);
    if (cap > 0) bonus = Math.min(bonus, cap);
    const minDeposit = Number(promo.min_deposit_stars || 0);
    const minForOneBonus = Math.ceil(100 / Number(promo.bonus_pct));
    const required = Math.max(minDeposit, minForOneBonus);
    preview.style.display = "block";
    if (amount < required || bonus < 1) {
      value.textContent = `Бонус по расчёту: ${exactBonus.toFixed(2).replace(/\.00$/, "")} ★. Для получения хотя бы 1 ★ бонуса увеличь пополнение минимум до ${required} ★${minDeposit > 0 ? ` (минимум промокода: ${minDeposit} ★)` : ""}.`;
      value.style.color = "#ffbd69";
    } else {
      const total = amount + bonus;
      value.textContent = `${total} ★ (пополнение ${amount} ★ + бонус ${bonus} ★)`;
      value.style.color = "";
    }
  }

  function updateWithdrawPreview() {
    const raw = Math.floor(Number(document.getElementById("wdAmountInput").value || 0));
    const box = document.getElementById("wdPreviewBox");
    const sugRow = document.getElementById("wdSuggestionsRow");
    const btn = document.getElementById("confirmWithdrawBtn");

    const dec = decomposeWithdrawClient(raw);
    if (dec) {
      box.innerHTML = `Спишется: <b>${dec.cost} ★</b> → К получению: <b>${dec.payout} ★</b><br/><span style="font-size:11px;">Пакеты: ${escapeHtml(dec.breakdown)}</span>`;
      sugRow.style.display = "none";
      btn.disabled = false;
      return;
    }

    const sugs = getNearestWithdrawSuggestionsClient(raw);
    box.innerHTML = `Сумма <b>${raw} ★</b> не делится ровно на пакеты 15 / 25 / 50 / 100 ★. Выбери ближайшую ровную сумму:`;
    sugRow.style.display = "flex";
    sugRow.innerHTML = sugs
      .map(
        (s) => `<button type="button" class="btn-ice-sm" data-pick-sug="${s.cost}" style="height:32px;min-height:32px;font-size:11.5px;">${s.cost} ★ → ${s.payout} ★</button>`
      )
      .join("");
    sugRow.querySelectorAll("[data-pick-sug]").forEach((b) => {
      b.onclick = () => {
        document.getElementById("wdAmountInput").value = b.getAttribute("data-pick-sug");
        updateWithdrawPreview();
      };
    });
    btn.disabled = true;
  }

  document.getElementById("btnOpenWallet").onclick = () => {
    syncWalletModalValues();
    updateWithdrawPreview();
    modal.classList.add("open");
  };
  document.getElementById("closeWalletBtn").onclick = () => modal.classList.remove("open");

  document.getElementById("wTabDeposit").onclick = () => {
    document.getElementById("wTabDeposit").classList.add("active");
    document.getElementById("wTabWithdraw").classList.remove("active");
    document.getElementById("wDepositPane").style.display = "flex";
    document.getElementById("wWithdrawPane").style.display = "none";
  };

  document.getElementById("wTabWithdraw").onclick = () => {
    document.getElementById("wTabWithdraw").classList.add("active");
    document.getElementById("wTabDeposit").classList.remove("active");
    document.getElementById("wDepositPane").style.display = "none";
    document.getElementById("wWithdrawPane").style.display = "flex";
    syncWalletModalValues();
    updateWithdrawPreview();
  };

  modal.querySelectorAll("[data-star-chip]").forEach((b) => {
    b.onclick = () => {
      document.getElementById("topupStarsInput").value = b.getAttribute("data-star-chip");
      updateDepositPromoPreview();
    };
  });

  modal.querySelectorAll("[data-wd-preset]").forEach((p) => {
    p.onclick = () => {
      document.getElementById("wdAmountInput").value = p.getAttribute("data-wd-preset");
      updateWithdrawPreview();
    };
  });

  document.getElementById("wdAmountInput").oninput = updateWithdrawPreview;
  document.getElementById("topupStarsInput").oninput = updateDepositPromoPreview;

  const topupPromoApplyBtn = document.getElementById("topupPromoApplyBtn");
  if (topupPromoApplyBtn) topupPromoApplyBtn.onclick = async () => {
    const input = document.getElementById("topupPromoInput");
    const code = String(input?.value || "").trim();
    if (!code) { toast("Введи промокод"); return; }
    topupPromoApplyBtn.disabled = true;
    try {
      const r = await fetch(apiUrl("/api/promo_redeem"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ initData: tg?.initData || "", code, deposit_only: true })
      });
      const d = await r.json();
      if (!d.ok) { toast(d.message || "Не удалось активировать промокод"); return; }
      if (d.reward_type !== "deposit_pct") {
        toast("Этот промокод не предназначен для бонуса к пополнению. Его можно активировать в разделе «Бонусы».");
        return;
      }
      if (onRefresh) await onRefresh();
      syncWalletModalValues();
      const status = document.getElementById("topupPromoStatus");
      if (status) {
        status.style.display = "block";
        status.textContent = d.message || "Бонус к пополнению активирован";
      }
      input.value = "";
      toast("Бонус к пополнению активирован!");
    } catch (_) { toast("Ошибка сети"); }
    finally { topupPromoApplyBtn.disabled = false; }
  };

  document.getElementById("confirmTopupBtn").onclick = async () => {
    const stars = Math.floor(Number(document.getElementById("topupStarsInput").value || 0));
    if (stars < 1) {
      toast("Минимум 1 ★");
      return;
    }
    if (!tg?.initData || !tg?.openInvoice) {
      toast("Оплата Stars доступна внутри Telegram");
      return;
    }
    const payBtn = document.getElementById("confirmTopupBtn");
    payBtn.disabled = true;
    try {
      const r = await fetch(apiUrl("/api/create_topup_invoice"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ initData: tg.initData, stars })
      });
      const d = await r.json();
      payBtn.disabled = false;
      if (!d.ok || !d.invoice_link) {
        toast(d.message || "Не удалось создать счёт");
        return;
      }
      tg.openInvoice(d.invoice_link, async (status) => {
        if (status === "paid") {
          modal.classList.remove("open");
          toast(`Баланс пополнен на ${stars} ★!`);
          if (onRefresh) await onRefresh();
        } else {
          toast("Оплата отменена");
        }
      });
    } catch (_) {
      payBtn.disabled = false;
      toast("Ошибка сети");
    }
  };

  document.getElementById("confirmWithdrawBtn").onclick = async () => {
    const amount = Math.floor(Number(document.getElementById("wdAmountInput").value || 0));
    const uname = cleanUsername(tg?.initDataUnsafe?.user?.username || "");
    if (!uname) {
      toast("Укажи @username в профиле Telegram для вывода");
      return;
    }
    if (!tg?.initData) {
      toast("Открой в Telegram");
      return;
    }
    const wdBtn = document.getElementById("confirmWithdrawBtn");
    wdBtn.disabled = true;
    try {
      const r = await fetch(apiUrl("/api/withdraw_stars"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ initData: tg.initData, amount, username: uname })
      });
      const d = await r.json();
      wdBtn.disabled = false;
      if (!d.ok) {
        toast(d.message || "Ошибка вывода");
        return;
      }
      state.stars_balance = d.stars_balance;
      state.wager_left = d.wager_left;
      state.withdrawable_stars = d.withdrawable_stars;
      saveCache(state);
      updateStarsDisplay(state.stars_balance);
      syncWalletModalValues();
      playWin();
      modal.classList.remove("open");
      toast(`Заявка на ${d.payout_stars} ★ отправлена!`);
      if (onRefresh) await onRefresh();
    } catch (_) {
      wdBtn.disabled = false;
      toast("Ошибка сети");
    }
  };
}

function mountBottomNav(activeKey, state) {
  let wrap = document.getElementById("bottomNavWrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.id = "bottomNavWrap";
    wrap.className = "bottom-nav-wrap";
    document.body.appendChild(wrap);
  }

  const isAdmin = checkIsAdmin(state);

  const navIcons = {
    home: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.7 12 3l9 7.7v9.1a1.2 1.2 0 0 1-1.2 1.2h-4.9v-6.1H9.1V21H4.2A1.2 1.2 0 0 1 3 19.8z" fill="currentColor"/></svg>`,
    cases: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 9 4.7v9l-9 4.7-9-4.7v-9z" fill="currentColor" opacity=".96"/><path d="m3.3 7.5 8.7 4.7 8.7-4.7M12 12.2v9" fill="none" stroke="rgba(7,12,30,.72)" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
    bonuses: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18v12H3zM2 6h20v4H2zM11 6h2v15h-2z" fill="currentColor"/><path d="M12 6H7.4a2.4 2.4 0 1 1 2.4-2.4C9.8 5 12 6 12 6Zm0 0h4.6a2.4 2.4 0 1 0-2.4-2.4C14.2 5 12 6 12 6Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    profile: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm-9 9a9 9 0 0 1 18 0v1H3z" fill="currentColor"/></svg>`,
    admin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 2.1 1.2 2.4-.2 1.2 2.1 2.1 1.2-.2 2.4L21 11l-1.2 2.1.2 2.4-2.1 1.2-1.2 2.1-2.4-.2L12 20l-2.1-1.2-2.4.2-1.2-2.1-2.1-1.2.2-2.4L3 11l1.2-2.1L4 6.5l2.1-1.2 1.2-2.1 2.4.2z" fill="currentColor"/><circle cx="12" cy="11" r="3.2" fill="none" stroke="rgba(7,12,30,.72)" stroke-width="1.6"/></svg>`
  };
  const tabs = [
    { key: "home", href: "index.html", label: "Главная", icon: navIcons.home },
    { key: "cases", href: "cases.html", label: "Кейсы", icon: navIcons.cases },
    { key: "bonuses", href: "bonuses.html", label: "Бонусы", icon: navIcons.bonuses },
    { key: "profile", href: "profile.html", label: "Профиль", icon: navIcons.profile }
  ];
  if (isAdmin) {
    tabs.push({ key: "admin", href: "admin.html", label: "Админ", icon: navIcons.admin });
  }

  const activeIdx = Math.max(0, tabs.findIndex((t) => t.key === activeKey));

  wrap.innerHTML = `
    <div class="bottom-nav" style="--tabs-count:${tabs.length};--active-idx:${activeIdx};">
      <div class="nav-indicator"></div>
      ${tabs
        .map(
          (t) => `
            <a class="nav-tab ${t.key === activeKey ? "active" : ""}" href="${t.href}">
              <span class="nav-tab-icon">${t.icon || "•"}</span>
              <span class="nav-tab-label">${escapeHtml(t.label)}</span>
              ${typeof t.badge === "number" && t.badge > 0 ? `<span class="nav-tab-badge">${t.badge}</span>` : ""}
            </a>
          `
        )
        .join("")}
    </div>
  `;
}

function updateStarsDisplay(val) {
  const el = document.getElementById("hdrStarsCount");
  if (!el) return;
  const number = Number(val);
  el.textContent = Number.isFinite(number) ? String(number) : String(val ?? "—");
}

let publicSystemModeGatePromise = null;
function checkPublicSystemModeGate() {
  if (publicSystemModeGatePromise) return publicSystemModeGatePromise;

  publicSystemModeGatePromise = (async () => {
    try {
      const response = await fetch(apiUrl("/api/system-modes"), {
        method: "GET",
        cache: "no-store"
      });
      if (!response.ok) return false;
      const data = await response.json();
      if (!data || !data.ok) return false;

      const modes = data.system_modes || {};
      if (!checkIsAdmin() && (modes.update || modes.maintenance)) {
        renderSystemLockScreen(modes.update ? "update" : "maintenance");
        return true;
      }
    } catch (error) {
      // Если endpoint временно недоступен, остаётся запасная проверка через /api/state.
    }
    return false;
  })();

  return publicSystemModeGatePromise;
}

function initGiftezPage(activeKey, { requireAdmin = false, onStateReady = null } = {}) {
  startSnowfall();
  prefetchAppPages();
  ensureBadgeStylesAndModal();

  const cached = loadCache();
  const state = cached || {
    ok: true,
    is_subscribed: false,
    required_channels: [`@${GIFTEZ_CONFIG.CHANNEL_USERNAME}`, `@${GIFTEZ_CONFIG.SECOND_CHANNEL_USERNAME}`],
    is_admin: checkIsAdmin(),
    system_modes: { maintenance: false, update: false },
    preview_unlocked: false,
    badges: [],
    easter_2021_deadline_ts: GIFTEZ_CONFIG.EASTER_2021_DEADLINE_TS,
    stars_balance: 0,
    wager_left: 0,
    withdrawable_stars: 0,
    freebets: [],
    pending_deposit_promo: null,
    total_spins: 0,
    next_spin_at: 0,
    my_requests: [],
    cases: DEFAULT_CASES_LIST,
    upgrade_targets: Object.values(GIFTS_CATALOG)
  };

  // Кэш нужен только для мгновенного заполнения интерфейса. Он никогда не
  // считается подтверждённым сервером состоянием текущей сессии.
  state._server_synced = false;

  if (checkIsAdmin(state)) {
    state.is_admin = true;
  }

  if (!Array.isArray(state.cases) || !state.cases.length) {
    state.cases = DEFAULT_CASES_LIST;
  }

  // Не блокируем интерфейс по устаревшему кэшу до проверки свежего состояния
  // с сервера: иначе администратор мог получить экран техработ и все обработчики
  // кнопок не успевали назначиться.
  const syncFromServer = async () => {
    // Публичный gate работает даже при открытии вне Telegram и до авторизации.
    const publiclyLocked = await checkPublicSystemModeGate();
    if (publiclyLocked) return state;
    if (!tg?.initData) {
      updateStarsDisplay("—");
      return state;
    }
    try {
      const r = await fetch(apiUrl("/api/state"), {
        method: "POST",
        cache: "no-store",
        headers: { "Content-Type": "application/json", "Cache-Control": "no-cache" },
        body: JSON.stringify({ initData: tg.initData })
      });
      const d = await r.json();
      if (!r.ok || !d || !d.ok) {
        throw new Error((d && d.message) || `Ошибка загрузки профиля (${r.status})`);
      }
      if (d && d.ok) {
        Object.assign(state, d);
        state._server_synced = true;
        if (checkIsAdmin(state)) {
          state.is_admin = true;
        }
        saveCache(state);

        const m = state.system_modes || { maintenance: false, update: false };
        if (!checkIsAdmin(state) && (m.update || m.maintenance)) {
          renderSystemLockScreen(m.update ? "update" : "maintenance");
          return state;
        }
        if (requireAdmin && !checkIsAdmin(state)) {
          navigateToPage("index.html");
          return state;
        }

        updateStarsDisplay(state.stars_balance);
        mountBottomNav(activeKey, state);
        if (onStateReady) onStateReady(state);
      }
    } catch (error) {
      console.error("[GiftezUp] Не удалось синхронизировать состояние:", error);
      updateStarsDisplay("!");
      const detail = (error && error.message) ? String(error.message) : String(error);
      toast("Не удалось загрузить данные с сервера. Проверь соединение и обнови страницу.");
      // Отправляем детали админам в личные сообщения бота (без влияния на интерфейс).
      try {
        fetch(apiUrl("/api/client_error"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            initData: tg?.initData || "",
            message: detail,
            page: location.pathname + location.search,
            ua: navigator.userAgent
          })
        }).catch(() => {});
      } catch (_) {}
    }
    return state;
  };

  mountHeader(state, syncFromServer);
  // До ответа /api/state не показываем кэш как подтверждённый баланс.
  updateStarsDisplay("…");
  mountBottomNav(activeKey, state);
  syncFromServer();

  return {
    state,
    syncFromServer,
    isTelegram: Boolean(tg && tg.initData)
  };
}

// Глобальная проверка блокировки для всех страниц, в том числе отдельных страниц кейсов,
// где initGiftezPage не вызывается. Функция мемоизирована и не создаёт дублирующих запросов.
if (typeof document !== "undefined") {
  const runPublicSystemModeGate = () => { checkPublicSystemModeGate(); };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runPublicSystemModeGate, { once: true });
  } else {
    runPublicSystemModeGate();
  }
}
