import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Feather,
  Layers,
  NotebookPen,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { Header } from "@/components/study/Brand";

export const Route = createFileRoute("/sobre")({
  component: SobrePage,
});

const FOUNDER_CHECKOUT_URL =
  import.meta.env["VITE_ASAAS_FOUNDER_CHECKOUT_URL"] ?? "";

type BannerKind = "engraving" | "tool" | "offer";

interface ProductBanner {
  id: string;
  kind: BannerKind;
  eyebrow: string;
  title: string;
  summary: string;
  proof: string;
  ctaLabel: string;
  ctaHref: string;
  image?: string;
  icon?: typeof BookOpen;
  previewLines?: { label: string; value: string }[];
}

const BANNERS: ProductBanner[] = [
  {
    id: "bartimeu",
    kind: "engraving",
    eyebrow: "01 · Despir capa · Marcos 10:46–52",
    title: "Um caderno para ler a Escritura sem ruído",
    summary:
      "A gravura lembra o convite; o sistema entrega o chão para você não depender de comentário pronto.",
    proof: "Leitura + contexto + caderno no mesmo lugar",
    ctaLabel: "Ver como funciona",
    ctaHref: "#video-demo",
    image: "/banners/bartimeu-marcos-10.jpg",
  },
  {
    id: "contexto-sintese",
    kind: "tool",
    eyebrow: "02 · Contexto, Síntese & Linha do Tempo",
    title: "Entenda o capítulo inteiro antes de tirar conclusão",
    summary:
      "Veja quem falava, qual era a tensão histórica e a ordem dos fatos sem alternar entre 4 abas.",
    proof: "Elimina o salto entre Bíblia, cronologia e resumo",
    ctaLabel: "Ver na demonstração",
    ctaHref: "#video-demo",
    icon: Compass,
    previewLines: [
      { label: "Linha do tempo", value: "Eventos em sequência" },
      { label: "Contexto", value: "Cenário histórico e literário" },
      { label: "Síntese", value: "Costura central da passagem" },
    ],
  },
  {
    id: "dicionario",
    kind: "tool",
    eyebrow: "03 · Dicionário de Termos",
    title: "Palavras-chave abertas no meio da leitura",
    summary:
      "Consulte sentidos e nuances sem sair do capítulo nem cair em explicações rasas de rede social.",
    proof: "Consulta rápida sem quebrar o foco",
    ctaLabel: "Garantir Acesso Fundador",
    ctaHref: "#planos",
    icon: BookOpen,
    previewLines: [
      { label: "Termos", value: "Definições objetivas" },
      { label: "Uso no texto", value: "Ligação direta ao trecho" },
      { label: "Ritmo", value: "Sem abrir nova janela" },
    ],
  },
  {
    id: "caderno",
    kind: "tool",
    eyebrow: "04 · Caderno & Etiquetas",
    title: "Suas anotações organizadas por livro e tema",
    summary:
      "Escreva títulos, aplique tags e revisite rascunhos meses depois sem perder o que você percebeu.",
    proof: "Histórico que cresce com você",
    ctaLabel: "Garantir Acesso Fundador",
    ctaHref: "#planos",
    icon: NotebookPen,
    previewLines: [
      { label: "Cadernos", value: "Separados por estudo" },
      { label: "Tags", value: "Busca rápida por assunto" },
      { label: "Edição", value: "Rascunhos sempre à mão" },
    ],
  },
  {
    id: "devocional",
    kind: "tool",
    eyebrow: "05 · Devocional & Biblioteca",
    title: "Constância diária sem feed infinito",
    summary:
      "Abra o recorte do dia, avance para o texto completo e mantenha sua biblioteca de estudos no mesmo eixo.",
    proof: "Foco em permanência, não em notificação",
    ctaLabel: "Garantir Acesso Fundador",
    ctaHref: "#planos",
    icon: Layers,
    previewLines: [
      { label: "Devocional", value: "Ponto de partida diário" },
      { label: "Biblioteca", value: "Cadernos e testemunhos" },
      { label: "Experiência", value: "Desktop e mobile limpos" },
    ],
  },
  {
    id: "fundador",
    kind: "offer",
    eyebrow: "06 · Acesso Fundador",
    title: "Pagamento único. Sem mensalidade.",
    summary:
      "Entre na turma inicial do obartimeu com todos os recursos liberados e atualizações contínuas incluídas.",
    proof: "Sem cobrança recorrente",
    ctaLabel: "Ir para o checkout",
    ctaHref: "#planos",
    icon: Sparkles,
    previewLines: [
      { label: "Modelo", value: "Pagamento único" },
      { label: "Recorrência", value: "R$ 0 / mês" },
      { label: "Ativação", value: "Via Asaas + /acesso" },
    ],
  },
];

const INCLUDED = [
  "Acesso vitalício — pagamento único, sem mensalidade",
  "Todos os cadernos, sínteses, linha do tempo e dicionário",
  "Caderno pessoal de anotações e devocional diário",
  "Novos livros e melhorias contínuas da turma fundadora",
];

function SobrePage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showFallback, setShowFallback] = useState(false);
  const railRef = useRef<HTMLDivElement | null>(null);

  const hasCheckout = FOUNDER_CHECKOUT_URL.trim().length > 0;
  const activeBanner: ProductBanner = BANNERS[activeIndex] ?? BANNERS[0]!;
  const ActiveIcon = activeBanner.icon ?? BookOpen;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BANNERS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  function selectBanner(index: number) {
    const normalized = (index + BANNERS.length) % BANNERS.length;
    setActiveIndex(normalized);
  }

  function scrollRail(direction: "prev" | "next") {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === "next" ? 280 : -280, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#23221E] selection:bg-[#E3E7DC]">
      <Header />

      <main className="mx-auto max-w-[1020px] px-5 pt-10 pb-20 sm:px-8 sm:pt-14">
        {/* 1. Propósito direto */}
        <section className="max-w-2xl space-y-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7A7467]">
            obartimeu · Estudo bíblico com caderno
          </p>

          <h1 className="font-serif text-[32px] sm:text-[40px] leading-[1.12] tracking-[-0.015em] text-[#1D1C19]">
            Leia, entenda o contexto e anote no mesmo caderno — sem pular de aba.
          </h1>

          <p className="text-[15px] leading-[1.68] text-[#57534A]">
            O <strong className="font-medium text-[#23221E]">obartimeu</strong> reúne texto, linha
            do tempo, síntese, dicionário de termos e caderno de anotações no método{" "}
            <span className="italic text-[#23221E]">Despir capa</span>.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#planos"
              className="inline-flex items-center gap-2 rounded-full bg-[#4A5340] px-6 py-3 text-sm font-medium text-[#FCFBF8] transition-colors hover:bg-[#3B4333]"
            >
              <span>Acesso Fundador</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <Link
              to="/acesso"
              className="text-sm font-medium text-[#57534A] underline decoration-[#C8C0B0] underline-offset-4 transition-colors hover:text-[#1D1C19]"
            >
              Já tenho acesso
            </Link>
          </div>
        </section>

        {/* 2. Banner rotativo: 1 gravura + restantes focados nas ferramentas */}
        <section
          className="mt-12 space-y-4"
          aria-label="Destaques do produto"
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
        >
          <div className="overflow-hidden rounded-2xl border border-[#DFD8CA] bg-[#FCFBF8] shadow-[0_12px_36px_-24px_rgba(35,34,30,0.35)]">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 bg-[#F2EDE2] flex items-center justify-center p-5 border-b md:border-b-0 md:border-r border-[#E6DFD1]">
                {activeBanner.kind === "engraving" && activeBanner.image ? (
                  <img
                    src={activeBanner.image}
                    alt={activeBanner.title}
                    className="max-h-[320px] w-full rounded-lg object-contain"
                  />
                ) : (
                  <div className="w-full rounded-xl border border-[#DDD5C6] bg-[#FCFBF8] p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#EEF1EA] text-[#4A5340]">
                        <ActiveIcon className="h-4 w-4" />
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#7A7467]">
                        {activeBanner.kind === "offer" ? "Oferta" : "Ferramenta"}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {(activeBanner.previewLines ?? []).map((row) => (
                        <div
                          key={row.label}
                          className="flex items-center justify-between gap-3 rounded-lg border border-[#ECE6DA] bg-[#FAF8F3] px-3 py-2 text-xs"
                        >
                          <span className="text-[#6E6A61]">{row.label}</span>
                          <span className="font-medium text-[#1D1C19]">{row.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-[#7A7467]">
                    <span className="font-medium text-[#4A5340]">{activeBanner.eyebrow}</span>
                    <span>
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(BANNERS.length).padStart(2, "0")}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-[28px] leading-snug text-[#1D1C19]">
                    {activeBanner.title}
                  </h2>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#57534A]">
                    {activeBanner.summary}
                  </p>

                  <p className="text-xs font-medium text-[#4A5340]">{activeBanner.proof}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#ECE6DA]">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={activeBanner.ctaHref}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D1C19] underline decoration-[#4A5340] underline-offset-4 hover:text-[#4A5340]"
                    >
                      <span>{activeBanner.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>

                    <div
                      className="flex items-center gap-1.5"
                      role="tablist"
                      aria-label="Selecionar banner"
                    >
                      {BANNERS.map((banner, idx) => {
                        const active = idx === activeIndex;
                        return (
                          <button
                            key={banner.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            aria-label={`Ver ${banner.eyebrow}`}
                            onClick={() => selectBanner(idx)}
                            className={`h-2 rounded-full transition-all cursor-pointer ${
                              active
                                ? "w-7 bg-[#4A5340]"
                                : "w-2 bg-[#D3CBB9] hover:bg-[#A79F8E]"
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      aria-label={isPlaying ? "Pausar rotação" : "Retomar rotação"}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D0C0] bg-[#F7F4EE] text-[#3A3730] hover:bg-[#EFEAE0] cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => selectBanner(activeIndex - 1)}
                      aria-label="Banner anterior"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D0C0] bg-[#F7F4EE] text-[#3A3730] hover:bg-[#EFEAE0] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => selectBanner(activeIndex + 1)}
                      aria-label="Próximo banner"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D0C0] bg-[#F7F4EE] text-[#3A3730] hover:bg-[#EFEAE0] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trilho rolável para saltar entre os banners */}
          <div className="relative">
            <div
              ref={railRef}
              className="flex gap-3 overflow-x-auto pb-1 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {BANNERS.map((banner, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={banner.id}
                    type="button"
                    onClick={() => selectBanner(idx)}
                    className={`shrink-0 snap-start w-[180px] rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "border-[#4A5340] bg-[#FCFBF8]"
                        : "border-[#E2DACB] bg-[#FAF8F3] hover:border-[#B9B09E]"
                    }`}
                  >
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#7A7467]">
                      {banner.kind === "engraving"
                        ? "Gravura"
                        : banner.kind === "offer"
                          ? "Fundador"
                          : "Ferramenta"}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#1D1C19] truncate">
                      {banner.title}
                    </p>
                  </button>
                );
              })}
            </div>
            <div className="mt-2 flex justify-end gap-2 md:hidden">
              <button
                type="button"
                onClick={() => scrollRail("prev")}
                className="rounded-full border border-[#D8D0C0] px-3 py-1 text-xs text-[#4B473F]"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollRail("next")}
                className="rounded-full border border-[#D8D0C0] px-3 py-1 text-xs text-[#4B473F]"
              >
                →
              </button>
            </div>
          </div>
        </section>

        {/* 3. Vídeo embaixo dos banners */}
        <section id="video-demo" className="mt-14 scroll-mt-24">
          <figure className="rounded-2xl border border-[#DFD8CA] bg-[#FCFBF8] p-2.5 sm:p-3 shadow-[0_12px_36px_-24px_rgba(35,34,30,0.35)]">
            <video
              src="/demo-obartimeu.mp4"
              poster="/banners/bartimeu-marcos-10.jpg"
              autoPlay
              muted
              loop
              playsInline
              aria-label="Demonstração em vídeo do caderno de estudo obartimeu"
              className="block aspect-[16/10] w-full rounded-xl object-cover bg-[#EFEAE0]"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 px-2 pt-2.5 pb-1 text-[11.5px] text-[#7A7467]">
              <span>Prévia real: navegação entre abas, leitura e escrita no caderno</span>
              <span className="uppercase tracking-[0.14em] text-[#9A9386]">Sem áudio</span>
            </figcaption>
          </figure>
        </section>

        {/* 4. Acesso Fundador */}
        <section id="planos" className="mt-20 scroll-mt-24 border-t border-[#E4DDD0] pt-14">
          <div className="mx-auto max-w-[620px] rounded-2xl border border-[#D8D0C0] bg-[#FCFBF8] p-7 sm:p-10">
            <div className="flex items-baseline justify-between gap-4 border-b border-[#ECE6DA] pb-5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#4A5340]">
                  Acesso Fundador
                </p>
                <h2 className="mt-1 font-serif text-[28px] leading-tight text-[#1D1C19]">
                  Uma vez só. Sem mensalidade.
                </h2>
              </div>
              <span className="text-xs text-[#7A7467] shrink-0">Turma inicial</span>
            </div>

            <ul className="mt-6 space-y-3">
              {INCLUDED.map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm text-[#2F2D28]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5340]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              {hasCheckout ? (
                <a
                  href={FOUNDER_CHECKOUT_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#4A5340] px-6 py-3.5 text-sm font-medium text-[#FCFBF8] transition-colors hover:bg-[#3B4333]"
                >
                  <span>Garantir vaga no Asaas</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowFallback(true)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#4A5340] px-6 py-3.5 text-sm font-medium text-[#FCFBF8] transition-colors hover:bg-[#3B4333] cursor-pointer"
                >
                  <span>Garantir Acesso Fundador</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}

              <Link
                to="/acesso"
                className="inline-flex items-center justify-center rounded-xl border border-[#DDD5C6] px-5 py-3.5 text-sm font-medium text-[#4B473F] transition-colors hover:bg-[#F3EFE6]"
              >
                Já sou membro
              </Link>
            </div>

            {showFallback && !hasCheckout ? (
              <p className="mt-4 text-xs leading-relaxed text-[#6E6A61]">
                O link do Asaas ainda está em preparação para este ambiente. Se você já recebeu
                convite de teste, entre por{" "}
                <Link to="/acesso" className="underline text-[#23221E]">
                  /acesso
                </Link>
                .
              </p>
            ) : null}
          </div>
        </section>

        {/* Encerramento */}
        <footer className="mt-20 flex flex-col items-center text-center space-y-2.5">
          <Feather className="h-4 w-4 text-[#6E7763]" />
          <blockquote className="max-w-lg font-serif italic text-[15px] text-[#3A3730]">
            “Lançando sua capa para o lado, de um salto pôs-se em pé e dirigiu-se a Jesus.”
          </blockquote>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#857E71]">
            Marcos 10:50 · www.obartimeu.com.br
          </p>
        </footer>
      </main>
    </div>
  );
}