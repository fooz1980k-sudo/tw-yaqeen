import { LitElement as J, nothing as z, html as c, css as B } from "lit";
import { property as U, state as L } from "lit/decorators.js";
const x = () => window.salla ?? window.Salla, O = async () => {
  var t, r;
  try {
    await ((r = (t = x()) == null ? void 0 : t.onReady) == null ? void 0 : r.call(t));
  } catch {
  }
}, P = () => {
  var t, r, a, n, e;
  try {
    const i = ((r = (t = x()) == null ? void 0 : t.lang) == null ? void 0 : r.locale) ?? ((e = (n = (a = x()) == null ? void 0 : a.config) == null ? void 0 : n.get) == null ? void 0 : e.call(n, "user.language_code"));
    if (typeof i == "string" && i) return i.slice(0, 2);
  } catch {
  }
  return (document.documentElement.lang || "ar").slice(0, 2);
}, K = () => P() === "en", b = (t, r) => K() ? r : t, h = (t, r = "") => {
  if (t == null) return r;
  if (typeof t == "string") {
    const a = t.trim();
    if (a.startsWith("{") && a.endsWith("}"))
      try {
        return h(JSON.parse(a), r);
      } catch {
      }
    return a || r;
  }
  if (typeof t == "number" || typeof t == "boolean") return String(t);
  if (typeof t == "object") {
    const a = t, n = a[P()] ?? a.ar ?? a.en ?? Object.values(a).find((e) => typeof e == "string" && e);
    return typeof n == "string" && n.trim() ? n : r;
  }
  return r;
}, f = (t, r = "") => {
  const a = Array.isArray(t) ? t[0] : t, n = typeof a == "object" && a ? a.value : a;
  return n == null || n === "" ? r : String(n);
}, p = (t, r = 0) => {
  const a = Number(t);
  return t === "" || t == null || !Number.isFinite(a) ? r : a;
}, m = (t, r = !1) => t == null || t === "" ? r : t === !0 || t === "true" || t === 1 || t === "1", X = (t) => Array.isArray(t) ? t : [], v = (t) => {
  const r = typeof t == "object" && t ? t.amount : t, a = Number(r);
  return Number.isFinite(a) ? a : 0;
}, Y = (t) => {
  if (!t) return null;
  const r = typeof t == "number" ? t < 1e12 ? t * 1e3 : t : Date.parse(String(t).replace(" ", "T"));
  return Number.isFinite(r) && r > Date.now() ? r : null;
};
function Q(t) {
  var l, d, o, g, u, A, $, E, F;
  const r = v(t == null ? void 0 : t.sale_price), a = v((t == null ? void 0 : t.regular_price) ?? (t == null ? void 0 : t.price)), n = r && r < a ? r : v(t == null ? void 0 : t.price) || a, e = Math.max(v(t == null ? void 0 : t.regular_price), v(t == null ? void 0 : t.price), n), i = (Array.isArray(t == null ? void 0 : t.images) ? t.images : []).map((k) => String((k == null ? void 0 : k.url) ?? k ?? "")).filter(Boolean), s = (t == null ? void 0 : t.sold_quantity) ?? (t == null ? void 0 : t.sold);
  return {
    id: Number(t == null ? void 0 : t.id),
    name: String((t == null ? void 0 : t.name) ?? ""),
    url: String((t == null ? void 0 : t.url) ?? "#"),
    image: String(((l = t == null ? void 0 : t.image) == null ? void 0 : l.url) ?? (t == null ? void 0 : t.main_image) ?? (t == null ? void 0 : t.thumbnail) ?? i[0] ?? ""),
    images: i,
    price: n,
    regular: e,
    discount: e > n ? Math.round((1 - n / e) * 100) : 0,
    rating: v(((d = t == null ? void 0 : t.rating) == null ? void 0 : d.stars) ?? ((o = t == null ? void 0 : t.rating) == null ? void 0 : o.rate) ?? (t == null ? void 0 : t.rating)),
    ratingCount: v((g = t == null ? void 0 : t.rating) == null ? void 0 : g.count),
    qty: (t == null ? void 0 : t.quantity) == null || t != null && t.unlimited_quantity ? null : v(t == null ? void 0 : t.quantity),
    available: (t == null ? void 0 : t.is_available) !== !1 && (t == null ? void 0 : t.status) !== "out" && !((t == null ? void 0 : t.quantity) === 0 && !(t != null && t.unlimited_quantity)),
    sold: s == null || s === "" || !Number.isFinite(Number(s)) ? null : Number(s),
    endsAt: Y((t == null ? void 0 : t.discount_ends) ?? (t == null ? void 0 : t.sale_end) ?? (t == null ? void 0 : t.discount_end)),
    category: String(((u = t == null ? void 0 : t.category) == null ? void 0 : u.name) ?? (($ = (A = t == null ? void 0 : t.categories) == null ? void 0 : A[0]) == null ? void 0 : $.name) ?? ""),
    brand: String(((E = t == null ? void 0 : t.brand) == null ? void 0 : E.name) ?? ""),
    promo: String(((F = t == null ? void 0 : t.promotion) == null ? void 0 : F.title) ?? (t == null ? void 0 : t.promotion_title) ?? "")
  };
}
const C = /* @__PURE__ */ new Map();
async function I(t, r = [], a = 12) {
  await O();
  const n = `src:${t}:${r.join(",")}:${a}`;
  return C.has(n) || C.set(n, (async () => {
    var s, l, d, o;
    const e = (s = x()) == null ? void 0 : s.product, i = e != null && e.fetch ? e.fetch.bind(e) : (d = (l = e == null ? void 0 : e.api) == null ? void 0 : l.fetch) == null ? void 0 : d.bind(e.api);
    if (!i) return [];
    try {
      const g = { source: t, per_page: a };
      r.length && (g.source_value = r);
      const u = await i(g);
      return (Array.isArray(u == null ? void 0 : u.data) ? u.data : Array.isArray(u) ? u : ((o = u == null ? void 0 : u.data) == null ? void 0 : o.products) ?? []).map(Q).filter(($) => $.name).slice(0, a);
    } catch {
      return [];
    }
  })()), C.get(n);
}
const N = (t) => {
  var r, a;
  try {
    const n = (a = (r = x()) == null ? void 0 : r.money) == null ? void 0 : a.call(r, t);
    if (n) return String(n);
  } catch {
  }
  return `${Math.round(t * 100) / 100} ${b("ر.س", "SAR")}`;
};
async function V(t, r = 1, a) {
  var n, e, i;
  await O();
  try {
    return await ((i = (e = (n = x()) == null ? void 0 : n.cart) == null ? void 0 : e.addItem) == null ? void 0 : i.call(e, a ? { id: t, quantity: r, notes: a } : { id: t, quantity: r })), !0;
  } catch {
    return !1;
  }
}
function Z(t, r = !0) {
  var a, n, e;
  try {
    (e = r ? (a = x()) == null ? void 0 : a.success : (n = x()) == null ? void 0 : n.error) == null || e(t);
  } catch {
  }
}
const tt = (t, r) => {
  var a, n, e;
  try {
    (e = (n = (a = x()) == null ? void 0 : a.event) == null ? void 0 : n.on) == null || e.call(n, t, r);
  } catch {
  }
}, _ = "tw_smart_mem_v1", D = () => ({ first: Date.now(), last: 0, visits: 0, srcFirst: "", srcLast: "", seen: {}, carted: [], prices: [], tags: {}, answers: {}, avail: {}, dismissed: {} });
function T() {
  try {
    return { ...D(), ...JSON.parse(localStorage.getItem(_) || "{}") };
  } catch {
    return D();
  }
}
function rt(t) {
  try {
    localStorage.setItem(_, JSON.stringify(t));
  } catch {
  }
}
function M(t) {
  const r = T();
  return t(r), rt(r), r;
}
function at() {
  let t = !1;
  try {
    t = !sessionStorage.getItem(_), sessionStorage.setItem(_, "1");
  } catch {
  }
  return t ? M((r) => {
    r.visits += 1, r.last = Date.now();
  }) : T();
}
const S = (t, r = 1) => M((a) => {
  a.seen[t.id] = (a.seen[t.id] || 0) + r, a.prices = [...a.prices.slice(-29), t.price], t.category && (a.tags[t.category] = (a.tags[t.category] || 0) + r);
});
let R = !1;
function et() {
  R || (R = !0, tt("cart::item.added", (t) => {
    var a;
    const r = Number(((a = t == null ? void 0 : t.data) == null ? void 0 : a.product_id) ?? 0);
    r && M((n) => {
      n.carted.includes(r) || (n.carted = [...n.carted.slice(-40), r]);
    });
  }));
}
const nt = () => {
  const t = innerWidth, r = navigator.userAgent;
  return /iPad|Tablet/i.test(r) || t >= 700 && t < 1024 && "ontouchstart" in window ? "tablet" : /Mobi|Android|iPhone/i.test(r) || t < 700 ? "mobile" : "desktop";
}, W = () => {
  try {
    return window.top !== window.self || /[?&](preview|edit_mode|theme_preview)=/.test(location.search);
  } catch {
    return !0;
  }
};
var it = Object.defineProperty, ot = (t, r, a, n) => {
  for (var e = void 0, i = t.length - 1, s; i >= 0; i--)
    (s = t[i]) && (e = s(r, a, e) || e);
  return e && it(r, a, e), e;
};
const st = { tajawal: "Tajawal", cairo: "Cairo", almarai: "Almarai", plex: "IBM Plex Sans Arabic", messiri: "El Messiri", readex: "Readex Pro", kufi: "Noto Kufi Arabic", amiri: "Amiri", rubik: "Rubik" }, j = /* @__PURE__ */ new Set();
function ct(t) {
  const r = st[t];
  if (!r || j.has(r)) return r;
  j.add(r);
  const a = document.createElement("link");
  return a.rel = "stylesheet", a.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(r)}:wght@400;500;700;800&display=swap`, document.head.appendChild(a), r;
}
const lt = { narrow: "960px", normal: "1240px", wide: "1440px", full: "100%" }, dt = ["none", "0 6px 18px -12px #0003", "0 14px 34px -20px #0004", "0 22px 50px -26px #0005", "0 30px 70px -30px #0007", "0 40px 90px -30px #0009"], G = class G extends J {
  get c() {
    return this.config ?? {};
  }
  connectedCallback() {
    super.connectedCallback(), et(), at();
  }
  firstUpdated() {
    if (!("IntersectionObserver" in window)) {
      this.setAttribute("in", "");
      return;
    }
    this.io = new IntersectionObserver((r) => {
      var a;
      r.some((n) => n.isIntersecting) && (this.setAttribute("in", ""), (a = this.io) == null || a.disconnect());
    }, { threshold: 0.12 }), this.io.observe(this);
  }
  disconnectedCallback() {
    var r;
    super.disconnectedCallback(), (r = this.io) == null || r.disconnect();
  }
  /** Hidden by the merchant's device rule? */
  hiddenNow() {
    const r = this.c, a = nt();
    return !!(m(r.s_hide_mobile) && a === "mobile" || m(r.s_hide_desktop) && a !== "mobile");
  }
  vars(r = "") {
    const a = this.c, n = [], e = (s, l) => {
      l !== "" && l != null && n.push(`${s}:${l}`);
    };
    m(a.s_custom_colors) && (e("--a", a.s_accent || ""), e("--a2", a.s_accent2 || ""), e("--bgc", a.s_bg || ""), e("--fgc", a.s_text || ""), e("--cardc", a.s_card || "")), e("--r", `${p(a.s_radius, 22)}px`), e("--gap", `${p(a.s_gap, 18)}px`), e("--ts", `${p(a.s_title_size, 38)}px`), e("--fs", `${p(a.s_text_size, 16)}px`), e("--pt", `${p(a.s_pad_top, 56)}px`), e("--pb", `${p(a.s_pad_bottom, 56)}px`), e("--maxw", lt[f(a.s_width, "normal")] ?? "1240px"), e("--sh", dt[Math.max(0, Math.min(5, p(a.s_shadow, 2)))]), e("--ms", `${p(a.s_anim_ms, 700)}ms`), e("--ov", String(p(a.s_overlay, 45) / 100)), a.s_bg_image && e("--bgimg", `url("${String(a.s_bg_image)}")`);
    const i = ct(f(a.s_font, "inherit"));
    return i && e("font-family", `'${i}', inherit`), n.join(";") + (r ? ";" + r : "");
  }
  cls() {
    const r = this.c;
    return [
      "sec",
      `th-${f(r.s_theme, "auto")}`,
      `al-${f(r.s_align, "start")}`,
      `an-${f(r.s_anim, "rise")}`,
      `pt-${f(r.s_pattern, "none")}`,
      `bs-${f(r.s_btn_style, "pill")}`,
      m(r.s_border) ? "bordered" : "",
      m(r.s_stagger, !0) ? "stagger" : "",
      r.s_bg_image ? "has-img" : ""
    ].join(" ");
  }
  /** Section shell with the optional eyebrow, title and subtitle the merchant set (defaults are smart, in both languages). */
  shell(r, a = {}, n = "", e = "", i = !0) {
    if (this.hiddenNow()) return z;
    const s = this.c, l = h(s.eyebrow, a.eyebrow ?? ""), d = h(s.title, a.title ?? ""), o = h(s.subtitle, a.sub ?? ""), g = i && m(s.s_show_head, !0) && (l || d || o);
    return c`<section class="${this.cls()} ${n}" style=${this.vars(e)} id=${String(s.s_anchor || "") || z}>
      <div class="wrap">${g ? c`<header class="head">${l ? c`<span class="eyebrow">${l}</span>` : ""}${d ? c`<h2 class="title">${d}</h2>` : ""}${o ? c`<p class="sub">${o}</p>` : ""}</header>` : ""}
      ${r}</div></section>`;
  }
  /** Setup hints for the merchant, shown only inside Salla's theme editor preview, never to shoppers. */
  hints(r) {
    const a = r.filter(Boolean);
    return !a.length || !W() || !m(this.c.s_hints, !0) ? "" : c`<aside class="hints" role="note"><b>💡 ${b("مساعد الإعداد (يظهر لك فقط)", "Setup assistant (only you see this)")}</b><ul>${a.map((n) => c`<li>${n}</li>`)}</ul></aside>`;
  }
  card(r, a = {}) {
    var n;
    return c`<article class="pc ${r.available ? "" : "oos"}">
      <a class="ph" href=${r.url} @click=${() => S(r)}><img src=${r.image} alt=${r.name} loading="lazy" />${(n = a.badges) != null && n.length ? c`<span class="badges">${a.badges}</span>` : ""}</a>
      <div class="pb"><a class="pn" href=${r.url} @click=${() => S(r)}>${r.name}</a>
        <div class="pr"><b>${N(r.price)}</b>${r.regular > r.price ? c`<s>${N(r.regular)}</s>` : ""}</div>
        ${a.rating !== !1 && r.rating > 0 ? c`<div class="rt">★ ${r.rating.toFixed(1)}${r.ratingCount ? c` <small>(${r.ratingCount})</small>` : ""}</div>` : ""}
        ${a.extra ?? ""}
        ${a.quick !== !1 ? c`<button class="btn sm" ?disabled=${!r.available} @click=${() => this.add(r)}>${r.available ? b("أضف للسلة", "Add to cart") : b("نفدت الكمية", "Sold out")}</button>` : ""}
      </div></article>`;
  }
  async add(r, a = 1, n) {
    S(r, 3), await V(r.id, a, n) ? Z(b("تمت الإضافة للسلة", "Added to cart")) : location.href = r.url;
  }
};
G.base = B`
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
let w = G;
ot([
  U({ type: Object })
], w.prototype, "config");
var gt = Object.defineProperty, H = (t, r, a, n) => {
  for (var e = void 0, i = t.length - 1, s; i >= 0; i--)
    (s = t[i]) && (e = s(r, a, e) || e);
  return e && gt(r, a, e), e;
};
const q = class q extends w {
  constructor() {
    super(...arguments), this.prods = [], this.loaded = !1, this.seq = 0;
  }
  willUpdate(r) {
    if (!r.has("config")) return;
    const a = ++this.seq;
    if (f(this.c.mode, "auto") !== "auto") {
      this.loaded = !0;
      return;
    }
    const n = p(this.c.pool, 24);
    Promise.all([I("top-rated", [], n), I("best_selling", [], n)]).then(([e, i]) => {
      const s = /* @__PURE__ */ new Set(), l = [...e, ...i].filter((d) => !s.has(d.id) && s.add(d.id));
      a === this.seq && (this.prods = l, this.loaded = !0);
    });
  }
  counts() {
    const r = this.c;
    if (f(r.mode, "auto") === "auto") {
      const a = [0, 0, 0, 0, 0];
      for (const n of this.prods) {
        if (!(n.rating > 0)) continue;
        const e = Math.max(1, n.ratingCount || 1), i = Math.min(5, Math.max(1, n.rating)), s = Math.floor(i), l = Math.ceil(i), d = i - s;
        l === s ? a[5 - s] += e : (a[5 - l] += e * d, a[5 - s] += e * (1 - d));
      }
      return { n: a.map((n) => Math.round(n)), real: !0 };
    }
    return { n: [r.s5, r.s4, r.s3, r.s2, r.s1].map((a) => Math.max(0, p(a, 0))), real: !0 };
  }
  render() {
    const r = this.c;
    if (!this.loaded) return this.shell(c`<div class="skel" style="min-height:200px"></div>`);
    let { n: a } = this.counts(), n = a.reduce((o, g) => o + g, 0), e = !1;
    if (!n) {
      if (!W()) return z;
      a = [86, 9, 3, 1, 1], n = 100, e = !0;
    }
    const i = a.reduce((o, g, u) => o + g * (5 - u), 0) / n, s = Math.round((a[0] + a[1]) / n * 100), l = m(r.top_products, !0) ? [...this.prods].filter((o) => o.rating > 0).sort((o, g) => g.rating - o.rating || g.ratingCount - o.ratingCount).slice(0, p(r.top_count, 3)) : [], d = X(r.quotes).filter((o) => h(o.text));
    return this.shell(c`${e ? c`<span class="sample">${b("مثال للمعاينة فقط: لا توجد تقييمات بعد، ولن يظهر هذا للعملاء", "Preview sample only: no ratings yet, shoppers will not see this")}</span>` : ""}
      <div class="panel box"><div class="avg"><b>${i.toFixed(1)}</b><span class="stars" aria-label=${`${i.toFixed(1)} / 5`}>★★★★★<i style=${`width:${i / 5 * 100}%`}>★★★★★</i></span>
        <small>${b(`من ${n.toLocaleString("en")} تقييم`, `from ${n.toLocaleString("en")} ratings`)}${h(r.source) ? ` · ${h(r.source)}` : ""}</small></div>
        <div>${a.map((o, g) => c`<div class="row"><span>${5 - g} ★</span><div class="tr"><div class="fl" style=${`width:${o / n * 100}%`}></div></div><span class="pc">${Math.round(o / n * 100)}%</span></div>`)}
          ${m(r.recommend, !0) ? c`<div class="rec">👍 ${b(`${s}% من التقييمات 4 نجوم أو أكثر`, `${s}% of ratings are 4 stars or more`)}</div>` : ""}
          ${r.link ? c`<div style="margin-top:14px"><a class="btn sm" href=${String(r.link)}>${h(r.button, b("اقرأ كل التقييمات", "Read all reviews"))}</a></div>` : ""}</div></div>
      ${l.length ? c`<div class="top" style=${`--n:${l.length}`}>${l.map((o) => c`<a class="tp" href=${o.url}><img src=${o.image} alt="" loading="lazy" /><span><b>${o.name}</b><small>★ ${o.rating.toFixed(1)}</small> <span class="muted" style="font-size:12px">${N(o.price)}</span></span></a>`)}</div>` : ""}
      ${d.length ? c`<div class="qs">${d.map((o) => c`<div class="q"><span class="s">${"★".repeat(Math.round(p(o.stars, 5)))}</span><div>${h(o.text)}</div>${h(o.name) ? c`<b>— ${h(o.name)}</b>` : ""}</div>`)}</div>` : ""}`);
  }
};
q.styles = [w.base, B`
    .box { display: grid; grid-template-columns: auto 1fr; gap: clamp(24px, 6vw, 80px); align-items: center; }
    @media (max-width: 720px) { .box { grid-template-columns: 1fr; text-align: center; } }
    .avg b { display: block; font-size: clamp(64px, 11vw, 104px); line-height: 1; font-weight: 800; background: linear-gradient(135deg, #f5d68a, #c9a45c 55%, #9a7634); -webkit-background-clip: text; background-clip: text; color: transparent; }
    .stars { position: relative; display: inline-block; font-size: 24px; letter-spacing: 3px; color: #0002; line-height: 1; } .stars i { position: absolute; inset: 0 auto 0 0; overflow: hidden; color: #e3b341; font-style: normal; white-space: nowrap; }
    :host-context([dir=rtl]) .stars i { inset: 0 0 0 auto; }
    .avg small { display: block; opacity: .65; margin-top: 8px; }
    .row { display: grid; grid-template-columns: 46px 1fr 52px; gap: 12px; align-items: center; margin: 10px 0; font-size: 14px; }
    .tr { height: 10px; border-radius: 99px; background: color-mix(in srgb, currentColor 9%, transparent); overflow: hidden; }
    .fl { height: 100%; border-radius: inherit; background: linear-gradient(90deg, #f5d68a, #c9a45c); transform-origin: right; animation: grow 1.3s cubic-bezier(.2,.8,.2,1) both; } :host-context([dir=ltr]) .fl { transform-origin: left; }
    @keyframes grow { from { transform: scaleX(0); } }
    .pc { opacity: .65; text-align: end; font-variant-numeric: tabular-nums; }
    .rec { margin-top: 14px; padding: 12px 16px; border-radius: 14px; background: color-mix(in srgb, var(--A) 10%, transparent); font-weight: 700; }
    .top { margin-top: 26px; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: var(--gap); } @media (max-width: 720px) { .top { grid-template-columns: 1fr; } }
    .tp { display: flex; gap: 12px; align-items: center; padding: 12px; border-radius: var(--r); background: var(--CARD); box-shadow: var(--sh); color: inherit; text-decoration: none; }
    .tp img { width: 58px; height: 58px; border-radius: 12px; object-fit: cover; } .tp b { display: block; font-size: 14px; line-height: 1.5; } .tp small { color: #d4a017; font-weight: 700; }
    .qs { margin-top: 22px; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--gap); }
    .q { padding: 18px; border-radius: var(--r); background: var(--CARD); box-shadow: var(--sh); line-height: 1.8; } .q .s { color: #e3b341; } .q b { display: block; margin-top: 6px; font-size: 13px; opacity: .75; }
    .sample { display: inline-block; margin-bottom: 10px; padding: 4px 12px; border-radius: 999px; background: #fff3cd; color: #6b4a00; font-size: 12px; font-weight: 700; }
  `];
let y = q;
H([
  L()
], y.prototype, "prods");
H([
  L()
], y.prototype, "loaded");
typeof y < "u" && y.registerSallaComponent("salla-yaqeen-rating");
export {
  y as default
};
