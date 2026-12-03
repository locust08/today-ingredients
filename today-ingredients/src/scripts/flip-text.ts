/**
 * "Flip text" hover for menu items, buttons and footer links. Figma annotation on the home header
 * (I4035:1725;2095:895;101:59): "for Text in menu, buttons, footer links. Apply this effect when
 * hover: https://nyxui.com/components/flip-text". Rebuilt in plain JS/CSS: each letter rolls up
 * and a copy flips in from below, one after another. The copy is drawn with CSS, so the text
 * content is unchanged. Styles are in global.css.
 */
const SELECTOR = [
  '.site-nav > a.menu-item',
  '.menu-item__link',
  '.menu-item__toggle--text > span',
  '.dropdown a',
  '.btn > .btn__label',
  '.site-footer__links a',
  '.site-footer__terms a',
  '[data-flip]',
].join(',');

const escape = (c: string) => c.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Letter-by-letter markup for a plain string. Words stay unbroken; spaces stay real spaces. */
export function flipMarkup(text: string): string {
  let i = 0;
  return text
    .split(/(\s+)/)
    .map((part) => {
      if (!part) return '';
      if (/^\s+$/.test(part)) return ' ';
      const letters = Array.from(part)
        .map((c) => `<span class="flip__c"><span class="flip__i" style="--i:${i++}" data-c="${escape(c)}">${escape(c)}</span></span>`)
        .join('');
      return `<span class="flip__w">${letters}</span>`;
    })
    .join('');
}

function split(el: HTMLElement): void {
  // Only plain-text elements; never one that already has markup (icons, nested spans).
  if (el.dataset.flipped !== undefined || el.children.length) return;
  const text = (el.textContent ?? '').trim().replace(/\s+/g, ' ');
  if (!text) return;
  const host = el.closest<HTMLElement>('a, button') ?? el;
  // Screen readers get the whole phrase, not single letters.
  if (!host.hasAttribute('aria-label')) host.setAttribute('aria-label', text);
  const before = el.getBoundingClientRect().width;
  el.dataset.flipped = '';
  el.innerHTML = `<span aria-hidden="true">${flipMarkup(text)}</span>`;
  // Separate letters lose kerning: take the difference out again so nothing shifts.
  const letters = el.querySelectorAll<HTMLElement>('.flip__c');
  const extra = el.getBoundingClientRect().width - before;
  if (before && Math.abs(extra) > 0.5) letters.forEach((l) => (l.style.marginRight = `${-extra / letters.length}px`));
}

/** Letters are split on the first hover or keyboard focus, so the resting layout is untouched. */
export function initFlipText(root: Document = document): void {
  const prepare = (e: Event) => {
    const host = (e.target as Element).closest?.('a, button');
    if (!host) return;
    const targets = host.matches(SELECTOR) ? [host as HTMLElement] : [];
    targets.concat(Array.from(host.querySelectorAll<HTMLElement>(SELECTOR))).forEach(split);
    const parent = host.querySelector(':scope > span');
    if (parent?.matches(SELECTOR)) split(parent as HTMLElement);
  };
  root.addEventListener('pointerover', prepare);
  root.addEventListener('focusin', prepare);
}
