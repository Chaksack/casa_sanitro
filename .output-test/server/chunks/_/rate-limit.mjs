import { L as getRequestIP, M as rateLimit$1, u as useDb, N as setResponseHeader, a as apiError } from '../nitro/nitro.mjs';
import { sql } from 'drizzle-orm';

async function rateLimit(event, bucket, limit, windowSeconds, subject) {
  var _a;
  const ip = (_a = getRequestIP(event, { xForwardedFor: true })) != null ? _a : "unknown";
  const key = `${bucket}:${subject != null ? subject : ip}`;
  const expired = sql`${rateLimit$1.windowStart} < now() - make_interval(secs => ${Math.floor(windowSeconds)})`;
  const [row] = await useDb().insert(rateLimit$1).values({ key, count: 1 }).onConflictDoUpdate({
    target: rateLimit$1.key,
    set: {
      count: sql`case when ${expired} then 1 else ${rateLimit$1.count} + 1 end`,
      windowStart: sql`case when ${expired} then now() else ${rateLimit$1.windowStart} end`
    }
  }).returning({ count: rateLimit$1.count, windowStart: rateLimit$1.windowStart });
  if (row && row.count > limit) {
    const resetIn = Math.ceil((row.windowStart.getTime() + windowSeconds * 1e3 - Date.now()) / 1e3);
    setResponseHeader(event, "Retry-After", Math.max(1, resetIn));
    throw apiError(429, "rate_limited", "Too many requests. Try again shortly.");
  }
}

export { rateLimit as r };
//# sourceMappingURL=rate-limit.mjs.map
