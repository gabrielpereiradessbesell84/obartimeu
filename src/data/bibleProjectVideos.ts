export interface BibleProjectVideoItem {
  id: string;
  bookId: string;
  title: string;
  passageScope: string;
  chapterStart?: number;
  chapterEnd?: number;
  summary: string;
  url: string;
}

export const BIBLE_PROJECT_VIDEOS: BibleProjectVideoItem[] = [
  {
    id: "bp-gn-overview",
    bookId: "gn",
    title: "Guia de Gênesis — BibleProject",
    passageScope: "Gênesis 1–50",
    chapterStart: 1,
    chapterEnd: 50,
    summary:
      "Apresenta o livro fundamental da Bíblia, destacando os padrões literários e temas recorrentes que narram a criação do mundo por Deus e seu esforço para cultivar um relacionamento amoroso com a humanidade.",
    url: "https://bibleproject.com/pt-br/guides/genesis/",
  },
  {
    id: "bp-ex-overview",
    bookId: "ex",
    title: "Guia de Êxodo — BibleProject",
    passageScope: "Êxodo 1–40",
    chapterStart: 1,
    chapterEnd: 40,
    summary:
      "Explora a história de Deus destruindo um império assassino e escravagista para libertar os israelitas e conduzi-los, junto a todos os que se unirem a eles, a uma nova vida em uma terra abundante.",
    url: "https://bibleproject.com/pt-br/guides/exodo/",
  },
  {
    id: "bp-lv-overview",
    bookId: "lv",
    title: "Guia de Levítico — BibleProject",
    passageScope: "Levítico 1–27",
    chapterStart: 1,
    chapterEnd: 27,
    summary:
      "Detalha o acordo firmado por Deus com Israel durante o êxodo, ajudando a enxergar como os seres humanos podem novamente viver na presença de Deus.",
    url: "https://bibleproject.com/pt-br/guides/levitico/",
  },
  {
    id: "bp-nm-overview",
    bookId: "nm",
    title: "Guia de Números — BibleProject",
    passageScope: "Números 1–36",
    chapterStart: 1,
    chapterEnd: 36,
    summary:
      "Acompanha a travessia de 40 anos de Israel pelo deserto após a saída do Egito, destacando os testes que o povo enfrentou ao aprender a confiar em Deus.",
    url: "https://bibleproject.com/pt-br/guides/numeros/",
  },
  {
    id: "bp-dt-overview",
    bookId: "dt",
    title: "Guia de Deuteronômio — BibleProject",
    passageScope: "Deuteronômio 1–34",
    chapterStart: 1,
    chapterEnd: 34,
    summary:
      "Situa os discursos finais de Moisés aos israelitas às portas da terra prometida por Deus, após 40 anos vagando pelo deserto.",
    url: "https://bibleproject.com/pt-br/guides/deutoronomio/",
  },
  {
    id: "bp-js-overview",
    bookId: "js",
    title: "Guia de Josué — BibleProject",
    passageScope: "Josué 1–24",
    chapterStart: 1,
    chapterEnd: 24,
    summary:
      "Apresenta Josué assumindo o lugar de Moisés como novo líder de Israel e guiando a próxima geração para sua nova terra em Canaã.",
    url: "https://bibleproject.com/pt-br/guides/josue/",
  },
  {
    id: "bp-jz-overview",
    bookId: "jz",
    title: "Guia de Juízes — BibleProject",
    passageScope: "Juízes 1–21",
    chapterStart: 1,
    chapterEnd: 21,
    summary:
      "Explora as histórias que descrevem a decadência progressiva de Israel durante o período em que os juízes atuavam como seus principais líderes.",
    url: "https://bibleproject.com/pt-br/guides/juizes/",
  },
  {
    id: "bp-rt-overview",
    bookId: "rt",
    title: "Guia de Rute — BibleProject",
    passageScope: "Rute 1–4",
    chapterStart: 1,
    chapterEnd: 4,
    summary:
      "Situa a narrativa teologicamente marcante do período dos juízes sobre a moabita Rute, sua fidelidade à sogra Noemi e a redenção que ambas experimentam por meio de Boaz.",
    url: "https://bibleproject.com/pt-br/guides/rute/",
  },
  {
    id: "bp-1sm-overview",
    bookId: "1sm",
    title: "Guia de 1 e 2 Samuel — BibleProject",
    passageScope: "1 Samuel 1–31",
    chapterStart: 1,
    chapterEnd: 31,
    summary:
      "Apresenta o panorama de 1 e 2 Samuel, originalmente compostos como um único livro histórico, narrando Samuel, Saul e Davi na transição de Israel de sociedade tribal para nação estabelecida.",
    url: "https://bibleproject.com/pt-br/guides/samuel/",
  },
  {
    id: "bp-2sm-overview",
    bookId: "2sm",
    title: "Guia de 1 e 2 Samuel — BibleProject",
    passageScope: "2 Samuel 1–24",
    chapterStart: 1,
    chapterEnd: 24,
    summary:
      "Acompanha o conjunto histórico de 1 e 2 Samuel, destacando as histórias de Samuel, Saul e Davi no período em que Israel passa de sociedade tribal a nação estabelecida.",
    url: "https://bibleproject.com/pt-br/guides/samuel/",
  },
  {
    id: "bp-1rs-overview",
    bookId: "1rs",
    title: "Guia de 1 e 2 Reis — BibleProject",
    passageScope: "1 Reis 1–22",
    chapterStart: 1,
    chapterEnd: 22,
    summary:
      "Contextualiza 1 e 2 Reis, compostos originalmente como um único livro histórico, acompanhando os reis de Israel depois de Davi, a divisão do reino e o exílio resultante do afastamento de Deus.",
    url: "https://bibleproject.com/pt-br/guides/reis/",
  },
  {
    id: "bp-2rs-overview",
    bookId: "2rs",
    title: "Guia de 1 e 2 Reis — BibleProject",
    passageScope: "2 Reis 1–25",
    chapterStart: 1,
    chapterEnd: 25,
    summary:
      "Apresenta a trajetória dos reis de Israel que surgiram depois de Davi, incluindo a divisão do reino e o exílio decorrente da decisão de se afastarem dos caminhos de Deus.",
    url: "https://bibleproject.com/pt-br/guides/reis/",
  },
  {
    id: "bp-1cr-overview",
    bookId: "1cr",
    title: "Guia de 1 e 2 Crônicas — BibleProject",
    passageScope: "1 Crônicas 1–29",
    chapterStart: 1,
    chapterEnd: 29,
    summary:
      "Originalmente composto como um único livro histórico com 2 Crônicas, resume a história da Bíblia hebraica desde a Criação até o retorno de Israel do exílio.",
    url: "https://bibleproject.com/pt-br/guides/cronicas/",
  },
  {
    id: "bp-2cr-overview",
    bookId: "2cr",
    title: "Guia de 1 e 2 Crônicas — BibleProject",
    passageScope: "2 Crônicas 1–36",
    chapterStart: 1,
    chapterEnd: 36,
    summary:
      "Continua o livro histórico único de 1 e 2 Crônicas, sintetizando a história da Bíblia hebraica desde a Criação até o retorno de Israel do exílio.",
    url: "https://bibleproject.com/pt-br/guides/cronicas/",
  },
  {
    id: "bp-ed-overview",
    bookId: "ed",
    title: "Guia de Esdras e Neemias — BibleProject",
    passageScope: "Esdras 1–10",
    chapterStart: 1,
    chapterEnd: 10,
    summary:
      "Em conjunto com Neemias, narra as histórias e lutas dos exilados israelitas que retornam para reconstruir o templo e os muros de Jerusalém sob a liderança de homens como Esdras e Neemias.",
    url: "https://bibleproject.com/pt-br/guides/esdras-neemias/",
  },
  {
    id: "bp-ne-overview",
    bookId: "ne",
    title: "Guia de Esdras e Neemias — BibleProject",
    passageScope: "Neemias 1–13",
    chapterStart: 1,
    chapterEnd: 13,
    summary:
      "Acompanha, junto a Esdras, as histórias e lutas dos exilados israelitas que retornam e trabalham para reconstruir o templo e os muros da cidade de Jerusalém sob a liderança de Esdras e Neemias.",
    url: "https://bibleproject.com/pt-br/guides/esdras-neemias/",
  },
  {
    id: "bp-et-overview",
    bookId: "et",
    title: "Guia de Ester — BibleProject",
    passageScope: "Ester 1–10",
    chapterStart: 1,
    chapterEnd: 10,
    summary:
      "Apresenta a surpreendente história de Ester, uma mulher judia que se torna rainha da Pérsia e trabalha de forma criativa com seu primo Mardoqueu para salvar seu povo da aniquilação.",
    url: "https://bibleproject.com/pt-br/guides/ester/",
  },
  {
    id: "bp-job-overview",
    bookId: "job",
    title: "Guia de Jó — BibleProject",
    passageScope: "Jó 1–42",
    chapterStart: 1,
    chapterEnd: 42,
    summary:
      "Apresenta este livro de sabedoria complexo e multifacetado, narrando a trajetória de Jó, um homem fiel que enfrenta dificuldades extremas provocadas por Satanás e lida com questões sobre a bondade e a justiça de Deus.",
    url: "https://bibleproject.com/pt-br/guides/jo/",
  },
  {
    id: "bp-sl-overview",
    bookId: "sl",
    title: "Guia de Salmos — BibleProject",
    passageScope: "Salmos 1–150",
    chapterStart: 1,
    chapterEnd: 150,
    summary:
      "Explora a coletânea de salmos organizada em cinco livros com o propósito de proporcionar uma experiência literária do templo após sua destruição pela Babilônia.",
    url: "https://bibleproject.com/pt-br/guides/salmos/",
  },
  {
    id: "bp-pv-overview",
    bookId: "pv",
    title: "Guia de Provérbios — BibleProject",
    passageScope: "Provérbios 1–31",
    chapterStart: 1,
    chapterEnd: 31,
    summary:
      "Apresenta uma das principais obras de literatura de sabedoria da Bíblia hebraica, reunindo poesia complexa e centenas de provérbios curtos sobre a boa vida e a distinção entre sabedoria e tolice.",
    url: "https://bibleproject.com/pt-br/guides/proverbios/",
  },
  {
    id: "bp-ec-overview",
    bookId: "ec",
    title: "Guia de Eclesiastes — BibleProject",
    passageScope: "Eclesiastes 1–12",
    chapterStart: 1,
    chapterEnd: 12,
    summary:
      "Situa esta obra-prima da sabedoria hebraica antiga, que encara de frente os absurdos da vida em busca de uma existência verdadeiramente significativa.",
    url: "https://bibleproject.com/pt-br/guides/eclesiastes/",
  },
  {
    id: "bp-ct-overview",
    bookId: "ct",
    title: "Guia de Cântico dos Cânticos — BibleProject",
    passageScope: "Cântico dos Cânticos 1–8",
    chapterStart: 1,
    chapterEnd: 8,
    summary:
      "Apresenta uma coletânea de cânticos e poemas que expressa a tradição de sabedoria de Israel sobre a experiência do amor humano e do desejo sexual.",
    url: "https://bibleproject.com/pt-br/guides/cantico-dos-canticos/",
  },
  {
    id: "bp-is-overview",
    bookId: "is",
    title: "Guia de Isaías — BibleProject",
    passageScope: "Isaías 1–66",
    chapterStart: 1,
    chapterEnd: 66,
    summary:
      "Reúne e organiza os oráculos do profeta Isaías dirigidos ao reino do sul, Judá, buscando reorientar o povo a confiar em Deus em vez de confiar em si mesmo e em alianças frágeis.",
    url: "https://bibleproject.com/pt-br/guides/isaias/",
  },
  {
    id: "bp-jr-overview",
    bookId: "jr",
    title: "Guia de Jeremias — BibleProject",
    passageScope: "Jeremias 1–52",
    chapterStart: 1,
    chapterEnd: 52,
    summary:
      "Compilado pelo escriba Baruque, reúne oráculos, poemas e relatos de Jeremias, o profeta-sacerdote de Judá que alertou Israel sobre a invasão iminente da Babilônia.",
    url: "https://bibleproject.com/pt-br/guides/jeremias/",
  },
  {
    id: "bp-lm-overview",
    bookId: "lm",
    title: "Guia de Lamentações — BibleProject",
    passageScope: "Lamentações 1–5",
    chapterStart: 1,
    chapterEnd: 5,
    summary:
      "Escrito anonimamente em um dos períodos mais intensos de medo e sofrimento de Israel, reúne cinco poemas que lamentam a destruição de Jerusalém e do templo pela Babilônia em 586 AEC.",
    url: "https://bibleproject.com/pt-br/guides/lamentacoes/",
  },
  {
    id: "bp-ez-overview",
    bookId: "ez",
    title: "Guia de Ezequiel — BibleProject",
    passageScope: "Ezequiel 1–48",
    chapterStart: 1,
    chapterEnd: 48,
    summary:
      "Explora os oráculos reveladores, atos simbólicos impactantes e visões desconcertantes de um jovem profeta-sacerdote que vive entre os exilados israelitas durante o cativeiro na Babilônia.",
    url: "https://bibleproject.com/pt-br/guides/ezequiel/",
  },
  {
    id: "bp-dn-overview",
    bookId: "dn",
    title: "Guia de Daniel — BibleProject",
    passageScope: "Daniel 1–12",
    chapterStart: 1,
    chapterEnd: 12,
    summary:
      "Apresenta as histórias e visões de Daniel e seus amigos mais próximos, exilados israelitas que viveram na Babilônia demonstrando coragem e fidelidade inabalável a Deus.",
    url: "https://bibleproject.com/pt-br/guides/daniel/",
  },
  {
    id: "bp-os-overview",
    bookId: "os",
    title: "Guia de Oséias — BibleProject",
    passageScope: "Oséias 1–14",
    chapterStart: 1,
    chapterEnd: 14,
    summary:
      "Reúne os ensinamentos de Oséias ao reino do Norte de Israel, expondo a infidelidade do povo para com Deus em contraste com a fidelidade inabalável de Deus para com Israel.",
    url: "https://bibleproject.com/pt-br/guides/oseias/",
  },
  {
    id: "bp-jl-overview",
    bookId: "jl",
    title: "Guia de Joel — BibleProject",
    passageScope: "Joel 1–3",
    chapterStart: 1,
    chapterEnd: 3,
    summary:
      "Situa a breve coletânea de oráculos do profeta Joel, centrada em enxames mortais de gafanhotos e no misterioso 'Dia do Senhor'.",
    url: "https://bibleproject.com/pt-br/guides/joel/",
  },
  {
    id: "bp-am-overview",
    bookId: "am",
    title: "Guia de Amós — BibleProject",
    passageScope: "Amós 1–9",
    chapterStart: 1,
    chapterEnd: 9,
    summary:
      "Apresenta as profecias de um simples pastor chamado por Deus como porta-voz ao reino do Norte de Israel, anunciando o julgamento que se aproxima com a iminente invasão assíria.",
    url: "https://bibleproject.com/pt-br/guides/amos/",
  },
  {
    id: "bp-ob-overview",
    bookId: "ob",
    title: "Guia de Obadias — BibleProject",
    passageScope: "Obadias 1",
    chapterStart: 1,
    chapterEnd: 1,
    summary:
      "Explora o livro mais curto da Bíblia hebraica, descrevendo o juízo divino contra Edom, uma nação vizinha que traiu e prejudicou brutalmente Israel.",
    url: "https://bibleproject.com/pt-br/guides/obadias/",
  },
  {
    id: "bp-jn-overview",
    bookId: "jn",
    title: "Guia de Jonas — BibleProject",
    passageScope: "Jonas 1–4",
    chapterStart: 1,
    chapterEnd: 4,
    summary:
      "Narra a história de um profeta obstinado que luta com a decisão de Deus de mostrar misericórdia a um inimigo de Israel, sendo o único livro profético composto principalmente por narrativa.",
    url: "https://bibleproject.com/pt-br/guides/jonas/",
  },
  {
    id: "bp-mq-overview",
    bookId: "mq",
    title: "Guia de Miquéias — BibleProject",
    passageScope: "Miquéias 1–7",
    chapterStart: 1,
    chapterEnd: 7,
    summary:
      "Contextualiza o profeta Miqueias, contemporâneo de Isaías em Judá, que adverte Israel sobre a destruição iminente vinda dos exércitos da Assíria.",
    url: "https://bibleproject.com/pt-br/guides/miqueias/",
  },
  {
    id: "bp-na-overview",
    bookId: "na",
    title: "Guia de Naum — BibleProject",
    passageScope: "Naum 1–3",
    chapterStart: 1,
    chapterEnd: 3,
    summary:
      "Apresenta os oráculos de Naum sobre a destruição da Assíria e de sua capital, Nínive, segundo a promessa de Deus de erradicar impérios opressores.",
    url: "https://bibleproject.com/pt-br/guides/naum/",
  },
  {
    id: "bp-hc-overview",
    bookId: "hc",
    title: "Guia de Habacuque — BibleProject",
    passageScope: "Habacuque 1–3",
    chapterStart: 1,
    chapterEnd: 3,
    summary:
      "Única obra profética composta inteiramente por um diálogo entre Deus e um profeta, na qual Habacuque questiona a justiça divina ao enviar guerreiros babilônicos como juízo contra Judá.",
    url: "https://bibleproject.com/pt-br/guides/habacuque/",
  },
  {
    id: "bp-sf-overview",
    bookId: "sf",
    title: "Guia de Sofonias — BibleProject",
    passageScope: "Sofonias 1–3",
    chapterStart: 1,
    chapterEnd: 3,
    summary:
      "Situa a coletânea de poemas proféticos de Sofonias diante do ataque violento da Babilônia, advertindo os líderes de Judá sobre o dia do juízo de Deus e trazendo esperança de restauração futura.",
    url: "https://bibleproject.com/pt-br/guides/sofonias/",
  },
  {
    id: "bp-ag-overview",
    bookId: "ag",
    title: "Guia de Ageu — BibleProject",
    passageScope: "Ageu 1–2",
    chapterStart: 1,
    chapterEnd: 2,
    summary:
      "Apresenta o desafio de Deus transmitido por Ageu aos exilados que retornaram durante a reconstrução do templo, buscando reacender sua determinação para concluir a obra.",
    url: "https://bibleproject.com/pt-br/guides/ageu/",
  },
  {
    id: "bp-zc-overview",
    bookId: "zc",
    title: "Guia de Zacarias — BibleProject",
    passageScope: "Zacarias 1–14",
    chapterStart: 1,
    chapterEnd: 14,
    summary:
      "Reúne visões extraordinárias e oráculos proféticos de Zacarias que chamam os exilados que retornaram a se voltar para Deus e abandonar os caminhos de seus antepassados.",
    url: "https://bibleproject.com/pt-br/guides/zacarias/",
  },
  {
    id: "bp-ml-overview",
    bookId: "ml",
    title: "Guia de Malaquias — BibleProject",
    passageScope: "Malaquias 1–4",
    chapterStart: 1,
    chapterEnd: 4,
    summary:
      "Último livro profético da Bíblia hebraica, dirige-se à comunidade judaica quase um século após o exílio babilônico, quando a injustiça e a corrupção voltam a se manifestar entre o povo.",
    url: "https://bibleproject.com/pt-br/guides/malaquias/",
  },
  {
    id: "bp-mt-overview",
    bookId: "mt",
    title: "Guia de Mateus — BibleProject",
    passageScope: "Mateus 1–28",
    chapterStart: 1,
    chapterEnd: 28,
    summary:
      "Apresenta o panorama de Mateus, destacando as boas novas sobre Jesus segundo um cobrador de impostos judeu que servia a Roma, opressora de Israel, e se tornou discípulo fiel e apóstolo.",
    url: "https://bibleproject.com/pt-br/guides/mateus/",
  },
  {
    id: "bp-mc-overview",
    bookId: "mc",
    title: "Guia de Marcos — BibleProject",
    passageScope: "Marcos 1–16",
    chapterStart: 1,
    chapterEnd: 16,
    summary:
      "Explora o panorama das boas novas sobre Jesus segundo Marcos, também chamado João Marcos, escriba e seguidor de Jesus que mais tarde atuou ao lado do apóstolo Paulo.",
    url: "https://bibleproject.com/pt-br/guides/marcos/",
  },
  {
    id: "bp-lc-overview",
    bookId: "lc",
    title: "Guia de Lucas — BibleProject",
    passageScope: "Lucas 1–24",
    chapterStart: 1,
    chapterEnd: 24,
    summary:
      "Situa o Evangelho de Lucas como parte de uma história unificada com Atos, escrita por um médico e companheiro do apóstolo Paulo para apresentar as boas novas sobre Jesus.",
    url: "https://bibleproject.com/pt-br/guides/lucas/",
  },
  {
    id: "bp-jo-overview",
    bookId: "jo",
    title: "Guia de João — BibleProject",
    passageScope: "João 1–21",
    chapterStart: 1,
    chapterEnd: 21,
    summary:
      "Apresenta o panorama do Quarto Evangelho, reunindo a história de Jesus e as boas novas que ele oferece ao mundo segundo o testemunho do apóstolo João.",
    url: "https://bibleproject.com/pt-br/guides/joao/",
  },
  {
    id: "bp-at-overview",
    bookId: "at",
    title: "Guia de Atos — BibleProject",
    passageScope: "Atos 1–28",
    chapterStart: 1,
    chapterEnd: 28,
    summary:
      "Dá continuidade direta à narrativa iniciada no Evangelho de Lucas, acompanhando a expansão e o crescimento do movimento de Jesus por todo o mundo mediterrâneo.",
    url: "https://bibleproject.com/pt-br/guides/atos/",
  },
  {
    id: "bp-rm-overview",
    bookId: "rm",
    title: "Guia de Romanos — BibleProject",
    passageScope: "Romanos 1–16",
    chapterStart: 1,
    chapterEnd: 16,
    summary:
      "Apresenta o panorama da única carta conhecida do apóstolo Paulo às comunidades de seguidores de Jesus em Roma, destacando sua exposição teológica mais elaborada no Novo Testamento.",
    url: "https://bibleproject.com/pt-br/guides/romanos/",
  },
  {
    id: "bp-1co-overview",
    bookId: "1co",
    title: "Guia de 1 Coríntios — BibleProject",
    passageScope: "1 Coríntios 1–16",
    chapterStart: 1,
    chapterEnd: 16,
    summary:
      "Explora a primeira de duas cartas conhecidas de Paulo aos seguidores de Jesus em Corinto, contextualizando a reforma cultural que a comunidade vivia à luz das boas novas de Jesus.",
    url: "https://bibleproject.com/pt-br/guides/1-corintios/",
  },
  {
    id: "bp-2co-overview",
    bookId: "2co",
    title: "Guia de 2 Coríntios — BibleProject",
    passageScope: "2 Coríntios 1–13",
    chapterStart: 1,
    chapterEnd: 13,
    summary:
      "Situa a segunda carta de Paulo à comunidade de Corinto, escrita após outros mestres terem atacado o apóstolo e reivindicado superioridade sobre ele.",
    url: "https://bibleproject.com/pt-br/guides/2-corintios/",
  },
  {
    id: "bp-gl-overview",
    bookId: "gl",
    title: "Guia de Gálatas — BibleProject",
    passageScope: "Gálatas 1–6",
    chapterStart: 1,
    chapterEnd: 6,
    summary:
      "Apresenta a carta enviada para circulação entre várias comunidades da região da Galácia, na qual Paulo encoraja os leitores a adotar um caminho de mutualidade radical ao praticar a vida em Cristo.",
    url: "https://bibleproject.com/pt-br/guides/galatas/",
  },
  {
    id: "bp-ef-overview",
    bookId: "ef",
    title: "Guia de Efésios — BibleProject",
    passageScope: "Efésios 1–6",
    chapterStart: 1,
    chapterEnd: 6,
    summary:
      "Aborda a carta conhecida de Paulo aos seguidores de Jesus em Éfeso e regiões próximas, mostrando como ele explica o evangelho e sua aplicação à vida em comunidade.",
    url: "https://bibleproject.com/pt-br/guides/efesios/",
  },
  {
    id: "bp-fp-overview",
    bookId: "fp",
    title: "Guia de Filipenses — BibleProject",
    passageScope: "Filipenses 1–4",
    chapterStart: 1,
    chapterEnd: 4,
    summary:
      "Contextualiza a carta de Paulo à comunidade em Filipos, uma colônia romana, agradecendo pela generosidade dos crentes e incentivando-os a continuar vivendo no caminho de Cristo.",
    url: "https://bibleproject.com/pt-br/guides/filipenses/",
  },
  {
    id: "bp-cl-overview",
    bookId: "cl",
    title: "Guia de Colossenses — BibleProject",
    passageScope: "Colossenses 1–4",
    chapterStart: 1,
    chapterEnd: 4,
    summary:
      "Apresenta a carta de Paulo à comunidade de seguidores de Jesus na cidade de Colossos, na Ásia Menor, escrita em um cenário de crescente pressão cultural para se afastar de Jesus.",
    url: "https://bibleproject.com/pt-br/guides/colossensses/",
  },
  {
    id: "bp-1ts-overview",
    bookId: "1ts",
    title: "Guia de 1 Tessalonicenses — BibleProject",
    passageScope: "1 Tessalonicenses 1–5",
    chapterStart: 1,
    chapterEnd: 5,
    summary:
      "Apresenta a primeira carta conhecida de Paulo aos seguidores de Jesus em Tessalônica, situando a comunidade que enfrentava forte oposição.",
    url: "https://bibleproject.com/pt-br/guides/1-tessalonicenses/",
  },
  {
    id: "bp-2ts-overview",
    bookId: "2ts",
    title: "Guia de 2 Tessalonicenses — BibleProject",
    passageScope: "2 Tessalonicenses 1–3",
    chapterStart: 1,
    chapterEnd: 3,
    summary:
      "Contextualiza a segunda carta de Paulo à comunidade em Tessalônica, escrita diante de uma oposição mais intensa e de novos desafios nos relacionamentos.",
    url: "https://bibleproject.com/pt-br/guides/2-tessalonicenses/",
  },
  {
    id: "bp-1tm-overview",
    bookId: "1tm",
    title: "Guia de 1 Timóteo — BibleProject",
    passageScope: "1 Timóteo 1–6",
    chapterStart: 1,
    chapterEnd: 6,
    summary:
      "Explora a primeira carta de Paulo ao jovem pastor Timóteo, que cuidava de uma comunidade de seguidores de Jesus em Éfeso que lidava com falsos ensinamentos.",
    url: "https://bibleproject.com/pt-br/guides/1-timoteo/",
  },
  {
    id: "bp-2tm-overview",
    bookId: "2tm",
    title: "Guia de 2 Timóteo — BibleProject",
    passageScope: "2 Timóteo 1–4",
    chapterStart: 1,
    chapterEnd: 4,
    summary:
      "Apresenta a segunda carta de Paulo a Timóteo em Éfeso, encorajando o jovem pastor a se manter firme diante da oposição.",
    url: "https://bibleproject.com/pt-br/guides/2-timoteo/",
  },
  {
    id: "bp-tt-overview",
    bookId: "tt",
    title: "Guia de Tito — BibleProject",
    passageScope: "Tito 1–3",
    chapterStart: 1,
    chapterEnd: 3,
    summary:
      "Situa a carta de Paulo a Tito, enviado à ilha de Creta para encorajar uma rede de pequenas comunidades de seguidores de Jesus afetadas por ensinamentos falsos.",
    url: "https://bibleproject.com/pt-br/guides/tito/",
  },
  {
    id: "bp-fm-overview",
    bookId: "fm",
    title: "Guia de Filemom — BibleProject",
    passageScope: "Filemom 1",
    chapterStart: 1,
    chapterEnd: 1,
    summary:
      "Apresenta a carta de Paulo sobre o retorno de um escravo a um líder da igreja, desafiando a repensar os relacionamentos cristãos, especialmente com os escravos.",
    url: "https://bibleproject.com/pt-br/guides/filemom/",
  },
  {
    id: "bp-hb-overview",
    bookId: "hb",
    title: "Guia de Hebreus — BibleProject",
    passageScope: "Hebreus 1–13",
    chapterStart: 1,
    chapterEnd: 13,
    summary:
      "Explora esta carta de autor desconhecido escrita para desafiar e encorajar seguidores de Jesus que sofreram abusos por decidirem viver segundo o caminho de Cristo.",
    url: "https://bibleproject.com/pt-br/guides/hebreus/",
  },
  {
    id: "bp-tg-overview",
    bookId: "tg",
    title: "Guia de Tiago — BibleProject",
    passageScope: "Tiago 1–5",
    chapterStart: 1,
    chapterEnd: 5,
    summary:
      "Apresenta a carta de Tiago escrita a grupos de seguidores de Jesus que viviam fora de Israel, desafiando as suposições tradicionais sobre o sofrimento, a transformação e a natureza da verdadeira fé.",
    url: "https://bibleproject.com/pt-br/guides/tiago/",
  },
  {
    id: "bp-1pe-overview",
    bookId: "1pe",
    title: "Guia de 1 Pedro — BibleProject",
    passageScope: "1 Pedro 1–5",
    chapterStart: 1,
    chapterEnd: 5,
    summary:
      "Explora a primeira carta do apóstolo Pedro, enviada a comunidades dispersas e perseguidas de seguidores de Jesus em cidades e vilas da Ásia Menor.",
    url: "https://bibleproject.com/pt-br/guides/1-pedro/",
  },
  {
    id: "bp-2pe-overview",
    bookId: "2pe",
    title: "Guia de 2 Pedro — BibleProject",
    passageScope: "2 Pedro 1–3",
    chapterStart: 1,
    chapterEnd: 3,
    summary:
      "Contextualiza a segunda carta do apóstolo Pedro a congregações mistas de judeus e gentios espalhadas pela Ásia Menor que enfrentavam falsos ensinamentos.",
    url: "https://bibleproject.com/pt-br/guides/2-pedro/",
  },
  {
    id: "bp-1jo-overview",
    bookId: "1jo",
    title: "Guia de 1, 2 e 3 João — BibleProject",
    passageScope: "1 João 1–5",
    chapterStart: 1,
    chapterEnd: 5,
    summary:
      "Reúne o panorama das três cartas escritas por João para uma rede de comunidades em Éfeso e região, orientando-as a recuperar um modo de viver e crer abalado por uma profunda crise.",
    url: "https://bibleproject.com/pt-br/guides/1-3-joao/",
  },
  {
    id: "bp-2jo-overview",
    bookId: "2jo",
    title: "Guia de 1, 2 e 3 João — BibleProject",
    passageScope: "2 João 1",
    chapterStart: 1,
    chapterEnd: 1,
    summary:
      "Situa a carta no conjunto das três epístolas de João enviadas a comunidades em Éfeso e região para ajudá-las a recuperar um modo de viver e crer após uma profunda crise.",
    url: "https://bibleproject.com/pt-br/guides/1-3-joao/",
  },
  {
    id: "bp-3jo-overview",
    bookId: "3jo",
    title: "Guia de 1, 2 e 3 João — BibleProject",
    passageScope: "3 João 1",
    chapterStart: 1,
    chapterEnd: 1,
    summary:
      "Apresenta a terceira carta do conjunto joanino endereçado às comunidades de Éfeso e região, voltado a orientar a recuperação da fé e da vida comunitária diante de uma crise.",
    url: "https://bibleproject.com/pt-br/guides/1-3-joao/",
  },
  {
    id: "bp-jd-overview",
    bookId: "jd",
    title: "Guia de Judas — BibleProject",
    passageScope: "Judas 1",
    chapterStart: 1,
    chapterEnd: 1,
    summary:
      "Explora a breve carta escrita por Judá, um dos irmãos de Jesus, que aborda a corrupção dentro de uma comunidade de seguidores de Jesus e orienta sobre como enfrentar esse desafio.",
    url: "https://bibleproject.com/pt-br/guides/judas/",
  },
  {
    id: "bp-ap-overview",
    bookId: "ap",
    title: "Guia de Apocalipse — BibleProject",
    passageScope: "Apocalipse 1–22",
    chapterStart: 1,
    chapterEnd: 22,
    summary:
      "Apresenta esta obra de literatura apocalíptica, provavelmente escrita por João, mostrando como imagens simbólicas, números e conexões com a Bíblia hebraica revelam a perspectiva de Deus sobre a história em uma mensagem desafiadora e esperançosa.",
    url: "https://bibleproject.com/pt-br/guides/apocalipse/",
  },
];

export function getVideosForPassage(
  bookId: string,
  chapter?: number,
): BibleProjectVideoItem[] {
  const byBook = BIBLE_PROJECT_VIDEOS.filter((video) => video.bookId === bookId);
  if (!chapter) return byBook;

  const scopedMatches = byBook.filter(
    (video) =>
      typeof video.chapterStart === "number" &&
      typeof video.chapterEnd === "number" &&
      chapter >= video.chapterStart &&
      chapter <= video.chapterEnd,
  );

  return scopedMatches.length > 0 ? scopedMatches : byBook;
}