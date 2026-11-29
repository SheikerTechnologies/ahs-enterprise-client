"use client";

import { useLinkStatus } from "next/link";
import { createPortal } from "react-dom";
import { LogoLoader } from "./LogoLoader";

/**
 * Put inside a <Link>. The moment that link is clicked and the next page is
 * not ready yet, the full-screen logo loader appears, so the click never feels
 * "dead". When the page was already prefetched, Next skips the pending state
 * and nothing flashes. A short fade-in delay hides it on very fast loads.
 */
export function LinkPendingLoader({ label = "Loading project" }: { label?: string }) {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  // Portal to <body>: cards sit inside transformed (animated) parents, which
  // would otherwise trap a `position: fixed` overlay inside the card.
  return createPortal(
    <div
      className="ahs-pending-loader"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <style>{`
        @keyframes ahsPendingIn { from { opacity: 0; } to { opacity: 1; } }
        .ahs-pending-loader > * { opacity: 0; animation: ahsPendingIn .2s ease-out .12s forwards; }
        @media (prefers-reduced-motion: reduce) { .ahs-pending-loader > * { animation-duration: .01s; } }
      `}</style>
      <LogoLoader fullscreen label={label} />
    </div>,
    document.body
  );
}
