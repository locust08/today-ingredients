/**
 * Muted looping videos inside cards: loaded and played only while on screen.
 * Under prefers-reduced-motion nothing plays and the poster stays.
 */
export function initCardVideos(root: ParentNode = document): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const video = e.target as HTMLVideoElement;
      if (e.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }
  }, { threshold: 0.2 });
  root.querySelectorAll<HTMLVideoElement>('video[data-card-video]').forEach((v) => io.observe(v));
}
