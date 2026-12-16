import { BIBLE_BOOKS } from "@/data/bibleCatalog";

export interface PassageContextAnalysis {
  historicalContext: string;
  literaryConnection: string;
  centralSynthesis: string;
  summaryPoints: string[];
  reflectionQuestion: string;
  timeline: TimelineContext;
}

export type BiblicalEraId =
  | "origens"
  | "exodo-alianca"
  | "reinos-profetas"
  | "exilio-retorno"
  | "Jesus-evangelhos"
  | "igreja-cartas";

export interface BiblicalEraMilestone {
  id: BiblicalEraId;
  label: string;
  periodTag: string;
  span: string;
}

export interface TimelineContext {
  eras: BiblicalEraMilestone[];
  activeEraId: BiblicalEraId;
  activeEraLabel: string;
  activeSpan: string;
  timePeriodLabel: string;
  exactMomentTitle: string;
  exactMomentNote: string;
}

interface BookProfile {
  setting: string;
  literaryArc: string;
  coreTheme: string;
  questionPrompt: string;
  eraId: BiblicalEraId;
  span: string;
  timePeriodLabel: string;
  momentTitle: string;
  momentNote: string;
}

export const BIBLICAL_ERAS: BiblicalEraMilestone[] = [
  {
    id: "origens",
    label: "Origens e Patriarcas",
    periodTag: "Antes da história nacional · a.C.",
    span: "Criação → Patriarcas (horizonte a.C.)",
  },
  {
    id: "exodo-alianca",
    label: "Êxodo e Sinai",
    periodTag: "c. II milênio a.C. (est.)",
    span: "Egito → Deserto e Terra (c. II milênio a.C., est.)",
  },
  {
    id: "reinos-profetas",
    label: "Reinos e Profetas",
    periodTag: "c. XI–VI a.C.",
    span: "Monarquia e Profecia (c. XI–VI a.C.)",
  },
  {
    id: "exilio-retorno",
    label: "Exílio e Retorno",
    periodTag: "586 a.C. → Persa (a.C.)",
    span: "Babilônia → Pós-Exílio (586 a.C. ao período persa)",
  },
  {
    id: "Jesus-evangelhos",
    label: "Ministério de Jesus",
    periodTag: "Século I d.C.",
    span: "Evangelhos (Século I d.C.)",
  },
  {
    id: "igreja-cartas",
    label: "Igreja e Cartas",
    periodTag: "Século I d.C.",
    span: "Atos, Cartas e Apocalipse (Século I d.C.)",
  },
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function getBookGroupLabel(bookId: string, testament: "AT" | "NT"): string {
  if (testament === "AT") {
    if (["gn", "ex", "lv", "nm", "dt"].includes(bookId)) {
      return "Pentateuco e aliança";
    }
    if (
      [
        "js",
        "jz",
        "rt",
        "1sm",
        "2sm",
        "1rs",
        "2rs",
        "1cr",
        "2cr",
        "ed",
        "ne",
        "et",
      ].includes(bookId)
    ) {
      return "história de Israel";
    }
    if (["job", "sl", "pv", "ec", "ct"].includes(bookId)) {
      return "poesia e sabedoria";
    }
    return "profecia e fidelidade";
  }

  if (bookId === "mt" || bookId === "mc" || bookId === "lc" || bookId === "jo") {
    return "Evangelho de Jesus";
  }
  if (bookId === "at") {
    return "história da igreja";
  }
  if (bookId === "ap") {
    return "visão apocalíptica e esperança";
  }
  return "carta apostólica";
}

const BOOK_PROFILES: Record<string, BookProfile> = {
  gn: {
    setting:
      "Gênesis situa-se nas origens — da criação e da vocação humana às histórias patriarcais de Abraão, Isaque, Jacó e José — em um mundo antigo onde promessas, alianças e tensões familiares moldam o caminho.",
    literaryArc:
      "O livro avança por ciclos narrativos ('estas são as gerações...'), ligando a criação do mundo, a queda e a dispersão à escolha de uma linhagem por meio da qual todas as famílias da terra seriam abençoadas.",
    coreTheme:
      "Deus cria com propósito, sustenta a vida mesmo quando há ruptura humana e conduz promessas de geração em geração com fidelidade paciente.",
    questionPrompt:
      "Que promessa, recomeço ou tensão da sua própria história você enxerga em diálogo com este trecho de Gênesis?",
    eraId: "origens",
    span: "Origens e Patriarcas · Época a.C.",
    timePeriodLabel: "Horizonte das origens e ciclo patriarcal (época pré-monárquica, a.C.)",
    momentTitle: "Fundação da criação e das promessas patriarcais",
    momentNote:
      "Antes da formação de Israel como nação no Sinai, Deus estabelece a criação, a aliança e as promessas com Abraão, Isaque, Jacó e José.",
  },
  ex: {
    setting:
      "Êxodo atravessa a servidão no Egito, a libertação pelo mar e a aliança no Sinai, num cenário de opressão imperial e formação da identidade de Israel como povo de Deus.",
    literaryArc:
      "A narrativa se move do cativeiro e do clamor ouvido por Deus até a saída redentora, a travessia do deserto e a aliança e habitação de Deus entre o povo.",
    coreTheme:
      "Deus escuta o clamor dos oprimidos, liberta com poder e chama o povo a viver em aliança, justiça e presença real.",
    questionPrompt:
      "De que forma este trecho de Êxodo ajuda você a reconhecer a ação libertadora e a presença de Deus hoje?",
    eraId: "exodo-alianca",
    span: "Libertação do Egito e Aliança no Sinai (c. II milênio a.C., est.)",
    timePeriodLabel: "Época do Êxodo e da aliança no Sinai (c. II milênio a.C., estimativa)",
    momentTitle: "Saída da servidão egípcia e aliança no Sinai",
    momentNote:
      "O povo deixa a opressão no Egito e passa a constituir uma comunidade aliada a Deus no deserto e junto ao Sinai.",
  },
  lv: {
    setting:
      "Levítico dirige-se ao povo recém-saído do Egito e acampado junto ao Sinai, tratando da santidade, do culto, da expiação e da vida cotidiana diante de um Deus santo que habita no meio deles.",
    literaryArc:
      "Organizado em torno de ofertas, sacerdócio, pureza e santidade prática, o livro mostra como a proximidade de Deus exige consagração, reparação e vida justa no dia a dia.",
    coreTheme:
      "A santidade de Deus não é distância fria, mas convite à consagração, à reconciliação e a viver com reverência em cada esfera da vida.",
    questionPrompt:
      "O que este trecho de Levítico revela sobre a santidade de Deus e sobre como você se aproxima dele hoje?",
    eraId: "exodo-alianca",
    span: "Acampamento no Sinai · Culto e Santidade (a.C.)",
    timePeriodLabel: "Época do Sinai · Organização do culto e da santidade (c. II milênio a.C., est.)",
    momentTitle: "Organização da adoração e da santidade junto ao Sinai",
    momentNote:
      "Situado no mesmo horizonte do Sinai, regula como o povo se aproxima de Deus, repara faltas e vive em santidade.",
  },
  nm: {
    setting:
      "Números acompanha a jornada do povo de Deus no deserto entre o Sinai e as planícies de Moabe, marcada por provações, murmurações, disciplina, cuidado constante e preparo para entrar na terra.",
    literaryArc:
      "Alternando censos, ordenanças e episódios de viagem e crise no deserto, o livro retrata o contraste entre a inconstância humana e a fidelidade contínua de Deus.",
    coreTheme:
      "Mesmo em longas travessias pelo deserto, Deus guia, corrige com propósito e mantém viva a promessa adiante.",
    questionPrompt:
      "Em que ponto de travessia ou prova você está hoje, e como este trecho de Números firma o seu olhar?",
    eraId: "exodo-alianca",
    span: "Travessia do Deserto · Sinai a Moabe (a.C.)",
    timePeriodLabel: "Travessia do deserto · Entre o Sinai e Moabe (c. II milênio a.C., est.)",
    momentTitle: "Caminhada pelo deserto rumo às fronteiras da terra",
    momentNote:
      "Acompanha as gerações em deslocamento no deserto, entre provações, aprendizado e preparo para a entrada na terra.",
  },
  dt: {
    setting:
      "Deuteronômio reúne os discursos finais de Moisés às margens do Jordão para uma nova geração que está prestes a entrar na terra prometida sem ter vivido pessoalmente o início do êxodo.",
    literaryArc:
      "Estruturado como renovação solene da aliança, o livro revisita a história passada, exorta à memória e à escuta ('Ouve, ó Israel') e coloca diante do povo a bênção e a maldição.",
    coreTheme:
      "Amar a Deus de todo o coração passa por lembrar o que Ele já fez, ensinar às próximas gerações e escolher obedecer com fidelidade.",
    questionPrompt:
      "Que memória da fidelidade de Deus você precisa guardar e transmitir hoje a partir deste trecho de Deuteronômio?",
    eraId: "exodo-alianca",
    span: "Planícies de Moabe · Limiar da Terra (a.C.)",
    timePeriodLabel: "Limiar da entrada na terra · Discursos em Moabe (c. II milênio a.C., est.)",
    momentTitle: "Renovação da aliança às portas da terra prometida",
    momentNote:
      "Marca o fechamento da fase do deserto e a transição para uma nova geração que entrará na terra.",
  },
  js: {
    setting:
      "Josué retrata a entrada e a distribuição da terra prometida sob nova liderança após Moisés, num cenário de conquistas, alianças e tomada de posse da herança recebida.",
    literaryArc:
      "O livro costura a passagem do Jordão, os relatos de conquista e a partilha territorial com a renovação da aliança em Siquém, destacando o cumprimento das promessas de Deus.",
    coreTheme:
      "Nenhuma palavra boa que Deus prometeu falha, e assumir a herança exige coragem, obediência e memória agradecida.",
    questionPrompt:
      "Que promessa ou passo de coragem este trecho de Josué convida você a assumir hoje?",
    eraId: "exodo-alianca",
    span: "Entrada na Terra e Partilha (a.C.)",
    timePeriodLabel: "Estabelecimento na terra · Pós-deserto e pré-juízes (c. II milênio a.C., est.)",
    momentTitle: "Travessia do Jordão e estabelecimento na terra",
    momentNote:
      "Retrata a passagem para a terra e a organização das tribos como cumprimento inicial da promessa.",
  },
  jz: {
    setting:
      "Juízes mostra o período pós-conquista em Israel marcado pela fragmentação tribal, pressões de povos vizinhos e ciclos recorrentes de afastamento, opressão, clamor e livramento por juízes levantados por Deus.",
    literaryArc:
      "O livro expõe o declínio espiritual quando cada um faz o que parece reto aos próprios olhos, revelando que os livramentos vêm da misericórdia de Deus e não da perfeição dos libertadores.",
    coreTheme:
      "Mesmo quando o povo se desvia e os líderes são limitados, a compaixão de Deus resgata quem clama e aponta para a necessidade de um governo fiel.",
    questionPrompt:
      "Onde você percebe o risco de viver apenas pelo próprio impulso, e como este trecho de Juízes aponta para o cuidado de Deus?",
    eraId: "reinos-profetas",
    span: "Período dos Juízes · Pré-Monarquia (a.C.)",
    timePeriodLabel: "Época dos Juízes · Entre o assentamento na terra e a monarquia (a.C.)",
    momentTitle: "Ciclos de crise, clamor e livramento antes dos reis",
    momentNote:
      "Entre o assentamento inicial na terra e o estabelecimento da monarquia, Israel vive crises locais e livramentos pontuais.",
  },
  rt: {
    setting:
      "Rute acontece no tempo dos juízes, mas muda o foco das grandes batalhas para a história íntima de Noemi, Rute (uma estrangeira moabita) e Boaz em Belém, em meio à fome e à vulnerabilidade.",
    literaryArc:
      "Narrativa concisa e luminosa sobre lealdade ('hesed'), acolhimento e redenção familiar, que tece o caminho de uma mulher estrangeira na linhagem de Davi.",
    coreTheme:
      "A fidelidade silenciosa, a generosidade e o resgate redentor de Deus operam mesmo em tempos de perda e aparente desamparo.",
    questionPrompt:
      "Como este trecho de Rute inspira lealdade, cuidado prático e esperança de redenção no seu contexto?",
    eraId: "reinos-profetas",
    span: "Época dos Juízes · Linhagem de Davi (a.C.)",
    timePeriodLabel: "Tempo dos Juízes · Antecedente da casa de Davi (a.C.)",
    momentTitle: "Fidelidade e resgate familiar no limiar da casa de Davi",
    momentNote:
      "Situada no tempo dos juízes, a história aponta silenciosamente para a linhagem de onde viria Davi.",
  },
  "1sm": {
    setting:
      "1 Samuel acompanha a transição da época dos juízes para a monarquia em Israel — de Samuel e do clamor por um rei como as demais nações até a ascensão de Davi em meio às crises de Saul.",
    literaryArc:
      "O livro contrapõe a aparência humana e o poder instável de Saul ao coração moldado por Deus em Davi, mostrando como Deus vê além da estatura exterior.",
    coreTheme:
      "Deus governa a história com soberania, escolhe segundo o coração e chama seus servos à obediência mais profunda do que rituais externos.",
    questionPrompt:
      "O que este trecho de 1 Samuel revela sobre como Deus enxerga o coração e conduz caminhos inesperados?",
    eraId: "reinos-profetas",
    span: "Início da Monarquia (c. Século XI a.C., est.)",
    timePeriodLabel: "Início da monarquia em Israel · c. Século XI a.C. (estimativa)",
    momentTitle: "Formação da realeza em Israel e ascensão de Davi",
    momentNote:
      "Marca a virada institucional do período dos juízes para a monarquia e o início do caminho de Davi.",
  },
  "2sm": {
    setting:
      "2 Samuel retrata o reinado de Davi sobre Judá e Israel — suas vitórias, a consolidação de Jerusalém, a aliança davídica e também as graves consequências morais e familiares de seu pecado.",
    literaryArc:
      "A obra não idealiza o rei: celebra a promessa duradoura feita à casa de Davi enquanto expõe com franqueza as feridas internas, o arrependimento e a dor do reinado.",
    coreTheme:
      "A graça e a aliança de Deus permanecem de pé, mas o pecado traz consequências reais que exigem humildade, arrependimento e dependência.",
    questionPrompt:
      "Como este trecho de 2 Samuel equilibra a firmeza da graça de Deus com a seriedade das nossas escolhas?",
    eraId: "reinos-profetas",
    span: "Reinado de Davi (c. Século XI–X a.C., est.)",
    timePeriodLabel: "Reinado de Davi · c. Século XI–X a.C. (estimativa)",
    momentTitle: "Consolidação do reino de Davi e promessa da aliança",
    momentNote:
      "Mostra Davi governando e recebendo a promessa de uma dinastia duradoura, ao lado das tensões internas do palácio.",
  },
  "1rs": {
    setting:
      "1 Reis cobre o apogeu e a construção do templo sob Salomão, a divisão do reino após a sua morte e o confronto profético entre o culto a Baal e o Deus de Israel, com destaque para Elias.",
    literaryArc:
      "O livro avalia os reis de Israel e Judá segundo a fidelidade à aliança e mostra que riqueza, templos e poder político não substituem um coração inteiro diante de Deus.",
    coreTheme:
      "A verdadeira fidelidade exige não mancar entre dois pensamentos e reconhecer que a voz de Deus permanece viva mesmo nos momentos de isolamento.",
    questionPrompt:
      "Onde este trecho de 1 Reis desafia divisões de lealdade ou renova a escuta da voz de Deus hoje?",
    eraId: "reinos-profetas",
    span: "Salomão à Divisão do Reino (c. Séc. X–IX a.C.)",
    timePeriodLabel: "Reinado de Salomão até a divisão e profetas iniciais (c. Séc. X–IX a.C.)",
    momentTitle: "Reino unido, divisão em Israel/Judá e tensão profética",
    momentNote:
      "Abrange o esplendor de Salomão, a ruptura do reino em Norte e Sul e o enfrentamento profético em meio à idolatria.",
  },
  "2rs": {
    setting:
      "2 Reis acompanha o ministério de Eliseu e a longa decadência de Israel e Judá até a queda de Samaria (reino do Norte) e de Jerusalém e o exílio na Babilônia (reino do Sul).",
    literaryArc:
      "A narrativa mostra como a persistente infidelidade e injustiça conduzem ao juízo histórico anunciado pelos profetas, sem apagar por completo a centelha da promessa davídica.",
    coreTheme:
      "A história tem rumo moral e espiritual: ignorar repetidamente o chamado de Deus traz ruína, mas a misericórdia de Deus nunca se esgota por completo.",
    questionPrompt:
      "Que lição de alerta e de esperança este trecho de 2 Reis traz para a sua leitura hoje?",
    eraId: "reinos-profetas",
    span: "Queda de Samaria (722 a.C.) e Jerusalém (586 a.C.)",
    timePeriodLabel: "Monarquia dividida até a queda de Samaria (722 a.C.) e Jerusalém (586 a.C.)",
    momentTitle: "Desfecho da monarquia e marcha rumo ao exílio",
    momentNote:
      "Acompanha os últimos reis, a queda do reino do Norte e a crise final que culmina no exílio babilônico.",
  },
  "1cr": {
    setting:
      "1 Crônicas retoma a história a partir das genealogias e concentra-se no reinado de Davi e nos preparativos para o templo, escrita para uma comunidade pós-exílica que precisa reencontrar identidade e esperança.",
    literaryArc:
      "Com foco teológico no culto, na adoração e na promessa a Davi, o livro reinterpreta o passado para fortalecer a fidelidade da comunidade restaurada.",
    coreTheme:
      "Buscar a Deus de todo o coração, honrar a adoração e confiar na aliança sustentam a identidade do povo mesmo após perdas históricas.",
    questionPrompt:
      "O que este trecho de 1 Crônicas destaca sobre buscar a Deus e viver em gratidão e adoração?",
    eraId: "exilio-retorno",
    span: "Horizonte Pós-Exílico (a.C.)",
    timePeriodLabel: "Horizonte pós-exílico · Releitura da casa de Davi (a.C.)",
    momentTitle: "Releitura da casa de Davi e do culto para tempos de reconstrução",
    momentNote:
      "Olha para a herança de Davi e do templo a partir de um horizonte posterior ao exílio, fortalecendo a identidade do povo.",
  },
  "2cr": {
    setting:
      "2 Crônicas acompanha Salomão e a linhagem dos reis de Judá até o exílio babilônico e o decreto de Ciro, avaliando cada reinado pela busca ao Senhor, reforma espiritual ou afastamento.",
    literaryArc:
      "O livro enfatiza momentos de avivamento, reparação do templo e oração humilde, mostrando como a postura diante de Deus marca a história do reino.",
    coreTheme:
      "Quando o povo se humilha, ora e busca o rosto de Deus, há espaço para restauração e recomeço espiritual.",
    questionPrompt:
      "Que movimento de busca, reforma ou humildade este trecho de 2 Crônicas desperta em você hoje?",
    eraId: "reinos-profetas",
    span: "Reis de Judá até 539 a.C.",
    timePeriodLabel: "Reinos de Judá até o exílio e o decreto de Ciro (539 a.C.)",
    momentTitle: "História de Judá, reformas espirituais e desfecho exílico",
    momentNote:
      "Foca na linhagem de Judá e no templo, culminando no exílio e na abertura para o retorno.",
  },
  ed: {
    setting:
      "Esdras retrata o retorno de exilados judeus da Pérsia a Jerusalém em duas levas, a reconstrução do altar e do templo e a reforma espiritual centrada na Lei de Deus.",
    literaryArc:
      "O livro mostra a mão graciosa de Deus movendo reis estrangeiros e despertando o coração do povo para reedificar a adoração e a fidelidade à Escritura.",
    coreTheme:
      "Recomeçar após o exílio pede firmeza na palavra de Deus, perseverança diante das oposições e gratidão nos fundamentos.",
    questionPrompt:
      "Que fundamento espiritual este trecho de Esdras convida você a reconstruir ou fortalecer hoje?",
    eraId: "exilio-retorno",
    span: "Domínio Persa Pós-Exílico (c. Séc. VI–V a.C.)",
    timePeriodLabel: "Período persa pós-exílico · c. Séculos VI–V a.C.",
    momentTitle: "Retorno a Jerusalém e reerguimento do altar e do templo",
    momentNote:
      "Situa-se após o exílio babilônico, sob o império persa, no esforço de reconstruir o culto e a fidelidade à Lei.",
  },
  ne: {
    setting:
      "Neemias se passa em Jerusalém sob domínio persa, quando a cidade ainda está vulnerável e com muralhas derrubadas, exigindo reconstrução física, justiça social e renovação da aliança.",
    literaryArc:
      "Combinando oração imediata, planejamento prático, enfrentamento de opositores e leitura pública da Lei, o livro une liderança piedosa e comunidade engajada.",
    coreTheme:
      "A obra de restauração avança quando oração, trabalho concreto, justiça pelos mais frágeis e fidelidade à palavra caminham juntos.",
    questionPrompt:
      "Onde este trecho de Neemias une oração e ação prática naquilo que você precisa reconstruir hoje?",
    eraId: "exilio-retorno",
    span: "Período Persa Tardio (c. Século V a.C.)",
    timePeriodLabel: "Período persa tardio · c. Século V a.C.",
    momentTitle: "Reerguimento das muralhas e reforma comunitária em Jerusalém",
    momentNote:
      "Acontece no período persa pós-exílico, quando a cidade ganha proteção física e renova seu compromisso com Deus.",
  },
  et: {
    setting:
      "Ester ocorre na diáspora persa, em Susã, onde a comunidade judaica enfrenta uma ameaça de extermínio e depende da coragem de Ester e Mardoqueu em meio a intrigas da corte.",
    literaryArc:
      "Embora o nome de Deus não apareça explicitamente no texto, toda a trama revela a providência oculta operando nos bastidores e o chamado à responsabilidade no momento decisivo.",
    coreTheme:
      "Mesmo quando Deus parece silencioso à primeira vista, sua providência sustenta o povo e convida a agir com coragem 'para uma ocasião como esta'.",
    questionPrompt:
      "De que forma este trecho de Ester chama você a agir com coragem, sabedoria e confiança na providência de Deus?",
    eraId: "exilio-retorno",
    span: "Império Persa · Susã (c. Século V a.C.)",
    timePeriodLabel: "Império Persa · Corte de Susã (c. Século V a.C.)",
    momentTitle: "Preservação do povo judeu no império persa",
    momentNote:
      "Situada fora da terra, na corte persa, durante o período pós-exílico em que parte do povo permaneceu na diáspora.",
  },
  job: {
    setting:
      "Jó aborda o sofrimento intenso de um homem íntegro e temente a Deus em meio a perdas familiares, materiais e físicas, confrontando discursos simplistas sobre causa e efeito.",
    literaryArc:
      "Entre o lamento inicial, os longos diálogos com os amigos e a resposta de Deus a partir da criação, o livro desmonta fórmulas fáceis e conduz a um encontro mais profundo com Deus.",
    coreTheme:
      "A dor nem sempre tem explicação imediata ao alcance humano, mas o encontro com a sabedoria e a grandeza de Deus transforma a confiança do servo.",
    questionPrompt:
      "Como este trecho de Jó ajuda você a lidar com perguntas difíceis ou sofrimento sem perder a honestidade diante de Deus?",
    eraId: "origens",
    span: "Horizonte Sapiencial Antigo (a.C.)",
    timePeriodLabel: "Horizonte sapiencial antigo · Cenário de Uz (a.C.)",
    momentTitle: "Lamento, debate sobre o sofrimento e encontro com o Criador",
    momentNote:
      "A obra situa-se num horizonte sapiencial antigo, explorando o mistério da dor e a soberania de Deus sobre a criação.",
  },
  sl: {
    setting:
      "Os Salmos nascem da vida real de oração, louvor, lamento, peregrinação e confiança em Israel — expressando tanto a celebração no templo quanto a angústia diante de crises.",
    literaryArc:
      "Cada salmo tem sua própria voz poética e movimento interior (do lamento à entrega, ou da lembrança do passado ao louvor), compondo um repertório completo de oração humana diante de Deus.",
    coreTheme:
      "A fé autêntica não esconde a dor nem a alegria: ela leva tudo o que existe dentro do coração à presença de Deus com sinceridade e confiança.",
    questionPrompt:
      "Qual sentimento ou oração deste salmo dá voz ao que está acontecendo no seu coração hoje?",
    eraId: "reinos-profetas",
    span: "Monarquia ao Pós-Exílio (a.C.)",
    timePeriodLabel: "Da época de Davi e do templo ao período pós-exílico (a.C.)",
    momentTitle: "Oração, lamento e louvor ao longo da história de Israel",
    momentNote:
      "Reúne cânticos e orações que atravessam séculos — da experiência davídica e do templo até a memória pós-exílica.",
  },
  pv: {
    setting:
      "Provérbios reúne ensinamentos de sabedoria prática no contexto da vida familiar, da liderança, do trabalho, da fala e do temor do Senhor em Israel.",
    literaryArc:
      "Alternando exortações paternais, provérbios concisos e a voz personificada da Sabedoria, o livro mostra como escolhas diárias moldam caráter, relacionamentos e destino.",
    coreTheme:
      "O temor do Senhor é o princípio da sabedoria, e a sabedoria se mostra em discernimento, humildade, integridade e domínio próprio.",
    questionPrompt:
      "Que escolha prática ou postura cotidiana este provérbio convida você a ajustar hoje?",
    eraId: "reinos-profetas",
    span: "Tradição Sapiencial (a.C.)",
    timePeriodLabel: "Tradição sapiencial de Israel · Período monárquico e posterior (a.C.)",
    momentTitle: "Sabedoria prática e temor do Senhor na vida diária",
    momentNote:
      "Enraizado na tradição sapiencial de Israel, orienta escolhas, palavras, relações e caráter no dia a dia.",
  },
  ec: {
    setting:
      "Eclesiastes reflete com franqueza sobre a transitoriedade da vida 'debaixo do sol' — o trabalho, o tempo, o prazer, a injustiça e os limites do esforço humano diante da eternidade.",
    literaryArc:
      "Através de observações incisivas sobre a transitoriedade ('hebel') e o ritmo do tempo, o livro esvazia ilusões de autossuficiência para apontar o temor a Deus e a gratidão simples.",
    coreTheme:
      "Quando o controle absoluto escapa, acolher cada dia como dádiva de Deus e temê-lo com reverência devolve sentido e sobriedade à vida.",
    questionPrompt:
      "Onde este trecho de Eclesiastes convida você a soltar ilusões e acolher o presente com gratidão e temor de Deus?",
    eraId: "reinos-profetas",
    span: "Reflexão Sapiencial (a.C.)",
    timePeriodLabel: "Reflexão sapiencial do Antigo Testamento (a.C.)",
    momentTitle: "Exame lúcido do tempo, do trabalho e do sentido da vida",
    momentNote:
      "Coloca sob exame os limites do esforço humano e aponta para a gratidão diária e o temor a Deus.",
  },
  ct: {
    setting:
      "Cânticos celebra o amor poético, a ternura, o desejo e a fidelidade entre dois amantes no horizonte da criação, da natureza e da aliança afetiva.",
    literaryArc:
      "Tecido por imagens líricas, diálogos e refrões de reciprocidade e entrega, o livro honra a beleza do amor humano como parte da boa criação de Deus.",
    coreTheme:
      "O amor verdadeiro é recíproco, cuidadoso, paciente e profundo — um reflexo precioso da fidelidade e do vínculo.",
    questionPrompt:
      "Que dimensão de cuidado, ternura ou fidelidade este trecho de Cânticos destaca para os seus relacionamentos?",
    eraId: "reinos-profetas",
    span: "Poesia Lírica (a.C.)",
    timePeriodLabel: "Tradição poética e lírica de Israel (a.C.)",
    momentTitle: "Celebração poética do amor e da fidelidade recíproca",
    momentNote:
      "Retrata a beleza do vínculo afetivo e da entrega mútua na tradição poética de Israel.",
  },
  is: {
    setting:
      "Isaías fala a Judá e Jerusalém num horizonte marcado por ameaças de grandes potências (Assíria e Babilônia), idolatria interna e promessas de restauração e consolo.",
    literaryArc:
      "O livro costura denúncia contra a injustiça e a autoconfiança vazia com anúncios proféticos de juízo purificador, esperança messiânica e consolo para o povo exilado.",
    coreTheme:
      "A santidade e a justiça de Deus não anulam sua ternura: Ele consola os abatidos, sustenta os cansados e renova a esperança do seu povo.",
    questionPrompt:
      "Que palavra de alerta, consolo ou esperança em Isaías precisa ecoar na sua caminhada hoje?",
    eraId: "reinos-profetas",
    span: "c. Século VIII a.C. → Horizonte do Exílio",
    timePeriodLabel: "c. Século VIII a.C. (dias dos reis de Judá) → Horizonte do exílio",
    momentTitle: "Reinados de Uzias, Jotão, Acaz e Ezequias · Sombra da Assíria",
    momentNote:
      "O início de Isaías situa-se nos dias dos reis de Judá em meio a tensões internas e à ameaça imperial da Assíria, projetando também o futuro exílio e a restauração.",
  },
  jr: {
    setting:
      "Jeremias atua nos últimos e mais turbulentos anos do reino de Judá até a queda de Jerusalém e o exílio, enfrentando rejeição, incompreensão e o peso de anunciar verdades difíceis.",
    literaryArc:
      "A obra alterna oráculos proféticos, ações simbólicas e confissões pessoais do profeta, mostrando a fidelidade de Deus mesmo quando as estruturas visíveis ruem e a promessa de uma nova aliança.",
    coreTheme:
      "Mesmo em tempos de ruptura e dor profunda, a palavra de Deus permanece viva, molda o coração e sustenta a esperança para o futuro.",
    questionPrompt:
      "Onde este trecho de Jeremias pede fidelidade serena mesmo quando o cenário ao redor parece difícil?",
    eraId: "exilio-retorno",
    span: "c. 627–586 a.C. · Fim de Judá e Exílio",
    timePeriodLabel: "c. 627–586 a.C. (últimos reis de Judá e queda de Jerusalém)",
    momentTitle: "Últimos dias de Judá, queda da cidade e promessa de nova aliança",
    momentNote:
      "Situa-se no momento crítico entre os últimos reis de Judá, o cerco babilônico e o deslocamento para o exílio.",
  },
  lm: {
    setting:
      "Lamentações expressa o luto profundo após a destruição de Jerusalém e do templo e a dor do exílio, dando voz ao choro, à confissão e à busca por esperança no meio das ruínas.",
    literaryArc:
      "Estruturado como cinco poemas fúnebres (muitos em acróstico alfabético), o livro sustenta a tensão entre a dor esmagadora e a memória das misericórdias do Senhor.",
    coreTheme:
      "Mesmo no chão do luto, reconhecer a dor com sinceridade e recordar a misericórdia de Deus que se renova a cada manhã abre espaço para a esperança.",
    questionPrompt:
      "Como este trecho de Lamentações ajuda você a atravessar perdas ou tristezas sem perder a esperança nas misericórdias de Deus?",
    eraId: "exilio-retorno",
    span: "Logo após 586 a.C. · Tempo de Luto",
    timePeriodLabel: "Logo após a queda de Jerusalém (c. 586 a.C. · Início do exílio)",
    momentTitle: "Lamento sobre Jerusalém destruída e confiança na misericórdia",
    momentNote:
      "Localiza-se no impacto imediato da destruição de Jerusalém e do templo, dando voz à dor e à esperança.",
  },
  ez: {
    setting:
      "Ezequiel ministra entre os exilados na Babilônia, usando visões impactantes, sinais proféticos e mensagens de juízo e restauração para um povo longe da terra e do templo.",
    literaryArc:
      "O livro transita da glória de Deus deixando o templo profanado para a denúncia da responsabilidade individual e coletiva e, por fim, a promessa de coração novo e espírito novo.",
    coreTheme:
      "Deus é capaz de substituir um coração de pedra por um coração sensível e restaurar o que parecia morto.",
    questionPrompt:
      "Que renovação interior ou mudança de postura este trecho de Ezequiel aponta para a sua vida hoje?",
    eraId: "exilio-retorno",
    span: "Exílio na Babilônia · c. 593–571 a.C.",
    timePeriodLabel: "Exílio na Babilônia · c. 593–571 a.C.",
    momentTitle: "Ministério profético no exílio babilônico e promessa de coração novo",
    momentNote:
      "Acontece em terra estrangeira, entre os exilados, preparando o povo para uma renovação interior profunda.",
  },
  dn: {
    setting:
      "Daniel acompanha jovens judeus vivendo no exílio sob impérios estrangeiros (Babilônia e Pérsia), chamados a manter fidelidade espiritual e sabedoria em meio a pressões culturais e políticas.",
    literaryArc:
      "Combinando relatos de fidelidade prática na corte com visões apocalípticas sobre a sucessão dos impérios, o livro afirma o domínio de Deus sobre toda a história.",
    coreTheme:
      "Os reinos humanos passam, mas o Reino de Deus permanece firme, sustentando quem decide ser fiel mesmo sob pressão.",
    questionPrompt:
      "Onde este trecho de Daniel encoraja você a manter fidelidade serena em ambientes desafiadores?",
    eraId: "exilio-retorno",
    span: "Exílio Babilônico e Persa (Séc. VI a.C. e seg.)",
    timePeriodLabel: "Horizonte do exílio babilônico e persa (Séc. VI a.C. e seguintes)",
    momentTitle: "Fidelidade na corte imperial e visões sobre o curso dos impérios",
    momentNote:
      "Situa-se no contexto do exílio sob potências estrangeiras, destacando a soberania de Deus sobre os reinos.",
  },
  os: {
    setting:
      "Oséias profetiza no reino do Norte (Israel) em um período de aparente prosperidade material, instabilidade política e profunda infidelidade espiritual e moral.",
    literaryArc:
      "Usando a metáfora dolorosa de um casamento marcado por infidelidade e amor perseverante, o livro expõe a ruptura da aliança e o amor tenaz de Deus que chama de volta.",
    coreTheme:
      "Deus deseja misericórdia e conhecimento real de si mais do que rituais vazios, e seu amor persistente busca restaurar o que se afastou.",
    questionPrompt:
      "O que este trecho de Oséias revela sobre o amor perseverante de Deus e sobre a sinceridade do seu coração?",
    eraId: "reinos-profetas",
    span: "c. Século VIII a.C. · Antes de 722 a.C.",
    timePeriodLabel: "c. Século VIII a.C. · Antes da queda de Samaria (722 a.C.)",
    momentTitle: "Apelo profético à fidelidade da aliança no reino do Norte",
    momentNote:
      "Dirigido ao reino de Israel antes de sua queda, retrata a tensão entre infidelidade e amor leal.",
  },
  jl: {
    setting:
      "Joel parte de uma devastação real causada por pragas de gafanhotos e seca para anunciar o 'Dia do Senhor' e o derramamento do Espírito sobre todo o povo.",
    literaryArc:
      "O livro move-se do clamor de arrependimento comunitário e lamento público para promessas de restauração agrícola, perdão e presença do Espírito.",
    coreTheme:
      "O retorno sincero a Deus abre caminho para a restauração dos anos consumidos e para uma vida animada pelo Espírito.",
    questionPrompt:
      "Que convite ao arrependimento sincero ou à confiança na restauração de Deus este trecho de Joel traz hoje?",
    eraId: "reinos-profetas",
    span: "Horizonte Profético em Judá (a.C.)",
    timePeriodLabel: "Horizonte profético em Judá (pré-exílico ou pós-exílico, a.C.)",
    momentTitle: "Chamado ao arrependimento, restauração e promessa do Espírito",
    momentNote:
      "Liga uma crise concreta na terra ao anúncio do Dia do Senhor e à esperança de renovação.",
  },
  am: {
    setting:
      "Amós, um pastor e cultivador de sicômoros de Judá enviado ao reino do Norte (Israel), fala num tempo de riqueza para poucos, opressão dos pobres, corrupção nos tribunais e religião ritualista.",
    literaryArc:
      "Com linguagem cortante, imagens agrícolas e séries de oráculos e visões, o livro denuncia a desconexão entre culto e justiça social e aponta para a restauração futura.",
    coreTheme:
      "A verdadeira busca a Deus se expressa em retidão, justiça e misericórdia — deixando que a justiça corra como água e a retidão como um rio perene.",
    questionPrompt:
      "Como este trecho de Amós confronta a distância entre fé declarada e prática justa no cotidiano?",
    eraId: "reinos-profetas",
    span: "c. Século VIII a.C. · Antes de 722 a.C.",
    timePeriodLabel: "c. Século VIII a.C. · Antes da queda de Israel (722 a.C.)",
    momentTitle: "Denúncia profética pela justiça e retidão em Israel",
    momentNote:
      "Ocorre num período de prosperidade econômica em Israel que encobria desigualdade e opressão dos mais pobres.",
  },
  ob: {
    setting:
      "Obadias é o menor livro do Antigo Testamento e dirige-se a Edom, povo aparentado a Israel que comemorou e aproveitou-se da queda de Jerusalém.",
    literaryArc:
      "Curto e incisivo, o oráculo contrasta a arrogância de quem se sente seguro nas alturas com o juízo justo de Deus e a restauração final do seu povo.",
    coreTheme:
      "A soberba e a alegria diante da desgraça do próximo não ficam sem resposta; a justiça e o reino pertencem ao Senhor.",
    questionPrompt:
      "Que atitude de humildade e compaixão este trecho de Obadias convida você a cultivar hoje?",
    eraId: "exilio-retorno",
    span: "Horizonte da Queda de Jerusalém (c. Séc. VI a.C.)",
    timePeriodLabel: "Horizonte da queda de Jerusalém (c. Século VI a.C.)",
    momentTitle: "Oráculo diante da queda de Jerusalém e da soberba de Edom",
    momentNote:
      "Situa-se no horizonte da queda de Jerusalém, contrastando a soberba humana com o juízo e a restauração do Senhor.",
  },
  jn: {
    setting:
      "Jonas envia um profeta de Israel a Nínive — capital do império assírio, temida e hostil — para pregar arrependimento, expondo a resistência e o ressentimento do próprio profeta.",
    literaryArc:
      "Narrativa irônica e profunda em quatro capítulos, o livro contrasta a fuga de Jonas e a obediência da criação e dos ninivitas com a compaixão ampla de Deus além das fronteiras de Israel.",
    coreTheme:
      "A misericórdia de Deus alcança quem se volta para Ele e desafia qualquer estreiteza de coração que queira limitar a graça divina.",
    questionPrompt:
      "Onde este trecho de Jonas expõe resistências ou limites no seu próprio coração diante da graça de Deus?",
    eraId: "reinos-profetas",
    span: "Auge Assírio · c. Século VIII a.C.",
    timePeriodLabel: "Horizonte do auge assírio · c. Século VIII a.C.",
    momentTitle: "Missão a Nínive e revelação da misericórdia ampla de Deus",
    momentNote:
      "Usa o cenário da grande potência assíria para confrontar o coração do profeta com a compaixão de Deus.",
  },
  mq: {
    setting:
      "Miquéias profetiza em Judá e Israel no século VIII a.C., denunciando a exploração dos camponeses, a ganância de líderes e falsos profetas enquanto anuncia esperança e o pastor de Belém.",
    literaryArc:
      "Alternando denúncias duras, promessas de restauração e um tribunal poético no capítulo 6, o livro resume o que o Senhor requer de cada pessoa.",
    coreTheme:
      "Deus exige praticar a justiça, amar a misericórdia e andar humildemente com Ele, sustentando o remanescente com fidelidade.",
    questionPrompt:
      "Como este trecho de Miquéias resume o que importa na sua caminhada com Deus e com o próximo hoje?",
    eraId: "reinos-profetas",
    span: "c. Século VIII a.C. · Judá e Israel",
    timePeriodLabel: "c. Século VIII a.C. · Contemporâneo de Isaías",
    momentTitle: "Justiça, misericórdia e humildade em meio às crises do reino",
    momentNote:
      "Contemporâneo de Isaías no século VIII a.C., fala às cidades e campos de Judá e Israel.",
  },
  na: {
    setting:
      "Naum anuncia a queda de Nínive — a mesma cidade que antes ouvira Jonas — trazendo alívio às nações oprimidas pela crueldade imperial assíria.",
    literaryArc:
      "Poético e vigoroso, o livro equilibra a paciência e a bondade de Deus para com os que nele se refugiam com a certeza de que a opressão violenta não dura para sempre.",
    coreTheme:
      "O Senhor é bom, é fortaleza no dia da angústia e conhece os que nele confiam, pondo fim ao domínio da violência.",
    questionPrompt:
      "De que forma este trecho de Naum oferece refúgio e segurança diante de pressões ou injustiças hoje?",
    eraId: "reinos-profetas",
    span: "c. Século VII a.C. · Queda de Nínive (612 a.C.)",
    timePeriodLabel: "c. Século VII a.C. · Próximo à queda de Nínive (612 a.C.)",
    momentTitle: "Anúncio do fim da opressão assíria e refúgio para os que confiam",
    momentNote:
      "Situa-se no ocaso do poderio assírio, trazendo consolo às vítimas da violência imperial.",
  },
  hc: {
    setting:
      "Habacuque nasce de um diálogo honesto entre o profeta e Deus diante da violência interna em Judá e da ameaça iminente dos caldeus (babilônios).",
    literaryArc:
      "Estruturado como perguntas do profeta, respostas de Deus e uma oração-cântico final de confiança, o livro culmina na declaração de que o justo viverá pela fidelidade/fé.",
    coreTheme:
      "Mesmo sem entender todos os caminhos de Deus, o justo vive pela confiança firme nele e encontra alegria no Deus da sua salvação.",
    questionPrompt:
      "O que este trecho de Habacuque ensina sobre esperar em Deus e confiar nele quando os caminhos parecem duros?",
    eraId: "reinos-profetas",
    span: "c. Final do Séc. VII a.C. · Ascensão da Babilônia",
    timePeriodLabel: "c. Final do Século VII a.C. · Ascensão da Babilônia",
    momentTitle: "Clamor diante da injustiça e da ameaça babilônica",
    momentNote:
      "Marca a transição entre a violência interna em Judá e a chegada iminente do poderio caldeu.",
  },
  sf: {
    setting:
      "Sofonias fala em Judá antes da queda de Jerusalém, num tempo de sincretismo religioso, acomodação e injustiça, anunciando o Dia do Senhor e a renovação do remanescente.",
    literaryArc:
      "O livro passa do chamado à humildade e do juízo sobre as nações para uma celebração final de alegria e restauração em que Deus se regozija sobre o seu povo.",
    coreTheme:
      "Buscar a mansidão e a justiça prepara o caminho para a presença restauradora e alegre de Deus.",
    questionPrompt:
      "Que convite à humildade, à renovação ou à confiança na presença de Deus este trecho de Sofonias traz hoje?",
    eraId: "reinos-profetas",
    span: "c. Século VII a.C. · Judá Pré-Exílica",
    timePeriodLabel: "c. Século VII a.C. · Judá antes da queda de Jerusalém",
    momentTitle: "Purificação, humildade e promessa de alegria restaurada",
    momentNote:
      "Situa-se em Judá antes do exílio, convocando à busca da mansidão e da justiça.",
  },
  ag: {
    setting:
      "Ageu fala aos judeus que retornaram do exílio em Jerusalém, onde a reconstrução do templo havia parado por desânimo, prioridades invertidas e dificuldades econômicas.",
    literaryArc:
      "Com quatro mensagens breves e diretas, o profeta exorta o povo a considerar os seus caminhos, reedificar a casa do Senhor e confiar na presença de Deus e na glória futura.",
    coreTheme:
      "Colocar a obra e a presença de Deus no centro, sem desanimar pela simplicidade do começo, abre espaço para a bênção e a presença encorajadora do Senhor.",
    questionPrompt:
      "Onde este trecho de Ageu convida você a reordenar prioridades e dar o próximo passo com ânimo?",
    eraId: "exilio-retorno",
    span: "c. 520 a.C. · Domínio Persa Pós-Exílico",
    timePeriodLabel: "c. 520 a.C. · Domínio persa pós-exílico",
    momentTitle: "Impulso para reedificar o templo em Jerusalém após o retorno",
    momentNote:
      "Acontece no período persa pós-exílico, chamando o povo a retomar a reconstrução com ânimo.",
  },
  zc: {
    setting:
      "Zacarias atua no mesmo período pós-exílico de Ageu, usando visões noturnas simbólicas e oráculos messiânicos para encorajar a reconstrução e apontar para a restauração final de Jerusalém e do rei humilde.",
    literaryArc:
      "Através de visões vívidas, mensageiros e promessas proféticas, o livro assegura que Deus purifica, protege e cumprirá seus propósitos apesar da fraqueza atual.",
    coreTheme:
      "A restauração não depende da força humana, mas da ação purificadora e fiel de Deus que conduz a história à sua conclusão.",
    questionPrompt:
      "Que visão de esperança, purificação ou encorajamento este trecho de Zacarias coloca diante de você hoje?",
    eraId: "exilio-retorno",
    span: "c. 520–518 a.C. · Domínio Persa Pós-Exílico",
    timePeriodLabel: "c. 520–518 a.C. · Domínio persa pós-exílico",
    momentTitle: "Encorajamento pós-exílico e horizonte messiânico",
    momentNote:
      "Contemporâneo de Ageu, sustenta a comunidade que retorna com visões de purificação e esperança.",
  },
  ml: {
    setting:
      "Malaquias encerra os profetas do Antigo Testamento num período pós-exílico marcado por cansaço espiritual, culto rotineiro, desonra ao altar, infidelidade nas alianças e dúvida quanto ao amor de Deus.",
    literaryArc:
      "Escrito em formato de disputas/diálogos entre Deus e o povo ('Em que nos tens amado?'), o livro chama à reverência, à honestidade e à espera do mensageiro e do dia do Senhor.",
    coreTheme:
      "O amor de Deus permanece firme mesmo quando o coração esfria; voltar-se para Ele exige sinceridade, reverência e fidelidade.",
    questionPrompt:
      "Onde este trecho de Malaquias confronta cansaço ou frieza espiritual e chama de volta a uma entrega sincera?",
    eraId: "exilio-retorno",
    span: "Período Persa Tardio (c. Século V a.C.)",
    timePeriodLabel: "Período persa tardio · c. Século V a.C.",
    momentTitle: "Chamado à fidelidade e à reverência no fechamento do Antigo Testamento",
    momentNote:
      "Situa-se no período pós-exílico tardio, preparando o horizonte para o novo tempo anunciado.",
  },
  mt: {
    setting:
      "Mateus escreve num ambiente judaico-cristão marcado pela memória viva da promessa a Abraão e a Davi, pela ferida do exílio na Babilônia e pela presença de Roma sobre a terra, situando Jesus dentro da história real de Israel.",
    literaryArc:
      "Mateus organiza a história em blocos intencionais e liga cada etapa a um propósito teológico claro, apresentando Jesus como o Messias filho de Davi, mestre do Reino dos céus e Emanuel ('Deus conosco').",
    coreTheme:
      "Deus conduz a promessa através do tempo real, revela o Reino dos céus em ação e chama o discípulo a responder com confiança e prática.",
    questionPrompt:
      "O que neste trecho de Mateus revela quem Jesus é e que resposta concreta ele pede na sua caminhada hoje?",
    eraId: "Jesus-evangelhos",
    span: "Século I d.C. · Cumprimento e Ministério de Jesus",
    timePeriodLabel: "Século I d.C. · Domínio romano na Judeia e Galileia",
    momentTitle: "Jesus como Messias filho de Davi e mestre do Reino",
    momentNote:
      "Abre o Novo Testamento conectando a história de Israel a Jesus no contexto do primeiro século d.C. sob Roma.",
  },
  mc: {
    setting:
      "Marcos escreve de forma direta e urgente a comunidades cristãs em meio a tensões e perseguições no primeiro século, retratando Jesus em movimento constante pela Galileia, pelos caminhos e rumo a Jerusalém.",
    literaryArc:
      "Construído com ritmo ágil e cenas marcadas por espanto, incompreensão dos discípulos e revelação gradual, o Evangelho conduz o leitor a reconhecer quem é Jesus no caminho da cruz e do serviço.",
    coreTheme:
      "Seguir Jesus é caminhar com Ele de olhos abertos, deixando para trás o que prende e aprendendo o sentido do serviço e da entrega.",
    questionPrompt:
      "O que este episódio em Marcos revela sobre a urgência e a postura de seguir a Jesus hoje?",
    eraId: "Jesus-evangelhos",
    span: "Século I d.C. · Galileia e Rumo a Jerusalém",
    timePeriodLabel: "Século I d.C. · Ministério de Jesus e primeira geração cristã",
    momentTitle: "Ministério em movimento e caminho do discipulado até a cruz",
    momentNote:
      "Acompanha Jesus em ação e jornada até Jerusalém, com foco no chamado ao seguimento e ao serviço.",
  },
  lc: {
    setting:
      "Lucas escreve com cuidado histórico e sensibilidade social para situar o ministério de Jesus dentro da história humana e da compaixão voltada aos marginalizados, pobres, estrangeiros e buscadores.",
    literaryArc:
      "Com forte ênfase na oração, no Espírito Santo, na mesa compartilhada e na jornada rumo a Jerusalém, Lucas mostra a universalidade e a ternura da salvação trazida por Jesus.",
    coreTheme:
      "Jesus vem buscar e acolher o que estava perdido, transformando encontros simples em espaço de graça, restauração e alegria.",
    questionPrompt:
      "Como este trecho em Lucas amplia o seu olhar de compaixão, oração ou acolhimento hoje?",
    eraId: "Jesus-evangelhos",
    span: "Século I d.C. · História da Salvação",
    timePeriodLabel: "Século I d.C. · Império Romano e ministério de Jesus",
    momentTitle: "Ministério de compaixão, oração e acolhimento de Jesus",
    momentNote:
      "Insere o ministério de Jesus na história universal e destaca a graça alcançando os que estavam à margem.",
  },
  jo: {
    setting:
      "João escreve com linguagem profunda e simbólica para que os leitores creiam que Jesus é o Cristo, o Filho de Deus, em meio a diálogos intensos, sinais e debates sobre luz, vida e verdade.",
    literaryArc:
      "Estruturado em torno de sinais, discursos reveladores ('Eu sou...') e da entrega voluntária de Jesus até a cruz e a ressurreição, o Evangelho convida a um encontro vivo e pessoal com Ele.",
    coreTheme:
      "Em Jesus, a vida e a luz se manifestam de modo pleno, convidando a permanecer nele e viver a partir da sua palavra.",
    questionPrompt:
      "Que convite de confiança, luz ou permanência em Jesus este trecho de João coloca diante de você hoje?",
    eraId: "Jesus-evangelhos",
    span: "Século I d.C. · Sinais, Palavra e Vida",
    timePeriodLabel: "Século I d.C. · Ministério de Jesus e tradição joanina",
    momentTitle: "Revelação da luz e da vida em Jesus até a cruz e ressurreição",
    momentNote:
      "Conduz o leitor a conhecer quem é Jesus por meio de sinais, palavras e sua entrega redentora.",
  },
  at: {
    setting:
      "Atos acompanha os primeiros anos da igreja após a ressurreição e a vinda do Espírito Santo, partindo de Jerusalém pela Judeia, Samaria e rotas do Mediterrâneo greco-romano.",
    literaryArc:
      "A narrativa mostra o crescimento da comunidade, as provações internas e externas e a expansão da mensagem de Cristo além das fronteiras culturais e geográficas iniciais.",
    coreTheme:
      "O Evangelho avança pelo poder do Espírito e pela testemunha fiel de comunidades que aprendem a perseverar, partilhar e anunciar Cristo.",
    questionPrompt:
      "Como este relato em Atos inspira coragem, unidade ou testemunho simples no seu dia a dia?",
    eraId: "igreja-cartas",
    span: "Século I d.C. · Expansão Apostólica",
    timePeriodLabel: "Século I d.C. · Pós-ressurreição e expansão apostólica",
    momentTitle: "Nascimento e expansão da igreja pelo Espírito Santo",
    momentNote:
      "Retrata o início da comunidade cristã após a ressurreição e o avanço do Evangelho por diferentes regiões.",
  },
  rm: {
    setting:
      "Romanos é escrita por Paulo a uma igreja formada por cristãos de origem judaica e gentia em Roma, num contexto de tensões entre tradições culturais e a unidade em Cristo.",
    literaryArc:
      "O argumento desenvolve a justiça de Deus revelada na fé, a libertação em Cristo, a fidelidade de Deus a Israel e a transformação prática da vida comunitária e cotidiana.",
    coreTheme:
      "A graça de Deus alcança sem distinção, reconcilia o ser humano com Ele e molda uma vida nova marcada pela paz, pela esperança e pelo serviço mútuo.",
    questionPrompt:
      "Que verdade da graça ou da vida nova em Romanos precisa firmar a sua consciência hoje?",
    eraId: "igreja-cartas",
    span: "Meados do Século I d.C. · Roma",
    timePeriodLabel: "Meados do Século I d.C. · Igreja em Roma",
    momentTitle: "Exposição da graça, justiça de Deus e vida nova em Cristo",
    momentNote:
      "Situada na expansão apostólica do primeiro século d.C., aborda a unidade e a transformação pela fé em Cristo.",
  },
  "1co": {
    setting:
      "1 Coríntios é dirigida a uma comunidade cristã em Corinto, grande cidade portuária grega marcada por pluralismo cultural, divisões internas, imoralidade, disputas de status e dúvidas sobre a ressurreição.",
    literaryArc:
      "Paulo responde a problemas concretos da igreja centralizando a mensagem da cruz, a unidade do corpo de Cristo, o amor como caminho superior e a esperança firme na ressurreição.",
    coreTheme:
      "A sabedoria de Deus se manifesta na cruz e se expressa na igreja por meio da unidade, do amor e da fidelidade no ordinário.",
    questionPrompt:
      "Onde este trecho de 1 Coríntios chama à unidade, ao amor prático ou à fidelidade em meio às pressões culturais?",
    eraId: "igreja-cartas",
    span: "Meados do Século I d.C. · Corinto",
    timePeriodLabel: "Meados do Século I d.C. · Corinto",
    momentTitle: "Maturidade, unidade e amor na igreja urbana de Corinto",
    momentNote:
      "Trata das tensões práticas e doutrinárias de uma comunidade cristã inserida numa cidade grega movimentada.",
  },
  "2co": {
    setting:
      "2 Coríntios reflete o relacionamento intenso e sensível de Paulo com os cristãos de Corinto, em meio a mal-entendidos, oposição de rivais e sofrimento apostólico.",
    literaryArc:
      "A carta desenvolve o ministério da nova aliança, o poder de Deus aperfeiçoado na fraqueza humana e a generosidade nascida da graça de Cristo que, sendo rico, se fez pobre por nós.",
    coreTheme:
      "A força de Deus resplandece em vasos de barro, transformando fraqueza e aflição em espaço de consolo e testemunho da graça.",
    questionPrompt:
      "Como este trecho de 2 Coríntios ajuda você a enxergar a graça e o poder de Deus em meio às fragilidades?",
    eraId: "igreja-cartas",
    span: "Meados do Século I d.C. · Corinto",
    timePeriodLabel: "Meados do Século I d.C. · Corinto e ministério paulino",
    momentTitle: "Nova aliança, fraqueza humana e poder da graça",
    momentNote:
      "Reflete a caminhada apostólica em meio a desafios e a confiança na graça que atua na fraqueza.",
  },
  gl: {
    setting:
      "Gálatas é escrita às igrejas da Galácia onde alguns ensinavam que os cristãos gentios precisavam submeter-se à Lei mosaica e à circuncisão para pertencer plenamente ao povo de Deus.",
    literaryArc:
      "Paulo defende a legitimidade do seu chamado, argumenta a partir de Abraão e da promessa e contrasta a escravidão legalista com a liberdade vivida pelo Espírito e expressa pelo amor.",
    coreTheme:
      "A justificação e a filiação vêm pela fé em Cristo, e a liberdade cristã se realiza no serviço amoroso e no fruto do Espírito.",
    questionPrompt:
      "Onde este trecho de Gálatas guarda você da legalidade ou da dispersão e convida a viver pelo Espírito?",
    eraId: "igreja-cartas",
    span: "Século I d.C. · Galácia",
    timePeriodLabel: "Século I d.C. · Comunidades da Galácia",
    momentTitle: "Liberdade pela fé em Cristo e vida guiada pelo Espírito",
    momentNote:
      "Surge diante de debates sobre a identidade do povo de Deus e a centralidade da graça e da promessa.",
  },
  ef: {
    setting:
      "Efésios dirige-se a comunidades cristãs em contexto urbano marcado por cultos pagãos e divisões sociais, convocando os crentes a enxergarem sua identidade em Cristo e sua unidade na igreja.",
    literaryArc:
      "A carta combina uma primeira metade de louvor e visão espiritual sobre a obra de Cristo com uma segunda metade prática sobre unidade, maturidade, santidade e firmeza no dia a dia.",
    coreTheme:
      "A igreja é chamada a viver à altura da vocação que recebeu em Cristo, crescendo em amor, unidade e discernimento.",
    questionPrompt:
      "Qual aspecto da identidade em Cristo ou da prática diária em Efésios você quer viver com mais clareza hoje?",
    eraId: "igreja-cartas",
    span: "Século I d.C. · Unidade em Cristo",
    timePeriodLabel: "Século I d.C. · Tradição paulina e comunidades urbanas",
    momentTitle: "Identidade em Cristo, unidade da igreja e caminhada prática",
    momentNote:
      "Olha para a obra de Cristo reunindo pessoas de diferentes origens numa comunidade unida e transformada.",
  },
  fp: {
    setting:
      "Filipenses é escrita por Paulo a partir da prisão a uma igreja querida e parceira em Filipos, que apoiou seu ministério apesar das dificuldades e precisava manter unidade e humildade.",
    literaryArc:
      "Marcada por gratidão, pelo hino da humildade e exaltação de Cristo e pelo foco no que é verdadeiro, nobre e justo, a carta apresenta uma alegria que não depende de circunstâncias favoráveis.",
    coreTheme:
      "A alegria cristã floresce na comunhão com Cristo, na mente humilde que imita Jesus e na confiança serena em todas as circunstâncias.",
    questionPrompt:
      "O que neste trecho de Filipenses cultiva alegria, humildade ou paz firme no seu dia a dia?",
    eraId: "igreja-cartas",
    span: "Século I d.C. · Filipos",
    timePeriodLabel: "Século I d.C. · Filipos e contexto de prisão apostólica",
    momentTitle: "Alegria, humildade e parceria no Evangelho em Filipos",
    momentNote:
      "Escrita em contexto de limitação e prova, exalta a alegria firme e a unidade em Cristo.",
  },
  cl: {
    setting:
      "Colossenses trata de uma comunidade no vale do Lico exposta a filosofias e tradições que relativizavam a suficiência de Cristo.",
    literaryArc:
      "A carta exalta a supremacia absoluta de Cristo sobre toda a criação e sobre todo poder espiritual, mostrando como estar enraizado nele transforma a vida nova e os relacionamentos.",
    coreTheme:
      "Em Cristo habita corporalmente toda a plenitude da divindade, e nele encontramos suficiência, renovação e paz.",
    questionPrompt:
      "Como este trecho de Colossenses ajuda você a manter Cristo no centro diante das influências ao redor?",
    eraId: "igreja-cartas",
    span: "Século I d.C. · Vale do Lico",
    timePeriodLabel: "Século I d.C. · Vale do Lico",
    momentTitle: "Supremacia e suficiência de Cristo sobre todas as coisas",
    momentNote:
      "Dirigida a uma comunidade exposta a influências diversas, afirma a plenitude encontrada em Cristo.",
  },
  "1ts": {
    setting:
      "1 Tessalonicenses é dirigida a uma igreja jovem em Tessalônica que havia recebido o Evangelho em meio a forte oposição e tinha dúvidas sobre os irmãos que já haviam morrido antes da volta de Cristo.",
    literaryArc:
      "Paulo encoraja a comunidade por sua fé ativa, amor e esperança, instrui sobre pureza e trabalho ordeiro e consola com a esperança da ressurreição e do encontro com o Senhor.",
    coreTheme:
      "A fé verdadeira se traduz em amor trabalhador e esperança viva que consola e sustenta na caminhada.",
    questionPrompt:
      "Que encorajamento ou esperança este trecho de 1 Tessalonicenses traz para o seu momento atual?",
    eraId: "igreja-cartas",
    span: "Meados do Século I d.C. · Tessalônica",
    timePeriodLabel: "Meados do Século I d.C. · Tessalônica",
    momentTitle: "Encorajamento de uma igreja jovem em fé, amor e esperança",
    momentNote:
      "Acompanha uma comunidade recém-formada em meio a pressões e perguntas sobre o futuro.",
  },
  "2ts": {
    setting:
      "2 Tessalonicenses escreve novamente à mesma comunidade diante de perseguições contínuas e de confusão causada por boatos sobre a iminência do Dia do Senhor e ociosidade de alguns.",
    literaryArc:
      "Paulo consola os perseguidos com a justiça de Deus, esclarece sinais que antecedem a vinda do Senhor e exorta à firmeza e ao trabalho tranquilo e responsável.",
    coreTheme:
      "A fidelidade de Deus guarda os seus em meio às provações e chama a viver com sobriedade, constância e responsabilidade.",
    questionPrompt:
      "Onde este trecho de 2 Tessalonicenses pede firmeza e constância serena no dia a dia?",
    eraId: "igreja-cartas",
    span: "Meados do Século I d.C. · Tessalônica",
    timePeriodLabel: "Meados do Século I d.C. · Tessalônica",
    momentTitle: "Firmeza na provação, discernimento e rotina responsável",
    momentNote:
      "Orienta a comunidade a não se abalar por rumores e a manter constância tranquila.",
  },
  "1tm": {
    setting:
      "1 Timóteo é uma carta pastoral de Paulo a seu jovem colaborador Timóteo em Éfeso, orientando sobre a sã doutrina, a oração, a liderança íntegra e a ordem da comunidade cristã.",
    literaryArc:
      "A carta combina advertências contra falsos ensinos e especulações vazias com instruções práticas sobre caráter, piedade, cuidado com os necessitados e fidelidade ao depósito recebido.",
    coreTheme:
      "A vida da igreja e do líder se firma na sã doutrina, no amor puro, na integridade de caráter e na piedade.",
    questionPrompt:
      "Que princípio de integridade, fé ou cuidado comunitário em 1 Timóteo se aplica diretamente a você hoje?",
    eraId: "igreja-cartas",
    span: "Século I d.C. · Éfeso",
    timePeriodLabel: "Século I d.C. · Éfeso e ministério pastoral",
    momentTitle: "Sã doutrina, piedade e caráter na vida comunitária",
    momentNote:
      "Oferece orientação pastoral para cultivar fidelidade ao ensino e integridade na igreja.",
  },
  "2tm": {
    setting:
      "2 Timóteo é a última carta de Paulo, escrita em prisão severa e isolamento, exortando Timóteo a não se envergonhar do Evangelho e a guardar a tradição viva.",
    literaryArc:
      "Com tom pessoal, pastoral e firme, Paulo chama Timóteo a reavivar o dom de Deus, perseverar nas Escrituras e transmitir o ensino fiel a outras pessoas idôneas.",
    coreTheme:
      "O Evangelho não produz espírito de covardia, mas de poder, amor e equilíbrio, sustentando quem permanece firme na Palavra.",
    questionPrompt:
      "Como este trecho de 2 Timóteo encoraja você a permanecer firme e fiel mesmo quando há desgaste ou oposição?",
    eraId: "igreja-cartas",
    span: "Final do Século I d.C. · Testemunho",
    timePeriodLabel: "Final do Século I d.C. · Testemunho apostólico",
    momentTitle: "Fidelidade às Escrituras e coragem em tempos difíceis",
    momentNote:
      "Apresenta um chamado firme e afetuoso à perseverança, à memória da fé e à transmissão fiel.",
  },
  tt: {
    setting:
      "Tito é escrita a Tito na ilha de Creta, onde as comunidades precisavam de liderança madura, ensino saudável e testemunho coerente diante de uma cultura marcada por desordem e falsas alegações.",
    literaryArc:
      "A carta liga estreitamente a graça salvadora de Deus que educa para uma vida piedosa à qualificação de líderes e ao bom comportamento prático em sociedade.",
    coreTheme:
      "A graça de Deus não apenas perdoa, mas ensina a viver de modo sensato, justo e piedoso no mundo presente.",
    questionPrompt:
      "De que forma a graça descrita neste trecho de Tito educa e transforma a sua prática diária?",
    eraId: "igreja-cartas",
    span: "Século I d.C. · Creta",
    timePeriodLabel: "Século I d.C. · Creta",
    momentTitle: "Graça que transforma o cotidiano e qualifica o testemunho",
    momentNote:
      "Conecta a educação da graça de Deus a uma vida prática, sensata e íntegra.",
  },
  fm: {
    setting:
      "Filemom é uma carta breve e pessoal de Paulo a Filemom (e à igreja em sua casa) a respeito de Onésimo, um escravo que fugira, tornara-se cristão por meio de Paulo e agora retorna.",
    literaryArc:
      "Em vez de impor autoridade rígida, Paulo apela ao amor, à reconciliação e à mudança de relação em Cristo, acolhendo Onésimo como irmão amado.",
    coreTheme:
      "O Evangelho transforma relações humanas profundas, chamando ao perdão, à reconciliação e ao reconhecimento da dignidade do outro em Cristo.",
    questionPrompt:
      "Que relação, perdão ou gesto de acolhimento este trecho de Filemom ilumina na sua vida hoje?",
    eraId: "igreja-cartas",
    span: "Século I d.C. · Reconciliação",
    timePeriodLabel: "Século I d.C. · Comunidade doméstica cristã",
    momentTitle: "Reconciliação e fraternidade transformada pelo Evangelho",
    momentNote:
      "Mostra a graça atuando nas relações humanas e no acolhimento mútuo em Cristo.",
  },
  hb: {
    setting:
      "Hebreus é dirigida a cristãos de origem judaica que enfrentavam cansaço, pressão social e tentação de recuar, mostrando a superioridade e a plenitude de Jesus Cristo.",
    literaryArc:
      "O autor apresenta Jesus como Filho superior aos anjos, mediador de uma aliança melhor e sumo sacerdote perfeito, e conclama à fé perseverante ('corramos com perseverança').",
    coreTheme:
      "Em Jesus temos acesso confiante a Deus e um fundamento inabalável que nos sustenta para não retroceder.",
    questionPrompt:
      "Onde este trecho de Hebreus convida você a fixar o olhar em Jesus e perseverar com confiança?",
    eraId: "igreja-cartas",
    span: "Século I d.C. · Plenitude em Cristo",
    timePeriodLabel: "Século I d.C. · Comunidade judaico-cristã do primeiro século",
    momentTitle: "Fixar o olhar em Jesus como mediador e âncora da fé",
    momentNote:
      "Dialoga com as promessas e figuras do Antigo Testamento para mostrar sua plenitude em Cristo.",
  },
  tg: {
    setting:
      "Tiago dirige-se às doze tribos na dispersão com uma sabedoria prática e incisiva sobre provações, língua, riqueza, imparcialidade e fé viva.",
    literaryArc:
      "Estruturado como um mosaico de exortações diretas e imagens do cotidiano, o livro mostra que a fé autêntica se reconhece nas obras, na mansidão e na coerência.",
    coreTheme:
      "A fé genuína não fica apenas no discurso: ela amadurece nas provações, cuida da palavra e se mostra em misericórdia e ação.",
    questionPrompt:
      "Que prova, palavra ou atitude prática em Tiago pede mais coerência entre fé e vida hoje?",
    eraId: "igreja-cartas",
    span: "Século I d.C. · Sabedoria Prática",
    timePeriodLabel: "Século I d.C. · Comunidades na dispersão",
    momentTitle: "Fé em ação, sabedoria do alto e integridade diária",
    momentNote:
      "Traz exortações diretas para a vida diária da comunidade em meio às provações.",
  },
  "1pe": {
    setting:
      "1 Pedro escreve a comunidades cristãs espalhadas pela Ásia Menor que viviam como 'estrangeiros e peregrinos', sofrendo hostilidade, calúnia e marginalização por causa do nome de Cristo.",
    literaryArc:
      "A carta ancora a esperança na ressurreição de Jesus, chama à santidade e ao amor fraternal e aponta o exemplo de Cristo que sofreu injustamente confiando no Pai.",
    coreTheme:
      "A esperança viva em Cristo sustenta a conduta íntegra, o amor sincero e a confiança serena mesmo quando há sofrimento injusto.",
    questionPrompt:
      "Como este trecho de 1 Pedro firma a sua esperança e a sua postura em meio às pressões do caminho?",
    eraId: "igreja-cartas",
    span: "Século I d.C. · Ásia Menor",
    timePeriodLabel: "Século I d.C. · Ásia Menor",
    momentTitle: "Esperança viva e conduta íntegra em meio à hostilidade",
    momentNote:
      "Dirigida a cristãos em contexto de tensão social, firma o olhar na ressurreição e no exemplo de Cristo.",
  },
  "2pe": {
    setting:
      "2 Pedro busca firmar os leitores contra falsos mestres e zombadores que distorciam a verdade e questionavam a promessa da vinda do Senhor.",
    literaryArc:
      "A carta exorta ao crescimento na graça e no conhecimento de Cristo, recorda a firmeza da palavra profética e convida a viver em santidade aguardando novos céus e nova terra.",
    coreTheme:
      "Crescer no conhecimento verdadeiro de Cristo e guardar a Palavra protege contra o engano e firma a esperança.",
    questionPrompt:
      "Que virtude ou firmeza na verdade este trecho de 2 Pedro convida você a cultivar hoje?",
    eraId: "igreja-cartas",
    span: "Final do Século I d.C.",
    timePeriodLabel: "Final do Século I d.C.",
    momentTitle: "Crescimento no conhecimento de Cristo e vigilância",
    momentNote:
      "Convida a aprofundar o conhecimento de Cristo e a manter firmeza diante de distorções.",
  },
  "1jo": {
    setting:
      "1 João é escrita a comunidades atingidas por divisões e ensinos que diminuíam a real humanidade ou a obra redentora de Jesus, oferecendo critérios claros de comunhão.",
    literaryArc:
      "Tecida por temas recorrentes de luz, verdade, obediência, amor fraternal e filiação a Deus, a carta convida à certeza e à alegria plena na comunhão com o Pai e o Filho.",
    coreTheme:
      "Deus é luz e amor, e a comunhão real com Ele se manifesta em andar na verdade, crer em Jesus e amar os irmãos.",
    questionPrompt:
      "O que este trecho de 1 João revela sobre comunhão com Deus, verdade e amor prático hoje?",
    eraId: "igreja-cartas",
    span: "Final do Século I d.C.",
    timePeriodLabel: "Final do Século I d.C. · Tradição joanina",
    momentTitle: "Caminhar na luz, crer em Jesus e amar na prática",
    momentNote:
      "Oferece sinais claros de comunhão real com Deus e com os irmãos no cotidiano.",
  },
  "2jo": {
    setting:
      "2 João é uma carta breve dirigida à 'senhora eleita e aos seus filhos' (uma comunidade local), unindo o chamado ao amor mútuo com o cuidado diante de mestres que negavam a vinda de Jesus em carne.",
    literaryArc:
      "A carta entrelaça verdade e amor como inseparáveis: andar na verdade gera amor, e o amor autêntico guarda a doutrina de Cristo.",
    coreTheme:
      "Amor cristão e fidelidade à verdade de Cristo caminham juntos e orientam como acolhemos e apoiamos o ensino.",
    questionPrompt:
      "Como você equilibra amor acolhedor e fidelidade à verdade a partir deste trecho de 2 João?",
    eraId: "igreja-cartas",
    span: "Final do Século I d.C.",
    timePeriodLabel: "Final do Século I d.C.",
    momentTitle: "Equilíbrio entre amor e fidelidade à verdade de Cristo",
    momentNote:
      "Mostra que amor genuíno e fidelidade à verdade caminharam juntos na vida das primeiras igrejas.",
  },
  "3jo": {
    setting:
      "3 João dirige-se a Gaio, elogiando sua hospitalidade para com irmãos itinerantes, enquanto contrasta a postura de Diótrefes e o bom testemunho de Demétrio.",
    literaryArc:
      "Breve e prática, a carta mostra como a hospitalidade e o apoio mútuo fortalecem a obra da verdade na prática cotidiana da igreja.",
    coreTheme:
      "Andar na verdade se vê no acolhimento generoso aos que servem e na imitação do que é bom.",
    questionPrompt:
      "Que gesto concreto de hospitalidade, apoio ou bom testemunho este trecho de 3 João inspira hoje?",
    eraId: "igreja-cartas",
    span: "Final do Século I d.C.",
    timePeriodLabel: "Final do Século I d.C.",
    momentTitle: "Acolhimento generoso e fidelidade prática no serviço",
    momentNote:
      "Destaca a importância de apoiar quem serve à verdade e cultivar boas práticas na comunidade.",
  },
  jd: {
    setting:
      "Judas exorta os leitores a batalharem pela fé entregue uma vez por todas aos santos diante de pessoas que infiltravam-se na comunidade transformando a graça em pretexto para imoralidade e rebeldia.",
    literaryArc:
      "Usando exemplos históricos, advertências vigorosas e uma doxologia final de confiança em Deus, a carta chama à vigilância, à edificação na fé e à misericórdia.",
    coreTheme:
      "Guardar-se no amor de Deus, edificar-se na fé e estender misericórdia aos que vacilam mantêm a comunidade firme.",
    questionPrompt:
      "Como este trecho de Judas chama você à vigilância, à firmeza na fé e à misericórdia hoje?",
    eraId: "igreja-cartas",
    span: "Final do Século I d.C.",
    timePeriodLabel: "Final do Século I d.C.",
    momentTitle: "Guardar-se no amor de Deus e edificar-se na fé",
    momentNote:
      "Chama a comunidade a permanecer firme na fé recebida e a agir com discernimento e misericórdia.",
  },
  ap: {
    setting:
      "Apocalipse fala a sete igrejas da Ásia Menor confrontadas por pressões culturais, idolatria imperial e perseguição, oferecendo visão celestial para resistir sem perder a esperança.",
    literaryArc:
      "Usando imagens simbólicas ricas e contrastes entre impérios passageiros e o trono de Deus e do Cordeiro, o livro desmascara o mal e firma a vitória final de Deus.",
    coreTheme:
      "Mesmo quando o mundo parece dominado por forças hostis, Cristo reina, sustenta os seus e garante a renovação de todas as coisas.",
    questionPrompt:
      "Que esperança ou firmeza este trecho de Apocalipse traz para o que você enfrenta hoje?",
    eraId: "igreja-cartas",
    span: "Final do Século I d.C. · Ásia Menor",
    timePeriodLabel: "Final do Século I d.C. · Ásia Menor",
    momentTitle: "Soberania do Cordeiro e promessa de renovação final",
    momentNote:
      "Oferece às igrejas sob pressão uma visão da soberania de Deus e da esperança definitiva.",
  },
};

function detectBookFromReference(reference: string) {
  const normRef = normalizeText(reference);
  return BIBLE_BOOKS.find((b) => normRef.startsWith(normalizeText(b.name)));
}

function extractChapterNumber(reference: string): number | null {
  const match = reference.match(/(\d+)(?::|$)/);
  if (!match) return null;
  const num = Number(match[1]);
  return Number.isFinite(num) && num >= 1 ? num : null;
}

function buildTimelineContext(params: {
  bookId: string;
  testament: "AT" | "NT";
  chapterNum: number | null;
  profile?: BookProfile | undefined;
}): TimelineContext {
  const { bookId, testament, chapterNum, profile } = params;

  const fallbackEraId: BiblicalEraId =
    testament === "NT"
      ? bookId === "at" || bookId.length >= 2
        ? "igreja-cartas"
        : "Jesus-evangelhos"
      : "reinos-profetas";

  const activeEraId = profile?.eraId ?? fallbackEraId;
  const activeEra =
    BIBLICAL_ERAS.find((e) => e.id === activeEraId) ?? BIBLICAL_ERAS[2]!;

  let activeSpan = profile?.span ?? activeEra.span;
  let timePeriodLabel =
    profile?.timePeriodLabel ??
    (testament === "AT"
      ? "Horizonte histórico do Antigo Testamento (a.C.)"
      : "Século I d.C. · Horizonte do Novo Testamento");
  let exactMomentTitle = profile?.momentTitle ?? activeEra.label;
  let exactMomentNote =
    profile?.momentNote ??
    "Situa esta passagem no fluxo histórico da narrativa bíblica.";

  if (bookId === "is" && chapterNum === 1) {
    activeSpan = "c. Século VIII a.C. · Reinados de Uzias a Ezequias";
    timePeriodLabel = "c. Século VIII a.C. (dias dos reis de Judá) · Sombra da Assíria";
    exactMomentTitle = "Abertura de Isaías em Judá sob ameaça assíria";
    exactMomentNote =
      "O capítulo 1 situa-se nos dias dos reis Uzias, Jotão, Acaz e Ezequias: Judá vive tensões internas e a sombra da expansão assíria, enquanto o profeta já anuncia o juízo e a restauração.";
  }

  return {
    eras: BIBLICAL_ERAS,
    activeEraId,
    activeEraLabel: activeEra.label,
    activeSpan,
    timePeriodLabel,
    exactMomentTitle,
    exactMomentNote,
  };
}

function buildSummaryPoints(params: {
  reference: string;
  bookName: string;
  groupLabel: string;
  profile?: BookProfile | undefined;
  cleanText: string;
  normAll: string;
  hasDialogue: boolean;
  hasJourney: boolean;
}): string[] {
  const {
    reference,
    bookName,
    profile,
    cleanText,
    normAll,
    hasDialogue,
    hasJourney,
  } = params;

  const firstPoint = profile
    ? `Panorama (${reference}): ${profile.coreTheme}`
    : `Panorama (${reference}): foco central da leitura em ${bookName}.`;

  let secondPoint =
    "Leitura atenta: observe quem fala, quem escuta e qual tensão ou promessa se destaca na passagem.";

  if (normAll.includes("soberba") || normAll.includes("edom")) {
    secondPoint =
      "Tensão do texto: a soberba e a autossuficiência contrastam com a justiça e a soberania do Senhor sobre o que parece seguro.";
  } else if (hasDialogue) {
    secondPoint =
      "Movimento do diálogo: repare nas perguntas, objeções ou clamores e no que a resposta revela sobre o caminho.";
  } else if (hasJourney) {
    secondPoint =
      "Movimento do caminho: observe o deslocamento, a escolha envolvida e a postura exigida de quem acompanha.";
  } else if (cleanText) {
    secondPoint =
      "Fio da leitura: identifique a ideia principal que amarra os versículos e o contraste que ela estabelece.";
  }

  const thirdPoint = cleanText
    ? `Aplicação prática: leve para as suas anotações o que ${reference} pede na sua rotina hoje.`
    : `Na Bíblia impressa: sublinhe em ${reference} o versículo que mais chama atenção e anote por que ele tocou você.`;

  return [firstPoint, secondPoint, thirdPoint];
}

export function buildPassageContextAnalysis(
  reference: string,
  passageText: string,
): PassageContextAnalysis {
  const book = detectBookFromReference(reference);
  const cleanText = passageText.replace(/\s+/g, " ").trim();
  const normAll = normalizeText(`${reference} ${cleanText}`);
  const chapterNum = extractChapterNumber(reference);

  const testament = book?.testament ?? "NT";
  const groupLabel = book
    ? getBookGroupLabel(book.id, testament)
    : "narrativa bíblica";
  const bookName = book?.name ?? reference.split(/\s+\d/)[0] ?? "esta passagem";
  const profile = book ? BOOK_PROFILES[book.id] : undefined;

  const hasDialogue =
    normAll.includes("disse") ||
    normAll.includes("pergunt") ||
    normAll.includes("respondeu") ||
    normAll.includes("clamou") ||
    normAll.includes("grit");

  const hasJourney =
    normAll.includes("caminho") ||
    normAll.includes("segui") ||
    normAll.includes("and") ||
    normAll.includes("saiu") ||
    normAll.includes("foi");

  const chapterPhrase = chapterNum
    ? ` (capítulo ${chapterNum}${book ? ` de ${book.chapters}` : ""})`
    : "";

  const historicalContext = profile
    ? `${profile.setting} Ao ler ${reference}${chapterPhrase} em ${bookName} (${testament === "AT" ? "Antigo Testamento" : "Novo Testamento"}), observe o cenário histórico, a audiência original e o diálogo com a sua Bíblia impressa.`
    : `${bookName} integra ${groupLabel} (${testament === "AT" ? "Antigo Testamento" : "Novo Testamento"}${book ? `, ${book.chapters} capítulos` : ""}). Ao ler ${reference}${chapterPhrase}, considere o ambiente histórico e cultural, as práticas sociais da época e a audiência original a quem o texto foi dirigido.`;

  const sceneFocus = hasJourney
    ? `Em ${reference}, o motivo do caminho e do deslocamento ganha destaque: observe como cada movimento ou encontro transforma a postura de quem participa da cena.`
    : hasDialogue
      ? `Em ${reference}, o diálogo revela intenções, perguntas e respostas decisivas; compare o que é dito aqui com os versículos vizinhos para perceber a virada do trecho.`
      : `Observe em ${reference} as palavras repetidas, os contrastes e o fio que liga este trecho ao que vem antes e depois no capítulo.`;

  const literaryConnection = profile
    ? `${profile.literaryArc} ${sceneFocus}`
    : `Dentro de ${bookName} (${groupLabel}), ${sceneFocus} Relacione os conceitos centrais de ${reference} com o propósito geral do livro.`;

  const centralSynthesis = profile
    ? `Em ${reference} (${bookName}), ${profile.coreTheme.charAt(0).toLowerCase()}${profile.coreTheme.slice(1)} ${
        cleanText
          ? "A leitura atenta convida a acolher sem pressa o que o texto revela sobre Deus, sobre a condição humana e sobre a resposta que ele pede hoje."
          : "Abra sua Bíblia impressa nesta passagem e registre o que se destaca no movimento central do texto."
      }`
    : cleanText
      ? `Em ${reference} (${bookName}), a leitura atenta convida a perceber o movimento principal do texto sem pressa — acolhendo o que ele revela sobre Deus, sobre a condição humana e sobre a resposta que ele pede hoje.`
      : `Em ${reference} (${bookName}), o convite é abrir espaço para a leitura calma do texto na sua Bíblia impressa e registrar o que se destaca ao longo da passagem.`;

  const summaryPoints = buildSummaryPoints({
    reference,
    bookName,
    groupLabel,
    profile,
    cleanText,
    normAll,
    hasDialogue,
    hasJourney,
  });

  const reflectionQuestion = profile
    ? profile.questionPrompt
    : `Diante de ${reference} em ${bookName}, qual verdade ou convite do texto toca mais de perto a sua realidade hoje?`;

  const timeline = buildTimelineContext({
    bookId: book?.id ?? "mt",
    testament,
    chapterNum,
    profile,
  });

  return {
    historicalContext,
    literaryConnection,
    centralSynthesis,
    summaryPoints,
    reflectionQuestion,
    timeline,
  };
}