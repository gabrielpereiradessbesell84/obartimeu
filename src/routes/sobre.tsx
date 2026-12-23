import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Feather,
  Headphones,
  MessageSquareHeart,
  NotebookPen,
  Users,
} from "lucide-react";
import landscapeUrl from "@/assets/caminho-de-jerico.png";
import { Header } from "@/components/study/Brand";

export const Route = createFileRoute("/sobre")({
  component: LandingPage,
});

function LandingPage() {
  return (
    <>
      <Header />
      <main className="page-shell">
        {/* 1. HERO */}
        <section className="intro">
          <div className="intro-copy">
            <div className="eyebrow">
              <span className="short-line" />
              OBARTIMEU · LEITURA BÍBLICA APOIADA
            </div>
            <h1>
              Há mais <em>para ver.</em>
              <br className="desktop-break" /> Deixe a capa.
            </h1>
            <p>
              Um espaço calmo para ler a Bíblia com atenção, registrar suas próprias reflexões em
              cadernos de estudo e caminhar com contexto, áudios temáticos e relatos reais.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "20px",
              }}
            >
              <Link to="/" className="primary-button" style={{ minHeight: "42px" }}>
                Começar a leitura <ArrowRight size={15} />
              </Link>
              <Link to="/planos" className="secondary-button" style={{ minHeight: "42px" }}>
                Conhecer o Acesso Fundador
              </Link>
            </div>

            <div className="intro-note" style={{ marginTop: "16px" }}>
              <Feather size={14} />
              <span>Sem anúncios, sem ruído e sem mensalidade obrigatória.</span>
            </div>
          </div>

          <div className="landscape-wrap">
            <img
              src={landscapeUrl}
              alt="Paisagem bíblica com oliveira e caminho rumo à cidade"
            />
            <span
              className="landscape-caption"
              style={{ color: "var(--foreground)", fontWeight: 500 }}
            >
              À BEIRA DO CAMINHO, UM NOVO COMEÇO.
            </span>
          </div>
        </section>

        {/* 2. MÉTODO "DESPIR CAPA" */}
        <section
          aria-labelledby="metodo-heading"
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            padding: "24px 22px",
            marginBottom: "24px",
          }}
        >
          <div className="eyebrow" style={{ marginBottom: "8px" }}>
            <span className="short-line" />
            O CAMINHO DE ESTUDO
          </div>
          <h2
            id="metodo-heading"
            style={{
              margin: "0 0 8px",
              fontFamily: "var(--font-serif)",
              fontSize: "24px",
              fontWeight: 600,
              color: "var(--foreground)",
            }}
          >
            Como funciona o “Despir capa”
          </h2>
          <p
            style={{
              margin: "0 0 20px",
              fontSize: "14px",
              lineHeight: 1.6,
              color: "var(--muted-foreground)",
              maxWidth: "680px",
            }}
          >
            Em vez de entregar respostas prontas, o obartimeu organiza o ambiente para que você
            leia primeiro, observe com calma e registre o que a Palavra desperta em você.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
            }}
          >
            <div
              style={{
                border: "1px solid var(--border)",
                borderTop: "3px solid var(--olive)",
                borderRadius: "8px",
                padding: "16px",
                background: "var(--background)",
              }}
            >
              <BookOpen size={18} style={{ color: "var(--olive)", marginBottom: "10px" }} />
              <h3
                style={{
                  margin: "0 0 6px",
                  fontFamily: "var(--font-serif)",
                  fontSize: "17px",
                  color: "var(--foreground)",
                }}
              >
                1. Escolha a passagem
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "13.5px",
                  lineHeight: 1.55,
                  color: "var(--muted-foreground)",
                }}
              >
                Navegue pelos 66 livros, selecione capítulo e versículos e abra sua Bíblia impressa
                ou o texto-base na mesa.
              </p>
            </div>

            <div
              style={{
                border: "1px solid var(--border)",
                borderTop: "3px solid var(--olive)",
                borderRadius: "8px",
                padding: "16px",
                background: "var(--background)",
              }}
            >
              <NotebookPen size={18} style={{ color: "var(--olive)", marginBottom: "10px" }} />
              <h3
                style={{
                  margin: "0 0 6px",
                  fontFamily: "var(--font-serif)",
                  fontSize: "17px",
                  color: "var(--foreground)",
                }}
              >
                2. Anote com liberdade
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "13.5px",
                  lineHeight: 1.55,
                  color: "var(--muted-foreground)",
                }}
              >
                Escreva em cadernos organizados por tema e tags, com páginas de anotação limpas e
                modo ampliado para tablet ou desktop.
              </p>
            </div>

            <div
              style={{
                border: "1px solid var(--border)",
                borderTop: "3px solid var(--olive)",
                borderRadius: "8px",
                padding: "16px",
                background: "var(--background)",
              }}
            >
              <Feather size={18} style={{ color: "var(--olive)", marginBottom: "10px" }} />
              <h3
                style={{
                  margin: "0 0 6px",
                  fontFamily: "var(--font-serif)",
                  fontSize: "17px",
                  color: "var(--foreground)",
                }}
              >
                3. Aprofunde sob demanda
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "13.5px",
                  lineHeight: 1.55,
                  color: "var(--muted-foreground)",
                }}
              >
                Quando quiser ampliar o olhar, consulte contexto, dicionário, síntese, biblioteca de
                leituras e testemunhos ligados ao trecho.
              </p>
            </div>
          </div>
        </section>

        {/* 3. CONTEÚDO HUMANO E COMUNIDADE */}
        <section
          aria-labelledby="pilares-heading"
          style={{
            background: "var(--soft-olive)",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            padding: "24px 22px",
            marginBottom: "24px",
          }}
        >
          <div className="eyebrow" style={{ marginBottom: "8px" }}>
            <span className="short-line" />
            FEITO POR PESSOAS, PARA A CAMINHADA
          </div>
          <h2
            id="pilares-heading"
            style={{
              margin: "0 0 18px",
              fontFamily: "var(--font-serif)",
              fontSize: "24px",
              fontWeight: 600,
              color: "var(--foreground)",
            }}
          >
            Mais do que um bloco de notas
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
            }}
          >
            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <Headphones
                size={18}
                style={{ color: "var(--olive)", flexShrink: 0, marginTop: "3px" }}
              />
              <div>
                <h3
                  style={{
                    margin: "0 0 4px",
                    fontFamily: "var(--font-serif)",
                    fontSize: "16px",
                    color: "var(--foreground)",
                  }}
                >
                  Áudios temáticos (Bartimeu)
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: "13.5px",
                    lineHeight: 1.55,
                    color: "var(--muted-foreground)",
                  }}
                >
                  Ênfases em áudio para acompanhar assuntos específicos e destacar o que observar em
                  cada leitura.
                </p>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <MessageSquareHeart
                size={18}
                style={{ color: "var(--olive)", flexShrink: 0, marginTop: "3px" }}
              />
              <div>
                <h3
                  style={{
                    margin: "0 0 4px",
                    fontFamily: "var(--font-serif)",
                    fontSize: "16px",
                    color: "var(--foreground)",
                  }}
                >
                  Depoimentos reais
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: "13.5px",
                    lineHeight: 1.55,
                    color: "var(--muted-foreground)",
                  }}
                >
                  Relatos ligados a livros e passagens para fortalecer a caminhada com experiências
                  verdadeiras.
                </p>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <Users
                size={18}
                style={{ color: "var(--olive)", flexShrink: 0, marginTop: "3px" }}
              />
              <div>
                <h3
                  style={{
                    margin: "0 0 4px",
                    fontFamily: "var(--font-serif)",
                    fontSize: "16px",
                    color: "var(--foreground)",
                  }}
                >
                  Comunidade e curadoria
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: "13.5px",
                    lineHeight: 1.55,
                    color: "var(--muted-foreground)",
                  }}
                >
                  Recomendações de leitura selecionadas com cuidado e um projeto que cresce junto
                  com quem lê.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. FECHAMENTO / ACESSO FUNDADOR */}
        <section
          aria-labelledby="acesso-heading"
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            padding: "26px 22px",
            textAlign: "center",
            marginBottom: "24px",
          }}
        >
          <div
            className="eyebrow"
            style={{ justifyContent: "center", marginBottom: "8px" }}
          >
            <span className="short-line" />
            ACESSO FUNDADOR
          </div>
          <h2
            id="acesso-heading"
            style={{
              margin: "0 0 10px",
              fontFamily: "var(--font-serif)",
              fontSize: "24px",
              fontWeight: 600,
              color: "var(--foreground)",
            }}
          >
            Pague uma vez pelo seu caderno de estudo
          </h2>
          <p
            style={{
              margin: "0 auto 18px",
              fontSize: "14px",
              lineHeight: 1.6,
              color: "var(--muted-foreground)",
              maxWidth: "560px",
            }}
          >
            O obartimeu nasceu para ser simples, leve e duradouro. Quem entra no lote inicial
            garante o Acesso Fundador com pagamento único e sem mensalidade.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
            <Link to="/planos" className="primary-button" style={{ minHeight: "42px" }}>
              Ver Acesso Fundador <ArrowRight size={15} />
            </Link>
            <Link to="/" className="secondary-button" style={{ minHeight: "42px" }}>
              Abrir meu caderno
            </Link>
          </div>
        </section>

        <blockquote className="closing-quote">
          <span
            className="quote-ornament"
            style={{ color: "var(--olive)", display: "inline-flex" }}
          >
            <Feather size={16} />
          </span>
          <blockquote>
            “Lançando sua capa para o lado, de um salto pôs-se em pé e dirigiu-se a Jesus.”
          </blockquote>
          <span>MARCOS 10:50 · PARA LER, PERCEBER E CAMINHAR</span>
        </blockquote>
      </main>
    </>
  );
}
