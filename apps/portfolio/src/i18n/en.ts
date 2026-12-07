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
  /** cover: preenche a área cortando pelo rodapé (bom para GIFs verticais de chat). */
  media?: { src: string; alt: string; cover?: boolean };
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
  dock: {
    label: "Dock: open a section in a window",
    close: "Close window",
    items: {
      work: { label: "Featured work", path: "~/work" },
      lab: { label: "Lab", path: "~/lab" },
      experience: { label: "Experience", path: "~/experience" },
      people: { label: "How I work with people", path: "~/people" },
      education: { label: "Education", path: "~/education" },
      stack: { label: "Tech stack", path: "~/stack" },
      ai: { label: "How I use AI", path: "~/ai" },
      contact: { label: "Contact", path: "~/contact" },
    },
  },
  bento: {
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
        desc: "on Exploradores, a gamified, adaptive learning app for Android, iOS and Web",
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
        label: "conversations with Edu, Exploradores' AI tutor",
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
      cta: "See project",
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
        name: "Exploradores",
        company: "Jovens Gênios · Tech Lead",
        type: "Edtech · Android, iOS and Web · with an AI tutor",
        description:
          "Every student learns at a different pace, and in a full classroom a teacher can't give everyone one-on-one support. Exploradores turns studying into a game and adapts each student's path to their performance. Inside it, Edu, a generative AI tutor, answers questions about the content and the exercises on the spot: one-on-one support that used to exist only in paid tutoring.",
        impact: "100K+ students · 400K+ conversations with Edu in 12 months · 174K tutor users · 89.5% positive ratings",
        tags: ["Next.js", "Neon (PostgreSQL)", "Rive", "LLM", "Helicone", "AWS", "GCP"],
        status: "live",
        links: [],
      },
      {
        name: "Gaston",
        type: "Telegram bot · AI cash register for drivers",
        description:
          "Ride-hailing drivers rarely know what they actually earn per hour once fuel and food are paid. A ride-hailing driver's cash register in a Telegram chat. Type \"spent 90 on gas\" or \"got 300 from 99\" and an LLM turns it into categorized income, expenses and work shifts. /status shows the week's profit, R$/hour and R$/km.",
        impact: "Public on Telegram · Open source · 45 test files · Multi-provider LLM",
        tags: ["TypeScript", "Cloudflare Workers", "D1", "grammY", "Drizzle", "Zod", "Anthropic / OpenAI / OpenRouter"],
        status: "live",
        media: { src: "/gaston-telegram.gif", alt: "Gaston on Telegram: logging fuel, lunch and income from the 99 app, a work shift, then the weekly /status summary", cover: true },
        links: [{ kind: "code", href: "https://github.com/pauloVitor2123/gaston" }],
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
        media: { src: "/gifs/paulinho-project.gif", alt: "Simulated agent session in the monorepo: grilling questions, a red then green test run and a review ranked by severity" },
        links: [
          { kind: "code", href: "https://github.com/pauloVitor2123/paulinho-project" },
          { kind: "contract", href: "https://github.com/pauloVitor2123/paulinho-project/blob/main/CLAUDE.md" },
        ],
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
        media: { src: "/gifs/partyu.gif", alt: "Partyu concept screens: a group picks shared interests and gets event suggestions everyone matches" },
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
        media: { src: "/gifs/blog-do-pv.gif", alt: "Blog do PV: the post list, a post page and the publishing dashboard" },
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
          "Built most of Exploradores from scratch, a gamified, adaptive learning app with 100K+ students on Android, iOS and Web",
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
  softSkills: {
    title: "How I work with people",
    sub: "Shipping software is mostly about people. These are the skills my teams and stakeholders count on.",
    items: [
      { title: "Leadership", desc: "I lead 4 devs and 1 QA today, 10+ devs over my career. 1:1s, honest feedback and a growth plan for each person." },
      { title: "Project management", desc: "Every feature runs as a project: scope, deadline, risks and alignment rituals, with no dedicated PM." },
      { title: "Communication", desc: "I translate tech into business and business into tech. Stakeholders know what ships, when and why." },
      { title: "Conflict resolution", desc: "When priorities or opinions clash, I bring the conversation back to data and the product goal, not to who is right." },
      { title: "Proactivity", desc: "I flag problems before they turn into fires: deadline risk, tech debt and AI cost show up early on the table." },
      { title: "Business first", desc: "I start from the problem and the business metric, then pick the simplest solution that moves it." },
    ],
  },
  stack: {
    title: "Tech stack",
    categories: [
      { label: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Rive", "Vue.js"] },
      { label: "Mobile", items: ["Flutter", "React Native"] },
      { label: "Backend", items: ["Node.js", "GraphQL", "Python", "PHP", "Laravel", "Java", ".NET"] },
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
        title: "Grilling and PRD",
        desc: "The AI interviews me one question at a time until no ambiguity is left: business rules, edge cases and open decisions. Out of it come the domain's ubiquitous language, a PRD and issues cut as vertical slices (tracer bullets), each shippable on its own.",
      },
      {
        phase: "2 · Implementation",
        title: "Agents, skills and TDD",
        desc: "Agents (Claude Code, Codex, Cursor) get their context from skills and from a rules contract (CLAUDE.md). They work in short red-green-refactor loops: tests and strict TypeScript are the feedback loop that keeps the agent honest.",
      },
      {
        phase: "3 · Review",
        title: "Code review with the goal skill",
        desc: "The skill reads the change, checks it against the spec and the repo's standards, ranks each problem by severity and fixes it. I review what's left and decide what ships.",
      },
    ],
    production: {
      title: "And when AI goes to production",
      items: [
        "One shared component owns every LLM call: a system prompt with the tutor's identity plus the student's context injected at runtime.",
        "A conditional two-model chain keeps cost down: a cheaper model answers first and a stronger one steps in only on failure.",
        "Cost and latency are tracked in Helicone, and user ratings are the quality signal (89.5% positive).",
        "Governance is part of the scope: guardrails, teacher mediation and LGPD, as I documented in my UFRJ paper.",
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
