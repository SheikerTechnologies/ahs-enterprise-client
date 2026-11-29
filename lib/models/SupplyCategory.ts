import mongoose, { Schema, type InferSchemaType } from "mongoose";

const SupplyCategorySchema = new Schema(
  {
    group: { type: Number },
    title: { type: String, required: true, unique: true, trim: true },
    description: { type: String, default: "" },
    items: { type: [String], default: [] },
    image: { type: String, default: "" },
    imageCredit: { type: String, default: "" },
    imageSource: { type: String, default: "" },
    order: { type: Number, default: 0, index: true },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export type SupplyCategoryDoc = InferSchemaType<typeof SupplyCategorySchema>;
export const SupplyCategoryModel =
  (mongoose.models.SupplyCategory as mongoose.Model<SupplyCategoryDoc>) ||
  mongoose.model<SupplyCategoryDoc>("SupplyCategory", SupplyCategorySchema);
