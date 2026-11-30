import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { Smart } from '../../shared/ui';
import { L, opt, bool, list, t, norm } from '../../shared/salla';
import { icon } from '../../shared/icons';
import { mem, update } from '../../shared/memory';

type R = Record<string, unknown>;
interface Q { cat: string; q: string; a: string; i: number }
/** Searchable FAQ: category tabs, instant search that ignores Arabic spelling variants, «was this helpful?», a contact box, and FAQPage structured data for Google. */
export default class YaqeenFaq extends Smart {
  @state() private q = '';
  @state() private cat = '';
  @state() private openSet = new Set<number>();
  @state() private voted: Record<string, number> = {};
  private inited = false;
  static styles = [Smart.base, css`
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
  private items(): Q[] { return list<R>(this.c.items).map((x, i) => ({ cat: L(x.cat), q: L(x.q), a: L(x.a), i })).filter((x) => x.q && x.a); }
  willUpdate(ch: Map<string, unknown>) {
    if (ch.has('config')) { if (!this.inited || !this.openSet.size) { this.openSet = new Set(bool(this.c.open_first, true) ? [0] : []); this.inited = true; } this.voted = mem().answers.faq ? JSON.parse(mem().answers.faq) : {}; this.schema(); }
  }
  private schema() {
    const id = 'yaqeen-faq-ld'; document.getElementById(id)?.remove();
    if (!bool(this.c.schema, true)) return; const items = this.items(); if (!items.length) return;
    const s = document.createElement('script'); s.type = 'application/ld+json'; s.id = id;
    s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) });
    document.head.appendChild(s);
  }
  private toggle(i: number) { const s = new Set(bool(this.c.single, true) ? [] : this.openSet); if (this.openSet.has(i)) s.delete(i); else s.add(i); this.openSet = s; }
  private vote(i: number, v: number) { this.voted = { ...this.voted, [i]: v }; const j = JSON.stringify(this.voted); update((m) => { m.answers.faq = j; }); }
  private mark(s: string) {
    const q = this.q.trim(); if (!q) return s; const i = norm(s).indexOf(norm(q)); if (i < 0) return s;
    return html`${s.slice(0, i)}<mark>${s.slice(i, i + q.length)}</mark>${s.slice(i + q.length)}`;
  }
  render() {
    const c = this.c; const all = this.items();
    if (!all.length) return this.hints([t('أضف سؤالاً وجوابه من الإعدادات.', 'Add a question and its answer in the settings.')]) || nothing;
    const cats = [...new Set(all.map((x) => x.cat).filter(Boolean))];
    const q = norm(this.q.trim()); const shown = all.filter((x) => (!this.cat || x.cat === this.cat) && (!q || norm(x.q + ' ' + x.a).includes(q)));
    const wa = String(c.whatsapp || '').replace(/\D/g, ''); const link = wa ? `https://wa.me/${wa}` : String(c.contact_link || '');
    return this.shell(html`<div class=${opt(c.columns, '1') === '2' ? 'c2' : ''}>
      ${bool(c.search, true) || (bool(c.tabs, true) && cats.length > 1) ? html`<div class="tools">
        ${bool(c.search, true) ? html`<label class="srch">${icon('search', 20)}<input type="search" .value=${this.q} placeholder=${L(c.search_placeholder, t('ابحث عن سؤالك…', 'Search questions…'))} @input=${(e: Event) => { this.q = (e.target as HTMLInputElement).value; this.openSet = new Set(this.q ? shown.map((x) => x.i) : []); }} /></label>` : ''}
        ${bool(c.tabs, true) && cats.length > 1 ? html`<div class="tabs"><button class="chip ${!this.cat ? 'on' : ''}" @click=${() => (this.cat = '')}>${t('الكل', 'All')}</button>${cats.map((k) => html`<button class="chip ${this.cat === k ? 'on' : ''}" @click=${() => (this.cat = k)}>${k}</button>`)}</div>` : ''}</div>` : ''}
      <div class="list">${shown.length ? shown.map((x) => { const on = this.openSet.has(x.i) || (!!q && shown.length <= 3); return html`<div class="it ${on ? 'on' : ''}">
        <button class="qq" aria-expanded=${on ? 'true' : 'false'} @click=${() => this.toggle(x.i)}><span class="ic">${icon('question', 22)}</span><span>${this.mark(x.q)}</span><span class="pm">${icon('plus', 14)}</span></button>
        <div class="aa"><div><p>${this.mark(x.a)}</p>${bool(c.helpful, true) ? html`<div class="hl">${this.voted[x.i] ? t('شكراً لتقييمك 💛', 'Thanks for your feedback 💛') : t('هل أفادتك الإجابة؟', 'Was this helpful?')}
          <button class=${this.voted[x.i] === 1 ? 'v' : ''} @click=${() => this.vote(x.i, 1)}>👍 ${t('نعم', 'Yes')}</button><button class=${this.voted[x.i] === -1 ? 'v' : ''} @click=${() => this.vote(x.i, -1)}>👎 ${t('لا', 'No')}</button></div>` : ''}</div></div></div>`; })
        : html`<div class="it empty">${t('ما لقينا سؤال مطابق، جرّب كلمة ثانية أو تواصل معنا.', 'No matching question. Try another word or contact us.')}</div>`}</div>
      ${bool(c.contact, true) ? html`<div class="ct"><div><span class="ic">${icon('chat', 22)}</span><span><b>${L(c.contact_title, t('ما لقيت جوابك؟', 'Still need help?'))}</b><small>${L(c.contact_text, t('فريقنا يسعده يساعدك', 'Our team is happy to help'))}</small></span></div>
        ${link ? html`<a class="btn" href=${link} target="_blank" rel="noopener">${L(c.contact_button, t('تواصل معنا', 'Contact us'))}</a>` : ''}</div>` : ''}
    </div>`);
  }
}
