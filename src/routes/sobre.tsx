import { useEffect, useState } from "react";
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

type BannerKind = "image" | "video";

interface StoryBanner {
  id: string;
  kind: BannerKind;
  src: string;
  alt: string;
  poster?: string;
}

const BANNERS: [StoryBanner, ...StoryBanner[]] = [
  { id: "banner-1", kind: "image", src: "/banners/banner-1", alt: "Banner 1 — obartimeu" },
  { id: "banner-2", kind: "image", src: "/banners/banner-2", alt: "Banner 2 — obartimeu" },
  { id: "banner-3", kind: "image", src: "/banners/banner-3", alt: "Banner 3 — obartimeu" },
  { id: "banner-4", kind: "image", src: "/banners/banner-4", alt: "Banner 4 — obartimeu" },
  { id: "banner-5", kind: "image", src: "/banners/banner-5", alt: "Banner 5 — obartimeu" },
  { id: "banner-6", kind: "image", src: "/banners/banner-6", alt: "Banner 6 — obartimeu" },
  {
    id: "banner-7",
    kind: "video",
    src: "/banners/banner-7.mp4",
    poster: "/banners/banner-6.jpg",
    alt: "Banner 7 — obartimeu",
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
}: {
  basePath: string;
  alt: string;
  className?: string;
}) {
  const [extIndex, setExtIndex] = useState(0);

  useEffect(() => {
    setExtIndex(0);
  }, [basePath]);

  const ext = BANNER_EXTS[extIndex] ?? ".png";

  return (
    <img
      src={`${basePath}${ext}`}
      alt={alt}
      loading="eager"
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

  const hasCheckout = FOUNDER_CHECKOUT_URL.trim().length > 0;
  const activeBanner = BANNERS[activeIndex] ?? BANNERS[0];

  useEffect(() => {
    if (!isPlaying || activeBanner.kind === "video") return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BANNERS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeBanner.kind]);

  function selectBanner(index: number) {
    const normalized = (index + BANNERS.length) % BANNERS.length;
    setActiveIndex(normalized);
  }

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#23221E] selection:bg-[#E3E7DC]">
      <Header />

      <main className="mx-auto max-w-[1020px] px-5 pt-10 pb-20 sm:px-8 sm:pt-14">
        {/* 1. Propósito direto */}
        <section className="max-w-2xl space-y-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7A7467]">
            obartimeu · Leitura bíblica e caderno
          </p>

          <h1 className="font-serif text-[32px] sm:text-[40px] leading-[1.12] tracking-[-0.015em] text-[#1D1C19]">
            Um espaço para ler a Escritura com calma e deixar a palavra criar raiz.
          </h1>

          <p className="text-[15px] leading-[1.68] text-[#57534A]">
            O <strong className="font-medium text-[#23221E]">obartimeu</strong> reúne contexto
            histórico, linha do tempo, síntese, dicionário de termos e um caderno vivo no método{" "}
            <span className="italic text-[#23221E]">Despir capa</span> — para sustentar o que a
            pressa costuma apagar.
          </p>
        </section>

        {/* 2. Banner rotativo por inteiro */}
        <section
          className="mt-10 space-y-3"
          aria-label="Banners da landing page"
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
        >
          <div className="overflow-hidden rounded-2xl border border-[#DFD8CA] bg-[#FCFBF8] shadow-[0_12px_36px_-24px_rgba(35,34,30,0.35)]">
            {activeBanner.kind === "video" ? (
              <video
                key={activeBanner.src}
                src={activeBanner.src}
                poster={activeBanner.poster}
                autoPlay
                muted
                loop
                playsInline
                aria-label={activeBanner.alt}
                className="block w-full h-auto object-cover"
              />
            ) : (
              <BannerImage
                basePath={activeBanner.src}
                alt={activeBanner.alt}
                className="block w-full h-auto object-cover"
              />
            )}
          </div>

          <div className="flex items-center justify-between gap-4 px-1">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Selecionar banner">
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

            <div className="flex items-center gap-2">
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#7A7467] mr-1">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(BANNERS.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? "Pausar rotação" : "Retomar rotação"}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D0C0] bg-[#FCFBF8] text-[#3A3730] hover:bg-[#EFEAE0] cursor-pointer"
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
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D0C0] bg-[#FCFBF8] text-[#3A3730] hover:bg-[#EFEAE0] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => selectBanner(activeIndex + 1)}
                aria-label="Próximo banner"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8D0C0] bg-[#FCFBF8] text-[#3A3730] hover:bg-[#EFEAE0] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 3. Vídeo embaixo do banner */}
        <section id="video-demo" className="mt-12 scroll-mt-24">
          <figure className="rounded-2xl border border-[#DFD8CA] bg-[#FCFBF8] p-2.5 sm:p-3 shadow-[0_12px_36px_-24px_rgba(35,34,30,0.35)]">
            <video
              src="/demo-obartimeu.mp4"
              poster="/banners/banner-1.jpg"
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