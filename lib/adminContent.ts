import { isAllowedImageSrc, IMAGE_RULE } from "./imageUrl";

const str = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
const orderOf = (v: unknown) => {
  if (v === undefined || v === null || String(v).trim() === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? Math.round(n) : NaN;
};

export type ServiceInput = {
  code: string;
  title: string;
  short: string;
  description: string;
  published: boolean;
  order?: number;
};

export function parseService(b: Record<string, unknown>): { data?: ServiceInput; error?: string } {
  const title = str(b.title, 120);
  const short = str(b.short, 200);
  const description = str(b.description, 1000);
  const order = orderOf(b.order);
  if (!title) return { error: "Title is required." };
  if (!short) return { error: "Short description is required." };
  if (!description) return { error: "Full description is required." };
  if (Number.isNaN(order)) return { error: "Order must be a number." };
  return {
    data: { code: str(b.code, 10).toUpperCase(), title, short, description, published: b.published !== false, order },
  };
}

export type ClientInput = {
  name: string;
  full: string;
  image: string;
  published: boolean;
  order?: number;
};

export function parseClient(b: Record<string, unknown>): { data?: ClientInput; error?: string } {
  const name = str(b.name, 60);
  const full = str(b.full, 200);
  const image = str(b.image, 300);
  const order = orderOf(b.order);
  if (!name) return { error: "Short name is required (e.g. BIWTA)." };
  if (!full) return { error: "Full name is required." };
  if (image && !isAllowedImageSrc(image)) return { error: `Logo ${IMAGE_RULE}.` };
  if (Number.isNaN(order)) return { error: "Order must be a number." };
  return { data: { name, full, image, published: b.published !== false, order } };
}

export type SupplyCategoryInput = {
  /** null clears the group number on edit */
  group: number | null;
  title: string;
  description: string;
  items: string[];
  image: string;
  imageCredit: string;
  imageSource: string;
  published: boolean;
  order?: number;
};

export function parseSupplyCategory(b: Record<string, unknown>): { data?: SupplyCategoryInput; error?: string } {
  const title = str(b.title, 160);
  const description = str(b.description, 1000);
  const image = str(b.image, 300);
  const imageCredit = str(b.imageCredit, 200);
  const imageSource = str(b.imageSource, 400);
  const order = orderOf(b.order);
  const group = orderOf(b.group);
  // one item per line in the form; an array is accepted too
  const rawItems = Array.isArray(b.items) ? b.items : String(b.items ?? "").split(/\r?\n/);
  const items = rawItems.map((i) => str(i, 120)).filter(Boolean).slice(0, 40);
  if (!title) return { error: "Title is required." };
  if (Number.isNaN(order)) return { error: "Order must be a number." };
  if (Number.isNaN(group) || (group !== undefined && (group < 1 || group > 99))) {
    return { error: "DGDP group must be a number from 1 to 99, or blank." };
  }
  if (image && !isAllowedImageSrc(image)) return { error: `Image ${IMAGE_RULE}.` };
  if (imageSource && !/^https:\/\/\S+$/.test(imageSource)) return { error: "Image source must be a full https:// link." };
  return { data: { group: group ?? null, title, description, items, image, imageCredit, imageSource, published: b.published !== false, order } };
}

export type LicenseInput = {
  title: string;
  issuer: string;
  category: string;
  reference: string;
  validity: string;
  description: string;
  images: string[];
  published: boolean;
  order?: number;
};

export function parseLicense(b: Record<string, unknown>): { data?: LicenseInput; error?: string } {
  const title = str(b.title, 160);
  const issuer = str(b.issuer, 200);
  const order = orderOf(b.order);
  // one image link per line in the form; an array is accepted too
  const rawImages = Array.isArray(b.images) ? b.images : String(b.images ?? "").split(/\r?\n/);
  const images = rawImages.map((i) => str(i, 300)).filter(Boolean).slice(0, 12);
  if (!title) return { error: "Title is required." };
  if (!issuer) return { error: "Issued by is required." };
  if (!images.length) return { error: "Upload at least one image of the licence." };
  if (images.some((i) => !isAllowedImageSrc(i))) return { error: `Every image ${IMAGE_RULE}.` };
  if (Number.isNaN(order)) return { error: "Order must be a number." };
  return {
    data: {
      title,
      issuer,
      category: str(b.category, 60),
      reference: str(b.reference, 120),
      validity: str(b.validity, 120),
      description: str(b.description, 1000),
      images,
      published: b.published !== false,
      order,
    },
  };
}
