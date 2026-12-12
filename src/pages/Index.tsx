import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, CheckCircle2, CirclePlay, FileText, Flame, Globe2, Layers, Shield, Target, Trophy } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SEO } from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { usePopularGames } from '@/hooks/usePopularGames';
import { useWinRate } from '@/hooks/useWinRate';
import QueryBoundary from '@/contexts/QueryBoundary';
import { englishMarketAlternates } from '@/countryPages';
import './homepage.css';

const toolkit = [
  { icon: Target, title: 'Player props', description: 'A closer look at the individual matchup.', heading: 'The line is only part of the story.', text: 'Put a player market alongside recent performance and matchup context before deciding what the number means.', to: '/player-props', cta: 'Explore player props', rows: [['The market', 'Points, rebounds, assists & more'], ['The context', 'Recent form and opponent history'], ['The assessment', 'Reasoning and data limitations']] },
  { icon: Layers, title: 'Parlay builder', description: 'Bring selections together. Review the whole picture.', heading: 'See how your selections fit together.', text: 'Review the combined odds, individual legs and uncertainty before deciding whether a combination makes sense.', to: '/parlays', cta: 'Explore AI Parlays', rows: [['The selections', 'Review each leg individually'], ['The combination', 'Compare combined odds'], ['The risk', 'More legs, more uncertainty']] },
  { icon: FileText, title: 'Injury reports', description: 'Keep availability alongside your analysis.', heading: 'The lineup can change the outlook.', text: 'Check available injury information in a matchup report. Missing or late updates are a reason to be cautious, not more confident.', to: '/games', cta: 'Find a matchup', rows: [['Availability', 'Check the information provided'], ['Matchup impact', 'Review who may be missing'], ['Late changes', 'Recheck before making a decision']] },
  { icon: Shield, title: 'Risk analysis', description: 'Understand what could change your view.', heading: 'A useful assessment includes its limits.', text: 'Look beyond a signal. Review the assumptions, available information and uncertainty behind the analysis.', to: '/how-it-works', cta: 'Explore the methodology', rows: [['The evidence', 'Understand the available data'], ['The assumptions', 'Know what the estimate relies on'], ['The uncertainty', 'Review what could change']] },
];

const sports = [
  { title: 'American sports', icon: Globe2, rows: [['NFL', 'Pro football', '/ai-nfl-picks'], ['NBA', 'Pro basketball', '/ai-nba-picks'], ['MLB', 'Baseball', '/games'], ['NHL', 'Ice hockey', '/games'], ['NCAAF', 'College football', '/games'], ['NCAAB', 'College basketball', '/games'], ['WNBA', 'Women’s basketball', '/games']] },
  { title: 'Soccer', icon: Trophy, rows: [['Premier League', 'England', '/games'], ['La Liga', 'Spain', '/games'], ['Champions League', 'Europe', '/games'], ['Bundesliga', 'Germany', '/games'], ['MLS', 'US & Canada', '/games']] },
  { title: 'Individual sports', icon: Target, rows: [['UFC', 'Mixed martial arts', '/ai-ufc-picks'], ['Boxing', 'Combat sports', '/games'], ['Tennis', 'On the court', '/games'], ['Golf', 'On the course', '/games']] },
];

const methodology = [
  { icon: FileText, title: 'Available information', meaning: 'The matchup, recent form and lineup context shown in the report.', check: 'Are there late updates or missing details?' },
  { icon: BarChart3, title: 'Model estimate', meaning: 'An estimate of probability based on the information considered.', check: 'What assumptions support the estimate?' },
  { icon: Target, title: 'Market comparison', meaning: 'The model’s view beside the probability implied by the listed odds.', check: 'Does the assessment still apply at the price available to you?' },
  { icon: Shield, title: 'Risk notes', meaning: 'The uncertainty and changes that could weaken the assessment.', check: 'What could make you reconsider this signal?' },
];

const faqs = [
  ['What does ThinkBetAI help me do?', 'ThinkBetAI brings matchup information, market context and AI analysis together so you can research a game and understand the reasoning behind an assessment. It does not guarantee results.'],
  ['Which sports can I research?', 'Browse football, basketball, baseball, hockey, soccer, combat sports and more. Match availability follows the sporting calendar and the data feeds; off-season sports may have no upcoming games.'],
  ['What do GOOD, BORDERLINE and PASS mean?', 'These labels summarize an assessment, not a promise. GOOD suggests a closer look, BORDERLINE calls for caution, and PASS means the available assessment does not support a strong signal. Always read the explanation and risk notes.'],
  ['Can I review player props and parlays?', 'Yes. Player Props and AI Parlays are separate tools in the app. The pricing page lists the access included in each subscription.'],
  ['What does a subscription cost?', 'Plans start at $4.99 per month. Compare all three plans on the pricing page for current prices, included features and offer details.'],
  ['Can I cancel my subscription?', 'Yes. You can deactivate your plan from your account to stop renewal and keep access until the end of your current billing period.'],
];

const HomepageStats = () => {
  const { winRate, totalBets, wins, currentStreak, isLoading } = useWinRate({ useFallback: false });
  const hasRecord = winRate !== '—' && totalBets > 0;
  const value = (stat: string) => isLoading ? '…' : hasRecord ? stat : '—';
  return (
    <section className="home-shell home-performance" aria-label="Historical performance">
      <div className="home-stat-grid">
        {[
          { icon: Target, label: 'Historical win rate', stat: `${winRate}%`, className: 'home-stat-teal' },
          { icon: Flame, label: 'Latest recorded win streak', stat: `${currentStreak} wins`, className: 'home-stat-streak' },
          { icon: BarChart3, label: 'Settled picks', stat: totalBets.toLocaleString(), className: 'home-stat-teal' },
          { icon: Trophy, label: 'Recorded wins', stat: wins.toLocaleString(), className: 'home-stat-teal' },
        ].map(({ icon: Icon, label, stat, className }) => (
          <Link to="/track-record" key={label} className={`home-stat ${className}`}>
            <span className="home-stat-label"><Icon className="h-4 w-4 shrink-0" />{label}</span>
            <span className="home-stat-value">{value(stat)}</span>
          </Link>
        ))}
      </div>
      <div className="home-stat-caption"><p>Historical archive—not live results or a guarantee of future performance.</p><Link to="/track-record">Review the record <ArrowRight className="h-3 w-3" /></Link></div>
    </section>
  );
};

const Index = () => {
  const { games, isLoading, error, source } = usePopularGames();
  const [league, setLeague] = useState('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTool, setActiveTool] = useState(0);
  const [reportTab, setReportTab] = useState('Overview');
  // Only display real feed entries; missing data never becomes an illustrative prediction.
  const available = games.filter(game => game.status !== 'completed' && (game.status === 'live' || new Date(game.startTime).getTime() >= Date.now()));
  const visibleGames = available.filter(game => league === 'All' || game.league.toUpperCase() === league).slice(0, 3);
  const selected = visibleGames.find(game => game.id === selectedId) || visibleGames[0];
  const tool = toolkit[activeTool];
  const verdictFor = (g: any) => {
    const h = g?.odds?.moneyline?.home, a = g?.odds?.moneyline?.away;
    const ip = (o: number) => (o > 0 ? 100 / (o + 100) : -o / (-o + 100));
    if (typeof h !== 'number' || typeof a !== 'number' || !h || !a) return { label: 'Pass', tone: 'pass', note: 'No complete moneyline yet, so there is nothing to price.' };
    const margin = (ip(h) + ip(a) - 1) * 100;
    if (margin <= 4.5) return { label: 'Good Bet', tone: 'good', note: `Low bookmaker margin (${margin.toFixed(1)}%), a fair price worth researching.` };
    if (margin <= 6.5) return { label: 'Borderline', tone: 'border', note: `Average margin (${margin.toFixed(1)}%). Check the report before acting.` };
    return { label: 'Pass', tone: 'pass', note: `High margin (${margin.toFixed(1)}%); the price favors the book.` };
  };
  const verdict = verdictFor(selected);
  const homeOdds = selected?.odds?.moneyline?.home;
  const awayOdds = selected?.odds?.moneyline?.away;
  const formatOdds = (value: number | undefined) => value && Number.isFinite(value) ? (value > 0 ? `+${value}` : `${value}`) : 'Not available';
  const matchup = selected ? `${selected.awayTeam} at ${selected.homeTeam}` : 'Your next matchup';

  return (
    <div className="homepage min-h-screen bg-background text-foreground">
      <SEO canonical="/" alternates={englishMarketAlternates} />
      <Header />
      <main>
        <section className="home-shell home-hero">
          <div className="home-intro">
            <p className="home-eyebrow"><span className="h-px w-5 bg-primary" />Sports, seen differently</p>
            <h1>Smarter Picks.<br /><span className="text-primary">Bigger Wins.</span></h1>
            <p className="home-description">Compare the market. Understand the model.<br className="hidden sm:block" /> See the context behind your next pick.</p>
            <div className="flex flex-wrap items-center gap-5 mt-8">
              <Button size="lg" asChild className="home-button"><Link to="/games">Explore the platform <ArrowRight /></Link></Button>
              <Link to="/how-it-works" className="inline-flex items-center gap-2 text-sm hover:text-primary"><CirclePlay className="h-4 w-4 text-muted-foreground" /> How it works</Link>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">Plans from <Link to="/pricing" className="text-foreground hover:text-primary">$4.99/month</Link><span className="mx-2">·</span>Cancel anytime</p>
            <div className="home-intro-note"><Target className="h-5 w-5 shrink-0 text-primary" /><div><p className="text-sm">More context. A more informed call.</p><p className="mt-1 text-xs text-muted-foreground">Probability, market price, and risk in one place.</p></div></div>
          </div>
          <div className="min-w-0">
            <div className="home-board">
              <div className="home-board-heading"><span className="inline-flex items-center gap-2"><BarChart3 className="h-4 w-4 text-primary" /> The matchup desk</span><span className="home-label">Match feed</span></div>
              <div className="flex flex-wrap gap-1 px-4 py-3" aria-label="Filter matchup desk">
                {['All', 'NBA', 'NFL', 'NHL', 'MLB'].map(item => <button type="button" key={item} aria-pressed={league === item} onClick={() => { setLeague(item); setSelectedId(null); }} className={`home-filter ${league === item ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>{item}</button>)}
              </div>
              <div className="home-match-head"><span>Matchup</span><span>Starts</span><span>League</span></div>
              {isLoading ? <div className="home-board-empty" role="status">Loading available matchups…</div> : visibleGames.length ? visibleGames.map(game => <button type="button" key={game.id} onClick={() => setSelectedId(game.id)} aria-pressed={selected?.id === game.id} className={`home-match-row ${selected?.id === game.id ? 'home-match-selected' : ''}`}><span className="min-w-0"><span className="block text-sm font-medium break-words">{game.awayTeam} <span className="text-muted-foreground">at</span> {game.homeTeam}</span><span className="mt-1 block text-xs text-muted-foreground">{game.sport}</span></span><span className="text-xs text-muted-foreground">{game.status === 'live' ? 'In progress' : new Date(game.startTime).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}<span className="block mt-1">{new Date(game.startTime).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}</span></span><span className="justify-self-end flex flex-col items-end gap-1"><span className={`home-verdict home-verdict-${verdictFor(game).tone}`}>{verdictFor(game).label}</span><span className="home-label">{game.league}</span></span></button>) : <div className="home-board-empty">{error ? 'Match data is unavailable right now.' : `No upcoming ${league === 'All' ? '' : `${league} `}games in the current feed.`}<Link to="/games" className="block mt-3 text-primary underline">Browse all games</Link></div>}
              <div className="home-board-detail">
                <div><p className="text-sm font-medium break-words">{matchup}</p><p className="home-eyebrow mt-5 mb-3">Home moneyline</p><p className="text-3xl tracking-tight text-primary">{formatOdds(homeOdds)}</p><p className="text-xs text-muted-foreground mt-2">Away: {formatOdds(awayOdds)}</p></div>
                <div><p className="home-eyebrow mb-2">Price check</p>{selected ? <><span className={`home-verdict home-verdict-lg home-verdict-${verdict.tone}`}>{verdict.label}</span><p className="text-xs leading-relaxed text-muted-foreground mt-3">{verdict.note}</p></> : <p className="text-xs text-muted-foreground">Pick a matchup to see its verdict.</p>}<p className="text-[11px] text-muted-foreground mt-2">Good Bet · Borderline · Pass, based on the live moneyline margin. Not a guaranteed outcome.</p><Link to={selected ? `/games/${selected.id}` : '/games'} state={selected ? { game: selected } : undefined} className="inline-flex gap-2 items-center mt-4 text-xs text-primary hover:underline">Open matchup <ArrowRight className="h-3 w-3" /></Link></div>
              </div>
              <div className="home-board-footer"><span>{source.includes('cache') ? 'Available feed · cached data' : 'Available match data'}</span><Link to="/games" className="hover:text-primary">View all games →</Link></div>
            </div>
            <p className="text-right text-[11px] text-muted-foreground mt-3">Real match data. Odds and availability can change.</p>
          </div>
        </section>

        <QueryBoundary><HomepageStats /></QueryBoundary>

        <div className="border-y border-border home-sports-band"><div className="home-shell home-sport-strip"><p className="text-[10px] uppercase tracking-widest text-muted-foreground">One platform.<br />Your sport.</p>{['NFL', 'NBA', 'MLB', 'NHL', 'Soccer', 'UFC'].map(name => <Link to="/games" key={name} className="text-sm sm:text-lg font-medium text-foreground/75 hover:text-primary">{name}</Link>)}<Link to="/games" className="text-xs text-muted-foreground hover:text-primary">& more</Link></div></div>

        <section className="home-paper home-section" id="platform">
          <div className="home-shell">
            <div className="home-section-heading"><div><p className="home-eyebrow">The thinking behind the signal</p><h2>Go beyond the pick.</h2></div><p>The number is a starting point. Understand what supports it—and what could change it.</p></div>
            <div className="home-two-column">
              <div>
                {[{ icon: BarChart3, title: 'Probability, in perspective.', text: 'Compare the model estimate with the probability implied by the sportsbook’s price.' }, { icon: Target, title: 'The reasoning, made visible.', text: 'Review recent form, matchup factors and the context behind each assessment.' }, { icon: Shield, title: 'Uncertainty, upfront.', text: 'See injuries, data limitations and late changes that could affect the outcome.' }].map(({ icon: Icon, title, text }) => <div className="home-research-row" key={title}><Icon className="h-5 w-5 shrink-0 text-primary" /><div><h3>{title}</h3><p>{text}</p></div></div>)}
                <Link to="/how-it-works" className="home-text-link mt-8"><FileText className="h-4 w-4" />Explore the methodology</Link>
              </div>
              <div className="home-report">
                <div className="p-5 sm:p-6"><p className="home-eyebrow">Inside a matchup report</p><h3 className="text-lg font-medium break-words">{matchup}</h3></div>
                <div className="flex gap-5 border-b border-border px-5 sm:px-6" aria-label="Report preview sections">{['Overview', 'Odds & value', 'Risk notes'].map(tab => <button type="button" key={tab} aria-pressed={reportTab === tab} onClick={() => setReportTab(tab)} className={`py-3 text-xs border-b-2 ${reportTab === tab ? 'border-primary text-primary' : 'border-transparent text-muted-foreground'}`}>{tab}</button>)}</div>
                <div className="p-5 sm:p-6 min-h-[235px]">
                  {reportTab === 'Overview' ? <><div className="grid grid-cols-3 gap-3 border-b border-border pb-6">{[['Estimate', 'Probability'], ['Market', 'Listed odds'], ['Context', 'Risk notes']].map(([label, value]) => <div key={label}><p className="text-xs text-muted-foreground mb-2">{label}</p><p className="text-sm sm:text-base font-medium">{value}</p></div>)}</div><h4 className="text-sm mt-5">What the model considers</h4><p className="text-xs text-muted-foreground leading-relaxed mt-2">Recent form, matchup factors and available lineup information help explain the assessment. Read the actual report for the data behind a specific game.</p></> : reportTab === 'Odds & value' ? <><h4 className="text-sm mb-4">Compare the price—not just the team.</h4><p className="text-sm text-muted-foreground leading-relaxed">The available odds matter. Review the model estimate alongside the market’s implied probability and check that the same market and line are being compared.</p><Link to="/odds" className="home-text-link mt-5">Explore the odds board <ArrowRight className="h-4 w-4" /></Link></> : <><h4 className="text-sm mb-4">Know what could change the assessment.</h4><p className="text-sm text-muted-foreground leading-relaxed">Late lineup news, incomplete information and small samples can weaken an estimate. No signal removes the possibility of a loss.</p><Link to="/responsible-gambling" className="home-text-link mt-5">Read about responsible limits <ArrowRight className="h-4 w-4" /></Link></>}
                  <div className="mt-5 border-l-2 border-warning bg-warning/10 p-3 text-xs leading-relaxed"><p className="font-medium">Risk to this view</p><p className="mt-1 text-muted-foreground">A late lineup change could materially alter an estimate.</p></div>
                </div>
                <div className="home-board-footer">Report format preview—not a prediction.</div>
              </div>
            </div>
            <div className="home-section-footer"><span>A consistent approach to moneylines, spreads, totals and player props.</span><Link to="/pricing">Find your plan →</Link></div>
          </div>
        </section>

        <section className="home-section">
          <div className="home-shell">
            <div className="home-section-heading"><div><p className="home-eyebrow">The full toolkit</p><h2>Built for the way<br />you research.</h2></div><p>A single matchup is just the beginning. Explore the player markets, combinations and details that shape the game.</p></div>
            <div className="home-two-column">
              <div className="flex flex-col" aria-label="Research tools">{toolkit.map(({ icon: Icon, title, description }, index) => <button type="button" key={title} onClick={() => setActiveTool(index)} aria-pressed={activeTool === index} className={`home-tool ${activeTool === index ? 'home-tool-active' : ''}`}><Icon className="h-5 w-5 shrink-0 text-primary" /><span><span className="block font-medium text-sm">{title}</span><span className="block text-sm text-muted-foreground mt-2 leading-relaxed">{description}</span></span></button>)}</div>
              <div><div className="home-board"><div className="home-board-heading"><span>{tool.title}</span><span className="home-label">Inside the tool</span></div><div className="px-5 sm:px-6"><div className="flex justify-between py-5 text-[10px] uppercase tracking-widest text-muted-foreground"><span>What to review</span><span>The context</span></div>{tool.rows.map(([label, value]) => <div key={label} className="flex justify-between gap-6 py-5 border-t border-border text-sm"><span>{label}</span><span className="text-muted-foreground text-right max-w-[60%]">{value}</span></div>)}</div><div className="home-board-footer">The information available varies by matchup and plan.</div></div><h3 className="text-lg mt-6">{tool.heading}</h3><p className="text-sm text-muted-foreground leading-relaxed mt-2 max-w-lg">{tool.text}</p><Link to={tool.to} className="home-text-link mt-4">{tool.cta}<ArrowRight className="h-4 w-4" /></Link></div>
            </div>
            <div className="home-section-footer"><span>One place for game analysis, props, parlays and risk.</span><Link to="/pricing">Compare access by plan →</Link></div>
          </div>
        </section>

        <section className="home-section bg-card" id="sports"><div className="home-shell">
          <div className="home-section-heading"><div><p className="home-eyebrow">Across the sporting calendar</p><h2>Your sport.<br />The same clear approach.</h2></div><p>From Sunday football to a midweek match, keep the research experience familiar across the leagues you follow.</p></div>
          <div className="grid md:grid-cols-3 gap-10 lg:gap-14">{sports.map(({ title, icon: Icon, rows }) => <div key={title}><h3 className="flex gap-3 items-center text-base font-medium pb-5 border-b border-border"><Icon className="h-5 w-5 text-primary" />{title}</h3>{rows.map(([name, description, to]) => <Link key={name} to={to} className="flex items-center justify-between gap-4 py-4 border-b border-border text-sm hover:text-primary"><span>{name}</span><span className="text-xs text-muted-foreground text-right">{description}</span></Link>)}</div>)}</div><p className="text-xs text-muted-foreground mt-8">Availability follows live feeds and the sporting calendar. Off-season leagues may have no upcoming matches.</p>
        </div></section>

        <section className="home-section bg-card border-t border-border" id="workflow"><div className="home-shell home-two-column">
          <div><p className="home-eyebrow">A more considered approach</p><h2>Start with a game.<br />Leave with context.</h2><p className="home-description max-w-sm">Build your view of a matchup one question at a time. The platform brings the research together; the decision stays with you.</p><Link to="/games" className="home-text-link mt-8"><FileText className="h-4 w-4" />Explore a matchup report</Link></div>
          <div>{[{ icon: Target, title: 'Choose your matchup.', text: 'Start with the game or player market you want to understand.' }, { icon: BarChart3, title: 'Compare the assessment.', text: 'Read the model estimate alongside the market’s listed price.' }, { icon: Shield, title: 'Look for what could change.', text: 'Review the reasoning, lineup context and sources of uncertainty.' }, { icon: CheckCircle2, title: 'Make your own call.', text: 'Use the full picture to decide whether a market is worth your attention.' }].map(({ icon: Icon, title, text }) => <div className="home-research-row" key={title}><Icon className="h-5 w-5 text-primary shrink-0" /><div><h3>{title}</h3><p>{text}</p></div></div>)}</div>
        </div></section>

        <section className="home-paper home-section"><div className="home-shell">
          <div className="home-section-heading"><div><p className="home-eyebrow">Clarity at every stage</p><h2>Know what you’re looking at.</h2></div><p>A useful assessment explains both the number and its limits. Here is what to look for when reading a report.</p></div>
          <div className="hidden md:grid home-method-row home-eyebrow"><span>In the report</span><span>What it means</span><span>What to check</span></div>
          {methodology.map(({ icon: Icon, title, meaning, check }) => <div key={title} className="home-method-row"><h3 className="flex items-center gap-3 text-sm font-medium"><Icon className="h-5 w-5 text-primary shrink-0" />{title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{meaning}</p><p className="text-sm leading-relaxed">{check}</p></div>)}
          <div className="home-section-footer"><span>Clear reasoning matters as much as the final label.</span><Link to="/track-record">Explore the track record →</Link></div>
        </div></section>

        <section className="home-section" id="plans"><div className="home-shell home-pricing">
          <div><p className="home-eyebrow">Make room for better research</p><h2>Your game.<br />A different perspective.</h2><p className="home-description max-w-md">Bring the odds, the analysis and the context into one place. Choose the plan that fits your research.</p><div className="flex flex-wrap gap-6 mt-7 text-xs text-muted-foreground"><span className="inline-flex gap-2 items-center"><CheckCircle2 className="h-3 w-3 text-primary" />3 plan options</span><span className="inline-flex gap-2 items-center"><CheckCircle2 className="h-3 w-3 text-primary" />Cancel anytime</span></div></div>
          <div className="home-price"><p className="text-sm text-muted-foreground">Plans start at</p><p className="mt-2"><span className="text-6xl sm:text-7xl tracking-tight">$4.99</span><span className="text-sm text-muted-foreground ml-3">/ month</span></p><p className="text-sm leading-relaxed text-muted-foreground mt-6 max-w-xs">Compare the exact features and access included in each plan.</p><Button asChild size="lg" className="home-button mt-6"><Link to="/pricing">Compare plans <ArrowRight /></Link></Button></div>
        </div></section>

        <section className="home-section bg-card border-t border-border"><div className="home-shell home-two-column"><div><p className="home-eyebrow">Before you get started</p><h2 className="!text-3xl">A little more clarity.</h2><p className="text-sm text-muted-foreground mt-4">Good questions deserve clear answers.</p></div><Accordion type="single" collapsible>{faqs.map(([question, answer], index) => <AccordionItem value={`faq-${index}`} key={question}><AccordionTrigger className="text-left text-sm font-normal py-5 hover:no-underline">{question}</AccordionTrigger><AccordionContent className="text-muted-foreground leading-relaxed">{answer}</AccordionContent></AccordionItem>)}</Accordion></div></section>

        <section className="bg-primary text-primary-foreground py-16 md:py-20"><div className="home-shell flex flex-col md:flex-row md:items-center justify-between gap-8"><div><p className="home-eyebrow !text-primary-foreground/70">Your next matchup starts here</p><h2 className="!text-3xl md:!text-4xl">Take a closer look.<br />Make a more informed call.</h2></div><div><Button asChild size="lg" variant="secondary" className="home-button bg-background text-foreground hover:bg-background/90"><Link to="/games">Explore the platform <ArrowRight /></Link></Button><p className="mt-3 text-xs text-primary-foreground/75">See the data. Understand the context.</p></div></div></section>
        <div className="home-shell py-6"><p className="text-xs leading-relaxed text-muted-foreground">Sports outcomes are uncertain. Analysis is informational, not financial advice. Bet only what you can afford to lose. <Link to="/responsible-gambling" className="text-primary underline">Set responsible limits.</Link></p><div className="flex flex-wrap gap-x-6 gap-y-3 mt-4 text-xs text-muted-foreground"><Link to="/ai-sports-betting" className="hover:text-primary">AI sports betting</Link><Link to="/ai-parlay-builder" className="hover:text-primary">AI parlay builder</Link><Link to="/ai-bet-analyzer" className="hover:text-primary">AI bet analyzer</Link><Link to="/free-ai-predictions" className="hover:text-primary">Free AI predictions</Link><Link to="/track-record" className="hover:text-primary">Track record</Link></div></div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
