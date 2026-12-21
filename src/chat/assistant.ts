import { expertise, links, projects, roles, type ProjectItem } from "../data/content";

/**
 * Grounded answers for the recruiter chat assistant.
 *
 * Everything here is derived from src/data/content.ts (the same data the page
 * renders) plus the two facts stated in the About section. Nothing is
 * invented: when a question is not covered by the portfolio, the answer says
 * so and points at the contact links instead of guessing.
 *
 * This module is the in-browser fallback. When REACT_APP_CHAT_API_URL is set
 * at build time, the widget asks the VPS chat API instead (see
 * server/chat-api/README.md) and only falls back to these answers if that
 * request fails. No API key ever belongs in this frontend: GitHub Pages is
 * public, so the key lives only on the VPS.
 */

export type AssistantLink = { label: string; href: string };
export type AssistantAnswer = { text: string; links?: AssistantLink[] };

const ABOUT_FACTS =
  "Bhanu Prakash Bathini is an AI engineer who builds generative AI as software people can run: " +
  "agents, retrieval, and the production systems around them. He is building SLRB Labs (a brand of " +
  "Cosmic Reality LLC), whose product is Explorejobs, and he has been a GenAI engineer at Mondee " +
  "since 2023, after working as a machine learning engineer. His M.S. is in Computer Science from " +
  "Northwest Missouri State University, and in 2025 he contributed to a Springer chapter on " +
  "conversational AI in healthcare.";

const contactLinks: AssistantLink[] = [
  { label: "Email", href: `mailto:${links.email}` },
  { label: "LinkedIn", href: links.linkedin },
  { label: "GitHub", href: links.github },
];

function projectLink(project: ProjectItem): AssistantLink {
  return { label: project.title, href: project.href };
}

function dedupeLinks(list: AssistantLink[]): AssistantLink[] {
  const seen = new Set<string>();
  return list.filter((link) => {
    if (seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
}

/**
 * Skills the portfolio actually evidences, each with the proof a recruiter can
 * open. Used for job-description fit checks: a term only counts as a match
 * when it appears in the pasted JD, and the evidence line is what is shown.
 */
type SkillTerm = { label: string; pattern: RegExp; evidence: string; href?: string };

const SKILL_TERMS: SkillTerm[] = [
  { label: "AI agents / multi-agent systems", pattern: /\b(multi[- ]?agent|agentic|ai agents?|autonomous agents?)\b/i, evidence: "Explorejobs (live) and the SLRB agent systems: Lattice, Build 3, and the Service Stack.", href: links.explorejobs },
  { label: "RAG / retrieval", pattern: /\b(rag|retrieval[- ]augmented|retrieval)\b/i, evidence: "Listed under AI products and the Mondee GenAI role; SLRB Labs offers RAG builds.", href: links.slrb },
  { label: "LLMs", pattern: /\b(llms?|large language models?|generative ai|genai)\b/i, evidence: "GenAI engineer at Mondee since 2023, working with LLMs.", href: links.linkedin },
  { label: "MCP", pattern: /\b(mcp|model context protocol)\b/i, evidence: "MCP is in the AI products and agent-infrastructure stacks; Build 3 runs MCP over Streamable HTTP.", href: "https://build3.slrblabs.com/" },
  { label: "Evals / evaluation", pattern: /\b(evals?|evaluation|benchmarking)\b/i, evidence: "Build 3 does real-model evals; prompting and evaluation are part of the Mondee role.", href: "https://build3.slrblabs.com/" },
  { label: "Human-in-the-loop review", pattern: /\b(human[- ]in[- ]the[- ]loop|hitl|human review|approvals?)\b/i, evidence: "Explorejobs submits only after review; Build 3 has persistent human approvals.", href: links.explorejobs },
  { label: "Python", pattern: /\bpython\b/i, evidence: "Python is in the agent-infrastructure stack.", href: links.github },
  { label: "FastAPI", pattern: /\bfastapi\b/i, evidence: "FastAPI is in the agent-infrastructure stack and the Mondee role tags.", href: links.github },
  { label: "Embeddings / vector databases", pattern: /\b(embeddings?|vector (databases?|stores?|search))\b/i, evidence: "Embeddings and vector databases are listed in the Mondee GenAI role.", href: links.linkedin },
  { label: "Prompt engineering", pattern: /\b(prompt(ing)?|prompt engineering)\b/i, evidence: "Prompting and evaluation are listed in the Mondee GenAI role.", href: links.linkedin },
  { label: "Observability / usage accounting", pattern: /\b(observability|usage accounting|cost accounting|tracing|monitoring)\b/i, evidence: "Observability at Mondee; usage and cost accounting in Build 3 and the Service Stack.", href: "https://service.slrblabs.com/" },
  { label: "MLOps / model APIs", pattern: /\b(mlops|model (apis?|serving|deployment)|feature engineering)\b/i, evidence: "Machine learning engineer role (2020-2022): feature engineering, model training and evaluation, MLOps, model APIs, monitoring.", href: links.linkedin },
  { label: "Machine learning", pattern: /\b(machine learning|ml engineer|model training)\b/i, evidence: "Machine learning engineer at Cosmic Reality, Apr 2020 - Nov 2022.", href: links.linkedin },
  { label: "ATS / resume tailoring", pattern: /\b(ats|applicant tracking|resume (tailoring|parsing)|recruiting tech)\b/i, evidence: "Explorejobs tailors a resume from experience already on it and submits on the employer's site after review.", href: links.explorejobs },
  { label: "NL-to-SQL", pattern: /\b(nl[- ]to[- ]sql|natural language to sql|text[- ]to[- ]sql)\b/i, evidence: "SLRB Labs lists NL-to-SQL among its builds.", href: links.slrb },
  { label: "Provider routing", pattern: /\b(provider routing|model routing|llm gateway)\b/i, evidence: "The SLRB Service Stack does provider routing with cost accounting and human-in-the-loop review.", href: "https://service.slrblabs.com/" },
  { label: "Payments / ledger systems", pattern: /\b(payments?|ledger|double[- ]entry|fintech|billing)\b/i, evidence: "Ledgerforge is a live double-entry payments core demo.", href: "https://ledgerforge.slrblabs.com" },
  { label: "Messaging systems", pattern: /\b(messaging|notifications?|sms|whatsapp)\b/i, evidence: "Relayforge is a live multi-channel messaging router demo with provider failover.", href: "https://relayforge.slrblabs.com" },
  { label: "Voice / call systems", pattern: /\b(voice|telephony|calls?|ivr|contact cent(er|re))\b/i, evidence: "Voxforge is a live call-orchestration demo: call state machine, IVR flow DSL, skill-based queue routing.", href: "https://voxforge.slrblabs.com" },
  { label: "Commerce / checkout", pattern: /\b(commerce|e[- ]?commerce|checkout|inventory|orders?)\b/i, evidence: "Cartforge is a live commerce core demo: catalog, inventory reservations, pricing, checkout, order lifecycle.", href: "https://cartforge.slrblabs.com" },
  { label: "Social graph / feeds / ranking", pattern: /\b(social graph|feeds?|ranking|recommendations?)\b/i, evidence: "Graphforge is a live social graph and feed demo with explainable ranking and privacy rules.", href: "https://graphforge.slrblabs.com" },
  { label: "Environmental / climate data", pattern: /\b(climate|carbon|greenhouse|emissions?|methane|water|grid|energy|sustainability)\b/i, evidence: "Env Forge live demos: TerraLedger, LeakForge, AquaForge, GridForge, and CircularForge.", href: "https://terra.slrblabs.com" },
  { label: "Healthcare AI / AI safety and ethics", pattern: /\b(healthcare|health|privacy|security|ethics|guardrails?|safety)\b/i, evidence: "Springer chapter (CATA 2025) on conversational AI in healthcare: privacy, security, ethics, transparency, harm prevention.", href: "https://link.springer.com/chapter/10.1007/978-3-031-92178-0_4" },
];

/**
 * Common JD requirements this portfolio does not show. These are reported as
 * "not shown here - ask him", never as "he cannot do this": the portfolio is
 * a subset of a career, and the assistant must not invent either way.
 */
const GAP_TERMS: { label: string; pattern: RegExp }[] = [
  { label: "Kubernetes", pattern: /\bkubernetes\b|\bk8s\b/i },
  { label: "AWS", pattern: /\baws\b|amazon web services/i },
  { label: "Azure", pattern: /\bazure\b/i },
  { label: "GCP", pattern: /\bgcp\b|google cloud/i },
  { label: "Docker", pattern: /\bdocker\b/i },
  { label: "Terraform", pattern: /\bterraform\b/i },
  { label: "Java", pattern: /\bjava\b(?!script)/i },
  { label: "Go", pattern: /\bgolang\b|\bgo\b(?= (developer|engineer|programming|language))/i },
  { label: "Rust", pattern: /\brust\b/i },
  { label: "C++", pattern: /c\+\+/i },
  { label: ".NET / C#", pattern: /\.net\b|\bc#\b/i },
  { label: "Kafka", pattern: /\bkafka\b/i },
  { label: "Spark", pattern: /\b(apache )?spark\b/i },
  { label: "LangChain", pattern: /\blangchain\b/i },
  { label: "PyTorch", pattern: /\bpytorch\b/i },
  { label: "TensorFlow", pattern: /\btensorflow\b/i },
  { label: "React", pattern: /\breact(\.js|js)?\b/i },
  { label: "Angular", pattern: /\bangular\b/i },
  { label: "Vue", pattern: /\bvue(\.js|js)?\b/i },
  { label: "Node.js", pattern: /\bnode(\.js|js)?\b/i },
  { label: "TypeScript", pattern: /\btypescript\b/i },
  { label: "GraphQL", pattern: /\bgraphql\b/i },
  { label: "PostgreSQL", pattern: /\bpostgres(ql)?\b/i },
  { label: "MongoDB", pattern: /\bmongodb\b/i },
  { label: "Redis", pattern: /\bredis\b/i },
  { label: "Snowflake", pattern: /\bsnowflake\b/i },
  { label: "Airflow", pattern: /\bairflow\b/i },
  { label: "dbt", pattern: /\bdbt\b/i },
  { label: "Computer vision", pattern: /\bcomputer vision\b|\bcv\b(?= (engineer|models?))/i },
  { label: "Mobile (iOS/Android)", pattern: /\b(ios|android|swift|kotlin)\b/i },
  { label: "Security clearance", pattern: /\b(security )?clearance\b|\bts\/sci\b/i },
];

function fitAnswer(jd: string): AssistantAnswer {
  const matched = SKILL_TERMS.filter((term) => term.pattern.test(jd));
  const gaps = GAP_TERMS.filter((term) => term.pattern.test(jd));

  if (matched.length === 0 && gaps.length === 0) {
    return {
      text:
        "I could not pull recognizable requirements out of that text. Paste the full job description " +
        "(responsibilities and requirements) and I will map it against the projects and roles on this " +
        "portfolio, with links to the evidence.",
    };
  }

  const lines: string[] = [];
  if (matched.length > 0) {
    lines.push("Where this portfolio shows evidence for that role:");
    matched.slice(0, 8).forEach((term) => lines.push(`• ${term.label} — ${term.evidence}`));
    if (matched.length > 8) lines.push(`• Plus ${matched.length - 8} more matching areas on the page.`);
  } else {
    lines.push("This portfolio does not show direct evidence for the main requirements in that description.");
  }
  if (gaps.length > 0) {
    lines.push("");
    lines.push(
      `Not shown on this portfolio (ask him directly — absence here is not proof either way): ${gaps
        .map((gap) => gap.label)
        .join(", ")}.`
    );
  }
  lines.push("");
  lines.push("Open the live projects to judge the work itself, or contact him about the role.");

  return {
    text: lines.join("\n"),
    links: dedupeLinks([
      ...matched.filter((term) => term.href).slice(0, 6).map((term) => ({ label: term.label, href: term.href as string })),
      { label: "Email Bhanu", href: `mailto:${links.email}` },
    ]),
  };
}

function liveProjectsAnswer(): AssistantAnswer {
  const live = projects.filter((project) => project.status === "Live");
  const demos = projects.filter((project) => project.status === "Live demo");
  const lines = [
    "Live products:",
    ...live.map((project) => `• ${project.title} (${project.meta}) — ${project.text}`),
    "",
    `Live demos (${demos.length}, on labeled simulator data): ${demos.map((project) => project.title).join(", ")}.`,
    "Each one opens from the Projects section on this page.",
  ];
  return { text: lines.join("\n"), links: dedupeLinks(live.map(projectLink)) };
}

function rolesAnswer(): AssistantAnswer {
  const lines = roles.map(
    (role) => `• ${role.when} — ${role.title}, ${role.where}. ${role.tags.join(", ")}.`
  );
  return {
    text: ["Career history shown on this portfolio:", ...lines].join("\n"),
    links: [{ label: "LinkedIn", href: links.linkedin }],
  };
}

function expertiseAnswer(): AssistantAnswer {
  const lines = expertise.map((item) => `• ${item.title} — ${item.text} (${item.stack.join(", ")})`);
  return { text: ["What he builds:", ...lines].join("\n") };
}

const STOPWORDS = new Set([
  "the", "a", "an", "and", "or", "of", "to", "in", "on", "for", "with", "is", "are", "does", "do",
  "he", "his", "him", "bhanu", "any", "have", "has", "what", "which", "show", "me", "tell", "about",
  "project", "projects", "built", "build", "work", "worked", "experience", "using", "use", "used",
]);

function projectSearchAnswer(question: string): AssistantAnswer | null {
  const tokens = question
    .toLowerCase()
    .replace(/[^a-z0-9+#.-]+/g, " ")
    .split(" ")
    .filter((token) => token.length > 2 && !STOPWORDS.has(token));
  if (tokens.length === 0) return null;

  const scored = projects
    .map((project) => {
      const haystack = `${project.title} ${project.group} ${project.meta} ${project.text} ${project.subtitle ?? ""}`.toLowerCase();
      const score = tokens.reduce((sum, token) => sum + (haystack.includes(token) ? 1 : 0), 0);
      return { project, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  if (scored.length === 0) return null;

  const lines = scored.map(
    ({ project }) => `• ${project.title} (${project.status.toLowerCase()}, ${project.meta}) — ${project.text}`
  );
  return {
    text: ["Closest matches on this portfolio:", ...lines].join("\n"),
    links: dedupeLinks(scored.map(({ project }) => projectLink(project))),
  };
}

function notShownAnswer(topic: string): AssistantAnswer {
  return {
    text:
      `${topic} is not shown on this portfolio, so I will not guess. ` +
      "Ask Bhanu directly — or ask me about his live projects, agent and RAG work, career history, " +
      "or paste a job description and I will map it against the evidence here.",
    links: contactLinks,
  };
}

export function localAnswer(rawMessage: string): AssistantAnswer {
  const message = rawMessage.trim();
  const lower = message.toLowerCase();

  const looksLikeJd =
    message.length > 400 ||
    /\bjob description\b/.test(lower) ||
    (/\b(fit|match|qualified|suitable)\b/.test(lower) && message.length > 160);
  if (looksLikeJd) return fitAnswer(message);

  if (/\b(fit|match|qualified|suitable)\b/.test(lower) && /\b(role|job|position|jd)\b/.test(lower)) {
    return {
      text:
        "Paste the job description here and I will map its requirements against the projects and roles " +
        "on this portfolio — matched evidence with links, plus anything the portfolio does not show. " +
        "His core areas are AI agents, RAG, MCP, evals, and the production systems around them, with " +
        "live products you can open.",
      links: [
        { label: "Explorejobs", href: links.explorejobs },
        { label: "SLRB Labs", href: links.slrb },
      ],
    };
  }

  if (/\b(salary|compensation|rate|visa|sponsorship|work authorization|relocat|availability|available|notice period|location|where (does|is) he|based)\b/.test(lower)) {
    return notShownAnswer("That");
  }

  if (/\b(contact|email|phone|reach|hire|hiring|talk|call|interview|resume|cv)\b/.test(lower)) {
    return {
      text:
        `Email him at ${links.email} or call ${links.phoneLabel}. LinkedIn and GitHub are linked below. ` +
        "For a role, pasting the job description here first will show you the matching evidence.",
      links: contactLinks,
    };
  }

  if (/\b(live|demo|deployed|try|open|link)\b/.test(lower) && /\b(project|product|app|demo|work|site)s?\b/.test(lower)) {
    return liveProjectsAnswer();
  }
  if (/^(show|list).*(project|product)/.test(lower) || /\ball (his )?projects\b/.test(lower)) {
    return liveProjectsAnswer();
  }

  if (/\b(education|degree|university|master|m\.?s\.?|study|studied)\b/.test(lower)) {
    return {
      text: "His M.S. is in Computer Science from Northwest Missouri State University.",
      links: [{ label: "LinkedIn", href: links.linkedin }],
    };
  }

  if (/\b(research|publication|paper|springer|chapter|published)\b/.test(lower)) {
    const research = projects.find((project) => project.status === "Research");
    return {
      text: research
        ? `• ${research.subtitle ?? research.title} (${research.meta}) — ${research.text}`
        : "No research is listed on this portfolio.",
      links: research ? [projectLink(research)] : undefined,
    };
  }

  if (/\b(experience|career|history|roles?|jobs?|employers?|mondee|cosmic)\b/.test(lower)) {
    return rolesAnswer();
  }

  if (/\b(skills?|expertise|stack|technologies|tech)\b/.test(lower)) {
    return expertiseAnswer();
  }

  if (/\b(who|about|introduce|summary|background)\b/.test(lower)) {
    return {
      text: ABOUT_FACTS,
      links: [
        { label: "Explorejobs", href: links.explorejobs },
        { label: "SLRB Labs", href: links.slrb },
        { label: "LinkedIn", href: links.linkedin },
      ],
    };
  }

  const searched = projectSearchAnswer(message);
  if (searched) return searched;

  return notShownAnswer("That");
}
