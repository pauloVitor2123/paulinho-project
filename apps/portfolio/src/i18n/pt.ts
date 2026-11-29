import type { Translations } from "./en";

export const pt: Translations = {
  nav: {
    work: "Projetos",
    lab: "Lab",
    experience: "Experiência",
    stack: "Stack",
    contact: "Contato",
  },
  bento: {
    status: "Aberto a oportunidades",
    location: "Rio de Janeiro · Remoto",
    name: "Paulo Vitor de Souza",
    title: "Tech Lead & Desenvolvedor Focado em Negócios",
    pitch: "Pego a feature ambígua, negocio escopo com os stakeholders e entrego no prazo.",
    education: "Sistemas de Informação · Pós em Gestão de Projetos",
    ctaContact: "Falar comigo",
    ctaResume: "Currículo",
    unlocked: "Desbloqueado",
    kpis: {
      scale: {
        badge: "Escala",
        value: "100K+",
        label: "alunos",
        desc: "no app educacional que construí do zero, em Android, iOS e Web",
      },
      years: { badge: "Veterano", value: "7+", label: "anos em produção", desc: "2+ como Tech Lead" },
      quality: {
        badge: "Qualidade",
        value: "83→95%",
        label: "health score da plataforma",
        desc: "em 8 meses como Tech Lead",
      },
      team: { badge: "Time", value: "10+", label: "devs liderados", desc: "hoje 4 devs + 1 QA" },
      ownership: {
        badge: "Ownership",
        value: "~80%",
        label: "da plataforma Exploradores",
        desc: "projetada e escrita por mim",
      },
    },
    ai: {
      label: "IA no dia a dia",
      command: "cat CLAUDE.md",
      quote: "3 opções + 1 recomendação antes de qualquer tecnologia nova",
      tools: "Claude · Codex · Cursor",
      prod: "LLMs via OpenAI e OpenRouter em funcionalidades",
      cta: "Ler o contrato",
    },
    lab: {
      label: "Lab · no ar",
      name: "Gaston",
      desc: "O caixa do motorista de aplicativo, num chat do Telegram com LLM.",
      alt: "Gaston no Telegram: registrando GNV, almoço e receita da 99, uma jornada e depois o resumo semanal do /status",
      cta: "Abrir Lab",
      code: "Código",
    },
  },
  pillars: {
    title: "O que eu trago",
    items: [
      {
        title: "Ownership Total",
        desc: "Do código ao deploy, do monitoramento ao resultado. Não terceirizo responsabilidade — acompanho até o final.",
      },
      {
        title: "Bridge Técnico-Produto",
        desc: "Entendo o porquê de cada feature. Isso me torna um engenheiro mais afiado e um parceiro melhor para times de produto e negócio.",
      },
      {
        title: "AI-Native",
        desc: "Uso IA como force multiplier — com evals, revisão rigorosa e zero confiança cega. Construí sistemas para validar código gerado por IA antes do merge.",
      },
      {
        title: "Construtor de Verdade",
        desc: "Tickets não me motivam. Usuários reais sim. Me importo profundamente com quem usa o que entrego, e isso muda como eu codifico.",
      },
    ],
  },
  projects: {
    title: "Projetos em destaque",
    status: { live: "No ar", wip: "Em dev", personal: "Uso diário" },
    links: { code: "Código", contract: "Contrato de IA", demo: "Ver demo" },
    items: [
      {
        name: "Exploradores",
        company: "EdTech · Full Ownership",
        type: "Edtech · Cross-platform",
        description:
          "Projetei e construí ~80% de uma plataforma de aprendizagem gamificada do zero — Android, iOS e Web. Motor de progressão em grafo, cinco tipos distintos de quiz, sistema de gamificação completo.",
        impact:
          "100K+ alunos ativos · Aprovado pelo MEC · Usado em redes públicas e privadas do Brasil",
        tags: ["Flutter", "Dart", "Vue.js", "Node.js", "GraphQL", "Neo4j", "PostgreSQL"],
        status: "live",
        links: [],
      },
    ],
  },
  lab: {
    title: "Lab: o que construo fora do trabalho",
    sub: "Projetos pessoais onde testo tecnologias, arquiteturas e jeitos novos de trabalhar com IA.",
    items: [
      {
        name: "paulinho-project",
        type: "Monorepo · Feito com IA",
        description:
          "Um experimento: construir produtos de produção sem digitar código. A IA escreve; eu defino arquitetura, reviso cada mudança e mantenho um contrato de trabalho com regras como TDD obrigatório e \"toda tecnologia nova exige 3 opções e uma recomendação\".",
        impact: "3 apps · ~110 testes automatizados · 0 linhas digitadas à mão",
        tags: ["pnpm workspaces", "TypeScript strict", "Claude Code", "Vitest", "Drizzle"],
        status: "wip",
        links: [
          { kind: "code", href: "https://github.com/pauloVitor2123/paulinho-project" },
          { kind: "contract", href: "https://github.com/pauloVitor2123/paulinho-project/blob/main/CLAUDE.md" },
        ],
      },
      {
        name: "Gaston",
        type: "Bot no Telegram · Caixa do motorista com IA",
        description:
          "O caixa do motorista de aplicativo num chat do Telegram. Você escreve \"gastei 90 de gnv\" ou \"recebi 300 da 99\" e um LLM transforma isso em receitas, gastos e jornadas categorizados. O /status mostra lucro da semana, R$/hora e R$/km.",
        impact: "Público no Telegram · Open source · 45 arquivos de teste · LLM multi-provider",
        tags: ["TypeScript", "Cloudflare Workers", "D1", "grammY", "Drizzle", "Zod", "Anthropic / OpenAI / OpenRouter"],
        status: "live",
        links: [{ kind: "code", href: "https://github.com/pauloVitor2123/gaston" }],
      },
      {
        name: "Blog do PV",
        type: "Blog · Plataforma de publicação",
        description:
          "Meu blog sobre tecnologia, liderança e negócios, construído como produto de verdade: autenticação, painel de publicação, arquitetura em camadas e TDD desde o primeiro commit.",
        impact: "Server Components por padrão · TDD · Em construção",
        tags: ["Next.js 16", "React 19", "BetterAuth", "PostgreSQL", "Drizzle", "Supabase"],
        status: "wip",
        links: [{ kind: "code", href: "https://github.com/pauloVitor2123/paulinho-project/tree/main/apps/blog-do-pv" }],
      },
    ],
  },
  experience: {
    title: "Experiência",
    downloadResume: "Baixar currículo",
    items: [
      {
        role: "Tech Lead → Desenvolvedor Full-Stack",
        company: "Jovens Gênios",
        period: "Nov 2022 – Atual",
        bullets: [
          "Promovido a Tech Lead (Nov 2024): decisões de arquitetura, padrões de código, code reviews estruturados",
          "Ponto de contato entre negócio e engenharia — briefings, definição de escopo, gestão de backlog",
          "Aumentei o health score da plataforma de 83% para 95% em 8 meses",
          "Gestão de time: 1:1s, feedback estruturado, mentoria técnica",
          "Construí ~80% da plataforma — app Flutter multiplataforma com 100K+ usuários ativos",
          "Arquitetei o sistema de gamificação: missões, planetas, XP, recompensas e progressão adaptativa em grafo Neo4j",
          "Construí e mantive APIs GraphQL (Node.js) servindo mobile, web e painel admin",
          "Estabeleci Spec-Driven Development + TDD como padrão de engenharia do time",
        ],
      },
      {
        role: "Desenvolvedor Frontend",
        company: "TDSA Sistemas",
        period: "Abr 2021 – Dez 2022",
        bullets: [
          "Construí componentes reutilizáveis em React.js + TypeScript seguindo design system",
          "Escrevi testes unitários e de integração com Jest e Playwright, aumentando cobertura e reduzindo regressões",
          "Participei de decisões sobre contratos de API e modelagem de dados com backend .NET",
        ],
      },
      {
        role: "Desenvolvedor Full-Stack",
        company: "Signo Web",
        period: "Ago 2020 – Fev 2021",
        bullets: [
          "Desenvolvi aplicações web e mobile para clientes nos segmentos de varejo, serviços e logística.",
        ],
      },
      {
        role: "Desenvolvedor Web (Estágio)",
        company: "FSB Comunicação",
        period: "Set 2019 – Jun 2020",
        bullets: [
          "Desenvolvimento e manutenção de ferramentas internas para uma das maiores agências de comunicação do Brasil.",
        ],
      },
      {
        role: "Programador (Estágio)",
        company: "Banco do Brasil",
        period: "Jun 2018 – Ago 2019",
        bullets: [
          "Automatizei fluxos operacionais internos com VBA e Selenium em estágio no maior banco público do Brasil.",
        ],
      },
    ],
  },
  stack: {
    title: "Stack técnica",
    categories: [
      { label: "Mobile", items: ["Flutter", "Dart", "React Native"] },
      { label: "Frontend", items: ["React.js", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS"] },
      { label: "Backend", items: ["Node.js", "GraphQL", "Laravel", "PHP", ".NET"] },
      { label: "Bancos de Dados", items: ["PostgreSQL", "Neo4j", "MongoDB", "SQL Server"] },
      { label: "Testes", items: ["Jest", "Playwright", "Vitest", "TDD", "Spec-Driven"] },
      { label: "DevOps", items: ["Docker", "GitHub Actions", "CI/CD", "AWS", "GCP"] },
      { label: "IA & Agentes", items: ["Claude Code", "OpenAI API", "Anthropic API", "RAG", "Prompt Eng."] },
    ],
  },
  ai: {
    title: "Como uso IA no meu trabalho",
    sub: "A maioria dos devs usa IA. Eu construí workflows estruturados ao redor dela.",
    items: [
      {
        phase: "Antes de codar",
        title: "Eu stresso meus specs",
        desc: "Descrevo os requisitos e deixo a IA desafiar minhas suposições, expor edge cases e sugerir alternativas arquiteturais. Isso previne retrabalho downstream — o mais caro de todos.",
      },
      {
        phase: "Durante o desenvolvimento",
        title: "Entrega acelerada",
        desc: "Boilerplate, testes, code reviews — tudo acelerado. Também construí features usando agentes de IA (Claude Code, Cursor) com prompts que encodam as convenções e padrões de qualidade do projeto.",
      },
      {
        phase: "Nível arquitetural",
        title: "Evals antes do merge",
        desc: "Construí pipelines de avaliação para validar código gerado por IA antes do merge. O agente acelera; eu garanto a qualidade. Também integrei OpenAI e Anthropic Claude diretamente em features de produto.",
      },
    ],
    proof: {
      title: "Não é discurso. Este é o contrato que meus agentes seguem:",
      snippet:
        "Toda decisão de linguagem, biblioteca, pacote ou tecnologia deve ser consultada com o dono do projeto — apresente pelo menos 3 opções e recomende 1 com justificativa.",
      source: "CLAUDE.md · paulinho-project",
      href: "https://github.com/pauloVitor2123/paulinho-project/blob/main/CLAUDE.md",
      cta: "Ler o contrato completo",
    },
  },
  contact: {
    title: "Pronto para entregar algo real.",
    sub: "Tenho ownership total — da definição do problema às métricas em produção. Se é isso que seu time precisa, vamos conversar.",
    email: "paulovitor2123@gmail.com",
    linkedInLabel: "LinkedIn",
    githubLabel: "GitHub",
    cta: "Me manda um email",
  },
  footer: {
    built: "Feito por Paulo Vitor",
    source: "Código aberto no GitHub",
    href: "https://github.com/pauloVitor2123/paulinho-project",
  },
};
