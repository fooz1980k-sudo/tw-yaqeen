import { LitElement as L, nothing as _, html as s, css as R, svg as n } from "lit";
import { property as N } from "lit/decorators.js";
const u = () => window.salla ?? window.Salla, D = async () => {
  var e, t;
  try {
    await ((t = (e = u()) == null ? void 0 : e.onReady) == null ? void 0 : t.call(e));
  } catch {
  }
}, j = () => {
  var e, t, r, a, i;
  try {
    const c = ((t = (e = u()) == null ? void 0 : e.lang) == null ? void 0 : t.locale) ?? ((i = (a = (r = u()) == null ? void 0 : r.config) == null ? void 0 : a.get) == null ? void 0 : i.call(a, "user.language_code"));
    if (typeof c == "string" && c) return c.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, F = () => j() === "en", d = (e, t) => F() ? t : e, l = (e, t = "") => {
  if (e == null) return t;
  if (typeof e == "string") {
    const r = e.trim();
    if (r.startsWith("{") && r.endsWith("}"))
      try {
        return l(JSON.parse(r), t);
      } catch {
      }
    return r || t;
  }
  if (typeof e == "number" || typeof e == "boolean") return String(e);
  if (typeof e == "object") {
    const r = e, a = r[j()] ?? r.ar ?? r.en ?? Object.values(r).find((i) => typeof i == "string" && i);
    return typeof a == "string" && a.trim() ? a : t;
  }
  return t;
}, h = (e, t = "") => {
  const r = Array.isArray(e) ? e[0] : e, a = typeof r == "object" && r ? r.value : r;
  return a == null || a === "" ? t : String(a);
}, p = (e, t = 0) => {
  const r = Number(e);
  return e === "" || e == null || !Number.isFinite(r) ? t : r;
}, g = (e, t = !1) => e == null || e === "" ? t : e === !0 || e === "true" || e === 1 || e === "1", M = (e) => Array.isArray(e) ? e : [], z = (e) => {
  var t, r;
  try {
    const a = (r = (t = u()) == null ? void 0 : t.money) == null ? void 0 : r.call(t, e);
    if (a) return String(a);
  } catch {
  }
  return `${Math.round(e * 100) / 100} ${d("ر.س", "SAR")}`;
};
async function O(e, t = 1, r) {
  var a, i, c;
  await D();
  try {
    return await ((c = (i = (a = u()) == null ? void 0 : a.cart) == null ? void 0 : i.addItem) == null ? void 0 : c.call(i, r ? { id: e, quantity: t, notes: r } : { id: e, quantity: t })), !0;
  } catch {
    return !1;
  }
}
function P(e, t = !0) {
  var r, a, i;
  try {
    (i = t ? (r = u()) == null ? void 0 : r.success : (a = u()) == null ? void 0 : a.error) == null || i(e);
  } catch {
  }
}
const H = (e, t) => {
  var r, a, i;
  try {
    (i = (a = (r = u()) == null ? void 0 : r.event) == null ? void 0 : a.on) == null || i.call(a, e, t);
  } catch {
  }
}, b = "tw_smart_mem_v1", C = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function B() {
  try {
    return { ...C(), ...JSON.parse(localStorage.getItem(b) || "{}") };
  } catch {
    return C();
  }
}
function T(e) {
  try {
    localStorage.setItem(b, JSON.stringify(e));
  } catch {
  }
}
function k(e) {
  const t = B();
  return e(t), T(t), t;
}
function V() {
  let e = !1;
  try {
    e = !sessionStorage.getItem(b), sessionStorage.setItem(b, "1");
  } catch {
  }
  return e ? k((t) => {
    t.visits += 1, t.last = Date.now();
  }) : B();
}
const w = (e, t = 1) => k((r) => {
  r.seen[e.id] = (r.seen[e.id] || 0) + t, r.prices = [...r.prices.slice(-29), e.price], e.category && (r.tags[e.category] = (r.tags[e.category] || 0) + t);
});
let S = !1;
function W() {
  S || (S = !0, H("cart::item.added", (e) => {
    var r;
    const t = Number(((r = e == null ? void 0 : e.data) == null ? void 0 : r.product_id) ?? 0);
    t && k((a) => {
      a.carted.includes(t) || (a.carted = [...a.carted.slice(-40), t]);
    });
  }));
}
const q = () => {
  const e = innerWidth, t = navigator.userAgent;
  return /iPad|Tablet/i.test(t) || e >= 700 && e < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t) || e < 700 ? "mobile" : "desktop";
}, J = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var K = Object.defineProperty, U = (e, t, r, a) => {
  for (var i = void 0, c = e.length - 1, o; c >= 0; c--)
    (o = e[c]) && (i = o(t, r, i) || i);
  return i && K(t, r, i), i;
};
const Y = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, G = /* @__PURE__ */ new Set();
function X(e) {
  const t = Y[e];
  if (!t || G.has(t)) return t;
  G.add(t);
  const r = document.createElement("link");
  return r.rel = "stylesheet", r.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t)}:wght@400;500;700;800&display=swap`, document.head.appendChild(r), t;
}
const Q = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, Z = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], $ = class $ extends L {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), W(), V();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((t) => {
      var r;
      t.some((a) => a.isIntersecting) && (this.setAttribute("in", ""), (r = this.io) == null || r.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.io) == null || t.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const t = this.c, r = q();
    return !!(g(t.s_hide_mobile) && r === "mobile" || g(t.s_hide_desktop) && r !== "mobile");
  }
  vars(t = "") {
    const r = this.c, a = [], i = (o, f) => {
      f !== "" && f != null && a.push(`${o}:${f}`);
    };
    g(r.s_custom_colors) && (i("--a", r.s_accent || ""), i("--a2", r.s_accent2 || ""), i("--bgc", r.s_bg || ""), i("--fgc", r.s_text || ""), i("--cardc", r.s_card || "")), i("--r", `${p(r.s_radius, 22)}px`), i("--gap", `${p(r.s_gap, 18)}px`), i("--ts", `${p(r.s_title_size, 38)}px`), i("--fs", `${p(r.s_text_size, 16)}px`), i("--pt", `${p(r.s_pad_top, 56)}px`), i("--pb", `${p(r.s_pad_bottom, 56)}px`), i("--maxw", Q[h(r.s_width, "normal")] ?? "1240px"), i("--sh", Z[Math.max(0, Math.min(5, p(r.s_shadow, 2)))]), i("--ms", `${p(r.s_anim_ms, 700)}ms`), i("--ov", String(p(r.s_overlay, 45) / 100)), r.s_bg_image && i("--bgimg", `url("${String(r.s_bg_image)}")`);
    const c = X(h(r.s_font, "inherit"));
    return c && i("font-family", `'${c}', inherit`), a.join(";") + (t ? ";" + t : "");
  }
  cls() {
    const t = this.c;
    return [
      "sec",
      `th-${h(t.s_theme, "auto")}`,
      `al-${h(t.s_align, "start")}`,
      `an-${h(t.s_anim, "rise")}`,
      `pt-${h(t.s_pattern, "none")}`,
      `bs-${h(t.s_btn_style, "pill")}`,
      g(t.s_border) ? "bordered" : "",
      g(t.s_stagger, !0) ? "stagger" : "",
      t.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(t, r = {}, a = "", i = "", c = !0) {
    if (this.hiddenNow()) return _;
    const o = this.c, f = l(o.eyebrow, r.eyebrow ?? ""), v = l(o.title, r.title ?? ""), y = l(o.subtitle, r.sub ?? ""), I = c && g(o.s_show_head, !0) && (f || v || y);
    return s`<section class="${this.cls()} ${a}" style=${this.vars(i)} id=${String(o.s_anchor || "") || _}>
      <div class="wrap">${I ? s`<header class="head">${f ? s`<span class="eyebrow">${f}</span>` : ""}${v ? s`<h2 class="title">${v}</h2>` : ""}${y ? s`<p class="sub">${y}</p>` : ""}</header>` : ""}
      ${t}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(t) {
    const r = t.filter(Boolean);
    return !r.length || !J() || !g(this.c.s_hints, !0) ? "" : s`<aside class="hints" role="note"><b>💡 ${d("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${r.map((a) => s`<li>${a}</li>`)}</ul></aside>`;
  }
  card(t, r = {}) {
    var a;
    return s`<article class="pc ${t.available ? "" : "oos"}">
      <a class="ph" href=${t.url} @click=${() => w(t)}><img src=${t.image} alt=${t.name} loading="lazy" />${(a = r.badges) != null && a.length ? s`<span class="badges">${r.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t.url} @click=${() => w(t)}>${t.name}</a>
        <div class="pr"><b>${z(t.price)}</b>${t.regular > t.price ? s`<s>${z(t.regular)}</s>` : ""}</div>
        ${r.rating !== !1 && t.rating > 0 ? s`<div class="rt">★ ${t.rating.toFixed(1)}${t.ratingCount ? s` <small>(${t.ratingCount})</small>` : ""}</div>` : ""}
        ${r.extra ?? ""}
        ${r.quick !== !1 ? s`<button class="btn sm" ?disabled=${!t.available} @click=${() => this.add(t)}>${t.available ? d("أضف للسلة", "Add to cart") : d("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(t, r = 1, a) {
    w(t, 3), await O(t.id, r, a) ? P(d("تمت الإضافة للسلة", "Added to cart")) : location.href = t.url;
  }
};
$.base = R`
  :host { display: block; font-family: inherit; direction: inherit;
    --A: var(--a, var(--color-primary, #b88a44)); --A2: var(--a2, color-mix(in srgb, var(--A) 55%, #000)); --BG: var(--bgc, transparent); --FG: var(--fgc, inherit); --CARD: var(--cardc, #fff); --LINE: color-mix(in srgb, currentColor 14%, transparent); }
  :host([hidden]) { display: none; }
  *, *::before, *::after { box-sizing: border-box; }
  .sec { position: relative; background: var(--BG); color: var(--FG); font-size: var(--fs, 16px); overflow: hidden; isolation: isolate; }
  .sec.has-img::before { content: ''; position: absolute; inset: 0; z-index: -2; background: var(--bgimg) center/cover no-repeat; }
  .sec.has-img::after { content: ''; position: absolute; inset: 0; z-index: -1; background: #000; opacity: var(--ov, .45); }
  .th-light { --BG: var(--bgc, #fff); --FG: var(--fgc, #17140f); --CARD: var(--cardc, #faf8f4); }
  .th-ivory { --BG: var(--bgc, #f7f2e9); --FG: var(--fgc, #1d160c); --CARD: var(--cardc, #fffdf8); }
  .th-dark { --BG: var(--bgc, #111014); --FG: var(--fgc, #f4efe6); --CARD: var(--cardc, #1c1b22); }
  .th-midnight { --BG: var(--bgc, radial-gradient(900px 500px at 85% -10%, #2c1d55 0, transparent 60%), #0f0c18); --FG: var(--fgc, #f6f1e7); --CARD: var(--cardc, #19142d); }
  .th-glass { --BG: var(--bgc, linear-gradient(135deg, color-mix(in srgb, var(--A) 14%, #fff), #fff 60%)); --FG: var(--fgc, #15130f); --CARD: var(--cardc, rgba(255,255,255,.6)); }
  .th-glass .pc, .th-glass .panel { backdrop-filter: blur(14px); }
  .th-accent { --BG: var(--bgc, linear-gradient(135deg, var(--A), var(--A2))); --FG: var(--fgc, #fff); --CARD: var(--cardc, rgba(255,255,255,.12)); }
  .th-dark, .th-midnight, .th-accent { --LINE: rgba(255,255,255,.14); }
  /* On dark themes a dark store colour disappears; lift it so icons, prices and buttons stay readable. */
  .th-dark, .th-midnight { --A: color-mix(in srgb, var(--a, var(--color-primary, #b88a44)) 62%, #fff); } .th-dark .btn:not(.ghost), .th-midnight .btn:not(.ghost) { color: #111; } .th-dark .bdg:not(.alt):not(.ok):not(.warn):not(.soft), .th-midnight .bdg:not(.alt):not(.ok):not(.warn):not(.soft) { color: #111; }
  .pt-dots { background-image: radial-gradient(color-mix(in srgb, currentColor 12%, transparent) 1px, transparent 1.4px), var(--BG); background-size: 18px 18px, auto; }
  .pt-grid { background-image: linear-gradient(var(--LINE) 1px, transparent 1px), linear-gradient(90deg, var(--LINE) 1px, transparent 1px), var(--BG); background-size: 36px 36px, 36px 36px, auto; }
  .pt-arabesque { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 4l7 17 17 7-17 7-7 17-7-17-17-7 17-7z' fill='none' stroke='%23999' stroke-opacity='.18'/%3E%3C/svg%3E"), var(--BG); }
  .pt-waves { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='20'%3E%3Cpath d='M0 10q20-10 40 0t40 0' fill='none' stroke='%23999' stroke-opacity='.2'/%3E%3C/svg%3E"), var(--BG); }
  .wrap { max-width: var(--maxw, 1240px); margin: 0 auto; padding: var(--pt, 56px) clamp(16px, 4vw, 32px) var(--pb, 56px); }
  .head { margin-bottom: calc(var(--gap, 18px) * 1.4); }
  .al-center .head { text-align: center; } .al-center .head .sub { margin-inline: auto; } .al-end .head { text-align: end; }
  .eyebrow { display: inline-block; letter-spacing: .2em; font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--A); margin-bottom: 10px; }
  .th-accent .eyebrow { color: inherit; opacity: .85; }
  h2.title { margin: 0 0 8px; font-size: clamp(22px, calc(var(--ts, 38px) * .62 + 1.2vw), var(--ts, 38px)); line-height: 1.25; font-weight: 800; }
  .sub { margin: 0; opacity: .72; line-height: 1.8; max-width: 720px; }
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 0; cursor: pointer; text-decoration: none; font: inherit; font-weight: 700;
    padding: 13px 24px; border-radius: 999px; background: var(--A); color: #fff; transition: transform .25s, box-shadow .25s, opacity .2s; }
  .btn:hover { transform: translateY(-2px); box-shadow: 0 14px 30px -12px var(--A); } .btn[disabled] { opacity: .45; cursor: not-allowed; transform: none; box-shadow: none; }
  .btn.ghost { background: transparent; color: inherit; border: 1.5px solid currentColor; } .btn.sm { padding: 9px 16px; font-size: 14px; }
  .th-accent .btn:not(.ghost) { background: #fff; color: var(--A2); }
  .bs-rounded .btn { border-radius: 12px; } .bs-square .btn { border-radius: 0; } .bs-outline .btn:not(.ghost) { background: transparent; color: var(--A); border: 1.5px solid var(--A); }
  .bs-underline .btn { background: none; color: var(--A); padding-inline: 0; border-radius: 0; border-bottom: 2px solid var(--A); }
  .bordered .pc, .bordered .panel { border: 1px solid var(--LINE); }
  .panel { background: var(--CARD); border-radius: var(--r, 22px); box-shadow: var(--sh); padding: clamp(16px, 2.4vw, 28px); }
  .grid { display: grid; gap: var(--gap, 18px); grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr)); }
  @media (max-width: 860px) { .grid { grid-template-columns: repeat(var(--mcols, 2), minmax(0, 1fr)); } }
  .rail { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(220px, calc((100% - var(--gap) * (var(--cols, 4) - 1)) / var(--cols, 4))); gap: var(--gap, 18px); overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 8px; scrollbar-width: thin; }
  @media (max-width: 860px) { .rail { grid-auto-columns: calc((100% - var(--gap)) / var(--mcols, 2) - 8px); } }
  .rail > * { scroll-snap-align: start; }
  .pc { position: relative; display: flex; flex-direction: column; background: var(--CARD); border-radius: var(--r, 22px); overflow: hidden; box-shadow: var(--sh); transition: transform .35s; color: inherit; }
  .pc:hover { transform: translateY(-4px); } .pc.oos { opacity: .55; }
  .ph { position: relative; display: block; aspect-ratio: var(--ratio, 1); background: color-mix(in srgb, currentColor 6%, transparent); }
  .ph img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .badges { position: absolute; inset: 10px 10px auto 10px; display: flex; flex-wrap: wrap; gap: 6px; }
  .bdg { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: var(--A); color: #fff; line-height: 1.4; }
  .bdg.alt { background: #111; } .bdg.ok { background: #15803d; } .bdg.warn { background: #b45309; } .bdg.soft { background: #fff; color: #111; }
  .pb { padding: 12px 14px 14px; display: grid; gap: 6px; flex: 1; align-content: start; }
  .pn { color: inherit; text-decoration: none; font-weight: 700; line-height: 1.5; font-size: .95em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pr { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; } .pr b { color: var(--A); } .th-accent .pr b { color: inherit; } .pr s { opacity: .5; font-size: .85em; }
  .rt { font-size: 13px; color: #d4a017; } .rt small { opacity: .7; color: inherit; }
  .pb .btn { margin-top: auto; width: 100%; }
  .chip { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--LINE); background: var(--CARD); color: inherit; font: inherit; font-size: 14px; cursor: pointer; transition: all .25s; }
  .chip:hover { border-color: var(--A); } .chip.on { background: var(--A); border-color: var(--A); color: #fff; }
  .muted { opacity: .65; } .center { text-align: center; }
  .skel { background: linear-gradient(90deg, #8881 0, #8882 50%, #8881 100%); background-size: 200% 100%; animation: sk 1.4s infinite; border-radius: var(--r, 22px); min-height: 220px; }
  @keyframes sk { to { background-position: -200% 0; } }
  .hints { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; background: #fff8e1; color: #5b4300; border: 1px dashed #e0b84a; font-size: 13px; line-height: 1.8; }
  .hints ul { margin: 6px 0 0; padding-inline-start: 18px; }
  /* reveal motion */
  .sec .wrap > * { transition: opacity var(--ms, .7s) ease, transform var(--ms, .7s) cubic-bezier(.2,.7,.2,1), filter var(--ms, .7s); }
  :host(:not([in])) .an-fade .wrap > * { opacity: 0; }
  :host(:not([in])) .an-rise .wrap > * { opacity: 0; transform: translateY(28px); }
  :host(:not([in])) .an-zoom .wrap > * { opacity: 0; transform: scale(.94); }
  :host(:not([in])) .an-blur .wrap > * { opacity: 0; filter: blur(12px); }
  :host(:not([in])) .an-slide .wrap > * { opacity: 0; transform: translateX(40px); }
  .stagger .wrap > *:nth-child(2) { transition-delay: .08s; } .stagger .wrap > *:nth-child(3) { transition-delay: .16s; } .stagger .wrap > *:nth-child(4) { transition-delay: .24s; }
  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } :host .sec .wrap > * { opacity: 1 !important; transform: none !important; filter: none !important; } }
  `;
let x = $;
U([
  N({ type: Object })
], x.prototype, "config");
const E = {
  truck: n`<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>`,
  return: n`<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>`,
  lock: n`<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3"/>`,
  chat: n`<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>`,
  shield: n`<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>`,
  star: n`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>`,
  gift: n`<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>`,
  clock: n`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
  check: n`<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>`,
  card: n`<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/>`,
  award: n`<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>`,
  phone: n`<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>`,
  box: n`<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>`,
  heart: n`<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>`,
  tag: n`<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>`,
  leaf: n`<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19c3-4 6-6 10-8"/>`,
  medal: n`<circle cx="12" cy="14" r="6"/><path d="M8 3h8l-2 6h-4z"/><path d="m12 11 1 2 2 .3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1L9 13.3l2-.3z"/>`,
  sparkle: n`<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>`,
  ruler: n`<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>`,
  wallet: n`<path d="M4 7h15a1 1 0 0 1 1 1v11H4a1 1 0 0 1-1-1V6a2 2 0 0 1 2-2h11v3"/><circle cx="16" cy="13.5" r="1.3"/>`,
  user: n`<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>`,
  map: n`<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>`,
  bolt: n`<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>`,
  question: n`<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>`,
  search: n`<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>`,
  play: n`<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>`,
  plus: n`<path d="M12 5v14M5 12h14"/>`,
  close: n`<path d="M6 6l12 12M18 6 6 18"/>`,
  arrow: n`<path d="M5 12h14M13 6l6 6-6 6"/>`,
  whatsapp: n`<path d="M4 20l1.3-4A8 8 0 1 1 8 18.8z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-1.9-1.4-2.4-2.4l1-1-1-2z"/>`
};
function tt(e, t = 24) {
  const r = h(e, "check"), a = E[r] ?? E.check;
  return s`<svg class="ic-svg" width=${t} height=${t} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`;
}
const A = class A extends x {
  render() {
    const t = this.c, r = p(t.days, 30), a = (l(t.seal, d("ضمان ذهبي · رضاك أولاً", "Golden guarantee · Your satisfaction first")).trim().replace(/[·\s]+$/, "") + " · ").repeat(2), i = M(t.promises).filter((o) => l(o.text)), c = M(t.steps).filter((o) => l(o.title));
    return this.shell(s`<div class=${`ly-${h(t.layout, "split")} ss-${h(t.seal_style, "gold")}`}>
      ${this.hints([!t.link && d("أضف رابط صفحة سياسة الاسترجاع ليظهر الزر.", "Add your return-policy link to show the button.")])}
      <div class="g"><div class=${`seal ${g(t.seal_spin, !0) ? "spin" : ""}`}>
        <svg class="ring" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="yc" d="M100 100m-84 0a84 84 0 1 1 168 0a84 84 0 1 1-168 0"/></defs><circle cx="100" cy="100" r="97" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="2 5"/><text direction="ltr" unicode-bidi="plaintext" textLength="522" lengthAdjust="spacing"><textPath href="#yc">${a}</textPath></text></svg>
        <div class="core"><b>${r}</b><small>${l(t.days_label, d("يوم ضمان", "day guarantee"))}</small></div></div>
      <div>${l(t.eyebrow) ? s`<span class="eyebrow2">${l(t.eyebrow)}</span>` : ""}<h2>${l(t.title, d("اشترِ وأنت مطمئن", "Buy with confidence"))}</h2>
        ${l(t.subtitle) ? s`<p class="sub">${l(t.subtitle)}</p>` : ""}
        ${i.length ? s`<ul class="pr">${i.map((o) => s`<li><span>${tt(o.icon, 18)}</span>${l(o.text)}</li>`)}</ul>` : ""}
        ${t.link ? s`<a class="btn" href=${String(t.link)}>${l(t.button, d("اقرأ سياسة الاسترجاع", "Read the return policy"))}</a>` : ""}</div></div>
      ${g(t.show_steps, !0) && c.length ? s`<div class="steps"><h3>${l(t.steps_title, d("كيف ترجع طلبك؟", "How returns work"))}</h3>
        <div class="st" style=${`--n:${c.length}`}>${c.map((o) => s`<div><b>${l(o.title)}</b>${l(o.text) ? s`<small>${l(o.text)}</small>` : ""}</div>`)}</div></div>` : ""}
    </div>`, {}, "", "", !1);
  }
};
A.styles = [x.base, R`
    .g { display: grid; grid-template-columns: auto 1fr; gap: clamp(28px, 6vw, 80px); align-items: center; }
    .ly-center .g { grid-template-columns: 1fr; justify-items: center; text-align: center; } .ly-center .pr { justify-content: center; } .ly-center .sub { margin-inline: auto; }
    @media (max-width: 760px) { .g { grid-template-columns: 1fr; justify-items: center; text-align: center; } .pr { justify-content: center; } .sub { margin-inline: auto; } }
    .seal { position: relative; width: clamp(190px, 24vw, 250px); aspect-ratio: 1; display: grid; place-items: center; }
    .ring { position: absolute; inset: 0; } .spin .ring { animation: rot 22s linear infinite; } @keyframes rot { to { transform: rotate(360deg); } }
    .ring text { font-size: 9.6px; letter-spacing: 2.5px; font-weight: 700; fill: currentColor; }
    .core { width: 64%; aspect-ratio: 1; border-radius: 50%; display: grid; place-items: center; align-content: center; color: #fff; box-shadow: 0 24px 50px -20px #0007, inset 0 2px 0 #fff5; }
    .ss-gold .core { background: linear-gradient(135deg, #f5d68a, #c9a45c 55%, #9a7634); color: #2a1c05; } .ss-gold .seal { color: #9a7634; }
    .ss-accent .core { background: linear-gradient(135deg, var(--A), var(--A2)); } .ss-accent .seal { color: var(--A); }
    .ss-dark .core { background: radial-gradient(circle at 30% 25%, #3a3550, #111018); color: #f5d68a; } .ss-dark .seal { color: #444; }
    .th-dark .seal, .th-midnight .seal { color: #d9b25f; }
    .core b { font-size: clamp(44px, 6vw, 62px); line-height: 1; font-weight: 800; } .core small { font-size: 13px; font-weight: 700; opacity: .85; }
    .eyebrow2 { color: var(--A); font-weight: 800; letter-spacing: .15em; font-size: 12px; }
    h2 { margin: 8px 0 10px; font-size: clamp(26px, 3.6vw, 42px); line-height: 1.25; } .sub { margin: 0 0 20px; opacity: .78; line-height: 1.9; max-width: 560px; }
    .pr { display: flex; flex-wrap: wrap; gap: 10px; margin: 0 0 22px; padding: 0; list-style: none; }
    .pr li { display: inline-flex; align-items: center; gap: 8px; padding: 9px 14px; border-radius: 999px; background: var(--CARD); box-shadow: var(--sh); font-weight: 700; font-size: 14px; }
    .pr li span { color: var(--A); display: grid; } .th-accent .pr li span { color: inherit; }
    .steps { margin-top: 30px; } .steps h3 { margin: 0 0 14px; font-size: 18px; }
    .st { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: var(--gap); counter-reset: s; }
    @media (max-width: 760px) { .st { grid-template-columns: 1fr; } }
    .st div { position: relative; padding: 18px 18px 18px 18px; border-radius: var(--r); background: var(--CARD); box-shadow: var(--sh); text-align: start; }
    .st div::before { counter-increment: s; content: counter(s); display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: var(--A); color: #fff; font-weight: 800; margin-bottom: 10px; }
    .st b { display: block; } .st small { opacity: .7; line-height: 1.7; }
  `];
let m = A;
typeof m < "u" && m.registerSallaComponent("salla-yaqeen-guarantee");
export {
  m as default
};
