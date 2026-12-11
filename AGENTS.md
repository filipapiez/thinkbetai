
- Edge functions that redirect to Stripe use _shared/safeOrigin.ts; never trust the Origin header directly. Why: blocks open redirects.
- Trigger-called functions (send-alerts, notify-new-signup) reload the row from the database instead of trusting the request body. Why: they are reachable with the public key.
