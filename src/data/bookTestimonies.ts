import { BIBLE_BOOKS } from "@/data/bibleCatalog";

const BOOK_TESTIMONIES_STORAGE_KEY = "obartimeu-book-testimonies";
const DEFAULT_AUTHOR_LABEL = "Leitor do caminho";

export interface BookTestimony {
  id: string;
  bookId: string;
  bookName: string;
  chapterOrRange?: string;
  authorId: string | null;
  authorName: string;
  isAuthenticatedAuthor: boolean;
  content: string;
  createdAt: string;
  dateLabel: string;
  isCuratedSeed?: boolean;
}

export interface CreateBookTestimonyInput {
  bookId: string;
  chapterOrRange?: string;
  content: string;
  authorName?: string;
  authenticatedUser?: {
    id: string;
    name: string;
  } | null;
}

const INITIAL_CURATED_TESTIMONIES: BookTestimony[] = [
  {
    id: "seed-mt-ana",
    bookId: "mt",
    bookName: "Mateus",
    authorId: null,
    authorName: "Ana",
    isAuthenticatedAuthor: false,
    content:
      "O livro de Mateus mudou a minha vida, me fez entender o quanto a fé pode nos mudar como indivíduos, me fez entender que o amor de Pai que Mateus procurava estava ali, materializado em Jesus.",
    createdAt: "2026-12-10T10:00:00.000Z",
    dateLabel: "10 de dez.",
    isCuratedSeed: true,
  },
  {
    id: "seed-mc-lucas",
    bookId: "mc",
    bookName: "Marcos",
    chapterOrRange: "10:46-52",
    authorId: null,
    authorName: "Lucas",
    isAuthenticatedAuthor: false,
    content:
      "Lendo Marcos com calma, percebi o quanto eu segurava preocupações antigas como se fossem proteção. Quando parei em Bartimeu deixando a capa para trás, entendi que dar o próximo passo exige soltar o que pesa.",
    createdAt: "2026-12-11T14:30:00.000Z",
    dateLabel: "11 de dez.",
    isCuratedSeed: true,
  },
  {
    id: "seed-sl-helena",
    bookId: "sl",
    bookName: "Salmos",
    chapterOrRange: "23",
    authorId: null,
    authorName: "Helena",
    isAuthenticatedAuthor: false,
    content:
      "Num período de muita ansiedade com decisões em casa e no trabalho, voltar aos Salmos todos os dias desacelerou meus pensamentos e me ensinou a orar com sinceridade em vez de esconder o cansaço.",
    createdAt: "2026-12-12T08:15:00.000Z",
    dateLabel: "12 de dez.",
    isCuratedSeed: true,
  },
  {
    id: "seed-rm-rafael",
    bookId: "rm",
    bookName: "Romanos",
    chapterOrRange: "8",
    authorId: null,
    authorName: "Rafael",
    isAuthenticatedAuthor: false,
    content:
      "Estudar Romanos tirou de mim o peso de tentar provar valor o tempo inteiro. Compreender a graça na prática trouxe paz para recomeçar sem culpa e caminhar com mais constância.",
    createdAt: "2026-12-13T19:00:00.000Z",
    dateLabel: "13 de dez.",
    isCuratedSeed: true,
  },
];

function formatDateLabel(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
  }).format(date);
}

function readStoredTestimonies(): BookTestimony[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(BOOK_TESTIMONIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is BookTestimony => {
      if (!item || typeof item !== "object") return false;
      const rec = item as Record<string, unknown>;
      return (
        typeof rec["id"] === "string" &&
        typeof rec["bookId"] === "string" &&
        typeof rec["bookName"] === "string" &&
        typeof rec["authorName"] === "string" &&
        typeof rec["content"] === "string" &&
        typeof rec["createdAt"] === "string"
      );
    });
  } catch {
    return [];
  }
}

function writeStoredTestimonies(items: BookTestimony[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      BOOK_TESTIMONIES_STORAGE_KEY,
      JSON.stringify(items),
    );
  } catch {
    // Ignora falha de armazenamento local
  }
}

export function getAllBookTestimonies(): BookTestimony[] {
  const stored = readStoredTestimonies();
  const seenIds = new Set(stored.map((item) => item.id));
  const curated = INITIAL_CURATED_TESTIMONIES.filter(
    (seed) => !seenIds.has(seed.id),
  );
  return [...stored, ...curated].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
}

export function getTestimoniesForBook(bookId: string): BookTestimony[] {
  return getAllBookTestimonies().filter((item) => item.bookId === bookId);
}

export function addBookTestimony(
  input: CreateBookTestimonyInput,
): BookTestimony {
  const cleanContent = input.content.trim();
  if (!cleanContent) {
    throw new Error("Escreva seu testemunho antes de compartilhar.");
  }

  const book = BIBLE_BOOKS.find((b) => b.id === input.bookId);
  const bookName = book?.name ?? input.bookId.toUpperCase();

  const authUser = input.authenticatedUser;
  const resolvedAuthorId = authUser?.id?.trim() ? authUser.id.trim() : null;
  const isAuthenticatedAuthor = Boolean(resolvedAuthorId);
  const resolvedAuthorName = isAuthenticatedAuthor
    ? authUser!.name.trim() || DEFAULT_AUTHOR_LABEL
    : input.authorName?.trim() || DEFAULT_AUTHOR_LABEL;

  const cleanChapterOrRange = input.chapterOrRange?.trim() || undefined;
  const now = new Date();

  const newEntry: BookTestimony = {
    id: `testimony-${input.bookId}-${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
    bookId: input.bookId,
    bookName,
    ...(cleanChapterOrRange ? { chapterOrRange: cleanChapterOrRange } : {}),
    authorId: resolvedAuthorId,
    authorName: resolvedAuthorName,
    isAuthenticatedAuthor,
    content: cleanContent,
    createdAt: now.toISOString(),
    dateLabel: formatDateLabel(now),
    isCuratedSeed: false,
  };

  const currentStored = readStoredTestimonies();
  writeStoredTestimonies([newEntry, ...currentStored]);

  return newEntry;
}

export function removeBookTestimony(
  testimonyId: string,
  currentUserId?: string | null,
): boolean {
  const currentStored = readStoredTestimonies();
  const target = currentStored.find((item) => item.id === testimonyId);
  if (!target) return false;

  if (
    target.isAuthenticatedAuthor &&
    target.authorId &&
    currentUserId &&
    target.authorId !== currentUserId
  ) {
    return false;
  }

  const nextStored = currentStored.filter((item) => item.id !== testimonyId);
  writeStoredTestimonies(nextStored);
  return true;
}

/**
 * Migra testemunhos criados antes do login para o perfil autenticado
 * quando o usuário criar conta ou entrar pela primeira vez no mesmo navegador.
 */
export function claimAnonymousTestimoniesForUser(user: {
  id: string;
  name: string;
}): number {
  const currentStored = readStoredTestimonies();
  let updatedCount = 0;

  const claimed = currentStored.map((item) => {
    if (item.authorId === null && !item.isCuratedSeed) {
      updatedCount += 1;
      return {
        ...item,
        authorId: user.id,
        authorName: user.name.trim() || item.authorName,
        isAuthenticatedAuthor: true,
      };
    }
    return item;
  });

  if (updatedCount > 0) {
    writeStoredTestimonies(claimed);
  }

  return updatedCount;
}