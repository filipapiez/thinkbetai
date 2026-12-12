
- Edge functions that redirect to Stripe use _shared/safeOrigin.ts; never trust the Origin header directly. Why: blocks open redirects.
- Trigger-called functions (send-alerts, notify-new-signup) reload the row from the database instead of trusting the request body. Why: they are reachable with the public key.
- Keep French guide copy in the shared localized page data and use its CTA destination in React and prerender snapshots. Why: search-readable content and visitor navigation must agree.

- Keep homepage editorial layouts scoped to Index.tsx and use semantic theme tokens. Why: refresh the landing page without altering shared pages or application logic.
