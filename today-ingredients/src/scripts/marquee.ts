/**
 * Continuous auto-scrolling marquee (testimonials). The motion itself is a CSS
 * animation on [data-marquee-track], which holds the item set twice; this
 * script only
 *  - sets --marquee-duration so the speed is constant (px per second) whatever
 *    the card count or viewport, and
 *  - wires the [data-marquee-toggle] pause/play button (WCAG 2.2.2).
 * Hover and keyboard focus pause it via CSS. Under prefers-reduced-motion the
 * CSS shows one static, scrollable row instead.
 */
export function initMarquee(root: HTMLElement, pxPerSecond = 40): void {
  const viewport = root.querySelector<HTMLElement>('[data-marquee]');
  const track = root.querySelector<HTMLElement>('[data-marquee-track]');
  const toggle = root.querySelector<HTMLButtonElement>('[data-marquee-toggle]');
  if (!viewport || !track) return;

  const setDuration = () => {
    const loop = track.scrollWidth / 2; // one set incl. its trailing gap
    if (loop > 0) track.style.setProperty('--marquee-duration', `${(loop / pxPerSecond).toFixed(1)}s`);
  };
  setDuration();
  addEventListener('resize', setDuration);
  document.fonts?.ready.then(setDuration);

  toggle?.addEventListener('click', () => {
    const paused = !viewport.classList.contains('is-paused');
    viewport.classList.toggle('is-paused', paused);
    // Stable label ("Pause testimonials") + aria-pressed is the toggle-button pattern.
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.innerHTML = `<i class="fa-solid fa-${paused ? 'play' : 'pause'}" aria-hidden="true"></i>`;
  });
}
