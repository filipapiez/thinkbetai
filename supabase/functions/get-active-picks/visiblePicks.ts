export const FREE_PREVIEW_COUNT = 2;

/** Paid members get every upcoming pick; everyone else gets a short preview. */
export function visiblePicks<T>(picks: T[], hasPaidAccess: boolean): { picks: T[]; lockedCount: number } {
  const shown = hasPaidAccess ? picks : picks.slice(0, FREE_PREVIEW_COUNT);
  return { picks: shown, lockedCount: picks.length - shown.length };
}
