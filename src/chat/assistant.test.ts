import { localAnswer } from "./assistant";

test("live projects answer links the live products", () => {
  const answer = localAnswer("Show me his live projects");
  expect(answer.text).toContain("Explorejobs");
  expect(answer.text).toContain("Live demos");
  expect(answer.links?.map((link) => link.href)).toContain("https://explorejobs.tech");
});

test("agents and RAG question returns matching project evidence", () => {
  const answer = localAnswer("What has he built with agents and RAG?");
  expect(answer.text.length).toBeGreaterThan(0);
  expect(answer.links?.length).toBeGreaterThan(0);
});

test("pasted job description maps matches and flags what the portfolio does not show", () => {
  const jd = [
    "Senior AI Engineer. You will build multi-agent systems with RAG, MCP tools, and evals.",
    "Experience with Python and FastAPI required. Human-in-the-loop review is a plus.",
    "Our stack also includes Kubernetes on AWS with Kafka. ".repeat(6),
  ].join(" ");
  const answer = localAnswer(jd);
  expect(answer.text).toContain("RAG");
  expect(answer.text).toContain("MCP");
  expect(answer.text).toContain("Not shown on this portfolio");
  expect(answer.text).toContain("Kubernetes");
  expect(answer.text).toContain("AWS");
  // Evidence links, not bare claims.
  expect(answer.links?.some((link) => link.href.startsWith("https://"))).toBe(true);
});

test("short fit question asks for the job description instead of guessing", () => {
  const answer = localAnswer("Is he a fit for this role?");
  expect(answer.text).toContain("Paste the job description");
});

test("salary and visa questions are not invented", () => {
  const answer = localAnswer("What salary does he want, and does he need visa sponsorship?");
  expect(answer.text).toContain("not shown on this portfolio");
  expect(answer.links?.map((link) => link.label)).toContain("Email");
});

test("contact answer gives the portfolio email", () => {
  const answer = localAnswer("How do I contact him?");
  expect(answer.text).toContain("bbathini57@gmail.com");
});

test("unknown topics say so instead of hallucinating", () => {
  const answer = localAnswer("What is his favourite football team?");
  expect(answer.text).toContain("not shown on this portfolio");
});
