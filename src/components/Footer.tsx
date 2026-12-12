import { Link } from 'react-router-dom';
import { TrendingUp, ExternalLink, ChevronDown } from 'lucide-react';

const groups = [
  { title: 'Platform', links: [
    ['Search Games', '/games'], ['AI Parlays', '/parlays'], ['Player Props', '/player-props'],
    ['Odds Board', '/odds'], ['Free AI Predictions', '/games'], ['Pricing', '/pricing'],
  ] },
  { title: 'Learn & verify', links: [
    ['How It Works', '/how-it-works'], ['Track Record & Methodology', '/track-record'],
    ['AI Sports Picks', '/ai-sports-picks'], ['AI Bet Analyzer', '/ai-bet-analyzer'],
    ['Blog', '/blog'], ['FAQ', '/faq'], ['About', '/about'],
  ] },
  { title: 'Support & policies', links: [
    ['Support', '/support'], ['Contact', '/contact'], ['Privacy Policy', '/privacy'],
    ['Terms of Service', '/terms'], ['Editorial Policy', '/editorial-policy'],
    ['Disclaimer', '/disclaimer'], ['Responsible Gambling', '/responsible-gambling'],
  ] },
];

const guides = [
  ['AI Sports Betting', '/ai-sports-betting'], ['AI Parlay Builder', '/ai-parlay-builder'],
  ['AI NFL Picks', '/ai-nfl-picks'], ['Best AI Sports Betting Tools', '/best-ai-sports-betting-tools'],
  ['Best AI Betting App', '/best-ai-betting-app'], ['Bet AI', '/bet-ai'], ['Betting AI', '/betting-ai'],
  ['AI Betting', '/ai-betting'], ['AI Bets', '/ai-bets'], ['AI Picks', '/ai-picks'],
  ['Expected Value Calculator', '/tools/expected-value-calculator'],
  ['No-Vig Fair Odds Calculator', '/tools/no-vig-fair-odds-calculator'],
];
const languages = [
  ['UK', '/uk'], ['Canada', '/ca'], ['Australia', '/au'], ['Deutsch', '/de'], ['Français', '/fr'],
  ['Italiano', '/it'], ['Español', '/es'], ['Português', '/pt-br'], ['हिन्दी', '/hi'],
  ['Nederlands', '/nl'], ['Polski', '/pl'], ['Svenska', '/sv'], ['Türkçe', '/tr'], ['日本語', '/ja'],
];
const linkClass = 'inline-block py-1 text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4';

export const Footer = () => (
  <footer className="mt-auto border-t border-primary/20 bg-card/50">
    <div className="container py-10 md:py-12">
      <div className="grid grid-cols-2 items-start gap-x-6 gap-y-9 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-10">
        <div className="col-span-2 min-w-0 lg:col-span-1">
          <Link to="/" aria-label="ThinkBetAI home" className="mb-4 inline-flex items-center gap-2 focus-visible:outline focus-visible:outline-primary">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary"><TrendingUp className="h-4 w-4 text-primary-foreground" /></span>
            <span className="text-lg font-bold">ThinkBetAI</span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">Educational sports analytics platform. Understand odds, injuries, and matchup context.</p>
          <a href="mailto:support@thinkbetai.com" className={`${linkClass} mt-4 break-all`}>support@thinkbetai.com</a>
        </div>
        {groups.map(group => (
          <nav key={group.title} aria-label={`Footer ${group.title}`} className="min-w-0">
            <h2 className="mb-3 !text-sm !font-semibold !tracking-normal !leading-normal text-foreground">{group.title}</h2>
            <ul className="space-y-1">{group.links.map(([label, to]) => <li key={label}><Link to={to} className={linkClass}>{label}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <div className="mt-9 grid gap-4 border-t border-border/50 pt-6 md:grid-cols-2 md:gap-10">
        {[{ title: 'More sports guides', links: guides }, { title: 'Languages & regions', links: languages }].map(group => (
          <details key={group.title} className="group min-w-0">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-2 text-sm font-medium [&::-webkit-details-marker]:hidden focus-visible:outline focus-visible:outline-primary">{group.title}<ChevronDown className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-180" /></summary>
            <nav aria-label={`Footer ${group.title}`} className="mt-3 grid grid-cols-2 gap-x-5 gap-y-1">{group.links.map(([label, to]) => <Link key={to} to={to} className={linkClass}>{label}</Link>)}</nav>
          </details>
        ))}
      </div>
      <div className="mt-6 rounded-md border border-warning/20 bg-warning/5 p-4 text-xs leading-relaxed text-muted-foreground">
        <p>Sports outcomes are uncertain. Analysis is informational and does not guarantee results. If gambling is causing harm, seek help.</p>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
          <Link to="/responsible-gambling" className="text-warning underline underline-offset-4">Responsible gambling</Link>
          <a href="https://www.ncpgambling.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4">Gambling Help <ExternalLink className="h-3 w-3" /></a>
          <a href="https://www.gamblersanonymous.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4">GA Resources <ExternalLink className="h-3 w-3" /></a>
        </div>
      </div>
      <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} ThinkBetAI. All rights reserved.</p>
        <p>21+ only where applicable. Know when to stop.</p>
      </div>
    </div>
  </footer>
);
