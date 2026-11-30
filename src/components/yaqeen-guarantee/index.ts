import { css, html } from 'lit';
import { Smart } from '../../shared/ui';
import { L, opt, num, bool, list, t } from '../../shared/salla';
import { icon } from '../../shared/icons';

type R = Record<string, unknown>;
/** Guarantee seal: a rotating text ring around the guarantee days, the merchant's promises with icons, and the return steps in three clear moves. */
export default class YaqeenGuarantee extends Smart {
  static styles = [Smart.base, css`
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
  render() {
    const c = this.c; const days = num(c.days, 30); const ring = (L(c.seal, t('ضمان ذهبي · رضاك أولاً', 'Golden guarantee · Your satisfaction first')).trim().replace(/[·\s]+$/, '') + ' · ').repeat(2);
    const promises = list<R>(c.promises).filter((p) => L(p.text)); const steps = list<R>(c.steps).filter((s) => L(s.title));
    return this.shell(html`<div class=${`ly-${opt(c.layout, 'split')} ss-${opt(c.seal_style, 'gold')}`}>
      ${this.hints([!c.link && t('أضف رابط صفحة سياسة الاسترجاع ليظهر الزر.', 'Add your return-policy link to show the button.')])}
      <div class="g"><div class=${`seal ${bool(c.seal_spin, true) ? 'spin' : ''}`}>
        <svg class="ring" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="yc" d="M100 100m-84 0a84 84 0 1 1 168 0a84 84 0 1 1-168 0"/></defs><circle cx="100" cy="100" r="97" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="2 5"/><text direction="ltr" unicode-bidi="plaintext" textLength="522" lengthAdjust="spacing"><textPath href="#yc">${ring}</textPath></text></svg>
        <div class="core"><b>${days}</b><small>${L(c.days_label, t('يوم ضمان', 'day guarantee'))}</small></div></div>
      <div>${L(c.eyebrow) ? html`<span class="eyebrow2">${L(c.eyebrow)}</span>` : ''}<h2>${L(c.title, t('اشترِ وأنت مطمئن', 'Buy with confidence'))}</h2>
        ${L(c.subtitle) ? html`<p class="sub">${L(c.subtitle)}</p>` : ''}
        ${promises.length ? html`<ul class="pr">${promises.map((p) => html`<li><span>${icon(p.icon, 18)}</span>${L(p.text)}</li>`)}</ul>` : ''}
        ${c.link ? html`<a class="btn" href=${String(c.link)}>${L(c.button, t('اقرأ سياسة الاسترجاع', 'Read the return policy'))}</a>` : ''}</div></div>
      ${bool(c.show_steps, true) && steps.length ? html`<div class="steps"><h3>${L(c.steps_title, t('كيف ترجع طلبك؟', 'How returns work'))}</h3>
        <div class="st" style=${`--n:${steps.length}`}>${steps.map((s) => html`<div><b>${L(s.title)}</b>${L(s.text) ? html`<small>${L(s.text)}</small>` : ''}</div>`)}</div></div>` : ''}
    </div>`, {}, '', '', false);
  }
}
