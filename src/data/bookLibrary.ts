import rawBookLibraryCsv from "./bookLibrary.csv?raw";

export type BookCategory =
  | "Panorama e Contexto"
  | "Comentário e Estudo"
  | "Vida Cristã e Devoção"
  | "Teologia Bíblica";

export interface RecommendedBook {
  id: string;
  bookIds: string[];
  title: string;
  author: string;
  publisher: string;
  /** Link direto de venda do livro (ou domínio/fallback se não houver URL completa) */
  publisherDomain: string;
  category: BookCategory;
  whyRead: string;
  /** Link da imagem da capa do livro */
  purchaseUrl?: string;
  /** Campo opcional adicional de capa, se usado */
  coverUrl?: string;
}

const VALID_CATEGORIES: BookCategory[] = [
  "Panorama e Contexto",
  "Comentário e Estudo",
  "Vida Cristã e Devoção",
  "Teologia Bíblica",
];

function normalizeCategory(raw: string): BookCategory {
  const trimmed = raw.trim();
  const found = VALID_CATEGORIES.find(
    (cat) => cat.toLowerCase() === trimmed.toLowerCase(),
  );
  return found ?? "Comentário e Estudo";
}

function splitCsvLine(line: string, delimiter: string): string[] {
  const cells: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i]!;
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      cells.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function parseBookLibraryCsv(csvContent: string): RecommendedBook[] {
  const lines = csvContent
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) return [];

  const headerLine = lines[0]!;
  const delimiter =
    (headerLine.match(/;/g)?.length ?? 0) >= (headerLine.match(/,/g)?.length ?? 0)
      ? ";"
      : ",";

  const headers = splitCsvLine(headerLine, delimiter).map((h) => h.toLowerCase());
  const colIndex = (name: string) => headers.indexOf(name.toLowerCase());

  const idxId = colIndex("id");
  const idxBookIds = colIndex("bookids");
  const idxTitle = colIndex("title");
  const idxAuthor = colIndex("author");
  const idxPublisher = colIndex("publisher");
  const idxPublisherDomain = colIndex("publisherdomain");
  const idxCategory = colIndex("category");
  const idxWhyRead = colIndex("whyread");
  const idxPurchaseUrl = colIndex("purchaseurl");
  const idxCoverUrl = colIndex("coverurl");

  const books: RecommendedBook[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = splitCsvLine(lines[i]!, delimiter);
    const title = idxTitle >= 0 ? cols[idxTitle] ?? "" : "";
    const author = idxAuthor >= 0 ? cols[idxAuthor] ?? "" : "";
    if (!title || !author) continue;

    const rawId = idxId >= 0 ? cols[idxId] ?? "" : "";
    const rawBookIds = idxBookIds >= 0 ? cols[idxBookIds] ?? "" : "all";
    const publisher = idxPublisher >= 0 ? cols[idxPublisher] ?? "" : "";
    const publisherDomain =
      idxPublisherDomain >= 0 ? (cols[idxPublisherDomain] ?? "").trim() : "";
    const rawCategory = idxCategory >= 0 ? cols[idxCategory] ?? "" : "";
    const whyRead = idxWhyRead >= 0 ? cols[idxWhyRead] ?? "" : "";
    const purchaseUrl =
      idxPurchaseUrl >= 0 ? (cols[idxPurchaseUrl] ?? "").trim() : "";
    const coverUrl = idxCoverUrl >= 0 ? (cols[idxCoverUrl] ?? "").trim() : "";

    const parsedBookIds = rawBookIds
      .split(/[|,]/)
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);

    books.push({
      id: rawId || `book-${i}`,
      bookIds: parsedBookIds.length > 0 ? parsedBookIds : ["all"],
      title,
      author,
      publisher,
      publisherDomain,
      category: normalizeCategory(rawCategory),
      whyRead,
      ...(purchaseUrl ? { purchaseUrl } : {}),
      ...(coverUrl ? { coverUrl } : {}),
    });
  }

  return books;
}

export const RECOMMENDED_BOOKS: RecommendedBook[] =
  parseBookLibraryCsv(rawBookLibraryCsv);

export function getBookCoverUrl(book: RecommendedBook): string {
  return book.purchaseUrl?.trim() || book.coverUrl?.trim() || "";
}

export function getBookPurchaseLink(book: RecommendedBook): {
  url: string;
  isDirectProductLink: boolean;
} {
  const rawSaleValue = book.publisherDomain.trim();
  if (/^https?:\/\//i.test(rawSaleValue)) {
    return {
      url: rawSaleValue,
      isDirectProductLink: true,
    };
  }

  const domainPart = rawSaleValue ? `site:${rawSaleValue} ` : "";
  const query = `${domainPart}"${book.title}" ${book.author}`;
  return {
    url: `https://www.google.com/search?q=${encodeURIComponent(query)}`,
    isDirectProductLink: false,
  };
}

export function getBooksForBibleBook(bookId: string): {
  specific: RecommendedBook[];
  general: RecommendedBook[];
} {
  const specific = RECOMMENDED_BOOKS.filter((book) =>
    book.bookIds.includes(bookId),
  );
  const general = RECOMMENDED_BOOKS.filter((book) =>
    book.bookIds.includes("all"),
  );
  return { specific, general };
}