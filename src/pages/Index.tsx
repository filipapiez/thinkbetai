import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BarChart3, Layers, Shield, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SEO } from '@/components/SEO';
import { englishMarketAlternates } from '@/countryPages';

const tools = [
  { number: '01', title: 'Games & analysis', description: 'Upcoming matchups. Market context. The reasoning behind a pick.', to: '/games', icon: Target, label: 'Explore games' },
  { number: '02', title: 'AI Parlays', description: 'Review combinations, calculated odds, and the risk in every leg.', to: '/parlays', icon: Layers, label: 'Explore parlays' },
  { number: '03', title: 'Player Props', description: 'Go beyond the team. Compare player markets and available analysis.', to: '/player-props', icon: BarChart3, label: 'Explore props' },
];

const sports = [
  { name: 'NFL', to: '/ai-nfl-picks' }, { name: 'NBA', to: '/ai-nba-picks' },
  { name: 'NHL', to: '/games' }, { name: 'MLB', to: '/games' },
  { name: 'College Football', to: '/games' }, { name: 'College Basketball', to: '/games' },
  { name: 'Soccer', to: '/games' }, { name: 'UFC', to: '/ai-ufc-picks' },
  { name: 'WNBA', to: '/games' }, { name: 'Boxing', to: '/games' },
  { name: 'Tennis', to: '/games' }, { name: 'Golf', to: '/games' },
];

const guides = [
  { title: 'How our analysis works', text: 'From available data to probability, market context, and risk.', to: '/how-it-works' },
  { title: 'The track record', text: 'Review the published results and methodology for yourself.', to: '/track-record' },
  { title: 'A more disciplined approach', text: 'Understand the limits of predictions and set responsible boundaries.', to: '/responsible-gambling' },
];

const Index = () => (
  <div className="min-h-screen flex flex-col bg-background">
    <SEO canonical="/" alternates={englishMarketAlternates} />
    <Header />
    <main className="flex-1">
      <section className="container pb-12 pt-12 md:pb-20 md:pt-20">
        <div className="mb-8 flex items-center gap-3 md:mb-12">
          <span className="h-px w-8 bg-primary" aria-hidden="true" />
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Sports intelligence. Clearer decisions.</p>
        </div>
        <div className="grid items-end gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <h1 className="max-w-3xl text-[clamp(3.5rem,7.2vw,7rem)] font-black leading-[0.96] tracking-[-0.065em]">
              Smarter picks.<br /><span className="text-primary">Less guesswork.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
              The matchup. The market. The reasons why. Get AI-powered sports analysis that helps you see the full picture before you make your next move.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-md shadow-none hover:scale-100 hover:shadow-none">
                <Link to="/pricing">See Plans From $4.99 <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-md">
                <Link to="/how-it-works">See How It Works</Link>
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Monthly plans. Instant access. Cancel anytime.</p>
          </div>
          <aside className="min-w-0 border border-border bg-card" aria-label="Explore ThinkBetAI tools">
            <div className="flex items-center justify-between border-b border-border px-5 py-4 md:px-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Your analysis desk</span>
              <span className="text-xs text-primary">ThinkBetAI</span>
            </div>
            {tools.map(({ number, title, description, to, icon: Icon }) => (
              <Link key={number} to={to} className="group flex items-start gap-4 border-b border-border px-5 py-6 transition-colors last:border-b-0 hover:bg-muted/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring md:px-6">
                <span className="pt-1 font-mono text-xs text-muted-foreground">{number}</span>
                <div className="min-w-0 flex-1">
                  <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight"><Icon className="h-4 w-4 text-primary" />{title}</h2>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
              </Link>
            ))}
            <div className="border-t border-border px-5 py-3 md:px-6">
              <Link to="/games" className="flex items-center justify-between text-xs font-medium text-primary">Start with the available games <ArrowRight className="h-3.5 w-3.5" /></Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-border" aria-label="Sports coverage">
        <div className="container flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:gap-10">
          <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Across the major leagues</p>
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            {sports.map(sport => <Link key={sport.name} to={sport.to} className="text-xs font-semibold text-muted-foreground transition-colors hover:text-primary">{sport.name}</Link>)}
          </div>
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-primary">01 / The toolkit</p>
            <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-[-0.035em] md:text-5xl">Less noise.<br />More useful analysis.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">One place to research a matchup, examine player markets, and review the trade-offs in a parlay.</p>
        </div>
        <div className="grid border-y border-border md:grid-cols-3">
          {tools.map(({ number, title, description, to, label, icon: Icon }) => (
            <Link key={number} to={to} className="group flex flex-col border-b border-border py-8 transition-colors last:border-b-0 md:border-b-0 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
              <div className="mb-8 flex items-center justify-between"><Icon className="h-6 w-6 text-primary" /><span className="font-mono text-xs text-muted-foreground">{number}</span></div>
              <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
              <p className="mb-8 mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">{label}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="container grid gap-10 py-16 md:py-20 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-primary">02 / Beyond the pick</p>
            <h2 className="max-w-lg text-3xl font-bold leading-tight tracking-[-0.035em] md:text-5xl">A team name isn’t<br />an explanation.</h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">Good analysis puts the reasoning in front of you. Look at the estimate, compare it with the market, and understand what could change the outcome.</p>
            <Link to="/how-it-works" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-primary">See our approach <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div>
            {[
              { title: 'The probability', text: 'A model estimate—not a promise. Understand the likelihood, not just the recommended side.', to: '/probability-based-sports-betting' },
              { title: 'The market', text: 'Compare the estimate with implied odds. The price matters just as much as the prediction.', to: '/ai-sports-odds-comparison' },
              { title: 'The uncertainty', text: 'Injuries, recent form, limited samples, and late news can all change the picture.', to: '/sports-betting-market-analysis' },
            ].map((item, index) => (
              <Link key={item.title} to={item.to} className="group flex gap-5 border-b border-border py-6 first:pt-0 last:border-b-0 last:pb-0">
                <span className="pt-1 font-mono text-xs text-muted-foreground">0{index + 1}</span>
                <div><h3 className="text-lg font-semibold group-hover:text-primary">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div><p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-primary">03 / Make your own call</p><h2 className="text-3xl font-bold tracking-[-0.035em] md:text-4xl">Don’t take our word for it.</h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">Explore the process, review the record, and understand the limits before you subscribe.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {guides.map(({ title, text, to }) => (
            <Link key={title} to={to} className="group border-t border-border pt-6">
              <div className="flex items-center justify-between gap-3"><h3 className="text-lg font-semibold tracking-tight group-hover:text-primary">{title}</h3><ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" /></div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="container flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-20">
          <div className="max-w-xl">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-primary">Your next move</p>
            <h2 className="text-3xl font-bold tracking-[-0.035em] md:text-5xl">Put the research<br />on your side.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Compare the plans. Choose the tools that fit how you bet.</p>
          </div>
          <div className="flex flex-col items-start gap-4">
            <p className="text-sm font-medium text-primary">70% off introductory pricing</p>
            <Button asChild size="lg" className="w-full rounded-md shadow-none hover:scale-100 hover:shadow-none sm:w-auto"><Link to="/pricing">See Plans From $4.99 <ArrowRight className="ml-3 h-4 w-4" /></Link></Button>
            <span className="text-xs text-muted-foreground">Per month. Cancel anytime.</span>
          </div>
        </div>
      </section>
      <div className="container flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
        <p className="flex max-w-xl items-start gap-2 text-xs leading-relaxed text-muted-foreground"><Shield className="h-4 w-4 shrink-0" />Analysis is informational, not financial advice. No outcome is guaranteed. Bet responsibly.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
          <Link to="/ai-parlay-builder" className="hover:text-primary">Parlay builder guide</Link>
          <Link to="/ai-bet-analyzer" className="hover:text-primary">Bet analysis guide</Link>
          <Link to="/free-ai-predictions" className="hover:text-primary">Free predictions guide</Link>
        </div>
      </div>
    </main>
    <div className="h-20 md:hidden" aria-hidden="true" />
    <Footer />
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background p-3 safe-area-bottom md:hidden">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">See the full picture.</p><p className="truncate text-xs text-muted-foreground">Sports analysis from $4.99/month</p></div>
        <Button asChild size="sm" className="shrink-0 rounded-md shadow-none"><Link to="/login?tab=signup">Sign Up <ArrowRight className="h-3.5 w-3.5" /></Link></Button>
      </div>
    </div>
  </div>
);

export default Index;
