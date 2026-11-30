import { css, html, nothing } from 'lit';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t } from '../../shared/salla';

type R = Record<string, unknown>;
/** Partners / «as seen in»: elegant logo cards, a calm marquee or a simple grid; muted at rest and in full colour on hover. */
export default class YaqeenLogos extends Smart {
  static styles = [Smart.base, css`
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
  private one(l: R, i: number, dup = false) {
    const nm = L(l.name); const cap = L(l.caption); const c = this.c; const showN = bool(c.show_names, true);
    const inner = html`${l.image ? html`<img src=${String(l.image)} alt=${nm} loading="lazy" />` : html`<span class="ph">${nm}</span>`}${showN && nm && l.image ? html`<span class="nm">${nm}${cap ? html`<span class="cp">${cap}</span>` : ''}</span>` : ''}`;
    const cls = opt(c.layout, 'cards') === 'marquee' ? 'm' : 'card';
    return l.link ? html`<a class=${cls} href=${String(l.link)} target="_blank" rel="noopener" aria-hidden=${dup ? 'true' : 'false'} style=${`--i:${i}`}>${inner}</a>` : html`<div class=${cls} aria-hidden=${dup ? 'true' : 'false'}>${inner}</div>`;
  }
  render() {
    const c = this.c; const logos = list<R>(c.logos).filter((l) => l.image || L(l.name));
    if (!logos.length) return this.hints([t('أضف شعارات شركائك من الإعدادات.', 'Add partner logos in the settings.')]) || nothing;
    const lay = opt(c.layout, 'cards');
    const body = lay === 'marquee'
      ? html`<div class="vp"><div class="track">${[0, 1, 2].map((k) => logos.map((l, i) => this.one(l, i, k > 0)))}</div></div>`
      : html`<div class=${lay === 'grid' ? 'grid2' : 'cards'}>${logos.map((l, i) => this.one(l, i))}</div>`;
    return this.shell(html`<div class=${`lg ${bool(c.grayscale, true) ? 'gs' : ''} ${bool(c.pause_hover, true) ? 'ph-hover' : ''}`}
      style=${`--h:${num(c.logo_height, 48)}px;--cols:${Math.min(num(c.cols, 6), logos.length)};--mcols:${num(c.mcols, 3)};--d:${num(c.speed, 30)}s`}>${body}</div>`, { title: t('شركاء النجاح', 'Our partners') });
  }
}
