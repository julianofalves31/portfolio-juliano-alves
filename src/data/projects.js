export const PROFILE = {
  name: 'Juliano Ferreira Alves',
  shortName: 'Juliano Alves',
  handle: 'julianofalves31',
  role: 'Desenvolvedor Full-Stack, IA Aplicada & Suporte de TI',
  location: 'Teresópolis, RJ',
  avatarUrl: `${import.meta.env.BASE_URL}avatar.png`,
  githubUrl: 'https://github.com/julianofalves31',
  linkedinUrl: 'https://www.linkedin.com/in/juliano-ferreira-alves-3a1817218/',
  linkedinLabel: 'in/juliano-ferreira-alves',
  linkedinActivityUrl:
    'https://www.linkedin.com/in/juliano-ferreira-alves-3a1817218/recent-activity/all/',
  linkedinArticlesUrl:
    'https://www.linkedin.com/in/juliano-ferreira-alves-3a1817218/recent-activity/articles/',
  whatsappDisplay: '+55 (21) 99202-1618',
  whatsappUrl: 'https://wa.me/5521992021618',
  email: 'julianofa.suporte@gmail.com',
  emailUrl: 'mailto:julianofa.suporte@gmail.com',
  summary:
    'Mais de 10 anos de experiência em suporte de TI, implantação e gestão de sistemas para restaurantes e varejo. Fui além do suporte tradicional desenvolvendo aplicações web, soluções em C# e SQL Server, automações e fluxos de engenharia assistidos por IA e agentes autônomos para resolver desafios operacionais de forma definitiva.',
};

export const EXPERIENCE = [
  {
    company: 'Bit Help Soluções em Tecnologia',
    role: 'Supervisor de Suporte de TI',
    period: 'Jan 2016 — Atual (10+ anos)',
    location: 'Teresópolis, Rio de Janeiro',
    summary:
      'Liderança de suporte técnico a usuários, manutenção de sistemas comerciais, implantação e treinamento de equipes, com forte atuação em gestão de restaurantes e ambientes de PDV.',
    highlights: [
      'Desenvolvimento de ferramentas em C#, SQL Server e scripts de automação para eliminar gargalos recorrentes de suporte',
      'Implantação, diagnóstico e sustentação de integrações de ponto de venda, fiscal (NFC-e/XML) e delivery',
      'Treinamento operacional e apoio direto a gestores na otimização de rotinas do dia a dia',
    ],
  },
];

export const EDUCATION = [
  {
    institution: 'Cruzeiro do Sul Virtual',
    course: 'Engenharia de Sistemas (Systems Engineering)',
    period: 'Jul 2025 — Mai 2029',
  },
  {
    institution: 'Cruzeiro do Sul Virtual',
    course: 'Engenharia de Software (Computer Software Engineering)',
    period: 'Formação superior',
  },
];

export const LINKEDIN_CONTENT = {
  description:
    'Compartilho no LinkedIn artigos técnicos, bastidores de projetos reais e reflexões práticas sobre suporte de TI, automação de rotinas, bancos de dados e desenvolvimento de software.',
  topics: [
    'Automação de suporte e rotinas operacionais com C#, PowerShell e Batch',
    'Sistemas para restaurantes, PDV (Colibri) e canais de delivery próprio',
    'Consultas SQL Server, organização fiscal (XML/NFC-e) e confiabilidade em produção',
    'Transição do suporte técnico para a engenharia de software full-stack',
  ],
};

export const CATEGORIES = [
  'Todos',
  'Web & E-commerce',
  'Sistemas & POS',
  'Desktop C#',
  'Automação & Dados',
];

export const PROJECTS = [
  {
    id: 'dp-simples',
    name: 'DP Simples',
    subtitle: 'Delivery próprio com integração direta ao Colibri POS',
    year: '2026',
    category: 'Sistemas & POS',
    visibility: 'private',
    featured: true,
    primaryLanguage: 'JavaScript',
    stack: ['Node.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'PowerShell', 'Colibri CIS'],
    summary:
      'Plataforma enxuta e independente de delivery próprio (VeloPede) composta por cardápio digital para clientes, painel gestor de pedidos em tempo real e ponte de lançamento automático no Colibri POS.',
    problem:
      'Operações de alimentação precisavam de um canal de pedidos próprio sem dependência de marketplaces, mas totalmente sincronizado com o caixa e a cozinha no Colibri.',
    highlights: [
      'Cardápio digital responsivo com acompanhamento de status do pedido pelo cliente',
      'Esteira de pedidos com lançamento automático ou manual integrado ao Colibri CIS',
      'Gestão completa de produtos, combos, regiões de entrega e entregadores',
      'Scripts de sincronização de combos e operação assistida em servidor Windows',
    ],
    githubUrl: null,
  },
  {
    id: 'carlos',
    name: 'Carlos Oliveira',
    subtitle: 'Galeria autoral e e-commerce de esculturas em madeira',
    year: '2026',
    category: 'Web & E-commerce',
    visibility: 'private',
    featured: true,
    primaryLanguage: 'TypeScript',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'PostgreSQL', 'Mercado Pago'],
    summary:
      'Site institucional e plataforma de vendas para o mestre escultor entalhador Carlos Oliveira, reunindo catálogo curado de peças únicas, seleção interativa de obras e checkout integrado.',
    problem:
      'Apresentar obras artesanais únicas com fidelidade visual, oferecendo navegação fluida no mobile, gestão persistente de dados e pagamento seguro integrado.',
    highlights: [
      'Arquitetura full-stack em Next.js 16 e React 19 com banco PostgreSQL',
      'Integração de pagamentos online via SDK oficial do Mercado Pago',
      'Drawer de seleção de obras, barra de navegação mobile e rastreamento de métricas',
      'Rotinas de provisionamento e deploy automatizado em VPS Windows e Cloudflare',
    ],
    githubUrl: null,
  },
  {
    id: 'antigravity-setup',
    name: 'Antigravity Setup',
    subtitle: 'Ambiente Windows padronizado para desenvolvimento com agentes de IA',
    year: '2026',
    category: 'Automação & Dados',
    visibility: 'private',
    featured: false,
    primaryLanguage: 'Shell',
    stack: ['PowerShell', 'Antigravity IDE', 'MCP & Skills', 'Python', 'Git', 'GitHub CLI'],
    summary:
      'Suite de scripts de backup e replicação rápida de ambiente de desenvolvimento Windows com agentes de IA, cobrindo Antigravity IDE, skills, regras globais de segurança, Git, GitHub CLI e Node.js.',
    problem:
      'Reconfigurar máquinas de desenvolvimento manualmente gera inconsistências entre ambientes, perde customizações de agentes/MCP e aumenta o risco de exposição acidental de arquivos sensíveis.',
    highlights: [
      'Instalação e sincronização automatizada via PowerShell do ambiente completo e customizações de IA',
      'Regras globais de governança para agentes e Git com bloqueio preventivo de chaves, certificados e .env',
      'Padronização de fluxo de versionamento semântico (SemVer), Conventional Commits e releases no GitHub',
    ],
    githubUrl: null,
  },
  {
    id: 'classico-coin',
    name: 'Classico Coin',
    subtitle: 'Carteira digital desktop sincronizada em nuvem',
    year: '2021',
    category: 'Desktop C#',
    visibility: 'public',
    featured: false,
    primaryLanguage: 'C#',
    stack: ['C#', '.NET', 'Windows Forms', 'Firebase'],
    summary:
      'Aplicação desktop em C# integrada ao Firebase que opera como carteira digital para sócios de clubes, permitindo depósitos antecipados e consumo sem dinheiro físico entre diferentes unidades.',
    problem:
      'Centralizar o saldo de sócios em tempo real entre múltiplos clubes sem depender de circulação de dinheiro em espécie.',
    highlights: [
      'Consulta de saldo, créditos antecipados e saques sincronizados via Firebase',
      'Operação multi-unidade a partir de banco de dados online compartilhado',
      'Interface desktop direta voltada à agilidade no atendimento de balcão',
    ],
    githubUrl: 'https://github.com/julianofalves31/classico-coin',
  },
  {
    id: 'make',
    name: 'Make',
    subtitle: 'Operação de cupom em modo de contingência',
    year: '2021',
    category: 'Sistemas & POS',
    visibility: 'public',
    featured: false,
    primaryLanguage: 'C#',
    stack: ['C#', 'Windows Forms', 'Batch'],
    summary:
      'Ferramenta desktop desenvolvida para garantir a continuidade da emissão de cupons em modo de contingência durante instabilidades ou quedas de internet no ponto de venda.',
    problem:
      'Quedas de conectividade em estabelecimentos comerciais paralisavam o caixa quando a alternância para contingência exigia ajustes manuais.',
    highlights: [
      'Alternância assistida para operação offline/contingência no PDV',
      'Combinação de interface Windows Forms em C# com rotinas Batch auxiliares',
      'Redução de tempo de parada durante falhas de rede no atendimento',
    ],
    githubUrl: 'https://github.com/julianofalves31/Make',
  },
  {
    id: 'backup-xml',
    name: 'Backup XML',
    subtitle: 'Separação mensal e compactação automática de NFC-e',
    year: '2021',
    category: 'Desktop C#',
    visibility: 'public',
    featured: false,
    primaryLanguage: 'C#',
    stack: ['C#', '.NET', 'Ionic.Zip', 'XML', 'NFC-e'],
    summary:
      'Utilitário fiscal para Windows que organiza automaticamente arquivos XML de NFC-e em pastas mensais e gera backups compactados em .zip prontos para envio à contabilidade.',
    problem:
      'A coleta manual de milhares de arquivos XML fiscais ao fim de cada mês era lenta e propensa a esquecimentos ou arquivos fora do período.',
    highlights: [
      'Classificação automática das NFC-es emitidas por competência mensal',
      'Compactação em formato .zip utilizando Ionic.Zip pronta para envio contábil',
      'Estrutura adaptável para diferentes softwares emissores de varejo',
    ],
    githubUrl: 'https://github.com/julianofalves31/backup-XML',
  },
  {
    id: 'criar-usuario',
    name: 'Criar Usuário',
    subtitle: 'Provisionamento rápido de operadores de nível básico',
    year: '2022',
    category: 'Desktop C#',
    visibility: 'private',
    featured: false,
    primaryLanguage: 'C#',
    stack: ['C#', '.NET'],
    summary:
      'Utilitário desktop em C# desenvolvido para padronizar e acelerar a criação de usuários de nível básico em sistemas de gestão comercial.',
    problem:
      'Rotinas repetitivas de criação de acessos em suporte técnico consumiam tempo e estavam sujeitas a permissões configuradas de forma inconsistente.',
    highlights: [
      'Fluxo simplificado para cadastro de usuários operacionais com perfil básico',
      'Padronização de permissões iniciais durante implantações e suporte',
    ],
    githubUrl: null,
  },
  {
    id: 'batch',
    name: 'Batch',
    subtitle: 'Suíte de scripts para suporte técnico e automação de PDV',
    year: '2021',
    category: 'Automação & Dados',
    visibility: 'public',
    featured: false,
    primaryLanguage: 'Batchfile',
    stack: ['Windows Batch', 'Automação PDV', 'Suporte Técnico'],
    summary:
      'Coleção de scripts Windows Batch criada para automatizar rotinas recorrentes de suporte a clientes — monitoramento de impressão, limpeza de pastas, separação de NFC-e e backups — sem depender de acesso remoto.',
    problem:
      'Clientes frequentemente precisavam executar rotinas de manutenção ou diagnóstico mesmo quando o acesso remoto não estava disponível.',
    highlights: [
      'Scripts dedicados para monitoramento de filas de impressão e rotina de backup',
      'Automação de separação de NFC-e e manutenção de ambientes Colibri/PDV',
      'Execução direta pelo operador local com mínima intervenção técnica',
    ],
    githubUrl: 'https://github.com/julianofalves31/Batch',
  },
  {
    id: 'querys',
    name: 'Querys SQL',
    subtitle: 'Biblioteca de consultas operacionais para SQL Server',
    year: '2021',
    category: 'Automação & Dados',
    visibility: 'public',
    featured: false,
    primaryLanguage: 'SQL',
    stack: ['SQL Server', 'T-SQL', 'Auditoria de Vendas'],
    summary:
      'Repositório de consultas e scripts T-SQL utilizados com frequência para auditoria de vendas, inspeção de registros e manutenção de bancos de dados SQL Server.',
    problem:
      'Reunir em um único acervo consultas recorrentes de suporte e conferência fiscal/comercial para diagnóstico ágil em produção.',
    highlights: [
      'Scripts prontos para levantamento e conferência de vendas em SQL Server',
      'Apoio direto em investigações de suporte e rotinas de inserção em lote',
    ],
    githubUrl: 'https://github.com/julianofalves31/Querys',
  },
];

export const SPECIALTIES = [
  {
    id: 'ai',
    title: 'IA Aplicada & Agentes Autônomos',
    description:
      'Uso prático de LLMs e agentes autônomos em todo o ciclo de desenvolvimento — da arquitetura ao deploy — com engenharia de contexto, integrações MCP, skills customizadas, regras de governança e validação automatizada.',
    tools: [
      'Antigravity IDE',
      'Agentes & Skills',
      'MCP',
      'LLMs (Gemini / Claude)',
      'Engenharia de Contexto',
      'Automação & QA',
    ],
  },
  {
    id: 'web',
    title: 'Aplicações Web Full-Stack',
    description:
      'Interfaces responsivas e backends estruturados com React, Next.js, TypeScript, Node.js e PostgreSQL, do catálogo ao checkout.',
    tools: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: 'pos',
    title: 'Integrações Comerciais & PDV',
    description:
      'Conectores e sistemas de apoio para operações de varejo e foodservice, incluindo delivery próprio, contingência fiscal e integração Colibri POS.',
    tools: ['Colibri CIS', 'Mercado Pago', 'Firebase', 'NFC-e / XML', 'Delivery Próprio'],
  },
  {
    id: 'automation',
    title: 'Desktop C#, SQL & Automação',
    description:
      'Utilitários Windows em C#/.NET, consultas T-SQL em SQL Server e scripts PowerShell/Batch que eliminam trabalho manual no suporte e deploy.',
    tools: ['C# / .NET', 'Windows Forms', 'SQL Server', 'PowerShell', 'Batch', 'Git / CLI'],
  },
];
