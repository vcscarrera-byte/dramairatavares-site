export const CONTACT = {
  phone: "(71) 3003-6424",
  phoneHref: "tel:+557130036424",
  whatsapp: "(71) 99727-9125",
  whatsappHref:
    "https://wa.me/5571997279125?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta.",
  instagram: "https://www.instagram.com/dramairatavares/",
  instagramHandle: "@dramairatavares",
  lattes: "http://lattes.cnpq.br/4352001427843025",
  doctoralia:
    "https://www.doctoralia.com.br/maira-correa-tavares/oncologista/salvador",
  crm: "CRM-BA 19598",
  rqe: "RQE Nº 11329",
};

export const LOCATIONS = [
  {
    name: "Oncologia D'Or Pituba",
    detail: "Ed. Millenium Empresarial",
    address: "Av. Prof. Magalhães Neto, 1450",
    city: "Salvador / BA",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Oncologia%20D%27Or%20Pituba%2C%20Av.%20Prof.%20Magalh%C3%A3es%20Neto%2C%201450%2C%20Salvador",
  },
  {
    name: "Oncologia D'Or Canela / CEHON",
    detail: "",
    address: "Av. Araújo Pinho, 439 - Canela",
    city: "Salvador / BA",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=CEHON%20Av.%20Ara%C3%BAjo%20Pinho%20439%20Canela%20Salvador",
  },
  {
    name: "Oncologia D'Or Hospital Aliança",
    detail: "",
    address: "Av. Juracy Magalhães Jr, 2096",
    city: "Salvador / BA",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Hospital%20Alian%C3%A7a%20Av.%20Juracy%20Magalh%C3%A3es%20Jr%202096%20Salvador",
  },
];

export const AREAS = [
  {
    slug: "cancer-de-mama",
    title: "Câncer de Mama",
    shortDescription:
      "O câncer de mama não é uma doença única. Existem vários tipos e subtipos, cada um com características próprias.",
    icon: "heart",
  },
  {
    slug: "cancer-do-colo-do-utero",
    title: "Câncer do Colo do Útero",
    shortDescription:
      "Também chamado câncer cervical, é o terceiro mais comum entre as brasileiras. É considerado um câncer evitável.",
    icon: "shield",
  },
  {
    slug: "cancer-de-ovario",
    title: "Câncer de Ovário",
    shortDescription:
      "Considerado o mais letal entre os cânceres ginecológicos, acomete principalmente mulheres acima de 50 anos.",
    icon: "activity",
  },
  {
    slug: "cancer-de-endometrio",
    title: "Câncer de Endométrio",
    shortDescription:
      "Um dos tumores ginecológicos mais frequentes, acomete principalmente mulheres na pós-menopausa.",
    icon: "clipboard",
  },
  {
    slug: "cancer-de-vulva",
    title: "Câncer de Vulva",
    shortDescription:
      "Tumor que pode afetar a parte mais externa do órgão genital feminino. Representa ~1% dos cânceres ginecológicos.",
    icon: "eye",
  },
  {
    slug: "cancer-de-vagina",
    title: "Câncer de Vagina",
    shortDescription:
      "Um câncer raro que geralmente se desenvolve nas células de revestimento da vagina, em mulheres de 60 a 65 anos.",
    icon: "search",
  },
];

export type CancerDetail = {
  slug: string;
  title: string;
  definition: string;
  types?: { name: string; description: string }[];
  riskFactors?: string[];
  symptoms?: string[];
  diagnosis?: string[];
  treatments?: string[];
  prevention?: string[];
};

export const CANCER_DETAILS: Record<string, CancerDetail> = {
  "cancer-de-mama": {
    slug: "cancer-de-mama",
    title: "Câncer de Mama",
    definition:
      "Todo câncer pode ser definido como uma formação anormal e desordenada das células. No caso desse tipo de câncer, isso ocorre geralmente nas células de um ducto mamário ou nas glândulas produtoras de leite (lóbulos). O câncer de mama não é uma doença única — existem vários tipos e subtipos, cada um com características próprias.",
    types: [
      {
        name: "Carcinoma Ductal In Situ (DCIS)",
        description:
          "Começa no ducto de leite, não invasivo, ~20% dos novos casos.",
      },
      {
        name: "Carcinoma Lobular In Situ",
        description: "Origina-se nos lóbulos, 2-6% dos casos.",
      },
      {
        name: "Carcinoma Ductal Invasivo",
        description:
          "70-80% de todos os cânceres de mama, pode invadir outros órgãos.",
      },
      {
        name: "Carcinoma Lobular Invasivo",
        description: "~10% dos cânceres de mama invasivos.",
      },
      {
        name: "Câncer Inflamatório",
        description: "1-3% dos casos.",
      },
      {
        name: "Doença de Paget",
        description: "~1% dos casos.",
      },
    ],
    riskFactors: [
      "Gênero feminino",
      "Idade a partir dos 50 anos",
      "Primeira menstruação antes dos 12 anos",
      "Menopausa após os 55 anos",
      "Histórico pessoal ou familiar",
      "Mutações genéticas (BRCA1, BRCA2)",
      "Mamas densas",
      "Sedentarismo e obesidade",
      "Alimentação inadequada",
      "Primeiro filho após os 30 anos",
      "Não amamentação",
      "Reposição hormonal pós-menopausa",
    ],
    symptoms: [
      "Nódulo ou caroço que não dói",
      "Mudança na cor do mamilo",
      "Saída de líquido pelo mamilo",
      "Inchaço ou alteração no tamanho de uma das mamas",
      "Aparecimento de ínguas na axila",
      "Formação de feridas na pele junto ao mamilo",
      "Inversão do mamilo",
      "Alteração na cor ou forma da aréola",
      "Aparecimento de veias que aumentam de tamanho",
      "Coceira na mama ou mamilo",
      "Presença de um sulco na mama",
      "Mudança nas características da pele (avermelhada ou casca de laranja)",
    ],
    diagnosis: [
      "Ultrassonografia das mamas",
      "Mamografia (a partir dos 40 anos)",
      "Ressonância magnética",
      "O autoexame não é ferramenta diagnóstica mas auxilia no autoconhecimento",
    ],
    treatments: [
      "Cirurgia (mastectomia parcial, segmentar, quadrantectomia, mastectomia total)",
      "Quimioterapia",
      "Radioterapia",
      "Terapia-Alvo",
      "Imunoterapia",
      "ACD (Conjugado Droga Anticorpo)",
      "Hormonioterapia",
    ],
  },
  "cancer-do-colo-do-utero": {
    slug: "cancer-do-colo-do-utero",
    title: "Câncer do Colo do Útero",
    definition:
      "Também chamado câncer cervical, o câncer de colo do útero é o terceiro mais comum entre as brasileiras. As células normais sofrem alterações anormais graduais chamadas lesões pré-cancerígenas. Este tipo de câncer é considerado evitável.",
    types: [
      {
        name: "Carcinomas espinocelulares",
        description: "Tipo mais comum de câncer cervical.",
      },
      {
        name: "Adenocarcinomas",
        description: "Originam-se nas células glandulares.",
      },
      {
        name: "Carcinomas adenoescamosos",
        description: "Carcinomas mistos.",
      },
    ],
    riskFactors: [
      "Infecção pelo HPV (principal fator)",
      "Tabagismo (2x mais probabilidade)",
      "Imunossupressão em portadoras de HIV",
      "Histórico familiar",
    ],
    symptoms: [
      "Secreção ou corrimento vaginal anormal",
      "Sangramento vaginal fora do período menstrual",
      "Sangramento ou dor após relações sexuais",
      "Inchaço das pernas",
      "Problemas urinários ou intestinais",
      "Sangue na urina",
    ],
    diagnosis: [
      "Papanicolaou com testes HPV",
      "Ultrassom transvaginal",
      "Colposcopia com biópsia",
      "Histeroscopia com biópsia",
      "Curetagem uterina",
    ],
    treatments: [
      "Cirurgia",
      "Radioterapia",
      "Quimioterapia",
      "Terapia-alvo",
      "Imunoterapia",
    ],
    prevention: [
      "Exame Papanicolaou regularmente",
      "Teste de detecção do HPV",
      "Vacina contra o HPV",
    ],
  },
  "cancer-de-ovario": {
    slug: "cancer-de-ovario",
    title: "Câncer de Ovário",
    definition:
      "O câncer de ovário se caracteriza pelo desenvolvimento de um tecido doente nos ovários, responsáveis pela produção de óvulos e hormônios sexuais femininos. Acomete principalmente mulheres acima de 50 anos. É considerado o mais letal entre os cânceres ginecológicos, com causas desconhecidas na maioria dos casos.",
    types: [
      {
        name: "Carcinoma seroso de alto grau",
        description: "70-80% dos casos epiteliais.",
      },
      {
        name: "Carcinoma endometrioide",
        description: "Origem em células epiteliais.",
      },
      {
        name: "Carcinoma de células claras",
        description: "Origem em células epiteliais.",
      },
      {
        name: "Tumores de células germinativas",
        description:
          "Coriocarcinoma, teratoma imaturo, disgerminoma.",
      },
      {
        name: "Tumores de células estromais",
        description: "Tumores da célula da granulosa, tumores de Sertoli-Leydig.",
      },
    ],
    riskFactors: [
      "Idade acima de 50 anos",
      "Infertilidade",
      "Não ter filhos",
      "Primeira menstruação precoce",
      "Menopausa tardia",
      "Histórico familiar",
      "Obesidade",
      "Terapia hormonal pós-menopausa",
      "Síndromes hereditárias (BRCA1, BRCA2)",
      "Histórico pessoal de câncer de mama",
      "Tabagismo",
    ],
    symptoms: [
      "Inchaço",
      "Dor pélvica ou abdominal",
      "Dificuldade na alimentação ou sensação de plenitude",
      "Necessidade urgente e frequente de urinar",
      "Fadiga",
      "Dor nas costas",
      "Dor durante relação sexual",
      "Constipação",
      "Alterações menstruais",
    ],
    diagnosis: [
      "Análise de histórico familiar",
      "Exame físico",
      "Verificação de sintomas e fatores de risco",
    ],
    treatments: [
      "Cirurgia",
      "Radioterapia",
      "Quimioterapia",
      "Hormonioterapia",
      "Terapia-alvo",
    ],
    prevention: [
      "Redução de fatores de risco evitáveis",
      "Remoção de ovários em síndromes genéticas",
      "Uso de contraceptivos orais conforme orientação médica",
    ],
  },
  "cancer-de-endometrio": {
    slug: "cancer-de-endometrio",
    title: "Câncer de Endométrio",
    definition:
      "Câncer de endométrio é um dos tumores ginecológicos mais frequentes. Acomete principalmente mulheres na pós-menopausa, depois dos 60 anos. Apenas 20% estão em pré-menopausa, e somente 5% têm idade inferior a 40 anos.",
    riskFactors: [
      "Obesidade e dieta rica em gordura animal",
      "Terapia hormonal com estrogênio sem progesterona",
      "Síndrome dos ovários policísticos",
      "Nuliparidade",
      "Menopausa tardia",
      "Uso de tamoxifeno",
      "Hipertensão e diabetes",
      "Histórico familiar",
      "Hiperplasia endometrial",
    ],
    symptoms: [
      "Sangramento vaginal no período pós-menopausa",
      "Menstruações com frequência e intensidade diferentes do habitual",
      "Dor ou sensação de peso na pelve",
      "Corrimento vaginal branco ou amarelado na pós-menopausa",
    ],
    diagnosis: [
      "Ultrassonografia",
      "Curetagem",
      "Histeroscopia com biópsia",
    ],
    treatments: [
      "Cirurgia (remoção de útero, trompas, ovários e linfonodos)",
      "Quimioterapia",
      "Braquiterapia",
      "Radioterapia",
      "Hormonioterapia",
    ],
  },
  "cancer-de-vulva": {
    slug: "cancer-de-vulva",
    title: "Câncer de Vulva",
    definition:
      "O câncer de vulva é um tumor que pode afetar a parte mais externa do órgão genital feminino, incluindo os grandes e pequenos lábios, o clitóris e as proximidades do orifício da vagina e da uretra. Causa principal: infecção pelo HPV. Representa ~1% dos cânceres ginecológicos. Idade média de diagnóstico: 60-65 anos.",
    types: [
      {
        name: "Neoplasia Intraepitelial Vulvar",
        description: "Lesão pré-cancerígena.",
      },
      {
        name: "Câncer de Células Escamosas Invasivo",
        description: "Tipo mais comum.",
      },
      {
        name: "Carcinoma verrucoso",
        description: "Subtipo de células escamosas.",
      },
      {
        name: "Melanoma Vulvar",
        description: "Origem em melanócitos.",
      },
      {
        name: "Doença de Paget vulvar",
        description: "Tipo raro.",
      },
    ],
    symptoms: [
      "Coceira persistente",
      "Espessamento da pele vulvar",
      "Alterações de coloração (vermelho, rosa, preto ou marrom escuro)",
      "Protuberâncias ou inchaço com superfície verrucosa",
      "Nódulos em ambos os lados da abertura vaginal",
      "Dor ou queimação",
      "Sangramento não menstrual",
      "Úlcera que persiste por mais de um mês",
    ],
    diagnosis: [
      "Biópsia",
      "Exame pélvico sob anestesia",
      "Colposcopia",
    ],
    treatments: [
      "Cirurgia com biópsia de linfonodos",
      "Quimioterapia",
      "Radioterapia",
    ],
  },
  "cancer-de-vagina": {
    slug: "cancer-de-vagina",
    title: "Câncer de Vagina",
    definition:
      "O câncer da vagina é um câncer raro que geralmente se desenvolve nas células de revestimento da vagina, em mulheres de 60 a 65 anos. Representa apenas aproximadamente 1% dos casos de câncer ginecológico.",
    types: [
      {
        name: "Carcinomas de células escamosas",
        description: "95% dos casos.",
      },
      {
        name: "Adenocarcinomas",
        description: "Originam-se em células glandulares.",
      },
      {
        name: "Adenocarcinoma de células claras",
        description: "Associado ao uso de dietilestilbestrol.",
      },
    ],
    riskFactors: [
      "Vírus do papiloma humano (HPV)",
      "Infecções por HPV",
      "Histórico de câncer cervical ou vulvar",
    ],
    symptoms: [
      "Sangramento vaginal anormal",
      "Sangramento após relações sexuais",
      "Sangramento entre menstruações ou após menopausa",
      "Feridas no revestimento da vagina",
      "Frequência urinária aumentada e dor ao urinar",
    ],
    diagnosis: [
      "Biópsia",
      "Colposcopia",
      "Endoscopia (bexiga ou reto)",
      "Radiografia de tórax",
      "Tomografia computadorizada",
    ],
    treatments: ["Cirurgia", "Radioterapia", "Braquiterapia"],
  },
};
