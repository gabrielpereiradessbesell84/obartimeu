import { useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Feather } from "lucide-react";
import { Header } from "@/components/study/Brand";

export const Route = createFileRoute("/sobre")({
  component: SobrePage,
});

const FOUNDER_CHECKOUT_URL =
  import.meta.env["VITE_ASAAS_FOUNDER_CHECKOUT_URL"] ?? "";

const BANNERS = [
  {
    tag: "01 · Contexto",
    title: "Antes de opinar, entenda o cenário",
    caption: "Quem falava, onde doía e qual era a tensão histórica daquela passagem.",
    badge: "Marcos 10 · Mateus 2",
  },
  {
    tag: "02 · Dicionário & Síntese",
    title: "O texto destravado, sem jargão",
    caption: "Termos-chave e síntese do capítulo lado a lado para você não perder o fio.",
    badge: "Leitura guiada",
  },
  {
    tag: "03 · Caderno",
    title: "Sua folha de estudo com tags",
    caption: "Escreva, organize por livro e volte meses depois achando exatamente o que anotou.",
    badge: "Rascunhos & notas",
  },
  {
    tag: "04 · Ritmo diário",
    title: "Um devocional que prepara a mesa",
    caption: "Comece o dia com um recorte curto antes de abrir o capítulo completo.",
    badge: "Sem feed infinito",
  },
];

const INCLUDED = [
  "Acesso vitalício — pagamento único, sem mensalidade",
  "Todos os cadernos, sínteses, linha do tempo e dicionário",
  "Caderno pessoal de anotações e devocional diário",
  "Novos livros e melhorias contínuas da turma fundadora",
];

function SobrePage() {
  const [showFallback, setShowFallback] = useState(false);
  const railRef = useRef<HTMLDivElement | null>(null);
  const hasCheckout = FOUNDER_CHECKOUT_URL.trim().length > 0;

  function scrollRail(direction: "prev" | "next") {
    const el = railRef.current;
    if (!el) return;
    const delta = direction === "next" ? 360 : -360;
    el.scrollBy({ left: delta, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#23221E] selection:bg-[#E3E7DC]">
      <Header />

      <main className="mx-auto max-w-[980px] px-5 pt-10 pb-20 sm:px-8 sm:pt-14">
        {/* 1. Propósito direto */}
        <section className="max-w-2xl space-y-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7A7467]">
            obartimeu · Estudo bíblico com caderno
          </p>

          <h1 className="font-serif text-[32px] sm:text-[40px] leading-[1.12] tracking-[-0.015em] text-[#1D1C19]">
            Um caderno de estudo bíblico que reúne contexto, dicionário e suas anotações.
          </h1>

          <p className="text-[15px] leading-[1.68] text-[#57534A]">
            Em vez de alternar entre Bíblia, comentário, dicionário e bloco de notas, você lê a
            passagem e escreve no mesmo lugar — no ritmo do método{" "}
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

        {/* 2. Banners com rolagem horizontal */}
        <section className="mt-12 space-y-4" aria-label="Destaques do produto">
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#7A7467]">
              O que você encontra lá dentro
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail("prev")}
                aria-label="Rolar banners para a esquerda"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8D0C0] bg-[#FCFBF8] text-[#3A3730] transition-colors hover:bg-[#EFEAE0] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail("next")}
                aria-label="Rolar banners para a direita"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8D0C0] bg-[#FCFBF8] text-[#3A3730] transition-colors hover:bg-[#EFEAE0] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {BANNERS.map((banner) => (
              <article
                key={banner.tag}
                className="w-[82%] sm:w-[340px] shrink-0 snap-start rounded-2xl border border-[#DFD8CA] bg-[#FCFBF8] p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-[#7A7467]">
                    <span className="font-medium text-[#4A5340]">{banner.tag}</span>
                    <span>{banner.badge}</span>
                  </div>
                  <h2 className="font-serif text-[21px] leading-snug text-[#1D1C19]">
                    {banner.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#57534A]">{banner.caption}</p>
                </div>

                <div className="h-px w-full bg-[#ECE6DA]" />
              </article>
            ))}
          </div>
        </section>

        {/* 3. Vídeo embaixo dos banners */}
        <section className="mt-12">
          <figure className="rounded-2xl border border-[#DFD8CA] bg-[#FCFBF8] p-2.5 sm:p-3 shadow-[0_12px_36px_-24px_rgba(35,34,30,0.35)]">
            <video
              src="/demo-obartimeu.mp4"
              poster="/demo-obartimeu-poster.jpg"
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