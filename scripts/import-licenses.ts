/**
 * Copies the built-in licences (lib/data.ts) into MongoDB — the same as the
 * "Import licences" button in the admin panel — and prints any error in full.
 *
 *   npm run import-licenses
 */
import mongoose from "mongoose";
import { connectDB } from "../lib/mongodb";
import { licenseDocuments } from "../lib/data";
import { LicenseModel } from "../lib/models/License";

async function main() {
  await connectDB();
  const coll = LicenseModel.collection;
  console.log(`Database: ${mongoose.connection.db?.databaseName}, collection: ${coll.collectionName}`);
  const exists = (await mongoose.connection.db!.listCollections({ name: coll.collectionName }).toArray()).length > 0;
  console.log(`Collection exists: ${exists}`);
  if (exists) {
    console.log("Documents:", await coll.countDocuments());
    console.log("Indexes:", JSON.stringify(await coll.indexes()));
  }
  const res = await LicenseModel.bulkWrite(
    licenseDocuments.map(({ published, ...l }, i) => ({
      updateOne: {
        filter: { title: l.title },
        update: { $setOnInsert: { ...l, order: i + 1, published: published !== false } },
        upsert: true,
      },
    }))
  );
  console.log(`Licenses: ${res.upsertedCount} inserted (of ${licenseDocuments.length})`);
  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error("Import failed:", err);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
