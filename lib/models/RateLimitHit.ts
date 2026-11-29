import mongoose, { Schema } from "mongoose";

// One document per counted request. MongoDB deletes it by itself after `expiresAt` (TTL index).
const RateLimitHitSchema = new Schema({
  key: { type: String, required: true },
  at: { type: Date, required: true },
  expiresAt: { type: Date, required: true },
});
RateLimitHitSchema.index({ key: 1, at: -1 });
RateLimitHitSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const RateLimitHitModel =
  (mongoose.models.RateLimitHit as mongoose.Model<{ key: string; at: Date; expiresAt: Date }>) ||
  mongoose.model("RateLimitHit", RateLimitHitSchema);
