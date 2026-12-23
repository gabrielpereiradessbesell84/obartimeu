import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Feather, ShieldCheck } from "lucide-react";
import { Header } from "@/components/study/Brand";
import { BetaAccessGate, useBetaAccess } from "@/components/study/BetaAccessGate";

export const Route = createFileRoute("/acesso")({
  component: AccessRoute,
});

function AccessRoute() {
  return (
    <BetaAccessGate>
      <AccessContent />
    </BetaAccessGate>
  );
}

function AccessContent() {
  const navigate = useNavigate();
  const { lockBetaAccess } = useBetaAccess();

  return (
    <>
      <Header />
      <main className="page-shell">
        <section className="passage-card" style={{ maxWidth: "560px", margin: "32px auto" }}>
          <div className="eyebrow" style={{ marginBottom: "8px" }}>
            <span className="short-line" />
            ACESSO LIBERADO
          </div>
          <h1
            style={{
              margin: "0 0 8px",
              fontFamily: "var(--font-serif)",
              fontSize: "24px",
              color: "var(--foreground)",
            }}
          >
            Seu caderno está pronto
          </h1>
          <p style={{ margin: "0 0 20px", color: "var(--muted-foreground)", lineHeight: 1.6 }}>
            Validação concluída para <strong>www.obartimeu.com.br</strong>. Siga para a biblioteca de
            cadernos ou volte para a apresentação.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginBottom: "20px" }}>
            <button
              type="button"
              className="primary-button"
              onClick={() => void navigate({ to: "/" })}
            >
              Ir para o caderno <ArrowRight size={15} />
            </button>
            <Link to="/sobre" className="secondary-button">
              Ver landing page
            </Link>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
              paddingTop: "14px",
              borderTop: "1px solid var(--border)",
              fontSize: "12.5px",
              color: "var(--muted-foreground)",
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <ShieldCheck size={14} style={{ color: "var(--olive)" }} />
              Sessão ativa neste navegador
            </span>
            <button
              type="button"
              onClick={lockBetaAccess}
              style={{
                background: "none",
                border: 0,
                color: "var(--olive)",
                fontWeight: 600,
                cursor: "pointer",
                padding: 0,
              }}
            >
              Bloquear acesso
            </button>
          </div>
        </section>

        <blockquote className="closing-quote">
          <span className="quote-ornament" style={{ color: "var(--olive)", display: "inline-flex" }}>
            <Feather size={16} />
          </span>
          <blockquote>
            “Lançando sua capa para o lado, de um salto pôs-se em pé e dirigiu-se a Jesus.”
          </blockquote>
          <span>MARCOS 10:50 · OBARTIMEU</span>
        </blockquote>
      </main>
    </>
  );
}