import { cache } from "react";
import {
  projects as staticProjects,
  services as staticServices,
  clients as staticClients,
  supplyCategories as staticSupplyCategories,
  licenseDocuments as staticLicenses,
  companyInfo,
  defaultSettings,
  type Project,
  type Service,
  type ClientItem,
  type SupplyCategory,
  type LicenseDoc,
  type SiteSettings,
} from "./data";
import { projectGeo } from "./projectGeo";
import { licenseSlug } from "./licenseSlug";
import { defaultDetails } from "./projectDetails";
import { connectDB, isDbConfigured } from "./mongodb";
import { ProjectModel } from "./models/Project";
import { ServiceModel } from "./models/Service";
import { ClientModel } from "./models/Client";
import { SupplyCategoryModel } from "./models/SupplyCategory";
import { LicenseModel } from "./models/License";
import { SettingModel } from "./models/Setting";

// `updatedAt` is kept: the sitemap uses it as lastModified.
const STRIP = ["_id", "__v", "createdAt", "order", "published"];

function plain<T>(doc: unknown): T {
  const obj = JSON.parse(JSON.stringify(doc)) as Record<string, unknown>;
  for (const k of STRIP) delete obj[k];
  return obj as T;
}

// Reads from MongoDB when MONGODB_URI is set; otherwise (or if the DB is
// unreachable, or the collection was never seeded) falls back to the static
// content in lib/data.ts. A read returns null only for "never seeded".
async function fromDb<T>(read: () => Promise<T | null>, fallback: T): Promise<T> {
  if (!isDbConfigured()) return fallback;
  try {
    await connectDB();
    const result = await read();
    return result ?? fallback;
  } catch (err) {
    console.error("[content] MongoDB read failed — using static data:", err);
    return fallback;
  }
}

function withDefaults(p: Project): Project {
  return {
    ...p,
    geo: p.geo ?? projectGeo[p.slug],
    details: p.details?.length ? p.details : defaultDetails(p),
  };
}

/**
 * Published documents of a collection, or null when the collection is completely empty
 * (not seeded yet). If the admin deleted or hid everything, the result is an empty list:
 * the old static content must not come back.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function publishedOrNull<T>(model: any, sort: Record<string, 1 | -1>): Promise<T[] | null> {
  const docs = await model.find({ published: { $ne: false } }).sort(sort).lean();
  if (docs.length) return docs.map((d: unknown) => plain<T>(d));
  const total = await model.estimatedDocumentCount();
  return total ? [] : null;
}

export const getProjects = cache(async (): Promise<Project[]> => {
  const list = await fromDb<Project[]>(
    () => publishedOrNull<Project>(ProjectModel, { order: 1, code: 1 }),
    staticProjects
  );
  return list.map(withDefaults);
});

export const getProject = cache(async (slug: string): Promise<Project | null> => {
  const all = await getProjects();
  return all.find((p) => p.slug === slug) ?? null;
});

export const getServices = cache(async (): Promise<Service[]> =>
  fromDb<Service[]>(() => publishedOrNull<Service>(ServiceModel, { order: 1 }), staticServices)
);

export const getClients = cache(async (): Promise<ClientItem[]> =>
  fromDb<ClientItem[]>(() => publishedOrNull<ClientItem>(ClientModel, { order: 1 }), staticClients)
);

export const getSupplyCategories = cache(async (): Promise<SupplyCategory[]> =>
  fromDb<SupplyCategory[]>(
    () => publishedOrNull<SupplyCategory>(SupplyCategoryModel, { order: 1, group: 1 }),
    staticSupplyCategories
  )
);

export const getLicenses = cache(async (): Promise<LicenseDoc[]> =>
  fromDb<LicenseDoc[]>(
    () => publishedOrNull<LicenseDoc>(LicenseModel, { order: 1 }),
    // built-in list: entries marked hidden stay hidden
    staticLicenses.filter((l) => l.published !== false)
  )
);

export const getLicense = cache(async (slug: string): Promise<LicenseDoc | null> => {
  const all = await getLicenses();
  return all.find((l) => licenseSlug(l.title) === slug) ?? null;
});

export const getSettings = cache(async (): Promise<SiteSettings> =>
  fromDb<SiteSettings>(async () => {
    const doc = await SettingModel.findOne({ key: "site" }).lean();
    if (!doc) return null;
    return { ...defaultSettings, ...plain<{ data: Partial<SiteSettings> }>(doc).data };
  }, defaultSettings)
);

export { companyInfo };