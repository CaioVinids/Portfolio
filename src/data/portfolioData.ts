export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ProfileInfo {
  name: string;
  role: string;
  headline: string;
  subheadline: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  heroImage: string;
  heroImageAlt: string;
  location: string;
  resumePdfUrl: string;
}

export interface SkillItem {
  name: string;
  iconKey: string;
  context?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export type ProjectFilterCategory =
  | 'Todos'
  | 'BI & Data Analytics'
  | 'Inteligência Artificial';

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  category: string;
  filterGroup: Exclude<ProjectFilterCategory, 'Todos'>;
  shortDescription: string;
  coverImage: string;
  coverAlt: string;
  imageCaption: string;
  technologies: string[];
  problemOrObjective: string;
  solutionDeveloped: string;
  learningsOrResults: string;
  /**
   * Campos preparados para preenchimento posterior com links e evidências reais.
   * Deixe como string vazia ("") caso o link ainda não esteja publicado.
   */
  githubUrl: string;
  linkedinPostUrl: string;
  demoUrl: string;
  evidenceNote: string;
  deliverablesChecklist: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  highlight: string;
  bullets: string[];
  tools: string[];
}

export interface EducationItem {
  id: string;
  type: 'Graduação' | 'Especialização' | 'Ensino Técnico';
  title: string;
  institution: string;
  status: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Contato', href: '#contato' },
];

export const PROFILE: ProfileInfo = {
  name: 'Caio Vinicius',
  role: 'Analista de Dados Júnior | Analista de BI Júnior',
  headline:
    'Transformando dados em informações estratégicas para gerar insights, otimizar processos e apoiar decisões mais inteligentes.',
  subheadline:
    'Estudante de Sistemas de Informação, com formação técnica em Análise e Desenvolvimento de Sistemas e cerca de 6 anos de experiência na área comercial, atuando com dados operacionais, sistemas corporativos e melhoria de processos.',
  email: 'caiovinids@gmail.com',
  // Atualize abaixo com o endereço completo do seu perfil no LinkedIn e GitHub
  linkedinUrl: 'https://www.linkedin.com/in/caiovinids/',
  githubUrl: 'https://github.com/CaioVinids',
  heroImage: '/assets/aistudio/perfil_c4e4d3f6.jpg',
  heroImageAlt:
    'Foto de perfil de Caio Vinicius, Analista de Dados & Business Intelligence',
  location: 'São Paulo, SP',
  resumePdfUrl: '/Caio_Vinicius_Dados.pdf',
};

export const ABOUT_CONTENT = {
  eyebrow: 'Sobre mim',
  title: 'Além dos dados, existem oportunidades.',
  paragraphs: [
    'Formando em Sistemas de Informação com base técnica em Análise e Desenvolvimento de Sistemas, construí ao longo de cerca de 6 anos na área comercial uma vivência prática com rotinas operacionais, sistemas corporativos e melhoria contínua de processos.',
    'Possuo experiência com tratamento, validação e análise de dados, além de vivência na utilização de informações para apoiar rotinas e decisões de negócio.',
    'Direciono minha carreira para Análise de Dados e Business Intelligence, desenvolvendo projetos com Power BI, Excel, Power Query e DAX, com foco em dashboards, indicadores (KPIs) e análise de informações para apoio à tomada de decisão.',
  ],
  pillars: [
    {
      number: '01.',
      title: 'Visão de Negócio',
      description:
        'Vivência prática em fluxos comerciais, cadastro e validação de contratos para traduzir dores operacionais em requisitos analíticos.',
    },
    {
      number: '02.',
      title: 'Qualidade e Consistência',
      description:
        'Experiência diária na conciliação de dados entre Salesforce, Protheus e Excel, garantindo confiabilidade antes da análise.',
    },
    {
      number: '03.',
      title: 'Projetos de Melhoria e TI',
      description:
        'Atuação como ponto focal da área junto à equipe de TI no levantamento de requisitos, diagnóstico de inconsistências e homologação de evoluções em sistemas e processos.',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'bi',
    title: 'Análise de Dados & BI',
    subtitle: 'Dashboards, modelagem, SQL e indicadores',
    items: [
      { name: 'Power BI', iconKey: 'powerbi' },
      { name: 'Excel', iconKey: 'excel' },
      { name: 'SQL', iconKey: 'sql' },
      { name: 'Análise Exploratória', iconKey: 'eda' },
      { name: 'ETL', iconKey: 'etl' },
      { name: 'Data Storytelling', iconKey: 'dashboard' },
    ],
  },
  {
    id: 'dev-tech',
    title: 'Desenvolvimento & Tecnologia',
    subtitle: 'Lógica, prototipagem e desenvolvimento web',
    items: [
      { name: 'Java', iconKey: 'java' },
      { name: 'Figma', iconKey: 'figma' },
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'JavaScript', iconKey: 'javascript' },
    ],
  },
];

/**
 * Lista de projetos editável.
 * Para adicionar novos projetos ou atualizar URLs e resultados, basta editar este array.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'sao-paulo-fc-analytics',
    indexLabel: 'Projeto 01',
    title: 'São Paulo FC Analytics',
    category: 'Business Intelligence | Sports Analytics',
    filterGroup: 'BI & Data Analytics',
    shortDescription:
      'Painel interativo em Power BI que acompanha a campanha do São Paulo FC no Brasileirão 2025 ao longo das 38 rodadas, reunindo aproveitamento, gols e artilharia.',
    coverImage: '/assets/aistudio/projeto1_68a38355.png',
    coverAlt: 'Visualização analítica de desempenho do São Paulo FC no Brasileirão 2025',
    imageCaption:
      'Painel interativo de desempenho esportivo com filtros por mês, mando de campo e adversário.',
    technologies: ['Power BI', 'Power Query', 'DAX', 'Excel', 'Figma'],
    problemOrObjective:
      'Reunir os resultados e estatísticas do São Paulo FC na temporada em um único painel, permitindo avaliar o rendimento dentro e fora de casa, a evolução dos gols e os destaques individuais.',
    solutionDeveloped:
      'Organização das bases em Excel com tratamento no Power Query e criação de medidas em DAX para monitorar aproveitamento, saldo de gols, retrospecto dos últimos 5 jogos e recortes dinâmicos por mês e adversário.',
    learningsOrResults:
      'Nos 38 jogos analisados, o time somou 45% de aproveitamento (14 vitórias, 9 empates e 15 derrotas), saldo de -4 gols, rendimento superior como mandante e liderança isolada de Luciano na artilharia da equipe.',
    githubUrl: 'https://github.com/CaioVinids/Sao-Paulo-FC-Analytics',
    linkedinPostUrl: '',
    demoUrl: '',
    evidenceNote: '',
    deliverablesChecklist: [
      'Bases tratadas no Power Query com colunas condicionais',
      'Indicadores de aproveitamento, gols e cartões em DAX',
      'Filtros interativos por mês, mando de campo e adversário',
    ],
  },
  {
    id: 'ticket-flow-analytics',
    indexLabel: 'Projeto 02',
    title: 'Ticket Flow Analytics',
    category: 'Business Intelligence | Service Desk',
    filterGroup: 'BI & Data Analytics',
    shortDescription:
      'Dashboard para monitoramento de uma Central de Chamados de TI (2025), com foco em cumprimento de SLA, tempo médio de resolução (MTTR) e produtividade.',
    coverImage: '/assets/aistudio/projeto3_fb8af4a5.png',
    coverAlt: 'Dashboard Ticket Flow Analytics para monitoramento de chamados e SLA',
    imageCaption:
      'Painel operacional com modelagem Star Schema, indicadores de SLA/MTTR e menu lateral em HTML.',
    technologies: ['Power BI', 'Power Query', 'DAX', 'Excel', 'Figma', 'HTML'],
    problemOrObjective:
      'Dar visibilidade à coordenação de suporte técnico sobre a conformidade com os prazos de SLA por prioridade, o desempenho individual e coletivo da equipe e os períodos de maior sobrecarga operacional.',
    solutionDeveloped:
      'Modelagem dimensional em Star Schema no Power BI, criação de métricas DAX para SLA e MTTR por nível de senioridade e implementação de um menu lateral customizado em HTML para facilitar a navegação entre páginas.',
    learningsOrResults:
      'O diagnóstico mostrou SLA abaixo da meta de 85% em todas as prioridades (com atenção para Baixa em 57,1% e Alta em 64,7%), mais de metade dos chamados concentrados na noite e madrugada e pico recorrente às segundas-feiras.',
    githubUrl: 'https://github.com/CaioVinids/Ticket-Flow-Analytics',
    linkedinPostUrl: '',
    demoUrl: '',
    evidenceNote: '',
    deliverablesChecklist: [
      'Modelagem dimensional em Star Schema',
      'Acompanhamento de SLA, MTTR e produtividade técnica',
      'Menu lateral customizado em HTML integrado ao relatório',
    ],
  },
  {
    id: 'brasil-copas-analytics',
    indexLabel: 'Projeto 03',
    title: 'Brasil em Copas Analytics',
    category: 'Business Intelligence | Sports Analytics',
    filterGroup: 'BI & Data Analytics',
    shortDescription:
      'Dashboard em Power BI sobre a trajetória da Seleção Brasileira nas Copas do Mundo de 2014 a 2026, cobrindo 22 partidas entre resultados históricos e raio-x tático.',
    coverImage: '/assets/aistudio/projeto2_85cf71ee.png',
    coverAlt: 'Dashboard da Seleção Brasileira nas Copas do Mundo de 2014 a 2026',
    imageCaption:
      'Relatório dividido em Visão Geral das campanhas e Raio-X Tático com eficiência ofensiva e defensiva.',
    technologies: ['Power BI', 'Power Query', 'DAX', 'Excel', 'Figma'],
    problemOrObjective:
      'Consolidar as últimas quatro participações do Brasil em Copas do Mundo para comparar campanhas por edição, técnico e fase do torneio, entendendo o que realmente separou vitórias de derrotas.',
    solutionDeveloped:
      'Construção de um relatório em duas páginas (Visão Geral e Raio-X Tático) utilizando Power Query para padronizar os jogos e medidas DAX para cruzar posse de bola, eficiência nas finalizações, disciplina e saldo de gols.',
    learningsOrResults:
      'Ao longo de 22 jogos (62,1% de aproveitamento e saldo de +13), a posse de bola mudou pouco entre vitórias e derrotas, mas a conversão em gol saltou de 4,1% para 16,6% nos triunfos, mostrando que eficiência e solidez defensiva foram determinantes.',
    githubUrl: 'https://github.com/CaioVinids/Brasil-Copas-Analytics',
    linkedinPostUrl: '',
    demoUrl: '',
    evidenceNote: '',
    deliverablesChecklist: [
      'Relatório estruturado em Visão Geral e Raio-X Tático',
      'Comparativo de desempenho por edição, técnico e fase',
      'Análise de conversão ofensiva e média de gols sofridos',
    ],
  },
  {
    id: 'data-flight-analytics',
    indexLabel: 'Projeto 04',
    title: 'Data Flight Analytics',
    category: 'Data Analytics | Aviação Civil',
    filterGroup: 'BI & Data Analytics',
    shortDescription:
      'Análise de dados públicos da ANAC (2023–2025) sobre o setor aéreo brasileiro, explorando demanda, oferta, taxa de ocupação, receita potencial e atrasos.',
    coverImage: '/assets/aistudio/projeto4_40c5f5e1.png',
    coverAlt: 'Painel analítico do setor aéreo brasileiro com dados da ANAC',
    imageCaption:
      'Análise comparativa entre oferta (ASK), demanda (RPK), concentração por aeroportos e pontualidade.',
    technologies: ['Power BI', 'Power Query', 'DAX', 'Excel', 'Figma'],
    problemOrObjective:
      'Transformar bases públicas da aviação civil em leitura gerencial clara para acompanhar o equilíbrio entre oferta de assentos e demanda de passageiros, mapear aeroportos estratégicos e observar impactos de atrasos.',
    solutionDeveloped:
      'Exploração inicial em Excel, tratamento e modelagem dos dados da ANAC via Power Query e criação de medidas em DAX no Power BI para analisar ocupação média, potencial de receita por companhia e atrasos acima de 30 minutos.',
    learningsOrResults:
      'O painel apontou taxa média de ocupação de 83,85%, alta concentração de receita em poucas companhias e nos aeroportos de Guarulhos, Rio de Janeiro e Brasília, além da relação entre maior volume operacional e maior incidência de atrasos.',
    githubUrl: 'https://github.com/CaioVinids/Data-Flight-Analytics',
    linkedinPostUrl: '',
    demoUrl: '',
    evidenceNote: '',
    deliverablesChecklist: [
      'Tratamento de dados públicos da ANAC (2023–2025)',
      'Evolução conjunta de demanda (RPK) e oferta (ASK)',
      'Análise de atrasos superiores a 30 minutos e sazonalidade',
    ],
  },
  {
    id: 'dataroadbr-sinistros',
    indexLabel: 'Projeto 05',
    title: 'DataRoadBR — Sinistros de Trânsito',
    category: 'Data Analytics | Segurança Viária',
    filterGroup: 'BI & Data Analytics',
    shortDescription:
      'Estudo exploratório e visual sobre acidentes em rodovias federais brasileiras (2024–2025), analisando causas principais, letalidade, estados e perfil das vítimas.',
    coverImage: '/assets/aistudio/projeto5_ad6c2fd6.png',
    coverAlt: 'Dashboard de análise de sinistros em rodovias federais brasileiras',
    imageCaption:
      'Visão de segurança viária com evolução mensal, ranking de causas e distribuição por UF.',
    technologies: ['Power BI', 'Power Query', 'DAX', 'Excel', 'Figma'],
    problemOrObjective:
      'Organizar dados públicos de sinistros rodoviários para apoiar estudos de segurança viária, identificando onde se concentram as fatalidades, como o volume evoluiu frente ao ano anterior e quais fatores mais causam acidentes.',
    solutionDeveloped:
      'Preparação e limpeza de bases públicas utilizando Excel e Power Query, combinadas a medidas DAX no Power BI para acompanhar variação anual, taxa de letalidade, distribuição geográfica por UF e perfil demográfico.',
    learningsOrResults:
      'Foram registrados 72 mil acidentes no recorte de 2025 (leve queda de 0,90% ante o ano anterior). Fatores humanos como ausência de reação e reação tardia lideraram as ocorrências, e Minas Gerais registrou o maior número de fatalidades.',
    githubUrl: 'https://github.com/CaioVinids/DataRoadBR-Sinistros-de-Transito',
    linkedinPostUrl: '',
    demoUrl: '',
    evidenceNote: '',
    deliverablesChecklist: [
      'Evolução mensal comparada ao ano anterior (2024–2025)',
      'Ranking das 10 principais causas e percentual de letalidade',
      'Distribuição de fatalidades por UF e perfil das vítimas',
    ],
  },
  {
    id: 'planeja-ai',
    indexLabel: 'Projeto 06',
    title: 'PlanejaAI',
    category: 'Inteligência Artificial | Finanças',
    filterGroup: 'Inteligência Artificial',
    shortDescription:
      'Agente de educação financeira desenvolvido no Bootcamp Bradesco – GenAI & Dados, que analisa transações e perfil do usuário para orientar metas e decisões.',
    coverImage: '/assets/aistudio/projeto6_e6e762f8.png',
    coverAlt: 'Fluxo inteligente do educador financeiro PlanejaAI',
    imageCaption:
      'Assistente financeiro orientado por dados com diagnóstico de gastos e planejamento de metas.',
    technologies: ['IA Generativa', 'Ollama', 'Python', 'Streamlit', 'CSS'],
    problemOrObjective:
      'Auxiliar pessoas com dificuldade para acompanhar seus gastos e organizar objetivos financeiros, oferecendo orientação acessível, personalizada e baseada nos próprios registros de consumo.',
    solutionDeveloped:
      'Construção de um agente financeiro com engenharia de prompts e interface em Streamlit, apoiado em bases estruturadas de transações, histórico de atendimento, perfil de investidor e produtos financeiros para responder sempre com base no contexto.',
    learningsOrResults:
      'Experiência prática estruturando um assistente com redução de alucinações via dados contextuais (CSV e JSON), unindo diagnóstico de padrões de gastos, identificação de perfil de investidor e educação financeira.',
    githubUrl: 'https://github.com/CaioVinids/PlanejaAI',
    linkedinPostUrl: '',
    demoUrl: '',
    evidenceNote: '',
    deliverablesChecklist: [
      'Diagnóstico financeiro e análise do perfil do usuário',
      'Base de conhecimento em arquivos estruturados de transações',
      'Documentação de caso de uso, prompts e avaliação',
    ],
  },
  {
    id: 'triagem-respiratoria-ia',
    indexLabel: 'Projeto 07',
    title: 'MedTriagem IA',
    category: 'Inteligência Artificial | Saúde & Web',
    filterGroup: 'Inteligência Artificial',
    shortDescription:
      'Aplicação acadêmica (Projeto A3 USJT) para pré-avaliação de quadros respiratórios comparando sintomas com dados do DataSUS, em formato de dashboard médico.',
    coverImage: '/assets/aistudio/projeto7_a167a839.jpeg',
    coverAlt: 'Dashboard clínico do projeto MedTriagem IA',
    imageCaption:
      'Interface de triagem clínica com autenticação, validação de formulário e histórico de avaliações.',
    technologies: ['IA Generativa', 'Python', 'Streamlit', 'CSS', 'Supabase'],
    problemOrObjective:
      'Apoiar a triagem preliminar de possíveis quadros respiratórios ao cruzar o perfil e os sintomas informados pelo paciente com dados históricos do SIVEP-Gripe (DataSUS), organizando o histórico de atendimento.',
    solutionDeveloped:
      'Projeto modular integrando motor analítico preditivo, banco de dados e autenticação no Supabase e um painel clínico com design system em CSS, validação de CPF em tempo real, histórico de avaliações e retorno de feedback médico.',
    learningsOrResults:
      'Consolidação do fluxo ponta a ponta entre interface web, banco de dados em nuvem e regras de apoio à decisão clínica, incluindo mecanismo de retroalimentação para aprimoramento contínuo a partir de validações médicas.',
    githubUrl: 'https://github.com/CaioVinids/triagem-respiratoria-ia',
    linkedinPostUrl: '',
    demoUrl: '',
    evidenceNote: '',
    deliverablesChecklist: [
      'Autenticação de usuários e histórico clínico no Supabase',
      'Formulário médico com validação de dados em tempo real',
      'Fluxo de retroalimentação baseado em feedback médico',
    ],
  },
  {
    id: 'voicegen-ai',
    indexLabel: 'Projeto 08',
    title: 'VoiceGenAI',
    category: 'Inteligência Artificial | Voz & NLP',
    filterGroup: 'Inteligência Artificial',
    shortDescription:
      'Assistente de voz multi-idiomas criado no Bootcamp Bradesco – GenAI & Dados, capaz de captar áudio no navegador, transcrever a fala e responder em áudio.',
    coverImage: '',
    coverAlt: 'Arquitetura multimodal de voz do projeto VoiceGenAI',
    imageCaption:
      'Fluxo de captura de voz no navegador, transcrição multilíngue e síntese de resposta em áudio.',
    technologies: ['Gemini API', 'Whisper', 'JavaScript', 'IA Generativa'],
    problemOrObjective:
      'Permitir uma comunicação direta e natural por voz em diferentes idiomas, conectando reconhecimento de fala preciso, compreensão contextual e resposta falada em um único fluxo contínuo.',
    solutionDeveloped:
      'Integração de interface em JavaScript para gravação de áudio no navegador com o modelo Whisper para transcrição (Speech-to-Text), Google Gemini API para processamento inteligente da pergunta e síntese de voz (Text-to-Speech) na saída.',
    learningsOrResults:
      'Prática aplicada na orquestração de modelos multimodais de IA (áudio, texto e fala), combinando transcrição local, geração de respostas via API e controle seguro de credenciais.',
    githubUrl: 'https://github.com/CaioVinids/VoiceGen-AI',
    linkedinPostUrl: '',
    demoUrl: '',
    evidenceNote: '',
    deliverablesChecklist: [
      'Captura de áudio no navegador via interface JavaScript',
      'Transcrição multilíngue com Whisper e raciocínio via Gemini API',
      'Resposta sintetizada em áudio (Text-to-Speech)',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'sem-parar',
    company: 'Sem Parar Empresas — São Paulo, SP',
    role: 'Assistente Administrativo Comercial',
    highlight: 'Nov/2021 – Jul/2025',
    bullets: [
      'Recepção e conferência de contratos de clientes no Salesforce, coletando e validando informações conforme as regras do processo comercial.',
      'Conferência, limpeza e validação, em Excel, de informações de veículos antes do cadastro no Protheus, garantindo a qualidade e consistência dos dados.',
      'Cadastro de veículos, emissão de orçamentos, cartões e equipamentos no Protheus, identificando e corrigindo inconsistências entre Salesforce e Protheus.',
      'Atuação como representante da área junto ao time de TI, levantando necessidades do negócio, reportando inconsistências, apoiando a definição de melhorias e validando soluções implementadas nos processos e sistemas.',
    ],
    tools: ['Salesforce', 'Protheus', 'Excel', 'Qualidade de Dados', 'Interface com TI'],
  },
  {
    id: 'ctf-auxiliar',
    company: 'CTF Technologies do Brasil Ltda — São Paulo, SP',
    role: 'Auxiliar Administrativo Comercial',
    highlight: 'Dez/2020 – Out/2021',
    bullets: [
      'Apoio ao fluxo de cadastro de contratos e veículos, coletando informações no Salesforce e replicando os dados no Protheus conforme as regras dos processos comerciais.',
      'Conferência e validação, em Excel, das informações de veículos antes do cadastro no Protheus, contribuindo para a qualidade dos dados.',
      'Emissão de orçamentos, cartões e equipamentos de clientes e frotas via Protheus, conforme os termos contratuais e procedimentos estabelecidos.',
    ],
    tools: ['Salesforce', 'Protheus', 'Excel', 'Qualidade de Dados'],
  },
  {
    id: 'ctf-aprendiz',
    company: 'CTF Technologies do Brasil Ltda — São Paulo, SP',
    role: 'Jovem Aprendiz Administração Comercial',
    highlight: 'Out/2019 – Nov/2020',
    bullets: [
      'Cadastro de veículos e atualização de dados de clientes em sistemas corporativos, com apoio à conferência e organização das informações em Excel.',
      'Emissão de orçamentos de equipamentos e organização de documentos relacionados às rotinas administrativas e comerciais.',
    ],
    tools: ['Sistemas Corporativos', 'Excel', 'Rotinas Comerciais'],
  },
  {
    id: 'procon-sp',
    company: 'PROCON-SP',
    role: 'Estagiário Administrativo',
    highlight: 'Jan/2018 – Dez/2018',
    bullets: [
      'Utilização de sistemas internos para apoio à gestão de processos e acompanhamento de demandas administrativas.',
      'Apoio à digitalização, organização e controle de documentos, contribuindo para a manutenção e atualização dos registros.',
    ],
    tools: ['Sistemas Internos', 'Gestão de Processos', 'Controle Documental'],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'usjt-si',
    type: 'Graduação',
    title: 'Bacharelado em Sistemas de Informação',
    institution: 'Universidade São Judas Tadeu',
    status: 'Fev/2023 – Dez/2026',
  },
  {
    id: 'etec-sebrae-apps',
    type: 'Especialização',
    title: 'Especialização em Desenvolvimento de Aplicativos para Smartphones',
    institution: 'ETEC Sebrae',
    status: 'Fev/2022 – Jul/2022',
  },
  {
    id: 'etec-basilides-ads',
    type: 'Ensino Técnico',
    title: 'Técnico em Análise e Desenvolvimento de Sistemas',
    institution: 'ETEC Prof. Basilides de Godoy',
    status: 'Ago/2020 – Dez/2021',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'bootcamp-bradesco-genai',
    title: 'Bootcamp Bradesco GenAI & Dados',
    issuer: 'DIO (Digital Innovation One)',
    date: 'Mar/2026',
  },
  {
    id: 'dsa-power-bi',
    title: 'Microsoft Power BI para Business Intelligence e Data Science',
    issuer: 'Data Science Academy',
    date: 'Dez/2025',
  },
  {
    id: 'cisco-fundamentos-dados',
    title: 'Fundamentos da Análise de Dados',
    issuer: 'Cisco Networking Academy',
    date: 'Out/2025',
  },
  {
    id: 'cisco-intro-ciencia-dados',
    title: 'Introdução à Ciência de Dados',
    issuer: 'Cisco Networking Academy',
    date: 'Jul/2025',
  },
];
