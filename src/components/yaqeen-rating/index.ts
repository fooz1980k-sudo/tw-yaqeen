import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t, fromSource, money, type Prod } from '../../shared/salla';
import { inEditor } from '../../shared/context';

type R = Record<string, unknown>;
/**
 * Rating summary computed from real numbers: automatically from the store's own product ratings (average weighted by review count),
 * or from counts the merchant types. No invented figures: with no data the block stays hidden for shoppers and explains itself in the editor.
 */
export default class YaqeenRating extends Smart {
  @state() private prods: Prod[] = [];
  @state() private loaded = false;
  private seq = 0;
  static styles = [Smart.base, css`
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
  willUpdate(ch: Map<string, unknown>) {
    if (!ch.has('config')) return; const n = ++this.seq;
    if (opt(this.c.mode, 'auto') !== 'auto') { this.loaded = true; return; }
    const pool = num(this.c.pool, 24);
    Promise.all([fromSource('top-rated', [], pool), fromSource('best_selling', [], pool)]).then(([a, b]) => {
      const seenIds = new Set<number>(); const all = [...a, ...b].filter((p) => !seenIds.has(p.id) && seenIds.add(p.id));
      if (n === this.seq) { this.prods = all; this.loaded = true; }
    });
  }
  private counts(): { n: number[]; real: boolean } {
    const c = this.c;
    if (opt(c.mode, 'auto') === 'auto') {
      const n = [0, 0, 0, 0, 0]; // estimate the star split from each product's real average and review count
      for (const p of this.prods) { if (!(p.rating > 0)) continue; const cnt = Math.max(1, p.ratingCount || 1); const r = Math.min(5, Math.max(1, p.rating)); const lo = Math.floor(r); const hi = Math.ceil(r); const f = r - lo;
        if (hi === lo) n[5 - lo] += cnt; else { n[5 - hi] += cnt * f; n[5 - lo] += cnt * (1 - f); } }
      return { n: n.map((x) => Math.round(x)), real: true };
    }
    return { n: [c.s5, c.s4, c.s3, c.s2, c.s1].map((x) => Math.max(0, num(x, 0))), real: true };
  }
  render() {
    const c = this.c; if (!this.loaded) return this.shell(html`<div class="skel" style="min-height:200px"></div>`);
    let { n } = this.counts(); let total = n.reduce((a, b) => a + b, 0); let sample = false;
    if (!total) { if (!inEditor()) return nothing; n = [86, 9, 3, 1, 1]; total = 100; sample = true; }
    const avg = n.reduce((a, v, i) => a + v * (5 - i), 0) / total; const rec = Math.round(((n[0] + n[1]) / total) * 100);
    const top = bool(c.top_products, true) ? [...this.prods].filter((p) => p.rating > 0).sort((a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount).slice(0, num(c.top_count, 3)) : [];
    const quotes = list<R>(c.quotes).filter((q) => L(q.text));
    return this.shell(html`${sample ? html`<span class="sample">${t('مثال للمعاينة فقط: لا توجد تقييمات بعد، ولن يظهر هذا للعملاء', 'Preview sample only: no ratings yet, shoppers will not see this')}</span>` : ''}
      <div class="panel box"><div class="avg"><b>${avg.toFixed(1)}</b><span class="stars" aria-label=${`${avg.toFixed(1)} / 5`}>★★★★★<i style=${`width:${(avg / 5) * 100}%`}>★★★★★</i></span>
        <small>${t(`من ${total.toLocaleString('en')} تقييم`, `from ${total.toLocaleString('en')} ratings`)}${L(c.source) ? ` · ${L(c.source)}` : ''}</small></div>
        <div>${n.map((v, i) => html`<div class="row"><span>${5 - i} ★</span><div class="tr"><div class="fl" style=${`width:${(v / total) * 100}%`}></div></div><span class="pc">${Math.round((v / total) * 100)}%</span></div>`)}
          ${bool(c.recommend, true) ? html`<div class="rec">👍 ${t(`${rec}% من التقييمات 4 نجوم أو أكثر`, `${rec}% of ratings are 4 stars or more`)}</div>` : ''}
          ${c.link ? html`<div style="margin-top:14px"><a class="btn sm" href=${String(c.link)}>${L(c.button, t('اقرأ كل التقييمات', 'Read all reviews'))}</a></div>` : ''}</div></div>
      ${top.length ? html`<div class="top" style=${`--n:${top.length}`}>${top.map((p) => html`<a class="tp" href=${p.url}><img src=${p.image} alt="" loading="lazy" /><span><b>${p.name}</b><small>★ ${p.rating.toFixed(1)}</small> <span class="muted" style="font-size:12px">${money(p.price)}</span></span></a>`)}</div>` : ''}
      ${quotes.length ? html`<div class="qs">${quotes.map((q) => html`<div class="q"><span class="s">${'★'.repeat(Math.round(num(q.stars, 5)))}</span><div>${L(q.text)}</div>${L(q.name) ? html`<b>— ${L(q.name)}</b>` : ''}</div>`)}</div>` : ''}`);
  }
}
