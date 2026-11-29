/**
 * Seeds MongoDB from the static content in lib/data.ts.
 *
 *   npm run seed            # insert only what's missing (safe to re-run, keeps admin edits)
 *   npm run seed -- --force # overwrite existing documents with the static data
 *   npm run seed -- --replace-old  # also delete the 10 combined supply categories from the first version
 */
import mongoose from "mongoose";
import { connectDB } from "../lib/mongodb";
import { projects, services, clients, supplyCategories, oldSupplyCategoryTitles, licenseDocuments, defaultSettings } from "../lib/data";
import { projectGeo } from "../lib/projectGeo";
import { ProjectModel } from "../lib/models/Project";
import { ServiceModel } from "../lib/models/Service";
import { ClientModel } from "../lib/models/Client";
import { SupplyCategoryModel } from "../lib/models/SupplyCategory";
import { LicenseModel } from "../lib/models/License";
import { SettingModel } from "../lib/models/Setting";
import { ContactMessageModel } from "../lib/models/ContactMessage";
import { AdminUserModel } from "../lib/models/AdminUser";

const force = process.argv.includes("--force");
const replaceOld = process.argv.includes("--replace-old");
const op = force ? "$set" : "$setOnInsert";

async function main() {
  await connectDB();
  console.log(`Connected. Mode: ${force ? "FORCE (overwrite)" : "insert-missing"}`);

  const projectOps = projects.map((p, i) => ({
    updateOne: {
      filter: { slug: p.slug },
      update: { [op]: { ...p, geo: p.geo ?? projectGeo[p.slug], order: i, published: true } },
      upsert: true,
    },
  }));
  const serviceOps = services.map((s, i) => ({
    updateOne: { filter: { code: s.code }, update: { [op]: { ...s, order: i, published: true } }, upsert: true },
  }));
  const clientOps = clients.map((c, i) => ({
    updateOne: { filter: { name: c.name }, update: { [op]: { ...c, order: i, published: true } }, upsert: true },
  }));

  if (replaceOld) {
    const removed = await SupplyCategoryModel.deleteMany({ title: { $in: oldSupplyCategoryTitles } });
    console.log(`Supply:   removed ${removed.deletedCount} old one-card-per-group categories`);
  }
  const supplyOps = supplyCategories.map((c, i) => ({
    updateOne: { filter: { title: c.title }, update: { [op]: { ...c, order: i + 1, published: true } }, upsert: true },
  }));

  const licenseOps = licenseDocuments.map(({ published, ...l }, i) => ({
    updateOne: { filter: { title: l.title }, update: { [op]: { ...l, order: i + 1, published: published !== false } }, upsert: true },
  }));

  const [pr, sr, cr, sc, lr] = await Promise.all([
    ProjectModel.bulkWrite(projectOps),
    ServiceModel.bulkWrite(serviceOps),
    ClientModel.bulkWrite(clientOps),
    SupplyCategoryModel.bulkWrite(supplyOps),
    LicenseModel.bulkWrite(licenseOps),
  ]);
  await SettingModel.updateOne(
    { key: "site" },
    { [op]: { key: "site", data: defaultSettings } },
    { upsert: true }
  );

  // make sure indexes (unique slug/code/email…) exist
  await Promise.all([
    ProjectModel.syncIndexes(),
    ServiceModel.syncIndexes(),
    ClientModel.syncIndexes(),
    SupplyCategoryModel.syncIndexes(),
    LicenseModel.syncIndexes(),
    SettingModel.syncIndexes(),
    ContactMessageModel.syncIndexes(),
    AdminUserModel.syncIndexes(),
  ]);

  console.log(`Projects: ${pr.upsertedCount} inserted, ${pr.modifiedCount} updated (of ${projects.length})`);
  console.log(`Services: ${sr.upsertedCount} inserted, ${sr.modifiedCount} updated (of ${services.length})`);
  console.log(`Clients:  ${cr.upsertedCount} inserted, ${cr.modifiedCount} updated (of ${clients.length})`);
  console.log(`Supply:   ${sc.upsertedCount} inserted, ${sc.modifiedCount} updated (of ${supplyCategories.length})`);
  console.log(`Licenses: ${lr.upsertedCount} inserted, ${lr.modifiedCount} updated (of ${licenseDocuments.length})`);
  console.log("Settings: site document ready");
  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error("Seed failed:", err);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
