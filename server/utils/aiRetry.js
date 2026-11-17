const TRANSIENT_STATUSES = new Set([500, 502, 503, 504]);

export class AIUnavailableError extends Error {
  constructor(cause) {
    super('AI service is busy. Please try again shortly.', { cause });
    this.name = 'AIUnavailableError';
  }
}

// Retry only the provider operation, never credit updates or activity logging.
export async function withAIRetry(operation, {
  sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  random = Math.random,
} = {}) {
  const maxAttempts = 3;
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      if (!TRANSIENT_STATUSES.has(Number(error?.status))) throw error;
      if (attempt === maxAttempts - 1) throw new AIUnavailableError(error);
      // Exponential backoff (1s, 2s) plus jitter to avoid synchronized retries.
      await sleep(1000 * 2 ** attempt + Math.floor(random() * 250));
    }
  }
}

export function sendAIUnavailable(res, error) {
  if (!(error instanceof AIUnavailableError)) return false;
  res.set('Retry-After', '15');
  res.status(503).json({
    success: false,
    code: 'AI_TEMPORARILY_UNAVAILABLE',
    message: error.message,
  });
  return true;
}
