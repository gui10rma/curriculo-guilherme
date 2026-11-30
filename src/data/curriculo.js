export const perfil = {
  nome: 'Guilherme',
  sobrenome: 'Rodrigues Matos',
  cargo: 'Desenvolvedor de Software',
  email: 'guilhermerodriguesmatos@hotmail.com',
  telefone: '(11) 94930-4691',
  telefoneLink: '5511949304691',
  github: 'https://github.com/gui10rma',
  linkedin: 'https://www.linkedin.com/in/guilherme-rodrigues-19b857165/',
  cv: `${import.meta.env.BASE_URL}Guilherme_Rodrigues_Matos_Curriculo.pdf`,
}

export const sobre = {
  pitch:
    'Desenvolvedor de Software e Engenheiro de Dados com atuação ponta a ponta — do levantamento de requisitos, arquitetura e engenharia de software ao QA, implantação, treinamento e evolução de sistemas em produção. Transformo regras de negócio complexas em aplicações web e backend, plataformas de gestão, integrações e análises de dados com Python, SQL e Power BI, priorizando estabilidade, performance e decisões baseadas em dados.',
  diferenciais: [
    {
      titulo: 'Engenharia de Software e Sistemas Complexos',
      texto:
        'Soluções sob medida e sistemas de gestão para imóveis, escolas e segurança, com atenção a arquitetura, manutenção e escala.',
    },
    {
      titulo: 'Backend, Web e Integrações',
      texto:
        'Aplicações, APIs, landing pages e integrações entre sistemas, com foco em performance, confiabilidade e operação contínua.',
    },
    {
      titulo: 'Dados, BI e Automação',
      texto:
        'Coleta, tratamento, modelagem, dashboards e automações com Python, SQL e Power BI para decisões operacionais e estratégicas.',
    },
    {
      titulo: 'Ciclo Completo, QA e Treinamento',
      texto:
        'Levantamento de requisitos, testes e QA, entrega em produção, documentação e capacitação de usuários e equipes.',
    },
  ],
}

export const experiencias = [
  {
    cargo: 'Desenvolvedor de Software & Engenheiro de Dados',
    empresa: 'Ezig Solutions',
    periodo: '11/2024 — Atual',
    impactos: [
      {
        titulo: 'Engenharia ponta a ponta',
        texto:
          'Levantamento de requisitos, arquitetura, desenvolvimento web/backend e evolução de sistemas complexos nos setores imobiliário, educacional e de segurança.',
      },
      {
        titulo: 'Integrações, APIs e Dados/BI',
        texto:
          'Landing pages e pipelines com Python, SQL e Power BI, com foco em performance, estabilidade e suporte à decisão.',
      },
      {
        titulo: 'QA, implantação e treinamento',
        texto:
          'Testes funcionais, entrega em produção, documentação técnica e capacitação de equipes e usuários.',
      },
    ],
    tags: [
      'Engenharia de Software',
      'Backend & Web',
      'Dados & BI',
      'QA',
      'Integrações',
      'Treinamento',
    ],
  },
  {
    cargo: 'Operações, Atendimento e Controle de Dados',
    empresa: 'Equipe Cine',
    periodo: '01/2023 — 02/2024',
    impactos: [
      {
        titulo: 'Controle e indicadores',
        texto:
          'Estruturação de planilhas e indicadores operacionais, com integridade de dados e apoio à decisão administrativa.',
      },
      {
        titulo: 'Fluxos e processos',
        texto:
          'Organização de rotinas diárias e padronização dos processos de atendimento ao público.',
      },
      {
        titulo: 'Levantamento de demandas',
        texto:
          'Tradução das necessidades dos clientes na ponta em soluções ágeis e organizadas.',
      },
    ],
    tags: [
      'Análise de Dados',
      'Planilhas & Controle',
      'Processos Operacionais',
      'Levantamento de Demandas',
    ],
  },
  {
    cargo: 'Análise de Risco, Suporte e Resolução de Problemas',
    empresa: 'Teleperformance',
    periodo: '08/2021 — 07/2022',
    impactos: [
      {
        titulo: 'Análise e validação',
        texto:
          'Avaliação de dados cadastrais, histórico financeiro e regras de negócio para desbloqueio seguro de contas e cartões.',
      },
      {
        titulo: 'Diagnóstico e causa raiz',
        texto:
          'Investigação de inconsistências em faturas e fluxos logísticos, com resolução definitiva dos problemas.',
      },
      {
        titulo: 'Comunicação técnica',
        texto:
          'Tradução de regras de sistema e políticas financeiras de forma clara para o usuário final.',
      },
    ],
    tags: [
      'Análise de Regras de Negócio',
      'Diagnóstico & Troubleshooting',
      'Análise de Risco',
      'Comunicação Técnica',
    ],
  },
]

export const habilidades = [
  {
    titulo: 'Desenvolvimento Web & Mobile',
    itens: [
      'PHP',
      'Laravel',
      'Python',
      'JavaScript',
      'Java',
      'Kotlin',
      'Git',
      'GitHub',
    ],
  },
  {
    titulo: 'Dados, BI & Bancos',
    itens: [
      'SQL',
      'MySQL',
      'SQLite',
      'Pandas',
      'NumPy',
      'Power BI',
      'Excel',
    ],
  },
  {
    titulo: 'Infra, Cloud & Ferramentas',
    itens: [
      'AWS Foundations',
      'Google Cloud',
      'Matplotlib',
      'Seaborn',
      'Scikit-learn',
      'Jupyter',
    ],
  },
  {
    titulo: 'Engenharia, QA & Negócio',
    itens: [
      'Garantia de Qualidade (QA) e Testes Funcionais',
      'Engenharia de Requisitos e Arquitetura de Sistemas',
      'Desenvolvimento de Sistemas Complexos (Imóveis, Escolas e Segurança)',
      'Integrações e APIs',
      'Limpeza e tratamento de dados',
      'Visualização e insights',
      'Treinamento e capacitação de equipes/usuários',
      'Suporte e melhoria contínua',
      'Documentação e organização',
    ],
  },
]

export const portfolio = [
  {
    nome: 'AçoFácil — E-commerce de Parafusos e Fixadores',
    tipo: 'E-commerce B2B/B2C',
    url: 'https://guilherme.fwh.is/index.php',
    resumo:
      'Loja virtual completa para comercialização de parafusos, porcas, arruelas e barras roscadas com padrão industrial (DIN/ISO). Desenvolvida ponta a ponta para atender obra e oficina, com catálogo técnico, regras de preço e experiência de compra para atacado e varejo.',
    destaques: [
      {
        titulo: 'Catálogo técnico industrial',
        texto:
          'Linhas de parafusos (sextavado, Allen, francês, autobrocante), porcas, arruelas e barras roscadas métricas/polegadas, com SKUs técnicos e normas DIN/ISO.',
      },
      {
        titulo: 'Jornada de compra e conversão',
        texto:
          'Home com destaques, benefícios claros (5% no Pix, atacado/varejo, frete grátis acima de R$ 199,90) e navegação por tipo de fixação até o catálogo.',
      },
      {
        titulo: 'Operação comercial',
        texto:
          'Estrutura voltada a venda por pacotes e caixas, com foco em bitola correta, materiais (inox, zincado, temperado) e atendimento comercial.',
      },
      {
        titulo: 'Entrega web em PHP',
        texto:
          'Aplicação web publicada em produção, com vitrine, páginas de produto e fluxo de contato/venda para clientes finais e empresas.',
      },
    ],
    tags: [
      'PHP',
      'E-commerce',
      'Catálogo técnico',
      'DIN/ISO',
      'Atacado & Varejo',
      'UX de conversão',
    ],
  },
]

export const formacao = {
  academica: [
    {
      curso: 'Tecnólogo em Desenvolvimento de Software Multiplataforma',
      instituicao: 'FATEC',
      ano: 'Ago/2022 — Ago/2026',
    },
    {
      curso: 'Bacharelado em Engenharia de Produção',
      instituicao: 'UNIP (Universidade Paulista)',
      ano: 'Jan/2015 — Dez/2019',
    },
    {
      curso: 'Técnico em Mecânica Industrial',
      instituicao: 'SENAI',
      ano: 'Jan/2010 — Dez/2012',
    },
  ],
  certificacoes: [
    'Data Science: explorando e analisando dados — Alura',
    'Python para Data Science — Alura',
    'Digital Transformation with Google Cloud — Google',
    'Scaling with Google Cloud Operations — Google',
    'AWS Academy Cloud Foundations — Amazon',
  ],
  idiomas: [
    { idioma: 'Português', nivel: 'Nativo' },
    { idioma: 'Inglês', nivel: 'Leitura técnica e documentação' },
  ],
}
