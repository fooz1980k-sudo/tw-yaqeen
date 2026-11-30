import { LitElement as R, nothing as w, html as o, css as G } from "lit";
import { property as B } from "lit/decorators.js";
const g = () => window.salla ?? window.Salla, D = async () => {
  var a, t;
  try {
    await ((t = (a = g()) == null ? void 0 : a.onReady) == null ? void 0 : t.call(a));
  } catch {
  }
}, E = () => {
  var a, t, r, e, n;
  try {
    const i = ((t = (a = g()) == null ? void 0 : a.lang) == null ? void 0 : t.locale) ?? ((n = (e = (r = g()) == null ? void 0 : r.config) == null ? void 0 : e.get) == null ? void 0 : n.call(e, "user.language_code"));
    if (typeof i == "string" && i) return i.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, j = () => E() === "en", h = (a, t) => j() ? t : a, f = (a, t = "") => {
  if (a == null) return t;
  if (typeof a == "string") {
    const r = a.trim();
    if (r.startsWith("{") && r.endsWith("}"))
      try {
        return f(JSON.parse(r), t);
      } catch {
      }
    return r || t;
  }
  if (typeof a == "number" || typeof a == "boolean") return String(a);
  if (typeof a == "object") {
    const r = a, e = r[E()] ?? r.ar ?? r.en ?? Object.values(r).find((n) => typeof n == "string" && n);
    return typeof e == "string" && e.trim() ? e : t;
  }
  return t;
}, p = (a, t = "") => {
  const r = Array.isArray(a) ? a[0] : a, e = typeof r == "object" && r ? r.value : r;
  return e == null || e === "" ? t : String(e);
}, c = (a, t = 0) => {
  const r = Number(a);
  return a === "" || a == null || !Number.isFinite(r) ? t : r;
}, d = (a, t = !1) => a == null || a === "" ? t : a === !0 || a === "true" || a === 1 || a === "1", F = (a) => Array.isArray(a) ? a : [], A = (a) => {
  var t, r;
  try {
    const e = (r = (t = g()) == null ? void 0 : t.money) == null ? void 0 : r.call(t, a);
    if (e) return String(e);
  } catch {
  }
  return `${Math.round(a * 100) / 100} ${h("ر.س", "SAR")}`;
};
async function O(a, t = 1, r) {
  var e, n, i;
  await D();
  try {
    return await ((i = (n = (e = g()) == null ? void 0 : e.cart) == null ? void 0 : n.addItem) == null ? void 0 : i.call(n, r ? { id: a, quantity: t, notes: r } : { id: a, quantity: t })), !0;
  } catch {
    return !1;
  }
}
function L(a, t = !0) {
  var r, e, n;
  try {
    (n = t ? (r = g()) == null ? void 0 : r.success : (e = g()) == null ? void 0 : e.error) == null || n(a);
  } catch {
  }
}
const M = (a, t) => {
  var r, e, n;
  try {
    (n = (e = (r = g()) == null ? void 0 : r.event) == null ? void 0 : e.on) == null || n.call(e, a, t);
  } catch {
  }
}, x = "tw_smart_mem_v1", C = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function I() {
  try {
    return { ...C(), ...JSON.parse(localStorage.getItem(x) || "{}") };
  } catch {
    return C();
  }
}
function P(a) {
  try {
    localStorage.setItem(x, JSON.stringify(a));
  } catch {
  }
}
function $(a) {
  const t = I();
  return a(t), P(t), t;
}
function T() {
  let a = !1;
  try {
    a = !sessionStorage.getItem(x), sessionStorage.setItem(x, "1");
  } catch {
  }
  return a ? $((t) => {
    t.visits += 1, t.last = Date.now();
  }) : I();
}
const y = (a, t = 1) => $((r) => {
  r.seen[a.id] = (r.seen[a.id] || 0) + t, r.prices = [...r.prices.slice(-29), a.price], a.category && (r.tags[a.category] = (r.tags[a.category] || 0) + t);
});
let z = !1;
function q() {
  z || (z = !0, M("cart::item.added", (a) => {
    var r;
    const t = Number(((r = a == null ? void 0 : a.data) == null ? void 0 : r.product_id) ?? 0);
    t && $((e) => {
      e.carted.includes(t) || (e.carted = [...e.carted.slice(-40), t]);
    });
  }));
}
const W = () => {
  const a = innerWidth, t = navigator.userAgent;
  return /iPad|Tablet/i.test(t) || a >= 700 && a < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(t) || a < 700 ? "mobile" : "desktop";
}, X = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var H = Object.defineProperty, J = (a, t, r, e) => {
  for (var n = void 0, i = a.length - 1, s; i >= 0; i--)
    (s = a[i]) && (n = s(t, r, n) || n);
  return n && H(t, r, n), n;
};
const K = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, S = /* @__PURE__ */ new Set();
function U(a) {
  const t = K[a];
  if (!t || S.has(t)) return t;
  S.add(t);
  const r = document.createElement("link");
  return r.rel = "stylesheet", r.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(t)}:wght@400;500;700;800&display=swap`, document.head.appendChild(r), t;
}
const Y = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, Q = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], k = class k extends R {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), q(), T();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((t) => {
      var r;
      t.some((e) => e.isIntersecting) && (this.setAttribute("in", ""), (r = this.io) == null || r.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.io) == null || t.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const t = this.c, r = W();
    return !!(d(t.s_hide_mobile) && r === "mobile" || d(t.s_hide_desktop) && r !== "mobile");
  }
  vars(t = "") {
    const r = this.c, e = [], n = (s, l) => {
      l !== "" && l != null && e.push(`${s}:${l}`);
    };
    d(r.s_custom_colors) && (n("--a", r.s_accent || ""), n("--a2", r.s_accent2 || ""), n("--bgc", r.s_bg || ""), n("--fgc", r.s_text || ""), n("--cardc", r.s_card || "")), n("--r", `${c(r.s_radius, 22)}px`), n("--gap", `${c(r.s_gap, 18)}px`), n("--ts", `${c(r.s_title_size, 38)}px`), n("--fs", `${c(r.s_text_size, 16)}px`), n("--pt", `${c(r.s_pad_top, 56)}px`), n("--pb", `${c(r.s_pad_bottom, 56)}px`), n("--maxw", Y[p(r.s_width, "normal")] ?? "1240px"), n("--sh", Q[Math.max(0, Math.min(5, c(r.s_shadow, 2)))]), n("--ms", `${c(r.s_anim_ms, 700)}ms`), n("--ov", String(c(r.s_overlay, 45) / 100)), r.s_bg_image && n("--bgimg", `url("${String(r.s_bg_image)}")`);
    const i = U(p(r.s_font, "inherit"));
    return i && n("font-family", `'${i}', inherit`), e.join(";") + (t ? ";" + t : "");
  }
  cls() {
    const t = this.c;
    return [
      "sec",
      `th-${p(t.s_theme, "auto")}`,
      `al-${p(t.s_align, "start")}`,
      `an-${p(t.s_anim, "rise")}`,
      `pt-${p(t.s_pattern, "none")}`,
      `bs-${p(t.s_btn_style, "pill")}`,
      d(t.s_border) ? "bordered" : "",
      d(t.s_stagger, !0) ? "stagger" : "",
      t.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(t, r = {}, e = "", n = "", i = !0) {
    if (this.hiddenNow()) return w;
    const s = this.c, l = f(s.eyebrow, r.eyebrow ?? ""), m = f(s.title, r.title ?? ""), u = f(s.subtitle, r.sub ?? ""), N = i && d(s.s_show_head, !0) && (l || m || u);
    return o`<section class="${this.cls()} ${e}" style=${this.vars(n)} id=${String(s.s_anchor || "") || w}>
      <div class="wrap">${N ? o`<header class="head">${l ? o`<span class="eyebrow">${l}</span>` : ""}${m ? o`<h2 class="title">${m}</h2>` : ""}${u ? o`<p class="sub">${u}</p>` : ""}</header>` : ""}
      ${t}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(t) {
    const r = t.filter(Boolean);
    return !r.length || !X() || !d(this.c.s_hints, !0) ? "" : o`<aside class="hints" role="note"><b>💡 ${h("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${r.map((e) => o`<li>${e}</li>`)}</ul></aside>`;
  }
  card(t, r = {}) {
    var e;
    return o`<article class="pc ${t.available ? "" : "oos"}">
      <a class="ph" href=${t.url} @click=${() => y(t)}><img src=${t.image} alt=${t.name} loading="lazy" />${(e = r.badges) != null && e.length ? o`<span class="badges">${r.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${t.url} @click=${() => y(t)}>${t.name}</a>
        <div class="pr"><b>${A(t.price)}</b>${t.regular > t.price ? o`<s>${A(t.regular)}</s>` : ""}</div>
        ${r.rating !== !1 && t.rating > 0 ? o`<div class="rt">★ ${t.rating.toFixed(1)}${t.ratingCount ? o` <small>(${t.ratingCount})</small>` : ""}</div>` : ""}
        ${r.extra ?? ""}
        ${r.quick !== !1 ? o`<button class="btn sm" ?disabled=${!t.available} @click=${() => this.add(t)}>${t.available ? h("أضف للسلة", "Add to cart") : h("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(t, r = 1, e) {
    y(t, 3), await O(t.id, r, e) ? L(h("تمت الإضافة للسلة", "Added to cart")) : location.href = t.url;
  }
};
k.base = G`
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
let b = k;
J([
  B({ type: Object })
], b.prototype, "config");
const _ = class _ extends b {
  one(t, r, e = !1) {
    const n = f(t.name), i = f(t.caption), s = this.c, l = d(s.show_names, !0), m = o`${t.image ? o`<img src=${String(t.image)} alt=${n} loading="lazy" />` : o`<span class="ph">${n}</span>`}${l && n && t.image ? o`<span class="nm">${n}${i ? o`<span class="cp">${i}</span>` : ""}</span>` : ""}`, u = p(s.layout, "cards") === "marquee" ? "m" : "card";
    return t.link ? o`<a class=${u} href=${String(t.link)} target="_blank" rel="noopener" aria-hidden=${e ? "true" : "false"} style=${`--i:${r}`}>${m}</a>` : o`<div class=${u} aria-hidden=${e ? "true" : "false"}>${m}</div>`;
  }
  render() {
    const t = this.c, r = F(t.logos).filter((i) => i.image || f(i.name));
    if (!r.length) return this.hints([h("أضف شعارات شركائك من الإعدادات.", "Add partner logos in the settings.")]) || w;
    const e = p(t.layout, "cards"), n = e === "marquee" ? o`<div class="vp"><div class="track">${[0, 1, 2].map((i) => r.map((s, l) => this.one(s, l, i > 0)))}</div></div>` : o`<div class=${e === "grid" ? "grid2" : "cards"}>${r.map((i, s) => this.one(i, s))}</div>`;
    return this.shell(o`<div class=${`lg ${d(t.grayscale, !0) ? "gs" : ""} ${d(t.pause_hover, !0) ? "ph-hover" : ""}`}
      style=${`--h:${c(t.logo_height, 48)}px;--cols:${Math.min(c(t.cols, 6), r.length)};--mcols:${c(t.mcols, 3)};--d:${c(t.speed, 30)}s`}>${n}</div>`, { title: h("شركاء النجاح", "Our partners") });
  }
};
_.styles = [b.base, G`
    .lg { --h: 48px; }
    .cards, .grid2 { display: grid; gap: var(--gap); grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); }
    @media (max-width: 860px) { .cards, .grid2 { grid-template-columns: repeat(var(--mcols), minmax(0, 1fr)); gap: 10px; } }
    .card { position: relative; display: grid; place-items: center; align-content: center; gap: 10px; min-height: calc(var(--h) + 74px); padding: 18px 12px; border-radius: var(--r); background: var(--CARD); box-shadow: var(--sh);
      border: 1px solid var(--LINE); color: inherit; text-decoration: none; transition: transform .35s, box-shadow .35s, border-color .35s; overflow: hidden; }
    .card::after { content: ''; position: absolute; inset: auto 0 0 0; height: 3px; background: linear-gradient(90deg, transparent, var(--A), transparent); transform: scaleX(0); transition: transform .4s; }
    .card:hover { transform: translateY(-4px); border-color: color-mix(in srgb, var(--A) 35%, transparent); } .card:hover::after { transform: scaleX(1); }
    .grid2 .card { background: none; box-shadow: none; border-color: transparent; min-height: calc(var(--h) + 40px); }
    img { height: var(--h); width: auto; max-width: 100%; object-fit: contain; transition: filter .4s, opacity .4s, transform .4s; }
    .gs img { filter: grayscale(1); opacity: .6; } .gs .card:hover img, .gs .m:hover img { filter: none; opacity: 1; } .card:hover img { transform: scale(1.05); }
    .nm { font-size: 13px; font-weight: 700; opacity: .75; text-align: center; line-height: 1.4; } .cp { display: block; font-size: 11.5px; font-weight: 500; opacity: .7; margin-top: 2px; }
    .ph { height: var(--h); display: grid; place-items: center; font-weight: 800; font-size: 18px; opacity: .55; }
    .vp { overflow: hidden; mask: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); padding: 6px 0; }
    .track { display: flex; gap: clamp(28px, 5vw, 64px); width: max-content; align-items: center; animation: run var(--d) linear infinite; }
    .ph-hover .vp:hover .track { animation-play-state: paused; } :host-context([dir=ltr]) .track { animation-direction: reverse; }
    .m { display: grid; justify-items: center; gap: 8px; color: inherit; text-decoration: none; flex: none; }
    @keyframes run { to { transform: translateX(50%); } }
  `];
let v = _;
typeof v < "u" && v.registerSallaComponent("salla-yaqeen-logos");
export {
  v as default
};
