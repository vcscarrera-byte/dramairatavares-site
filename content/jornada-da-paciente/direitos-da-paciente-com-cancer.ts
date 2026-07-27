import type { Article } from "../types";

export const direitosDaPacienteComCancer = {
  slug: "direitos-da-paciente-com-cancer",
  category: "jornada-da-paciente",
  publishedAt: "2026-07-27",
  metadata: {
    title: "Direitos da Paciente com Câncer: Benefícios e Como Acessar",
    description:
      "Auxílio por incapacidade, isenção de IR, FGTS e mais: oncologista explica os principais direitos de quem tem câncer no Brasil e como começar a acessá-los.",
    keywords: [
      "direitos do paciente com câncer",
      "auxílio-doença por câncer",
      "isenção de imposto de renda câncer",
      "saque do FGTS doença grave",
      "BPC LOAS paciente com câncer",
      "TFD tratamento fora do domicílio",
    ],
  },
  hero: {
    overline: "Guia Prático",
    title: "Direitos da Paciente com Câncer:",
    titleHighlight: "Benefícios e Como Acessá-los",
    subtitle:
      "Auxílio do INSS, isenção de imposto de renda, saque do FGTS: o diagnóstico de câncer abre direitos que muitas pacientes desconhecem. Este guia explica, em linguagem simples, o que existe, quem tem direito e por onde começar.",
  },
  cta: {
    whatsappMessage:
      "Olá! Preciso de laudo e orientações para acessar meus direitos como paciente. Gostaria de agendar com a Dra. Maíra.",
  },
  keyAnswer:
    "O diagnóstico de neoplasia maligna abre acesso a direitos previdenciários, tributários e sociais: benefício por incapacidade (antigo auxílio-doença), aposentadoria por incapacidade, isenção de imposto de renda sobre aposentadoria e pensão, saque de FGTS e PIS/PASEP, prioridade em processos e tratamento fora do domicílio no SUS. O primeiro passo é pedir à oncologista um laudo com o CID.",
  image: {
    src: "/images/artigos/direitos-da-paciente-com-cancer.jpg",
    alt: "Mãos femininas assinam documento com caneta sobre mesa clara",
    og: "/images/og/direitos-da-paciente-com-cancer.jpg",
  },
  sections: [
    {
      id: "diagnostico-abre-direitos",
      label: "Primeira Resposta",
      title: "O Diagnóstico de Câncer Abre uma Série de Direitos",
      content: [
        "Receber um diagnóstico de câncer mobiliza toda a vida de uma mulher — a saúde, a rotina, o trabalho e, com frequência, o orçamento da família. O que muitas pacientes não sabem é que, no Brasil, o diagnóstico de neoplasia maligna (o nome técnico do câncer nos documentos oficiais) abre acesso a uma série de direitos previdenciários, tributários e sociais criados justamente para amparar esse momento. Conhecê-los cedo faz diferença prática: evita perder prazos, dinheiro e energia numa fase em que os três estão escassos.",
        "Nenhum desses direitos é favor ou privilégio. São garantias previstas em lei, muitas delas financiadas por contribuições que você ou sua família fizeram ao longo da vida, e usá-las não tira o lugar de ninguém. Buscar um benefício a que se tem direito é parte do cuidado — tanto quanto comparecer às consultas e seguir o tratamento.",
        "Este guia apresenta os principais direitos em linhas gerais: benefícios do INSS, isenção de imposto de renda, saque do FGTS e do PIS/PASEP, prioridade em processos e apoio para tratamento fora do domicílio. Regras e critérios mudam com o tempo e cada situação tem particularidades — por isso, ao longo do texto, você verá onde confirmar cada informação e a quem pedir ajuda gratuita.",
      ],
    },
    {
      id: "direitos-previdenciarios",
      label: "Previdência",
      title: "Benefícios do INSS: Incapacidade Temporária, Aposentadoria e BPC",
      content: [
        "O benefício por incapacidade temporária — nome atual do antigo auxílio-doença — é destinado à segurada do INSS que precisa se afastar do trabalho por causa da doença ou do tratamento. Ele vale para quem tem carteira assinada, para quem contribui como autônoma e para outras categorias de seguradas. No caso de neoplasia maligna, a carência — o número mínimo de contribuições normalmente exigido — costuma ser dispensada, o que permite pedir o benefício mesmo com pouco tempo de contribuição.",
        "Quando a volta ao trabalho não se mostra possível, o caminho pode ser a aposentadoria por incapacidade permanente. Em ambos os benefícios, a decisão é da perícia médica do INSS, que avalia caso a caso: o diagnóstico de câncer, por si só, não concede o benefício automaticamente — o que se avalia é a incapacidade para o trabalho, com base no laudo médico e no exame pericial. O pedido é feito pelos canais oficiais, como o aplicativo e o site Meu INSS.",
        "Para quem nunca contribuiu ao INSS, existe um caminho assistencial: o BPC, o Benefício de Prestação Continuada previsto na LOAS. Ele não exige contribuição prévia, mas tem critérios próprios, que incluem a renda por pessoa da família e uma avaliação da limitação causada pela doença. A porta de entrada costuma ser o CRAS do seu município ou a assistente social do serviço de oncologia, que orientam a documentação e o pedido.",
      ],
    },
    {
      id: "isencao-imposto-de-renda",
      label: "Imposto de Renda",
      title: "Isenção de IR: Para Quem Vale — e Para Quem Não Vale",
      content: [
        "Quem tem diagnóstico de neoplasia maligna e recebe aposentadoria, pensão ou reforma tem direito à isenção do imposto de renda sobre esses rendimentos. A distinção mais importante — e a que mais gera confusão — é esta: a isenção vale para proventos de aposentadoria, pensão ou reforma, e não para o salário de quem continua trabalhando. Uma paciente em atividade segue pagando imposto normalmente sobre o salário; se vier a se aposentar, aí sim poderá requerer a isenção.",
        "O pedido é feito junto à fonte pagadora — o INSS, no caso de aposentadas e pensionistas do regime geral, ou o órgão responsável, no caso de servidoras — acompanhado de laudo médico que comprove o diagnóstico. Em muitas situações também é possível rever o imposto pago após a data do diagnóstico; a própria Receita Federal e um contador de confiança orientam como fazer essa revisão.",
        "Um ponto que costuma surpreender: pela interpretação consolidada na Justiça, a isenção não é cancelada apenas porque a doença está controlada ou em remissão. Ainda assim, regras tributárias têm detalhes e passam por atualizações — confirme sempre as condições vigentes nos canais oficiais da Receita Federal ou com um profissional da área antes de tomar decisões.",
      ],
    },
    {
      id: "fgts-e-pis-pasep",
      label: "FGTS e PIS/PASEP",
      title: "Saque do FGTS e do PIS/PASEP: Pela Paciente ou por Dependente",
      content: [
        "A trabalhadora com neoplasia maligna pode sacar o saldo do seu FGTS, o Fundo de Garantia do Tempo de Serviço. O mesmo direito existe quando quem adoece é um dependente: quem trabalha com carteira assinada pode sacar o FGTS para apoiar o tratamento de uma filha, de um cônjuge ou de outro dependente com câncer. O saque é solicitado à Caixa Econômica Federal, com documentos pessoais e laudo médico que comprove o diagnóstico.",
        "O saque das cotas do PIS/PASEP segue lógica semelhante, para quem ainda tem valores a receber desse fundo. Como as regras desses programas passaram por mudanças nos últimos anos, vale confirmar diretamente nos canais oficiais da Caixa se há saldo disponível no seu caso e quais documentos apresentar.",
        "Um cuidado prático economiza idas e vindas à agência: antes de solicitar, reúna o laudo médico com o CID, os exames que confirmam o diagnóstico e os documentos de identificação — e, no saque por dependente, também o documento que comprova o vínculo, como certidão de casamento ou de nascimento.",
      ],
    },
    {
      id: "outros-direitos",
      label: "Outros Direitos",
      title: "Prioridade em Processos, TFD no SUS e Direitos Locais",
      content: [
        "Há um direito que corre contra o relógio e por isso vem antes de todos os outros: a Lei 12.732/2012 garante à paciente com diagnóstico comprovado de neoplasia maligna o início do primeiro tratamento no SUS em até 60 dias contados da data do laudo de anatomia patológica — ou em prazo menor, quando houver necessidade terapêutica registrada em prontuário. A Lei 13.896/2019 assegura ainda que os exames necessários ao esclarecimento de uma suspeita de câncer sejam realizados em até 30 dias. Se esses prazos não estiverem sendo cumpridos, procure a assistente social do serviço, a ouvidoria do SUS (telefone 136) e a Defensoria Pública — o pedido pode ser feito sem custo e sem advogado particular.",
        "Pessoas com câncer têm direito à prioridade na tramitação de processos judiciais e administrativos. Na prática, um processo seu — uma ação contra o plano de saúde, um requerimento no INSS, um inventário — pode andar mais rápido mediante pedido acompanhado da comprovação da doença. A solicitação de prioridade é simples e pode ser feita pelo advogado, pela Defensoria Pública ou diretamente no órgão em que o processo tramita.",
        "Para quem se trata pelo SUS, existe o TFD, o Tratamento Fora do Domicílio. Quando o tratamento indicado não está disponível no seu município, o programa pode custear o transporte e, em algumas situações, hospedagem e acompanhante, para que você chegue ao serviço de referência. O acesso é organizado pela secretaria de saúde do município, a partir de solicitação do serviço que acompanha você.",
        "Existem ainda direitos que variam conforme o estado e o município — como gratuidade ou desconto no transporte público e vagas especiais de estacionamento —, cada um com regras e cadastros próprios. A assistente social do serviço de oncologia é a melhor fonte para saber o que existe onde você mora e como se cadastrar.",
      ],
    },
    {
      id: "como-se-organizar",
      label: "Próximo Passo",
      title: "Como se Organizar: Laudo, Assistente Social e Defensoria",
      content: [
        "Praticamente todos os direitos descritos neste guia começam no mesmo documento: o laudo médico detalhado, com o diagnóstico por extenso, o código CID da doença, a data do diagnóstico e, quando fizer diferença, a descrição do tratamento e das limitações que ele impõe. O laudo é fornecido pela oncologista que acompanha você — basta pedir na consulta, dizendo para qual finalidade será usado, porque o texto pode ser ajustado ao que cada órgão exige.",
        "Você não precisa percorrer esse caminho sozinha nem contratar nada para começar. A assistente social do serviço de oncologia conhece os programas e os fluxos da sua cidade e orienta gratuitamente; a Defensoria Pública atende de graça quem precisa de apoio jurídico; e os canais oficiais — Meu INSS, Receita Federal, Caixa — concentram as informações atualizadas de cada benefício. Este conteúdo é informativo e não substitui orientação jurídica individualizada: regras, critérios e valores mudam com o tempo, e a informação válida é sempre a das fontes oficiais.",
        "Para dar o primeiro passo ainda esta semana, vale reunir os seguintes itens:",
      ],
      listItems: [
        "Laudo médico detalhado com diagnóstico, CID e data — peça à sua oncologista",
        "Cópia do laudo de anatomia patológica com a data — é dela que corre o prazo legal de 60 dias para o início do tratamento no SUS",
        "Documento de identidade, CPF e comprovante de residência",
        "Carteira de trabalho e comprovantes de contribuição ao INSS, se houver",
        "Exames e relatórios que comprovam o diagnóstico e o tratamento",
        "Contato da assistente social do serviço de oncologia onde você se trata",
      ],
    },
  ],
  faq: [
    {
      question:
        "Tenho 38 anos, acabei de descobrir um câncer de mama e trabalho com carteira assinada há pouco mais de um ano. Vou precisar me afastar — tenho direito a receber algo do INSS?",
      answer:
        "Como segurada do INSS, você pode pedir o benefício por incapacidade temporária, o antigo auxílio-doença — e, em neoplasia maligna, a carência mínima de contribuições costuma ser dispensada, então o pouco tempo de registro não impede o pedido. A concessão depende da perícia médica do INSS, que avalia caso a caso a incapacidade para o trabalho. Agende pelo Meu INSS e leve laudo médico detalhado com o CID.",
    },
    {
      question:
        "Tenho 62 anos, sou aposentada pelo INSS e recebi diagnóstico de câncer de endométrio. É verdade que posso parar de pagar imposto de renda?",
      answer:
        "Sim, sobre a sua aposentadoria: quem tem neoplasia maligna tem direito à isenção de imposto de renda sobre proventos de aposentadoria, pensão ou reforma. O pedido é feito ao INSS, com laudo médico que comprove o diagnóstico, e em muitos casos é possível rever o imposto pago desde a data da doença. A isenção não vale para o salário de quem continua trabalhando. Confirme as condições vigentes nos canais oficiais da Receita Federal.",
    },
    {
      question:
        "Sempre trabalhei em casa cuidando da família e nunca contribuí para o INSS. Agora estou em tratamento de um câncer de colo do útero e sem renda. Existe algum benefício para mim?",
      answer:
        "Existe um caminho assistencial: o BPC, o Benefício de Prestação Continuada previsto na LOAS, que não exige contribuição prévia ao INSS. Ele tem critérios próprios, que incluem a renda por pessoa da família e uma avaliação da limitação causada pela doença — a concessão depende dessa análise, feita caso a caso. Procure o CRAS do seu município ou a assistente social do serviço de oncologia para montar o pedido. Este conteúdo é informativo e não substitui orientação jurídica individualizada.",
    },
    {
      question:
        "Meu marido tem 45 anos e está em quimioterapia. Eu trabalho registrada há dez anos — posso sacar o meu FGTS para ajudar nas despesas do tratamento dele?",
      answer:
        "Sim: o saque do FGTS é permitido tanto para a trabalhadora com neoplasia maligna quanto para quem tem dependente com a doença — cônjuge incluído. O pedido é feito à Caixa Econômica Federal, com documentos pessoais, comprovação do vínculo (como a certidão de casamento) e laudo médico com o CID. Como as regras passam por atualizações, confirme a lista de documentos nos canais oficiais da Caixa antes de ir à agência.",
    },
    {
      question:
        "Moro no interior da Bahia e a radioterapia de que preciso só existe em Salvador. Tem alguma ajuda do SUS para o transporte e a estadia?",
      answer:
        "Para quem se trata pelo SUS existe o TFD, o Tratamento Fora do Domicílio: quando o tratamento indicado não está disponível no seu município, o programa pode custear o transporte e, em algumas situações, hospedagem e acompanhante. A solicitação parte do serviço de saúde que acompanha você e é organizada pela secretaria municipal de saúde — a assistente social do serviço de oncologia orienta o passo a passo no seu caso.",
    },
  ],
  related: [
    "plano-de-saude-negou-tratamento-o-que-fazer",
    "nutricao-durante-o-tratamento-oncologico",
    "primeira-consulta-com-oncologista",
  ],
} satisfies Article;
