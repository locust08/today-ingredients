/**
 * Horizontal product carousel: arrow buttons plus mouse click-and-drag.
 * root contains [data-carousel-track] (a scrollable list), its cards
 * ([data-carousel-item], or every child) and [data-carousel-prev] /
 * [data-carousel-next] buttons. No autoplay.
 * Arrows move one card; both stay enabled (as drawn in Figma): past either end
 * they wrap. Dragging snaps to the nearest card on release (see drag-scroll.ts).
 */
import { initDragScroll } from './drag-scroll';

export function initCarousel(root: HTMLElement): void {
  const track = root.querySelector<HTMLElement>('[data-carousel-track]');
  const prev = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
  if (!track || !prev || !next) return;

  const items = () => {
    const marked = Array.from(track.querySelectorAll<HTMLElement>(':scope > [data-carousel-item]'));
    return marked.length ? marked : (Array.from(track.children) as HTMLElement[]);
  };
  const drag = initDragScroll(track, { items });

  const max = () => track.scrollWidth - track.clientWidth;
  prev.addEventListener('click', () => {
    const ps = drag.positions();
    const target = [...ps].reverse().find((p) => p < track.scrollLeft - 1);
    if (track.scrollLeft <= 1 || target === undefined) track.scrollTo({ left: max(), behavior: 'smooth' });
    else track.scrollTo({ left: target, behavior: 'smooth' });
  });
  next.addEventListener('click', () => {
    const ps = drag.positions();
    const target = ps.find((p) => p > track.scrollLeft + 1);
    if (track.scrollLeft >= max() - 1 || target === undefined) track.scrollTo({ left: 0, behavior: 'smooth' });
    else track.scrollTo({ left: target, behavior: 'smooth' });
  });
}
