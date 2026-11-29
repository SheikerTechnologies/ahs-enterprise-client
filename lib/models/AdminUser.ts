import mongoose, { Schema, type InferSchemaType } from "mongoose";

// Admin panel users. Passwords are bcrypt hashes (lib/password.ts); sessions are JWTs (lib/auth.ts).
const AdminUserSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ["admin", "editor"], default: "editor" },
    active: { type: Boolean, default: true },
    lastLoginAt: Date,
    // Bumped on sign-out and password reset; sessions issued before the bump stop working.
    tokenVersion: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type AdminUserDoc = InferSchemaType<typeof AdminUserSchema>;
export const AdminUserModel =
  (mongoose.models.AdminUser as mongoose.Model<AdminUserDoc>) ||
  mongoose.model<AdminUserDoc>("AdminUser", AdminUserSchema);
