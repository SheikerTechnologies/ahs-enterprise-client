import type { Field } from "@/components/admin/EntityForm";

export const serviceFields: Field[] = [
  { name: "title", label: "Title", required: true },
  { name: "short", label: "Short description", required: true, hint: "One line shown on the card." },
  { name: "description", label: "Full description", type: "textarea", required: true },
  { name: "code", label: "Code", placeholder: "auto (e.g. S9)", hint: "Leave blank to generate automatically." },
  { name: "order", label: "Order", type: "number", hint: "Lower numbers appear first. Blank = last." },
];

export const clientFields: Field[] = [
  { name: "name", label: "Short name", required: true, placeholder: "BIWTA" },
  { name: "full", label: "Full name", required: true, placeholder: "Bangladesh Inland Water Transport Authority" },
  { name: "image", label: "Logo", type: "image", folder: "clients", hint: "Upload a logo (PNG with transparent background works best), or leave empty for no logo." },
  { name: "order", label: "Order", type: "number", hint: "Lower numbers appear first. Blank = last." },
];

export const supplyCategoryFields: Field[] = [
  { name: "title", label: "Title", required: true, placeholder: "Motor Transport, Spares & Batteries" },
  { name: "group", label: "DGDP group no.", type: "number", placeholder: "1", hint: "Group number from the DGDP enlistment letter. Leave blank if this category is not a DGDP group." },
  { name: "description", label: "Description", type: "textarea", hint: "One or two sentences shown on the card." },
  { name: "items", label: "Example items", type: "textarea", placeholder: "Engine parts\nBatteries\nTyres & tubes", hint: "One item per line. Shown as tags on the card." },
  { name: "image", label: "Image", type: "image", folder: "supply", hint: "Photo for the card. Upload your own, or keep the free-licensed photo." },
  { name: "imageCredit", label: "Image credit", placeholder: "Photo: Name / Wikimedia Commons (CC BY-SA 4.0)", hint: "Needed for free-licensed photos from the web. Leave blank for your own photos." },
  { name: "imageSource", label: "Image source link", placeholder: "https://commons.wikimedia.org/wiki/File:...", hint: "Page the photo came from (shows its license). Optional." },
  { name: "order", label: "Order", type: "number", hint: "Lower numbers appear first. Blank = last. You can also use the arrows on the list page." },
];

export const licenseFields: Field[] = [
  { name: "title", label: "Title", required: true, placeholder: "Trade Licence" },
  { name: "issuer", label: "Issued by", required: true, placeholder: "Dhaka Cantonment Board" },
  { name: "category", label: "Category", placeholder: "Defence", hint: "Short tag shown on the card, e.g. Defence, Government Works, Trade & Tax." },
  { name: "reference", label: "Licence / reference no.", hint: "Optional. Shown on the card. Leave blank to keep it private." },
  { name: "validity", label: "Validity", placeholder: "Valid to 30 Jun 2026", hint: "Optional, e.g. \"Valid to 30 Jun 2026\" or \"Since November 2023\"." },
  { name: "description", label: "Description", type: "textarea", hint: "One or two sentences shown on the card." },
  { name: "images", label: "Licence images", type: "gallery", folder: "licenses", required: true, hint: "Scan or photo of each page. The first image is the cover. Use the arrows to change the order." },
  { name: "order", label: "Order", type: "number", hint: "Lower numbers appear first. Blank = last. You can also use the arrows on the list page." },
];
