import { BIBLE_BOOKS } from "@/data/bibleCatalog";

// Reservado para seu uso pessoal futuro (mapas mentais, cartões didáticos e dossiês)
export const PERSONAL_NOTEBOOKLM_URL =
  "https://gemini.google.com/notebook/17ffe775-c39d-403f-b0e3-c3cd6fc13b81";

export interface ReadingRecommendation {
  id: string;
  title: string;
  reason: string;
  focusTag: string;
  url?: string;
}

export interface BookReadingRecommendations {
  bookId: string;
  bookName: string;
  testament: "AT" | "NT";
  periodSetting: string;
  recommendations: ReadingRecommendation[];
}

// Preencha aqui apenas os livros com curadoria revisada e links validados
const CURATED_BOOKS: Record<
  string,
  Omit<BookReadingRecommendations, "bookId" | "bookName">
> = {
  gn: {
    testament: "AT",
    periodSetting:
      "Livro dos começos que narra a criação do mundo, a entrada do pecado, o dilúvio e o chamado de Abraão. A segunda metade acompanha os patriarcas Abraão, Isaque, Jacó e José no início da história do povo da aliança.",
    recommendations: [
      {
        id: "gn-panorama-estrutura",
        title: "Resumo de Gênesis — Livros da Bíblia",
        reason:
          "Apresenta a estrutura do livro entre a história primordial da criação e queda e a trajetória dos patriarcas da aliança.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#genesis",
      },
      {
        id: "gn-contexto-historico",
        title: "Gênesis: O Livro de Começos — Estudos da Bíblia",
        reason:
          "Introduz em português o conteúdo e o contexto histórico das origens e da jornada dos patriarcas no Antigo Oriente.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd047.htm",
      },
    ],
  },
  ex: {
    testament: "AT",
    periodSetting:
      "Narra a libertação de Israel da escravidão no Egito por meio de Moisés, a instituição da Páscoa e a travessia do mar. Após o êxodo, o livro foca na aliança no Sinai, na entrega da Lei e na construção do tabernáculo.",
    recommendations: [
      {
        id: "ex-panorama-estrutura",
        title: "Resumo de Êxodo — Livros da Bíblia",
        reason:
          "Organiza o panorama do livro entre a libertação do Egito, o pacto no Sinai e a habitação de Deus no tabernáculo.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#exodo",
      },
      {
        id: "ex-contexto-historico",
        title: "Êxodo: A Constituição de Israel — Estudos da Bíblia",
        reason:
          "Situa em português o cenário histórico da saída do Egito e a formação nacional e religiosa de Israel no Sinai.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd049.htm",
      },
    ],
  },
  lv: {
    testament: "AT",
    periodSetting:
      "Situado após a libertação do Egito e a aliança no Sinai, Levítico detalha as instruções sobre sacrifícios, sacerdócio, pureza e festas para Israel viver na presença de um Deus santo. O livro enfatiza que a comunhão com o Senhor exige reverência, mediação e consagração.",
    recommendations: [
      {
        id: "lv-panorama-estrutura",
        title: "Resumo de Levítico — Livros da Bíblia",
        reason:
          "Apresenta a organização temática do livro em torno das ofertas, do sacerdócio, da pureza e do Dia da Expiação.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#levitico",
      },
      {
        id: "lv-contexto-historico",
        title:
          "Levítico: Instruções para os Sacerdotes de Israel — Estudos da Bíblia",
        reason:
          "Introduz em português o conteúdo e o contexto histórico das leis sacerdotais entregues a Israel no Sinai.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd051.htm",
      },
    ],
  },
  nm: {
    testament: "AT",
    periodSetting:
      "Acompanha a jornada de 40 anos de Israel no deserto entre o Sinai e a Terra Prometida, marcada por censos, provisão divina e testes de confiança. O livro contrasta a paciência e fidelidade de Deus com a murmuração e incredulidade do povo.",
    recommendations: [
      {
        id: "nm-panorama-estrutura",
        title: "Resumo de Números — Livros da Bíblia",
        reason:
          "Destaca a estrutura da jornada no deserto, unindo organização tribal, disciplina divina e chamados à perseverança na fé.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#numeros",
      },
      {
        id: "nm-contexto-historico",
        title: "Números: Os Israelitas no Deserto — Estudos da Bíblia",
        reason:
          "Situa em português o contexto histórico e geográfico da travessia de Israel pelo deserto rumo a Canaã.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd053.htm",
      },
    ],
  },
  dt: {
    testament: "AT",
    periodSetting:
      "Reúne os discursos finais de Moisés à nova geração de israelitas às portas da Terra Prometida, após 40 anos no deserto. O livro renova a aliança e convoca o povo a amar e obedecer ao Senhor com memória espiritual constante.",
    recommendations: [
      {
        id: "dt-panorama-estrutura",
        title: "Resumo de Deuteronômio — Livros da Bíblia",
        reason:
          "Apresenta a estrutura de renovação da aliança nos discursos de Moisés, ligando amor a Deus, obediência e bênção.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#deuteronomio",
      },
      {
        id: "dt-contexto-historico",
        title: "Deuteronômio: As Últimas Palavras de Moisés — Estudos da Bíblia",
        reason:
          "Introduz em português o cenário histórico da transição antes da entrada em Canaã e o propósito das exortações de Moisés.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd055.htm",
      },
    ],
  },
  js: {
    testament: "AT",
    periodSetting:
      "Josué assume a liderança de Israel após Moisés para conduzir a nova geração na entrada e conquista da terra em Canaã. O livro registra a divisão da herança entre as tribos e o chamado à fidelidade à aliança.",
    recommendations: [
      {
        id: "js-panorama-estrutura",
        title: "Resumo de Josué — Livros da Bíblia",
        reason:
          "Apresenta a sequência literária da entrada em Canaã, das campanhas militares, da partilha da terra e da renovação da aliança.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#josue",
      },
      {
        id: "js-contexto-historico",
        title: "Josué: A Conquista da Terra Prometida — Estudos da Bíblia",
        reason:
          "Contextualiza em português a geografia e os eventos históricos da ocupação de Canaã pelas tribos de Israel.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd057.htm",
      },
    ],
  },
  jz: {
    testament: "AT",
    periodSetting:
      "Descreve o período em que Israel era liderado por juízes em vez de um rei, marcado por ciclos de apostasia, opressão e livramento. As narrativas retratam a decadência espiritual e social progressiva da nação.",
    recommendations: [
      {
        id: "jz-panorama-estrutura",
        title: "Resumo de Juízes — Livros da Bíblia",
        reason:
          "Destaca a estrutura cíclica de pecado, opressão, clamor e libertação que expõe o colapso moral do período.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#juizes",
      },
      {
        id: "jz-contexto-historico",
        title: "Juízes: O Povo sem Rei — Estudos da Bíblia",
        reason:
          "Introduz em português o cenário histórico e tribal de Israel antes da instauração da monarquia.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd059.htm",
      },
    ],
  },
  rt: {
    testament: "AT",
    periodSetting:
      "Narrativa situada no período dos juízes sobre a moabita Rute, sua lealdade à sogra israelita Noemi e a redenção por meio de Boaz. O livro destaca a providência e a fidelidade de Deus em meio a uma época de crise.",
    recommendations: [
      {
        id: "rt-panorama-estrutura",
        title: "Resumo de Rute — Livros da Bíblia",
        reason:
          "Sintetiza a trama do livro desde o luto em Moabe até o resgate em Belém e a linhagem davídica.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#rute",
      },
      {
        id: "rt-contexto-historico",
        title: "Rute: Uma Viúva Abençoada — Estudos da Bíblia",
        reason:
          "Contextualiza em português os costumes sociais do resgate familiar e o cenário entre Moabe e Belém no tempo dos juízes.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd061.htm",
      },
    ],
  },
  "1sm": {
    testament: "AT",
    periodSetting:
      "Transição da época dos juízes para a monarquia em Israel — de Samuel e do pedido por um rei até a ascensão de Davi em meio às crises com Saul e os filisteus.",
    recommendations: [
      {
        id: "1sm-rec-1",
        title: "Panorama e estrutura de 1 Samuel",
        reason:
          "Esboço por blocos narrativos para enxergar o fio condutor do livro antes de aprofundar cada capítulo.",
        focusTag: "Visão do livro",
        url: "https://www.panoramabiblia.com/2012/10/1-samuel.html",
      },
      {
        id: "1sm-rec-2",
        title: "Contexto histórico e geográfico de 1 Samuel",
        reason:
          "Situa a transição para a monarquia e cenários como Siló, Ramá, Mispá, Gilgal, Gibeá e Belém.",
        focusTag: "Contexto histórico",
        url: "https://www.ciniramaster.com.br/livros-biblicos/primeira-samuel/contexto-historico",
      },
    ],
  },
  "2sm": {
    testament: "AT",
    periodSetting:
      "Acompanha o reinado de Davi sobre Israel, consolidando a transição de uma sociedade tribal para uma monarquia estabelecida. A obra mostra que Deus permanece fiel à sua aliança mesmo diante das graves falhas e consequências do pecado de Davi.",
    recommendations: [
      {
        id: "2sm-panorama-estrutura",
        title: "Resumo de 2 Samuel — Livros da Bíblia",
        reason:
          "Apresenta o arco do reinado de Davi entre suas conquistas, a aliança davídica e as crises familiares resultantes do pecado.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#2samuel",
      },
      {
        id: "2sm-contexto-historico",
        title: "2 Samuel: O Reinado de Davi — Estudos da Bíblia",
        reason:
          "Introduz em português o contexto político e histórico da consolidação do reino unido sob Davi.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd065.htm",
      },
    ],
  },
  "1rs": {
    testament: "AT",
    periodSetting:
      "Inicia com o reinado de Salomão, a construção do templo e o auge da glória de Israel, mas registra o desvio para a idolatria e a divisão do reino entre norte e sul. A partir da divisão, a narrativa acompanha conflitos, reis infiéis e o ministério profético diante da decadência.",
    recommendations: [
      {
        id: "1rs-panorama-estrutura",
        title: "Resumo de 1 Reis — Livros da Bíblia",
        reason:
          "Mapeia a transição do esplendor salomônico e do templo para a ruptura política e espiritual dos reinos de Israel e Judá.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#1reis",
      },
      {
        id: "1rs-contexto-historico",
        title: "1 Reis: As Gerações Depois de Davi — Estudos da Bíblia",
        reason:
          "Situa em português o contexto histórico de Salomão, a divisão do reino e os primeiros reis de Israel e Judá.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd067.htm",
      },
    ],
  },
  "2rs": {
    testament: "AT",
    periodSetting:
      "Dá continuidade à história do reino dividido após Davi, registrando as advertências dos profetas diante da idolatria persistente. A recusa contínua à voz de Deus culmina no colapso espiritual e no exílio de Israel e Judá.",
    recommendations: [
      {
        id: "2rs-panorama-estrutura",
        title: "Resumo de 2 Reis — Livros da Bíblia",
        reason:
          "Organiza o panorama da sucessão de reis e profetas até a queda de Samaria diante da Assíria e de Jerusalém diante da Babilônia.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#2reis",
      },
      {
        id: "2rs-contexto-historico",
        title: "2 Reis: A Triste História do Reino Dividido — Estudos da Bíblia",
        reason:
          "Contextualiza em português o declínio histórico dos dois reinos e o caminho até os exílios assírio e babilônico.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd069.htm",
      },
    ],
  },
  "1cr": {
    testament: "AT",
    periodSetting:
      "Revisita a história de Israel desde as genealogias iniciais até o reinado de Davi, destacando a identidade do povo, a continuidade da aliança e a organização do culto. O livro enfatiza a preparação para o templo como centro da adoração nacional.",
    recommendations: [
      {
        id: "1cr-panorama-estrutura",
        title: "Resumo de 1 Crônicas — Livros da Bíblia",
        reason:
          "Apresenta a estrutura do livro com foco nas genealogias, na casa de Davi e na centralidade da adoração e do templo.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#1cronicas",
      },
      {
        id: "1cr-contexto-historico",
        title:
          "1 Crônicas: Davi Organiza a Adoração a Deus em Israel — Estudos da Bíblia",
        reason:
          "Introduz em português o contexto histórico e religioso da organização do culto em Israel durante o reinado de Davi.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd071.htm",
      },
    ],
  },
  "2cr": {
    testament: "AT",
    periodSetting:
      "Acompanha principalmente a história do reino de Judá a partir de Salomão, com foco no templo, no culto e nas reformas espirituais até o exílio na Babilônia. O livro termina com o decreto de Ciro, rei da Pérsia, abrindo caminho para o retorno a Jerusalém.",
    recommendations: [
      {
        id: "2cr-panorama-estrutura",
        title: "Resumo de 2 Crônicas — Livros da Bíblia",
        reason:
          "Destaca a trajetória dos reis de Judá, as reformas espirituais e a relação entre fidelidade a Deus, juízo e restauração.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#2cronicas",
      },
      {
        id: "2cr-contexto-historico",
        title: "2 Crônicas: Judá Depois de Davi — Estudos da Bíblia",
        reason:
          "Situa em português o contexto histórico do reino de Judá após Davi até a queda diante da Babilônia e o edito de retorno.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd073.htm",
      },
    ],
  },
  ed: {
    testament: "AT",
    periodSetting:
      "Narra o retorno de parte dos exilados judeus da Babilônia à terra prometida após a conquista persa e a reconstrução do templo em Jerusalém. Sob a liderança de Esdras, o livro mostra que a restauração física exigia também renovação espiritual e fidelidade à Lei.",
    recommendations: [
      {
        id: "ed-panorama-estrutura",
        title: "Resumo de Esdras — Livros da Bíblia",
        reason:
          "Organiza o panorama do retorno do exílio, da reconstrução do templo e da reforma espiritual da comunidade diante da Palavra.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#esdras",
      },
      {
        id: "ed-contexto-historico",
        title:
          "Esdras: A História do Retorno dos Judeus à Terra Prometida — Estudos da Bíblia",
        reason:
          "Contextualiza em português o retorno dos exilados a Jerusalém sob o domínio persa e os desafios enfrentados na reconstrução.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd075.htm",
      },
    ],
  },
  ne: {
    testament: "AT",
    periodSetting:
      "Situado no período pós-exílico sob o Império Persa, onde Neemias servia em Susã, o livro relata a reconstrução dos muros de Jerusalém. Em meio à oposição externa e a tensões internas, Neemias une oração e liderança prática para restaurar a cidade e a aliança.",
    recommendations: [
      {
        id: "ne-panorama-estrutura",
        title: "Resumo de Neemias — Livros da Bíblia",
        reason:
          "Apresenta a sequência entre a reconstrução dos muros de Jerusalém, a justiça social e o reavivamento comunitário na Palavra.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#neemias",
      },
      {
        id: "ne-contexto-historico",
        title: "Neemias: A Restauração de Jerusalém — Estudos da Bíblia",
        reason:
          "Introduz em português o cenário histórico da restauração de Jerusalém e o papel de Neemias no contexto do Império Persa.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd077.htm",
      },
    ],
  },
  et: {
    testament: "AT",
    periodSetting:
      "Passado em Susã, capital do Império Persa sob o reinado de Xerxes (Assuero), o livro narra a preservação dos judeus dispersos diante da ameaça de extermínio tramada por Hamã. Ester e Mardoqueu atuam de forma decisiva enquanto a providência divina protege o povo.",
    recommendations: [
      {
        id: "et-panorama-estrutura",
        title: "Resumo de Ester — Livros da Bíblia",
        reason:
          "Sintetiza a trama literária das reviravoltas na corte persa e a atuação da providência de Deus na preservação de Israel.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#ester",
      },
      {
        id: "et-contexto-historico",
        title: "Ester: O Livramento Vem! — Estudos da Bíblia",
        reason:
          "Contextualiza em português o ambiente da diáspora judaica na corte persa de Susã e a ameaça enfrentada pelo povo.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd079.htm",
      },
    ],
  },
  jó: {
    testament: "AT",
    periodSetting:
      "Livro de sabedoria complexo e multifacetado sobre Jó, um homem fiel que enfrenta provações extremas e lida com questões profundas sobre a bondade e a justiça de Deus. A obra confronta a relação entre sofrimento e retribuição diante da soberania divina.",
    recommendations: [
      {
        id: "jo-panorama-estrutura",
        title: "Resumo de Jó — Livros da Bíblia",
        reason:
          "Apresenta o panorama do livro, os diálogos sobre o sofrimento do justo e o desfecho diante da grandeza de Deus.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#jo",
      },
      {
        id: "jo-contexto-historico",
        title: "Jó: Deus é Deus, e Homem é Homem — Estudos da Bíblia",
        reason:
          "Introduz em português o cenário da literatura de sabedoria e o debate sobre o sofrimento humano diante da soberania divina.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd081.htm",
      },
    ],
  },
  sl: {
    testament: "AT",
    periodSetting:
      "Coletânea de cânticos, orações, lamentos e louvores reunida ao longo da história de Israel e organizada em cinco livros. A obra expressa a vida espiritual e emocional do povo diante de Deus em tempos de culto no templo, crise e esperança messiânica.",
    recommendations: [
      {
        id: "sl-panorama-estrutura",
        title: "Resumo de Salmos — Livros da Bíblia",
        reason:
          "Destaca a função dos salmos de louvor, lamento, arrependimento e esperança messiânica na adoração bíblica.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#salmos",
      },
      {
        id: "sl-contexto-historico",
        title: "Salmos: O Hinário de Israel — Estudos da Bíblia",
        reason:
          "Introduz em português o contexto histórico e litúrgico dos cânticos usados na adoração de Israel.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd083.htm",
      },
    ],
  },
  pv: {
    testament: "AT",
    periodSetting:
      "Principal coletânea de sabedoria prática de Israel, reunindo instruções e provérbios curtos para guiar a vida cotidiana diante de Deus. A obra contrasta o caminho da sabedoria com o da tolice, fundamentando o discernimento no temor do Senhor.",
    recommendations: [
      {
        id: "pv-panorama-estrutura",
        title: "Resumo de Provérbios — Livros da Bíblia",
        reason:
          "Organiza os temas centrais de sabedoria prática, caráter, palavras, trabalho e temor do Senhor ao longo do livro.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#proverbios",
      },
      {
        id: "pv-contexto-historico",
        title: "Provérbios: Princípios para Guiar a Vida — Estudos da Bíblia",
        reason:
          "Apresenta em português o contexto sapiencial e o propósito instrutivo dos provérbios na tradição de Israel.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd085.htm",
      },
    ],
  },
  ec: {
    testament: "AT",
    periodSetting:
      "Obra da literatura sapiencial hebraica que examina a existência humana 'debaixo do sol' diante da fugacidade do trabalho, do prazer e da riqueza. Ao expor a vaidade de buscar sentido último apenas no horizonte terreno, o livro aponta para o temor de Deus.",
    recommendations: [
      {
        id: "ec-panorama-estrutura",
        title: "Resumo de Eclesiastes — Livros da Bíblia",
        reason:
          "Sintetiza a argumentação do pregador sobre a frustração da vida sem Deus e o chamado final à obediência e ao temor do Senhor.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#eclesiastes",
      },
      {
        id: "ec-contexto-historico",
        title: "Eclesiastes: Onde Encontrar a Satisfação? — Estudos da Bíblia",
        reason:
          "Introduz em português o contexto da obra e sua investigação sobre o sentido da existência humana.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd087.htm",
      },
    ],
  },
  ct: {
    testament: "AT",
    periodSetting:
      "Coletânea poética que celebra o amor, o desejo e a alegria da união conjugal entre homem e mulher dentro da tradição de sabedoria de Israel. A obra valoriza a beleza, a pureza e a fidelidade do amor humano como dom de Deus.",
    recommendations: [
      {
        id: "ct-panorama-estrutura",
        title: "Resumo de Cântico dos Cânticos — Livros da Bíblia",
        reason:
          "Apresenta a leitura poética do livro sobre a dignidade do amor conjugal, a fidelidade e a aliança.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#canticos",
      },
      {
        id: "ct-contexto-historico",
        title: "Cântico dos Cânticos: O Prazer do Casamento — Estudos da Bíblia",
        reason:
          "Contextualiza em português o cenário literário e cultural do poema sobre o amor no casamento.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd089.htm",
      },
    ],
  },
  is: {
    testament: "AT",
    periodSetting:
      "Profeta que atuou no reino do sul, Judá, conclamando o povo a confiar em Deus em vez de em alianças humanas frágeis. O livro une denúncia contra a idolatria e o pecado com promessas grandiosas de consolo, restauração e do Servo do Senhor.",
    recommendations: [
      {
        id: "is-panorama-estrutura",
        title: "Resumo de Isaías — Livros da Bíblia",
        reason:
          "Apresenta os grandes temas do livro, articulando denúncia profética, juízo às nações, consolo e profecias messiânicas sobre o Servo do Senhor.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#isaias",
      },
      {
        id: "is-contexto-historico",
        title: "Isaías: Profeta da Salvação — Estudos da Bíblia",
        reason:
          "Introduz em português o cenário histórico de Judá e o contexto da mensagem de juízo e salvação proclamada pelo profeta.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd091.htm",
      },
    ],
  },
  jr: {
    testament: "AT",
    periodSetting:
      "Profeta-sacerdote de Judá que ministrou diante da invasão iminente da Babilônia, denunciando a falsa religiosidade e chamando ao arrependimento. Mesmo em meio à rejeição e à ruína nacional, o livro anuncia a promessa da nova aliança escrita no coração.",
    recommendations: [
      {
        id: "jr-panorama-estrutura",
        title: "Resumo de Jeremias — Livros da Bíblia",
        reason:
          "Sintetiza os oráculos, poemas e conflitos de Jeremias, destacando o chamado à transformação interior e a promessa da nova aliança.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#jeremias",
      },
      {
        id: "jr-contexto-historico",
        title: "Jeremias: Profeta do Castigo de Judá — Estudos da Bíblia",
        reason:
          "Situa em português o contexto histórico dos últimos dias de Judá diante da ameaça babilônica e da oposição enfrentada pelo profeta.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd093.htm",
      },
    ],
  },
  lm: {
    testament: "AT",
    periodSetting:
      "Coletânea de cinco poemas que lamentam a destruição de Jerusalém e do templo pela Babilônia em 586 AEC. O livro dá voz à dor do juízo e da desolação, mas reafirma a compaixão e as misericórdias renovadas do Senhor.",
    recommendations: [
      {
        id: "lm-panorama-estrutura",
        title: "Resumo de Lamentações — Livros da Bíblia",
        reason:
          "Explica a estrutura poética do lamento diante da queda de Jerusalém, unindo consciência do juízo e esperança na fidelidade divina.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#lamentacoes",
      },
      {
        id: "lm-contexto-historico",
        title: "Lamentações: A Triste Consequência do Pecado — Estudos da Bíblia",
        reason:
          "Contextualiza em português o cenário histórico da destruição de Jerusalém e o significado espiritual do luto de Israel.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd095.htm",
      },
    ],
  },
  ez: {
    testament: "AT",
    periodSetting:
      "Profeta-sacerdote que viveu entre os exilados na Babilônia, transmitindo visões marcantes, atos simbólicos e alertas sobre o juízo de Jerusalém. O livro culmina na esperança da restauração sobrenatural de Israel, com novo coração, novo espírito e retorno da glória de Deus.",
    recommendations: [
      {
        id: "ez-panorama-estrutura",
        title: "Resumo de Ezequiel — Livros da Bíblia",
        reason:
          "Organiza o panorama das visões, atos simbólicos e profecias de juízo e restauração, incluindo o vale de ossos secos.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#ezequiel",
      },
      {
        id: "ez-contexto-historico",
        title: "Ezequiel: O Atalaia de Israel — Estudos da Bíblia",
        reason:
          "Apresenta em português o contexto do cativeiro na Babilônia e a missão de Ezequiel entre os exilados de Israel.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd097.htm",
      },
    ],
  },
  dn: {
    testament: "AT",
    periodSetting:
      "Situado durante o exílio na Babilônia e a transição para o domínio persa, o livro combina relatos de fidelidade a Deus com visões apocalípticas sobre impérios sucessivos. A obra afirma a soberania eterna do Senhor acima de todos os reinos humanos.",
    recommendations: [
      {
        id: "dn-panorama-estrutura",
        title: "Resumo de Daniel — Livros da Bíblia",
        reason:
          "Destaca a estrutura dupla do livro entre narrativas de coragem no exílio e visões sobre o governo soberano de Deus sobre a história.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#daniel",
      },
      {
        id: "dn-contexto-historico",
        title: "Daniel: O Reino de Deus Acima dos Reinos Humanos — Estudos da Bíblia",
        reason:
          "Introduz em português o cenário histórico do exílio babilônico e a mensagem do reino eterno diante dos impérios antigos.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd099.htm",
      },
    ],
  },
  os: {
    testament: "AT",
    periodSetting:
      "Profeta que ministrou ao reino do Norte de Israel, usando seu próprio casamento para retratar a infidelidade espiritual do povo. O livro expõe o confronto divino contra a idolatria em contraste com o amor perseverante e fiel de Deus.",
    recommendations: [
      {
        id: "os-panorama-estrutura",
        title: "Resumo de Oséias — Livros da Bíblia",
        reason:
          "Apresenta a mensagem central do livro sobre a aliança traída, o juízo ao pecado e o amor fiel que chama Israel ao retorno.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#oseias",
      },
      {
        id: "os-contexto-historico",
        title: "Oseias: A Tristeza da Traição — Estudos da Bíblia",
        reason:
          "Introduz em português o conteúdo e o contexto histórico da atuação de Oséias no reino do Norte de Israel.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd101.htm",
      },
    ],
  },
  jl: {
    testament: "AT",
    periodSetting:
      "Breve coletânea de oráculos do profeta Joel que parte de uma praga devastadora de gafanhotos para anunciar o Dia do Senhor. O livro convoca o povo ao arrependimento sincero e aponta para a promessa do derramamento do Espírito.",
    recommendations: [
      {
        id: "jl-panorama-estrutura",
        title: "Resumo de Joel — Livros da Bíblia",
        reason:
          "Sintetiza o movimento do livro entre a crise imediata da praga, o chamado ao arrependimento e o horizonte profético do Dia do Senhor.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#joel",
      },
      {
        id: "jl-contexto-historico",
        title: "Joel: O Terrível Dia do Senhor — Estudos da Bíblia",
        reason:
          "Contextualiza em português o cenário histórico da mensagem de Joel e o significado do Dia do Senhor para Israel.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd103.htm",
      },
    ],
  },
  am: {
    testament: "AT",
    periodSetting:
      "Pastor chamado por Deus para profetizar ao reino do Norte de Israel antes da invasão assíria, denunciando a injustiça social e a hipocrisia religiosa. O livro afirma que Deus rejeita o culto aparente quando não há justiça e retidão.",
    recommendations: [
      {
        id: "am-panorama-estrutura",
        title: "Resumo de Amós — Livros da Bíblia",
        reason:
          "Destaca a denúncia firme contra a exploração dos pobres, a falsa segurança e a separação entre culto e vida moral.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#amos",
      },
      {
        id: "am-contexto-historico",
        title: "Amós: O Prumo de Deus — Estudos da Bíblia",
        reason:
          "Situa em português o contexto histórico e social do reino do Norte diante das advertências proféticas de Amós.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd105.htm",
      },
    ],
  },
  ob: {
    testament: "AT",
    periodSetting:
      "Menor livro do Antigo Testamento, proclama o juízo divino contra Edom por sua arrogância e crueldade diante da calamidade de Judá. A profecia lembra que Deus julga a soberba das nações e afirma que o reino pertence ao Senhor.",
    recommendations: [
      {
        id: "ob-panorama-estrutura",
        title: "Resumo de Obadias — Livros da Bíblia",
        reason:
          "Resume a mensagem contundente contra o orgulho de Edom e a proclamação final da soberania do Senhor sobre as nações.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#obadias",
      },
      {
        id: "ob-contexto-historico",
        title: "Obadias: A Condenação de Edom — Estudos da Bíblia",
        reason:
          "Introduz em português o cenário histórico da relação entre Edom e Israel e o contexto da condenação profética.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd107.htm",
      },
    ],
  },
  jn: {
    testament: "AT",
    periodSetting:
      "Único livro profético composto principalmente por narrativa, relata a resistência de Jonas em pregar em Nínive, capital da Assíria, e o arrependimento da cidade. A obra contrasta a estreiteza do coração humano com a amplitude da misericórdia de Deus.",
    recommendations: [
      {
        id: "jn-panorama-estrutura",
        title: "Resumo de Jonas — Livros da Bíblia",
        reason:
          "Apresenta a narrativa da fuga de Jonas, o arrependimento de Nínive e o contraste entre a atitude do profeta e a compaixão divina.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#jonas",
      },
      {
        id: "jn-contexto-historico",
        title: "Jonas: Profeta de Má Vontade — Estudos da Bíblia",
        reason:
          "Contextualiza em português a missão de Jonas rumo a Nínive e o cenário histórico da relação entre Israel e a Assíria.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd109.htm",
      },
    ],
  },
  mq: {
    testament: "AT",
    periodSetting:
      "Profeta que atuou em Judá durante o tempo de Isaías, advertindo Israel e Judá sobre o juízo iminente diante da Assíria. O livro alterna denúncias contra a corrupção e a injustiça com promessas de restauração e do nascimento do governante prometido em Belém.",
    recommendations: [
      {
        id: "mq-panorama-estrutura",
        title: "Resumo de Miquéias — Livros da Bíblia",
        reason:
          "Apresenta a alternância entre juízo e promessa no livro, destacando o chamado à justiça, misericórdia, humildade e esperança messiânica.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#miqueias",
      },
      {
        id: "mq-contexto-historico",
        title: "Miqueias: Quem É Semelhante ao Senhor? — Estudos da Bíblia",
        reason:
          "Introduz em português o cenário histórico de Judá e Samaria diante da ameaça assíria no ministério de Miquéias.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd111.htm",
      },
    ],
  },
  na: {
    testament: "AT",
    periodSetting:
      "Profeta que anunciou o juízo divino contra Nínive, capital do Império Assírio, após a cidade persistir em violência, crueldade e arrogância. A obra conforta Judá ao reafirmar que o Senhor é justo e derruba impérios opressores.",
    recommendations: [
      {
        id: "na-panorama-estrutura",
        title: "Resumo de Naum — Livros da Bíblia",
        reason:
          "Sintetiza os oráculos de juízo contra a opressão de Nínive e a mensagem de consolo para Judá diante da justiça divina.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#naum",
      },
      {
        id: "na-contexto-historico",
        title: "Naum: Profeta da Queda da Assíria — Estudos da Bíblia",
        reason:
          "Contextualiza em português a queda histórica da Assíria e de sua capital Nínive no cenário do Antigo Oriente Próximo.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd113.htm",
      },
    ],
  },
  hc: {
    testament: "AT",
    periodSetting:
      "Obra profética composta por um diálogo entre o profeta e Deus diante da crise de Judá e da iminente invasão babilônica. O livro confronta a perplexidade humana diante do mal e afirma que o justo viverá pela fé.",
    recommendations: [
      {
        id: "hc-panorama-estrutura",
        title: "Resumo de Habacuque — Livros da Bíblia",
        reason:
          "Destaca a estrutura dialogal entre os questionamentos do profeta e as respostas de Deus até o cântico final de confiança.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#habacuque",
      },
      {
        id: "hc-contexto-historico",
        title: "Habacuque: Até Quando, Senhor? — Estudos da Bíblia",
        reason:
          "Situa em português o contexto histórico de Judá diante da ascensão da Babilônia e das inquietações do profeta.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd115.htm",
      },
    ],
  },
  sf: {
    testament: "AT",
    periodSetting:
      "Coletânea de poemas proféticos dirigida a Judá diante do avanço babilônico, denunciando idolatria, soberba e complacência espiritual. Embora anuncie o rigor do Dia do Senhor sobre Judá e as nações, o livro promete a preservação de um remanescente humilde.",
    recommendations: [
      {
        id: "sf-panorama-estrutura",
        title: "Resumo de Sofonias — Livros da Bíblia",
        reason:
          "Organiza o panorama do Dia do Senhor entre o juízo purificador contra o pecado e a promessa de alegria e restauração.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#sofonias",
      },
      {
        id: "sf-contexto-historico",
        title:
          "Sofonias: Destruição e Salvação para o Povo de Judá — Estudos da Bíblia",
        reason:
          "Introduz em português o cenário histórico de Judá e o alcance da mensagem de juízo e salvação proclamada por Sofonias.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd117.htm",
      },
    ],
  },
  ag: {
    testament: "AT",
    periodSetting:
      "Profeta pós-exílico que ministrou aos judeus que haviam retornado a Jerusalém, mas deixado a reconstrução do templo parada em favor de interesses próprios. Ageu confronta a apatia espiritual e exorta a comunidade a retomar a obra colocando a presença de Deus no centro.",
    recommendations: [
      {
        id: "ag-panorama-estrutura",
        title: "Resumo de Ageu — Livros da Bíblia",
        reason:
          "Apresenta o chamado profético à reconstrução do templo e à reorganização das prioridades espirituais da comunidade restaurada.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#ageu",
      },
      {
        id: "ag-contexto-historico",
        title: "Ageu: Chegou a Hora de Trabalhar! — Estudos da Bíblia",
        reason:
          "Contextualiza em português o período pós-exílico em Jerusalém e o desafio de concluir a reconstrução do templo.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd119.htm",
      },
    ],
  },
  zc: {
    testament: "AT",
    periodSetting:
      "Profeta do período pós-exílio que ministrou aos judeus que retornaram a Jerusalém, combinando visões simbólicas, exortações ao arrependimento e promessas messiânicas. O livro fortalece um povo desanimado ao reafirmar a restauração futura por meio do Rei messiânico.",
    recommendations: [
      {
        id: "zc-panorama-estrutura",
        title: "Resumo de Zacarias — Livros da Bíblia",
        reason:
          "Sintetiza o movimento do livro entre visões simbólicas, chamados ao retorno a Deus e promessas messiânicas de restauração.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#zacarias",
      },
      {
        id: "zc-contexto-historico",
        title: "Contexto histórico de Zacarias — Introduções aos Livros da Bíblia",
        reason:
          "Situa a atuação de Zacarias entre os exilados que retornaram a Jerusalém durante o desafio da reconstrução pós-exílica.",
        focusTag: "Contexto histórico e geográfico",
      },
    ],
  },
  ml: {
    testament: "AT",
    periodSetting:
      "Último livro profético do Antigo Testamento, dirigido à comunidade judaica quase um século após o exílio babilônico diante da frieza espiritual e da negligência no culto. A obra confronta a infidelidade religiosa e anuncia a vinda do mensageiro e do Dia do Senhor.",
    recommendations: [
      {
        id: "ml-panorama-estrutura",
        title: "Resumo de Malaquias — Livros da Bíblia",
        reason:
          "Apresenta o confronto profético contra a banalização da adoração e a expectativa final pela vinda do mensageiro do Senhor.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#malaquias",
      },
      {
        id: "ml-contexto-historico",
        title: "Contexto histórico de Malaquias — Introduções aos Livros da Bíblia",
        reason:
          "Contextualiza o cenário pós-exílico tardio da comunidade judaica diante da injustiça e do descuido com a aliança.",
        focusTag: "Contexto histórico e geográfico",
      },
    ],
  },
  mt: {
    testament: "NT",
    periodSetting:
      "Escrito sob o domínio de Roma sobre Israel, conecta a vida e o ensino de Jesus ao cumprimento das Escrituras do Antigo Testamento e à chegada do Reino dos céus.",
    recommendations: [
      {
        id: "mt-panorama-estrutura",
        title: "Esboço de Mateus — Mark A. Copeland (BLB)",
        reason:
          "Oferece um esboço literário detalhado em texto para acompanhar a organização dos discursos, parábolas e narrativas do evangelho.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/study/eo/Mat/Mat000.cfm",
      },
      {
        id: "mt-contexto-historico",
        title: "Mateus: Jesus, o Rei dos Judeus — Estudos da Bíblia",
        reason:
          "Introduz o conteúdo e o contexto histórico do livro em português, situando a apresentação de Jesus como o Messias prometido a Israel.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd127.htm",
      },
    ],
  },
  mc: {
    testament: "NT",
    periodSetting:
      "Narrativa direta e dinâmica sobre a atuação de Jesus em movimento, milagres, confrontos e o caminho do discipulado até a cruz no primeiro século.",
    recommendations: [
      {
        id: "mc-panorama-estrutura",
        title: "Esboço de Marcos — Mark A. Copeland (BLB)",
        reason:
          "Apresenta um esboço literário detalhado em texto para acompanhar a narrativa rápida de ações, milagres e confrontos de Jesus até a cruz.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/study/eo/Mar/Mar000.cfm",
      },
      {
        id: "mc-contexto-historico",
        title: "Introdução a Marcos — ESV Global Study Bible (BLB)",
        reason:
          "Reúne notas de estudo sobre autoria, cronologia e cenário histórico para situar a atuação de Jesus como o Servo poderoso até o caminho da cruz.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.blueletterbible.org/esv-study-bible/new-testament/introductions/introduction-to-mark.cfm",
      },
    ],
  },
  lc: {
    testament: "NT",
    periodSetting:
      "Narração ordenada e atenta ao contexto histórico e humano, acompanhando o ministério de Jesus, a ação do Espírito e a compaixão voltada a todos os povos no primeiro século.",
    recommendations: [
      {
        id: "lc-panorama-estrutura",
        title: "Esboço de Lucas — J. Vernon McGee (BLB)",
        reason:
          "Apresenta um esboço literário em texto para acompanhar a narração ordenada de Lucas sobre o ministério de Jesus e o alcance universal da salvação.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/comm/mcgee_j_vernon/notes-outlines/luke/luke-outline.cfm",
      },
      {
        id: "lc-contexto-historico",
        title:
          "Lucas: Uma Narração Coordenada da Vida de Jesus — Estudos da Bíblia",
        reason:
          "Introduz o conteúdo e o contexto histórico do evangelho em português, situando o relato cuidadoso de Lucas no cenário do primeiro século.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd131.htm",
      },
    ],
  },
  jo: {
    testament: "NT",
    periodSetting:
      "Atribuído ao apóstolo João, o Quarto Evangelho apresenta a identidade de Jesus por meio de sinais, discursos e diálogos relacionais. O livro convida à fé pessoal em Cristo como o Verbo eterno e Filho de Deus, em quem se recebe vida.",
    recommendations: [
      {
        id: "jo-panorama-estrutura",
        title: "Esboço de João — J. Vernon McGee (BLB)",
        reason:
          "Apresenta um esboço literário em texto para acompanhar a organização dos sinais, discursos e diálogos do Quarto Evangelho.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/comm/mcgee_j_vernon/notes-outlines/john/john-outline.cfm",
      },
      {
        id: "jo-contexto-historico",
        title: "Introdução a João — ESV Global Study Bible (BLB)",
        reason:
          "Reúne notas de estudo sobre autoria, cenário histórico e propósito teológico para situar o testemunho do apóstolo João.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.blueletterbible.org/esv-study-bible/new-testament/introductions/introduction-to-john.cfm",
      },
    ],
  },
  at: {
    testament: "NT",
    periodSetting:
      "Continuação direta do Evangelho de Lucas, Atos narra o nascimento da igreja em Jerusalém após a ressurreição e ascensão de Jesus. A narrativa acompanha o avanço missionário de Pedro e Paulo pelo mundo mediterrâneo até Roma diante de oposição.",
    recommendations: [
      {
        id: "at-panorama-estrutura",
        title: "Esboço de Atos — Mark A. Copeland (BLB)",
        reason:
          "Oferece um esboço literário em texto para seguir o crescimento da igreja desde Jerusalém até Roma.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/study/eo/Act/Act000.cfm",
      },
      {
        id: "at-contexto-historico",
        title: "Introdução a Atos — ESV Global Study Bible (BLB)",
        reason:
          "Contextualiza a cronologia, os cenários geográficos e o avanço apostólico da igreja primitiva no mundo mediterrâneo.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.blueletterbible.org/esv-study-bible/new-testament/introductions/introduction-to-acts.cfm",
      },
    ],
  },
  rm: {
    testament: "NT",
    periodSetting:
      "Escrita pelo apóstolo Paulo às comunidades de seguidores de Jesus em Roma, a carta apresenta sua exposição teológica mais abrangente do evangelho. Paulo demonstra a condição universal do pecado e afirma que a justificação acontece somente pela graça, mediante a fé em Cristo.",
    recommendations: [
      {
        id: "rm-panorama-estrutura",
        title: "Esboço de Romanos — Mark A. Copeland (BLB)",
        reason:
          "Apresenta um esboço literário em texto para acompanhar o argumento progressivo de Paulo sobre pecado, justificação, santificação e vida cristã.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/study/eo/Rom/Rom000.cfm",
      },
      {
        id: "rm-contexto-historico",
        title: "Introdução a Romanos — ESV Global Study Bible (BLB)",
        reason:
          "Reúne notas sobre autoria, cronologia e cenário histórico para situar a comunidade cristã de Roma no primeiro século.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.blueletterbible.org/esv-study-bible/new-testament/introductions/introduction-to-romans.cfm",
      },
    ],
  },
  "1co": {
    testament: "NT",
    periodSetting:
      "Primeira carta conhecida de Paulo aos seguidores de Jesus em Corinto, uma comunidade cheia de dons, mas marcada por divisões, imoralidade e orgulho. O apóstolo orienta uma reforma cultural à luz de Cristo crucificado, chamando a igreja à santidade, ao amor e à ordem.",
    recommendations: [
      {
        id: "1co-panorama-estrutura",
        title: "Esboço de 1 Coríntios — Mark A. Copeland (BLB)",
        reason:
          "Organiza em esboço textual as respostas pastorais de Paulo sobre divisões, casamento, Ceia do Senhor, dons espirituais e ressurreição.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/study/eo/1Cr/1Cr000.cfm",
      },
      {
        id: "1co-contexto-historico",
        title:
          "1 Coríntios: Tentando Resgatar uma Igreja Problemática — Estudos da Bíblia",
        reason:
          "Introduz em português o conteúdo e o contexto histórico da igreja em Corinto diante das pressões culturais da cidade.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd139.htm",
      },
    ],
  },
  "2co": {
    testament: "NT",
    periodSetting:
      "Carta do apóstolo Paulo à igreja em Corinto tratando de reconciliação, ministério apostólico e poder de Deus aperfeiçoado na fraqueza. Paulo responde a tensões comunitárias e defende a integridade de seu serviço diante de opositores.",
    recommendations: [
      {
        id: "2co-panorama-estrutura",
        title: "Resumo de 2 Coríntios — Livros da Bíblia",
        reason:
          "Sintetiza a estrutura da carta em torno do consolo nas aflições, do ministério da nova aliança e da defesa apostólica.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#2corintios",
      },
      {
        id: "2co-contexto-historico",
        title: "Introdução a 2 Coríntios — ESV Global Study Bible (BLB)",
        reason:
          "Reúne notas de estudo sobre autoria, cronologia e as tensões históricas vividas por Paulo com a igreja em Corinto.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.blueletterbible.org/esv-study-bible/new-testament/introductions/introduction-to-second-corinthians.cfm",
      },
    ],
  },
  gl: {
    testament: "NT",
    periodSetting:
      "Carta circular enviada por Paulo às comunidades da região da Galácia diante da tentativa de impor a circuncisão e exigências legalistas à salvação. Paulo defende o evangelho da graça e convoca os crentes a viver a liberdade em Cristo por meio do amor mútuo.",
    recommendations: [
      {
        id: "gl-panorama-estrutura",
        title: "Esboço de Gálatas — Mark A. Copeland (BLB)",
        reason:
          "Detalha a estrutura da argumentação paulina em defesa da justificação pela fé e da vida guiada pelo Espírito.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/study/eo/Gal/Gal000.cfm",
      },
      {
        id: "gl-contexto-historico",
        title: "Introdução a Gálatas — ESV Global Study Bible (BLB)",
        reason:
          "Contextualiza a região da Galácia, a datação da carta e o conflito histórico com os defensores da imposição da lei.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.blueletterbible.org/esv-study-bible/new-testament/introductions/introduction-to-galatians.cfm",
      },
    ],
  },
  ef: {
    testament: "NT",
    periodSetting:
      "Carta de Paulo aos seguidores de Jesus em Éfeso e regiões próximas, celebrando a grandeza do plano eterno de Deus em Cristo. O texto alterna louvor teológico e orientação prática para apresentar a igreja como corpo unido e povo reconciliado.",
    recommendations: [
      {
        id: "ef-panorama-estrutura",
        title: "Esboço de Efésios — Mark A. Copeland (BLB)",
        reason:
          "Mapeia em texto a transição da carta entre a exposição das bênçãos espirituais em Cristo e a prática da nova vida em comunidade.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/study/eo/Eph/Eph000.cfm",
      },
      {
        id: "ef-contexto-historico",
        title:
          "Efésios: A Graça Eterna Revelada em Jesus Cristo — Estudos da Bíblia",
        reason:
          "Apresenta em português o contexto histórico da carta e sua mensagem sobre a unidade da igreja no ambiente de Éfeso.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd145.htm",
      },
    ],
  },
  fp: {
    testament: "NT",
    periodSetting:
      "Carta de Paulo à igreja em Filipos, marcada por alegria, gratidão pela parceria no evangelho e exortação à unidade humilde segundo o exemplo de Cristo. O apóstolo encoraja os crentes a permanecerem firmes mesmo diante de circunstâncias adversas.",
    recommendations: [
      {
        id: "fp-panorama-estrutura",
        title: "Resumo de Filipenses — Livros da Bíblia",
        reason:
          "Apresenta os temas centrais de alegria em Cristo, humildade, unidade e perseverança ao longo da epístola.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#filipenses",
      },
      {
        id: "fp-contexto-historico",
        title: "Contexto histórico de Filipenses — Introduções aos Livros da Bíblia",
        reason:
          "Situa a relação histórica entre Paulo e a igreja em Filipos durante o período de prisão do apóstolo.",
        focusTag: "Contexto histórico e geográfico",
      },
    ],
  },
  cl: {
    testament: "NT",
    periodSetting:
      "Carta do apóstolo Paulo à comunidade de seguidores de Jesus na cidade de Colossos, na Ásia Menor, onde aumentava a pressão cultural para se afastar de Cristo. Paulo afirma a supremacia e suficiência absoluta de Jesus sobre toda a criação e vida cristã.",
    recommendations: [
      {
        id: "cl-panorama-estrutura",
        title: "Resumo de Colossenses — Livros da Bíblia",
        reason:
          "Destaca a organização da carta entre a exaltação da supremacia de Cristo e as implicações práticas para a nova vida.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#colossenses",
      },
      {
        id: "cl-contexto-historico",
        title: "Contexto histórico de Colossenses — Introduções aos Livros da Bíblia",
        reason:
          "Contextualiza a cidade de Colossos na Ásia Menor e as pressões culturais enfrentadas pela comunidade cristã local.",
        focusTag: "Contexto histórico e geográfico",
      },
    ],
  },
  "1ts": {
    testament: "NT",
    periodSetting:
      "Primeira carta conhecida de Paulo à comunidade de seguidores de Jesus na cidade de Tessalônica, que enfrentava forte oposição. O apóstolo celebra a fé dos crentes, orienta a santidade e fortalece a esperança na volta de Cristo.",
    recommendations: [
      {
        id: "1ts-panorama-estrutura",
        title: "Resumo de 1 Tessalonicenses — Livros da Bíblia",
        reason:
          "Organiza o panorama da carta entre a gratidão pela fidelidade da igreja, as exortações morais e a esperança da volta de Jesus.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#1tessalonicenses",
      },
      {
        id: "1ts-contexto-historico",
        title: "Contexto histórico de 1 Tessalonicenses — Introduções aos Livros da Bíblia",
        reason:
          "Situa a comunidade cristã de Tessalônica no contexto de forte oposição enfrentada no mundo mediterrâneo.",
        focusTag: "Contexto histórico e geográfico",
      },
    ],
  },
  "2ts": {
    testament: "NT",
    periodSetting:
      "Segunda carta de Paulo aos seguidores de Jesus em Tessalônica diante de oposição ainda mais forte e novos desafios nos relacionamentos. O apóstolo corrige confusões sobre o Dia do Senhor e exorta a comunidade à perseverança e ao trabalho ordeiro.",
    recommendations: [
      {
        id: "2ts-panorama-estrutura",
        title: "Resumo de 2 Tessalonicenses — Livros da Bíblia",
        reason:
          "Apresenta a estrutura da carta entre o consolo na perseguição, os esclarecimentos sobre o Dia do Senhor e a disciplina comunitária.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/#2tessalonicenses",
      },
      {
        id: "2ts-contexto-historico",
        title: "Contexto histórico de 2 Tessalonicenses — Introduções aos Livros da Bíblia",
        reason:
          "Contextualiza o agravamento da oposição em Tessalônica e os desafios comunitários que motivaram a segunda carta.",
        focusTag: "Contexto histórico e geográfico",
      },
    ],
  },
  "1tm": {
    testament: "NT",
    periodSetting:
      "Escrita pelo apóstolo Paulo ao jovem pastor Timóteo em Éfeso, a carta orienta a liderança e a organização da comunidade diante de falsos ensinamentos. Paulo une sã doutrina e piedade prática para fortalecer a igreja como coluna e baluarte da verdade.",
    recommendations: [
      {
        id: "1tm-panorama-estrutura",
        title: "Esboço de 1 Timóteo — Mark A. Copeland (BLB)",
        reason:
          "Organiza em esboço textual as orientações de Paulo sobre o combate ao falso ensino, a oração, a liderança e a conduta na igreja.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/study/eo/1Ti/1Ti000.cfm",
      },
      {
        id: "1tm-contexto-historico",
        title:
          "1 Timóteo: As Responsabilidades dos Servos de Cristo — Estudos da Bíblia",
        reason:
          "Introduz em português o contexto histórico da igreja em Éfeso e as responsabilidades pastorais confiadas a Timóteo.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd155.htm",
      },
    ],
  },
  "2tm": {
    testament: "NT",
    periodSetting:
      "Carta final de Paulo a Timóteo em Éfeso, marcada por tom de despedida diante da oposição crescente. O apóstolo exorta o jovem líder a permanecer firme, guardar a sã doutrina e perseverar na pregação da Palavra.",
    recommendations: [
      {
        id: "2tm-panorama-estrutura",
        title: "Esboço de 2 Timóteo — Mark A. Copeland (BLB)",
        reason:
          "Apresenta um esboço literário em texto para acompanhar o chamado pastoral de Paulo à coragem, à fidelidade doutrinária e à perseverança.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/study/eo/2Ti/2Ti000.cfm",
      },
      {
        id: "2tm-contexto-historico",
        title: "Introdução a 2 Timóteo — ESV Global Study Bible (BLB)",
        reason:
          "Reúne notas sobre autoria, cenário histórico e contexto de Éfeso para situar o último testemunho epistolar de Paulo a Timóteo.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.blueletterbible.org/esv-study-bible/new-testament/introductions/introduction-to-second-timothy.cfm",
      },
    ],
  },
  tt: {
    testament: "NT",
    periodSetting:
      "Carta de Paulo a Tito, enviado à ilha de Creta para organizar uma rede de pequenas comunidades afetadas por ensinamentos falsos. O texto destaca a escolha de presbíteros e a relação entre sã doutrina, graça educadora e boas obras.",
    recommendations: [
      {
        id: "tt-panorama-estrutura",
        title: "Esboço de Tito — Mark A. Copeland (BLB)",
        reason:
          "Mapeia em texto as instruções sobre liderança eclesiástica, combate ao erro doutrinário e prática cristã na comunidade.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/study/eo/Tts/Tts000.cfm",
      },
      {
        id: "tt-contexto-historico",
        title: "Tito: O Papel do Cristão Nesta Vida — Estudos da Bíblia",
        reason:
          "Introduz em português o propósito e o contexto histórico da missão de Tito na ilha de Creta diante dos desafios culturais locais.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd159.htm",
      },
    ],
  },
  fm: {
    testament: "NT",
    periodSetting:
      "Carta breve de Paulo a Filemom, líder de uma igreja, intercedendo por Onésimo, um escravo que se convertera e retornava ao seu senhor. O apóstolo apela para que o evangelho transforme os vínculos humanos, levando à reconciliação e ao acolhimento como irmão amado.",
    recommendations: [
      {
        id: "fm-panorama-estrutura",
        title: "Esboço de Filemom — Mark A. Copeland (BLB)",
        reason:
          "Detalha em texto a estrutura da breve epístola, destacando o apelo pastoral de Paulo pela reconciliação entre Filemom e Onésimo.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/study/eo/Phm/Phm000.cfm",
      },
      {
        id: "fm-contexto-historico",
        title: "Introdução a Filemom — ESV Global Study Bible (BLB)",
        reason:
          "Contextualiza o cenário social da escravidão no mundo romano e a relação histórica entre Paulo, Filemom e Onésimo.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.blueletterbible.org/esv-study-bible/new-testament/introductions/introduction-to-philemon.cfm",
      },
    ],
  },
  hb: {
    testament: "NT",
    periodSetting:
      "Escrita por um autor desconhecido a seguidores de Jesus que sofriam abusos e eram tentados a retroceder, a carta apresenta Cristo como superior aos anjos, a Moisés, ao sacerdócio levítico e aos sacrifícios da antiga aliança. O texto chama à maturidade e à fé perseverante em Jesus como sumo sacerdote perfeito e mediador definitivo.",
    recommendations: [
      {
        id: "hb-panorama-estrutura",
        title: "Esboço de Hebreus — Mark A. Copeland (BLB)",
        reason:
          "Organiza em esboço textual a argumentação sobre a superioridade de Cristo, seu sacerdócio perfeito e os chamados à perseverança.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/study/eo/Heb/Heb000.cfm",
      },
      {
        id: "hb-contexto-historico",
        title: "Hebreus: Jesus Cristo é Superior! — Estudos da Bíblia",
        reason:
          "Introduz em português o contexto histórico da carta e a situação dos cristãos pressionados a retornar às práticas da antiga aliança.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd163.htm",
      },
    ],
  },
  tg: {
    testament: "NT",
    periodSetting:
      "Escrita por Tiago a grupos de seguidores de Jesus que viviam fora de Israel, a carta aborda de forma prática provações, sabedoria, língua, favoritismo e oração. O autor desafia concepções superficiais ao mostrar que a fé genuína se manifesta em obediência, humildade e prática justa.",
    recommendations: [
      {
        id: "tg-panorama-estrutura",
        title: "Esboço de Tiago — Mark A. Copeland (BLB)",
        reason:
          "Mapeia em texto os ensinos práticos de Tiago sobre provações, fé e obras, domínio da língua e sabedoria cristã.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/study/eo/Jam/Jam000.cfm",
      },
      {
        id: "tg-contexto-historico",
        title: "Introdução a Tiago — ESV Global Study Bible (BLB)",
        reason:
          "Reúne notas de estudo sobre autoria, datação e o cenário histórico dos leitores judeus-cristãos dispersos fora de Israel.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.blueletterbible.org/esv-study-bible/new-testament/introductions/introduction-to-james.cfm",
      },
    ],
  },
  "1pe": {
    testament: "NT",
    periodSetting:
      "Enviada pelo apóstolo Pedro a comunidades dispersas e perseguidas na Ásia Menor, a carta encoraja os crentes a permanecerem firmes, santos e esperançosos em meio ao sofrimento. Pedro aponta Jesus como modelo do servo sofredor e chama os cristãos a viverem como peregrinos voltados à herança eterna.",
    recommendations: [
      {
        id: "1pe-panorama-estrutura",
        title: "Esboço de 1 Pedro — Mark A. Copeland (BLB)",
        reason:
          "Apresenta um esboço literário em texto para acompanhar os temas de nova vida, santidade, submissão e esperança diante das provações.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/study/eo/1Pe/1Pe000.cfm",
      },
      {
        id: "1pe-contexto-historico",
        title: "1 Pedro: A Santidade dos Peregrinos — Estudos da Bíblia",
        reason:
          "Contextualiza em português a situação geográfica e a perseguição enfrentada pelas igrejas espalhadas pela Ásia Menor.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd167.htm",
      },
    ],
  },
  "2pe": {
    testament: "NT",
    periodSetting:
      "Segunda carta do apóstolo Pedro a congregações mistas de judeus e gentios na Ásia Menor que enfrentavam falsos ensinamentos e o escárnio contra a volta de Cristo. O texto insiste no crescimento espiritual, na firmeza na verdade apostólica e na vigilância para uma vida santa.",
    recommendations: [
      {
        id: "2pe-panorama-estrutura",
        title: "Esboço de 2 Pedro — Mark A. Copeland (BLB)",
        reason:
          "Detalha em esboço textual as exortações de Pedro ao crescimento espiritual, à denúncia de falsos mestres e à espera do Dia do Senhor.",
        focusTag: "Panorama e estrutura",
        url: "https://www.blueletterbible.org/study/eo/2Pe/2Pe000.cfm",
      },
      {
        id: "2pe-contexto-historico",
        title: "Introdução a 2 Pedro — ESV Global Study Bible (BLB)",
        reason:
          "Contextualiza a autoria, o cenário histórico na Ásia Menor e a crise provocada por falsos mestres que negavam o retorno de Cristo.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.blueletterbible.org/esv-study-bible/new-testament/introductions/introduction-to-second-peter.cfm",
      },
    ],
  },
  "1jo": {
    testament: "NT",
    periodSetting:
      "Escrita por João para uma rede de comunidades em Éfeso e região abaladas por uma profunda crise, a carta fortalece a certeza da salvação e combate o erro doutrinário. O autor reafirma o vínculo inseparável entre fé correta em Cristo, obediência e amor fraternal.",
    recommendations: [
      {
        id: "1jo-panorama-estrutura",
        title: "Resumo de 1 João — Livros da Bíblia",
        reason:
          "Apresenta os temas centrais de luz, pecado, perdão, amor fraternal e comunhão com Deus para distinguir a fé genuína.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/",
      },
      {
        id: "1jo-contexto-historico",
        title:
          "1ª João: A Branda Mensagem de Um Filho do Trovão — Estudos da Bíblia",
        reason:
          "Introduz em português o contexto histórico e pastoral da carta escrita por João às comunidades cristãs.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd171.htm",
      },
    ],
  },
  "2jo": {
    testament: "NT",
    periodSetting:
      "Carta breve de João às comunidades da região de Éfeso, unindo verdade e amor diante da ameaça de falsos mestres que negavam a doutrina de Cristo. O texto alerta para a necessidade de discernimento e fidelidade à verdade revelada.",
    recommendations: [
      {
        id: "2jo-panorama-estrutura",
        title: "Resumo de 2 João — Livros da Bíblia",
        reason:
          "Sintetiza a estrutura da breve epístola sobre o equilíbrio entre amor cristão, discernimento e rejeição ao erro doutrinário.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/",
      },
      {
        id: "2jo-contexto-historico",
        title: "2ª João: O Amor Rejeita o Erro — Estudos da Bíblia",
        reason:
          "Contextualiza em português a advertência de João contra o acolhimento de falsos mestres nas igrejas locais.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd173.htm",
      },
    ],
  },
  "3jo": {
    testament: "NT",
    periodSetting:
      "Terceira carta do conjunto joanino endereçado às comunidades de Éfeso e região, tratando de hospitalidade e cooperação missionária. João contrapõe a fidelidade e generosidade de Gaio ao orgulho e espírito dominador de Diótrefes.",
    recommendations: [
      {
        id: "3jo-panorama-estrutura",
        title: "Resumo de 3 João — Livros da Bíblia",
        reason:
          "Destaca o contraste literário entre Gaio e Diótrefes e a relação entre verdade do evangelho, amor prático e humildade.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/",
      },
      {
        id: "3jo-contexto-historico",
        title: "3 João: Um Contraste entre Dois Homens — Estudos da Bíblia",
        reason:
          "Apresenta em português o cenário comunitário da carta e as tensões locais envolvendo hospitalidade e liderança na igreja.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd175.htm",
      },
    ],
  },
  jd: {
    testament: "NT",
    periodSetting:
      "Carta breve e intensa escrita por Judas, um dos irmãos de Jesus, diante da corrupção moral e da infiltração de falsos mestres na comunidade cristã. O autor exorta os crentes a batalharem pela fé entregue aos santos e a confiarem no poder de Deus para guardá-los.",
    recommendations: [
      {
        id: "jd-panorama-estrutura",
        title: "Resumo de Judas — Livros da Bíblia",
        reason:
          "Resume a exortação vigilante de Judas contra o uso da graça como pretexto para imoralidade e sua chamada à defesa da fé.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/",
      },
      {
        id: "jd-contexto-historico",
        title: "Judas: O Perigo de Abandonar a Fé — Estudos da Bíblia",
        reason:
          "Introduz em português o contexto histórico da carta e os perigos enfrentados pela igreja com a infiltração de falsos mestres.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd177.htm",
      },
    ],
  },
  ap: {
    testament: "NT",
    periodSetting:
      "Obra de literatura apocalíptica escrita por João às igrejas em meio à perseguição, revelando a perspectiva de Deus sobre a história por meio de linguagem simbólica. O livro expõe o conflito entre o reino de Deus e as forças do mal, apontando para o triunfo do Cordeiro e a nova criação.",
    recommendations: [
      {
        id: "ap-panorama-estrutura",
        title: "Resumo de Apocalipse — Livros da Bíblia",
        reason:
          "Apresenta a estrutura profética e simbólica das visões de juízo, adoração e consumação que chamam a igreja à perseverança e esperança.",
        focusTag: "Panorama e estrutura",
        url: "https://livrosdabiblia.com.br/resumo-dos-livros-da-biblia-explicacao-completa-dos-66-livros/",
      },
      {
        id: "ap-contexto-historico",
        title: "Apocalipse: Vitoriosos em Cristo — Estudos da Bíblia",
        reason:
          "Situa em português o contexto histórico de perseguição às igrejas e a mensagem de vitória em Cristo.",
        focusTag: "Contexto histórico e geográfico",
        url: "https://www.estudosdabiblia.net/jbd179.htm",
      },
    ],
  },
};

export function getReadingRecommendationsForBook(
  bookId: string,
): BookReadingRecommendations {
  const book = BIBLE_BOOKS.find((b) => b.id === bookId);
  const bookName = book?.name ?? "Livro Bíblico";
  const testament = book?.testament ?? "NT";
  const curated = CURATED_BOOKS[bookId];

  if (curated) {
    return {
      bookId,
      bookName,
      testament: curated.testament,
      periodSetting: curated.periodSetting,
      recommendations: curated.recommendations,
    };
  }

  const testamentLabel =
    testament === "AT" ? "Primeiro Testamento" : "Segundo Testamento";

  return {
    bookId,
    bookName,
    testament,
    periodSetting: `Situe ${bookName} dentro do ${testamentLabel}, observando o cenário histórico, os costumes da época e o propósito da narrativa para quem lê hoje.`,
    recommendations: [
      {
        id: `${bookId}-rec-1`,
        title: `Panorama e estrutura de ${bookName}`,
        reason:
          "Ajuda a enxergar o fio condutor do livro antes de aprofundar cada capítulo.",
        focusTag: "Visão do livro",
      },
      {
        id: `${bookId}-rec-2`,
        title: `Contexto histórico e geográfico de ${bookName}`,
        reason:
          "Situa a cena no tempo e no espaço reais em que o texto foi composto.",
        focusTag: "Contexto histórico",
      },
    ],
  };
}