import { archive, awards, now, pages, postsByDate, roles, site, work } from "@/lib/site";

// Plain-text summary of the site for AI agents (llmstxt.org format), built from the same data as the pages.
export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => (p.startsWith("http") ? p : site.url + p);
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.role} ${site.sub}`,
    "",
    `Email: ${site.email}. GitHub: ${site.github}. LinkedIn: ${site.linkedin}. X: ${site.x}. Resume: ${u(site.resume)}`,
    "",
    "## Now",
    ...now.map((n) => `- ${n.title}: ${n.text}`),
    "",
    "## Selected work",
    ...work.map((w) => `- [${w.title}](${u(`/work/${w.slug}`)}): ${w.one} ${w.deep} Stack: ${w.stack}.`),
    "",
    "## Write-ups",
    ...pages.filter((p) => p.kind === "projects").map((p) => `- [${p.title}](${u(`/projects/${p.slug}`)}): ${p.lede}`),
    "",
    "## Experience",
    ...roles.map((r) => `- ${r.role}, ${r.org} (${r.when}): ${r.impact}`),
    "",
    "## Awards",
    ...awards.map(([e, p, r]) => `- ${e}${p ? `, ${p}` : ""}: ${r}`),
    "",
    "## Other projects",
    ...archive.map((a) => `- [${a.name}](${u(a.url)}): ${a.what}. ${a.stack}.`),
    "",
    "## Writing",
    ...postsByDate.map((p) => `- [${p.title}](${u(`/writing/${p.slug}`)})`),
  ];
  return new Response(lines.join("\n") + "\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
}
