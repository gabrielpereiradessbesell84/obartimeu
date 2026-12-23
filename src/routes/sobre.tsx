import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Feather } from "lucide-react";
import { Header } from "@/components/study/Brand";

export const Route = createFileRoute("/sobre")({
  component: SobrePage,
});

const FOUNDER_CHECKOUT_URL =
  import.meta.env["VITE_ASAAS_FOUNDER_CHECKOUT_URL"] ?? "";

const STEPS = [
  {
    n: "01",
    label: "Contexto & linha do tempo",
    text: "Antes de opinar sobre o versículo, você vê quem falava, onde doía e o que vinha antes.",
  },
  {
    n: "02",
    label: "Dicionário & síntese",
    text: "Termos-chave abertos sem jargão acadêmico, para o texto voltar a fazer sentido inteiro.",
  },
  {
    n: "03",
    label: "Caderno de caminhada",
    text: "Uma folha própria para guardar o que ficou — com tags, títulos e releitura no seu ritmo.",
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
  const hasCheckout = FOUNDER_CHECKOUT_URL.trim().length > 0;

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#23221E] selection:bg-[#E3E7DC]">
      <Header />

      <main className="mx-auto max-w-[980px] px-5 pt-10 pb-20 sm:px-8 sm:pt-14">
        {/* Abertura editorial + prévia real */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#7A7467]">
              Marcos 10:50 · Despir capa
            </p>

            <h1 className="font-serif text-[32px] sm:text-[38px] leading-[1.12] tracking-[-0.015em] text-[#1D1C19]">
              Ler a Escritura sem o peso de quem já acha que sabe tudo.
            </h1>

            <p className="text-[15px] leading-[1.68] text-[#57534A]">
              O <strong className="font-medium text-[#23221E]">obartimeu</strong> junta texto,
              contexto, dicionário e caderno de anotações numa mesa silenciosa — para você
              parar, perceber e escrever o que ficou.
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
                Entrar no caderno
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <figure className="rounded-2xl border border-[#DFD8CA] bg-[#FCFBF8] p-2.5 sm:p-3 shadow-[0_12px_36px_-24px_rgba(35,34,30,0.35)]">
              <video
                src="/demo-obartimeu.mp4"
                autoPlay
                muted
                loop
                playsInline
                aria-label="Demonstração do caderno de estudo obartimeu"
                className="block aspect-[16/10] w-full rounded-xl object-cover bg-[#EFEAE0]"
              />
              <figcaption className="flex items-center justify-between gap-3 px-2 pt-2.5 pb-1 text-[11.5px] text-[#7A7467]">
                <span>Leitura, abas de apoio e escrita no mesmo lugar</span>
                <span className="shrink-0 uppercase tracking-[0.14em] text-[#9A9386]">
                  Sem áudio
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Três movimentos do método */}
        <section className="mt-20 border-t border-[#E4DDD0] pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-8">
            <h2 className="font-serif text-2xl sm:text-[28px] text-[#1D1C19]">
              Como a mesa se organiza
            </h2>
            <p className="text-xs uppercase tracking-[0.18em] text-[#7A7467]">
              Menos abas · Mais permanência
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.n} className="space-y-2.5">
                <span className="font-serif text-sm italic text-[#6E7763]">{step.n}</span>
                <h3 className="font-serif text-[19px] text-[#1D1C19]">{step.label}</h3>
                <p className="text-sm leading-[1.65] text-[#57534A]">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Acesso Fundador */}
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