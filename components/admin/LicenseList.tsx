"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp } from "lucide-react";

export type LicenseRow = {
  id: string;
  title: string;
  issuer: string;
  category: string;
  cover: string;
  pages: number;
  published: boolean;
};

const btn = "rounded-sm p-1.5 text-ink-muted hover:bg-fog hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent";

/** Table of licences with up/down arrows; the new order is saved in one request. */
export function LicenseList({ rows: initialRows }: { rows: LicenseRow[] }) {
  const router = useRouter();
  const [rows, setRows] = useState(initialRows);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= rows.length) return;
    const next = [...rows];
    [next[i], next[j]] = [next[j], next[i]];
    setRows(next);
    setDirty(true);
    setStatus("");
  };

  async function saveOrder() {
    setBusy(true);
    setStatus("");
    try {
      const res = await fetch("/api/admin/licenses/reorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: rows.map((r) => r.id) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setDirty(false);
      setStatus("Order saved.");
      router.refresh();
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-8">
      <div className="overflow-x-auto rounded-sm border border-ink/10 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-ink/10 bg-fog font-mono text-[0.65rem] uppercase tracking-widest text-ink-muted">
            <tr>
              <th className="px-4 py-3">Move</th>
              <th className="px-4 py-3">Image</th>
              <th className="px-4 py-3">Licence</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Pages</th>
              <th className="px-4 py-3">Visible</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {rows.map((r, i) => (
              <tr key={r.id} className="hover:bg-fog/60">
                <td className="px-4 py-2">
                  <div className="flex gap-1">
                    <button type="button" aria-label={`Move ${r.title} up`} disabled={i === 0} onClick={() => move(i, -1)} className={btn}><ArrowUp size={15} /></button>
                    <button type="button" aria-label={`Move ${r.title} down`} disabled={i === rows.length - 1} onClick={() => move(i, 1)} className={btn}><ArrowDown size={15} /></button>
                  </div>
                </td>
                <td className="px-4 py-2">
                  {r.cover ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={r.cover} alt="" className="h-14 w-11 rounded-sm border border-ink/10 bg-fog object-cover object-top" />
                  ) : (
                    <span className="text-xs text-ink-muted">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <Link href={`/admin/licenses/${r.id}`} className="font-semibold text-ink hover:text-buoy">{r.title}</Link>
                  <p className="mt-0.5 text-xs text-ink-muted">{r.issuer}</p>
                </td>
                <td className="px-4 py-3 text-xs text-ink-muted">{r.category || "—"}</td>
                <td className="px-4 py-3 text-xs text-ink-muted">{r.pages}</td>
                <td className="px-4 py-3 text-xs">{r.published ? "Yes" : "Hidden"}</td>
              </tr>
            ))}
            {!rows.length && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-sm text-ink-muted">No licences yet. Click New to add one.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      {rows.length > 1 && (
        <div className="mt-4 flex items-center gap-4">
          <button type="button" onClick={saveOrder} disabled={!dirty || busy} className="rounded-sm bg-buoy px-5 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-white hover:bg-ink transition-colors disabled:opacity-50">
            {busy ? "Saving…" : "Save order"}
          </button>
          <p role="status" aria-live="polite" className="text-sm text-ink-muted">
            {status || (dirty ? "Order changed. Click Save order to publish it." : "")}
          </p>
        </div>
      )}
    </div>
  );
}
