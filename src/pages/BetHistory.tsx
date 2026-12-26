import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { format, isWithinInterval, parseISO } from "date-fns";
import { Calendar as CalendarIcon, Filter, TrendingUp, Trophy, X, Loader2, BarChart3, Lock } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";

interface HistoricalBet {
  id: string;
  date: string;
  sport: string;
  home_team: string;
  away_team: string;
  pick: string;
  odds: number;
  result: "win" | "loss";
  confidence: number;
  edge: number;
}

interface ActiveBet {
  id: string;
  game_time: string;
  sport: string;
  home_team: string;
  away_team: string;
  pick: string;
  odds: number;
  confidence: number;
  edge: number;
}

const BetHistory = () => {
  const [sportFilter, setSportFilter] = useState<string>("all");
  const [resultFilter, setResultFilter] = useState<string>("all");
  const [dateFrom, setDateFrom] = useState<Date | undefined>(undefined);
  const [dateTo, setDateTo] = useState<Date | undefined>(undefined);

  const { data: historicalBets = [], isLoading } = useQuery({
    queryKey: ["historical-bets"],
    queryFn: async () => {
      // Fetch all records by paginating through the data
      const allBets: HistoricalBet[] = [];
      let from = 0;
      const batchSize = 1000;
      
      while (true) {
        const { data, error } = await supabase
          .from("historical_bets")
          .select("*")
          .in("result", ["win", "loss"])
          .order("date", { ascending: false })
          .range(from, from + batchSize - 1);

        if (error) throw error;
        if (!data || data.length === 0) break;
        
        allBets.push(...(data as HistoricalBet[]));
        
        if (data.length < batchSize) break;
        from += batchSize;
      }
      
      return allBets;
    },
    refetchInterval: 5 * 60 * 1000,
    staleTime: 60 * 1000,
  });

  // The server decides how many upcoming picks this visitor may see
  const { data: upcoming, isLoading: isPendingLoading, isError: isPendingError } = useQuery({
    queryKey: ["active-bets", "pending-qualified"],
    queryFn: async () => {
      const { data, error } = await supabase.functions.invoke("get-active-picks");
      if (error) throw error;
      return data as { picks: ActiveBet[]; lockedCount: number };
    },
    refetchInterval: 5 * 60 * 1000,
    staleTime: 60 * 1000,
  });
  const pendingBets = upcoming?.picks ?? [];
  const lockedCount = upcoming?.lockedCount ?? 0;

  const filteredBets = useMemo(() => {
    return historicalBets.filter((bet) => {
      if (sportFilter !== "all" && bet.sport !== sportFilter) return false;
      if (resultFilter !== "all" && bet.result !== resultFilter) return false;

      if (dateFrom || dateTo) {
        const betDate = parseISO(bet.date);
        if (dateFrom && dateTo) {
          if (!isWithinInterval(betDate, { start: dateFrom, end: dateTo })) return false;
        } else if (dateFrom && betDate < dateFrom) {
          return false;
        } else if (dateTo && betDate > dateTo) {
          return false;
        }
      }

      return true;
    });
  }, [historicalBets, sportFilter, resultFilter, dateFrom, dateTo]);

  const stats = useMemo(() => {
    const wins = filteredBets.filter((b) => b.result === "win").length;
    const losses = filteredBets.filter((b) => b.result === "loss").length;
    const total = filteredBets.length;
    const winRate = total > 0 ? ((wins / total) * 100).toFixed(1) : "0";
    return { wins, losses, total, winRate };
  }, [filteredBets]);

  // Get unique sports from the data
  const availableSports = useMemo(() => {
    const sports = new Set(historicalBets.map((b) => b.sport));
    return Array.from(sports).sort();
  }, [historicalBets]);

  // Calculate sport-by-sport breakdown
  const sportBreakdown = useMemo(() => {
    const breakdown: Record<string, { wins: number; losses: number; total: number; winRate: number }> = {};
    
    historicalBets.forEach((bet) => {
      if (!breakdown[bet.sport]) {
        breakdown[bet.sport] = { wins: 0, losses: 0, total: 0, winRate: 0 };
      }
      breakdown[bet.sport].total++;
      if (bet.result === "win") {
        breakdown[bet.sport].wins++;
      } else {
        breakdown[bet.sport].losses++;
      }
    });

    // Calculate win rates
    Object.keys(breakdown).forEach((sport) => {
      const { wins, total } = breakdown[sport];
      breakdown[sport].winRate = total > 0 ? (wins / total) * 100 : 0;
    });

    // Sort by win rate descending
    return Object.entries(breakdown)
      .sort(([, a], [, b]) => b.winRate - a.winRate)
      .map(([sport, data]) => ({ sport, ...data }));
  }, [historicalBets]);

  const clearFilters = () => {
    setSportFilter("all");
    setResultFilter("all");
    setDateFrom(undefined);
    setDateTo(undefined);
  };

  const hasActiveFilters = sportFilter !== "all" || resultFilter !== "all" || dateFrom || dateTo;

  const formatOdds = (odds: number) => {
    return odds > 0 ? `+${odds}` : odds.toString();
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-1 sm:mb-2">Historical Qualified Bets</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Auto-updated qualified picks with verified results. Only pre-game picks are settled into this record.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <Card className="bg-card border-border">
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center gap-1.5 sm:gap-2 text-muted-foreground mb-1">
                <Trophy className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="text-xs sm:text-sm">Win Rate</span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-primary">
                {isLoading ? <Loader2 className="h-5 w-5 sm:h-6 sm:w-6 animate-spin" /> : `${stats.winRate}%`}
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center gap-1.5 sm:gap-2 text-muted-foreground mb-1">
                <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="text-xs sm:text-sm">Total Bets</span>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-foreground">
                {isLoading ? <Loader2 className="h-5 w-5 sm:h-6 sm:w-6 animate-spin" /> : stats.total.toLocaleString()}
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-3 sm:p-4">
              <div className="text-xs sm:text-sm text-muted-foreground mb-1">Wins</div>
              <p className="text-xl sm:text-2xl font-bold text-success">
                {isLoading ? <Loader2 className="h-5 w-5 sm:h-6 sm:w-6 animate-spin" /> : stats.wins.toLocaleString()}
              </p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-3 sm:p-4">
              <div className="text-xs sm:text-sm text-muted-foreground mb-1">Losses</div>
              <p className="text-xl sm:text-2xl font-bold text-destructive">
                {isLoading ? <Loader2 className="h-5 w-5 sm:h-6 sm:w-6 animate-spin" /> : stats.losses.toLocaleString()}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Pending Qualified Games */}
        <Card className="mb-4 sm:mb-6 bg-card border-border">
          <CardHeader className="pb-2 sm:pb-3 px-4 sm:px-6">
            <CardTitle className="text-base sm:text-lg flex items-center gap-2">
              <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />
              Upcoming Qualified Games
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 sm:px-6">
            {isPendingLoading ? (
              <div className="flex items-center justify-center py-6">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
              </div>
            ) : isPendingError ? (
              <p className="text-sm text-muted-foreground py-3">
                Upcoming picks couldn't be loaded. Please try again shortly.
              </p>
            ) : pendingBets.length === 0 ? (
              <p className="text-sm text-muted-foreground py-3">
                No upcoming games currently clear the 83% qualified threshold.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border">
                      <TableHead className="text-muted-foreground">Game Time</TableHead>
                      <TableHead className="text-muted-foreground">Sport</TableHead>
                      <TableHead className="text-muted-foreground">Matchup</TableHead>
                      <TableHead className="text-muted-foreground">Pick</TableHead>
                      <TableHead className="text-muted-foreground">Odds</TableHead>
                      <TableHead className="text-muted-foreground">Conf</TableHead>
                      <TableHead className="text-muted-foreground">Edge</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pendingBets.map((bet) => (
                      <TableRow key={bet.id} className="border-border">
                        <TableCell className="text-foreground text-sm">
                          {format(parseISO(bet.game_time), "MMM d, h:mm a")}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="bg-secondary text-secondary-foreground text-xs">
                            {bet.sport}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-foreground text-sm">
                          {bet.away_team} @ {bet.home_team}
                        </TableCell>
                        <TableCell className="font-medium text-foreground text-sm">{bet.pick}</TableCell>
                        <TableCell className="text-foreground text-sm">{formatOdds(bet.odds)}</TableCell>
                        <TableCell>
                          <span className="text-primary font-medium text-sm">{bet.confidence}%</span>
                        </TableCell>
                        <TableCell>
                          <span className="text-success text-sm">+{bet.edge}%</span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
            {lockedCount > 0 && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border pt-4 mt-3">
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <Lock className="h-4 w-4 shrink-0" />
                  {lockedCount} more upcoming {lockedCount === 1 ? "pick is" : "picks are"} for subscribers.
                </p>
                <Button asChild size="sm">
                  <Link to="/pricing">View Plans</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sport-by-Sport Breakdown */}
        <Card className="mb-4 sm:mb-6 bg-card border-border">
          <CardHeader className="pb-2 sm:pb-3 px-4 sm:px-6">
            <CardTitle className="text-base sm:text-lg flex items-center gap-2">
              <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5" />
              Performance by League
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 sm:px-6">
            {isLoading ? (
              <div className="flex items-center justify-center py-6">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-4">
                {sportBreakdown.map(({ sport, wins, losses, total, winRate }) => (
                  <div
                    key={sport}
                    className="p-3 sm:p-4 rounded-lg bg-secondary/50 border border-border hover:bg-secondary/70 transition-colors cursor-pointer"
                    onClick={() => setSportFilter(sport)}
                  >
                    <div className="flex items-center justify-between mb-2 gap-1">
                      <Badge variant="secondary" className="bg-primary/20 text-primary font-semibold text-xs truncate max-w-[60%]">
                        {sport}
                      </Badge>
                      <span className={cn(
                        "text-sm sm:text-lg font-bold shrink-0",
                        winRate >= 65 ? "text-success" : winRate >= 55 ? "text-warning" : "text-destructive"
                      )}>
                        {winRate.toFixed(0)}%
                      </span>
                    </div>
                    <Progress 
                      value={winRate} 
                      className="h-1.5 sm:h-2 mb-2"
                    />
                    <div className="flex justify-between text-[10px] sm:text-xs text-muted-foreground">
                      <span>{wins}W-{losses}L</span>
                      <span>{total}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="mb-4 sm:mb-6 bg-card border-border">
          <CardHeader className="pb-2 sm:pb-3 px-4 sm:px-6">
            <CardTitle className="text-base sm:text-lg flex items-center gap-2">
              <Filter className="h-4 w-4 sm:h-5 sm:w-5" />
              Filters
              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={clearFilters} className="ml-auto text-xs sm:text-sm">
                  <X className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1" />
                  Clear
                </Button>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 sm:px-6">
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-4">
              <Select value={sportFilter} onValueChange={setSportFilter}>
                <SelectTrigger className="w-full sm:w-[140px] bg-background border-border text-sm">
                  <SelectValue placeholder="Sport" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sports</SelectItem>
                  {availableSports.map((sport) => (
                    <SelectItem key={sport} value={sport}>
                      {sport}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={resultFilter} onValueChange={setResultFilter}>
                <SelectTrigger className="w-full sm:w-[130px] bg-background border-border text-sm">
                  <SelectValue placeholder="Result" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Results</SelectItem>
                  <SelectItem value="win">Wins Only</SelectItem>
                  <SelectItem value="loss">Losses Only</SelectItem>
                </SelectContent>
              </Select>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full sm:w-[130px] justify-start text-left font-normal bg-background border-border text-sm",
                      !dateFrom && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-1.5 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4" />
                    {dateFrom ? format(dateFrom, "MMM d") : "From"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={dateFrom}
                    onSelect={setDateFrom}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full sm:w-[130px] justify-start text-left font-normal bg-background border-border text-sm",
                      !dateTo && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-1.5 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4" />
                    {dateTo ? format(dateTo, "MMM d") : "To"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={dateTo}
                    onSelect={setDateTo}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </CardContent>
        </Card>

        {/* Mobile Card View */}
        <div className="block sm:hidden space-y-3">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredBets.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No bets match your filters.
            </div>
          ) : (
            filteredBets.slice(0, 50).map((bet) => (
              <Card key={bet.id} className="bg-card border-border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-secondary text-secondary-foreground text-xs">
                        {bet.sport}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {format(parseISO(bet.date), "MMM d")}
                      </span>
                    </div>
                    <Badge
                      className={cn(
                        "text-xs",
                        bet.result === "win"
                          ? "bg-success/20 text-success hover:bg-success/30"
                          : "bg-destructive/20 text-destructive hover:bg-destructive/30"
                      )}
                    >
                      {bet.result === "win" ? "WIN" : "LOSS"}
                    </Badge>
                  </div>
                  <p className="text-sm font-medium text-foreground mb-1">
                    {bet.away_team} @ {bet.home_team}
                  </p>
                  <p className="text-xs text-muted-foreground mb-2">
                    Pick: <span className="text-foreground font-medium">{bet.pick}</span>
                  </p>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="text-muted-foreground">Odds: <span className="text-foreground">{formatOdds(bet.odds)}</span></span>
                    <span className="text-muted-foreground">Conf: <span className="text-primary font-medium">{bet.confidence}%</span></span>
                    <span className="text-muted-foreground">Edge: <span className="text-success">+{bet.edge}%</span></span>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
          {filteredBets.length > 50 && (
            <p className="text-center text-xs text-muted-foreground py-2">
              Showing 50 of {filteredBets.length} bets
            </p>
          )}
        </div>

        {/* Desktop Table View */}
        <Card className="bg-card border-border hidden sm:block">
          <CardContent className="p-0">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border">
                      <TableHead className="text-muted-foreground">Date</TableHead>
                      <TableHead className="text-muted-foreground">Sport</TableHead>
                      <TableHead className="text-muted-foreground">Matchup</TableHead>
                      <TableHead className="text-muted-foreground">Pick</TableHead>
                      <TableHead className="text-muted-foreground">Odds</TableHead>
                      <TableHead className="text-muted-foreground">Conf</TableHead>
                      <TableHead className="text-muted-foreground">Edge</TableHead>
                      <TableHead className="text-muted-foreground">Result</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBets.map((bet) => (
                      <TableRow key={bet.id} className="border-border">
                        <TableCell className="text-foreground text-sm">
                          {format(parseISO(bet.date), "MMM d, yyyy")}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="bg-secondary text-secondary-foreground text-xs">
                            {bet.sport}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-foreground text-sm">
                          {bet.away_team} @ {bet.home_team}
                        </TableCell>
                        <TableCell className="font-medium text-foreground text-sm">{bet.pick}</TableCell>
                        <TableCell className="text-foreground text-sm">{formatOdds(bet.odds)}</TableCell>
                        <TableCell>
                          <span className="text-primary font-medium text-sm">{bet.confidence}%</span>
                        </TableCell>
                        <TableCell>
                          <span className="text-success text-sm">+{bet.edge}%</span>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={cn(
                              bet.result === "win"
                                ? "bg-success/20 text-success hover:bg-success/30"
                                : "bg-destructive/20 text-destructive hover:bg-destructive/30"
                            )}
                          >
                            {bet.result === "win" ? "W" : "L"}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
            {!isLoading && filteredBets.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                No bets match your filters. Try adjusting your criteria.
              </div>
            )}
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default BetHistory;
