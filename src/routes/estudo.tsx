import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  ExternalLink,
  Feather,
  FilePlus2,
  FolderPlus,
  ListChecks,
  MapPin,
  Maximize2,
  MessageSquareHeart,
  Minimize2,
  Play,
  Search,
  Send,
  Share2,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import landscapeUrl from "@/assets/caminho-de-jerico.png";
import { Header } from "@/components/study/Brand";
import { BIBLE_BOOKS, formatReference } from "@/data/bibleCatalog";
import {
  findDictionaryEntriesForPassage,
  type BiblicalDictionaryItem,
} from "@/data/biblicalDictionary";
import {
  getVideosForPassage,
  type BibleProjectVideoItem,
} from "@/data/bibleProjectVideos";
import {
  getBookCoverUrl,
  getBookPurchaseLink,
  getBooksForBibleBook,
  type RecommendedBook,
} from "@/data/bookLibrary";
import {
  addBookTestimony,
  getTestimoniesForBook,
  removeBookTestimony,
  type BookTestimony,
} from "@/data/bookTestimonies";
import {
  getReadingRecommendationsForBook,
  type ReadingRecommendation,
} from "@/data/bookStudyResources";
import { buildPassageContextAnalysis } from "@/data/passageContext";
import { useStudyLibrary } from "@/hooks/use-study-library";
import { getPassageText } from "@/services/bibleTextService";
import type { Study } from "@/services/studyService";

const LAST_PASSAGE_STORAGE_KEY = "obartimeu-last-passage";

type FocusMode = "balanced" | "reading" | "writing";

export const Route = createFileRoute("/estudo")({
  validateSearch: z.object({
    id: z.string().optional(),
    passage: z.string().optional(),
  }),
  component: StudyNotebook,
});

interface SessionPassage {
  passageId?: string;
  bookId?: string;
  bookName?: string;
  chapter?: number;
  verseRange?: string;
  reference?: string;
  text?: string;
}

interface AnnotationPage {
  id: string;
  mode: "type";
  text: string;
  drawingDataUrl: string;
}

function createEmptyPage(index = 1): AnnotationPage {
  return {
    id: `page-${index}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    mode: "type",
    text: "",
    drawingDataUrl: "",
  };
}

function parseReferenceInfo(
  reference: string,
  fallbackBookId = "mc",
  fallbackChapter = 10,
): {
  bookId: string;
  chapter: number;
  verseRange: string;
} {
  const normRef = reference.toLowerCase().trim();
  const matchedBook =
    BIBLE_BOOKS.find((b) => normRef.startsWith(`${b.name.toLowerCase()} `)) ??
    BIBLE_BOOKS.find((b) => normRef.startsWith(b.name.toLowerCase())) ??
    BIBLE_BOOKS.find((b) => b.id === fallbackBookId) ??
    BIBLE_BOOKS[40]!;

  const rest = normRef.slice(matchedBook.name.length).trim();
  const chapterMatch = rest.match(/^(\d+)(?::(.+))?$/);
  const parsedChapter = chapterMatch ? Number(chapterMatch[1]) : fallbackChapter;
  const clampedChapter =
    parsedChapter >= 1 && parsedChapter <= matchedBook.chapters ? parsedChapter : 1;
  const parsedRange = chapterMatch?.[2]?.trim() ?? "";

  return {
    bookId: matchedBook.id,
    chapter: clampedChapter,
    verseRange: parsedRange,
  };
}

function parsePassageParam(passageParam?: string): {
  bookId: string;
  bookName: string;
  chapter: number;
  reference: string;
} | null {
  if (!passageParam) return null;
  const lastDash = passageParam.lastIndexOf("-");
  if (lastDash <= 0) return null;
  const bookId = passageParam.slice(0, lastDash);
  const chapter = Number(passageParam.slice(lastDash + 1));
  if (!bookId || Number.isNaN(chapter) || chapter < 1) return null;
  const book = BIBLE_BOOKS.find((b) => b.id === bookId);
  const bookName = book?.name ?? bookId.toUpperCase();
  return {
    bookId,
    bookName,
    chapter,
    reference: `${bookName} ${chapter}`,
  };
}

function getStudyRecordFields(found: Study): {
  subtitle: string;
  verses: string[];
  cleanNotes: string;
  pages: AnnotationPage[];
} {
  const rec = found as unknown as Record<string, unknown>;
  const rawSubtitle = typeof rec["subtitle"] === "string" ? rec["subtitle"] : "";
  const cleanNotes =
    found.notes === "[Anotação manuscrita salva na folha]" ? "" : found.notes;

  const rawPages = Array.isArray(rec["pages"]) ? rec["pages"] : [];
  const normalizedPages: AnnotationPage[] =
    rawPages.length > 0
      ? rawPages.map((p, idx) => {
          const item = (p ?? {}) as Record<string, unknown>;
          return {
            id: typeof item["id"] === "string" ? item["id"] : `page-${idx + 1}`,
            mode: "type",
            text: typeof item["text"] === "string" ? item["text"] : "",
            drawingDataUrl: "",
          };
        })
      : [
          {
            id: "page-1",
            mode: "type",
            text: cleanNotes,
            drawingDataUrl: "",
          },
        ];

  const rawVerses = Array.isArray(rec["verses"])
    ? (rec["verses"] as unknown[]).filter((v): v is string => typeof v === "string")
    : [];

  if (rawVerses.length > 0) {
    return {
      subtitle: rawSubtitle || "Passagem de estudo",
      verses: rawVerses,
      cleanNotes,
      pages: normalizedPages,
    };
  }

  const fallbackText =
    typeof rec["passageText"] === "string"
      ? rec["passageText"]
      : typeof rec["text"] === "string"
        ? rec["text"]
        : "";

  const splitVerses = fallbackText
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return {
    subtitle: rawSubtitle || "Passagem de estudo",
    verses: splitVerses,
    cleanNotes,
    pages: normalizedPages,
  };
}

function BookCoverThumbnail({ book }: { book: RecommendedBook }) {
  const [imageFailed, setImageFailed] = useState(false);
  const coverSrc = getBookCoverUrl(book);

  if (!coverSrc || imageFailed) {
    return (
      <div
        aria-hidden="true"
        style={{
          width: "62px",
          height: "90px",
          borderRadius: "6px",
          border: "1px solid var(--border)",
          background: "var(--soft-olive)",
          color: "var(--olive)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <BookMarked size={20} />
      </div>
    );
  }

  return (
    <div
      style={{
        width: "62px",
        height: "90px",
        borderRadius: "6px",
        border: "1px solid var(--border)",
        background: "var(--card)",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      <img
        src={coverSrc}
        alt={`Capa do livro ${book.title}`}
        loading="lazy"
        decoding="async"
        onError={() => setImageFailed(true)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          display: "block",
        }}
      />
    </div>
  );
}

function StudyNotebook() {
  const { id, passage } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { studies, notebooks, ready, persist } = useStudyLibrary();

  const [title, setTitle] = useState("");
  const [activeBookId, setActiveBookId] = useState("mc");
  const [activeChapter, setActiveChapter] = useState(10);
  const [activeVerseRange, setActiveVerseRange] = useState("46-52");
  const [selectedVerse, setSelectedVerse] = useState<string>("all");
  const [chapterVersePreset, setChapterVersePreset] = useState<string>("all");
  const [customRangeInput, setCustomRangeInput] = useState<string>("");
  const [chapterVerseCount, setChapterVerseCount] = useState<number>(0);

  const [reference, setReference] = useState("Marcos 10:46–52");
  const [subtitle, setSubtitle] = useState("Passagem selecionada para estudo");
  const [verses, setVerses] = useState<string[]>([]);
  const [notebook, setNotebook] = useState("Meu caminho de fé");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");

  const [pages, setPages] = useState<AnnotationPage[]>(() => [createEmptyPage(1)]);
  const [activePageIndex, setActivePageIndex] = useState(0);

  const [focusMode, setFocusMode] = useState<FocusMode>("balanced");
  const [showTimeline, setShowTimeline] = useState(true);
  const [creatingNotebook, setCreatingNotebook] = useState(false);
  const [newNotebookName, setNewNotebookName] = useState("");
  const [supportTab, setSupportTab] = useState<
    "context" | "dictionary" | "summary" | "testimonies" | "library"
  >("context");
  const [dictionaryQuery, setDictionaryQuery] = useState("");

  const [bookTestimonies, setBookTestimonies] = useState<BookTestimony[]>([]);
  const [testimonyAuthorName, setTestimonyAuthorName] = useState("");
  const [testimonyExcerptRef, setTestimonyExcerptRef] = useState("");
  const [testimonyContent, setTestimonyContent] = useState("");
  const [testimonyError, setTestimonyError] = useState("");

  const [savedNotice, setSavedNotice] = useState("");
  const [loadedKey, setLoadedKey] = useState("");

  const currentBook = BIBLE_BOOKS.find((b) => b.id === activeBookId) ?? BIBLE_BOOKS[40]!;
  const bookRecommendations = getReadingRecommendationsForBook(activeBookId);
  const passageVideos = getVideosForPassage(activeBookId, activeChapter);
  const { specific: specificBooks, general: generalBooks } =
    getBooksForBibleBook(activeBookId);
  const totalLibraryMatches = specificBooks.length + generalBooks.length;

  const safePageIndex = Math.min(activePageIndex, Math.max(pages.length - 1, 0));
  const currentPage = pages[safePageIndex] ?? pages[0]!;
  const isSecondaryPage = safePageIndex >= 1;

  useEffect(() => {
    setBookTestimonies(getTestimoniesForBook(activeBookId));
  }, [activeBookId]);

  useEffect(() => {
    try {
      localStorage.setItem(
        LAST_PASSAGE_STORAGE_KEY,
        JSON.stringify({
          bookId: activeBookId,
          chapter: activeChapter,
          verseRange: activeVerseRange,
        }),
      );
    } catch {
      // Ignora erro de armazenamento
    }
  }, [activeBookId, activeChapter, activeVerseRange]);

  useEffect(() => {
    if (!ready) return;

    if (id) {
      const key = `id:${id}`;
      if (loadedKey === key) return;
      const found = studies.find((s) => s.id === id) ?? studies[0];
      if (!found) return;
      const recordFields = getStudyRecordFields(found);
      const parsedRef = parseReferenceInfo(found.reference, "mt", 1);

      setTitle(found.title);
      setActiveBookId(parsedRef.bookId);
      setActiveChapter(parsedRef.chapter);
      setActiveVerseRange(parsedRef.verseRange);
      setSelectedVerse(/^\d+$/.test(parsedRef.verseRange) ? parsedRef.verseRange : "all");
      setChapterVersePreset(parsedRef.verseRange ? "custom" : "all");
      setCustomRangeInput(parsedRef.verseRange);
      setReference(found.reference);
      setSubtitle(recordFields.subtitle);
      setVerses(recordFields.verses);
      setChapterVerseCount(recordFields.verses.length);
      setNotebook(found.notebook);
      setTags(found.tags);
      setPages(recordFields.pages);
      setActivePageIndex(0);
      setLoadedKey(key);
      return;
    }

    const key = `passage:${passage ?? "session"}`;
    if (loadedKey === key) return;

    let sessionData: SessionPassage | null = null;
    try {
      const raw = sessionStorage.getItem("obartimeu-passage");
      if (raw) {
        sessionData = JSON.parse(raw) as SessionPassage;
      }
    } catch {
      sessionData = null;
    }

    const parsedParam = parsePassageParam(passage);
    const resolvedRef = sessionData?.reference || parsedParam?.reference || "Marcos 10:46–52";
    const resolvedInfo = parseReferenceInfo(
      resolvedRef,
      sessionData?.bookId || parsedParam?.bookId || "mc",
      sessionData?.chapter || parsedParam?.chapter || 10,
    );
    const resolvedRange = sessionData?.verseRange ?? resolvedInfo.verseRange;
    const resolvedTitle = `Estudo em ${resolvedInfo.bookId === "mt" ? "Mateus" : resolvedRef}`;
    const rawText = (sessionData?.text ?? "").trim();

    setTitle(resolvedTitle);
    setActiveBookId(resolvedInfo.bookId);
    setActiveChapter(resolvedInfo.chapter);
    setActiveVerseRange(resolvedRange);
    setSelectedVerse(/^\d+$/.test(resolvedRange) ? resolvedRange : "all");
    setChapterVersePreset(resolvedRange ? "custom" : "all");
    setCustomRangeInput(resolvedRange);
    setReference(resolvedRef);
    setSubtitle(
      resolvedRange ? `Versículo(s) ${resolvedRange}` : "Leitura e reflexão bíblica",
    );
    setNotebook(notebooks[0] ?? "Meu caminho de fé");
    setTags([]);
    setPages([createEmptyPage(1)]);
    setActivePageIndex(0);
    setLoadedKey(key);

    if (rawText) {
      const parsedVerses = rawText
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);
      setVerses(parsedVerses);
      void getPassageText(resolvedInfo.bookId, resolvedInfo.chapter, "").then((fullRes) => {
        setChapterVerseCount(fullRes.totalVerses || parsedVerses.length);
      });
      return;
    }

    if (resolvedInfo.bookId && resolvedInfo.chapter) {
      void getPassageText(resolvedInfo.bookId, resolvedInfo.chapter, resolvedRange).then((res) => {
        setChapterVerseCount(res.totalVerses);
        if (res.text) {
          setVerses(
            res.text
              .split(/\n\s*\n/)
              .map((p) => p.trim())
              .filter(Boolean),
          );
        } else {
          setVerses([]);
        }
      });
    } else {
      setVerses([]);
    }
  }, [ready, id, passage, studies, notebooks, loadedKey]);

  async function applyPassageSelection(
    nextBookId: string,
    nextChapter: number,
    nextRange: string,
  ) {
    const book = BIBLE_BOOKS.find((b) => b.id === nextBookId) ?? currentBook;
    const nextRef = formatReference(book.name, nextChapter, nextRange);
    setActiveBookId(book.id);
    setActiveChapter(nextChapter);
    setActiveVerseRange(nextRange);
    setReference(nextRef);
    setSubtitle(nextRange ? `Versículo(s) ${nextRange}` : `Capítulo ${nextChapter}`);

    const [passageRes, fullChapterRes] = await Promise.all([
      getPassageText(book.id, nextChapter, nextRange),
      getPassageText(book.id, nextChapter, ""),
    ]);

    setChapterVerseCount(fullChapterRes.totalVerses || passageRes.totalVerses);
    if (passageRes.text) {
      setVerses(
        passageRes.text
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean),
      );
    } else {
      setVerses([]);
    }
  }

  async function handleStudyBookChange(nextBookId: string) {
    setSelectedVerse("all");
    setChapterVersePreset("all");
    setCustomRangeInput("");
    await applyPassageSelection(nextBookId, 1, "");
  }

  async function handleStudyChapterChange(nextChapter: number) {
    setSelectedVerse("all");
    setChapterVersePreset("all");
    setCustomRangeInput("");
    await applyPassageSelection(activeBookId, nextChapter, "");
  }

  async function handleSingleVerseChange(verseValue: string) {
    setSelectedVerse(verseValue);
    if (verseValue === "all") {
      setChapterVersePreset("all");
      setCustomRangeInput("");
      await applyPassageSelection(activeBookId, activeChapter, "");
      return;
    }
    setChapterVersePreset("custom");
    setCustomRangeInput(verseValue);
    await applyPassageSelection(activeBookId, activeChapter, verseValue);
  }

  async function handleVersePresetChange(presetValue: string) {
    setChapterVersePreset(presetValue);
    if (presetValue === "all") {
      setSelectedVerse("all");
      setCustomRangeInput("");
      await applyPassageSelection(activeBookId, activeChapter, "");
      return;
    }
    if (presetValue === "custom") {
      const rangeToUse = customRangeInput.trim() || activeVerseRange;
      await applyPassageSelection(activeBookId, activeChapter, rangeToUse);
      return;
    }
    setSelectedVerse("all");
    await applyPassageSelection(activeBookId, activeChapter, presetValue);
  }

  function updateCurrentPage(updater: (prev: AnnotationPage) => AnnotationPage) {
    setPages((prev) =>
      prev.map((p, idx) => (idx === safePageIndex ? updater(p) : p)),
    );
  }

  function handleAddPage() {
    const nextIndex = pages.length;
    setPages((prev) => [...prev, createEmptyPage(prev.length + 1)]);
    setActivePageIndex(nextIndex);
    setSavedNotice(`Página ${nextIndex + 1} adicionada ao caderno.`);
  }

  function handleRemoveCurrentPage() {
    if (pages.length <= 1) return;
    const removedNumber = safePageIndex + 1;
    const nextPages = pages.filter((_, idx) => idx !== safePageIndex);
    setPages(nextPages);
    setActivePageIndex(Math.max(0, safePageIndex - 1));
    setSavedNotice(`Página ${removedNumber} removida.`);
  }

  const joinedVerses = verses.join("\n");
  const analysis = buildPassageContextAnalysis(reference, joinedVerses);
  const dictionaryEntries = findDictionaryEntriesForPassage(
    reference,
    joinedVerses,
    dictionaryQuery,
  );

  function handleAddTag(e: React.FormEvent) {
    e.preventDefault();
    const clean = tagInput.trim().toLowerCase();
    if (!clean || tags.includes(clean)) return;
    setTags((prev) => [...prev, clean]);
    setTagInput("");
  }

  function handleRemoveTag(tagToRemove: string) {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  }

  function handleCreateNotebook(e: React.FormEvent) {
    e.preventDefault();
    const clean = newNotebookName.trim();
    if (!clean) return;
    const nextNotebooks = notebooks.includes(clean) ? notebooks : [...notebooks, clean];
    persist(studies, nextNotebooks);
    setNotebook(clean);
    setNewNotebookName("");
    setCreatingNotebook(false);
    setSavedNotice(`Caderno "${clean}" criado.`);
  }

  function handlePublishTestimony(e: React.FormEvent) {
    e.preventDefault();
    setTestimonyError("");

    try {
      addBookTestimony({
        bookId: activeBookId,
        chapterOrRange: testimonyExcerptRef,
        authorName: testimonyAuthorName,
        content: testimonyContent,
        authenticatedUser: null,
      });
      setTestimonyContent("");
      setTestimonyExcerptRef("");
      setBookTestimonies(getTestimoniesForBook(activeBookId));
      setSavedNotice(`Testemunho publicado em ${currentBook.name}.`);
    } catch (err) {
      setTestimonyError(
        err instanceof Error ? err.message : "Não foi possível publicar o testemunho.",
      );
    }
  }

  function handleDeleteTestimony(testimonyId: string) {
    const removed = removeBookTestimony(testimonyId);
    if (removed) {
      setBookTestimonies(getTestimoniesForBook(activeBookId));
      setSavedNotice(`Testemunho removido de ${currentBook.name}.`);
    }
  }

  function handleSaveStudy() {
    const today = new Date().toISOString().slice(0, 10);
    const existingIndex = id ? studies.findIndex((s) => s.id === id) : -1;
    const existingStudy = existingIndex >= 0 ? studies[existingIndex] : undefined;
    const studyId = existingStudy?.id ?? `study-${Date.now()}`;
    const resolvedPassageId =
      existingStudy?.passageId ||
      passage ||
      reference
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") ||
      "marcos-10-46-52";

    const combinedText = pages
      .map((p, idx) => {
        const trimmed = p.text.trim();
        if (!trimmed) return "";
        return pages.length > 1 ? `[Página ${idx + 1}]\n${trimmed}` : trimmed;
      })
      .filter(Boolean)
      .join("\n\n");

    const nextStudy = {
      ...(existingStudy ?? {}),
      id: studyId,
      passageId: resolvedPassageId,
      title: title.trim() || `Estudo em ${reference}`,
      reference,
      subtitle,
      verses,
      text: verses.join("\n\n"),
      notebook,
      tags,
      notes: combinedText.trim(),
      pages: pages.map((p) => ({ ...p, mode: "type" as const, drawingDataUrl: "" })),
      drawingDataUrl: "",
      writingMode: "type",
      date: existingStudy?.date ?? today,
    } as Study;

    const nextStudies =
      existingIndex >= 0
        ? studies.map((item, idx) => (idx === existingIndex ? nextStudy : item))
        : [nextStudy, ...studies];

    const nextNotebooks = notebooks.includes(notebook) ? notebooks : [...notebooks, notebook];

    try {
      persist(nextStudies, nextNotebooks);
      setLoadedKey(`id:${studyId}`);
      if (!id) {
        void navigate({
          search: { id: studyId },
          replace: true,
        });
      }
      setSavedNotice(
        pages.length > 1
          ? `Estudo com ${pages.length} páginas salvo no seu caderno.`
          : "Anotação digitada salva no seu caderno.",
      );
    } catch {
      setSavedNotice("Não foi possível salvar: espaço local do navegador cheio.");
    }
  }

  async function handleShare() {
    const studyTitle = title.trim() || `Estudo em ${reference}`;
    const pagesSummary = pages
      .map((p, idx) => {
        const body = p.text.trim();
        if (!body) return "";
        return pages.length > 1 ? `Página ${idx + 1}: ${body}` : body;
      })
      .filter(Boolean)
      .join("\n\n");

    const noteBody = pagesSummary || "Reflexão em andamento no caderno obartimeu.";
    const shareText = `${reference} — ${studyTitle}\n\n${noteBody}${
      tags.length > 0 ? `\n\nTags: ${tags.map((t) => `#${t}`).join(" ")}` : ""
    }`;

    try {
      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        await navigator.share({
          title: `${studyTitle} (${reference})`,
          text: shareText,
        });
        setSavedNotice("Estudo compartilhado com sucesso.");
        return;
      }
    } catch (err) {
      if ((err as { name?: string })?.name === "AbortError") return;
    }

    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
        setSavedNotice("Resumo do estudo copiado para compartilhar.");
        return;
      }
    } catch {
      // Fallback abaixo
    }

    setSavedNotice("Pronto para compartilhar.");
  }

  const totalInChapter = Math.max(chapterVerseCount, verses.length);
  const versePresets: { value: string; label: string }[] = [
    { value: "all", label: "Cap. inteiro" },
  ];
  for (let start = 1; start <= totalInChapter; start += 10) {
    const end = Math.min(totalInChapter, start + 9);
    if (end > start) {
      versePresets.push({ value: `${start}-${end}`, label: `v. ${start}–${end}` });
    }
  }
  versePresets.push({ value: "custom", label: "Intervalo..." });

  const selectControlStyle = {
    minHeight: "36px",
    padding: "5px 8px",
    fontSize: "13px",
    fontWeight: 400,
    minWidth: 0,
  };

  const chapterSwitcher = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        marginBottom: "12px",
        paddingBottom: "10px",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
          gap: "8px",
          alignItems: "end",
        }}
      >
        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            fontSize: "11.5px",
            fontWeight: 600,
            color: "var(--muted-foreground)",
            minWidth: 0,
          }}
        >
          <span>Livro</span>
          <select
            aria-label="Selecionar livro"
            value={activeBookId}
            onChange={(e) => void handleStudyBookChange(e.target.value)}
            style={{ ...selectControlStyle, width: "100%" }}
          >
            <optgroup label="Antigo Testamento">
              {BIBLE_BOOKS.filter((b) => b.testament === "AT").map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="Novo Testamento">
              {BIBLE_BOOKS.filter((b) => b.testament === "NT").map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </optgroup>
          </select>
        </label>

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            fontSize: "11.5px",
            fontWeight: 600,
            color: "var(--muted-foreground)",
            minWidth: 0,
          }}
        >
          <span>Cap.</span>
          <select
            aria-label="Selecionar capítulo"
            value={activeChapter}
            onChange={(e) => void handleStudyChapterChange(Number(e.target.value))}
            style={{ ...selectControlStyle, width: "100%" }}
          >
            {Array.from({ length: currentBook.chapters }, (_, i) => i + 1).map((ch) => (
              <option key={ch} value={ch}>
                {ch}
              </option>
            ))}
          </select>
        </label>

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            fontSize: "11.5px",
            fontWeight: 600,
            color: "var(--muted-foreground)",
            minWidth: 0,
          }}
        >
          <span>Vers.</span>
          <select
            aria-label="Selecionar versículo"
            value={selectedVerse}
            onChange={(e) => void handleSingleVerseChange(e.target.value)}
            style={{ ...selectControlStyle, width: "100%" }}
          >
            <option value="all">Todos</option>
            {Array.from({ length: Math.max(totalInChapter, 1) }, (_, i) => i + 1).map((vNum) => (
              <option key={vNum} value={String(vNum)}>
                v. {vNum}
              </option>
            ))}
          </select>
        </label>

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            fontSize: "11.5px",
            fontWeight: 600,
            color: "var(--muted-foreground)",
            minWidth: 0,
          }}
        >
          <span>Trecho</span>
          <select
            aria-label="Selecionar faixa de versículos"
            value={chapterVersePreset}
            onChange={(e) => void handleVersePresetChange(e.target.value)}
            style={{ ...selectControlStyle, width: "100%" }}
          >
            {versePresets.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {activeChapter < currentBook.chapters && (
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            type="button"
            className="text-button"
            onClick={() => void handleStudyChapterChange(activeChapter + 1)}
            style={{ fontSize: "12px", fontWeight: 600, padding: "2px 6px", minHeight: "28px" }}
          >
            Cap. {activeChapter + 1} →
          </button>
        </div>
      )}

      {chapterVersePreset === "custom" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void applyPassageSelection(activeBookId, activeChapter, customRangeInput.trim());
          }}
          style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}
        >
          <input
            type="text"
            value={customRangeInput}
            onChange={(e) => setCustomRangeInput(e.target.value)}
            placeholder="Ex.: 18-25 ou 1, 5, 12"
            style={{
              flex: "1 1 180px",
              minHeight: "36px",
              padding: "6px 12px",
              fontSize: "13px",
              minWidth: 0,
            }}
          />
          <button
            type="submit"
            className="secondary-button"
            style={{ minHeight: "36px", padding: "6px 14px", fontSize: "12px" }}
          >
            Aplicar
          </button>
        </form>
      )}
    </div>
  );

  const supportTabStyle = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    padding: "10px 10px",
    fontSize: "12.5px",
    whiteSpace: "nowrap" as const,
    minWidth: 0,
  };

  function renderBookCard(book: RecommendedBook) {
    const purchaseTarget = getBookPurchaseLink(book);

    return (
      <div
        key={book.id}
        style={{
          display: "flex",
          gap: "14px",
          alignItems: "flex-start",
          padding: "14px 16px",
          borderRadius: "8px",
          border: "1px solid var(--border)",
          background: "var(--background)",
          color: "inherit",
          flexWrap: "wrap",
        }}
      >
        <BookCoverThumbnail book={book} />

        <div style={{ flex: "1 1 220px", minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "10px",
              flexWrap: "wrap",
              marginBottom: "6px",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "var(--foreground)",
                  lineHeight: 1.35,
                }}
              >
                {book.title}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "var(--olive)",
                  fontWeight: 600,
                  marginTop: "2px",
                }}
              >
                {book.author} · {book.publisher}
              </div>
            </div>

            <a
              href={purchaseTarget.url}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                fontSize: "11px",
                fontWeight: 600,
                color: "var(--olive)",
                whiteSpace: "nowrap",
                padding: "5px 10px",
                borderRadius: "5px",
                border: "1px solid var(--border)",
                background: "var(--card)",
                textDecoration: "none",
              }}
            >
              {purchaseTarget.isDirectProductLink ? "Comprar" : "Buscar na editora"}{" "}
              <ExternalLink size={11} />
            </a>
          </div>

          <p
            style={{
              margin: "0 0 8px",
              fontSize: "13px",
              lineHeight: 1.55,
              color: "var(--muted-foreground)",
            }}
          >
            {book.whyRead}
          </p>

          <span
            style={{
              display: "inline-block",
              fontSize: "10.5px",
              fontWeight: 600,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: "var(--muted-foreground)",
            }}
          >
            {book.category}
          </span>
        </div>
      </div>
    );
  }

  const isReadingExpanded = focusMode === "reading";
  const isWritingExpanded = focusMode === "writing";
  const isExpandedMode = focusMode !== "balanced";

  const focusButtonBaseStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    minHeight: "34px",
    padding: "4px 10px",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer" as const,
  };

  return (
    <>
      <Header />
      <main
        className="page-shell notebook-page"
        style={
          isExpandedMode
            ? {
                maxWidth: "1280px",
              }
            : undefined
        }
      >
        <div
          className="notebook-toolbar"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <Link to="/" className="back-link">
            <ArrowLeft size={16} /> Voltar à biblioteca
          </Link>

          <div
            role="group"
            aria-label="Modo de visualização do caderno"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              aria-pressed={focusMode === "balanced"}
              onClick={() => setFocusMode("balanced")}
              style={{
                ...focusButtonBaseStyle,
                border:
                  focusMode === "balanced"
                    ? "1px solid var(--olive)"
                    : "1px solid var(--border)",
                background: focusMode === "balanced" ? "var(--soft-olive)" : "var(--card)",
                color: focusMode === "balanced" ? "var(--olive)" : "var(--foreground)",
              }}
            >
              Padrão
            </button>

            <button
              type="button"
              aria-pressed={isReadingExpanded}
              onClick={() =>
                setFocusMode((prev) => (prev === "reading" ? "balanced" : "reading"))
              }
              style={{
                ...focusButtonBaseStyle,
                border: isReadingExpanded
                  ? "1px solid var(--olive)"
                  : "1px solid var(--border)",
                background: isReadingExpanded ? "var(--soft-olive)" : "var(--card)",
                color: isReadingExpanded ? "var(--olive)" : "var(--foreground)",
              }}
            >
              <BookOpen size={13} /> Leitura ampliada
            </button>

            <button
              type="button"
              aria-pressed={isWritingExpanded}
              onClick={() =>
                setFocusMode((prev) => (prev === "writing" ? "balanced" : "writing"))
              }
              style={{
                ...focusButtonBaseStyle,
                border: isWritingExpanded
                  ? "1px solid var(--olive)"
                  : "1px solid var(--border)",
                background: isWritingExpanded ? "var(--soft-olive)" : "var(--card)",
                color: isWritingExpanded ? "var(--olive)" : "var(--foreground)",
              }}
            >
              <Feather size={13} /> Anotações ampliadas
            </button>

            {isExpandedMode && (
              <button
                type="button"
                className="text-button"
                onClick={() => setFocusMode("balanced")}
                style={{ fontSize: "12px", fontWeight: 600, padding: "4px 8px", minHeight: "34px" }}
              >
                <Minimize2 size={13} /> Sair do modo ampliado
              </button>
            )}
          </div>
        </div>

        <div className="notebook-title">
          <div className="eyebrow">DESPIR CAPA · CADERNO DE ESTUDO</div>
          <h1 style={{ fontWeight: 700 }}>Um texto. Um novo olhar.</h1>
          <p>Não tenha pressa. Há espaço para o que a Palavra desperta em você.</p>
        </div>

        {savedNotice && (
          <div className="notice" role="status">
            <span>{savedNotice}</span>
            <button type="button" aria-label="Fechar aviso" onClick={() => setSavedNotice("")}>
              <X size={15} />
            </button>
          </div>
        )}

        <div
          className="notebook-columns"
          style={{
            gridTemplateColumns:
              isReadingExpanded || isWritingExpanded
                ? "minmax(0, 1fr)"
                : "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "22px",
            alignItems: "start",
          }}
        >
          {!isWritingExpanded && (
            <aside
              className="scripture-card"
              style={{
                minWidth: 0,
                maxWidth: isReadingExpanded ? "920px" : undefined,
                width: isReadingExpanded ? "100%" : undefined,
                justifySelf: isReadingExpanded ? "center" : undefined,
              }}
            >
              <div
                className="scripture-heading"
                style={{ justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <BookOpen size={14} /> A PALAVRA NO CAMINHO
                </span>

                <button
                  type="button"
                  className="text-button"
                  onClick={() =>
                    setFocusMode((prev) => (prev === "reading" ? "balanced" : "reading"))
                  }
                  style={{ fontSize: "11.5px", fontWeight: 600, padding: "2px 6px", minHeight: "28px" }}
                >
                  {isReadingExpanded ? (
                    <>
                      <Minimize2 size={13} /> Reduzir
                    </>
                  ) : (
                    <>
                      <Maximize2 size={13} /> Ampliar leitura
                    </>
                  )}
                </button>
              </div>

              <h2 style={{ fontWeight: 700, margin: "14px 0 2px" }}>{reference}</h2>
              <h3 style={{ marginBottom: "10px" }}>{subtitle}</h3>
              {chapterSwitcher}
              <div
                className="scripture-text"
                style={{
                  maxHeight: isReadingExpanded ? "72vh" : "540px",
                  overflowY: "auto",
                  paddingRight: "8px",
                  fontSize: isReadingExpanded ? "1.08rem" : undefined,
                }}
              >
                {verses.length ? (
                  verses.map((v, i) => (
                    <p
                      key={i}
                      style={{
                        marginBottom: isReadingExpanded ? "16px" : "12px",
                        lineHeight: isReadingExpanded ? 1.82 : 1.65,
                      }}
                    >
                      {v}
                    </p>
                  ))
                ) : (
                  <p>
                    Abra <strong>{reference}</strong> na sua Bíblia impressa ao lado ou carregue o
                    texto aqui para acompanhar.
                  </p>
                )}
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  flexWrap: "wrap",
                  marginTop: "10px",
                }}
              >
                <Link to="/" className="text-button">
                  <ArrowLeft size={15} /> Trocar passagem
                </Link>

                {isReadingExpanded && (
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => setFocusMode("writing")}
                    style={{ minHeight: "34px", padding: "4px 12px", fontSize: "12px" }}
                  >
                    <Feather size={13} /> Ir para anotações ampliadas
                  </button>
                )}
              </div>
            </aside>
          )}

          {!isReadingExpanded && (
            <section
              className="writing-card"
              aria-labelledby="writing-heading"
              style={{
                minWidth: 0,
                maxWidth: isWritingExpanded ? "980px" : undefined,
                width: isWritingExpanded ? "100%" : undefined,
                justifySelf: isWritingExpanded ? "center" : undefined,
              }}
            >
              <div
                className="section-label"
                style={{ justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}
              >
                <div style={{ display: "flex", gap: "12px", alignItems: "center", minWidth: 0 }}>
                  <Feather size={20} style={{ flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <h2 id="writing-heading" style={{ fontWeight: 700 }}>
                      O que você está enxergando?
                    </h2>
                    <p>
                      {isWritingExpanded
                        ? `Modo ampliado ativo · ${reference}`
                        : "Suas palavras, suas perguntas, seu caminho."}
                    </p>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() =>
                      setFocusMode((prev) => (prev === "writing" ? "balanced" : "writing"))
                    }
                    style={{
                      minHeight: "36px",
                      padding: "6px 11px",
                      fontSize: "12px",
                      gap: "5px",
                      borderColor: isWritingExpanded ? "var(--olive)" : undefined,
                      background: isWritingExpanded ? "var(--soft-olive)" : undefined,
                      color: isWritingExpanded ? "var(--olive)" : undefined,
                    }}
                  >
                    {isWritingExpanded ? (
                      <>
                        <Minimize2 size={13} /> Modo padrão
                      </>
                    ) : (
                      <>
                        <Maximize2 size={13} /> Ampliar folha
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => void handleShare()}
                    style={{
                      minHeight: "36px",
                      padding: "6px 11px",
                      fontSize: "12px",
                      gap: "6px",
                    }}
                  >
                    <Share2 size={13} /> Compartilhar
                  </button>

                  <button
                    type="button"
                    className="primary-button"
                    onClick={handleSaveStudy}
                    style={{
                      minHeight: "36px",
                      padding: "6px 12px",
                      fontSize: "12px",
                      gap: "6px",
                    }}
                  >
                    <Check size={13} /> Salvar estudo
                  </button>
                </div>
              </div>

              <label className="field-label" style={{ fontWeight: 700 }}>
                Título do estudo
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex.: O que chama atenção neste texto"
                  style={{ fontWeight: 400 }}
                />
              </label>

              <div className="notebook-choice">
                <label className="field-label" style={{ fontWeight: 700, margin: 0 }}>
                  Guardar no caderno
                  <select
                    value={notebook}
                    onChange={(e) => setNotebook(e.target.value)}
                    style={{ height: "42px", minHeight: "42px", fontWeight: 400 }}
                  >
                    {notebooks.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setCreatingNotebook((prev) => !prev)}
                  style={{
                    height: "42px",
                    minHeight: "42px",
                    padding: "0 14px",
                    fontSize: "12px",
                    alignSelf: "end",
                  }}
                >
                  <FolderPlus size={15} /> Novo caderno
                </button>
              </div>

              {creatingNotebook && (
                <form className="create-notebook" onSubmit={handleCreateNotebook}>
                  <input
                    type="text"
                    value={newNotebookName}
                    onChange={(e) => setNewNotebookName(e.target.value)}
                    placeholder="Ex.: Evangelho de Marcos, Devocional 2026..."
                  />
                  <button type="submit" className="primary-button">
                    Criar
                  </button>
                </form>
              )}

              <div className="field-label" style={{ fontWeight: 700 }}>
                Tags
                <div className="tag-editor">
                  {tags.map((t) => (
                    <span key={t}>
                      {t}
                      <button
                        type="button"
                        aria-label={`Remover tag ${t}`}
                        onClick={() => handleRemoveTag(t)}
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                  <form onSubmit={handleAddTag} style={{ minWidth: 0, flex: 1 }}>
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      placeholder="Adicionar tag..."
                      style={{ fontWeight: 400 }}
                    />
                  </form>
                </div>
              </div>

              <div className="field-label" style={{ fontWeight: 700 }}>
                <span>Minhas anotações</span>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    flexWrap: "wrap",
                    padding: "8px 10px",
                    borderRadius: "7px",
                    border: "1px solid var(--border)",
                    background: "var(--background)",
                    fontWeight: 400,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                    {pages.map((pg, idx) => {
                      const isCurrent = idx === safePageIndex;
                      const hasContent = Boolean(pg.text.trim());
                      return (
                        <button
                          key={pg.id}
                          type="button"
                          onClick={() => setActivePageIndex(idx)}
                          style={{
                            minHeight: "34px",
                            padding: "4px 10px",
                            borderRadius: "6px",
                            fontSize: "12px",
                            fontWeight: isCurrent ? 700 : 500,
                            border: isCurrent
                              ? "1px solid var(--olive)"
                              : "1px solid var(--border)",
                            background: isCurrent ? "var(--soft-olive)" : "var(--card)",
                            color: isCurrent ? "var(--olive)" : "var(--foreground)",
                          }}
                        >
                          Pág. {idx + 1}
                          {hasContent ? " •" : ""}
                        </button>
                      );
                    })}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                    {pages.length > 1 && (
                      <button
                        type="button"
                        className="text-button"
                        onClick={handleRemoveCurrentPage}
                        style={{ fontSize: "12px", padding: "4px 6px" }}
                        title={`Remover página ${safePageIndex + 1}`}
                      >
                        <Trash2 size={13} /> Remover pág.
                      </button>
                    )}
                    <button
                      type="button"
                      className="secondary-button"
                      onClick={handleAddPage}
                      style={{
                        minHeight: "34px",
                        padding: "4px 10px",
                        fontSize: "12px",
                        gap: "5px",
                      }}
                    >
                      <FilePlus2 size={13} /> Nova página
                    </button>
                  </div>
                </div>

                <textarea
                  className="notes-input"
                  value={currentPage.text}
                  onChange={(e) => {
                    const nextValue = e.target.value;
                    updateCurrentPage((prev) => ({ ...prev, text: nextValue }));
                  }}
                  style={{
                    fontWeight: 400,
                    minHeight: isWritingExpanded
                      ? isSecondaryPage
                        ? "580px"
                        : "500px"
                      : isSecondaryPage
                        ? "440px"
                        : "360px",
                  }}
                  placeholder={
                    isSecondaryPage
                      ? `Página ${safePageIndex + 1} — Continue sua reflexão, aplicações práticas ou oração a partir desta passagem...`
                      : `Página ${safePageIndex + 1} — O que chamou sua atenção? Que perguntas surgiram? O que este texto encontra na sua vida hoje?`
                  }
                />
                <div className="writing-caption" style={{ fontWeight: 400 }}>
                  <span>
                    <Sparkles size={12} /> Página {safePageIndex + 1} de {pages.length} ·{" "}
                    {isSecondaryPage ? "Folha de continuação" : "Sua reflexão tem espaço."}
                  </span>
                  <span>{currentPage.text.length} caracteres nesta página</span>
                </div>
              </div>
            </section>
          )}
        </div>

        <section
          className="support-card"
          aria-label="Apoio ao estudo"
          style={{ width: "100%", marginTop: "24px" }}
        >
          <div
            className="support-heading"
            style={{ justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}
          >
            <div className="eyebrow" style={{ fontWeight: 700, margin: 0 }}>
              PARA APROFUNDAR O OLHAR
            </div>

            <button
              type="button"
              onClick={() => setShowTimeline((prev) => !prev)}
              aria-expanded={showTimeline}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                minHeight: "34px",
                padding: "4px 10px",
                borderRadius: "6px",
                fontSize: "12px",
                fontWeight: 600,
                border: "1px solid var(--olive)",
                background: showTimeline ? "var(--soft-olive)" : "var(--card)",
                color: "var(--olive)",
              }}
            >
              <Clock size={13} /> Linha do tempo
              {showTimeline ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>
          </div>

          {showTimeline && (
            <div
              style={{
                margin: "0 22px 18px",
                padding: "18px 16px",
                borderRadius: "10px",
                border: "1px solid var(--border)",
                background: "var(--card)",
              }}
            >
              <div
                style={{
                  textAlign: "center",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "18px",
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    color: "var(--olive)",
                  }}
                >
                  {analysis.timeline.exactMomentTitle}
                </div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "6px",
                    fontSize: "11.5px",
                    fontWeight: 600,
                    color: "var(--muted-foreground)",
                    marginTop: "4px",
                    flexWrap: "wrap",
                  }}
                >
                  <MapPin size={12} style={{ color: "var(--olive)" }} />
                  <span>{reference}</span>
                  <span>·</span>
                  <span>{analysis.timeline.timePeriodLabel}</span>
                </div>
              </div>

              <div
                style={{
                  overflowX: "auto",
                  paddingBottom: "8px",
                  marginBottom: "14px",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: `repeat(${analysis.timeline.eras.length}, minmax(136px, 1fr))`,
                    alignItems: "stretch",
                    minWidth: `${analysis.timeline.eras.length * 136}px`,
                  }}
                >
                  {analysis.timeline.eras.map((era, idx) => {
                    const isActive = era.id === analysis.timeline.activeEraId;
                    const isFirst = idx === 0;
                    const isLast = idx === analysis.timeline.eras.length - 1;

                    return (
                      <div
                        key={era.id}
                        style={{
                          display: "grid",
                          gridTemplateRows: "minmax(58px, auto) 28px minmax(42px, auto)",
                          alignItems: "center",
                          justifyItems: "center",
                          padding: "0 6px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "flex-end",
                            gap: "4px",
                            textAlign: "center",
                            paddingBottom: "6px",
                          }}
                        >
                          {isActive && (
                            <span
                              style={{
                                display: "inline-block",
                                padding: "2px 6px",
                                borderRadius: "4px",
                                background: "var(--olive)",
                                color: "var(--primary-foreground)",
                                fontSize: "8px",
                                fontWeight: 700,
                                letterSpacing: "0.05em",
                                textTransform: "uppercase",
                                lineHeight: 1.2,
                              }}
                            >
                              VOCÊ ESTÁ AQUI
                            </span>
                          )}
                          <span
                            style={{
                              fontSize: "12px",
                              lineHeight: 1.3,
                              fontWeight: isActive ? 700 : 500,
                              color: isActive ? "var(--foreground)" : "var(--muted-foreground)",
                            }}
                          >
                            {era.label}
                          </span>
                        </div>

                        <div
                          style={{
                            position: "relative",
                            width: "100%",
                            height: "28px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {!isFirst && (
                            <span
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: 0,
                                right: "50%",
                                top: "50%",
                                borderTop: "2px dotted var(--olive)",
                              }}
                            />
                          )}
                          {!isLast && (
                            <span
                              aria-hidden="true"
                              style={{
                                position: "absolute",
                                left: "50%",
                                right: 0,
                                top: "50%",
                                borderTop: "2px dotted var(--olive)",
                              }}
                            />
                          )}
                          <span
                            aria-hidden="true"
                            style={{
                              position: "relative",
                              zIndex: 1,
                              width: isActive ? "16px" : "13px",
                              height: isActive ? "16px" : "13px",
                              borderRadius: "999px",
                              background: isActive ? "var(--olive)" : "var(--soft-olive)",
                              border: "2px solid var(--olive)",
                            }}
                          />
                        </div>

                        <div
                          style={{
                            paddingTop: "6px",
                            textAlign: "center",
                            fontSize: "11px",
                            lineHeight: 1.35,
                            fontWeight: isActive ? 700 : 400,
                            color: isActive ? "var(--olive)" : "var(--muted-foreground)",
                            minHeight: "22px",
                          }}
                        >
                          {isActive ? analysis.timeline.activeSpan : ""}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                style={{
                  paddingTop: "10px",
                  borderTop: "1px solid var(--border)",
                  fontSize: "12.5px",
                  lineHeight: 1.55,
                  color: "var(--muted-foreground)",
                }}
              >
                {analysis.timeline.exactMomentNote}
              </div>
            </div>
          )}

          <div
            className="support-tabs"
            role="tablist"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
              gap: "6px",
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={supportTab === "context"}
              onClick={() => setSupportTab("context")}
              style={supportTabStyle}
            >
              <Compass size={14} style={{ flexShrink: 0 }} /> Contexto e Síntese
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={supportTab === "dictionary"}
              onClick={() => setSupportTab("dictionary")}
              style={supportTabStyle}
            >
              <BookOpen size={14} style={{ flexShrink: 0 }} /> Dicionário
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={supportTab === "summary"}
              onClick={() => setSupportTab("summary")}
              style={supportTabStyle}
            >
              <ListChecks size={14} style={{ flexShrink: 0 }} /> Resumo
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={supportTab === "testimonies"}
              onClick={() => setSupportTab("testimonies")}
              style={supportTabStyle}
            >
              <MessageSquareHeart size={14} style={{ flexShrink: 0 }} /> Testemunhos ({bookTestimonies.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={supportTab === "library"}
              onClick={() => setSupportTab("library")}
              style={supportTabStyle}
            >
              <BookMarked size={14} style={{ flexShrink: 0 }} /> Biblioteca ({totalLibraryMatches})
            </button>
          </div>

          <div className="support-content">
            {supportTab === "context" && (
              <>
                <h3 style={{ fontWeight: 700 }}>Cenário Histórico e Cultural</h3>
                <p>{analysis.historicalContext}</p>
                <h3 style={{ fontWeight: 700 }}>Conexão Literária</h3>
                <p>{analysis.literaryConnection}</p>
                <div className="synthesis-box">
                  <h3 style={{ fontWeight: 700 }}>Síntese Central</h3>
                  <p>{analysis.centralSynthesis}</p>
                </div>

                <div
                  style={{
                    marginTop: "20px",
                    paddingTop: "16px",
                    borderTop: "1px solid var(--border)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                      flexWrap: "wrap",
                      marginBottom: "10px",
                    }}
                  >
                    <h3 style={{ margin: 0, fontWeight: 700 }}>
                      Recomendações de leitura · {bookRecommendations.bookName}
                    </h3>
                  </div>

                  <p style={{ marginBottom: "12px" }}>
                    {bookRecommendations.periodSetting}
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {bookRecommendations.recommendations.map((rec: ReadingRecommendation) => {
                      const cardStyle = {
                        display: "block",
                        padding: "10px 12px",
                        borderRadius: "6px",
                        border: "1px solid var(--border)",
                        background: "var(--background)",
                        textDecoration: "none",
                        color: "inherit",
                      } as const;

                      const cardBody = (
                        <>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              gap: "8px",
                              flexWrap: "wrap",
                              fontSize: "13px",
                              marginBottom: "4px",
                            }}
                          >
                            <strong>{rec.title}</strong>
                            <span
                              style={{
                                fontSize: "11px",
                                color: "var(--muted-foreground)",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {rec.focusTag}
                              {rec.url ? " ↗" : ""}
                            </span>
                          </div>
                          <div
                            style={{
                              fontSize: "12px",
                              color: "var(--muted-foreground)",
                            }}
                          >
                            {rec.reason}
                          </div>
                        </>
                      );

                      if (rec.url) {
                        return (
                          <a
                            key={rec.id}
                            href={rec.url}
                            target="_blank"
                            rel="noreferrer"
                            style={cardStyle}
                          >
                            {cardBody}
                          </a>
                        );
                      }

                      return (
                        <div key={rec.id} style={cardStyle}>
                          {cardBody}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {passageVideos.length > 0 && (
                  <div
                    style={{
                      marginTop: "20px",
                      paddingTop: "16px",
                      borderTop: "1px solid var(--border)",
                    }}
                  >
                    <h3 style={{ marginBottom: "10px", fontWeight: 700 }}>
                      Guias e Vídeos do BibleProject · {currentBook.name}
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {passageVideos.map((vid: BibleProjectVideoItem) => (
                        <a
                          key={vid.id}
                          href={vid.url}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            padding: "10px 12px",
                            borderRadius: "6px",
                            border: "1px solid var(--border)",
                            background: "var(--background)",
                            textDecoration: "none",
                            color: "inherit",
                          }}
                        >
                          <div
                            style={{
                              position: "relative",
                              width: "72px",
                              height: "52px",
                              borderRadius: "6px",
                              overflow: "hidden",
                              border: "1px solid var(--border)",
                              flexShrink: 0,
                              background: "var(--card)",
                            }}
                          >
                            <img
                              src={landscapeUrl}
                              alt={`Capa de ${vid.title}`}
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                display: "block",
                              }}
                            />
                            <span
                              style={{
                                position: "absolute",
                                inset: 0,
                                background: "var(--olive)",
                                opacity: 0.35,
                              }}
                            />
                            <span
                              style={{
                                position: "relative",
                                zIndex: 1,
                                width: "100%",
                                height: "100%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "var(--primary-foreground)",
                                marginTop: "-52px",
                              }}
                            >
                              <Play size={16} fill="currentColor" />
                            </span>
                          </div>

                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                gap: "8px",
                                flexWrap: "wrap",
                                fontSize: "13px",
                                marginBottom: "4px",
                              }}
                            >
                              <strong>{vid.title}</strong>
                              <span
                                style={{
                                  fontSize: "11px",
                                  color: "var(--muted-foreground)",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {vid.passageScope} ↗
                              </span>
                            </div>
                            <div
                              style={{
                                fontSize: "12px",
                                color: "var(--muted-foreground)",
                              }}
                            >
                              {vid.summary}
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <p className="support-disclaimer">
                  Contexto, síntese, recomendações e guias do BibleProject por livro.
                </p>
              </>
            )}

            {supportTab === "dictionary" && (
              <>
                <div className="search-field" style={{ marginBottom: "18px" }}>
                  <Search size={16} />
                  <input
                    type="text"
                    value={dictionaryQuery}
                    onChange={(e) => setDictionaryQuery(e.target.value)}
                    placeholder="Consultar termo bíblico (ex.: graça, aliança, coração, capa)..."
                    aria-label="Consultar termo no dicionário bíblico"
                  />
                  {dictionaryQuery && (
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => setDictionaryQuery("")}
                      aria-label="Limpar busca do dicionário"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                {dictionaryEntries.length > 0 ? (
                  dictionaryEntries.map((entry: BiblicalDictionaryItem) => (
                    <div key={entry.id} className="dictionary-word">
                      <h3 style={{ fontWeight: 700 }}>{entry.term}</h3>
                      <span>{entry.original}</span>
                      <p>{entry.meaning}</p>
                    </div>
                  ))
                ) : (
                  <p>
                    Nenhum termo encontrado para “{dictionaryQuery}”. Tente outra palavra-chave
                    bíblica.
                  </p>
                )}
                <p className="support-disclaimer">
                  {dictionaryQuery
                    ? "Resultados filtrados no léxico bíblico."
                    : "Termos identificados a partir da passagem selecionada e do léxico bíblico."}
                </p>
              </>
            )}

            {supportTab === "summary" && (
              <>
                <h3 style={{ fontWeight: 700 }}>Pontos Essenciais</h3>
                <ul>
                  {analysis.summaryPoints.map((pt: string, i: number) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
                <h3 style={{ marginTop: "18px", fontWeight: 700 }}>
                  Pergunta para o Caminho
                </h3>
                <p>{analysis.reflectionQuestion}</p>
              </>
            )}

            {supportTab === "testimonies" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                <div>
                  <h3 style={{ margin: "0 0 4px", fontWeight: 700 }}>
                    Testemunhos em {currentBook.name}
                  </h3>
                  <p style={{ margin: 0, fontSize: "13px", color: "var(--muted-foreground)" }}>
                    Relatos de quem leu {currentBook.name} e compartilhou como a Palavra
                    ajudou ou transformou sua caminhada.
                  </p>
                </div>

                <form
                  onSubmit={handlePublishTestimony}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    padding: "14px",
                    borderRadius: "8px",
                    border: "1px solid var(--border)",
                    background: "var(--soft-olive)",
                  }}
                >
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
                      gap: "12px",
                    }}
                  >
                    <label className="field-label" style={{ margin: 0, fontSize: "12px" }}>
                      Seu nome (opcional por enquanto)
                      <input
                        type="text"
                        value={testimonyAuthorName}
                        onChange={(e) => setTestimonyAuthorName(e.target.value)}
                        placeholder="Ex.: Ana"
                        style={{ minHeight: "38px", fontSize: "13px", fontWeight: 400 }}
                      />
                    </label>

                    <label className="field-label" style={{ margin: 0, fontSize: "12px" }}>
                      Capítulo ou trecho (opcional)
                      <input
                        type="text"
                        value={testimonyExcerptRef}
                        onChange={(e) => setTestimonyExcerptRef(e.target.value)}
                        placeholder={`Ex.: ${currentBook.name} 5 ou geral`}
                        style={{ minHeight: "38px", fontSize: "13px", fontWeight: 400 }}
                      />
                    </label>
                  </div>

                  <label className="field-label" style={{ margin: 0, fontSize: "12px" }}>
                    Como a leitura de {currentBook.name} te ajudou ou o que mudou depois?
                    <textarea
                      value={testimonyContent}
                      onChange={(e) => setTestimonyContent(e.target.value)}
                      placeholder={`Compartilhe como a leitura de ${currentBook.name} falou com você e o que aconteceu na sua vida após essa leitura...`}
                      style={{
                        minHeight: "96px",
                        fontSize: "13px",
                        fontWeight: 400,
                        marginTop: "6px",
                      }}
                    />
                  </label>

                  {testimonyError && (
                    <p style={{ margin: 0, fontSize: "12px", color: "var(--olive)", fontWeight: 600 }}>
                      {testimonyError}
                    </p>
                  )}

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      flexWrap: "wrap",
                      paddingTop: "2px",
                    }}
                  >
                    <span style={{ fontSize: "11.5px", color: "var(--muted-foreground)" }}>
                      Vinculado a <strong>{currentBook.name}</strong> · Preparado para vincular
                      ao seu perfil ao entrar com login.
                    </span>

                    <button
                      type="submit"
                      className="primary-button"
                      style={{
                        minHeight: "38px",
                        padding: "6px 14px",
                        fontSize: "12px",
                        gap: "6px",
                      }}
                    >
                      <Send size={13} /> Publicar em {currentBook.name}
                    </button>
                  </div>
                </form>

                <div
                  style={{
                    paddingTop: "18px",
                    borderTop: "1px solid var(--border)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "var(--muted-foreground)",
                    }}
                  >
                    Relatos compartilhados em {currentBook.name} ({bookTestimonies.length})
                  </div>

                  {bookTestimonies.length > 0 ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                      {bookTestimonies.map((item) => (
                        <article
                          key={item.id}
                          style={{
                            padding: "14px 16px",
                            borderRadius: "8px",
                            border: "1px solid var(--border)",
                            background: "var(--background)",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              gap: "8px",
                              flexWrap: "wrap",
                              marginBottom: "8px",
                              fontSize: "12px",
                            }}
                          >
                            <div>
                              <strong style={{ color: "var(--olive)" }}>
                                {item.authorName}
                              </strong>
                              <span style={{ color: "var(--muted-foreground)" }}>
                                {" "}
                                · {item.bookName}
                                {item.chapterOrRange ? ` ${item.chapterOrRange}` : ""} ·{" "}
                                {item.dateLabel}
                              </span>
                            </div>

                            {!item.isCuratedSeed && (
                              <button
                                type="button"
                                onClick={() => handleDeleteTestimony(item.id)}
                                aria-label={`Remover testemunho de ${item.authorName}`}
                                style={{
                                  background: "none",
                                  border: 0,
                                  padding: "4px",
                                  color: "var(--muted-foreground)",
                                  display: "inline-flex",
                                  alignItems: "center",
                                }}
                              >
                                <Trash2 size={13} />
                              </button>
                            )}
                          </div>

                          <p
                            style={{
                              margin: 0,
                              fontSize: "13.5px",
                              lineHeight: 1.65,
                              color: "var(--foreground)",
                            }}
                          >
                            “{item.content}”
                          </p>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--muted-foreground)" }}>
                      Ainda não há testemunhos registrados para {currentBook.name}. Seja o
                      primeiro a deixar o seu relato acima.
                    </p>
                  )}
                </div>
              </div>
            )}

            {supportTab === "library" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div>
                  <h3 style={{ margin: "0 0 4px", fontWeight: 700 }}>
                    Biblioteca · Leituras para acompanhar {currentBook.name}
                  </h3>
                  <p style={{ margin: 0, fontSize: "13px", color: "var(--muted-foreground)" }}>
                    Obras selecionadas para aprofundar o estudo deste livro, com acesso direto
                    às páginas de venda.
                  </p>
                </div>

                {specificBooks.length > 0 && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: "var(--olive)",
                      }}
                    >
                      Indicados para {currentBook.name} ({specificBooks.length})
                    </div>
                    {specificBooks.map(renderBookCard)}
                  </div>
                )}

                {generalBooks.length > 0 && (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                      paddingTop: specificBooks.length > 0 ? "16px" : 0,
                      borderTop:
                        specificBooks.length > 0 ? "1px solid var(--border)" : "none",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: "var(--muted-foreground)",
                      }}
                    >
                      Obras-base para toda caminhada ({generalBooks.length})
                    </div>
                    {generalBooks.map(renderBookCard)}
                  </div>
                )}

                <p className="support-disclaimer">
                  Curadoria independente para edificação — os links levam diretamente às páginas
                  de venda.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}