/**
 * Arrow-driven horizontal carousel.
 * root contains [data-carousel-track] (a scrollable list) and
 * [data-carousel-prev] / [data-carousel-next] buttons. Scrolls by one card.
 * Both arrows stay enabled (as drawn in Figma): past either end it wraps.
 */
export function initCarousel(root: HTMLElement): void {
  const track = root.querySelector<HTMLElement>('[data-carousel-track]');
  const prev = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
  if (!track || !prev || !next) return;

  const step = () => {
    const first = track.firstElementChild as HTMLElement | null;
    if (!first) return track.clientWidth;
    const gap = parseFloat(getComputedStyle(track).columnGap || '0') || 0;
    return first.getBoundingClientRect().width + gap;
  };
  const max = () => track.scrollWidth - track.clientWidth;

  prev.addEventListener('click', () => {
    if (track.scrollLeft <= 1) track.scrollTo({ left: max(), behavior: 'smooth' });
    else track.scrollBy({ left: -step(), behavior: 'smooth' });
  });
  next.addEventListener('click', () => {
    if (track.scrollLeft >= max() - 1) track.scrollTo({ left: 0, behavior: 'smooth' });
    else track.scrollBy({ left: step(), behavior: 'smooth' });
  });
}
