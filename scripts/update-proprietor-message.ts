/**
 * Updates only the proprietor-message fields of the live settings document.
 *
 *   npm run update-message
 *
 * The settings document ({ key: "site" }) overrides the defaults in
 * lib/data.ts, so changing the defaults alone does not change the live site.
 * This script sets the message fields with dot notation and leaves every other
 * value in the document untouched (it never replaces the whole document).
 */
import mongoose from "mongoose";
import { connectDB } from "../lib/mongodb";
import { SettingModel } from "../lib/models/Setting";
import { companyInfo, proprietorMessage } from "../lib/data";

type StoredMessage = {
  heading?: string;
  subheading?: string;
  paragraphs?: string[];
  closing?: string;
};

async function main() {
  await connectDB();

  const doc = await SettingModel.findOne({ key: "site" }).lean<{
    data?: { proprietorMessage?: StoredMessage; company?: { proprietorTitle?: string } };
  }>();
  if (!doc) {
    throw new Error('Settings document { key: "site" } not found. Run `npm run seed` first.');
  }

  const beforeMessage = doc.data?.proprietorMessage ?? {};
  const beforeTitle = doc.data?.company?.proprietorTitle;

  const set: Record<string, unknown> = {
    "data.proprietorMessage.heading": proprietorMessage.heading,
    "data.proprietorMessage.subheading": proprietorMessage.subheading,
    "data.proprietorMessage.paragraphs": proprietorMessage.paragraphs,
    "data.proprietorMessage.closing": proprietorMessage.closing,
    "data.company.proprietorTitle": companyInfo.proprietorTitle,
  };

  const result = await SettingModel.updateOne({ key: "site" }, { $set: set }, { strict: false });
  if (result.matchedCount !== 1) {
    throw new Error(`Expected to update 1 settings document, matched ${result.matchedCount}.`);
  }

  const preview = (value: string) => (value.length > 70 ? `${value.slice(0, 70)}…` : value);

  console.log(`Settings document updated (modified: ${result.modifiedCount}).`);
  console.log(`  proprietorMessage.heading:    ${JSON.stringify(beforeMessage.heading)} -> ${JSON.stringify(proprietorMessage.heading)}`);
  console.log(`  proprietorMessage.subheading: ${JSON.stringify(beforeMessage.subheading)} -> ${JSON.stringify(proprietorMessage.subheading)}`);
  console.log(
    `  proprietorMessage.paragraphs: ${beforeMessage.paragraphs?.length ?? 0} -> ${proprietorMessage.paragraphs.length}`
  );
  proprietorMessage.paragraphs.forEach((paragraph, i) => {
    console.log(`    [${i + 1}] ${preview(paragraph)}`);
  });
  console.log(`  proprietorMessage.closing:    ${JSON.stringify(preview(beforeMessage.closing ?? ""))} -> ${JSON.stringify(preview(proprietorMessage.closing))}`);
  console.log(`  company.proprietorTitle:      ${JSON.stringify(beforeTitle)} -> ${JSON.stringify(companyInfo.proprietorTitle)}`);

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error("Update failed:", err);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
