import { LogoLoader } from "@/components/LogoLoader";

// Shown while a project detail page is being prepared (same logo loader as the rest of the site).
export default function Loading() {
  return <LogoLoader fullscreen label="Loading project" />;
}
