export interface BiblicalDictionaryItem {
  id: string;
  term: string;
  keywords: string[];
  original: string;
  testament?: "AT" | "NT" | "AMBOS";
  meaning: string;
}

export const BIBLICAL_DICTIONARY: BiblicalDictionaryItem[] = [
  {
    id: "graca",
    term: "Graça",
    keywords: ["graca", "gracas", "gracioso", "favor"],
    original: "Cháris (grego) · Chen (hebraico)",
    meaning:
      "Favor imerecido e disposição generosa de Deus em acolher, sustentar e transformar quem não poderia conquistar esse lugar por mérito próprio.",
  },
  {
    id: "fe",
    term: "Fé",
    keywords: ["fe", "crer", "cre", "creu", "crendo", "fiel", "fidelidade"],
    original: "Pístis (grego) · Emunáh (hebraico)",
    meaning:
      "Confiança firme e perseverante em Deus que se traduz em entrega, obediência e caminhada, mesmo antes de enxergar todo o percurso.",
  },
  {
    id: "misericordia",
    term: "Misericórdia",
    keywords: ["misericordia", "misericordias", "compaixao", "compadeceu", "piedade"],
    original: "Éleos / Splanchnízomai (grego) · Chesed / Rachamim (hebraico)",
    meaning:
      "Compaixão profunda que se move ao encontro da fragilidade humana; no hebraico, liga-se também ao amor leal da aliança de Deus.",
  },
  {
    id: "caminho",
    term: "Caminho",
    keywords: ["caminho", "caminhos", "caminhar", "caminhava", "vereda", "senda"],
    original: "Hodós (grego) · Dérech (hebraico)",
    meaning:
      "Mais do que uma estrada física, designa a direção da vida, a conduta diante de Deus e, no Novo Testamento, o próprio seguimento de Jesus.",
  },
  {
    id: "reino",
    term: "Reino de Deus / Céus",
    keywords: ["reino", "reinos", "rei", "reinar"],
    original: "Basileía (grego) · Malkút (hebraico)",
    meaning:
      "A soberania ativa e redentora de Deus manifesta na história, inaugurada em Jesus e vivida onde a vontade de Deus é acolhida.",
  },
  {
    id: "coracao",
    term: "Coração",
    keywords: ["coracao", "coracoes", "dureza"],
    original: "Kardía (grego) · Lev / Leváv (hebraico)",
    meaning:
      "Na antropologia bíblica, é o centro da mente, da vontade, das decisões e das afeições — o lugar interior onde a Palavra encontra abertura ou resistência.",
  },
  {
    id: "mandamento",
    term: "Mandamento / Lei",
    keywords: ["mandamento", "mandamentos", "lei", "ordenanca", "preceito", "moises"],
    original: "Entolé / Nómos (grego) · Mitzváh / Toráh (hebraico)",
    meaning:
      "Instrução e direção reveladas por Deus para ordenar a vida em aliança; a Torá aponta para o ensino vivo de Deus ao seu povo.",
  },
  {
    id: "divorcio",
    term: "Divórcio / Aliança Conjugal",
    keywords: ["divorcio", "repudiar", "repudio", "mulher", "marido", "carne"],
    original: "Apostásion (grego) · Keritút (hebraico)",
    meaning:
      "No debate rabínico do primeiro século, discutiam-se os motivos legais para a carta de divórcio; Jesus reconduz o tema ao propósito original da criação e da unidade.",
  },
  {
    id: "capa",
    term: "Capa / Manto",
    keywords: ["capa", "manto", "veste", "vestes"],
    original: "Himátion (grego) · Simláh (hebraico)",
    meaning:
      "Veste externa indispensável para abrigo contra o frio e dignidade social; para um mendigo como Bartimeu, era também seu bem mais seguro.",
  },
  {
    id: "clamar",
    term: "Clamar / Gritar",
    keywords: ["clamar", "clamava", "clamou", "gritar", "gritava", "voz"],
    original: "Krázo (grego) · Tza'áq / Qará (hebraico)",
    meaning:
      "Grito intenso de súplica que rompe o silêncio e a vergonha para pedir socorro a Deus com urgência e esperança.",
  },
  {
    id: "filho-de-davi",
    term: "Filho de Davi",
    keywords: ["davi", "messias", "cristo", "ungido"],
    original: "Huiòs Dauíd / Christós (grego) · Mashíach (hebraico)",
    meaning:
      "Título messiânico que reconhece em Jesus o herdeiro prometido da linhagem de Davi, portador de restauração e salvação para Israel.",
  },
  {
    id: "alianca",
    term: "Aliança / Concerto",
    keywords: ["alianca", "concerto", "pacto", "promessa", "promessas"],
    original: "Diathéke (grego) · Berít (hebraico)",
    meaning:
      "Compromisso solene estabelecido por Deus com seu povo, sustentado pela fidelidade divina e selado na obra de Cristo.",
  },
  {
    id: "justica",
    term: "Justiça / Retidão",
    keywords: ["justica", "justo", "justos", "justificacao", "justificado", "reto"],
    original: "Dikaiosýne (grego) · Tzedaqáh / Mishpát (hebraico)",
    meaning:
      "Fidelidade relacional aos padrões de Deus, retidão nas atitudes e o agir salvador de Deus que restaura o ser humano.",
  },
  {
    id: "verdade",
    term: "Verdade",
    keywords: ["verdade", "verdadeiro", "verdadeira", "amem"],
    original: "Alétheia (grego) · Emét (hebraico)",
    meaning:
      "Aquilo que é firme, confiável e fiel à realidade revelada por Deus — não apenas exatidão intelectual, mas integridade que sustenta a vida.",
  },
  {
    id: "paz",
    term: "Paz",
    keywords: ["paz", "pacifico", "descanso", "repouso"],
    original: "Eiréne (grego) · Shalóm (hebraico)",
    meaning:
      "Plenitude, integridade e reconciliação com Deus, consigo mesmo e com o próximo — muito mais amplo do que a simples ausência de conflito.",
  },
  {
    id: "espirito",
    term: "Espírito",
    keywords: ["espirito", "espiritos", "sopro", "vento"],
    original: "Pneúma (grego) · Rúach (hebraico)",
    meaning:
      "Sopro vital, presença ativa e poder de Deus que cria, inspira, convence e capacita o povo de Deus a viver em novidade.",
  },
  {
    id: "amor",
    term: "Amor",
    keywords: ["amor", "amar", "amou", "amado", "amados", "caridade"],
    original: "Agápe / Philía (grego) · Ahaváh / Chesed (hebraico)",
    meaning:
      "Entrega voluntária, leal e sacrificial pelo bem do outro, revelada plenamente na atitude de Deus em Cristo.",
  },
  {
    id: "perdao",
    term: "Perdão / Remissão",
    keywords: ["perdao", "perdoar", "perdoou", "remissao", "culpa"],
    original: "Áphesis (grego) · Selicháh / Nasá (hebraico)",
    meaning:
      "Ato de cancelar uma dívida, soltar o peso da culpa e restaurar o relacionamento antes quebrado.",
  },
  {
    id: "arrependimento",
    term: "Arrependimento / Conversão",
    keywords: ["arrependimento", "arrependei", "convertei", "converter", "volta"],
    original: "Metánoia (grego) · Teshuváh / Shuv (hebraico)",
    meaning:
      "Mudança profunda de mente e direção: voltar-se de caminhos próprios para caminhar novamente na presença de Deus.",
  },
  {
    id: "discipulo",
    term: "Discípulo",
    keywords: ["discipulo", "discipulos", "seguir", "seguiu", "seguiam", "mestre"],
    original: "Mathetés (grego) · Talmíd (hebraico)",
    meaning:
      "Aprendiz que caminha junto do Mestre, moldando não apenas o que sabe, mas todo o seu modo de viver e servir.",
  },
  {
    id: "evangelho",
    term: "Evangelho / Boas Novas",
    keywords: ["evangelho", "boas", "novas", "anunciar", "pregando"],
    original: "Euangélion (grego) · Besoráh (hebraico)",
    meaning:
      "Anúncio alegre de vitória e salvação: a boa notícia de que em Jesus Cristo o reino de Deus chegou até nós.",
  },
  {
    id: "oracao",
    term: "Oração / Súplica",
    keywords: ["oracao", "orar", "orando", "orou", "suplica", "rogar"],
    original: "Proseuché (grego) · Tefiláh (hebraico)",
    meaning:
      "Diálogo confiante e reverente com Deus, unindo adoração, gratidão, entrega e intercessão.",
  },
  {
    id: "santo",
    term: "Santo / Santidade",
    keywords: ["santo", "santa", "santos", "santidade", "santificar", "consagrado"],
    original: "Hágios (grego) · Qadósh (hebraico)",
    meaning:
      "Separado para Deus e marcado pela pureza e pelo caráter divino; ser santo é pertencer inteiramente ao Senhor.",
  },
  {
    id: "pecado",
    term: "Pecado / Iniquidade",
    keywords: ["pecado", "pecados", "pecador", "pecadores", "iniquidade", "transgressao"],
    original: "Hamartía (grego) · Chattát / Avón (hebraico)",
    meaning:
      "Errar o alvo de Deus, desviar-se do caminho reto ou distorcer aquilo que foi criado para refletir a glória divina.",
  },
  {
    id: "salvacao",
    term: "Salvação / Livramento",
    keywords: ["salvacao", "salvar", "salvou", "salvo", "salvador", "livramento"],
    original: "Sotería (grego) · Yeshuáh (hebraico)",
    meaning:
      "Resgate, cura integral e restauração da vida diante de Deus, tanto nos livramentos presentes quanto na redenção eterna.",
  },
  {
    id: "gloria",
    term: "Glória",
    keywords: ["gloria", "glorificar", "glorificado", "majestade", "honra"],
    original: "Dóxa (grego) · Kavód (hebraico)",
    meaning:
      "O peso, o esplendor e a presença manifesta de Deus que despertam reverência e louvor.",
  },
  {
    id: "pastor",
    term: "Pastor / Apascentar",
    keywords: ["pastor", "pastores", "ovelha", "ovelhas", "rebanho", "apascenta"],
    original: "Poimén (grego) · Ro'éh (hebraico)",
    meaning:
      "Aquele que guia, alimenta, protege e conhece pelo nome; imagem clássica do cuidado atento de Deus pelo seu povo.",
  },
  {
    id: "sabedoria",
    term: "Sabedoria",
    keywords: ["sabedoria", "sabio", "sabios", "entendimento", "prudencia", "temor"],
    original: "Sophía (grego) · Chokmáh (hebraico)",
    meaning:
      "Habilidade prática de viver em sintonia com a ordem e o temor do Senhor, discernindo o bem em cada escolha.",
  },
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function findDictionaryEntriesForPassage(
  reference: string,
  passageText: string,
  searchQuery = "",
): BiblicalDictionaryItem[] {
  const queryNorm = normalizeText(searchQuery.trim());

  if (queryNorm) {
    return BIBLICAL_DICTIONARY.filter((item) => {
      const haystack = normalizeText(
        `${item.term} ${item.original} ${item.meaning} ${item.keywords.join(" ")}`,
      );
      return haystack.includes(queryNorm);
    });
  }

  const normalizedPassage = normalizeText(`${reference} ${passageText}`);
  const words = new Set(normalizedPassage.split(/[^a-z0-9]+/).filter(Boolean));

  const matched = BIBLICAL_DICTIONARY.filter((item) =>
    item.keywords.some((kw) => words.has(normalizeText(kw))),
  );

  if (matched.length > 0) {
    return matched.slice(0, 6);
  }

  return BIBLICAL_DICTIONARY.slice(0, 4);
}