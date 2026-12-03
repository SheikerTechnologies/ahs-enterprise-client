/**
 * Removes phone-based contact details from the database.
 *
 *   npm run clean-contacts
 *
 * 1. Sets only `data.company.email` and `data.company.phones` on the settings
 *    document ({ key: "site" }) with dot notation. The document is never
 *    replaced, so every other value is left untouched.
 * 2. Scans the settings document and the title/summary/tagline/details fields
 *    of projects, services and clients for phone numbers, WhatsApp links and the
 *    old Gmail address, and prints every match read-only so the owner can fix
 *    the text in the admin. Nothing is auto-edited.
 * 3. Prints a summary.
 */
import mongoose from "mongoose";
import { connectDB } from "../lib/mongodb";
import { SettingModel } from "../lib/models/Setting";
import { ProjectModel } from "../lib/models/Project";
import { ServiceModel } from "../lib/models/Service";
import { ClientModel } from "../lib/models/Client";

const CONTACT_EMAIL = "info@ahs-enterprise.com";

/** Phone numbers, WhatsApp links and the old Gmail address. */
const PATTERN = /555700|0?1[3-9]\d{2}-?\d{6}|\+?880|wa\.me|whatsapp|gmail|ahsenterprise21/i;

type Match = { collection: string; id: string; path: string; snippet: string };

const walk = (value: unknown, path: string, visit: (text: string, path: string) => void) => {
  if (typeof value === "string") {
    visit(value, path);
  } else if (Array.isArray(value)) {
    value.forEach((item, i) => walk(item, `${path}[${i}]`, visit));
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      walk(child, path ? `${path}.${key}` : key, visit);
    }
  }
};

const snippetFor = (text: string, index: number, length: number) => {
  const start = Math.max(0, index - 30);
  const end = Math.min(text.length, index + length + 30);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < text.length ? "…" : "";
  return `${prefix}${text.slice(start, end).replace(/\s+/g, " ").trim()}${suffix}`;
};

const findIn = (
  collection: string,
  id: string,
  text: string,
  path: string,
  matches: Match[]
) => {
  const re = new RegExp(PATTERN.source, "gi");
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    matches.push({ collection, id, path, snippet: snippetFor(text, m.index, m[0].length) });
    if (m[0].length === 0) re.lastIndex += 1;
  }
};

const SCAN_FIELDS: Record<string, string[]> = {
  projects: ["title", "summary", "tagline", "details"],
  services: ["title", "short", "description"],
  clients: ["name", "full"],
};

async function main() {
  await connectDB();

  const doc = await SettingModel.findOne({ key: "site" }).lean<{
    _id: unknown;
    data?: { company?: { email?: string; phones?: string[] } };
  }>();
  if (!doc) {
    throw new Error('Settings document { key: "site" } not found. Run `npm run seed` first.');
  }

  const beforeEmail = doc.data?.company?.email;
  const beforePhones = doc.data?.company?.phones;

  const result = await SettingModel.updateOne(
    { key: "site" },
    {
      $set: {
        "data.company.email": CONTACT_EMAIL,
        "data.company.phones": [],
      },
    },
    { strict: false }
  );
  if (result.matchedCount !== 1) {
    throw new Error(`Expected to update 1 settings document, matched ${result.matchedCount}.`);
  }

  console.log("Settings document updated (dot-notation $set; no other values touched).");
  console.log(`  company.email:  ${JSON.stringify(beforeEmail)} -> ${JSON.stringify(CONTACT_EMAIL)}`);
  console.log(
    `  company.phones: ${JSON.stringify(beforePhones ?? [])} -> [] (${beforePhones?.length ?? 0} number(s) removed)`
  );

  const matches: Match[] = [];

  // 1. Every string inside the settings document.
  walk(doc.data ?? {}, "", (text, path) => findIn("settings", String(doc._id), text, path, matches));

  // 2. Selected text fields of projects, services and clients.
  const scanCollection = (collection: string, docs: unknown[]) => {
    for (const raw of docs) {
      const item = raw as Record<string, unknown> & { _id: unknown };
      for (const field of SCAN_FIELDS[collection]) {
        if (!(field in item)) continue;
        walk(item[field], field, (text, path) =>
          findIn(collection, String(item._id), text, path, matches)
        );
      }
    }
  };

  scanCollection("projects", await ProjectModel.find({}).lean());
  scanCollection("services", await ServiceModel.find({}).lean());
  scanCollection("clients", await ClientModel.find({}).lean());

  console.log("");
  if (matches.length === 0) {
    console.log("SCAN: no phone numbers, WhatsApp links or old Gmail addresses found in stored text.");
  } else {
    console.log(`SCAN: ${matches.length} match(es) found (read-only — fix these in the admin):`);
    for (const m of matches) {
      console.log(`  ${m.collection} / ${m.id} / ${m.path}: ${m.snippet}`);
    }
  }

  const byCollection = matches.reduce<Record<string, number>>((acc, m) => {
    acc[m.collection] = (acc[m.collection] ?? 0) + 1;
    return acc;
  }, {});

  console.log("");
  console.log("Summary");
  console.log(`  settings doc: ${CONTACT_EMAIL}; company.phones emptied.`);
  console.log(
    `  scanned: settings (all strings), projects/services/clients (${Object.values(SCAN_FIELDS)
      .flat()
      .join(", ")}).`
  );
  console.log(
    `  matches: ${
      matches.length === 0
        ? "none"
        : Object.entries(byCollection)
            .map(([c, n]) => `${c}=${n}`)
            .join(", ")
    }`
  );
  console.log("  next: review the matches above in Admin → Settings / Projects / Services / Clients.");

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error("Clean-contacts failed:", err);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
