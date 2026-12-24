import { useEffect, useMemo, useRef, useState } from "react";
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
const MONTHLY_CHECKOUT_URL =
  import.meta.env["VITE_ASAAS_MONTHLY_CHECKOUT_URL"] ?? "";
const ANNUAL_CHECKOUT_URL =
  import.meta.env["VITE_ASAAS_ANNUAL_CHECKOUT_URL"] ?? "";

const BANNER_EXTS = [".png", ".jpg", ".webp"] as const;

interface StoryBanner {
  id: string;
  basePath: string;
  alt: string;
}

const BANNERS: [StoryBanner, ...StoryBanner[]] = [
  { id: "banner-1", basePath: "/banners/banner-1", alt: "Banner 1 — obartimeu" },
  { id: "banner-2", basePath: "/banners/banner-2", alt: "Banner 2 — obartimeu" },
  { id: "banner-3", basePath: "/banners/banner-3", alt: "Banner 3 — obartimeu" },
  { id: "banner-4", basePath: "/banners/banner-4", alt: "Banner 4 — obartimeu" },
  { id: "banner-5", basePath: "/banners/banner-5", alt: "Banner 5 — obartimeu" },
  { id: "banner-6", basePath: "/banners/banner-6", alt: "Banner 6 — obartimeu" },
];

const WISDOM_VERSE = {
  quote:
    "“Porque o Senhor dá a sabedoria, e da sua boca vem o conhecimento e o entendimento.”",
  reference: "Provérbios 2:6",
};

const MONTHLY_PRICE = 19.9;
const ANNUAL_EQUIVALENT_MONTHLY = 14.9;
const ANNUAL_TOTAL = Number((ANNUAL_EQUIVALENT_MONTHLY * 12).toFixed(2));
const FOUNDER_TOTAL = 99.9;
const FOUNDER_TOTAL_SLOTS = 100;

const INCLUDED_BASE = [
  "Contexto histórico, linha do tempo e síntese",
  "Dicionário de termos e caderno de estudos",
  "Devocional diário integrado à leitura",
];

function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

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
  const [showFallback, setShowFallback] = useState<string | null>(null);

  const touchStartXRef = useRef<number | null>(null);
  const touchDeltaXRef = useRef(0);

  // Substitua por leitura real do Supabase (ex.: contagem de fundadores confirmados)
  const founderRemainingSlots = 100;
  const founderSoldOut = founderRemainingSlots <= 0;

  const annualDiscountPct = useMemo(() => {
    const raw = ((MONTHLY_PRICE - ANNUAL_EQUIVALENT_MONTHLY) / MONTHLY_PRICE) * 100;
    return Math.round(raw);
  }, []);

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

  function handleTouchStart(e: React.TouchEvent<HTMLDivElement>) {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
    touchDeltaXRef.current = 0;
  }

  function handleTouchMove(e: React.TouchEvent<HTMLDivElement>) {
    if (touchStartXRef.current === null) return;
    const currentX = e.touches[0]?.clientX ?? touchStartXRef.current;
    touchDeltaXRef.current = currentX - touchStartXRef.current;
  }

  function handleTouchEnd() {
    const delta = touchDeltaXRef.current;
    touchStartXRef.current = null;
    touchDeltaXRef.current = 0;

    if (Math.abs(delta) < 42) return;
    if (delta < 0) {
      selectBanner(activeIndex + 1);
    } else {
      selectBanner(activeIndex - 1);
    }
  }

  function renderPlanAction(
    planKey: "founder" | "monthly" | "annual",
    label: string,
    checkoutUrl: string,
    primary?: boolean
  ) {
    const hasUrl = checkoutUrl.trim().length > 0;
    const baseClass = primary
      ? "bg-[#4A5340] text-[#FCFBF8] hover:bg-[#3B4333]"
      : "border border-[#D8D0C0] bg-[#F7F4EE] text-[#23221E] hover:bg-[#EFEAE0]";

    if (hasUrl) {
      return (
        <a
          href={checkoutUrl}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-colors ${baseClass}`}
        >
          <span>{label}</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => setShowFallback(planKey)}
        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-colors cursor-pointer ${baseClass}`}
      >
        <span>{label}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    );
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7F4EE] text-[#23221E] selection:bg-[#E3E7DC]">
      <Header />

      <main className="mx-auto max-w-[1040px] px-4 pt-9 pb-20 sm:px-8 sm:pt-14">
        {/* 1. Propósito direto */}
        <section className="max-w-2xl">
          <p
            style={{ marginBottom: "1.75rem" }}
            className="mb-7 text-[11px] font-medium uppercase tracking-[0.22em] text-[#7A7467]"
          >
            OBARTIMEU · LEITURA BÍBLICA E CADERNO DE ESTUDOS
          </p>

          <h1 className="font-serif text-[30px] sm:text-[40px] leading-[1.14] tracking-[-0.015em] text-[#1D1C19]">
            Um espaço para ler a Escritura com calma e deixar a palavra criar raiz.
          </h1>

          <p
            style={{ marginTop: "1.25rem" }}
            className="mt-5 text-[15px] leading-[1.68] text-[#57534A]"
          >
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
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="touch-pan-y overflow-hidden rounded-2xl border border-[#DFD8CA] bg-[#FCFBF8] shadow-[0_12px_36px_-24px_rgba(35,34,30,0.35)]"
          >
            <BannerImage
              basePath={activeBanner.basePath}
              alt={activeBanner.alt}
              className="block w-full h-auto object-cover select-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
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
                    className="flex h-8 items-center justify-center px-0.5 cursor-pointer"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all ${
                        active
                          ? "w-7 bg-[#4A5340]"
                          : "w-2 bg-[#D3CBB9] hover:bg-[#A79F8E]"
                      }`}
                    />
                  </button>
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
                className="flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#D8D0C0] bg-[#FCFBF8] text-[#3A3730] hover:bg-[#EFEAE0] cursor-pointer"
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
                className="flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#D8D0C0] bg-[#FCFBF8] text-[#3A3730] hover:bg-[#EFEAE0] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => selectBanner(activeIndex + 1)}
                aria-label="Próximo banner"
                className="flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#D8D0C0] bg-[#FCFBF8] text-[#3A3730] hover:bg-[#EFEAE0] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 2.5 Texto bíblico (Provérbios) entre banner e vídeo */}
        <section
          id="proverbios"
          aria-label="Passagem bíblica sobre sabedoria"
          style={{ marginTop: "3.5rem", marginBottom: "3.5rem" }}
          className="mx-auto max-w-2xl px-2 text-center"
        >
          <blockquote className="font-serif italic text-[18px] sm:text-[22px] leading-[1.6] text-[#2F2D28]">
            {WISDOM_VERSE.quote}
          </blockquote>
          <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-[#7A7467]">
            {WISDOM_VERSE.reference}
          </p>
        </section>

        {/* 3. Vídeo embaixo da passagem */}
        <section id="video-demo" className="scroll-mt-24">
          <figure className="rounded-2xl border border-[#DFD8CA] bg-[#FCFBF8] p-2 sm:p-3 shadow-[0_12px_36px_-24px_rgba(35,34,30,0.35)]">
            <video
              src="/demo-obartimeu.mp4"
              poster="/banners/banner-1.jpg"
              preload="metadata"
              autoPlay
              muted
              loop
              playsInline
              aria-label="Demonstração em vídeo do caderno de estudo obartimeu"
              className="block aspect-[4/3] sm:aspect-[16/10] w-full rounded-xl object-cover bg-[#EFEAE0]"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 px-2 pt-2.5 pb-1 text-[11.5px] text-[#7A7467]">
              <span>Prévia real: navegação entre abas, leitura e escrita no caderno</span>
              <span className="uppercase tracking-[0.14em] text-[#9A9386]">Sem áudio</span>
            </figcaption>
          </figure>
        </section>

        {/* 4. Planos */}
        <section id="planos" className="mt-20 scroll-mt-24 border-t border-[#E4DDD0] pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#4A5340]">
                Planos e acesso
              </p>
              <h2 className="mt-1 font-serif text-[28px] sm:text-[34px] leading-tight text-[#1D1C19]">
                Escolha o ritmo que cabe na sua rotina.
              </h2>
            </div>

            <Link
              to="/planos"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A5340] underline underline-offset-4 hover:text-[#23221E]"
            >
              <span>Abrir página de planos</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {/* Mensal */}
            <article
              className={`flex flex-col justify-between rounded-2xl border border-[#DFD8CA] bg-[#FCFBF8] p-6 transition-opacity ${
                founderSoldOut ? "opacity-100" : "opacity-65"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#7A7467]">
                    Acesso Mensal
                  </p>
                  {!founderSoldOut ? (
                    <span className="rounded-full border border-[#DDD5C6] bg-[#F3EFE6] px-2.5 py-0.5 text-[10.5px] font-medium text-[#7A7467]">
                      Em breve
                    </span>
                  ) : null}
                </div>

                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-serif text-3xl text-[#1D1C19]">
                    {formatBRL(MONTHLY_PRICE)}
                  </span>
                  <span className="text-xs text-[#7A7467]">/ mês</span>
                </div>
                <p className="mt-1 text-xs text-[#6E6A61]">
                  {founderSoldOut
                    ? "Cobrança recorrente, sem fidelidade."
                    : "Abertura após encerramento das 100 vagas fundadoras."}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[#2F2D28]">
                  {INCLUDED_BASE.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5340]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                {founderSoldOut ? (
                  renderPlanAction("monthly", "Assinar mensal", MONTHLY_CHECKOUT_URL)
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex w-full items-center justify-center rounded-xl border border-[#DFD8CA] bg-[#F3EFE6] px-5 py-3 text-sm font-medium text-[#8A8375] cursor-not-allowed"
                  >
                    Disponível após lote fundador
                  </button>
                )}
              </div>
            </article>

            {/* Fundador Vitalício */}
            <article
              className={`relative flex flex-col justify-between rounded-2xl p-6 transition-all ${
                founderSoldOut
                  ? "border border-[#DFD8CA] bg-[#FCFBF8] opacity-65"
                  : "border-2 border-[#4A5340] bg-[#FCFBF8] shadow-[0_14px_38px_-26px_rgba(74,83,64,0.45)]"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A5340]">
                    Acesso Fundador Vitalício
                  </p>
                  <span className="rounded-full bg-[#E8EDE2] px-2.5 py-0.5 text-[11px] font-medium text-[#3A4331]">
                    {founderSoldOut
                      ? "Esgotado"
                      : `Restam ${founderRemainingSlots}/${FOUNDER_TOTAL_SLOTS}`}
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-serif text-3xl text-[#1D1C19]">
                    {formatBRL(FOUNDER_TOTAL)}
                  </span>
                  <span className="text-xs text-[#6E6A61]">pagamento único</span>
                </div>
                <p className="mt-1 text-xs text-[#57534A]">
                  {founderSoldOut
                    ? "Lote inicial de 100 vagas encerrado."
                    : "Ativo agora. Diminui a cada assinatura confirmada."}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[#2F2D28]">
                  {INCLUDED_BASE.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5340]" />
                      <span>{item}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5340]" />
                    <span>Acesso vitalício e novos livros da turma fundadora</span>
                  </li>
                </ul>
              </div>

              <div className="mt-7">
                {founderSoldOut ? (
                  <button
                    type="button"
                    disabled
                    className="inline-flex w-full items-center justify-center rounded-xl border border-[#DFD8CA] bg-[#F3EFE6] px-5 py-3 text-sm font-medium text-[#8A8375] cursor-not-allowed"
                  >
                    Lote fundador encerrado
                  </button>
                ) : (
                  renderPlanAction(
                    "founder",
                    "Garantir Acesso Fundador",
                    FOUNDER_CHECKOUT_URL,
                    true
                  )
                )}
              </div>
            </article>

            {/* Anual */}
            <article
              className={`flex flex-col justify-between rounded-2xl border border-[#DFD8CA] bg-[#FCFBF8] p-6 transition-opacity ${
                founderSoldOut ? "opacity-100" : "opacity-65"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#7A7467]">
                    Acesso Anual
                  </p>
                  <span className="rounded-full border border-[#D8D0C0] bg-[#F4F0E8] px-2.5 py-0.5 text-[11px] font-medium text-[#4A5340]">
                    {founderSoldOut ? `${annualDiscountPct}% de economia` : "Em breve"}
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-serif text-3xl text-[#1D1C19]">
                    {formatBRL(ANNUAL_EQUIVALENT_MONTHLY)}
                  </span>
                  <span className="text-xs text-[#7A7467]">/ mês eq.</span>
                </div>
                <p className="mt-1 text-xs text-[#6E6A61]">
                  {founderSoldOut
                    ? `Pagamento único de ${formatBRL(ANNUAL_TOTAL)} por 12 meses.`
                    : `Pagamento único de ${formatBRL(ANNUAL_TOTAL)} (${annualDiscountPct}% off) após o lote fundador.`}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[#2F2D28]">
                  {INCLUDED_BASE.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5340]" />
                      <span>{item}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5340]" />
                    <span>12 meses completos sem reajuste no ciclo</span>
                  </li>
                </ul>
              </div>

              <div className="mt-7">
                {founderSoldOut ? (
                  renderPlanAction("annual", "Assinar anual", ANNUAL_CHECKOUT_URL)
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex w-full items-center justify-center rounded-xl border border-[#DFD8CA] bg-[#F3EFE6] px-5 py-3 text-sm font-medium text-[#8A8375] cursor-not-allowed"
                  >
                    Disponível após lote fundador
                  </button>
                )}
              </div>
            </article>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6E6A61]">
            {showFallback ? (
              <span>
                Checkout do plano <strong>{showFallback}</strong> ainda não configurado neste
                ambiente.
              </span>
            ) : (
              <span>Pagamentos via Asaas · Liberação vinculada ao seu acesso.</span>
            )}
            <Link to="/acesso" className="underline text-[#23221E]">
              Já sou membro → /acesso
            </Link>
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