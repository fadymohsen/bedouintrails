// Best-effort, in-memory limiter. On serverless each instance keeps its own
// counters, so this slows bursts/bots rather than guaranteeing a hard cap.
const hits = new Map<string, number[]>();

export function clientIp(request: Request): string | null {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || null;
}

/** Returns true if the request is allowed. Unknown IPs are never blocked. */
export function allowRequest(request: Request, bucket: string, limit: number, windowMs: number): boolean {
  const ip = clientIp(request);
  if (!ip) return true;

  const now = Date.now();
  const key = `${bucket}:${ip}`;
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);

  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= windowMs)) hits.delete(k);
    }
  }
  return true;
}
