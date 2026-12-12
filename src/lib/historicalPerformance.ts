interface HistoricalPerformance {
  winRate: string;
  totalBets: number;
  wins: number;
  losses: number;
  currentStreak: number;
}

/** Only successfully loaded, non-empty recorded results may be displayed. */
export const visibleHistoricalPerformance = (
  data: HistoricalPerformance | undefined,
  isLoading: boolean,
  isError: boolean,
): HistoricalPerformance | undefined =>
  !isLoading && !isError && data && data.totalBets > 0 ? data : undefined;