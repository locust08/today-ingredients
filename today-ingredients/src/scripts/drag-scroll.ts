/**
 * Mouse click-and-drag scrolling for a horizontal scroll container, with a
 * short momentum glide and a snap to the nearest item on release.
 *
 * - Only mouse pointers drag; touch and pen keep native scrolling.
 * - CSS scroll-snap and smooth scrolling are switched off while dragging and
 *   restored once the settle animation ends.
 * - A click that ends a drag is swallowed, so links inside items do not fire.
 *
 * Usage: initDragScroll(track, { items: () => [...cards] })
 */
export interface DragScrollOptions {
  /** The elements to snap to (default: the track's element children). */
  items?: () => HTMLElement[];
  /** Pixels the pointer must move before a press becomes a drag. */
  threshold?: number;
}

export interface DragScroll {
  /** Scroll positions (scrollLeft) of each snap item, clamped to the scroll range. */
  positions(): number[];
  /** Index of the item nearest the current scroll position. */
  current(): number;
  /** Smoothly scroll so item `i` sits at the start of the track. */
  goTo(i: number): void;
}

export function initDragScroll(track: HTMLElement, opts: DragScrollOptions = {}): DragScroll {
  const threshold = opts.threshold ?? 6;
  const items = opts.items ?? (() => Array.from(track.children) as HTMLElement[]);
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  const max = () => track.scrollWidth - track.clientWidth;
  const positions = () => {
    const tr = track.getBoundingClientRect();
    const pad = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
    return items().map((el) => {
      const x = el.getBoundingClientRect().left - tr.left + track.scrollLeft - pad;
      return Math.round(Math.min(max(), Math.max(0, x)));
    });
  };
  const nearest = (x: number) => {
    const ps = positions();
    let best = 0;
    ps.forEach((p, i) => { if (Math.abs(p - x) < Math.abs(ps[best] - x)) best = i; });
    return best;
  };

  let restoreTimer = 0;
  const release = () => {
    track.style.scrollSnapType = '';
    track.style.scrollBehavior = '';
  };
  const settleTo = (left: number) => {
    // Keep snapping off until the smooth scroll arrives, or the browser re-snaps mid-glide.
    track.style.scrollSnapType = 'none';
    track.scrollTo({ left, behavior: reduced() ? 'auto' : 'smooth' });
    window.clearTimeout(restoreTimer);
    const done = () => { window.clearTimeout(restoreTimer); track.removeEventListener('scrollend', done); release(); };
    track.addEventListener('scrollend', done, { once: true });
    restoreTimer = window.setTimeout(done, 900);
  };

  let down = false;
  let dragging = false;
  let startX = 0;
  let startLeft = 0;
  let lastX = 0;
  let lastT = 0;
  let velocity = 0; // px per ms, positive = pointer moving right
  let suppressClick = false;

  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true;
    dragging = false;
    startX = lastX = e.clientX;
    lastT = e.timeStamp;
    startLeft = track.scrollLeft;
    velocity = 0;
  });

  track.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!dragging) {
      if (Math.abs(dx) < threshold) return;
      dragging = true;
      track.setPointerCapture(e.pointerId);
      track.classList.add('is-dragging');
      track.style.scrollSnapType = 'none';
      track.style.scrollBehavior = 'auto';
      window.clearTimeout(restoreTimer);
    }
    const dt = Math.max(1, e.timeStamp - lastT);
    velocity = 0.8 * ((e.clientX - lastX) / dt) + 0.2 * velocity;
    lastX = e.clientX;
    lastT = e.timeStamp;
    track.scrollLeft = startLeft - dx;
    e.preventDefault();
  });

  const end = (e: PointerEvent) => {
    if (!down) return;
    down = false;
    if (!dragging) return;
    dragging = false;
    suppressClick = true;
    window.setTimeout(() => (suppressClick = false), 0);
    if (track.hasPointerCapture(e.pointerId)) track.releasePointerCapture(e.pointerId);
    track.classList.remove('is-dragging');
    // Momentum: project the release velocity ~250ms ahead (capped, and dropped if the
    // pointer rested before release), then snap to the nearest item.
    const v = e.timeStamp - lastT > 100 ? 0 : Math.max(-2.5, Math.min(2.5, velocity));
    const projected = track.scrollLeft - (reduced() ? 0 : v * 250);
    settleTo(positions()[nearest(projected)]);
  };
  track.addEventListener('pointerup', end);
  track.addEventListener('pointercancel', end);

  // Swallow the click that ends a drag (capture phase, before links see it).
  track.addEventListener('click', (e) => {
    if (suppressClick) {
      e.preventDefault();
      e.stopPropagation();
      suppressClick = false;
    }
  }, true);
  // Native image/link dragging would hijack the gesture.
  track.addEventListener('dragstart', (e) => e.preventDefault());

  return {
    positions,
    current: () => nearest(track.scrollLeft),
    goTo: (i) => {
      const ps = positions();
      settleTo(ps[Math.max(0, Math.min(ps.length - 1, i))]);
    },
  };
}
