import { MainQuestExperience, GuildActivity, DevSighting } from "@/types";

// ─── Main Quest: Professional Work ───────────────────────────
export const mainQuest: MainQuestExperience[] = [
  {
    id: "eigi-ai",
    role: "Forward Deployed Engineer Intern",
    organization: "eigi.ai",
    organizationUrl: "https://eigi.ai",
    duration: "September 2026 — Present",
    impactPoints: [
      "Leading LRN, a live client project — a Duolingo-style practice platform that teaches investment banking through short, repeatable exercises.",
      "Building phase one end-to-end: the full-stack application on Next.js and FastAPI, from data model and API surface through to the learner-facing UI.",
      "Phase two layers AI into the loop — moving the platform from static exercises toward feedback that responds to how each learner actually answers.",
    ],
    techStack: [
      "Next.js",
      "FastAPI",
      "TypeScript",
      "Python",
    ],
    emoji: "🎓",
    stickyColor: "#e8f5e9",
  },
  {
    id: "win-capital-funds",
    role: "NLP Pipeline Lead Intern",
    organization: "Win Capital Funds",
    duration: "March 2026 — September 2026",
    impactPoints: [
      "Built SSI (Stock Signal Intelligence) — a data ingestion pipeline with NLP sentiment analysis over financial news, turning headlines into tradeable signals.",
      "Built the firm's research infrastructure around a backtesting engine, validating strategies against historical data before any capital backed them.",
      "Engineered the data pipelines feeding it, covering both equities and crypto from one place.",
      "Built an AI strategy reviewer and a strategy combiner that composes existing strategies into new ones.",
    ],
    techStack: [
      "Python",
      "NLP",
      "Backtesting",
      "Data Pipelines",
    ],
    emoji: "📈",
    stickyColor: "#e3f2fd",
  },
  {
    id: "daemons-build",
    role: "Co-Founder",
    organization: "Daemons Build",
    duration: "March 2026 — Present",
    impactPoints: [
      "A tech agency that partners with early-stage founders to design, build, and ship their MVPs end-to-end.",
      "Own the technical architecture and delivery for client projects from initial scoping through to a live, deployable product.",
      "Built internal tooling and reusable project templates to streamline onboarding and cut delivery timelines across engagements.",
    ],
    techStack: [
      "Finance",
      "Blockchain",
      "AI",
      "Architecture",
    ],
    emoji: "🏗️",
    stickyColor: "#f3e5f5",
  },
  {
    id: "formos-studio",
    role: "Founder",
    organization: "Formos Studio",
    organizationUrl: "https://formos.studio",
    duration: "2025 — Present",
    impactPoints: [
      "Founded Formos Studio as an experimental lab for building privacy-first and crypto-native systems",
      "Designed and developed Zord — a zero-knowledge powered KYC protocol on Solana",
      "Architected smart contracts using Anchor with a focus on secure state design and composability",
      "Explored decentralized identity, cryptographic primitives, and on-chain UX patterns",
    ],
    techStack: [
      "Rust",
      "Anchor",
      "Solana",
      "Zero Knowledge Proofs",
      "TypeScript",
      "React",
    ],
    emoji: "🧑‍💻",
    stickyColor: "#fff9c4",
  }
];

// ─── Guild Activities: Leadership & Community Roles ──────────
export const guildActivities: GuildActivity[] = [
  {
    id: "hackronyx",
    role: "Sponsorship Head",
    organization: "Hackronyx",
    description:
      "Led sponsorship strategy for a hackathon with 3,500+ registrations. Pitched to tech companies, secured partnerships, and managed sponsor communications and deliverables end-to-end.",
    emoji: "🤝",
    impactMetric: "3.5K+ registrations • Closed sponsor partnerships",
    stickyColor: "#e3f2fd",
  },
  {
    id: "hackgenx",
    role: "Tech Mentor & Judge",
    organization: "Hackgenx",
    description:
      "Mentored hackathon teams on architecture, scope clarity, and execution strategy. Evaluated final projects based on technical depth, practicality, and product thinking.",
    emoji: "🧑‍🏫",
    impactMetric: "Guided teams from idea to execution",
    stickyColor: "#e8f5e9",
  },
  {
    id: "getonchain",
    role: "Speaker",
    organization: "Get On Chain",
    description:
      "Delivered a technical session on Solana and blockchain fundamentals. Simplified core concepts like smart contracts, decentralization, and on-chain architecture for early-stage developers.",
    emoji: "🎙️",
    impactMetric: "Spoke on Solana & blockchain fundamentals",
    stickyColor: "#ede7f6",
  },
  {
    id: "commenzy",
    role: "Content & Research Head",
    organization: "Commenzy",
    description:
      "Led technical research and content direction. Produced structured documentation, deep-dive articles, and educational resources to strengthen the developer community.",
    emoji: "📝",
    impactMetric: "Built structured technical knowledge base",
    stickyColor: "#fff3e0",
  },
];
