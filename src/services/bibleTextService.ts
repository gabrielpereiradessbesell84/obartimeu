import { BIBLE_BOOKS } from "@/data/bibleCatalog";

interface RawBibleBook {
  abbrev?: string;
  name?: string;
  chapters: string[][];
}

let cachedBible: RawBibleBook[] | null = null;
let inflightPromise: Promise<RawBibleBook[]> | null = null;

function normalizeBooks(data: unknown): RawBibleBook[] {
  if (Array.isArray(data)) {
    return data as RawBibleBook[];
  }
  if (data && typeof data === "object") {
    const record = data as Record<string, unknown>;
    const booksField = record["books"];
    if (Array.isArray(booksField)) {
      return booksField as RawBibleBook[];
    }
  }
  return [];
}

async function loadBibleData(): Promise<RawBibleBook[]> {
  if (cachedBible) return cachedBible;
  if (inflightPromise) return inflightPromise;

  inflightPromise = fetch("/bible/pt-bible.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Não foi possível carregar o arquivo da Bíblia local.");
      }
      return response.json();
    })
    .then((json) => {
      const normalized = normalizeBooks(json);
      cachedBible = normalized;
      return normalized;
    })
    .finally(() => {
      inflightPromise = null;
    });

  return inflightPromise;
}

function parseVerseFilter(rangeInput: string, totalVerses: number): number[] {
  const clean = rangeInput.trim();
  if (!clean) {
    return Array.from({ length: totalVerses }, (_, i) => i + 1);
  }

  const selected = new Set<number>();
  const parts = clean.split(/[;,]+/);

  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;

    const rangeMatch = trimmed.match(/^(\d+)\s*[-–]\s*(\d+)$/);
    if (rangeMatch) {
      const start = Math.max(1, Number(rangeMatch[1]));
      const end = Math.min(totalVerses, Number(rangeMatch[2]));
      for (let v = start; v <= end; v++) {
        selected.add(v);
      }
      continue;
    }

    const single = Number(trimmed);
    if (!Number.isNaN(single) && single >= 1 && single <= totalVerses) {
      selected.add(single);
    }
  }

  return Array.from(selected).sort((a, b) => a - b);
}

export async function getPassageText(
  bookId: string,
  chapter: number,
  verseRange: string,
): Promise<{ text: string; totalVerses: number }> {
  const books = await loadBibleData();
  const bookIndex = BIBLE_BOOKS.findIndex((b) => b.id === bookId);
  const rawBook =
    books.find((b) => (b.abbrev ?? "").toLowerCase() === bookId.toLowerCase()) ??
    (bookIndex >= 0 ? books[bookIndex] : undefined);

  if (!rawBook) {
    return { text: "", totalVerses: 0 };
  }

  const chapterVerses = rawBook.chapters?.[chapter - 1] ?? [];
  const totalVerses = chapterVerses.length;
  if (!totalVerses) {
    return { text: "", totalVerses: 0 };
  }

  const verseNumbers = parseVerseFilter(verseRange, totalVerses);
  const formatted = verseNumbers
    .map((v) => `${v} ${chapterVerses[v - 1]}`)
    .join("\n\n");

  return { text: formatted, totalVerses };
}