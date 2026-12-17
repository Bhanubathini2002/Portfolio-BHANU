export const links = {
  github: "https://github.com/Bhanubathini2002",
  linkedin: "https://www.linkedin.com/in/bhanu-prakash-1106151b5",
  email: "bbathini57@gmail.com",
  phoneHref: "+16605282536",
  phoneLabel: "+1 660 528 2536",
  slrb: "https://slrblabs.com",
  explorejobs: "https://explorejobs.tech",
};

export const navItems = [
  { label: "Expertise", id: "expertise" },
  { label: "History", id: "history" },
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export const expertise = [
  {
    title: "AI products",
    text: "Products people can open and use. Explorejobs watches company career pages, rewrites a resume from experience already on it, and submits on the employer’s site after review.",
    stack: ["Explorejobs", "Agents", "RAG", "Resume tailoring", "ATS", "MCP"],
  },
  {
    title: "Agent infrastructure",
    text: "The systems under the products: a contract-first language, provider routing, human review, evals, and usage accounting.",
    stack: ["Lattice", "Python", "MCP", "Evals", "HITL", "FastAPI"],
  },
  {
    title: "Sector software",
    text: "Production cores for calls, messages, payments, commerce, social, and environmental data. Each public demo runs on labeled simulator data.",
    stack: ["Voxforge", "Relayforge", "Ledgerforge", "Cartforge", "Graphforge", "Env Forge"],
  },
];

export const roles = [
  {
    when: "2026 – present",
    title: "Building SLRB Labs",
    where: "SLRB Labs · Cosmic Reality LLC",
    tags: ["Explorejobs", "Agents", "RAG", "Lattice", "MCP", "Evals", "Live products"],
  },
  {
    when: "Jan 2023 – present",
    title: "GenAI engineer",
    where: "Mondee · Fairmont, CA",
    tags: ["LLMs", "RAG", "Embeddings", "Vector databases", "Prompting and evaluation", "FastAPI", "Observability", "Project management"],
  },
  {
    when: "Apr 2020 – Nov 2022",
    title: "Machine learning engineer",
    where: "Cosmic Reality · Missouri",
    tags: ["Feature engineering", "Model training and evaluation", "MLOps", "Model APIs", "Monitoring"],
  },
];

export type ProjectStatus = "Live" | "Live demo" | "Research";

export type ProjectItem = {
  title: string;
  href: string;
  meta: string;
  text: string;
  status: ProjectStatus;
  group: string;
  subtitle?: string;
};

export const projectGroups: { label: string; note?: string }[] = [
  {
    label: "Company and product",
  },
  {
    label: "Agent systems",
    note: "The Agent Stack — ADK, coding-agent harness, and EvalForge — is still in development and has no public demo yet.",
  },
  {
    label: "Forge Five",
    note: "Live demos on labeled simulator adapters. A combined walkthrough is at forge.slrblabs.com/app.",
  },
  {
    label: "Env Forge",
    note: "Live demos on labeled simulator data. Compliance reports are drafts for review.",
  },
  {
    label: "Research",
  },
];

export const projects: ProjectItem[] = [
  {
    group: "Company and product",
    status: "Live",
    title: "Explorejobs",
    href: "https://explorejobs.tech",
    meta: "explorejobs.tech",
    text: "An AI agent for the job search. It watches company career pages, tailors a resume from what is already on it, and submits on the employer’s site after review.",
  },
  {
    group: "Company and product",
    status: "Live",
    title: "SLRB Labs",
    href: "https://slrblabs.com",
    meta: "slrblabs.com",
    text: "The company site. Custom agents, multi-agent workflows, RAG, NL-to-SQL, and the full intellectual property portfolio.",
  },
  {
    group: "Agent systems",
    status: "Live",
    title: "Lattice",
    href: "https://lattice.slrblabs.com/",
    meta: "lattice.slrblabs.com",
    text: "A contract-first programming language for agent-written software. Programs are written in .lat, with Z3-verified contracts and proofs. Apache-2.0.",
  },
  {
    group: "Agent systems",
    status: "Live",
    title: "Build 3",
    href: "https://build3.slrblabs.com/",
    meta: "build3.slrblabs.com",
    text: "Real-model evals, persistent human approvals, MCP over Streamable HTTP, usage accounting, and hardened execution.",
  },
  {
    group: "Agent systems",
    status: "Live demo",
    title: "SLRB Service Stack",
    href: "https://service.slrblabs.com/",
    meta: "service.slrblabs.com",
    text: "Provider routing, MCP, tokenization, and execution, with cost accounting and human-in-the-loop review.",
  },
  {
    group: "Forge Five",
    status: "Live demo",
    title: "Voxforge",
    href: "https://voxforge.slrblabs.com",
    meta: "voxforge.slrblabs.com",
    text: "A call orchestration core: an explicit call state machine, an IVR flow DSL, and skill-based queue routing.",
  },
  {
    group: "Forge Five",
    status: "Live demo",
    title: "Relayforge",
    href: "https://relayforge.slrblabs.com",
    meta: "relayforge.slrblabs.com",
    text: "A multi-channel messaging router with locale-aware templates, provider failover, and a delivery state machine.",
  },
  {
    group: "Forge Five",
    status: "Live demo",
    title: "Ledgerforge",
    href: "https://ledgerforge.slrblabs.com",
    meta: "ledgerforge.slrblabs.com",
    text: "A double-entry payments core. Money is recorded in minor units under an enforced ledger invariant.",
  },
  {
    group: "Forge Five",
    status: "Live demo",
    title: "Cartforge",
    href: "https://cartforge.slrblabs.com",
    meta: "cartforge.slrblabs.com",
    text: "A commerce core: catalog and variants, inventory reservations, pricing, checkout, and the order lifecycle.",
  },
  {
    group: "Forge Five",
    status: "Live demo",
    title: "Graphforge",
    href: "https://graphforge.slrblabs.com",
    meta: "graphforge.slrblabs.com",
    text: "A social graph and feed core with follow, block, and mute, plus explainable ranking and explicit privacy rules.",
  },
  {
    group: "Env Forge",
    status: "Live demo",
    title: "TerraLedger",
    href: "https://terra.slrblabs.com",
    meta: "terra.slrblabs.com",
    text: "Greenhouse-gas accounting. Scope 1, 2, and 3 inventories from a versioned, cited emission-factor registry, with a hash-linked evidence chain.",
  },
  {
    group: "Env Forge",
    status: "Live demo",
    title: "LeakForge",
    href: "https://leak.slrblabs.com",
    meta: "leak.slrblabs.com",
    text: "Methane leak detection and repair. Plume physics turns sensor readings into leak rates, and repairs run against SLA clocks.",
  },
  {
    group: "Env Forge",
    status: "Live demo",
    title: "AquaForge",
    href: "https://aqua.slrblabs.com",
    meta: "aqua.slrblabs.com",
    text: "Water-loss and quality for utilities. Water balances, night-flow leak finding, and work orders from pressure, flow, and quality anomalies.",
  },
  {
    group: "Env Forge",
    status: "Live demo",
    title: "GridForge",
    href: "https://grid.slrblabs.com",
    meta: "grid.slrblabs.com",
    text: "Grid flexibility. Carbon-aware load scheduling, battery dispatch, and demand-response settlement against measured baselines.",
  },
  {
    group: "Env Forge",
    status: "Live demo",
    title: "CircularForge",
    href: "https://circular.slrblabs.com",
    meta: "circular.slrblabs.com",
    text: "Circularity and extended producer responsibility. Digital product passports, chain-of-custody balances, and recycled-content claims.",
  },
  {
    group: "Research",
    status: "Research",
    title: "Conversational AI research",
    href: "https://link.springer.com/chapter/10.1007/978-3-031-92178-0_4",
    meta: "Springer · CATA 2025",
    subtitle: "Conversational AI in Healthcare: A Framework for Privacy, Security, Ethics, Transparency and Harm Prevention",
    text: "A framework for deploying conversational AI with privacy, security, ethical transparency, and harm-prevention guardrails.",
  },
];

export const explorePreview = {
  prompt: "Roles matched to a resume, waiting for review before anything is sent.",
  status: "Review is on by default · sample data",
  rows: [
    { role: "AI Engineer", detail: "Granite Telecommunications · Quincy, MA · On-site", match: 87 },
    { role: "Staff AI Engineer", detail: "W. R. Berkley · Greenwich, CT · Hybrid", match: 87 },
    { role: "Machine Learning Engineer", detail: "Crowe · Chicago, IL · Remote", match: 86 },
  ],
};
