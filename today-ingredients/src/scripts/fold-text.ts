/**
 * Fold-in text animation, re-created in plain JS/CSS after the reference in the
 * Figma annotation (https://reactbits.dev/text-animations/fold-text). Each
 * character starts folded back (rotateX 90deg around its top edge) and unfolds
 * into place, staggered left to right. Words keep their line breaks.
 *
 * Markup: <h1 data-fold-text data-fold-delay="200">Text</h1>
 */
export function foldText(el: HTMLElement): void {
  if (el.dataset.foldReady) return;
  const text = el.textContent ?? '';
  const delay = Number(el.dataset.foldDelay ?? 0);
  const step = Number(el.dataset.foldStep ?? 30);
  el.setAttribute('aria-label', text.trim());
  el.textContent = '';
  let i = 0;
  const words = text.trim().split(/\s+/);
  words.forEach((word, wi) => {
    const w = document.createElement('span');
    w.className = 'fold__word';
    w.setAttribute('aria-hidden', 'true');
    for (const ch of word) {
      const c = document.createElement('span');
      c.className = 'fold__char';
      c.textContent = ch;
      c.style.animationDelay = `${delay + i * step}ms`;
      w.appendChild(c);
      i++;
    }
    el.appendChild(w);
    if (wi < words.length - 1) el.appendChild(document.createTextNode(' '));
  });
  el.dataset.foldReady = 'true';
  el.classList.add('fold');
}

export function initFoldText(root: ParentNode = document): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.querySelectorAll<HTMLElement>('[data-fold-text]').forEach(foldText);
}
