import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Feather,
  Pause,
  Play,
} from "lucide-react";
import { Header } from "@/components/study/Brand";

export const Route = createFileRoute("/sobre")({
  component: SobrePage,
});

const FOUNDER_CHECKOUT_URL =
  import.meta.env["VITE_ASAAS_FOUNDER_CHECKOUT_URL"] ?? "";

const BANNER_EXTS = [".png", ".jpg", ".webp"] as const;

interface StoryBanner {
  id: string;
  basePath: string;
  eyebrow: string;
  title: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
}

const BANNERS: [StoryBanner, ...StoryBanner[]] = [
  {
    id: "banner-1",
    basePath: "/banners/banner-1",
    eyebrow: "01 / 07 · Marcos 10:46–52",
    title: "Despir a capa e ouvir o texto",
    summary: "Contexto e leitura sem ruído para entrar na passagem com clareza.",
    ctaLabel: "Ver demonstração",
    ctaHref: "#video-demo",
  },
  {
    id: "banner-2",
    basePath: "/banners/banner-2",
    eyebrow: "02 / 07 · Mateus 5:1–2",
    title: "Contexto antes do comentário pronto",
    summary: "Quem falava, qual era o cenário e como o capítulo se costura.",
    ctaLabel: "Ver demonstração",
    ctaHref: "#video-demo",
  },
  {
    id: "banner-3",
    basePath: "/banners/banner-3",
    eyebrow: "03 / 07 · Gênesis 15:5",
    title: "Promessa na linha do tempo",
    summary: "Arco histórico para acompanhar a leitura sem perder o fio.",
    ctaLabel: "Ver demonstração",
    ctaHref: "#video-demo",
  },
  {
    id: "banner-4",
    basePath: "/banners/banner-4",
    eyebrow: "04 / 07 · 1 Samuel 17",
    title: "Proporção real da cena",
    summary: "Dicionário de termos e bastidores sem sair da página.",
    ctaLabel: "Garantir Acesso Fundador",
    ctaHref: "#planos",
  },
  {
    id: "banner-5",
    basePath: "/banners/banner-5",
    eyebrow: "05 / 07 · Ester 5",
    title: "Leitura atenta aos detalhes",
    summary: "Síntese e conexões do capítulo reunidas no mesmo caderno.",
    ctaLabel: "Garantir Acesso Fundador",
    ctaHref: "#planos",
  },
  {
    id: "banner-6",
    basePath: "/banners/banner-6",
    eyebrow: "06 / 07 · Êxodo 34",
    title: "Memória que se escreve",
    summary: "Caderno pessoal com tags para revisitar suas anotações.",
    ctaLabel: "Garantir Acesso Fundador",
    ctaHref: "#planos",
  },
  {
    id: "banner-7",
    basePath: "/banners/banner-7",
    eyebrow: "07 / 07 · Lucas 15:20",
    title: "Voltar à mesa sem pressa",
    summary: "Devocional diário e Acesso Fundador (pagamento único, sem mensalidade).",
    ctaLabel: "Ir para o checkout",
    ctaHref: "#planos",
  },
];

const INCLUDED = [
  "Acesso vitalício — pagamento único, sem mensalidade",
  "Todos os cadernos, sínteses, linha do tempo e dicionário",
  "Caderno pessoal de anotações e devocional diário",
  "Novos livros e melhorias contínuas da turma fundadora",
];

function BannerImage({
  basePath,
  alt,
  className,
  loading,
}: {
  basePath: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
}) {
  const [extIndex, setExtIndex] = useState(0);

  useEffect(() => {
    setExtIndex(0);
  }, [basePath]);

  const ext = BANNER_EXTS[extIndex] ?? ".png";
  const src = `${basePath}${ext}`;

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => {
        setExtIndex((prev) => (prev + 1 < BANNER_EXTS.length ? prev + 1 : prev));
      }}
      className={className}
    />
  );
}

function SobrePage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showFallback, setShowFallback] = useState(false);
  const railRef = useRef<HTMLDivElement | null>(null);

  const hasCheckout = FOUNDER_CHECKOUT_URL.trim().length > 0;
  const activeBanner = BANNERS[activeIndex] ?? BANNERS[0];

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
        </section>

        {/* 2. Carrossel rotativo: banner-1 a banner-7 */}
        <section
          className="mt-12 space-y-4"
          aria-label="Banners da landing page"
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
        >
          <div className="overflow-hidden rounded-2xl border border-[#DFD8CA] bg-[#FCFBF8] shadow-[0_12px_36px_-24px_rgba(35,34,30,0.35)]">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-6 bg-[#F2EDE2] flex items-center justify-center p-4 border-b md:border-b-0 md:border-r border-[#E6DFD1]">
                <BannerImage
                  basePath={activeBanner.basePath}
                  alt={activeBanner.title}
                  loading="eager"
                  className="max-h-[380px] w-full rounded-lg object-contain"
                />
              </div>

              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#4A5340]">
                    {activeBanner.eyebrow}
                  </p>

                  <h2 className="font-serif text-2xl sm:text-[28px] leading-snug text-[#1D1C19]">
                    {activeBanner.title}
                  </h2>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#57534A]">
                    {activeBanner.summary}
                  </p>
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
                            aria-label={`Ver ${banner.id}`}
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

          {/* Trilho de miniaturas banner-1 a banner-7 */}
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
                    className={`shrink-0 snap-start w-[150px] rounded-xl border p-2 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "border-[#4A5340] bg-[#FCFBF8]"
                        : "border-[#E2DACB] bg-[#FAF8F3] hover:border-[#B9B09E]"
                    }`}
                  >
                    <div className="h-20 w-full overflow-hidden rounded-lg bg-[#EFEAE0]">
                      <BannerImage
                        basePath={banner.basePath}
                        alt={banner.id}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] font-medium text-[#1D1C19] truncate">
                      {banner.id}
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
              poster="/banners/banner-1.png"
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