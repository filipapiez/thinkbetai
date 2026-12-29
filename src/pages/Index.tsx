import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FeatureCard } from '@/components/FeatureCard';
import { Badge } from '@/components/ui/badge';
import { SEO } from '@/components/SEO';
import { useWinRate } from '@/hooks/useWinRate';
import QueryBoundary from '@/contexts/QueryBoundary';
import { englishMarketAlternates } from '@/countryPages';


import { 
  Search, 
  TrendingUp, 
  UserX, 
  Gauge, 
  Shield,
  ArrowRight,
  BarChart3,
  Trophy,
  Target,
  Zap,
  CheckCircle2,
  Layers,
  Dumbbell,
  Sparkles,
  Clock,
  Brain,
  Flame
} from 'lucide-react';

const HistoricalStats = () => {
  const { winRate, totalBets, wins, currentStreak, isLoading } = useWinRate({ useFallback: false });
  const hasRecord = winRate !== '—' && totalBets > 0;
  const value = (stat: string) => isLoading ? '…' : hasRecord ? stat : '—';
  return (
    <section className="py-12 border-t border-border/40 bg-gradient-to-b from-card/50 to-transparent" aria-label="Historical performance">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          {[
            { icon: Target, label: 'Historical win rate', stat: `${winRate}%`, color: 'text-primary' },
            { icon: Flame, label: 'Latest recorded win streak', stat: `${currentStreak} wins`, color: 'text-warning' },
            { icon: BarChart3, label: 'Settled picks', stat: totalBets.toLocaleString(), color: 'text-primary' },
            { icon: Trophy, label: 'Recorded wins', stat: wins.toLocaleString(), color: 'text-primary' },
          ].map(({ icon: Icon, label, stat, color }) => (
            <Link to="/track-record" key={label} className="min-w-0 rounded-2xl border border-primary/20 bg-card/60 p-4 sm:p-6 text-center hover:border-primary/50 transition-colors">
              <Icon className={`h-6 w-6 mx-auto mb-3 ${color}`} />
              <span className={`block text-2xl md:text-4xl font-extrabold break-words ${color}`}>{value(stat)}</span>
              <span className="block mt-2 text-xs sm:text-sm text-muted-foreground">{label}</span>
            </Link>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-muted-foreground">Historical archive—not live results or a guarantee of future performance. <Link to="/track-record" className="text-primary hover:underline">Review the record</Link></p>
      </div>
    </section>
  );
};

const workflowSteps = [
  { label: 'Data Processing', title: 'Review the available data', icon: Search, text: 'Start with matchup information, recent form and available lineup updates. Missing or late information is a reason to be cautious.', to: '/games', cta: 'Find a matchup' },
  { label: 'AI Insights', title: 'Understand the assessment', icon: Brain, text: 'Compare the model estimate with the probability implied by the listed market price. Read the reasoning and assumptions behind the signal.', to: '/how-it-works', cta: 'Explore the methodology' },
  { label: 'Smart Decisions', title: 'Keep uncertainty in view', icon: Shield, text: 'Review risk notes, check whether the available price has changed and decide whether the assessment supports your own view. No pick guarantees a win.', to: '/responsible-gambling', cta: 'Review responsible limits' },
];

const Index = () => {
  const [activeStep, setActiveStep] = useState(0);
  const step = workflowSteps[activeStep];
  const features = [
    {
      icon: Target,
      title: 'AI-Powered Picks',
      description: 'Get moneyline, spread, and player prop picks backed by real-time data analysis and confidence scores.',
    },
    {
      icon: Layers,
      title: 'Parlay Builder',
      description: 'Combine multiple picks into parlays with calculated odds and win probability.',
    },
    {
      icon: UserX,
      title: 'Injury Reports',
      description: 'Real-time injury updates and how player absences impact game outcomes.',
    },
    {
      icon: Gauge,
      title: 'Risk Analysis',
      description: 'Visual risk meters based on line movement, matchup history, and recent form.',
    },
  ];

  const allSports = [
    { name: 'NFL', emoji: '🏈', to: '/ai-nfl-picks' },
    { name: 'NBA', emoji: '🏀', to: '/ai-nba-picks' },
    { name: 'MLB', emoji: '⚾', to: '/games' },
    { name: 'NHL', emoji: '🏒', to: '/games' },
    { name: 'NCAAF', emoji: '🏈', to: '/games' },
    { name: 'NCAAB', emoji: '🏀', to: '/games' },
    { name: 'WNBA', emoji: '🏀', to: '/games' },
    { name: 'EPL', emoji: '⚽', to: '/games' },
    { name: 'La Liga', emoji: '⚽', to: '/games' },
    { name: 'Champions League', emoji: '⚽', to: '/games' },
    { name: 'Bundesliga', emoji: '⚽', to: '/games' },
    { name: 'MLS', emoji: '⚽', to: '/games' },
    { name: 'UFC', emoji: '🥊', to: '/ai-ufc-picks' },
    { name: 'Boxing', emoji: '🥊', to: '/games' },
    { name: 'Tennis', emoji: '🎾', to: '/games' },
    { name: 'Golf', emoji: '⛳', to: '/games' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <SEO canonical="/" alternates={englishMarketAlternates} />
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-16 md:py-28" style={{ contain: 'layout style paint' }}>
          {/* Background Effects */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/15 rounded-full opacity-60 hidden md:block md:blur-3xl" />
          </div>

          <div className="container relative">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 mb-8">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-xs md:text-sm font-semibold">AI-Powered Sports Analysis</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
                Smarter Picks.{' '}
                <span className="relative inline-block">
                  <span className="text-gradient">Bigger Wins.</span>
                  <Sparkles className="absolute -top-1 -right-4 md:-top-2 md:-right-6 h-4 w-4 md:h-6 md:w-6 text-primary animate-pulse" />
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
                AI-powered picks across NFL, NBA, UFC and more. Compare the market, understand the model and see the context behind your next pick. <Link to="/track-record" className="text-primary font-semibold hover:underline">Review our track record.</Link>
              </p>

              <div className="flex flex-wrap justify-center gap-3 mb-10">
                <Badge variant="secondary" className="px-4 py-2 bg-card/80 border-border/50"><Target className="h-4 w-4 mr-2 text-primary" />Matchup Analysis</Badge>
                <Badge variant="secondary" className="px-4 py-2 bg-card/80 border-border/50"><Shield className="h-4 w-4 mr-2 text-primary" />Risk & Context</Badge>
                <Badge variant="secondary" className="px-4 py-2 bg-card/80 border-border/50"><CheckCircle2 className="h-4 w-4 mr-2 text-primary" />Cancel Anytime</Badge>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="xl" asChild className="group relative overflow-hidden">
                  <Link to="/free-ai-predictions" className="flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 group-hover:animate-pulse" />
                    Get free picks
                    <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button variant="glass" size="xl" asChild className="group">
                  <Link to="/games" className="flex items-center">
                    <Brain className="h-5 w-5 mr-2" />
                    View Today's Games
                    <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>

            </div>
          </div>
        </section>

        {/* Immediate product proof */}
        <section className="pb-16 md:pb-20">
          <div className="container">
            <div className="mx-auto max-w-5xl rounded-2xl border border-primary/20 bg-card/60 p-6 shadow-xl shadow-primary/5 md:p-8">
              <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">Inside a matchup report</p>
                  <h2 className="text-2xl font-bold md:text-3xl">See the estimate, the market and the uncertainty</h2>
                </div>
                <Link to="/how-it-works" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
                  View the full workflow <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  { icon: Target, label: 'Model estimate', text: 'A probability range and recommended interpretation—not a guaranteed outcome.', to: '/ai-sports-betting-model' },
                  { icon: BarChart3, label: 'Market comparison', text: 'Context for how the estimate compares with the price currently available.', to: '/ai-sports-odds-comparison' },
                  { icon: Shield, label: 'Risk notes', text: 'Injuries, limited samples, late lineup news and other reasons to lower confidence.', to: '/how-it-works' },
                ].map(({ icon: Icon, label, text, to }) => (
                  <Link key={label} to={to} className="rounded-xl border border-border/60 bg-background/50 p-5 block hover:border-primary/50 transition-colors">
                    <Icon className="mb-3 h-6 w-6 text-primary" />
                    <h3 className="mb-2 font-semibold">{label}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <QueryBoundary><HistoricalStats /></QueryBoundary>

        {/* Analysis status banner */}
        <section className="py-4 bg-gradient-to-r from-primary/10 via-primary/20 to-primary/10 border-y border-primary/20">
          <div className="container">
            <div className="flex items-center justify-center gap-3 text-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
              </span>
              <span className="text-sm font-semibold text-red-400 uppercase">Updated</span>
              <span className="text-muted-foreground">
                <Link to="/pricing" className="font-medium text-foreground hover:text-primary">Plans from $4.99/month</Link>
                {' '}· Compare exact features before subscribing
              </span>
            </div>
          </div>
        </section>

        {/* How It Works - Interactive Demo */}
        <section className="py-16 md:py-24 border-t border-border/40 relative overflow-hidden">
          <div className="container relative">
            <div className="text-center mb-12">
              <Badge variant="outline" className="px-4 py-1.5 mb-4 border-primary/30 text-primary">
                <Zap className="h-3.5 w-3.5 mr-2" />
                How It Works
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-3">
                See the AI in <span className="text-gradient">Action</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                See how available data becomes a probability estimate, explanation and risk assessment.
              </p>
            </div>
            
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6" aria-label="Analysis workflow">
                {workflowSteps.map(({ label, icon: Icon }, index) => <button key={label} type="button" aria-pressed={activeStep === index} onClick={() => setActiveStep(index)} className={`min-w-0 flex flex-col items-center gap-3 p-3 sm:p-6 rounded-2xl border transition-colors ${activeStep === index ? 'border-primary/40 bg-primary/10' : 'border-border/50 bg-card/50 hover:border-primary/30'}`}><Icon className="h-6 w-6 text-primary" /><span className="text-xs sm:text-sm font-semibold">{label}</span></button>)}
              </div>
              <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-card to-primary/5 p-6 sm:p-10 text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">Step {activeStep + 1}</p>
                <h3 className="text-xl sm:text-3xl font-bold mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">{step.text}</p>
                <Link to={step.to} className="inline-flex items-center gap-2 text-primary mt-6 hover:underline">{step.cta}<ArrowRight className="h-4 w-4" /></Link>
                <p className="text-xs text-muted-foreground mt-6">Workflow overview—not a live prediction.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sports Coverage Section */}
        <section className="py-16 border-t border-border/40">
          <div className="container">
            <div className="text-center mb-10">
              <Badge variant="outline" className="px-4 py-1.5 mb-4 border-primary/30 text-primary">
                <Dumbbell className="h-3.5 w-3.5 mr-2" />
                Complete Coverage
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-3">
                Every Sport. Every Game. <span className="text-gradient">Every Edge.</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From primetime NFL to late-night UFC, review one consistent analysis format across major sports.
              </p>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-8 gap-2 sm:gap-3 max-w-5xl mx-auto">
              {allSports.map((sport, index) => (
                <Link 
                  key={sport.name}
                  to={sport.to}
                  className="group flex flex-col items-center gap-1 sm:gap-2 p-2 sm:p-4 bg-card/50 border border-border/40 rounded-lg sm:rounded-xl text-center hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 cursor-pointer animate-slide-up block"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <span className="text-xl sm:text-2xl md:text-3xl group-hover:scale-110 transition-transform block">{sport.emoji}</span>
                  <span className="text-[10px] sm:text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors truncate w-full block mt-1">{sport.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 border-t border-border/40">
          <div className="container">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
                <BarChart3 className="h-3 w-3" />
                Full Toolkit
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Everything You Need to Bet Smarter
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                From single-game picks to multi-leg parlays — get AI-powered insights for every bet type.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <FeatureCard
                  key={feature.title}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  delay={index * 100}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Analysis framework */}
        <section className="py-16 md:py-24 bg-card/30 border-t border-border/40">
          <div className="container">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
                <Target className="h-3 w-3" />
                Transparent Analysis
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                What Every AI Pick Should Explain
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                A useful prediction shows its assumptions and uncertainty—not just a team name and a confidence badge.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
              {[
                { title: 'Probability', detail: 'Model estimate', to: '/probability-based-sports-betting' },
                { title: 'Market', detail: 'Implied odds', to: '/ai-sports-odds-comparison' },
                { title: 'Context', detail: 'Matchup factors', to: '/sports-betting-market-analysis' },
                { title: 'Risk', detail: 'Uncertainty notes', to: '/how-it-works' },
              ].map((item, index) => (
                <Link 
                  key={item.title}
                  to={item.to}
                  className="bg-background/50 border border-border/40 rounded-lg sm:rounded-xl p-2 sm:p-4 text-center hover:border-primary/40 transition-colors animate-slide-up block"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="text-base sm:text-lg font-bold text-primary mb-1">{item.title}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">{item.detail}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 md:py-24 border-t border-border/40">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Start Reviewing Picks in 3 Simple Steps
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                No complicated setup—just a clearer way to review model-driven sports analysis.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                {
                  step: '01',
                  icon: Search,
                  title: 'Find a Game',
                  description: 'Browse upcoming matchups or search for your favorite teams.',
                  to: '/games'
                },
                {
                  step: '02',
                  icon: BarChart3,
                  title: 'See the Signal',
                  description: 'Our AI shows you GOOD, BORDERLINE, or PASS signals with full reasoning.',
                  to: '/ai-sports-picks'
                },
                {
                  step: '03',
                  icon: Shield,
                  title: 'Review the Risk',
                  description: 'Compare probability, market price and uncertainty before making your own decision.',
                  to: '/how-it-works'
                },
              ].map((item, index) => (
                <Link key={item.step} to={item.to} className="relative text-center animate-slide-up group block" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="h-8 w-8" />
                  </div>
                  <div className="text-xs font-bold text-primary/60 mb-2">STEP {item.step}</div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="hero" size="lg" asChild>
                <Link to="/games">
                  Review Today's Games
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Analysis standards */}
        <section className="py-16 md:py-24 bg-card/30 border-t border-border/40">
          <div className="container">
            <div className="text-center mb-10">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">What Good Analysis Should Show</h2>
              <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
                Evaluate the reasoning and uncertainty behind a prediction instead of relying on anonymous success stories.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {[
                { title: 'A probability estimate', text: 'See the model estimate alongside the sportsbook-implied probability.', to: '/probability-based-sports-betting' },
                { title: 'The important context', text: 'Review injuries, matchup factors, market movement and data limitations.', to: '/sports-betting-market-analysis' },
                { title: 'A clear risk note', text: 'Understand uncertainty and why no individual outcome is guaranteed.', to: '/responsible-gambling' },
              ].map((item) => (
                <Link key={item.title} to={item.to} className="bg-background/50 border border-border/40 rounded-xl p-5 block hover:border-primary/50 transition-colors">
                  <CheckCircle2 className="h-5 w-5 text-primary mb-3" />
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 md:py-28 border-t border-border/40 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
          <div className="container relative">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 text-amber-400 text-sm font-semibold mb-6">
                <Zap className="h-4 w-4" />
                Plans From $4.99/month
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
                Stop Guessing. <span className="text-gradient">Review the Data.</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Compare probabilities, matchup information and market context in one place. Results remain uncertain, so always set responsible limits.
              </p>
              
              {/* What You Get */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 max-w-2xl mx-auto">
                {[
                  { icon: Target, text: 'AI-Powered Picks' },
                  { icon: Layers, text: 'Smart Parlay Builder' },
                  { icon: TrendingUp, text: 'Published Methodology' },
                ].map((item) => (
                  <div key={item.text} className="flex items-center justify-center gap-2 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    <span className="font-medium">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="xl" asChild className="group text-lg">
                  <Link to="/pricing">
                    <Sparkles className="h-5 w-5 mr-2" />
                    Get Started Now
                    <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                Cancel anytime
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs sm:text-sm px-4">
                <Link to="/ai-parlay-builder" className="text-primary hover:text-primary/80 font-medium transition-colors">AI Parlay Builder →</Link>
                <Link to="/ai-bet-analyzer" className="text-primary hover:text-primary/80 font-medium transition-colors">AI Bet Analyzer →</Link>
                <Link to="/track-record" className="text-primary hover:text-primary/80 font-medium transition-colors">Track Record →</Link>
                <Link to="/free-ai-predictions" className="text-primary hover:text-primary/80 font-medium transition-colors">Free AI Predictions →</Link>
                <Link to="/best-ai-sports-betting-tools" className="text-primary hover:text-primary/80 font-medium transition-colors">Best AI Tools →</Link>
                <Link to="/ai-sports-picks" className="text-primary hover:text-primary/80 font-medium transition-colors">AI Sports Picks →</Link>
                
                <Link to="/ai-sports-betting-app" className="text-muted-foreground hover:text-primary transition-colors">AI Betting App</Link>
                <Link to="/ai-sports-betting-software" className="text-muted-foreground hover:text-primary transition-colors">Betting Software</Link>
                <Link to="/ai-sports-odds-analyzer" className="text-muted-foreground hover:text-primary transition-colors">Odds Analyzer</Link>
                <Link to="/sports-betting-ai-analyzer" className="text-muted-foreground hover:text-primary transition-colors">AI Analyzer</Link>
                <Link to="/algorithmic-sports-betting" className="text-muted-foreground hover:text-primary transition-colors">Algorithmic Betting</Link>
                <Link to="/predictive-sports-analytics" className="text-muted-foreground hover:text-primary transition-colors">Predictive Analytics</Link>
                <Link to="/verified-sports-picks" className="text-muted-foreground hover:text-primary transition-colors">Verified Picks</Link>

                <Link to="/blog/is-ai-betting-legal" className="text-muted-foreground hover:text-primary transition-colors">Is AI betting legal?</Link>
                <Link to="/blog/how-ai-is-used-in-sports-betting" className="text-muted-foreground hover:text-primary transition-colors">How AI is used in betting</Link>
                <Link to="/blog/can-ai-predict-sports-outcomes" className="text-muted-foreground hover:text-primary transition-colors">Can AI predict sports?</Link>
                <Link to="/blog/ai-betting-myths-vs-reality" className="text-muted-foreground hover:text-primary transition-colors">AI myths vs reality</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="h-16 md:hidden" aria-hidden="true" />

      <Footer />

      {/* Stable mobile CTA */}
        <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-background border-t border-border/50 p-3 safe-area-bottom" style={{ containIntrinsicSize: '0 56px', contentVisibility: 'visible' }}>
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">Get AI Picks Today</p>
              <p className="text-xs text-muted-foreground truncate">Probability analysis • Introductory offer</p>
            </div>
            <Button variant="hero" size="sm" asChild className="shrink-0">
              <Link to="/login?tab=signup">
                <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                Sign Up Free
              </Link>
            </Button>
          </div>
        </div>
      
    </div>
  );
};

export default Index;
