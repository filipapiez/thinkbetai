/**
 * Turns a failed backend function call into the message the server sent
 * (sign-in needed, off-season, rate limit), instead of a generic failure.
 */
export async function aiRequestErrorMessage(error: unknown, fallback: string): Promise<string> {
  const response = (error as { context?: unknown } | null)?.context;
  if (response instanceof Response) {
    try {
      const body = await response.clone().json();
      if (typeof body?.error === 'string' && body.error) return body.error;
    } catch {
      // Not a JSON body: keep the fallback.
    }
  }
  return fallback;
}
