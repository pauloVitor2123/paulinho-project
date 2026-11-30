export type ProjectStatus = "live" | "wip" | "personal";
export type ProjectLinkKind = "code" | "contract" | "demo";

export interface Project {
  name: string;
  company?: string;
  type: string;
  description: string;
  impact: string;
  tags: string[];
  status: ProjectStatus;
  links: { kind: ProjectLinkKind; href: string }[];
}

export const en = {
  nav: {
    work: "Work",
    lab: "Lab",
    experience: "Experience",
    education: "Education",
    stack: "Stack",
    contact: "Contact",
  },
  bento: {
    status: "Open to opportunities",
    location: "Rio de Janeiro · Remote",
    name: "Paulo Vitor de Souza",
    title: "Tech Lead & Business-Focused Developer",
    pitch: "I take the ambiguous feature, negotiate scope with stakeholders and ship it on time.",
    education: "B.Sc. Information Systems · Postgrad in Project Management",
    ctaContact: "Talk to me",
    ctaResume: "Résumé",
    unlocked: "Unlocked",
    kpis: {
      scale: {
        badge: "Scale",
        value: "100K+",
        label: "students",
        desc: "on the education app I built from scratch, across Android, iOS and Web",
      },
      years: { badge: "Veteran", value: "7+", label: "years in production", desc: "2+ as Tech Lead" },
      quality: {
        badge: "Quality",
        value: "83→95%",
        label: "platform health score",
        desc: "in 8 months as Tech Lead",
      },
      team: { badge: "Team", value: "10+", label: "devs led", desc: "today 4 devs + 1 QA" },
      tutor: {
        badge: "AI in production",
        value: "400K+",
        label: "conversations with Edu, an AI tutor",
        desc: "174K users and 89.5% positive ratings; I led it from PoC to scale",
      },
    },
    ai: {
      label: "AI in daily work",
      command: "cat CLAUDE.md",
      quote: "3 options + 1 recommendation before any new technology",
      tools: "Claude · Codex · Cursor",
      prod: "LLMs via OpenAI and OpenRouter in product features",
      cta: "Read the contract",
    },
    lab: {
      label: "Lab · live",
      name: "Gaston",
      desc: "A ride-hailing driver's cash register, run from a Telegram chat with an LLM.",
      alt: "Gaston on Telegram: logging fuel, lunch and income from the 99 app, a work shift, then the weekly /status summary",
      cta: "Open Lab",
      code: "Code",
    },
  },
  pillars: {
    title: "What I bring",
    items: [
      {
        title: "Full Ownership",
        desc: "From code to deploy, from monitoring to results. I don't hand off responsibility — I see things through.",
      },
      {
        title: "Tech-Product Bridge",
        desc: "I understand the WHY behind every feature. That makes me a sharper engineer and a better partner for product and business teams.",
      },
      {
        title: "AI with process",
        desc: "AI without process doesn't ship. I use grilling before coding, agents with skills and severity-ranked code review, and I put an AI tutor in production for 174K users.",
      },
      {
        title: "Real Builder",
        desc: "Tickets don't motivate me. Real users do. I care deeply about the people who end up using what I ship, and that changes how I code.",
      },
    ],
  },
  projects: {
    title: "Featured work",
    status: { live: "Live", wip: "In progress", personal: "Daily use" },
    links: { code: "Code", contract: "AI contract", demo: "Live demo" },
    items: [
      {
        name: "Edu · AI tutor",
        company: "Jovens Gênios · Tech Lead",
        type: "Generative AI · EdTech",
        description:
          "A conversational virtual tutor inside Exploradores. I led it from PoC (Jun 2025) to MVP (Sep 2025) and its expansion with audio and transcription. To keep cost under control, a two-model chain: a cheaper model answers first and a stronger one steps in only on failure.",
        impact: "400,387 conversations · 174,593 unique users · 89.5% positive ratings (Sep 2025–Sep 2026)",
        tags: ["LLM", "Two-model chain", "Helicone", "Next.js", "Scrum"],
        status: "live",
        links: [],
      },
      {
        name: "Exploradores",
        company: "Jovens Gênios · Full Ownership",
        type: "Edtech · Android, iOS and Web",
        description:
          "I designed and built ~80% of this gamified learning platform from scratch: planet exploration, battles, five quiz types and adaptive progression on a graph.",
        impact: "100K+ students · Public and private school networks · Company serving 5,000+ institutions",
        tags: ["Next.js", "Neon (PostgreSQL)", "Monorepo", "Rive", "AWS", "GCP"],
        status: "live",
        links: [],
      },
    ] as Project[],
  },
  lab: {
    title: "Lab: what I build after hours",
    sub: "Side projects where I try new tech, architectures and new ways of working with AI.",
    items: [
      {
        name: "paulinho-project",
        type: "Monorepo · AI-built",
        description:
          "An experiment: shipping production-grade products without typing code. AI writes it; I own the architecture, review every change and keep a working contract with rules like mandatory TDD and \"every new technology needs 3 options and a recommendation\".",
        impact: "3 apps · ~110 automated tests · 0 lines typed by hand",
        tags: ["pnpm workspaces", "TypeScript strict", "Claude Code", "Vitest", "Drizzle"],
        status: "wip",
        links: [
          { kind: "code", href: "https://github.com/pauloVitor2123/paulinho-project" },
          { kind: "contract", href: "https://github.com/pauloVitor2123/paulinho-project/blob/main/CLAUDE.md" },
        ],
      },
      {
        name: "Gaston",
        type: "Telegram bot · AI cash register for drivers",
        description:
          "A ride-hailing driver's cash register in a Telegram chat. Type \"spent 90 on gas\" or \"got 300 from 99\" and an LLM turns it into categorized income, expenses and work shifts. /status shows the week's profit, R$/hour and R$/km.",
        impact: "Public on Telegram · Open source · 45 test files · Multi-provider LLM",
        tags: ["TypeScript", "Cloudflare Workers", "D1", "grammY", "Drizzle", "Zod", "Anthropic / OpenAI / OpenRouter"],
        status: "live",
        links: [{ kind: "code", href: "https://github.com/pauloVitor2123/gaston" }],
      },
      {
        name: "IndicAi",
        type: "Recipes by voice · AI",
        description:
          "Say the ingredients you have at home and get possible recipes in a few taps. The audio is transcribed with Whisper and an LLM via OpenRouter suggests the recipes.",
        impact: "Live · From voice to recipe in a few taps · Tested with Vitest",
        tags: ["Next.js 16", "React 19", "OpenAI Whisper", "OpenRouter", "Zod", "Vitest"],
        status: "live",
        links: [
          { kind: "demo", href: "https://indicaai-pi.vercel.app" },
          { kind: "code", href: "https://github.com/pauloVitor2123/indicaai" },
        ],
      },
      {
        name: "Partyu",
        type: "Group events · Recommendation",
        description:
          "Born as my undergraduate thesis (2023): an app that recommends events from the user's profile, using embeddings and cosine similarity. In 2026 it became a social product: finding plans in common for groups of friends and matching compatible strangers around an event.",
        impact: "Survey of 163 people: 72.1% struggle to find events · PRD and 14 agent-ready specs",
        tags: ["React Native", "Supabase", "Python", "Embeddings", "PRD"],
        status: "wip",
        links: [{ kind: "code", href: "https://github.com/pauloVitor2123/partyu" }],
      },
      {
        name: "Blog do PV",
        type: "Blog · Publishing platform",
        description:
          "My blog on tech, leadership and business, built like a real product: auth, a publishing dashboard, layered architecture and TDD from the very first commit.",
        impact: "Server Components by default · TDD · In progress",
        tags: ["Next.js 16", "React 19", "BetterAuth", "PostgreSQL", "Drizzle", "Supabase"],
        status: "wip",
        links: [{ kind: "code", href: "https://github.com/pauloVitor2123/paulinho-project/tree/main/apps/blog-do-pv" }],
      },
    ] as Project[],
  },
  experience: {
    title: "Experience",
    downloadResume: "Download résumé",
    items: [
      {
        role: "Tech Lead · previously Senior Full-Stack Developer",
        company: "Jovens Gênios · edtech serving 5,000+ institutions and 2M+ users",
        period: "Nov 2022 – Present",
        bullets: [
          "Tech Lead for the Squad (grades 3–9), Alfa (literacy, grades 1–2) and Arena (school olympiads and competitions) products, plus the Families app and the internal Admin",
          "Led Edu, Exploradores' generative AI tutor, from PoC to MVP: 400K+ conversations and 174K+ users in 12 months, with 89.5% positive ratings",
          "I run every feature as a project: I negotiate scope and deadlines with stakeholders and set up alignment rituals against false expectations, with no dedicated PM",
          "Raised the platform health score from 83% to 95% in 8 months",
          "Built ~80% of Exploradores (100K+ students on Android, iOS and Web), including gamification with adaptive progression on a graph",
          "Lead 4 devs and 1 QA (10+ devs over my career); made Spec-Driven Development + TDD the team standard",
          "Current stack: Next.js, Neon (PostgreSQL), monorepo, Rive, AWS and GCP",
        ],
      },
      {
        role: "Frontend Developer",
        company: "TDSA Sistemas",
        period: "Apr 2021 – Dec 2022",
        bullets: [
          "Built reusable components in React.js + TypeScript following design system standards",
          "Wrote unit and integration tests with Jest and Playwright, increasing coverage and reducing regressions",
          "Contributed to API contract decisions and data modeling with .NET backend",
        ],
      },
      {
        role: "Full-Stack Developer",
        company: "Signo Web",
        period: "Aug 2020 – Feb 2021",
        bullets: [
          "Built web and mobile applications for clients across retail, services, and logistics verticals.",
        ],
      },
      {
        role: "Web Developer (Intern)",
        company: "FSB Comunicação",
        period: "Sep 2019 – Jun 2020",
        bullets: [
          "Development and maintenance of internal tools for one of Brazil's largest communications agencies.",
        ],
      },
      {
        role: "Programmer (Intern)",
        company: "Banco do Brasil",
        period: "Jun 2018 – Aug 2019",
        bullets: [
          "Automated internal operational workflows using VBA and Selenium during internship at Brazil's largest state-owned bank.",
        ],
      },
    ],
  },
  stack: {
    title: "Tech stack",
    categories: [
      { label: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Rive", "Vue.js"] },
      { label: "Mobile", items: ["Flutter", "React Native"] },
      { label: "Backend", items: ["Node.js", "GraphQL", "Python", "Laravel", ".NET"] },
      { label: "Databases", items: ["PostgreSQL", "Neon", "Supabase", "Neo4j", "SQLite / D1"] },
      { label: "Cloud & DevOps", items: ["AWS", "GCP", "Vercel", "Cloudflare Workers", "Monorepo", "GitHub Actions"] },
      { label: "Testing", items: ["Vitest", "Jest", "Playwright", "TDD", "Spec-Driven"] },
      { label: "AI & Agents", items: ["Claude Code", "Codex", "Cursor", "OpenAI API", "OpenRouter", "Helicone"] },
    ],
  },
  ai: {
    title: "How I use AI at work",
    sub: "Even with AI, everything needs a process. Without one, no project or feature gets anywhere. I follow Matt Pocock's methodology in three steps.",
    items: [
      {
        phase: "1 · Before coding",
        title: "Grilling",
        desc: "Before any code, the AI questions me about the problem until no ambiguity is left: business rules, edge cases and open decisions. The output becomes a spec and a domain glossary.",
      },
      {
        phase: "2 · Implementation",
        title: "Agents with skills",
        desc: "Agents (Claude Code, Codex, Cursor) implement, guided by skills and by a project rules contract, such as mandatory TDD and 3 options before any new technology.",
      },
      {
        phase: "3 · Review",
        title: "Code review with the goal skill",
        desc: "A review skill reads the change, finds problems, ranks each one by severity and fixes it. I review what's left and decide what ships.",
      },
    ],
    references: {
      title: "References",
      items: [
        { label: "Matt Pocock · AI development methodology", href: "https://www.mattpocock.com/" },
        { label: "The skills I use in this monorepo (.agents/skills)", href: "https://github.com/pauloVitor2123/paulinho-project/tree/main/.agents/skills" },
        { label: "My paper: project management to deploy a generative AI tutor (UFRJ, 2026)", href: "#formacao" },
        { label: "Artificial Intelligence applied to management and leadership · Grupo Alun e-book", href: "" },
      ],
    },
    proof: {
      title: "Not just talk. This is the contract my agents follow:",
      snippet:
        "Every decision about language, library, package or technology must be checked with the project owner — present at least 3 options and recommend 1 with a justification.",
      source: "CLAUDE.md · paulinho-project",
      href: "https://github.com/pauloVitor2123/paulinho-project/blob/main/CLAUDE.md",
      cta: "Read the full contract",
    },
  },
  education: {
    title: "Education",
    sub: "Project management and applied AI, with research done on real products.",
    items: [
      {
        degree: "Postgraduate degree in Project Management",
        school: "UFRJ",
        period: "2025 – 2026",
        work: "Paper: Project management for deploying a generative AI virtual tutor on an EdTech platform",
        detail: "A case study of Edu, the AI tutor I led: a 5-stage lifecycle, cost, pedagogical design and data governance (LGPD) through the lens of PMBOK 8.",
      },
      {
        degree: "B.Sc. in Information Systems",
        school: "Faculdade Cesgranrio",
        period: "2020 – 2023",
        work: "Thesis: An app that connects people to events: assessing the user profile (with Samira Habib da Silva)",
        detail: "A React Native and Supabase app with profile-based recommendations and a survey of 163 people. It became Partyu.",
      },
      {
        degree: "IT Technician",
        school: "Colégio Santo Inácio",
        period: "2018 – 2019",
        work: "",
        detail: "",
      },
      {
        degree: "Business Administration Technician",
        school: "Senac",
        period: "2016 – 2017",
        work: "",
        detail: "",
      },
    ],
    extrasTitle: "Certifications and languages",
    extras: [
      "React Specialization · Rocketseat",
      "React Native Fundamentals · Rocketseat",
      "Neo4j Fundamentals · Neo4j Graph Academy",
      "English B2, in progress · Cultura Inglesa",
    ],
  },
  contact: {
    title: "Ready to ship something real.",
    sub: "I take full ownership — from problem definition to production metrics. If that's what your team needs, let's talk.",
    email: "paulovitor2123@gmail.com",
    linkedInLabel: "LinkedIn",
    githubLabel: "GitHub",
    cta: "Send me an email",
  },
  footer: {
    built: "Built by Paulo Vitor",
    source: "Open source on GitHub",
    href: "https://github.com/pauloVitor2123/paulinho-project",
  },
};

export type Translations = typeof en;
