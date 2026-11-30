import { LitElement as j, nothing as z, html as c, css as L, svg as n } from "lit";
import { property as O, state as A } from "lit/decorators.js";
const m = () => window.salla ?? window.Salla, F = async () => {
  var r, t;
  try {
    await ((t = (r = m()) == null ? void 0 : r.onReady) == null ? void 0 : t.call(r));
  } catch {
  }
}, R = () => {
  var r, t, e, a, i;
  try {
    const s = ((t = (r = m()) == null ? void 0 : r.lang) == null ? void 0 : t.locale) ?? ((i = (a = (e = m()) == null ? void 0 : e.config) == null ? void 0 : a.get) == null ? void 0 : i.call(a, "user.language_code"));
    if (typeof s == "string" && s) return s.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, P = () => R() === "en", d = (r, t) => P() ? t : r, h = (r, t = "") => {
  if (r == null) return t;
  if (typeof r == "string") {
    const e = r.trim();
    if (e.startsWith("{") && e.endsWith("}"))
      try {
        return h(JSON.parse(e), t);
      } catch {
      }
    return e || t;
  }
  if (typeof r == "number" || typeof r == "boolean") return String(r);
  if (typeof r == "object") {
    const e = r, a = e[R()] ?? e.ar ?? e.en ?? Object.values(e).find((i) => typeof i == "string" && i);
    return typeof a == "string" && a.trim() ? a : t;
  }
  return t;
}, f = (r, t = "") => {
  const e = Array.isArray(r) ? r[0] : r, a = typeof e == "object" && e ? e.value : e;
  return a == null || a === "" ? t : String(a);
}, u = (r, t = 0) => {
  const e = Number(r);
  return r === "" || r == null || !Number.isFinite(e) ? t : e;
}, p = (r, t = !1) => r == null || r === "" ? t : r === !0 || r === "true" || r === 1 || r === "1", T = (r) => Array.isArray(r) ? r : [], E = (r) => {
  var t, e;
  try {
    const a = (e = (t = m()) == null ? void 0 : t.money) == null ? void 0 : e.call(t, r);
    if (a) return String(a);
  } catch {
  }
  return `${Math.round(r * 100) / 100} ${d("ر.س", "SAR")}`;
};
async function H(r, t = 1, e) {
  var a, i, s;
  await F();
  try {
    return await ((s = (i = (a = m()) == null ? void 0 : a.cart) == null ? void 0 : i.addItem) == null ? void 0 : s.call(i, e ? { id: r, quantity: t, notes: e } : { id: r, quantity: t })), !0;
  } catch {
    return !1;
  }
}
function J(r, t = !0) {
  var e, a, i;
  try {
    (i = t ? (e = m()) == null ? void 0 : e.success : (a = m()) == null ? void 0 : a.error) == null || i(r);
  } catch {
  }
}
const W = (r, t) => {
  var e, a, i;
  try {
    (i = (a = (e = m()) == null ? void 0 : e.event) == null ? void 0 : a.on) == null || i.call(a, r, t);
  } catch {
  }
}, w = (r) => r.toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي"), $ = "tw_smart_mem_v1", N = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function k() {
  try {
    return { ...N(), ...JSON.parse(localStorage.getItem($) || "{}") };
  } catch {
    return N();
  }
}
function V(r) {
  try {
    localStorage.setItem($, JSON.stringify(r));
  } catch {
  }
}
function _(r) {
  const t = k();
  return r(t), V(t), t;
}
function U() {
  let r = !1;
  try {
    r = !sessionStorage.getItem($), sessionStorage.setItem($, "1");
  } catch {
  }
  return r ? _((t) => {
    t.visits += 1, t.last = Date.now();
  }) : k();
}
const S = (r, t = 1) => _((e) => {
  e.seen[r.id] = (e.seen[r.id] || 0) + t, e.prices = [...e.prices.slice(-29), r.price], r.category && (e.tags[r.category] = (e.tags[r.category] || 0) + t);
});
let G = !1;
function K() {
  G || (G = !0, W("cart::item.added", (r) => {
    var e;
    const t = Number(((e = r == null ? void 0 : r.data) == null ? void 0 : e.product_id) ?? 0);
    t && _((a) => {
      a.carted.includes(t) || (a.carted = [...a.carted.slice(-40), t]);
    });
  }));
}
const Q = () => {
  const r = innerWidth, t = navigator.userAgent;
  return /iPad|Tablet/i.test(t) || r >= 700 && r < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t) || r < 700 ? "mobile" : "desktop";
}, Y = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var X = Object.defineProperty, Z = (r, t, e, a) => {
  for (var i = void 0, s = r.length - 1, l; s >= 0; s--)
    (l = r[s]) && (i = l(t, e, i) || i);
  return i && X(t, e, i), i;
};
const tt = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, I = /* @__PURE__ */ new Set();
function et(r) {
  const t = tt[r];
  if (!t || I.has(t)) return t;
  I.add(t);
  const e = document.createElement("link");
  return e.rel = "stylesheet", e.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t)}:wght@400;500;700;800&display=swap`, document.head.appendChild(e), t;
}
const rt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, at = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], C = class C extends j {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), K(), U();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((t) => {
      var e;
      t.some((a) => a.isIntersecting) && (this.setAttribute("in", ""), (e = this.io) == null || e.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.io) == null || t.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const t = this.c, e = Q();
    return !!(p(t.s_hide_mobile) && e === "mobile" || p(t.s_hide_desktop) && e !== "mobile");
  }
  vars(t = "") {
    const e = this.c, a = [], i = (l, g) => {
      g !== "" && g != null && a.push(`${l}:${g}`);
    };
    p(e.s_custom_colors) && (i("--a", e.s_accent || ""), i("--a2", e.s_accent2 || ""), i("--bgc", e.s_bg || ""), i("--fgc", e.s_text || ""), i("--cardc", e.s_card || "")), i("--r", `${u(e.s_radius, 22)}px`), i("--gap", `${u(e.s_gap, 18)}px`), i("--ts", `${u(e.s_title_size, 38)}px`), i("--fs", `${u(e.s_text_size, 16)}px`), i("--pt", `${u(e.s_pad_top, 56)}px`), i("--pb", `${u(e.s_pad_bottom, 56)}px`), i("--maxw", rt[f(e.s_width, "normal")] ?? "1240px"), i("--sh", at[Math.max(0, Math.min(5, u(e.s_shadow, 2)))]), i("--ms", `${u(e.s_anim_ms, 700)}ms`), i("--ov", String(u(e.s_overlay, 45) / 100)), e.s_bg_image && i("--bgimg", `url("${String(e.s_bg_image)}")`);
    const s = et(f(e.s_font, "inherit"));
    return s && i("font-family", `'${s}', inherit`), a.join(";") + (t ? ";" + t : "");
  }
  cls() {
    const t = this.c;
    return [
      "sec",
      `th-${f(t.s_theme, "auto")}`,
      `al-${f(t.s_align, "start")}`,
      `an-${f(t.s_anim, "rise")}`,
      `pt-${f(t.s_pattern, "none")}`,
      `bs-${f(t.s_btn_style, "pill")}`,
      p(t.s_border) ? "bordered" : "",
      p(t.s_stagger, !0) ? "stagger" : "",
      t.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(t, e = {}, a = "", i = "", s = !0) {
    if (this.hiddenNow()) return z;
    const l = this.c, g = h(l.eyebrow, e.eyebrow ?? ""), o = h(l.title, e.title ?? ""), b = h(l.subtitle, e.sub ?? ""), D = s && p(l.s_show_head, !0) && (g || o || b);
    return c`<section class="${this.cls()} ${a}" style=${this.vars(i)} id=${String(l.s_anchor || "") || z}>
      <div class="wrap">${D ? c`<header class="head">${g ? c`<span class="eyebrow">${g}</span>` : ""}${o ? c`<h2 class="title">${o}</h2>` : ""}${b ? c`<p class="sub">${b}</p>` : ""}</header>` : ""}
      ${t}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(t) {
    const e = t.filter(Boolean);
    return !e.length || !Y() || !p(this.c.s_hints, !0) ? "" : c`<aside class="hints" role="note"><b>💡 ${d("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${e.map((a) => c`<li>${a}</li>`)}</ul></aside>`;
  }
  card(t, e = {}) {
    var a;
    return c`<article class="pc ${t.available ? "" : "oos"}">
      <a class="ph" href=${t.url} @click=${() => S(t)}><img src=${t.image} alt=${t.name} loading="lazy" />${(a = e.badges) != null && a.length ? c`<span class="badges">${e.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t.url} @click=${() => S(t)}>${t.name}</a>
        <div class="pr"><b>${E(t.price)}</b>${t.regular > t.price ? c`<s>${E(t.regular)}</s>` : ""}</div>
        ${e.rating !== !1 && t.rating > 0 ? c`<div class="rt">★ ${t.rating.toFixed(1)}${t.ratingCount ? c` <small>(${t.ratingCount})</small>` : ""}</div>` : ""}
        ${e.extra ?? ""}
        ${e.quick !== !1 ? c`<button class="btn sm" ?disabled=${!t.available} @click=${() => this.add(t)}>${t.available ? d("أضف للسلة", "Add to cart") : d("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(t, e = 1, a) {
    S(t, 3), await H(t.id, e, a) ? J(d("تمت الإضافة للسلة", "Added to cart")) : location.href = t.url;
  }
};
C.base = L`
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
let v = C;
Z([
  O({ type: Object })
], v.prototype, "config");
const B = {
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
function y(r, t = 24) {
  const e = f(r, "check"), a = B[e] ?? B.check;
  return c`<svg class="ic-svg" width=${t} height=${t} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`;
}
var it = Object.defineProperty, M = (r, t, e, a) => {
  for (var i = void 0, s = r.length - 1, l; s >= 0; s--)
    (l = r[s]) && (i = l(t, e, i) || i);
  return i && it(t, e, i), i;
};
const q = class q extends v {
  constructor() {
    super(...arguments), this.q = "", this.cat = "", this.openSet = /* @__PURE__ */ new Set(), this.voted = {}, this.inited = !1;
  }
  items() {
    return T(this.c.items).map((t, e) => ({ cat: h(t.cat), q: h(t.q), a: h(t.a), i: e })).filter((t) => t.q && t.a);
  }
  willUpdate(t) {
    t.has("config") && ((!this.inited || !this.openSet.size) && (this.openSet = new Set(p(this.c.open_first, !0) ? [0] : []), this.inited = !0), this.voted = k().answers.faq ? JSON.parse(k().answers.faq) : {}, this.schema());
  }
  schema() {
    var i;
    const t = "yaqeen-faq-ld";
    if ((i = document.getElementById(t)) == null || i.remove(), !p(this.c.schema, !0)) return;
    const e = this.items();
    if (!e.length) return;
    const a = document.createElement("script");
    a.type = "application/ld+json", a.id = t, a.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: e.map((s) => ({ "@type": "Question", name: s.q, acceptedAnswer: { "@type": "Answer", text: s.a } })) }), document.head.appendChild(a);
  }
  toggle(t) {
    const e = new Set(p(this.c.single, !0) ? [] : this.openSet);
    this.openSet.has(t) ? e.delete(t) : e.add(t), this.openSet = e;
  }
  vote(t, e) {
    this.voted = { ...this.voted, [t]: e };
    const a = JSON.stringify(this.voted);
    _((i) => {
      i.answers.faq = a;
    });
  }
  mark(t) {
    const e = this.q.trim();
    if (!e) return t;
    const a = w(t).indexOf(w(e));
    return a < 0 ? t : c`${t.slice(0, a)}<mark>${t.slice(a, a + e.length)}</mark>${t.slice(a + e.length)}`;
  }
  render() {
    const t = this.c, e = this.items();
    if (!e.length) return this.hints([d("أضف سؤالاً وجوابه من الإعدادات.", "Add a question and its answer in the settings.")]) || z;
    const a = [...new Set(e.map((o) => o.cat).filter(Boolean))], i = w(this.q.trim()), s = e.filter((o) => (!this.cat || o.cat === this.cat) && (!i || w(o.q + " " + o.a).includes(i))), l = String(t.whatsapp || "").replace(/\D/g, ""), g = l ? `https://wa.me/${l}` : String(t.contact_link || "");
    return this.shell(c`<div class=${f(t.columns, "1") === "2" ? "c2" : ""}>
      ${p(t.search, !0) || p(t.tabs, !0) && a.length > 1 ? c`<div class="tools">
        ${p(t.search, !0) ? c`<label class="srch">${y("search", 20)}<input type="search" .value=${this.q} placeholder=${h(t.search_placeholder, d("ابحث عن سؤالك…", "Search questions…"))} @input=${(o) => {
      this.q = o.target.value, this.openSet = new Set(this.q ? s.map((b) => b.i) : []);
    }} /></label>` : ""}
        ${p(t.tabs, !0) && a.length > 1 ? c`<div class="tabs"><button class="chip ${this.cat ? "" : "on"}" @click=${() => this.cat = ""}>${d("الكل", "All")}</button>${a.map((o) => c`<button class="chip ${this.cat === o ? "on" : ""}" @click=${() => this.cat = o}>${o}</button>`)}</div>` : ""}</div>` : ""}
      <div class="list">${s.length ? s.map((o) => {
      const b = this.openSet.has(o.i) || !!i && s.length <= 3;
      return c`<div class="it ${b ? "on" : ""}">
        <button class="qq" aria-expanded=${b ? "true" : "false"} @click=${() => this.toggle(o.i)}><span class="ic">${y("question", 22)}</span><span>${this.mark(o.q)}</span><span class="pm">${y("plus", 14)}</span></button>
        <div class="aa"><div><p>${this.mark(o.a)}</p>${p(t.helpful, !0) ? c`<div class="hl">${this.voted[o.i] ? d("شكراً لتقييمك 💛", "Thanks for your feedback 💛") : d("هل أفادتك الإجابة؟", "Was this helpful?")}
          <button class=${this.voted[o.i] === 1 ? "v" : ""} @click=${() => this.vote(o.i, 1)}>👍 ${d("نعم", "Yes")}</button><button class=${this.voted[o.i] === -1 ? "v" : ""} @click=${() => this.vote(o.i, -1)}>👎 ${d("لا", "No")}</button></div>` : ""}</div></div></div>`;
    }) : c`<div class="it empty">${d("ما لقينا سؤال مطابق، جرّب كلمة ثانية أو تواصل معنا.", "No matching question. Try another word or contact us.")}</div>`}</div>
      ${p(t.contact, !0) ? c`<div class="ct"><div><span class="ic">${y("chat", 22)}</span><span><b>${h(t.contact_title, d("ما لقيت جوابك؟", "Still need help?"))}</b><small>${h(t.contact_text, d("فريقنا يسعده يساعدك", "Our team is happy to help"))}</small></span></div>
        ${g ? c`<a class="btn" href=${g} target="_blank" rel="noopener">${h(t.contact_button, d("تواصل معنا", "Contact us"))}</a>` : ""}</div>` : ""}
    </div>`);
  }
};
q.styles = [v.base, L`
    .tools { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 16px; }
    .srch { flex: 1 1 260px; display: flex; align-items: center; gap: 10px; padding: 0 16px; border-radius: 999px; background: var(--CARD); box-shadow: var(--sh); border: 1px solid var(--LINE); }
    .srch input { all: unset; flex: 1; padding: 14px 0; font: inherit; color: inherit; } .srch svg { opacity: .55; }
    .tabs { display: flex; gap: 8px; flex-wrap: wrap; }
    .list { display: grid; gap: 10px; } .c2 .list { grid-template-columns: 1fr 1fr; align-items: start; } @media (max-width: 860px) { .c2 .list { grid-template-columns: 1fr; } }
    .it { background: var(--CARD); border-radius: calc(var(--r) * .8); box-shadow: var(--sh); overflow: hidden; border: 1px solid transparent; transition: border-color .3s; }
    .it.on { border-color: color-mix(in srgb, var(--A) 40%, transparent); }
    .qq { all: unset; box-sizing: border-box; width: 100%; cursor: pointer; display: flex; gap: 12px; align-items: center; padding: 18px 20px; font-weight: 700; line-height: 1.6; }
    .qq .ic { color: var(--A); display: grid; flex: none; } .qq .pm { margin-inline-start: auto; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: color-mix(in srgb, var(--A) 12%, transparent); transition: transform .3s; flex: none; }
    .on .pm { transform: rotate(45deg); }
    .aa { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .35s ease; } .on .aa { grid-template-rows: 1fr; } .aa > div { overflow: hidden; }
    .aa p { margin: 0; padding: 0 20px 16px; opacity: .82; line-height: 1.9; white-space: pre-line; }
    .hl { padding: 0 20px 16px; display: flex; gap: 8px; align-items: center; font-size: 13px; opacity: .8; flex-wrap: wrap; }
    .hl button { all: unset; cursor: pointer; padding: 4px 12px; border-radius: 999px; border: 1px solid var(--LINE); } .hl button.v { background: var(--A); color: #fff; border-color: var(--A); }
    mark { background: color-mix(in srgb, var(--A) 25%, transparent); color: inherit; border-radius: 4px; }
    .empty { padding: 26px; text-align: center; opacity: .7; }
    .ct { margin-top: 18px; display: flex; align-items: center; gap: 16px; justify-content: space-between; flex-wrap: wrap; padding: 20px 22px; border-radius: var(--r); background: color-mix(in srgb, var(--A) 9%, var(--CARD)); }
    .ct b { display: block; font-size: 17px; } .ct small { opacity: .75; } .ct .ic { width: 46px; height: 46px; border-radius: 14px; display: grid; place-items: center; background: var(--A); color: #fff; flex: none; }
    .ct > div { display: flex; gap: 14px; align-items: center; }
  `];
let x = q;
M([
  A()
], x.prototype, "q");
M([
  A()
], x.prototype, "cat");
M([
  A()
], x.prototype, "openSet");
M([
  A()
], x.prototype, "voted");
typeof x < "u" && x.registerSallaComponent("salla-yaqeen-faq");
export {
  x as default
};
