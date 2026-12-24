import { Link } from "@tanstack/react-router";
import { Feather, LogIn, LogOut } from "lucide-react";
import { useBetaAccess } from "./BetaAccessGate";

export function EyeEmblem({ small = false }: { small?: boolean }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={small ? "eye-emblem small shrink-0" : "eye-emblem shrink-0"}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={small ? "hatch-small" : "hatch"}
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <path d="M0 0V5" strokeWidth="1" />
        </pattern>
      </defs>
      <circle cx="40" cy="40" r="34" strokeWidth="1.5" />
      <circle
        cx="40"
        cy="40"
        r="29"
        fill={`url(#${small ? "hatch-small" : "hatch"})`}
        opacity=".5"
      />
      <ellipse cx="40" cy="40" rx="25" ry="16" fill="var(--background)" />
      <path d="M15 40Q40 10 65 40Q40 70 15 40Z" strokeWidth="1.7" />
      <circle cx="40" cy="40" r="10" />
      <circle cx="40" cy="40" r="5" fill="currentColor" />
      <path d="M24 28l-4-5m10 1-2-6m12 3v-7m10 10 2-6m5 10 5-5M23 53l-4 5m13-1-2 6m10-4v7m10-9 2 6m6-10 4 5" />
    </svg>
  );
}

export function Header({ study = false }: { study?: boolean }) {
  const { isUnlocked, lockBetaAccess } = useBetaAccess();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          to="/"
          search={{}}
          className="brand min-w-0"
          aria-label="obartimeu — início"
        >
          <EyeEmblem small />
          <span className="min-w-0 truncate">
            obartimeu<span className="brand-subtitle">UM NOVO OLHAR PARA A PALAVRA</span>
          </span>
        </Link>
        <nav aria-label="Navegação principal" className="shrink-0">
          <Link
            to="/acesso"
            hash="login"
            className={!study ? "nav-link active shrink-0" : "nav-link shrink-0"}
          >
            <LogIn size={16} /> Acesso
          </Link>
          <span className="header-motto">
            <Feather size={15} /> Menos pressa. Mais presença.
          </span>
          {isUnlocked ? (
            <button
              type="button"
              onClick={lockBetaAccess}
              title="Bloquear acesso de teste"
              className="nav-link shrink-0"
              style={{
                background: "transparent",
                border: "1px solid var(--border)",
                borderRadius: "999px",
                padding: "5px 11px",
                fontSize: "12px",
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                cursor: "pointer",
              }}
            >
              <LogOut size={13} /> Sair
            </button>
          ) : null}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <span>
        obartimeu <span className="footer-dot">·</span> Para ler, perceber e caminhar.
      </span>
      <span>Feito para cultivar um olhar atento.</span>
    </footer>
  );
}