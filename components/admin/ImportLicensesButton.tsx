"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Download } from "lucide-react";

/** Shown while the licenses collection is empty: copies the built-in licences into the database. */
export function ImportLicensesButton({ count }: { count: number }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function run() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/licenses/import", { method: "POST" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setBusy(false);
    }
  }

  return (
    <div className="mt-8 rounded-sm border border-amber/40 bg-white p-6">
      <p className="font-semibold text-ink">The website is showing the {count} built-in licences from the company profile.</p>
      <p className="mt-1 text-sm text-ink-muted">
        They are not in the database yet, so they can&apos;t be edited here. Import them once to manage them from this page.
      </p>
      <button
        type="button"
        onClick={run}
        disabled={busy}
        className="mt-4 inline-flex items-center gap-2 rounded-sm bg-buoy px-5 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-white hover:bg-ink transition-colors disabled:opacity-60"
      >
        <Download size={14} /> {busy ? "Importing…" : `Import ${count} licences`}
      </button>
      <p role="alert" aria-live="polite" className="mt-2 min-h-5 text-sm text-buoy">{error}</p>
    </div>
  );
}
