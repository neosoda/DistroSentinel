export function normalizeSearch(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fr");
}
export function fuzzyScore(hay: string, needle: string): number {
  const text = normalizeSearch(hay);
  const query = normalizeSearch(needle).trim();
  if (!query) return 1;
  const words = text.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  let score = 0;
  for (const term of query.split(/\s+/)) {
    if (words.includes(term)) { score += 40; continue; }
    if (words.some(word => word.startsWith(term))) { score += 25; continue; }
    if (text.includes(term)) { score += 15; continue; }
    if (term.length >= 5 && words.some(word => oneEditAway(word, term))) { score += 5; continue; }
    return 0;
  }
  return score + (text.includes(query) ? 20 : 0);
}
function oneEditAway(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a.length > b.length) return oneEditAway(b, a);
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length === b.length) i++;
    j++;
  }
  return edits + (b.length - j) <= 1;
}

export function debounce<T extends (...args: never[]) => unknown>(fn: T, ms: number) {
  let t: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

export function escapeHtml(s: string | null | undefined): string {
  return String(s ?? "").replace(/[&<>"']/g, m => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[m] as string));
}
