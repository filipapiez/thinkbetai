
- Edge functions that redirect to Stripe use _shared/safeOrigin.ts; never trust the Origin header directly. Why: blocks open redirects.
- Trigger-called functions (send-alerts, notify-new-signup) reload the row from the database instead of trusting the request body. Why: they are reachable with the public key.
- Keep French guide copy in the shared localized page data and use its CTA destination in React and prerender snapshots. Why: search-readable content and visitor navigation must agree.
- Keep the restored original homepage layout scoped to Index.tsx; do not reintroduce screenshot-layout styling, synthetic match estimates or hardcoded performance claims. Why: preserve the owner's familiar design without changing other pages or fabricating results.
- Keep homepage historical stats inside the existing QueryBoundary and disable useWinRate fallback figures. Why: load recorded figures safely without presenting static defaults as current results.
- Keep the shared footer's core navigation in balanced columns and long guide/locale lists in native expandable groups. Why: avoid tall empty grid rows while preserving useful links on all screen sizes.
- Popular-feed matchup links pass the selected real game in navigation state; GameDetail reads the current popular feed cache key as well as legacy keys. Why: normalized popular IDs can differ from the raw live feed IDs.

- Normalize blueprint visitor copy and headings in shared data; prerender Track record as text and an internal link only, matching React. Why: static pages must not advertise typed-in performance figures.
- Keep language-hub stat labels in countryPages language configuration and homepage primary/secondary CTA destinations aligned between React and prerender. Why: visitors must see consistent localized labels and working actions.

- Resolve historical performance visibility through src/lib/historicalPerformance.ts and useWinRate without marketing fallbacks. Why: loading, failed and empty queries must not produce performance claims.

- Remove fixed performance claims from public React copy, localized SEO metadata and JSON-LD together; retain URL identifiers. Why: crawlers and visitors must receive the same evidence-based claims.

- Upcoming picks (active_bets) are admin-read in the database; pages get them through get-active-picks, which applies the free preview server-side. Why: paid picks must not be readable by skipping the screens.
