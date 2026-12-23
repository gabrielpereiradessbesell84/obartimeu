import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/study/Brand";

export const Route = createFileRoute("/planos")({
  component: PlansPage,
});

function PlansPage() {
  return (
    <>
      <Header />
      <main className="page-shell">
        <section className="intro">
          <div className="intro-copy">
            <div className="eyebrow">
              <span className="short-line" />
              ACESSO FUNDADOR
            </div>
            <h1>Planos e Acesso</h1>
            <p>Em preparação — estrutura de pagamento único (Asaas) em seguida.</p>
            <Link to="/sobre" className="secondary-button">
              Voltar para Sobre
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}