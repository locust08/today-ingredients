/** Whether "Back" can safely use browser history: the visitor arrived from another page of this site. */
export function cameFromThisSite(referrer: string, current: string, historyLength: number): boolean {
  if (!referrer || historyLength < 2) return false;
  const from = new URL(referrer);
  const now = new URL(current);
  return from.origin === now.origin && from.pathname !== now.pathname;
}
