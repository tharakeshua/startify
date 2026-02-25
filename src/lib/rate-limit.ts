const bucket = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(key: string, maxPerHour: number): boolean {
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  const entry = bucket.get(key);

  if (!entry || now > entry.resetAt) {
    bucket.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= maxPerHour) {
    return false;
  }

  entry.count += 1;
  bucket.set(key, entry);
  return true;
}
