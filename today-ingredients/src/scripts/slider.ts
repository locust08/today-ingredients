/**
 * Fade/slide testimonial slider with autoplay (Figma annotation on 4007:619).
 * root: [data-slider] with optional data-autoplay="<ms>", slides [data-slide],
 * buttons [data-slider-prev] / [data-slider-next]. Autoplay pauses while the
 * pointer or keyboard focus is inside, and is off for reduced motion.
 */
export function initSlider(root: HTMLElement): void {
  const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-slide]'));
  const prev = root.querySelector<HTMLButtonElement>('[data-slider-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-slider-next]');
  let index = Math.max(0, slides.findIndex((s) => !s.hidden));

  const go = (i: number) => {
    if (slides.length < 2) return;
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => {
      s.hidden = n !== index;
      s.classList.toggle('is-entering', n === index);
    });
  };
  prev?.addEventListener('click', () => go(index - 1));
  next?.addEventListener('click', () => go(index + 1));

  const delay = Number(root.dataset.autoplay ?? 0);
  if (!delay || slides.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let paused = false;
  root.addEventListener('mouseenter', () => (paused = true));
  root.addEventListener('mouseleave', () => (paused = false));
  root.addEventListener('focusin', () => (paused = true));
  root.addEventListener('focusout', () => (paused = false));
  setInterval(() => {
    if (!paused && !document.hidden) go(index + 1);
  }, delay);
}
