import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t } from '../../shared/salla';
import { icon } from '../../shared/icons';

type R = Record<string, unknown>;
/** Assurance strip: shipping, returns, payment, support… with real SVG icons, tap-to-read details, and a mobile layout of the merchant's choice. */
export default class YaqeenTrustBar extends Smart {
  @state() private open = -1;
  static styles = [Smart.base, css`
    .bar { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 0; }
    .ly-strip .bar { background: var(--CARD); border-radius: var(--r); box-shadow: var(--sh); padding: 6px; }
    .ly-cards .bar { gap: var(--gap); } .ly-cards .it { background: var(--CARD); border-radius: var(--r); box-shadow: var(--sh); }
    .it { all: unset; box-sizing: border-box; cursor: default; display: flex; align-items: center; gap: 14px; padding: 18px 20px; border-radius: calc(var(--r) - 4px); transition: background .3s, transform .3s; text-align: start; color: inherit; }
    .it.click { cursor: pointer; } .it.click:hover { background: color-mix(in srgb, var(--A) 8%, transparent); }
    .ly-cards .it.click:hover { transform: translateY(-3px); }
    .dv .it + .it { border-inline-start: 1px solid var(--LINE); } .ly-cards.dv .it + .it { border: 0; }
    .ic { flex: none; width: calc(var(--is) + 26px); height: calc(var(--is) + 26px); border-radius: 16px; display: grid; place-items: center; color: var(--A); }
    .is-soft .ic { background: color-mix(in srgb, var(--A) 13%, transparent); } .is-solid .ic { background: var(--A); color: #fff; } .is-outline .ic { border: 1.5px solid color-mix(in srgb, var(--A) 55%, transparent); }
    .th-accent .ic, .th-dark .is-soft .ic, .th-midnight .is-soft .ic { color: inherit; }
    b { display: block; font-size: 15px; } small { display: block; opacity: .68; font-size: 13px; margin-top: 2px; line-height: 1.6; }
    .more { margin-top: 10px; padding: 16px 18px; border-radius: 16px; background: var(--CARD); box-shadow: var(--sh); line-height: 1.9; display: flex; gap: 12px; align-items: start; }
    .more p { margin: 0; flex: 1; } .more a { color: var(--A); font-weight: 700; } .x { all: unset; cursor: pointer; opacity: .6; }
    .vp { display: contents; } .track { display: contents; } .dup { display: none; }
    @media (max-width: 860px) {
      .mb-grid .bar { grid-template-columns: 1fr 1fr; gap: 6px; } .mb-grid .it { flex-direction: column; text-align: center; padding: 14px 10px; } .mb-grid .dv .it + .it, .mb-grid.dv .it + .it { border: 0; }
      .mb-swipe .bar { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; gap: 8px; } .mb-swipe .it { flex: 0 0 74%; scroll-snap-align: start; }
      .mb-marquee .bar { display: block; overflow: hidden; mask: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
      .mb-marquee .track { display: flex; width: max-content; animation: run var(--spd) linear infinite; } .mb-marquee .dup { display: flex; } .mb-marquee .it { width: 250px; }
      :host-context([dir=ltr]) .track { animation-direction: reverse; }
    }
    @keyframes run { to { transform: translateX(50%); } }
  `];
  private row(items: R[], dup = false) {
    const pop = bool(this.c.popup, true);
    return items.map((it, i) => { const det = L(it.details); const can = pop && (det || it.link);
      return html`<button class="it ${dup ? 'dup' : ''} ${can ? 'click' : ''}" aria-hidden=${dup ? 'true' : 'false'} tabindex=${dup || !can ? -1 : 0} @click=${() => can && (this.open = this.open === i ? -1 : i)}>
        <span class="ic">${icon(it.icon, num(this.c.icon_size, 26))}</span><span><b>${L(it.title)}</b>${L(it.text) ? html`<small>${L(it.text)}</small>` : ''}</span></button>`; });
  }
  render() {
    const c = this.c; const items = list<R>(c.items).filter((i) => L(i.title));
    if (!items.length) return this.hints([t('أضف ضماناً واحداً على الأقل من الإعدادات.', 'Add at least one assurance in the settings.')]) || nothing;
    const o = this.open >= 0 ? items[this.open] : null;
    const cls = `ly-${opt(c.layout, 'strip')} mb-${opt(c.mobile, 'marquee')} is-${opt(c.icon_style, 'soft')} ${bool(c.dividers, true) ? 'dv' : ''}`;
    return this.shell(html`<div class=${cls} style=${`--n:${items.length};--is:${num(c.icon_size, 26)}px;--spd:${num(c.speed, 26)}s`}>
      <div class="bar"><div class="track">${this.row(items)}${this.row(items, true)}</div></div>
      ${o ? html`<div class="more" role="region"><span class="ic" style="width:40px;height:40px">${icon(o.icon, 20)}</span><p><b>${L(o.title)}</b>${L(o.details) || L(o.text)}${o.link ? html` <a href=${String(o.link)}>${t('اعرف أكثر', 'Learn more')}</a>` : ''}</p><button class="x" aria-label=${t('إغلاق', 'Close')} @click=${() => (this.open = -1)}>${icon('close', 18)}</button></div>` : nothing}
    </div>`);
  }
}
