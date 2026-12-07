import type { Translations } from "./en";

export const pt: Translations = {
  nav: {
    work: "Projetos",
    lab: "Lab",
    experience: "Experiência",
    education: "Formação",
    stack: "Stack",
    contact: "Contato",
  },
  dock: {
    label: "Dock: abrir uma seção numa janela",
    close: "Fechar janela",
    items: {
      work: { label: "Projetos em destaque", path: "~/projetos" },
      lab: { label: "Lab", path: "~/lab" },
      experience: { label: "Experiência", path: "~/experiencia" },
      people: { label: "Como trabalho com pessoas", path: "~/pessoas" },
      education: { label: "Formação", path: "~/formacao" },
      stack: { label: "Stack técnica", path: "~/stack" },
      ai: { label: "Como uso IA", path: "~/ia" },
      contact: { label: "Contato", path: "~/contato" },
    },
  },
  bento: {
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
        desc: "no Exploradores, app de aprendizagem gamificada e adaptativa em Android, iOS e Web",
      },
      years: { badge: "Veterano", value: "7+", label: "anos em produção", desc: "2+ como Tech Lead" },
      quality: {
        badge: "Qualidade",
        value: "83→95%",
        label: "health score da plataforma",
        desc: "em 8 meses como Tech Lead",
      },
      team: { badge: "Time", value: "10+", label: "devs liderados", desc: "hoje 4 devs + 1 QA" },
      tutor: {
        badge: "IA em produção",
        value: "400K+",
        label: "conversas com o Edu, tutor de IA do Exploradores",
        desc: "174 mil usuários e 89,5% de avaliações positivas; liderei da PoC à escala",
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
      cta: "Ver projeto",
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
        title: "IA com processo",
        desc: "IA sem processo não entrega. Uso grilling antes de codar, agentes com skills e code review por severidade, e coloquei um tutor de IA em produção para 174 mil usuários.",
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
        company: "Jovens Gênios · Tech Lead",
        type: "Edtech · Android, iOS e Web · com tutor de IA",
        description:
          "Cada aluno aprende num ritmo diferente, e numa sala cheia o professor não consegue dar apoio individual a todos. O Exploradores transforma o estudo em jogo e adapta a trilha ao desempenho de cada aluno. Dentro dele, o Edu, tutor de IA generativa, tira dúvidas sobre o conteúdo e os exercícios na hora: um apoio individual que antes só existia no reforço pago.",
        impact: "100K+ alunos · 400K+ conversas com o Edu em 12 meses · 174 mil usuários do tutor · 89,5% de avaliações positivas",
        tags: ["Next.js", "Neon (PostgreSQL)", "Rive", "LLM", "Helicone", "AWS", "GCP"],
        status: "live",
        links: [],
      },
      {
        name: "Gaston",
        type: "Bot no Telegram · Caixa do motorista com IA",
        description:
          "Motorista de aplicativo raramente sabe quanto lucra por hora depois de pagar combustível e comida. O caixa do motorista de aplicativo num chat do Telegram. Você escreve \"gastei 90 de gnv\" ou \"recebi 300 da 99\" e um LLM transforma isso em receitas, gastos e jornadas categorizados. O /status mostra lucro da semana, R$/hora e R$/km.",
        impact: "Público no Telegram · Open source · 45 arquivos de teste · LLM multi-provider",
        tags: ["TypeScript", "Cloudflare Workers", "D1", "grammY", "Drizzle", "Zod", "Anthropic / OpenAI / OpenRouter"],
        status: "live",
        media: { src: "/gaston-telegram.gif", alt: "Gaston no Telegram: registrando GNV, almoço e receita da 99, uma jornada e depois o resumo semanal do /status", cover: true },
        links: [{ kind: "code", href: "https://github.com/pauloVitor2123/gaston" }],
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
        media: { src: "/gifs/paulinho-project.gif", alt: "Sessão simulada de agente no monorepo: perguntas do grilling, teste vermelho e depois verde e review classificado por severidade" },
        links: [
          { kind: "code", href: "https://github.com/pauloVitor2123/paulinho-project" },
          { kind: "contract", href: "https://github.com/pauloVitor2123/paulinho-project/blob/main/CLAUDE.md" },
        ],
      },
      {
        name: "IndicAi",
        type: "Receitas por voz · IA",
        description:
          "Você fala os ingredientes que tem em casa e recebe receitas possíveis em poucos cliques. O áudio é transcrito com Whisper e um LLM via OpenRouter sugere as receitas.",
        impact: "No ar · Da voz à receita em poucos cliques · Testes com Vitest",
        tags: ["Next.js 16", "React 19", "OpenAI Whisper", "OpenRouter", "Zod", "Vitest"],
        status: "live",
        links: [
          { kind: "demo", href: "https://indicaai-pi.vercel.app" },
          { kind: "code", href: "https://github.com/pauloVitor2123/indicaai" },
        ],
      },
      {
        name: "Partyu",
        type: "Eventos em grupo · Recomendação",
        description:
          "Nasceu no meu TCC (2023) como app que recomenda eventos pelo perfil do usuário, com embeddings e similaridade de cosseno. Em 2026 virou produto social: achar programas em comum para grupos de amigos e juntar desconhecidos compatíveis em torno de um evento.",
        impact: "Pesquisa com 163 pessoas: 72,1% têm dificuldade de achar eventos · PRD e 14 specs prontas para agentes",
        tags: ["React Native", "Supabase", "Python", "Embeddings", "PRD"],
        status: "wip",
        media: { src: "/gifs/partyu.gif", alt: "Telas conceito do Partyu: um grupo escolhe interesses em comum e recebe eventos que combinam com todos" },
        links: [{ kind: "code", href: "https://github.com/pauloVitor2123/partyu" }],
      },
      {
        name: "Blog do PV",
        type: "Blog · Plataforma de publicação",
        description:
          "Meu blog sobre tecnologia, liderança e negócios, construído como produto de verdade: autenticação, painel de publicação, arquitetura em camadas e TDD desde o primeiro commit.",
        impact: "Server Components por padrão · TDD · Em construção",
        tags: ["Next.js 16", "React 19", "BetterAuth", "PostgreSQL", "Drizzle", "Supabase"],
        status: "wip",
        media: { src: "/gifs/blog-do-pv.gif", alt: "Blog do PV: lista de posts, página de um post e o painel de publicação" },
        links: [{ kind: "code", href: "https://github.com/pauloVitor2123/paulinho-project/tree/main/apps/blog-do-pv" }],
      },
    ],
  },
  experience: {
    title: "Experiência",
    downloadResume: "Baixar currículo",
    items: [
      {
        role: "Tech Lead · antes Desenvolvedor Full-Stack Sênior",
        company: "Jovens Gênios · edtech com +5 mil instituições e +2 mi usuários",
        period: "Nov 2022 – Atual",
        bullets: [
          "Tech Lead dos produtos Squad (3º ao 9º ano), Alfa (alfabetização, 1º e 2º ano) e Arena (olimpíadas e competições entre escolas), além do app Famílias e do Admin interno",
          "Liderei o Edu, tutor de IA generativa do Exploradores, da PoC ao MVP: 400 mil+ conversas e 174 mil+ usuários em 12 meses, com 89,5% de avaliações positivas",
          "Conduzo cada feature como um projeto: negocio escopo e prazo com os stakeholders e crio ritos de alinhamento contra falsas expectativas, sem PM dedicado",
          "Aumentei o health score da plataforma de 83% para 95% em 8 meses",
          "Construí do zero a maior parte do Exploradores, app de aprendizagem gamificada e adaptativa com 100K+ alunos em Android, iOS e Web",
          "Lidero 4 devs e 1 QA (10+ devs ao longo da carreira); estabeleci Spec-Driven Development + TDD como padrão do time",
          "Stack atual: Next.js, Neon (PostgreSQL), monorepo, Rive, AWS e GCP",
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
  softSkills: {
    title: "Como trabalho com pessoas",
    sub: "Entregar software é, antes de tudo, trabalho com gente. É nisso que meus times e stakeholders confiam.",
    items: [
      { title: "Liderança", desc: "Lidero 4 devs e 1 QA hoje, e mais de 10 devs ao longo da carreira. 1:1s, feedback franco e plano de desenvolvimento para cada pessoa." },
      { title: "Gestão de projetos", desc: "Cada feature vira um projeto: escopo, prazo, riscos e ritos de alinhamento, sem PM dedicado." },
      { title: "Comunicação", desc: "Traduzo o técnico para o negócio e o negócio para o time. Stakeholders sabem o que vai sair, quando e por quê." },
      { title: "Resolução de conflitos", desc: "Quando prioridades ou opiniões batem de frente, levo a conversa para os dados e o objetivo do produto, não para quem tem razão." },
      { title: "Proatividade", desc: "Antecipo problemas antes que virem incêndio: risco de prazo, dívida técnica e custo de IA aparecem cedo na mesa." },
      { title: "Visão de negócio", desc: "Começo pelo problema e pela métrica de negócio, depois escolho a solução mais simples que move essa métrica." },
    ],
  },
  stack: {
    title: "Stack técnica",
    categories: [
      { label: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Rive", "Vue.js"] },
      { label: "Mobile", items: ["Flutter", "React Native"] },
      { label: "Backend", items: ["Node.js", "GraphQL", "Python", "PHP", "Laravel", "Java", ".NET"] },
      { label: "Bancos de Dados", items: ["PostgreSQL", "Neon", "Supabase", "Neo4j", "SQLite / D1"] },
      { label: "Cloud & DevOps", items: ["AWS", "GCP", "Vercel", "Cloudflare Workers", "Monorepo", "GitHub Actions"] },
      { label: "Testes", items: ["Vitest", "Jest", "Playwright", "TDD", "Spec-Driven"] },
      { label: "IA & Agentes", items: ["Claude Code", "Codex", "Cursor", "OpenAI API", "OpenRouter", "Helicone"] },
    ],
  },
  ai: {
    title: "Como uso IA no meu trabalho",
    sub: "Mesmo com IA, tudo precisa de processo. Sem ele, nenhum projeto ou funcionalidade sai do lugar. Sigo a metodologia de Matt Pocock em três etapas.",
    items: [
      {
        phase: "1 · Antes de codar",
        title: "Grilling e PRD",
        desc: "A IA me entrevista uma pergunta por vez até não sobrar ambiguidade: regras de negócio, casos de borda e decisões em aberto. Daí saem a linguagem ubíqua do domínio, um PRD e issues em fatias verticais (tracer bullets), cada uma entregável sozinha.",
      },
      {
        phase: "2 · Implementação",
        title: "Agentes, skills e TDD",
        desc: "Agentes (Claude Code, Codex, Cursor) recebem contexto por skills e por um contrato de regras (CLAUDE.md). Trabalham em ciclos curtos de red-green-refactor: testes e TypeScript strict são o feedback loop que impede o agente de se enganar.",
      },
      {
        phase: "3 · Revisão",
        title: "Code review com a skill goal",
        desc: "A skill lê a mudança, compara com a spec e com os padrões do repositório, classifica cada problema por severidade e corrige. Eu reviso o que sobra e decido o que entra.",
      },
    ],
    production: {
      title: "E quando a IA vai para produção",
      items: [
        "Um componente único concentra as chamadas ao LLM: instrução de sistema com a identidade do tutor e o contexto do aluno inserido na hora.",
        "Uma cadeia condicional de dois modelos segura o custo: o econômico responde primeiro e o mais robusto só entra em caso de falha.",
        "Custo e latência monitorados no Helicone, e as avaliações dos usuários como sinal de qualidade (89,5% positivas).",
        "Governança faz parte do escopo: guardrails, mediação do professor e LGPD, como documentei no meu artigo da UFRJ.",
      ],
    },
    proof: {
      title: "Não é discurso. Este é o contrato que meus agentes seguem:",
      snippet:
        "Toda decisão de linguagem, biblioteca, pacote ou tecnologia deve ser consultada com o dono do projeto — apresente pelo menos 3 opções e recomende 1 com justificativa.",
      source: "CLAUDE.md · paulinho-project",
      href: "https://github.com/pauloVitor2123/paulinho-project/blob/main/CLAUDE.md",
      cta: "Ler o contrato completo",
    },
  },
  education: {
    title: "Formação",
    sub: "Gestão de projetos e IA aplicada, com pesquisa feita sobre produtos reais.",
    items: [
      {
        degree: "Pós-graduação em Gestão de Projetos",
        school: "UFRJ",
        period: "2025 – 2026",
        work: "Artigo: Gestão de projetos para a implantação de um tutor virtual utilizando IA generativa em uma plataforma EdTech",
        detail: "Estudo de caso do Edu, o tutor de IA que liderei: ciclo de vida em 5 etapas, custo, design pedagógico e governança de dados (LGPD) à luz do PMBOK 8.",
      },
      {
        degree: "Bacharelado em Sistemas de Informação",
        school: "Faculdade Cesgranrio",
        period: "2020 – 2023",
        work: "TCC: Aplicativo que conecta pessoas a eventos: avaliando o perfil do usuário (com Samira Habib da Silva)",
        detail: "App em React Native e Supabase com recomendação por perfil e pesquisa com 163 pessoas. Foi a origem do Partyu.",
      },
      {
        degree: "Técnico em Informática",
        school: "Colégio Santo Inácio",
        period: "2018 – 2019",
        work: "",
        detail: "",
      },
      {
        degree: "Técnico em Administração",
        school: "Senac",
        period: "2016 – 2017",
        work: "",
        detail: "",
      },
    ],
    extrasTitle: "Certificações e idiomas",
    extras: [
      "Especialização em React · Rocketseat",
      "Fundamentos em React Native · Rocketseat",
      "Neo4j Fundamentals · Neo4j Graph Academy",
      "Inglês B2 em curso · Cultura Inglesa",
    ],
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
