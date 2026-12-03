/**
 * Testimonials: one centred quote at a time with previous / next arrows (Figma 4007:612) and
 * autoplay (annotation 4007:619). Hover or keyboard focus pauses it; the pause button stops it
 * (WCAG 2.2.2). No autoplay under prefers-reduced-motion.
 */
export function initTestimonialSlider(root: HTMLElement, interval = 7000): void {
  const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-slide]'));
  const toggle = root.querySelector<HTMLButtonElement>('[data-slider-toggle]');
  const stage = root.querySelector<HTMLElement>('[data-slider]');
  if (!stage || slides.length < 2) return;
  let current = 0;
  let timer = 0;
  let stopped = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let held = false;

  const show = (n: number) => {
    current = (n + slides.length) % slides.length;
    slides.forEach((s, i) => {
      s.classList.toggle('is-current', i === current);
      s.toggleAttribute('inert', i !== current);
      s.setAttribute('aria-hidden', String(i !== current));
    });
  };
  const schedule = () => {
    clearTimeout(timer);
    if (stopped || held) return;
    timer = window.setTimeout(() => { show(current + 1); schedule(); }, interval);
  };
  const label = () => {
    if (!toggle) return;
    toggle.setAttribute('aria-pressed', String(stopped));
    toggle.setAttribute('aria-label', stopped ? 'Play testimonials' : 'Pause testimonials');
    toggle.innerHTML = `<i class="fa-solid fa-${stopped ? 'play' : 'pause'}" aria-hidden="true"></i>`;
  };

  root.querySelector('[data-slider-prev]')?.addEventListener('click', () => { show(current - 1); schedule(); });
  root.querySelector('[data-slider-next]')?.addEventListener('click', () => { show(current + 1); schedule(); });
  toggle?.addEventListener('click', () => { stopped = !stopped; label(); schedule(); });
  stage.addEventListener('mouseenter', () => { held = true; schedule(); });
  stage.addEventListener('mouseleave', () => { held = false; schedule(); });
  stage.addEventListener('focusin', () => { held = true; schedule(); });
  stage.addEventListener('focusout', () => { held = false; schedule(); });
  show(0);
  label();
  schedule();
}
