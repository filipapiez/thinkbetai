import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { RetiredLocalizedRedirect } from "@/components/RetiredLocalizedRedirect";
import { retiredSocialRedirectPaths } from "@/seo/retiredBlueprintRedirects";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { useGoogleAnalytics } from "@/hooks/useGoogleAnalytics";
import { SEO_ALIAS_REDIRECTS } from "@/seoAliases";
import { seoBlueprintRoutes } from "@/seo/blueprintRoutes.generated";
import { localizedMoneyPageList } from "@/localizedSeoPages";
import { NoIndexBoundary } from "@/components/NoIndexBoundary";

import MmaAiSportsPicksPage from "./pages/ai-sports-picks";
import MmaAiSportsAnalysisPage from "./pages/ai-sports-analysis";
import MmaAiSportsBettingModelPage from "./pages/ai-sports-betting-model";
import MmaDataDrivenSportsBettingPage from "./pages/data-driven-sports-betting";
import MmaProbabilityBasedSportsBettingPage from "./pages/probability-based-sports-betting";
import MmaVerifiedSportsPicksPage from "./pages/verified-sports-picks";
import MmaAiSportsOddsAnalyzerPage from "./pages/ai-sports-odds-analyzer";
import MmaSportsBettingAnalyticsSoftwarePage from "./pages/sports-betting-analytics-software";
import MmaAiSportsPredictionsPage from "./pages/ai-sports-predictions";
import MmaSportsBettingResearchToolPage from "./pages/sports-betting-research-tool";
import MmaAiNbaPicksPage from "./pages/ai-nba-picks";
import MmaAiUfcPicksPage from "./pages/ai-ufc-picks";
import MmaAiSportsHandicappingPage from "./pages/ai-sports-handicapping";
import MmaPredictiveSportsAnalyticsPage from "./pages/predictive-sports-analytics";
import MmaAlgorithmicSportsBettingPage from "./pages/algorithmic-sports-betting";
import MmaAiSportsBettingPlatformPage from "./pages/ai-sports-betting-platform";
import MmaAiSportsBettingAssistantPage from "./pages/ai-sports-betting-assistant";
import MmaMachineLearningSportsBettingPage from "./pages/machine-learning-sports-betting";
import MmaAiSportsBettingSystemPage from "./pages/ai-sports-betting-system";
import MmaAiSportsBettingStrategyPage from "./pages/ai-sports-betting-strategy";
import MmaSportsBettingMarketAnalysisPage from "./pages/sports-betting-market-analysis";
import MmaAiSportsBettingInsightsPage from "./pages/ai-sports-betting-insights";
import MmaSmartSportsBettingPicksPage from "./pages/smart-sports-betting-picks";
import MmaAiSportsBettingSoftwarePage from "./pages/ai-sports-betting-software";
import MmaQuantitativeSportsBettingPage from "./pages/quantitative-sports-betting";
import MmaGradingSportsBettingResultsPage from "./pages/grading-sports-betting-results";
import MmaSportsBettingDataAggregatorPage from "./pages/sports-betting-data-aggregator";
import MmaAiSportsOddsComparisonPage from "./pages/ai-sports-odds-comparison";
import MmaAiSportsBettingToolsPage from "./pages/ai-sports-betting-tools";
import MmaAiSportsBettingAppPage from "./pages/ai-sports-betting-app";
import MmaSportsBettingAiAnalyzerPage from "./pages/sports-betting-ai-analyzer";
import MmaSportsBettingDataConsolidationPage from "./pages/sports-betting-data-consolidation";
import MmaAiSportsBettingAnalyticsPage from "./pages/ai-sports-betting-analytics";
import MmaAiGeneratedSportsPicksPage from "./pages/ai-generated-sports-picks";
import MmaSportsBettingDecisionSupportPage from "./pages/sports-betting-decision-support";
import MmaHowToAnalyzeSportsBettingDataPage from "./pages/how-to-analyze-sports-betting-data";
import MmaSportsBettingDataOrganizationPage from "./pages/sports-betting-data-organization";
import MmaAiSportsHandicapperPage from "./pages/ai-sports-handicapper";
import MmaSportsBettingOddsEvaluationPage from "./pages/sports-betting-odds-evaluation";
import MmaAiSportsBettingTechnologyPage from "./pages/ai-sports-betting-technology";
import MmaAiSportsBettingAccuracyPage from "./pages/ai-sports-betting-accuracy";
import MmaSportsBettingModelValidationPage from "./pages/sports-betting-model-validation";
import MmaSportsBettingStatisticalAnalysisPage from "./pages/sports-betting-statistical-analysis";
import MmaHowToUseAiForSportsBettingPage from "./pages/how-to-use-ai-for-sports-betting";
import MmaAiOddsAnalysisSoftwarePage from "./pages/ai-odds-analysis-software";
import MmaModernWebApplicationArchitecturePage from "./pages/modern-web-application-architecture";
import MmaAiSportsMatchupAnalyzerPage from "./pages/ai-sports-matchup-analyzer";
import MmaAiNhlPicksPage from "./pages/ai-nhl-picks";
import MmaAiParlayPicksPage from "./pages/ai-parlay-picks";
import MmaAiSoccerPicksPage from "./pages/ai-soccer-picks";
import MmaAiSportsBettingOptimizerPage from "./pages/ai-sports-betting-optimizer";
import MmaSportsBettingProbabilityModelsPage from "./pages/sports-betting-probability-models";
import MmaAiDrivenSportsBettingPage from "./pages/ai-driven-sports-betting";
import MmaAiSportsBettingProjectionsPage from "./pages/ai-sports-betting-projections";
import MmaQualifiedSportsBettingPlaysPage from "./pages/qualified-sports-betting-plays";
import MmaSportsBettingDataIntegrationPage from "./pages/sports-betting-data-integration";
import MmaSportsBettingModelInputsPage from "./pages/sports-betting-model-inputs";
import MmaEvaluatingAiSportsPicksPage from "./pages/evaluating-ai-sports-picks";
import MmaSportsBettingDataFragmentationPage from "./pages/sports-betting-data-fragmentation";
import MmaUnderstandingSportsBettingProbabilityPage from "./pages/understanding-sports-betting-probability";
import MmaAiParlayAnalyzerPage from "./pages/ai-parlay-analyzer";
import MmaSportsBettingDataSciencePage from "./pages/sports-betting-data-science";
import MmaSportsBettingProbabilityVsCertaintyPage from "./pages/sports-betting-probability-vs-certainty";
import MmaAiSportsBettingAlgorithmPage from "./pages/ai-sports-betting-algorithm";
import MmaSportsBettingSampleSizePage from "./pages/sports-betting-sample-size";
import MmaSportsBettingMarketPricesPage from "./pages/sports-betting-market-prices";
import MmaAiPlayerPropPicksPage from "./pages/ai-player-prop-picks";
import MmaAiAssistedSportsBettingPage from "./pages/ai-assisted-sports-betting";
import MmaAiMoneylinePicksPage from "./pages/ai-moneyline-picks";
import MmaAiPointSpreadPicksPage from "./pages/ai-point-spread-picks";
import MmaSportsBettingDataReviewPage from "./pages/sports-betting-data-review";
import MmaAiOverUnderPicksPage from "./pages/ai-over-under-picks";
import MmaSportsBettingModelReliabilityPage from "./pages/sports-betting-model-reliability";
import MmaAiSportsBettingDataManagementPage from "./pages/ai-sports-betting-data-management";
import MmaAiSportsBettingRiskAnalysisPage from "./pages/ai-sports-betting-risk-analysis";
import MmaPositiveEvSportsBettingAiPage from "./pages/positive-ev-sports-betting-ai";
import MmaAiSportsBettingDataComparisonPage from "./pages/ai-sports-betting-data-comparison";
import MmaAiNbaPredictionsPage from "./pages/ai-nba-predictions";
import MmaSportsBettingOutcomeProbabilityPage from "./pages/sports-betting-outcome-probability";
import MmaAiSportsBettingWorkflowPage from "./pages/ai-sports-betting-workflow";
import MmaAiSportsBettingStatisticsPage from "./pages/ai-sports-betting-statistics";
import MmaAiSportsBettingForecastsPage from "./pages/ai-sports-betting-forecasts";
import MmaSportsBettingPredictiveModelingPage from "./pages/sports-betting-predictive-modeling";
import MmaAiSportsBettingProbabilityAnalysisPage from "./pages/ai-sports-betting-probability-analysis";
import MmaAiUfcBettingAnalyticsPage from "./pages/ai-ufc-betting-analytics";
import MmaSportsBettingDataUnificationPage from "./pages/sports-betting-data-unification";
import MmaAiSportsBettingConfidenceLevelsPage from "./pages/ai-sports-betting-confidence-levels";
import MmaAiSoccerBettingAnalyticsPage from "./pages/ai-soccer-betting-analytics";
import MmaAiNhlBettingAnalyticsPage from "./pages/ai-nhl-betting-analytics";
import MmaAiSportsBettingTrendAnalysisPage from "./pages/ai-sports-betting-trend-analysis";
import MmaSportsBettingHistoricalDataAnalysisPage from "./pages/sports-betting-historical-data-analysis";
import MmaSportsBettingClosingLineValuePage from "./pages/sports-betting-closing-line-value";
import MmaAiSportsBettingPerformanceMetricsPage from "./pages/ai-sports-betting-performance-metrics";
import MmaAiSportsBettingLineDiscrepanciesPage from "./pages/ai-sports-betting-line-discrepancies";
import MmaAiSportsBettingLineAnalyzerPage from "./pages/ai-sports-betting-line-analyzer";
import MmaAiSportsBettingDecisionFrameworkPage from "./pages/ai-sports-betting-decision-framework";
import MmaAiUfcPredictionsPage from "./pages/ai-ufc-predictions";
// Toast renderers are non-critical and load only after the first paint window.
const Toaster = lazy(() => import("@/components/ui/toaster").then(m => ({ default: m.Toaster })));
const Sonner = lazy(() => import("@/components/ui/sonner").then(m => ({ default: m.Toaster })));
const ProtectedRoute = lazy(() => import("@/components/ProtectedRoute").then(m => ({ default: m.ProtectedRoute })));
const AuthBoundary = lazy(() => import("@/contexts/AuthBoundary"));
const QueryBoundary = lazy(() => import("@/contexts/QueryBoundary"));

// Lazy load route surfaces so SEO pages do not carry the homepage bundle.
const Index = lazy(() => import("./pages/Index"));
const Games = lazy(() => import("./pages/Games"));
const GameDetail = lazy(() => import("./pages/GameDetail"));
const Picks = lazy(() => import("./pages/Picks"));
const Parlays = lazy(() => import("./pages/Parlays"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Account = lazy(() => import("./pages/Account"));
const Subscription = lazy(() => import("./pages/Subscription"));
const Admin = lazy(() => import("./pages/Admin"));
const Chat = lazy(() => import("./pages/Chat"));
const Settings = lazy(() => import("./pages/Settings"));
const About = lazy(() => import("./pages/About"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const WhatIsAISportsBetting = lazy(() => import("./pages/WhatIsAISportsBetting"));
const HowItWorks = lazy(() => import("./pages/HowItWorks"));
const FreeAIPredictions = lazy(() => import("./pages/FreeAIPredictions"));
const AINFLPicks = lazy(() => import("./pages/AINFLPicks"));
const AISportsBetting = lazy(() => import("./pages/AISportsBetting"));
const BestAISportsBettingTools = lazy(() => import("./pages/BestAISportsBettingTools"));
const AIBetAnalyzer = lazy(() => import("./pages/AIBetAnalyzer"));
const AIParlayBuilder = lazy(() => import("./pages/AIParlayBuilder"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Login = lazy(() => import("./pages/Login"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const PaymentSuccess = lazy(() => import("./pages/PaymentSuccess"));
const BetHistory = lazy(() => import("./pages/BetHistory"));
const NotFound = lazy(() => import("./pages/NotFound"));
const TrackRecord = lazy(() => import("./pages/TrackRecord"));
const ProofPage = lazy(() => import("./pages/ProofPage"));
const Edges = lazy(() => import("./pages/Edges"));
const OddsScreen = lazy(() => import("./pages/OddsScreen"));
const ResponsibleGambling = lazy(() => import("./pages/ResponsibleGambling"));
const EditorialPolicy = lazy(() => import("./pages/EditorialPolicy"));
const LegalPage = lazy(() => import("./pages/LegalPage"));
const Referral = lazy(() => import("./pages/Referral"));
const OverUnder = lazy(() => import("./pages/OverUnder"));
const PlayerProps = lazy(() => import("./pages/PlayerProps"));
const GameTotals = lazy(() => import("./pages/GameTotals"));
const SeoPageView = lazy(() => import("./pages/SeoPageView"));
const SeoLanding = lazy(() => import("./pages/SeoLanding"));
const SeoIndex = lazy(() => import("./pages/SeoIndex"));
const SeoBlueprintPage = lazy(() => import("./pages/SeoBlueprintPage"));
const CountryLanding = lazy(() => import("./pages/CountryLanding"));
const LanguageLanding = lazy(() => import("./pages/LanguageLanding"));
const LocalizedSeoLanding = lazy(() => import("./pages/LocalizedSeoLanding"));

// Localized pages
const LocalizedPricing = lazy(() => import("./pages/localized/LocalizedPricing"));
const LocalizedFAQ = lazy(() => import("./pages/localized/LocalizedFAQ"));
const LocalizedLanding = lazy(() => import("./pages/localized/LocalizedLanding"));

const AnalyticsWrapper = ({ children }: { children: React.ReactNode }) => {
  useGoogleAnalytics();
  return <>{children}</>;
};

const DeferredToasts = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(() => setReady(true), { timeout: 3000 });
      return () => cancelIdleCallback(id);
    }
    const id = window.setTimeout(() => setReady(true), 1500);
    return () => window.clearTimeout(id);
  }, []);

  if (!ready) return null;
  return (
    <Suspense fallback={null}>
      <Toaster />
      <Sonner />
    </Suspense>
  );
};

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const promotedSeoFeatureRoutes = new Set(["/ai-bet-analyzer", "/ai-parlay-builder"]);

const App = () => (
      <BrowserRouter>
        <ThemeProvider>
          <DeferredToasts />
          <AnalyticsWrapper>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<Index />} />
                <Route path="/pricing" element={<QueryBoundary><AuthBoundary><Pricing /></AuthBoundary></QueryBoundary>} />
                <Route path="/about" element={<About />} />
                <Route path="/track-record" element={<QueryBoundary><TrackRecord /></QueryBoundary>} />
                <Route path="/proof" element={<ProofPage />} />
                <Route path="/responsible-gambling" element={<ResponsibleGambling />} />
                <Route path="/editorial-policy" element={<EditorialPolicy />} />
                <Route path="/privacy" element={<LegalPage page="privacy" />} />
                <Route path="/terms" element={<LegalPage page="terms" />} />
                <Route path="/contact" element={<LegalPage page="contact" />} />
                <Route path="/support" element={<LegalPage page="contact" />} />
                <Route path="/disclaimer" element={<LegalPage page="disclaimer" />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/what-is-ai-sports-betting" element={<WhatIsAISportsBetting />} />
                <Route path="/how-it-works" element={<HowItWorks />} />
                <Route path="/docs" element={<HowItWorks />} />
                <Route path="/ai-bet-analyzer" element={<AIBetAnalyzer />} />
                <Route path="/ai-parlay-builder" element={<AIParlayBuilder />} />
                {seoBlueprintRoutes.filter((path) => !promotedSeoFeatureRoutes.has(path)).map((path) => (
                  <Route
                    key={path}
                    path={path}
                    element={<SeoBlueprintPage slug={path.replace(/^\/+/, "")} />}
                  />
                ))}
                <Route path="/free-ai-predictions" element={<FreeAIPredictions />} />
                <Route path="/ai-nfl-picks" element={<AINFLPicks />} />
                <Route path="/ai-sports-betting" element={<AISportsBetting />} />
                <Route path="/uk" element={<CountryLanding country="uk" />} />
                <Route path="/ca" element={<CountryLanding country="ca" />} />
                <Route path="/au" element={<CountryLanding country="au" />} />
                <Route path="/best-ai-sports-betting-tools" element={<BestAISportsBettingTools />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/login" element={<NoIndexBoundary><AuthBoundary><Login /></AuthBoundary></NoIndexBoundary>} />
                <Route path="/ref/:code" element={<NoIndexBoundary><Referral /></NoIndexBoundary>} />
                <Route path="/reset-password" element={<NoIndexBoundary><ResetPassword /></NoIndexBoundary>} />
                <Route path="/payment-success" element={<NoIndexBoundary><PaymentSuccess /></NoIndexBoundary>} />
                <Route path="/bet-history" element={<NoIndexBoundary><QueryBoundary><BetHistory /></QueryBoundary></NoIndexBoundary>} />
                <Route path="/game-totals" element={<NoIndexBoundary><QueryBoundary><GameTotals /></QueryBoundary></NoIndexBoundary>} />

                {/* Auto-generated SEO pages (live but noindex — see SeoPageView/SeoIndex).
                    Retired for SEO hygiene (Jul 2026): /predictions, /predictions/:slug,
                    /teams, /teams/:slug, /players/:slug, /props/:slug, /matchups/:slug.
                    These now consolidate into indexable public hubs below. */}
                <Route path="/best" element={<NoIndexBoundary><SeoIndex variant="best" /></NoIndexBoundary>} />
                <Route path="/best/:slug" element={<NoIndexBoundary><SeoPageView pageType="best" /></NoIndexBoundary>} />
                <Route path="/leagues/:slug" element={<NoIndexBoundary><SeoPageView pageType="league" /></NoIndexBoundary>} />

                {/* Permanent SEO landing pages (high-intent keyword clusters) */}
                <Route path="/nfl-ai-predictions" element={<SeoLanding slug="nfl-ai-predictions" />} />
                <Route path="/nba-ai-predictions" element={<SeoLanding slug="nba-ai-predictions" />} />
                <Route path="/mlb-ai-predictions" element={<SeoLanding slug="mlb-ai-predictions" />} />
                <Route path="/nhl-ai-predictions" element={<SeoLanding slug="nhl-ai-predictions" />} />
                <Route path="/ufc-ai-predictions" element={<SeoLanding slug="ufc-ai-predictions" />} />
                <Route path="/soccer-ai-predictions" element={<SeoLanding slug="soccer-ai-predictions" />} />
                <Route path="/ai-player-prop-predictions" element={<SeoLanding slug="ai-player-prop-predictions" />} />
                <Route path="/ai-underdog-picks" element={<SeoLanding slug="ai-underdog-picks" />} />
                <Route path="/ai-against-the-spread-picks" element={<SeoLanding slug="ai-against-the-spread-picks" />} />

                {/* Exact-match aliases consolidate into the established GSC winners. */}
                {Object.entries(SEO_ALIAS_REDIRECTS).map(([slug, destination]) => (
                  <Route
                    key={slug}
                    path={`/${slug}`}
                    element={<Navigate to={destination} replace />}
                  />
                ))}

                {/* Retired programmatic URLs consolidate into indexable public hubs.
                    Keep these away from noindex app routes so rendered crawls do not
                    classify old dynamic pages as noindex exclusions. */}
                <Route path="/predictions/*" element={<Navigate to="/ai-sports-picks" replace />} />
                <Route path="/teams/*" element={<Navigate to="/ai-sports-picks" replace />} />
                <Route path="/matchups/*" element={<Navigate to="/ai-sports-picks" replace />} />
                <Route path="/players/*" element={<Navigate to="/ai-player-props" replace />} />
                <Route path="/props/*" element={<Navigate to="/ai-player-props" replace />} />
                <Route path="/:language/ai-betting/:topic" element={<RetiredLocalizedRedirect />} />
                {retiredSocialRedirectPaths.map(({ path, target }) => (
                  <Route key={path} path={path} element={<Navigate to={target} replace />} />
                ))}
                
                {/* Indexable language landing pages */}
                <Route path="/de" element={<LanguageLanding language="de" />} />
                <Route path="/fr" element={<LanguageLanding language="fr" />} />
                <Route path="/it" element={<LanguageLanding language="it" />} />
                <Route path="/es" element={<LanguageLanding language="es" />} />
                <Route path="/pt-br" element={<LanguageLanding language="pt-br" />} />
                <Route path="/hi" element={<LanguageLanding language="hi" />} />
                <Route path="/nl" element={<LanguageLanding language="nl" />} />
                <Route path="/pl" element={<LanguageLanding language="pl" />} />
                <Route path="/sv" element={<LanguageLanding language="sv" />} />
                <Route path="/tr" element={<LanguageLanding language="tr" />} />
                <Route path="/ja" element={<LanguageLanding language="ja" />} />
                {localizedMoneyPageList.map((page) => (
                  <Route
                    key={page.path}
                    path={page.path}
                    element={<LocalizedSeoLanding language={page.languageSlug} topic={page.topicSlug} />}
                  />
                ))}

                {/* Polish locale */}
                <Route path="/pl/pricing" element={<QueryBoundary><AuthBoundary><LocalizedPricing locale="pl" /></AuthBoundary></QueryBoundary>} />
                <Route path="/pl/faq" element={<LocalizedFAQ locale="pl" />} />
                <Route path="/pl/best-ai-betting-app" element={<LocalizedLanding locale="pl" page="bestAIBettingApp" />} />
                <Route path="/pl/free-ai-predictions" element={<LocalizedLanding locale="pl" page="freeAIPredictions" />} />
                <Route path="/pl/ai-nfl-picks" element={<LocalizedLanding locale="pl" page="aiNFLPicks" />} />
                <Route path="/pl/ai-parlay-builder" element={<LocalizedLanding locale="pl" page="aiParlayBuilder" />} />

                {/* French locale */}
                <Route path="/fr/pricing" element={<QueryBoundary><AuthBoundary><LocalizedPricing locale="fr" /></AuthBoundary></QueryBoundary>} />
                <Route path="/fr/faq" element={<LocalizedFAQ locale="fr" />} />
                <Route path="/fr/best-ai-betting-app" element={<LocalizedLanding locale="fr" page="bestAIBettingApp" />} />
                <Route path="/fr/free-ai-predictions" element={<LocalizedLanding locale="fr" page="freeAIPredictions" />} />
                <Route path="/fr/ai-nfl-picks" element={<LocalizedLanding locale="fr" page="aiNFLPicks" />} />
                <Route path="/fr/ai-parlay-builder" element={<LocalizedLanding locale="fr" page="aiParlayBuilder" />} />

                {/* German locale */}
                <Route path="/de/pricing" element={<QueryBoundary><AuthBoundary><LocalizedPricing locale="de" /></AuthBoundary></QueryBoundary>} />
                <Route path="/de/faq" element={<LocalizedFAQ locale="de" />} />
                <Route path="/de/best-ai-betting-app" element={<LocalizedLanding locale="de" page="bestAIBettingApp" />} />
                <Route path="/de/free-ai-predictions" element={<LocalizedLanding locale="de" page="freeAIPredictions" />} />
                <Route path="/de/ai-nfl-picks" element={<LocalizedLanding locale="de" page="aiNFLPicks" />} />
                <Route path="/de/ai-parlay-builder" element={<LocalizedLanding locale="de" page="aiParlayBuilder" />} />

                {/* App tool routes */}
                <Route path="/games" element={<NoIndexBoundary><AuthBoundary><Games /></AuthBoundary></NoIndexBoundary>} />
                <Route path="/games/:gameId" element={<NoIndexBoundary><GameDetail /></NoIndexBoundary>} />
                <Route path="/picks" element={<NoIndexBoundary><QueryBoundary><AuthBoundary><Picks /></AuthBoundary></QueryBoundary></NoIndexBoundary>} />
                <Route path="/player-props" element={<NoIndexBoundary><AuthBoundary><PlayerProps /></AuthBoundary></NoIndexBoundary>} />
                <Route path="/edges" element={<NoIndexBoundary><AuthBoundary><Edges /></AuthBoundary></NoIndexBoundary>} />
                <Route path="/odds" element={<NoIndexBoundary><OddsScreen /></NoIndexBoundary>} />
                <Route path="/parlays" element={<NoIndexBoundary><AuthBoundary><Parlays /></AuthBoundary></NoIndexBoundary>} />
                <Route path="/chat" element={<NoIndexBoundary><AuthBoundary><ProtectedRoute requireSubscription><Chat /></ProtectedRoute></AuthBoundary></NoIndexBoundary>} />

                {/* Protected routes - require auth only */}
                <Route path="/account" element={<NoIndexBoundary><AuthBoundary><ProtectedRoute><Account /></ProtectedRoute></AuthBoundary></NoIndexBoundary>} />
                <Route path="/subscription" element={<NoIndexBoundary><AuthBoundary><ProtectedRoute><Subscription /></ProtectedRoute></AuthBoundary></NoIndexBoundary>} />
                <Route path="/admin" element={<NoIndexBoundary><AuthBoundary><ProtectedRoute><Admin /></ProtectedRoute></AuthBoundary></NoIndexBoundary>} />
                <Route path="/settings" element={<NoIndexBoundary><AuthBoundary><ProtectedRoute><Settings /></ProtectedRoute></AuthBoundary></NoIndexBoundary>} />

                <Route path="/ai-sports-picks" element={<MmaAiSportsPicksPage />} />
          <Route path="/ai-sports-analysis" element={<MmaAiSportsAnalysisPage />} />
          <Route path="/ai-sports-betting-model" element={<MmaAiSportsBettingModelPage />} />
          <Route path="/data-driven-sports-betting" element={<MmaDataDrivenSportsBettingPage />} />
          <Route path="/probability-based-sports-betting" element={<MmaProbabilityBasedSportsBettingPage />} />
          <Route path="/verified-sports-picks" element={<MmaVerifiedSportsPicksPage />} />
          <Route path="/ai-sports-odds-analyzer" element={<MmaAiSportsOddsAnalyzerPage />} />
          <Route path="/sports-betting-analytics-software" element={<MmaSportsBettingAnalyticsSoftwarePage />} />
          <Route path="/ai-sports-predictions" element={<MmaAiSportsPredictionsPage />} />
          <Route path="/sports-betting-research-tool" element={<MmaSportsBettingResearchToolPage />} />
          <Route path="/ai-nba-picks" element={<MmaAiNbaPicksPage />} />
          <Route path="/ai-ufc-picks" element={<MmaAiUfcPicksPage />} />
          <Route path="/ai-sports-handicapping" element={<MmaAiSportsHandicappingPage />} />
          <Route path="/predictive-sports-analytics" element={<MmaPredictiveSportsAnalyticsPage />} />
          <Route path="/algorithmic-sports-betting" element={<MmaAlgorithmicSportsBettingPage />} />
          <Route path="/ai-sports-betting-platform" element={<MmaAiSportsBettingPlatformPage />} />
          <Route path="/ai-sports-betting-assistant" element={<MmaAiSportsBettingAssistantPage />} />
          <Route path="/machine-learning-sports-betting" element={<MmaMachineLearningSportsBettingPage />} />
          <Route path="/ai-sports-betting-system" element={<MmaAiSportsBettingSystemPage />} />
          <Route path="/ai-sports-betting-strategy" element={<MmaAiSportsBettingStrategyPage />} />
          <Route path="/sports-betting-market-analysis" element={<MmaSportsBettingMarketAnalysisPage />} />
          <Route path="/ai-sports-betting-insights" element={<MmaAiSportsBettingInsightsPage />} />
          <Route path="/smart-sports-betting-picks" element={<MmaSmartSportsBettingPicksPage />} />
          <Route path="/ai-sports-betting-software" element={<MmaAiSportsBettingSoftwarePage />} />
          <Route path="/quantitative-sports-betting" element={<MmaQuantitativeSportsBettingPage />} />
          <Route path="/grading-sports-betting-results" element={<MmaGradingSportsBettingResultsPage />} />
          <Route path="/sports-betting-data-aggregator" element={<MmaSportsBettingDataAggregatorPage />} />
          <Route path="/ai-sports-odds-comparison" element={<MmaAiSportsOddsComparisonPage />} />
          <Route path="/ai-sports-betting-tools" element={<MmaAiSportsBettingToolsPage />} />
          <Route path="/ai-sports-betting-app" element={<MmaAiSportsBettingAppPage />} />
          <Route path="/sports-betting-ai-analyzer" element={<MmaSportsBettingAiAnalyzerPage />} />
          <Route path="/sports-betting-data-consolidation" element={<MmaSportsBettingDataConsolidationPage />} />
          <Route path="/ai-sports-betting-analytics" element={<MmaAiSportsBettingAnalyticsPage />} />
          <Route path="/ai-generated-sports-picks" element={<MmaAiGeneratedSportsPicksPage />} />
          <Route path="/sports-betting-decision-support" element={<MmaSportsBettingDecisionSupportPage />} />
          <Route path="/how-to-analyze-sports-betting-data" element={<MmaHowToAnalyzeSportsBettingDataPage />} />
          <Route path="/sports-betting-data-organization" element={<MmaSportsBettingDataOrganizationPage />} />
          <Route path="/ai-sports-handicapper" element={<MmaAiSportsHandicapperPage />} />
          <Route path="/sports-betting-odds-evaluation" element={<MmaSportsBettingOddsEvaluationPage />} />
          <Route path="/ai-sports-betting-technology" element={<MmaAiSportsBettingTechnologyPage />} />
          <Route path="/ai-sports-betting-accuracy" element={<MmaAiSportsBettingAccuracyPage />} />
          <Route path="/sports-betting-model-validation" element={<MmaSportsBettingModelValidationPage />} />
          <Route path="/sports-betting-statistical-analysis" element={<MmaSportsBettingStatisticalAnalysisPage />} />
          <Route path="/how-to-use-ai-for-sports-betting" element={<MmaHowToUseAiForSportsBettingPage />} />
          <Route path="/ai-odds-analysis-software" element={<MmaAiOddsAnalysisSoftwarePage />} />
          <Route path="/modern-web-application-architecture" element={<MmaModernWebApplicationArchitecturePage />} />
          <Route path="/ai-sports-matchup-analyzer" element={<MmaAiSportsMatchupAnalyzerPage />} />
          <Route path="/ai-nhl-picks" element={<MmaAiNhlPicksPage />} />
          <Route path="/ai-parlay-picks" element={<MmaAiParlayPicksPage />} />
          <Route path="/ai-soccer-picks" element={<MmaAiSoccerPicksPage />} />
          <Route path="/ai-sports-betting-optimizer" element={<MmaAiSportsBettingOptimizerPage />} />
          <Route path="/sports-betting-probability-models" element={<MmaSportsBettingProbabilityModelsPage />} />
          <Route path="/ai-driven-sports-betting" element={<MmaAiDrivenSportsBettingPage />} />
          <Route path="/ai-sports-betting-projections" element={<MmaAiSportsBettingProjectionsPage />} />
          <Route path="/qualified-sports-betting-plays" element={<MmaQualifiedSportsBettingPlaysPage />} />
          <Route path="/sports-betting-data-integration" element={<MmaSportsBettingDataIntegrationPage />} />
          <Route path="/sports-betting-model-inputs" element={<MmaSportsBettingModelInputsPage />} />
          <Route path="/evaluating-ai-sports-picks" element={<MmaEvaluatingAiSportsPicksPage />} />
          <Route path="/sports-betting-data-fragmentation" element={<MmaSportsBettingDataFragmentationPage />} />
          <Route path="/understanding-sports-betting-probability" element={<MmaUnderstandingSportsBettingProbabilityPage />} />
          <Route path="/ai-parlay-analyzer" element={<MmaAiParlayAnalyzerPage />} />
          <Route path="/sports-betting-data-science" element={<MmaSportsBettingDataSciencePage />} />
          <Route path="/sports-betting-probability-vs-certainty" element={<MmaSportsBettingProbabilityVsCertaintyPage />} />
          <Route path="/ai-sports-betting-algorithm" element={<MmaAiSportsBettingAlgorithmPage />} />
          <Route path="/sports-betting-sample-size" element={<MmaSportsBettingSampleSizePage />} />
          <Route path="/sports-betting-market-prices" element={<MmaSportsBettingMarketPricesPage />} />
          <Route path="/ai-player-prop-picks" element={<MmaAiPlayerPropPicksPage />} />
          <Route path="/ai-assisted-sports-betting" element={<MmaAiAssistedSportsBettingPage />} />
          <Route path="/ai-moneyline-picks" element={<MmaAiMoneylinePicksPage />} />
          <Route path="/ai-point-spread-picks" element={<MmaAiPointSpreadPicksPage />} />
          <Route path="/sports-betting-data-review" element={<MmaSportsBettingDataReviewPage />} />
          <Route path="/ai-over-under-picks" element={<MmaAiOverUnderPicksPage />} />
          <Route path="/sports-betting-model-reliability" element={<MmaSportsBettingModelReliabilityPage />} />
          <Route path="/ai-sports-betting-data-management" element={<MmaAiSportsBettingDataManagementPage />} />
          <Route path="/ai-sports-betting-risk-analysis" element={<MmaAiSportsBettingRiskAnalysisPage />} />
          <Route path="/positive-ev-sports-betting-ai" element={<MmaPositiveEvSportsBettingAiPage />} />
          <Route path="/ai-sports-betting-data-comparison" element={<MmaAiSportsBettingDataComparisonPage />} />
          <Route path="/ai-nba-predictions" element={<MmaAiNbaPredictionsPage />} />
          <Route path="/sports-betting-outcome-probability" element={<MmaSportsBettingOutcomeProbabilityPage />} />
          <Route path="/ai-sports-betting-workflow" element={<MmaAiSportsBettingWorkflowPage />} />
          <Route path="/ai-sports-betting-statistics" element={<MmaAiSportsBettingStatisticsPage />} />
          <Route path="/ai-sports-betting-forecasts" element={<MmaAiSportsBettingForecastsPage />} />
          <Route path="/sports-betting-predictive-modeling" element={<MmaSportsBettingPredictiveModelingPage />} />
          <Route path="/ai-sports-betting-probability-analysis" element={<MmaAiSportsBettingProbabilityAnalysisPage />} />
          <Route path="/ai-ufc-betting-analytics" element={<MmaAiUfcBettingAnalyticsPage />} />
          <Route path="/sports-betting-data-unification" element={<MmaSportsBettingDataUnificationPage />} />
          <Route path="/ai-sports-betting-confidence-levels" element={<MmaAiSportsBettingConfidenceLevelsPage />} />
          <Route path="/ai-soccer-betting-analytics" element={<MmaAiSoccerBettingAnalyticsPage />} />
          <Route path="/ai-nhl-betting-analytics" element={<MmaAiNhlBettingAnalyticsPage />} />
          <Route path="/ai-sports-betting-trend-analysis" element={<MmaAiSportsBettingTrendAnalysisPage />} />
          <Route path="/sports-betting-historical-data-analysis" element={<MmaSportsBettingHistoricalDataAnalysisPage />} />
          <Route path="/sports-betting-closing-line-value" element={<MmaSportsBettingClosingLineValuePage />} />
          <Route path="/ai-sports-betting-performance-metrics" element={<MmaAiSportsBettingPerformanceMetricsPage />} />
          <Route path="/ai-sports-betting-line-discrepancies" element={<MmaAiSportsBettingLineDiscrepanciesPage />} />
          <Route path="/ai-sports-betting-line-analyzer" element={<MmaAiSportsBettingLineAnalyzerPage />} />
          <Route path="/ai-sports-betting-decision-framework" element={<MmaAiSportsBettingDecisionFrameworkPage />} />
          <Route path="/ai-ufc-predictions" element={<MmaAiUfcPredictionsPage />} />
          <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </AnalyticsWrapper>
        </ThemeProvider>
      </BrowserRouter>
);

export default App;
