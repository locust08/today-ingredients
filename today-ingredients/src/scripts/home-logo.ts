/** On the homepage, clicking a logo scrolls smoothly to the top instead of reloading (BugHerd #39, #40). */
export function initHomeLogo(): void {
  if (location.pathname !== '/') return;
  document.querySelectorAll<HTMLAnchorElement>('.site-header__logo, .site-footer__logo').forEach((logo) => {
    logo.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
  });
}
