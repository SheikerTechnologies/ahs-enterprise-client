/**
 * One-time job: copies the supply-category photos that are still loaded from Wikimedia
 * into public/images/supply/, so the site serves them itself (faster pages, and Next can
 * optimise them). It then
 *   1. rewrites the image links in lib/data.ts to the new local paths, and
 *   2. updates the same links in MongoDB (only categories whose image is still the old
 *      Wikimedia link — photos changed in the admin panel are left alone).
 * Photo credits and source links are kept.
 *
 *   npm run localize-supply-images
 *
 * Afterwards commit public/images/supply/ and lib/data.ts, then deploy.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import mongoose from "mongoose";
import { supplyCategories } from "../lib/data";
import { connectDB, isDbConfigured } from "../lib/mongodb";
import { SupplyCategoryModel } from "../lib/models/SupplyCategory";

const OUT_DIR = path.join(process.cwd(), "public", "images", "supply");
const DATA_FILE = path.join(process.cwd(), "lib", "data.ts");
const MAX_WIDTH = 1200;

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

async function download(url: string): Promise<Buffer> {
  // Wikimedia asks automated clients to send a descriptive User-Agent.
  const res = await fetch(url, { headers: { "User-Agent": "AHS-Enterprise-site-image-copy/1.0" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function toJpeg(input: Buffer): Promise<Buffer> {
  try {
    const sharp = (await import("sharp")).default;
    return await sharp(input)
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .jpeg({ quality: 82, progressive: true, mozjpeg: true })
      .toBuffer();
  } catch {
    return input; // sharp not installed: keep the original file
  }
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const remote = supplyCategories.filter((c) => c.image && /wikimedia\.org/.test(c.image));
  if (!remote.length) {
    console.log("No Wikimedia images left in lib/data.ts. Nothing to do.");
    return;
  }

  const moved = new Map<string, string>(); // old URL -> new local path
  for (const c of remote) {
    const file = `${slugify(c.title)}.jpg`;
    try {
      const jpeg = await toJpeg(await download(c.image!));
      await writeFile(path.join(OUT_DIR, file), jpeg);
      moved.set(c.image!, `/images/supply/${file}`);
      console.log(`  saved  ${file}  (${Math.round(jpeg.length / 1024)} KB)`);
    } catch (err) {
      console.log(`  FAILED ${c.title}: ${err instanceof Error ? err.message : err}`);
    }
    await new Promise((r) => setTimeout(r, 300)); // be gentle with Wikimedia
  }

  let source = await readFile(DATA_FILE, "utf8");
  for (const [from, to] of moved) source = source.split(JSON.stringify(from)).join(JSON.stringify(to));
  await writeFile(DATA_FILE, source);
  console.log(`lib/data.ts: ${moved.size} image links now point to /images/supply/.`);

  if (!isDbConfigured()) {
    console.log("MONGODB_URI is not set, so the database was not changed.");
    return;
  }
  await connectDB();
  let updated = 0;
  for (const [from, to] of moved) {
    const res = await SupplyCategoryModel.updateMany({ image: from }, { $set: { image: to } });
    updated += res.modifiedCount;
  }
  console.log(`MongoDB: ${updated} supply categories updated.`);
  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
