export type Passage = {
  id: string;
  book: string;
  chapter: string;
  verses: string;
  title: string;
  text: string;
};
export type Study = {
  id: string;
  passageId: string;
  reference: string;
  title: string;
  text: string;
  notes: string;
  notebook: string;
  tags: string[];
  date: string;
};
export const passages: Passage[] = [
  {
    id: "marcos",
    book: "Marcos",
    chapter: "10",
    verses: "46–52",
    title: "O cego Bartimeu",
    text: "46 Então chegaram a Jericó. Quando Jesus e seus discípulos, junto com uma grande multidão, estavam saindo da cidade, o filho de Timeu, Bartimeu, que era cego, estava sentado à beira do caminho pedindo esmolas.\n\n47 Quando ouviu que era Jesus de Nazaré, começou a gritar: “Jesus, Filho de Davi, tem misericórdia de mim!”\n\n48 Muitos o repreendiam para que ficasse quieto, mas ele gritava ainda mais: “Filho de Davi, tem misericórdia de mim!”\n\n49 Jesus parou e disse: “Chamem-no.” E chamaram o cego: “Coragem! Levante-se! Ele está chamando você.”\n\n50 Lançando sua capa para o lado, de um salto pôs-se em pé e dirigiu-se a Jesus.\n\n51 “O que você quer que eu lhe faça?”, perguntou-lhe Jesus. O cego respondeu: “Mestre, eu quero ver!”\n\n52 “Vá”, disse Jesus, “a sua fé o curou.” Imediatamente ele recuperou a visão e seguia Jesus pelo caminho.",
  },
  {
    id: "efesios",
    book: "Efésios",
    chapter: "2",
    verses: "8–10",
    title: "A graça que nos alcança",
    text: "8 Pois vocês são salvos pela graça, por meio da fé, e isto não vem de vocês, é dom de Deus;\n\n9 não por obras, para que ninguém se glorie.\n\n10 Porque somos criação de Deus realizada em Cristo Jesus para fazermos boas obras, as quais Deus preparou antes para nós as praticarmos.",
  },
  {
    id: "salmos",
    book: "Salmos",
    chapter: "23",
    verses: "1–6",
    title: "O Senhor é meu pastor",
    text: "1 O Senhor é o meu pastor; de nada terei falta.\n\n2 Em verdes pastagens me faz repousar e me conduz a águas tranquilas;\n\n3 restaura o meu vigor. Guia-me nas veredas da justiça por amor do seu nome.\n\n4 Mesmo quando eu andar por um vale de trevas e morte, não temerei perigo algum, pois tu estás comigo; a tua vara e o teu cajado me protegem.\n\n5 Preparas um banquete para mim à vista dos meus inimigos. Tu me honras, ungindo a minha cabeça com óleo e fazendo transbordar o meu cálice.\n\n6 Sei que a bondade e a fidelidade me acompanharão todos os dias da minha vida, e voltarei à casa do Senhor enquanto eu viver.",
  },
];
export const referenceOf = (p: Passage) => `${p.book} ${p.chapter}:${p.verses}`;
export const demoStudies: Study[] = [
  {
    id: "demo-1",
    passageId: "marcos",
    reference: "Marcos 10:46–52",
    title: "A coragem de deixar a capa",
    text: passages[0]!.text,
    notes:
      "A capa era mais do que uma roupa: era segurança. Bartimeu deixou para trás o que conhecia para responder ao chamado de Jesus. O que eu preciso deixar à beira do caminho?",
    notebook: "Meu caminho de fé",
    tags: ["fé", "recomeço"],
    date: "2026-12-12",
  },
  {
    id: "demo-2",
    passageId: "efesios",
    reference: "Efésios 2:8–10",
    title: "Graça, não merecimento",
    text: passages[1]!.text,
    notes:
      "Não preciso conquistar o amor de Deus. As boas obras são uma resposta à graça, e não uma condição para recebê-la.",
    notebook: "Cartas de Paulo",
    tags: ["graça", "salvação"],
    date: "2026-12-10",
  },
  {
    id: "demo-3",
    passageId: "salmos",
    reference: "Salmos 23:1–6",
    title: "Descanso no caminho",
    text: passages[2]!.text,
    notes:
      "Ser guiado também significa aprender a descansar. A presença do Pastor permanece, mesmo quando o caminho passa pelo vale.",
    notebook: "Meu caminho de fé",
    tags: ["confiança", "descanso"],
    date: "2026-12-08",
  },
];
export function filterStudies(studies: Study[], query: string, notebook = "") {
  const normalize = (value: string) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  return studies.filter(
    (s) =>
      (!notebook || s.notebook === notebook) &&
      normalize([s.reference, s.title, s.notes, ...s.tags].join(" ")).includes(
        normalize(query.trim()),
      ),
  );
}
export function upsertStudy(studies: Study[], study: Study) {
  return [study, ...studies.filter((s) => s.id !== study.id)];
}
export function formatStudy(study: Study) {
  return `${study.title}\n${study.reference}\n\n${study.text}\n\nMinhas anotações\n${study.notes || "Sem anotações."}\n\nCaderno: ${study.notebook}\n${study.tags.map((t) => `#${t}`).join(" ")}\n\nEstudado com obartimeu`;
}
// TODO: conectar Supabase / Edge Function. Neste passe, os apoios são demonstrativos, sem chamadas externas.
export function getStudySupport(passageId: string) {
  if (passageId === "efesios")
    return {
      context:
        "Paulo escreve aos cristãos de Éfeso, uma importante cidade da Ásia Menor. Em um ambiente marcado por diferentes cultos e divisões sociais, a carta apresenta uma nova identidade em Cristo.",
      connection:
        "Antes, Paulo descreve a passagem da morte espiritual para a vida. Depois, mostra como Cristo aproxima judeus e gentios, formando uma só família.",
      synthesis:
        "A salvação é um presente de Deus. As boas obras não compram esse presente: são o fruto de uma vida transformada pela graça.",
      words: [
        {
          term: "Graça",
          original: "χάρις · cháris",
          meaning: "Favor livremente concedido. O amor de Deus não depende do nosso merecimento.",
        },
        {
          term: "Criação",
          original: "ποίημα · poíēma",
          meaning: "Aquilo que foi feito, obra. Nossa nova vida é obra de Deus, com propósito.",
        },
      ],
      points: [
        "A salvação nasce da graça, não do mérito.",
        "A fé recebe aquilo que Deus oferece.",
        "As boas obras são consequência da nova vida.",
      ],
      question: "Como posso viver hoje como quem já recebeu o amor de Deus?",
    };
  if (passageId === "salmos")
    return {
      context:
        "O salmo usa a vida pastoril do antigo Israel como imagem do cuidado de Deus. O pastor conhece os caminhos, conduz o rebanho e o protege dos perigos.",
      connection:
        "Depois do lamento do Salmo 22, o Salmo 23 expressa confiança. O Salmo 24 amplia essa esperança ao celebrar o Rei da glória.",
      synthesis:
        "A presença de Deus não elimina todos os vales, mas sustenta quem atravessa cada um deles.",
      words: [
        {
          term: "Pastor",
          original: "רֹעִי · ro‘í",
          meaning: "Meu pastor: aquele que alimenta, guia e cuida pessoalmente.",
        },
        {
          term: "Bondade",
          original: "חֶסֶד · chésed",
          meaning: "Amor leal, fidelidade que permanece ao longo do caminho.",
        },
      ],
      points: [
        "Deus oferece cuidado e descanso.",
        "Sua presença sustenta nos caminhos difíceis.",
        "A fidelidade de Deus acompanha toda a vida.",
      ],
      question: "Em que parte do meu caminho preciso confiar no cuidado do Pastor?",
    };
  return {
    context:
      "Jericó era uma cidade de passagem para peregrinos a caminho de Jerusalém. Pessoas cegas frequentemente dependiam de esmolas. À margem da estrada, Bartimeu ouve a multidão e reconhece em Jesus uma esperança.",
    connection:
      "Antes, Tiago e João pedem lugares de honra (10:35–45). Bartimeu, ao contrário, pede para ver. Depois, Jesus entra em Jerusalém (11:1–11). A cura encerra a caminhada e aponta para o verdadeiro discipulado.",
    synthesis:
      "A fé de Bartimeu transforma um homem à margem do caminho em um discípulo que segue Jesus. Deixar a capa é responder ao chamado com confiança.",
    words: [
      {
        term: "Filho de Davi",
        original: "υἱὸς Δαυίδ · huiòs Dauíd",
        meaning:
          "Título messiânico. Bartimeu reconhece em Jesus o rei prometido, antes mesmo de poder vê-lo.",
      },
      {
        term: "Capa",
        original: "ἱμάτιον · himátion",
        meaning:
          "Manto exterior usado como proteção. Deixá-lo revela urgência e confiança ao responder a Jesus.",
      },
      {
        term: "Curou",
        original: "σέσωκέν · sésōken",
        meaning: "Do verbo salvar. O encontro aponta para restauração e uma nova direção de vida.",
      },
    ],
    points: [
      "Bartimeu clama apesar das vozes que tentam silenciá-lo.",
      "Jesus para, escuta e o chama para perto.",
      "Ele deixa a capa e expressa seu desejo de ver.",
      "A visão restaurada torna-se um novo caminho: seguir Jesus.",
    ],
    question: "Qual é a “capa” que preciso deixar para responder ao chamado de Jesus?",
  };
}
