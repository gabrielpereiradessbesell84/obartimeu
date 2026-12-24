import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeOff, Feather, Lock, ShieldCheck } from "lucide-react";
import { EyeEmblem, Header } from "@/components/study/Brand";
import { useBetaAccess } from "@/components/study/BetaAccessGate";

export const Route = createFileRoute("/acesso")({
  component: AcessoPage,
});

const PASTEL_INPUT_CLASS =
  "w-full rounded-xl border border-[#D8D0C0] bg-[#F1EFE9] text-[15px] sm:text-sm text-[#1D1C19] placeholder:text-[#9A9386] transition-colors focus:border-[#4A5340] focus:bg-[#ECE8DF] focus:outline-none [&:-webkit-autofill]:[-webkit-text-fill-color:#1D1C19] [&:-webkit-autofill]:[box-shadow:0_0_0_1000px_#F1EFE9_inset] [&:-webkit-autofill:focus]:[box-shadow:0_0_0_1000px_#ECE8DF_inset]";

function AcessoPage() {
  const navigate = useNavigate();
  const { isUnlocked, unlockBetaAccess, lockBetaAccess } = useBetaAccess();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (window.location.hash === "#login") {
      document
        .getElementById("login")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const ok = unlockBetaAccess(username, password);
      if (!ok) {
        setError("Usuário ou senha de acesso inválidos.");
        return;
      }
      await navigate({ to: "/", search: {} });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-dvh overflow-x-clip bg-[#F7F4EE] text-[#23221E] selection:bg-[#E3E7DC]">
      <Header />

      <main className="mx-auto flex min-h-[calc(100dvh-84px)] max-w-[1040px] flex-col items-center justify-center px-4 py-10 sm:px-8 sm:py-14">
        <section
          id="login"
          className="w-full max-w-[540px] rounded-2xl border border-[#DFD8CA] bg-[#FCFBF8] p-6 text-center shadow-[0_14px_40px_-28px_rgba(35,34,30,0.35)] sm:p-10"
        >
          {isUnlocked ? (
            <div className="flex flex-col items-center">
              <div className="inline-flex items-center gap-3 text-[#4A5340]">
                <EyeEmblem small />
                <span className="font-serif text-[28px] sm:text-[34px] leading-none text-[#1D1C19]">
                  obartimeu
                </span>
              </div>

              <h1 className="mt-5 font-serif text-[26px] sm:text-[30px] leading-[1.2] text-[#1D1C19]">
                Seu caderno está pronto
              </h1>

              <p className="mt-3 max-w-md text-[15px] leading-[1.65] text-[#57534A]">
                Validação concluída para{" "}
                <strong className="font-medium text-[#23221E]">www.obartimeu.com.br</strong>.
                Entre direto no site ou volte para a apresentação.
              </p>

              <div className="mt-7 flex w-full flex-wrap items-center justify-center gap-3">
                <Link
                  to="/"
                  search={{}}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#4A5340] px-6 py-3.5 text-sm font-medium text-[#FCFBF8] transition-colors hover:bg-[#3B4333]"
                >
                  <span>Entrar no site</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/sobre"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl border border-[#DDD5C6] bg-[#F1EFE9] px-5 py-3.5 text-sm font-medium text-[#3A3730] transition-colors hover:bg-[#E7E2D8]"
                >
                  Voltar
                </Link>
              </div>

              <div className="mt-8 flex w-full flex-col items-center justify-center gap-2 border-t border-[#ECE6DA] pt-5 text-xs text-[#6E6A61] sm:flex-row sm:gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#4A5340]" />
                  Sessão ativa neste navegador
                </span>
                <button
                  type="button"
                  onClick={() => lockBetaAccess()}
                  className="font-medium text-[#4A5340] underline underline-offset-4 hover:text-[#23221E] cursor-pointer"
                >
                  Bloquear acesso
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="inline-flex items-center gap-3 text-[#4A5340]">
                <EyeEmblem small />
                <h1 className="font-serif text-[30px] sm:text-[36px] leading-none text-[#1D1C19]">
                  obartimeu
                </h1>
              </div>

              <p className="mt-4 max-w-md text-[15px] leading-[1.65] text-[#57534A]">
                Informe usuário e senha para abrir o site e seus cadernos.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 w-full max-w-sm space-y-4">
                <div className="text-left">
                  <label
                    htmlFor="access-user"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#7A7467]"
                  >
                    Usuário
                  </label>
                  <div className="relative mt-2">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7467]" />
                    <input
                      id="access-user"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Digite o usuário"
                      autoComplete="username"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      required
                      className={`${PASTEL_INPUT_CLASS} py-3 pl-10 pr-4`}
                    />
                  </div>
                </div>

                <div className="text-left">
                  <label
                    htmlFor="access-pass"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#7A7467]"
                  >
                    Senha
                  </label>
                  <div className="relative mt-2">
                    <input
                      id="access-pass"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Digite a senha"
                      autoComplete="current-password"
                      required
                      className={`${PASTEL_INPUT_CLASS} py-3 pl-4 pr-11`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-[#7A7467] hover:text-[#23221E] cursor-pointer"
                      aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {error ? (
                  <p role="alert" className="text-xs text-[#8F3B2E]">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#4A5340] px-6 py-3.5 text-sm font-medium text-[#FCFBF8] transition-colors hover:bg-[#3B4333] disabled:opacity-60 cursor-pointer"
                >
                  <span>{submitting ? "Validando..." : "Entrar no site"}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-6 flex items-center justify-center gap-4 text-xs text-[#6E6A61]">
                <Link to="/sobre" className="underline underline-offset-4 hover:text-[#23221E]">
                  Voltar
                </Link>
                <span>·</span>
                <Link to="/planos" className="underline underline-offset-4 hover:text-[#23221E]">
                  Ver planos
                </Link>
              </div>
            </div>
          )}
        </section>

        <footer className="mt-10 flex flex-col items-center text-center space-y-2">
          <Feather className="h-4 w-4 text-[#6E7763]" />
          <blockquote className="max-w-lg font-serif italic text-[15px] text-[#3A3730]">
            “Lançando sua capa para o lado, de um salto pôs-se em pé e dirigiu-se a Jesus.”
          </blockquote>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#857E71]">
            Marcos 10:50 · obartimeu
          </p>
        </footer>
      </main>
    </div>
  );
}