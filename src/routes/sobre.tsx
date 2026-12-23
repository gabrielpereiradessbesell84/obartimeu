import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Check,
  Feather,
  Headphones,
  Layers,
  Lock,
  NotebookPen,
  Sparkles,
} from "lucide-react";
import { Header } from "@/components/study/Brand";

export const Route = createFileRoute("/sobre")({
  component: SobrePage,
});

const FOUNDER_CHECKOUT_URL =
  import.meta.env["VITE_ASAAS_FOUNDER_CHECKOUT_URL"] ?? "#checkout-asaas";

const PILLARS = [
  {
    icon: BookOpen,
    title: "Contexto histórico e literário",
    description:
      "Entenda o cenário, os costumes e a intenção do texto antes de tirar conclusões apressadas.",
  },
  {
    icon: Layers,
    title: "Síntese e linha do tempo",
    description:
      "Enxergue a costura do capítulo com os fatos em ordem para não se perder nos detalhes.",
  },
  {
    icon: Headphones,
    title: "Dicionário de termos e leitura guiada",
    description:
      "Palavras-chave explicadas com clareza e apoio de estudo para caminhar sem ruído.",
  },
  {
    icon: NotebookPen,
    title: "Caderno próprio de anotações",
    description:
      "Guarde suas percepções, tags e rascunhos em um espaço calmo, feito para revisitar.",
  },
];

const FOUNDER_BENEFITS = [
  "Acesso vitalício ao caderno de estudo (pagamento único, sem mensalidade)",
  "Todos os livros, sínteses, dicionário de termos e linha do tempo liberados",
  "Caderno de anotações organizado por passagens e etiquetas",
  "Atualizações contínuas da plataforma incluídas para membros fundadores",
];

function SobrePage() {
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  function handleFounderCheckout(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!FOUNDER_CHECKOUT_URL || FOUNDER_CHECKOUT_URL === "#checkout-asaas") {
      e.preventDefault();
      setCheckoutNotice(true);
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#23221E]">
      <Header />

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 space-y-16">
        {/* Hero com vídeo em loop do sistema */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#6E6A61]">
              <span className="h-px w-6 bg-[#9A9386]" />
              obartimeu · Despir capa
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl leading-[1.15] text-[#1F1E1B]">
              Um novo olhar para a Palavra, sem pressa e sem ruído.
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[#5C584F]">
              Leia, perceba e caminhe com contexto, síntese, dicionário e caderno de estudo no
              mesmo lugar — pensado para quem quer profundidade de verdade.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#planos"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#4A5340] px-5 py-3 text-sm font-medium text-[#FCFBF8] transition-colors hover:bg-[#3D4534]"
              >
                <span>Garantir Acesso Fundador</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <Link
                to="/acesso"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D8D0C0] bg-[#FCFBF8] px-4 py-3 text-sm font-medium text-[#3A3730] transition-colors hover:bg-[#EFEAE0]"
              >
                <Lock className="h-4 w-4 text-[#6E6A61]" />
                <span>Já tenho acesso</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#DFD8CA] bg-[#FCFBF8] shadow-sm">
              <video
                src="/demo-obartimeu.mp4"
                autoPlay
                muted
                loop
                playsInline
                aria-label="Demonstração em vídeo do caderno de estudo do obartimeu"
                className="block h-auto w-full object-cover"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#7A7467]">
              Prévia real do ambiente de leitura, devocional, abas de apoio e caderno.
            </p>
          </div>
        </section>

        {/* Pilares */}
        <section className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7A7467]">
              Como funciona
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1F1E1B]">
              Tudo o que você precisa para estudar sem pular de aba em aba
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PILLARS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-[#E2DACB] bg-[#FCFBF8] p-6 space-y-2.5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F1ECE1] text-[#4A5340]">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="font-serif text-lg text-[#1F1E1B]">{title}</h3>
                <p className="text-sm leading-relaxed text-[#5C584F]">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Planos / Acesso Fundador */}
        <section id="planos" className="scroll-mt-24">
          <div className="mx-auto max-w-2xl rounded-3xl border border-[#D8D0C0] bg-[#FCFBF8] p-7 sm:p-10 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECE6DA] pb-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#4A5340]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Acesso Fundador
                </div>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-[#1F1E1B]">
                  Pagamento único, sem mensalidade
                </h2>
              </div>
              <span className="rounded-full border border-[#DCE2D5] bg-[#F2F5EE] px-3 py-1 text-xs font-medium text-[#4A5340]">
                Lote inicial
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#5C584F]">
              Entre agora na turma fundadora do <strong>obartimeu</strong> e garanta acesso
              contínuo ao espaço de estudo sem recorrência mensal.
            </p>

            <ul className="mt-6 space-y-3">
              {FOUNDER_BENEFITS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#2F2D28]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5340]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={FOUNDER_CHECKOUT_URL}
                onClick={handleFounderCheckout}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#4A5340] px-6 py-3.5 text-sm font-medium text-[#FCFBF8] transition-colors hover:bg-[#3D4534]"
              >
                <span>Continuar para o checkout (Asaas)</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <Link
                to="/acesso"
                className="text-center text-sm font-medium text-[#5C584F] underline-offset-4 hover:text-[#1F1E1B] hover:underline"
              >
                Entrar com acesso existente
              </Link>
            </div>

            {checkoutNotice ? (
              <p className="mt-4 rounded-xl border border-[#E2DACB] bg-[#F7F4EE] px-4 py-3 text-xs text-[#5C584F]">
                Checkout do Asaas ainda não configurado neste ambiente. Defina{" "}
                <code className="font-mono text-[#1F1E1B]">VITE_ASAAS_FOUNDER_CHECKOUT_URL</code>{" "}
                nas variáveis da Vercel para ativar o redirecionamento direto.
              </p>
            ) : null}
          </div>
        </section>

        {/* Citação final */}
        <footer className="border-t border-[#E5DEC9] pt-8 text-center">
          <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#F1ECE1] text-[#4A5340]">
            <Feather className="h-4 w-4" />
          </div>
          <blockquote className="mx-auto mt-3 max-w-xl font-serif italic text-base text-[#3A3730]">
            “Lançando sua capa para o lado, de um salto pôs-se em pé e dirigiu-se a Jesus.”
          </blockquote>
          <p className="mt-1.5 text-[11px] uppercase tracking-[0.18em] text-[#7A7467]">
            Marcos 10:50 · www.obartimeu.com.br
          </p>
        </footer>
      </main>
    </div>
  );
}