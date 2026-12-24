import React, { createContext, useContext, useEffect, useState } from "react";
import { Lock, ArrowRight, Eye, EyeOff } from "lucide-react";

const STORAGE_KEY = "obartimeu_beta_access_v1";

const EXPECTED_USER = String(import.meta.env["VITE_BETA_USER"] ?? "bartimeu")
  .trim()
  .toLowerCase();
const EXPECTED_PASS = String(import.meta.env["VITE_BETA_PASS"] ?? "2026").trim();

interface BetaAccessContextValue {
  isUnlocked: boolean;
  unlockBetaAccess: (user: string, pass: string) => boolean;
  lockBetaAccess: () => void;
}

const BetaAccessContext = createContext<BetaAccessContextValue>({
  isUnlocked: false,
  unlockBetaAccess: () => false,
  lockBetaAccess: () => {},
});

export function useBetaAccess() {
  return useContext(BetaAccessContext);
}

interface BetaAccessGateProps {
  children: React.ReactNode;
}

export function BetaAccessGate({ children }: BetaAccessGateProps) {
  const [isChecking, setIsChecking] = useState(true);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "granted") {
        setIsUnlocked(true);
      }
    } catch {
      // Ignora bloqueios de storage em modo privado
    } finally {
      setIsChecking(false);
    }
  }, []);

  function verifyAndGrant(user: string, pass: string): boolean {
    const normalizedUser = user.trim().toLowerCase();
    const normalizedPass = pass.trim();

    if (normalizedUser === EXPECTED_USER && normalizedPass === EXPECTED_PASS) {
      try {
        window.localStorage.setItem(STORAGE_KEY, "granted");
      } catch {
        // Ignora erro de storage
      }
      setErrorMsg("");
      setIsUnlocked(true);
      return true;
    }

    return false;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!verifyAndGrant(username, password)) {
      setErrorMsg("Usuário ou senha de acesso inválidos.");
    }
  }

  function lockBetaAccess() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignora erro de storage
    }
    setUsername("");
    setPassword("");
    setErrorMsg("");
    setIsUnlocked(false);
  }

  const contextValue: BetaAccessContextValue = {
    isUnlocked,
    unlockBetaAccess: verifyAndGrant,
    lockBetaAccess,
  };

  if (isChecking) {
    return (
      <div className="min-h-screen bg-[#F7F4EE] flex items-center justify-center">
        <span className="text-xs tracking-[0.18em] uppercase text-[#6E6A61]">
          Carregando espaço de estudo...
        </span>
      </div>
    );
  }

  if (isUnlocked) {
    return (
      <BetaAccessContext.Provider value={contextValue}>
        {children}
      </BetaAccessContext.Provider>
    );
  }

  return (
    <BetaAccessContext.Provider value={contextValue}>
      <div className="min-h-screen bg-[#F7F4EE] text-[#23221E] flex flex-col items-center justify-center px-4 py-10">
        <div className="w-full max-w-md bg-[#FCFBF8] border border-[#DFD8CA] rounded-2xl shadow-sm p-7 sm:p-9">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#7A7467]">
                Acesso Restrito · Testes
              </p>
              <h1 className="font-serif text-2xl sm:text-[26px] text-[#1F1E1B] mt-1">
                obartimeu
              </h1>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#F1ECE1] border border-[#E2DACB] flex items-center justify-center text-[#4F4B42]">
              <Lock className="w-4 h-4" />
            </div>
          </div>

          <p className="text-sm text-[#5C584F] leading-relaxed mb-6">
            Ambiente fechado para validação do caderno de estudo. Informe o usuário e a senha compartilhados para entrar.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="beta-user"
                className="block text-xs font-medium uppercase tracking-[0.12em] text-[#5C584F] mb-1.5"
              >
                Usuário
              </label>
              <input
                id="beta-user"
                type="text"
                autoComplete="username"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Digite o usuário"
                className="w-full rounded-xl border border-[#D8D0C0] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#23221E] placeholder:text-[#9A9386] focus:outline-none focus:border-[#5D6652]"
                required
              />
            </div>

            <div>
              <label
                htmlFor="beta-pass"
                className="block text-xs font-medium uppercase tracking-[0.12em] text-[#5C584F] mb-1.5"
              >
                Senha
              </label>
              <div className="relative">
                <input
                  id="beta-pass"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite a senha"
                  className="w-full rounded-xl border border-[#D8D0C0] bg-[#FAF8F3] px-3.5 py-2.5 pr-10 text-sm text-[#23221E] placeholder:text-[#9A9386] focus:outline-none focus:border-[#5D6652]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-[#7A7467] hover:text-[#23221E]"
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {errorMsg ? (
              <p className="text-xs text-[#9E3B33] bg-[#FBF1F0] border border-[#EBCBC8] rounded-lg px-3 py-2">
                {errorMsg}
              </p>
            ) : null}

            <button
              type="submit"
              className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#4A5340] hover:bg-[#3D4534] text-[#FCFBF8] text-sm font-medium py-3 px-4 transition-colors cursor-pointer"
            >
              <span>Entrar no caderno</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-[#ECE6DA] flex items-center justify-between text-[11px] text-[#857E71]">
            <span>Um novo olhar para a Palavra</span>
            <span>Versão de teste</span>
          </div>
        </div>
      </div>
    </BetaAccessContext.Provider>
  );
}