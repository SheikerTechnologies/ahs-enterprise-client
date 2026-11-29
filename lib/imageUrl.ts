/**
 * Images are shown with next/image, which only loads local files and the hosts listed in
 * next.config.ts (images.remotePatterns). Any other link would make the public page crash,
 * so the admin panel only accepts these kinds of image address.
 */
// Wikimedia hosts: free-licensed photos used on the supply categories page.
export const IMAGE_HOSTS = ["res.cloudinary.com", "upload.wikimedia.org", "thumb.wikimedia.org"];

export function isAllowedImageSrc(src: string) {
  if (src.startsWith("/")) return !src.startsWith("//") && !src.includes("\\");
  try {
    const u = new URL(src);
    return u.protocol === "https:" && IMAGE_HOSTS.includes(u.hostname);
  } catch {
    return false;
  }
}

export const IMAGE_RULE =
  "must be an uploaded image, a Wikimedia Commons image link, or a site path starting with / (other websites are not supported)";
