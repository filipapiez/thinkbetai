import { localizedMoneyPageList } from "../localizedSeoPages";
import {
  getEnglishLocalizedBlueprintTarget,
  LOCALIZED_BLUEPRINT_TOPIC_TARGETS,
  parseLocalizedBlueprintPath,
} from "./localizedBlueprintPolicy";

// Social-platform programmatic pages (/ai-sports-betting-{platform}-{angle}).
// Search Console, Sep 10 – Dec 9 2026: 29 of these URLs drew impressions and
// earned 11 clicks combined, while Google left most of the template unindexed.
// They read as scaled content, so every one consolidates into the page that
// owns the same intent.
const SOCIAL_BLUEPRINT_PATTERN = /^\/ai-sports-betting-(linkedin|reddit|facebook|instagram)-([a-z-]+)$/;

export const SOCIAL_ANGLE_TARGETS: Record<string, string> = {
  discussions: "/ai-sports-picks",
  communities: "/ai-sports-picks",
  "picks-conversation": "/ai-sports-picks",
  "model-tracking": "/track-record",
  "parlay-research": "/ai-parlay-generator",
  "odds-comparison": "/ai-odds-comparison",
  "betting-analytics": "/best-ai-sports-betting-tools",
  "public-ledger": "/track-record",
  "closing-line-value": "/ai-closing-line-value",
  "player-props": "/ai-player-prop-predictions",
  "nfl-picks": "/ai-nfl-picks",
  "nba-predictions": "/nba-ai-predictions",
  "responsible-betting": "/responsible-gambling",
};

export const isSocialBlueprintPath = (path: string) => SOCIAL_BLUEPRINT_PATTERN.test(path);

export const getSocialBlueprintTarget = (path: string) => {
  const match = path.match(SOCIAL_BLUEPRINT_PATTERN);
  return (match && SOCIAL_ANGLE_TARGETS[match[2]]) || "/ai-sports-betting";
};

// One target per retired localized blueprint, shared by the server redirect
// file and the in-app fallback so both send a URL to the same place.
export const getRetiredLocalizedTarget = (path: string) => {
  const parsed = parseLocalizedBlueprintPath(path);
  const topic = parsed ? LOCALIZED_BLUEPRINT_TOPIC_TARGETS[parsed.topic] : undefined;
  const localized = parsed
    ? localizedMoneyPageList.find((page) => page.languageSlug === parsed.language && page.topicSlug === topic)?.path
    : undefined;
  return localized ?? getEnglishLocalizedBlueprintTarget(path);
};

export const retiredSocialRedirectPaths = ["linkedin", "reddit", "facebook", "instagram"].flatMap((platform) =>
  Object.entries(SOCIAL_ANGLE_TARGETS).map(([angle, target]) => ({
    path: `/ai-sports-betting-${platform}-${angle}`,
    target,
  })),
);
