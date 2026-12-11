// Only allow redirects back to the app's own domains.
const ALLOWED = [
  /^https:\/\/(www\.)?thinkbetai\.com$/,
  /^https:\/\/[a-z0-9-]+\.lovable\.app$/,
  /^https:\/\/[a-z0-9-]+\.lovableproject\.com$/,
  /^http:\/\/localhost(:\d+)?$/,
];
export function safeOrigin(req: Request): string {
  const o = req.headers.get("origin") || "";
  return ALLOWED.some((r) => r.test(o)) ? o : "https://thinkbetai.com";
}
