/**
 * Serialises JSON-LD for a <script type="application/ld+json"> tag.
 * JSON.stringify does not escape "<", so text such as "</script><script>…" coming from the
 * admin panel could close the tag and run as script. < is still valid JSON for "<".
 */
export function jsonLd(data: unknown) {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
