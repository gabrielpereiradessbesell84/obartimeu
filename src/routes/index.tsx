import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Feather,
  FolderOpen,
  PenTool,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import landscapeUrl from "@/assets/caminho-de-jerico.png";
import { Header } from "@/components/study/Brand";
import { BIBLE_BOOKS, formatReference } from "@/data/bibleCatalog";
import { getDailyDevotional } from "@/data/dailyDevotional";
import { useStudyLibrary } from "@/hooks/use-study-library";
import { getPassageText } from "@/services/bibleTextService";
import type { Study } from "@/services/studyService";

const LAST_PASSAGE_STORAGE_KEY = "obartimeu-last-passage";
const DEFAULT_NOTEBOOK_NAME = "Meu caminho de fé";

export const Route = createFileRoute("/")({
  component: LibraryHome,
});

function getStudyDrawing(study: Study): string {
  const rec = study as unknown as Record<string, unknown>;
  return typeof rec["drawingDataUrl"] === "string" ? rec["drawingDataUrl"] : "";
}

function getStudyExcerpt(study: Study): string {
  const cleanNotes =
    study.notes === "[Anotação manuscrita salva na folha]" ? "" : study.notes.trim();
  if (cleanNotes) return cleanNotes;
  if (getStudyDrawing(study)) return "Anotação manuscrita salva na folha.";
  return "Reflexão registrada no caderno de estudo.";
}

function LibraryHome() {
  const navigate = useNavigate();
  const { studies, notebooks, ready, persist } = useStudyLibrary();

  const [selectedBookId, setSelectedBookId] = useState("mc");
  const [selectedChapter, setSelectedChapter] = useState(10);
  const [verseRange, setVerseRange] = useState("46-52");

  const [activeNotebook, setActiveNotebook] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [hydratedLastPassage, setHydratedLastPassage] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [isDevotionalOpen, setIsDevotionalOpen] = useState(false);

  const dailyDevotional = useMemo(() => getDailyDevotional(), []);

  const currentBook = useMemo(
    () => BIBLE_BOOKS.find((b) => b.id === selectedBookId) ?? BIBLE_BOOKS[40]!,
    [selectedBookId],
  );

  useEffect(() => {
    if (hydratedLastPassage) return;
    setHydratedLastPassage(true);
    try {
      const raw = localStorage.getItem(LAST_PASSAGE_STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as {
        bookId?: string;
        chapter?: number;
        verseRange?: string;
      };
      if (saved.bookId) {
        const foundBook = BIBLE_BOOKS.find((b) => b.id === saved.bookId);
        if (foundBook) {
          setSelectedBookId(foundBook.id);
          const nextChapter =
            typeof saved.chapter === "number" &&
            saved.chapter >= 1 &&
            saved.chapter <= foundBook.chapters
              ? saved.chapter
              : 1;
          setSelectedChapter(nextChapter);
          setVerseRange(typeof saved.verseRange === "string" ? saved.verseRange : "");
        }
      }
    } catch {
      // Ignora falha de leitura local
    }
  }, [hydratedLastPassage]);

  function handleBookChange(nextBookId: string) {
    setSelectedBookId(nextBookId);
    setSelectedChapter(1);
    setVerseRange("");
  }

  function handleChapterChange(nextChapter: number) {
    setSelectedChapter(nextChapter);
    setVerseRange("");
  }

  async function handleOpenInNotebook() {
    const reference = formatReference(currentBook.name, selectedChapter, verseRange);
    const passageId = `${currentBook.id}-${selectedChapter}${
      verseRange ? `-${verseRange.replace(/[^a-zA-Z0-9]+/g, "-")}` : ""
    }`;

    let resolvedText = "";
    try {
      const res = await getPassageText(currentBook.id, selectedChapter, verseRange);
      resolvedText = res.text;
    } catch {
      resolvedText = "";
    }

    try {
      sessionStorage.setItem(
        "obartimeu-passage",
        JSON.stringify({
          passageId,
          bookId: currentBook.id,
          bookName: currentBook.name,
          chapter: selectedChapter,
          verseRange: verseRange.trim(),
          reference,
          text: resolvedText,
        }),
      );
    } catch {
      // Ignora falha de sessionStorage
    }

    void navigate({
      to: "/estudo",
      search: { passage: `${currentBook.id}-${selectedChapter}` },
    });
  }

  function handleConfirmDeleteStudy(studyId: string) {
    const remainingStudies = studies.filter((s) => s.id !== studyId);
    const usedNotebooks = new Set(remainingStudies.map((s) => s.notebook));
    const nextNotebooks = notebooks.filter(
      (nb) => nb === DEFAULT_NOTEBOOK_NAME || usedNotebooks.has(nb),
    );
    const ensuredNotebooks = nextNotebooks.includes(DEFAULT_NOTEBOOK_NAME)
      ? nextNotebooks
      : [DEFAULT_NOTEBOOK_NAME, ...nextNotebooks];

    persist(remainingStudies, ensuredNotebooks);
    if (activeNotebook !== "all" && !ensuredNotebooks.includes(activeNotebook)) {
      setActiveNotebook("all");
    }
    setPendingDeleteId(null);
  }

  const filteredStudies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return studies.filter((item) => {
      const matchesNotebook = activeNotebook === "all" || item.notebook === activeNotebook;
      if (!matchesNotebook) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.reference.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [studies, activeNotebook, searchQuery]);

  const selectedReferenceLabel = formatReference(
    currentBook.name,
    selectedChapter,
    verseRange,
  );

  return (
    <>
      <Header />
      <main className="page-shell">
        <section className="intro">
          <div className="intro-copy">
            <div className="eyebrow">
              <span className="short-line" />
              UM ESPAÇO PARA ENXERGAR ALÉM
            </div>
            <h1>
              Há mais <em>para ver.</em>
              <br className="desktop-break" /> Deixe a capa.
            </h1>
            <p>
              Abra a Palavra na sua Bíblia impressa ou no caderno, aquiete o coração e dê espaço a
              um novo olhar. Seu caminho de estudo começa aqui.
            </p>
            <div className="intro-note">
              <Feather size={14} />
              <span>Leia com atenção. Anote com liberdade.</span>
            </div>
          </div>

          <div className="landscape-wrap">
            <img
              src={landscapeUrl}
              alt="Paisagem bíblica com oliveira e caminho rumo à cidade"
            />
            <span
              className="landscape-caption"
              style={{ color: "var(--foreground)", fontWeight: 500 }}
            >
              À BEIRA DO CAMINHO, UM NOVO COMEÇO.
            </span>
          </div>
        </section>

        <section
          aria-labelledby="daily-devotional-heading"
          style={{
            display: "block",
            height: "auto",
            minHeight: 0,
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            padding: "16px 20px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "14px",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                flex: "1 1 320px",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: "5px",
              }}
            >
              <div
                className="eyebrow"
                style={{ margin: 0, fontSize: "10.5px", letterSpacing: "0.08em" }}
              >
                <Sparkles size={13} style={{ color: "var(--olive)", flexShrink: 0 }} />
                <span>
                  DEVOCIONAL DIÁRIO · {dailyDevotional.dateLabel.toUpperCase()} ·{" "}
                  {dailyDevotional.everydayTheme.toUpperCase()}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "8px",
                  flexWrap: "wrap",
                }}
              >
                <h2
                  id="daily-devotional-heading"
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-serif)",
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "var(--foreground)",
                    lineHeight: 1.3,
                  }}
                >
                  {dailyDevotional.title}
                </h2>
                <span
                  style={{
                    fontSize: "12.5px",
                    fontWeight: 600,
                    color: "var(--olive)",
                  }}
                >
                  · Ref.: {dailyDevotional.reference}
                </span>
              </div>

              <p
                style={{
                  margin: 0,
                  fontSize: "13.5px",
                  lineHeight: 1.5,
                  color: "var(--muted-foreground)",
                }}
              >
                {dailyDevotional.prompt}
              </p>
            </div>

            <div style={{ flex: "0 0 auto" }}>
              <button
                type="button"
                className={isDevotionalOpen ? "secondary-button" : "primary-button"}
                onClick={() => setIsDevotionalOpen((prev) => !prev)}
                aria-expanded={isDevotionalOpen}
                style={{
                  minHeight: "38px",
                  padding: "6px 14px",
                  fontSize: "12px",
                }}
              >
                {isDevotionalOpen ? (
                  <>
                    Recolher devocional <ChevronUp size={14} />
                  </>
                ) : (
                  <>
                    Abrir devocional <ChevronDown size={14} />
                  </>
                )}
              </button>
            </div>
          </div>

          {isDevotionalOpen && (
            <div
              style={{
                marginTop: "14px",
                paddingTop: "14px",
                borderTop: "1px solid var(--border)",
                display: "grid",
                gap: "12px",
              }}
            >
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "var(--olive)",
                }}
              >
                Referência: {dailyDevotional.reference}
                {dailyDevotional.secondaryReference
                  ? ` · ${dailyDevotional.secondaryReference}`
                  : ""}{" "}
                · Tema: {dailyDevotional.everydayTheme}
              </div>

              <p
                style={{
                  margin: 0,
                  fontSize: "13.5px",
                  lineHeight: 1.6,
                  color: "var(--foreground)",
                  fontWeight: 500,
                }}
              >
                {dailyDevotional.bridge}
              </p>

              {dailyDevotional.reflection.split("\n\n").map((paragraph, idx) => (
                <p
                  key={idx}
                  style={{
                    margin: 0,
                    fontSize: "14px",
                    lineHeight: 1.65,
                    color: "var(--foreground)",
                  }}
                >
                  {paragraph}
                </p>
              ))}

              <div
                style={{
                  padding: "12px 14px",
                  borderRadius: "8px",
                  border: "1px solid var(--border)",
                  background: "var(--soft-olive)",
                  fontSize: "13px",
                  lineHeight: 1.55,
                  color: "var(--foreground)",
                }}
              >
                <strong style={{ color: "var(--olive)" }}>Para o dia: </strong>
                {dailyDevotional.prayerOrAction}
              </div>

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
                <span style={{ fontSize: "12px", color: "var(--muted-foreground)" }}>
                  Leitura isolada — ao concluir, siga normalmente para o seu estudo abaixo.
                </span>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setIsDevotionalOpen(false)}
                  style={{ minHeight: "36px", padding: "4px 12px", fontSize: "12px" }}
                >
                  Concluir devocional
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="passage-card" aria-labelledby="selector-heading">
          <div className="section-label">
            <div>
              <h2 id="selector-heading">Por onde vamos caminhar?</h2>
              <p>Escolha livro, capítulo e versículo para abrir seu caderno de anotações.</p>
            </div>
            <BookOpen size={20} className="section-icon" />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
              margin: "20px 0 18px",
              alignItems: "end",
            }}
          >
            <label className="field-label">
              Livro
              <select
                value={selectedBookId}
                onChange={(e) => handleBookChange(e.target.value)}
                style={{ width: "100%", minHeight: "44px" }}
              >
                <optgroup label="Antigo Testamento">
                  {BIBLE_BOOKS.filter((b) => b.testament === "AT").map((book) => (
                    <option key={book.id} value={book.id}>
                      {book.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Novo Testamento">
                  {BIBLE_BOOKS.filter((b) => b.testament === "NT").map((book) => (
                    <option key={book.id} value={book.id}>
                      {book.name}
                    </option>
                  ))}
                </optgroup>
              </select>
            </label>

            <label className="field-label">
              Capítulo
              <select
                value={selectedChapter}
                onChange={(e) => handleChapterChange(Number(e.target.value))}
                style={{ width: "100%", minHeight: "44px" }}
              >
                {Array.from({ length: currentBook.chapters }, (_, idx) => idx + 1).map((ch) => (
                  <option key={ch} value={ch}>
                    Capítulo {ch}
                  </option>
                ))}
              </select>
            </label>

            <label className="field-label">
              Versículo ou intervalo
              <input
                type="text"
                value={verseRange}
                onChange={(e) => setVerseRange(e.target.value)}
                placeholder="Ex.: 46-52 ou livre"
                style={{ width: "100%", minHeight: "44px" }}
              />
            </label>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "14px",
              flexWrap: "wrap",
              paddingTop: "14px",
              borderTop: "1px solid var(--border)",
            }}
          >
            <div>
              <span
                style={{
                  display: "block",
                  fontSize: "9px",
                  letterSpacing: "1.1px",
                  textTransform: "uppercase",
                  color: "var(--muted-foreground)",
                }}
              >
                PASSAGEM SELECIONADA
              </span>
              <strong
                style={{
                  display: "block",
                  fontFamily: "var(--font-serif)",
                  color: "var(--olive)",
                  fontSize: "19px",
                  fontWeight: 600,
                  marginTop: "3px",
                }}
              >
                {selectedReferenceLabel}
              </strong>
            </div>

            <button
              type="button"
              className="primary-button"
              onClick={() => void handleOpenInNotebook()}
              style={{ minHeight: "42px" }}
            >
              Abrir no caderno <ArrowRight size={15} />
            </button>
          </div>

          <div className="passage-bottom">
            <span>
              <BookOpen size={13} /> 66 livros disponíveis — leve sua Bíblia impressa à mesa.
            </span>
          </div>
        </section>

        <section id="biblioteca" className="library-section" aria-labelledby="library-heading">
          <div className="library-heading">
            <div>
              <div className="eyebrow">
                <span className="short-line" />
                SEMENTES QUE FICAM
              </div>
              <h2 id="library-heading">Meus Cadernos e Anotações</h2>
              <p>Cadernos reúnem temas; cada anotação guarda um passo no caminho.</p>
            </div>

            <Link to="/estudo" className="text-button">
              <Plus size={15} /> Nova anotação
            </Link>
          </div>

          <div className="library-tools">
            <label className="search-field">
              <Search size={16} />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar referência, tag ou nota..."
              />
            </label>

            <label className="notebook-filter">
              <FolderOpen size={15} />
              <select
                value={activeNotebook}
                onChange={(e) => setActiveNotebook(e.target.value)}
                aria-label="Filtrar por caderno"
              >
                <option value="all">Todos os cadernos ({studies.length})</option>
                {notebooks.map((nb) => {
                  const count = studies.filter((s) => s.notebook === nb).length;
                  return (
                    <option key={nb} value={nb}>
                      {nb} ({count})
                    </option>
                  );
                })}
              </select>
            </label>
          </div>

          {!ready ? (
            <div className="empty-state">
              <p>Carregando seus cadernos...</p>
            </div>
          ) : filteredStudies.length === 0 ? (
            <div className="empty-state">
              <FolderOpen size={28} />
              <h3>Nenhuma anotação encontrada</h3>
              <p>
                {searchQuery || activeNotebook !== "all"
                  ? "Tente limpar o filtro ou buscar por outro termo."
                  : "Escolha uma passagem acima e registre o que a Palavra desperta em você."}
              </p>
              <Link to="/estudo" className="primary-button">
                <Feather size={16} /> Começar primeira anotação
              </Link>
            </div>
          ) : (
            <div className="study-grid">
              {filteredStudies.map((study) => {
                const drawing = getStudyDrawing(study);
                const isConfirmingDelete = pendingDeleteId === study.id;

                return (
                  <div
                    key={study.id}
                    className="study-card"
                    style={{ borderTopColor: "var(--olive)" }}
                  >
                    <Link
                      to="/estudo"
                      search={{ id: study.id }}
                      style={{ display: "flex", flexDirection: "column", flex: 1 }}
                    >
                      <div className="study-card-top" style={{ color: "var(--olive)" }}>
                        <span>
                          <BookOpen size={12} /> {study.reference}
                        </span>
                        <ArrowRight size={13} />
                      </div>
                      <h3>{study.title}</h3>
                      <p>{getStudyExcerpt(study)}</p>

                      {study.tags.length > 0 && (
                        <div className="tags">
                          {study.tags.map((tag) => (
                            <span
                              key={tag}
                              style={{ background: "var(--soft-olive)", color: "var(--olive)" }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </Link>

                    <div className="study-card-bottom">
                      <span>
                        {drawing ? <PenTool size={12} /> : <Feather size={12} />} {study.notebook}
                      </span>

                      <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                        <time>{study.date}</time>
                        {isConfirmingDelete ? (
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <button
                              type="button"
                              onClick={() => handleConfirmDeleteStudy(study.id)}
                              style={{
                                background: "var(--olive)",
                                color: "var(--primary-foreground)",
                                border: 0,
                                borderRadius: "4px",
                                padding: "3px 8px",
                                fontSize: "11px",
                              }}
                            >
                              Excluir
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingDeleteId(null)}
                              style={{
                                background: "transparent",
                                color: "var(--muted-foreground)",
                                border: "1px solid var(--border)",
                                borderRadius: "4px",
                                padding: "3px 7px",
                                fontSize: "11px",
                              }}
                            >
                              Cancelar
                            </button>
                          </span>
                        ) : (
                          <button
                            type="button"
                            aria-label={`Excluir ${study.title}`}
                            title="Excluir anotação/caderno"
                            onClick={() => setPendingDeleteId(study.id)}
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
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <blockquote className="closing-quote">
          <span
            className="quote-ornament"
            style={{ color: "var(--olive)", display: "inline-flex" }}
          >
            <Feather size={16} />
          </span>
          <blockquote>
            “Lançando sua capa para o lado, de um salto pôs-se em pé e dirigiu-se a Jesus.”
          </blockquote>
          <span>MARCOS 10:50 · PARA LER, PERCEBER E CAMINHAR</span>
        </blockquote>
      </main>
    </>
  );
}