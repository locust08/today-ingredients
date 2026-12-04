/**
 * Scroll-reveal animations for the Figma annotations.
 *
 * Markup:
 *   data-reveal="fade" | "up" | "left" | "right" | "stagger"
 *   data-reveal-delay="<ms>"        optional start delay
 *   data-reveal-step="<ms>"         stagger interval between children (default 150)
 *   data-reveal-scrub               "slide in ... as user scroll": the offset follows scroll position
 *
 * "left"  = slides in from the left, "right" = slides in from the right.
 * "stagger" reveals each direct child (or each [data-reveal-item]) one by one.
 * Styles live in global.css. Without JS (no html.js class) everything is visible.
 */
export function initReveal(root: ParentNode = document): void {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));

  const reveal = (el: HTMLElement) => {
    const delay = Number(el.dataset.revealDelay ?? 0);
    if (el.dataset.reveal === 'stagger') {
      const step = Number(el.dataset.revealStep ?? 150);
      const items = el.querySelectorAll<HTMLElement>(':scope > [data-reveal-item]').length
        ? Array.from(el.querySelectorAll<HTMLElement>(':scope > [data-reveal-item]'))
        : (Array.from(el.children) as HTMLElement[]);
      items.forEach((item, i) => {
        item.style.transitionDelay = `${delay + i * step}ms`;
        item.classList.add('is-revealed');
        // Drop the delay afterwards, or it would also postpone the item's hover effects.
        setTimeout(() => { item.style.transitionDelay = ''; }, delay + i * step + 800);
      });
    } else {
      el.style.transitionDelay = `${delay}ms`;
      setTimeout(() => { el.style.transitionDelay = ''; }, delay + 800);
    }
    el.classList.add('is-revealed');
  };

  if (reduced || !('IntersectionObserver' in window)) {
    els.forEach(reveal);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        // 15% of the element, or 15% of the screen for blocks much taller than the screen: a
        // single-column gallery is so tall that 15% of it never fits on a phone (BugHerd #75).
        const enough = e.intersectionRatio >= 0.15 || e.intersectionRect.height >= window.innerHeight * 0.15;
        if (e.isIntersecting && enough) {
          reveal(e.target as HTMLElement);
          io.unobserve(e.target);
        }
      }
    },
    { threshold: Array.from({ length: 16 }, (_, i) => i / 100), rootMargin: '0px 0px -5% 0px' },
  );
  els.filter((el) => !el.hasAttribute('data-reveal-scrub')).forEach((el) => io.observe(el));

  // Scroll-linked slide-ins.
  const scrubs = els.filter((el) => el.hasAttribute('data-reveal-scrub'));
  if (scrubs.length) {
    const update = () => {
      const vh = window.innerHeight;
      for (const el of scrubs) {
        const r = el.getBoundingClientRect();
        // progress 0 when the element's top enters the bottom of the viewport, 1 when it reaches 60% height
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.4 + r.height * 0.5)));
        const dir = el.dataset.reveal === 'left' ? -1 : 1;
        el.style.setProperty('--scrub-x', `${(1 - p) * dir * 100}%`);
        el.style.opacity = String(Math.min(1, p * 1.5));
      }
    };
    scrubs.forEach((el) => el.classList.add('is-scrub'));
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
  }
}
