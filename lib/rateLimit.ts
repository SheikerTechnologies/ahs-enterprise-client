import { connectDB } from "./mongodb";
import { RateLimitHitModel } from "./models/RateLimitHit";

/**
 * The visitor's IP, for Vercel (where this site is hosted). Vercel sets x-real-ip and
 * x-vercel-forwarded-for itself and overwrites x-forwarded-for, so a visitor cannot fake them.
 * If the site ever moves off Vercel, check which header that host's proxy sets.
 */
export function clientIp(req: Request) {
  const h = req.headers;
  return (
    h.get("x-real-ip")?.trim() ||
    h.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

/**
 * Shared limit stored in MongoDB, so it holds across server instances and restarts.
 * Records this request and returns true when `key` has gone over `max` hits in `windowMs`.
 */
export async function overLimit(key: string, max: number, windowMs: number) {
  await connectDB();
  const now = Date.now();
  const recent = await RateLimitHitModel.countDocuments({ key, at: { $gt: new Date(now - windowMs) } });
  if (recent >= max) return true;
  await RateLimitHitModel.create({ key, at: new Date(now), expiresAt: new Date(now + windowMs) });
  return false;
}

/** Counts hits without recording a new one. */
export async function isLimited(key: string, max: number, windowMs: number) {
  await connectDB();
  const recent = await RateLimitHitModel.countDocuments({ key, at: { $gt: new Date(Date.now() - windowMs) } });
  return recent >= max;
}

export async function recordHit(key: string, windowMs: number) {
  await connectDB();
  const now = Date.now();
  await RateLimitHitModel.create({ key, at: new Date(now), expiresAt: new Date(now + windowMs) });
}
