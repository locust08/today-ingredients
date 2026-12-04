/**
 * Photos drift against the cursor, as in the About section of the Chemlab homepage
 * (BugHerd #5, #7). Each [data-depth] child of a [data-parallax] section eases towards
 * -(cursor position, -1..1) x depth pixels; a larger depth reads as nearer.
 * Mouse only; off under reduced motion.
 */
const EASE = 0.08;

export function initParallax(root: ParentNode = document): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((section) => {
    const layers = Array.from(section.querySelectorAll<HTMLElement>('[data-depth]'));
    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let frame = 0;

    const step = () => {
      now.x += (target.x - now.x) * EASE;
      now.y += (target.y - now.y) * EASE;
      // The `translate` property leaves the photos' own tilt and reveal transforms alone.
      for (const layer of layers) {
        const depth = Number(layer.dataset.depth);
        layer.style.translate = `${(-now.x * depth).toFixed(2)}px ${(-now.y * depth).toFixed(2)}px`;
      }
      const moving = Math.abs(target.x - now.x) > 0.001 || Math.abs(target.y - now.y) > 0.001;
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const aim = (x: number, y: number) => {
      target.x = x;
      target.y = y;
      frame ||= requestAnimationFrame(step);
    };
    section.addEventListener('pointermove', (e) => {
      const r = section.getBoundingClientRect();
      aim(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    });
    section.addEventListener('pointerleave', () => aim(0, 0));
  });
}
