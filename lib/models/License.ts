import mongoose, { Schema, type InferSchemaType } from "mongoose";

const LicenseSchema = new Schema(
  {
    title: { type: String, required: true, unique: true, trim: true },
    issuer: { type: String, required: true, trim: true },
    category: { type: String, default: "" },
    reference: { type: String, default: "" },
    validity: { type: String, default: "" },
    description: { type: String, default: "" },
    images: { type: [String], default: [] },
    order: { type: Number, default: 0, index: true },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export type LicenseDocType = InferSchemaType<typeof LicenseSchema>;
export const LicenseModel =
  (mongoose.models.License as mongoose.Model<LicenseDocType>) ||
  mongoose.model<LicenseDocType>("License", LicenseSchema);
