export interface CaseStudy {
  id: string
  category: string
  badge: string
  title: string
  subtitle?: string
  featured?: boolean
  context: string
  architecture: string
  impact: string
  tags: string[]
  link?: {
    href: string
    label: string
    external?: boolean
  }
}

export interface OpenSourceItem {
  name: string
  description: string
  href: string
  tags: string[]
  statusLabel?: string
}

export interface StackLayer {
  id: string
  name: string
  summary: string
  icon: 'code' | 'database' | 'server' | 'compass'
  items: string[]
}

export interface TimelineEntry {
  period: string
  title: string
  organization: string
  description: string
  current?: boolean
  highlights?: string[]
}

export interface ContactChannel {
  id: string
  eyebrow: string
  title: string
  description: string
  actions: {
    label: string
    href: string
    external?: boolean
    primary?: boolean
  }[]
}

export const siteConfig = {
  handle: 'je4npw',
  name: 'Jean Patrick Wilhvock',
  role: 'Cientista da Computação, Criador do GITER RT & Consultor de TI e Gestão',
  location: 'Joinville/SC — Brasil',
  url: 'https://je4npw.netlify.app',
  title: 'Jean Patrick Wilhvock — Arquitetura SaaS, IA Aplicada & Consultoria de TI',
  description:
    'Cientista da Computação, criador do SaaS GITER RT e consultor de TI & Gestão em Joinville/SC. Software de missão crítica em Laravel, Filament, PostgreSQL 18 e workflows de engenharia com IA.',
  keywords: [
    'Jean Patrick Wilhvock',
    'je4npw',
    'GITER RT',
    'Arquitetura SaaS',
    'Consultoria de TI',
    'Gestão de Processos',
    'Laravel',
    'Filament',
    'PostgreSQL',
    'pgvector',
    'IA Aplicada',
    'Engenharia de Software',
    'Joinville',
  ],
  links: {
    giter: 'https://giter.info',
    github: 'https://github.com/je4npw',
    linkedin: 'https://linkedin.com/in/je4npw/',
    email: 'je4n.pw@gmail.com',
    whatsapp:
      'https://api.whatsapp.com/send?phone=5547988688790&text=Ol%C3%A1%20Jean%2C%20vim%20pelo%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20consultoria%20ou%20projetos.',
  },
}

export const navItems = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Stack', href: '#stack' },
  { label: 'Trajetória', href: '#trajetoria' },
  { label: 'Contato', href: '#contato' },
]

export const heroContent = {
  eyebrow: 'Joinville, SC • Engenharia de Software, SaaS & Consultoria',
  headline:
    'Construindo software de missão crítica, SaaS escaláveis e soluções com IA aplicada.',
  subtitle:
    'Jean Patrick Wilhvock — Cientista da Computação, criador do GITER RT e consultor de TI & Gestão em Joinville/SC.',
  primaryCta: {
    label: 'Conhecer o GITER RT',
    href: siteConfig.links.giter,
  },
  secondaryCta: {
    label: 'Falar sobre Consultoria / Projetos',
    href: '#contato',
  },
  proofStrip: [
    {
      label: 'Produto em Produção',
      value: 'GITER RT',
      detail: 'SaaS multi-tenant • Laravel 13, Filament v5 & PostgreSQL 18',
    },
    {
      label: 'Consultoria Pessoal',
      value: 'TI, Processos & Gestão',
      detail: 'Arquitetura, suporte padronizado e operação digital',
    },
    {
      label: 'Formação Acadêmica',
      value: 'Ciência da Computação',
      detail: 'Faculdade Anhanguera • Conclusão em jul/2026',
    },
  ],
}

export const aboutContent = {
  index: '01',
  label: 'Sobre Mim',
  title: 'Engenharia pragmática de ponta a ponta, conectando arquitetura sólida a operações reais.',
  paragraphs: [
    'Graduando em Ciência da Computação pela Faculdade Anhanguera (conclusão em julho de 2026), combino base teórica sólida com anos de prática construindo, migrando e sustentando sistemas em ambiente real de produção.',
    'Atuo em todo o ciclo técnico de um produto: modelagem e evolução de bancos de dados relacionais, infraestrutura Linux, pipelines de deploy zero-downtime e decisões de arquitetura orientadas à manutenibilidade — priorizando entregas que resolvem gargalos concretos em vez de complexidade gratuita.',
    'Hoje minha atuação se divide entre a evolução contínua do SaaS GITER RT, voltado à gestão de instituições de acolhimento e residenciais terapêuticos, e a consultoria pessoal em TI e gestão para empresas que precisam organizar processos, atendimento e tecnologia.',
  ],
  pillars: [
    {
      label: 'Formação',
      value: 'Ciência da Computação — Faculdade Anhanguera (Jul/2026)',
    },
    {
      label: 'Especialidade',
      value: 'Arquitetura SaaS, PostgreSQL, Linux & Deploys Zero-Downtime',
    },
    {
      label: 'Produto Principal',
      value: 'Fundador e Arquiteto do GITER RT (giter.info)',
    },
    {
      label: 'Escopo de Consultoria',
      value: 'Consultoria pessoal de TI, processos e posicionamento digital',
    },
  ],
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'giter-rt',
    category: 'Produto Principal • SaaS',
    badge: 'Em Produção',
    title: 'GITER RT',
    subtitle: 'Plataforma SaaS multi-tenant para instituições de acolhimento e residenciais terapêuticos',
    featured: true,
    context:
      'Instituições de acolhimento e residenciais terapêuticos operam rotinas diárias sensíveis, exigindo controle rigoroso de histórico, isolamento de dados entre unidades e um sistema confiável que não interrompa a operação.',
    architecture:
      'Construído em PHP 8.3/8.5, Laravel 13, Livewire e Filament v5 em modelo SaaS multi-tenant. Conduzi a migração em produção de MariaDB para PostgreSQL 18 com pgvector (ambientes prod e hml isolados) e estruturei pipeline de deploy zero-downtime com diretórios de release separados e troca atômica via symlinks no CI.',
    impact:
      'UI compacta e de alta produtividade com Filament, ciclos rápidos de evolução, estabilidade em produção e máxima manutenibilidade — evitando reescritas complexas sem ganho real de negócio.',
    tags: [
      'PHP 8.3/8.5',
      'Laravel 13',
      'Livewire',
      'Filament v5',
      'PostgreSQL 18',
      'pgvector',
      'Multi-tenant',
      'Zero-Downtime CI',
    ],
    link: {
      href: siteConfig.links.giter,
      label: 'Acessar giter.info',
      external: true,
    },
  },
  {
    id: 'ai-engineering-workflows',
    category: 'IA Aplicada • Engenharia',
    badge: 'Sistemas & Processos',
    title: 'Workflows de Engenharia Assistida por IA & Agentes',
    context:
      'Em operações enxutas e produtos SaaS em evolução constante, o gargalo raramente é digitar código — está na triagem consistente de bugs, revisão técnica, manutenção de contexto e cadência previsível de entrega.',
    architecture:
      'Orquestração de agentes especializados — como Bug Catcher, Dev Executor e Shiro — operando em fluxos estruturados com ferramentas como Antigravity, definindo responsabilidades claras, critérios de validação e handoffs auditáveis.',
    impact:
      'Aceleração real no diagnóstico de falhas e execução técnica com foco em projetar sistemas e processos replicáveis com IA aplicada, muito além de gerar trechos de código solto.',
    tags: [
      'Antigravity',
      'Agentes Especializados',
      'Bug Catcher',
      'Dev Executor',
      'Shiro',
      'Engenharia de Processos',
    ],
  },
  {
    id: 'rede-salomao',
    category: 'Consultoria Pessoal • Case Real',
    badge: 'TI & Gestão',
    title: 'Consultoria de TI, Gestão & Posicionamento Digital — Rede Salomão',
    context:
      'Empresas em consolidação frequentemente enfrentam atendimento fragmentado, processos informais de suporte e presença digital desconectada da operação real — gerando retrabalho e ruído na marca.',
    architecture:
      'Atuação estratégica em escopo de consultoria pessoal integrando tecnologia, padronização do fluxo de suporte (centralização do atendimento em canais oficiais) e unificação da identidade e presença digital (@rede.salomao).',
    impact:
      'Operação mais previsível, atendimento centralizado e marca digital coesa — modelo replicável para negócios que precisam alinhar tecnologia, gestão e processos sem burocracia.',
    tags: [
      'Consultoria Pessoal',
      'Padronização de Suporte',
      'Canais Oficiais',
      'Gestão & Processos',
      '@rede.salomao',
    ],
  },
]

// TODO: revisitar estes 3 itens caso deseje destacar outros repositórios específicos (ex.: pacotes Laravel/Filament ou dotfiles Arch Linux)
export const openSourceProjects: OpenSourceItem[] = [
  {
    name: 'iff_plan_php',
    description:
      'Sistema em Laravel para geração estruturada de guias de turno em abrigos e casas de passagem — raiz prática no domínio de instituições de acolhimento.',
    href: 'https://github.com/je4npw/iff_plan_php',
    tags: ['PHP', 'Laravel', 'Acolhimento'],
  },
  {
    name: 'EtherNyx-Project',
    description:
      'Projeto open source de customização e acabamento visual para ambiente desktop Linux, focado em produtividade e consistência de interface.',
    href: 'https://github.com/je4npw/EtherNyx-Project',
    tags: ['Linux', 'Open Source', 'UI'],
  },
  {
    name: 'Laboratório Linux & Laravel/Filament',
    description:
      'Espaço contínuo no GitHub para pacotes, utilitários Filament/Laravel e scripts de automação e configuração de ambiente Arch Linux.',
    href: 'https://github.com/je4npw?tab=repositories',
    tags: ['Arch Linux', 'Laravel', 'Scripts'],
    statusLabel: 'Explorar repositórios',
  },
]

export const stackLayers: StackLayer[] = [
  {
    id: 'backend-web',
    name: 'Backend & Web',
    summary: 'Produtividade, tipagem moderna e interfaces administrativas compactas prontas para produção.',
    icon: 'code',
    items: ['PHP 8.5', 'Laravel 13', 'Livewire', 'Filament v5'],
  },
  {
    id: 'data-ai',
    name: 'Dados & IA',
    summary: 'Persistência relacional robusta, busca vetorial nativa e fluxos estruturados de agentes.',
    icon: 'database',
    items: [
      'PostgreSQL 18',
      'pgvector',
      'Agentes & Automação com IA',
      'Antigravity / Workflows de Engenharia',
    ],
  },
  {
    id: 'infra-devops',
    name: 'Infra & DevOps',
    summary: 'Ambiente enxuto e previsível, do workstation Arch Linux até entregas sem indisponibilidade.',
    icon: 'server',
    items: [
      'Linux (Arch Linux)',
      'CI/CD',
      'Deploys Zero-Downtime (Symlinks)',
      'PhpStorm',
    ],
  },
  {
    id: 'product-management',
    name: 'Gestão & Produto',
    summary: 'Decisões técnicas ancoradas em resultado operacional, escopo claro e sustentabilidade.',
    icon: 'compass',
    items: [
      'Arquitetura SaaS Multi-tenant',
      'Consultoria de TI',
      'Padronização de Processos',
    ],
  },
]

export const timelineEntries: TimelineEntry[] = [
  {
    period: '2026',
    title: 'Ciência da Computação, Consolidação do GITER RT & Nova Estrutura Societária',
    organization: 'Faculdade Anhanguera • GITER RT • Consultoria Pessoal',
    description:
      'Conclusão da graduação em Ciência da Computação (julho de 2026), consolidação do GITER RT como plataforma SaaS em produção com nova estrutura societária em andamento e expansão da consultoria pessoal em TI e gestão.',
    current: true,
    highlights: [
      'Graduação em Ciência da Computação (jul/2026)',
      'GITER RT em produção com PostgreSQL 18 + pgvector',
      'Nova estrutura societária em andamento',
    ],
  },
  {
    period: '2023',
    title: 'Desenvolvedor Full Stack',
    organization: 'Seti Segurança da Informação',
    description:
      'Desenvolvimento de sistemas web em contexto de segurança da informação, reforçando disciplina em qualidade de código, proteção de dados e confiabilidade operacional.',
  },
  {
    period: '2021 — 2023',
    title: 'Engenheiro DevOps',
    organization: 'SCI Sistemas Contábeis & Questor Sistemas',
    description:
      'Sustentação de infraestrutura, automação de pipelines e confiabilidade para sistemas contábeis e corporativos de missão crítica — base direta para a cultura atual de Linux, CI/CD e zero-downtime.',
  },
  {
    period: '2018 — 2019',
    title: 'Análise e Desenvolvimento de Sistemas',
    organization: 'IXCsoft',
    description:
      'Atuação em análise e desenvolvimento de software de gestão corporativa (ERP/ISP), construindo repertório prático em regras de negócio complexas e operações de alta demanda.',
  },
]

export const contactChannels: ContactChannel[] = [
  {
    id: 'consultoria',
    eyebrow: 'Escopo Pessoal',
    title: 'Consultoria em TI & Gestão',
    description:
      'Para empresas que precisam organizar processos, estruturar arquitetura de software, padronizar canais de suporte ou alinhar tecnologia à operação.',
    actions: [
      {
        label: 'E-mail',
        href: `mailto:${siteConfig.links.email}?subject=Consultoria%20em%20TI%20%26%20Gest%C3%A3o`,
        primary: true,
      },
      {
        label: 'WhatsApp',
        href: siteConfig.links.whatsapp,
        external: true,
      },
    ],
  },
  {
    id: 'giter',
    eyebrow: 'Produto SaaS',
    title: 'GITER RT',
    description:
      'Para instituições de acolhimento e residenciais terapêuticos interessados em conhecer a plataforma, recursos operacionais e implantação.',
    actions: [
      {
        label: 'Acessar giter.info',
        href: siteConfig.links.giter,
        external: true,
        primary: true,
      },
    ],
  },
  {
    id: 'networking',
    eyebrow: 'Conexão Técnica',
    title: 'Networking & Parcerias Técnicas',
    description:
      'Troca direta sobre arquitetura SaaS, ecossistema Laravel/Filament, migrações PostgreSQL, infraestrutura Linux e engenharia assistida por IA.',
    actions: [
      {
        label: 'LinkedIn',
        href: siteConfig.links.linkedin,
        external: true,
        primary: true,
      },
      {
        label: 'GitHub',
        href: siteConfig.links.github,
        external: true,
      },
    ],
  },
]

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  alternateName: siteConfig.handle,
  url: siteConfig.url,
  email: `mailto:${siteConfig.links.email}`,
  jobTitle: 'Cientista da Computação, Fundador do GITER RT e Consultor de TI & Gestão',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Joinville',
    addressRegion: 'SC',
    addressCountry: 'BR',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Faculdade Anhanguera',
  },
  knowsAbout: [
    'Arquitetura SaaS',
    'PHP',
    'Laravel',
    'Filament',
    'PostgreSQL',
    'pgvector',
    'Linux',
    'CI/CD',
    'Inteligência Artificial Aplicada',
    'Consultoria de TI e Gestão',
  ],
  sameAs: [
    siteConfig.links.github,
    siteConfig.links.linkedin,
    siteConfig.links.giter,
  ],
}
