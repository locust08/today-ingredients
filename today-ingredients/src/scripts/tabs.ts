/**
 * Accessible tabs. root contains [role="tablist"] with [role="tab"] buttons
 * (aria-controls -> panel id) and [role="tabpanel"] panels. Arrow keys move
 * between enabled tabs; Home/End jump. Tabs with aria-disabled="true" are skipped.
 */
export function initTabs(root: HTMLElement): void {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const enabled = () => tabs.filter((t) => t.getAttribute('aria-disabled') !== 'true');

  const select = (tab: HTMLButtonElement, focus = false) => {
    if (tab.getAttribute('aria-disabled') === 'true') return;
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls') ?? '');
      if (panel) panel.hidden = !on;
    }
    if (focus) tab.focus();
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const list = enabled();
      const i = list.indexOf(tab);
      let next: HTMLButtonElement | undefined;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = list[(i + 1) % list.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = list[(i - 1 + list.length) % list.length];
      else if (e.key === 'Home') next = list[0];
      else if (e.key === 'End') next = list[list.length - 1];
      if (next) {
        e.preventDefault();
        select(next, true);
      }
    });
  });
}
