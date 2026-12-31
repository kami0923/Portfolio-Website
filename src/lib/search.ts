import { projects, type Project } from "@/content/projects";

export type Match = {
  project: Project;
  /** Indexes into project.facts that match every word. */
  facts: number[];
  /** Why the project matched, ready to show. */
  reason: string;
  score: number;
};

const STOP = new Set(["a", "an", "and", "for", "in", "of", "on", "the", "to", "with"]);

/** Searching for the first word also finds the others. */
const ALIASES: Record<string, string[]> = {
  ai: ["rag", "embeddings", "gemini"],
  ".net": ["asp.net", "c#"],
  dotnet: ["asp.net", "c#"],
  csharp: ["c#"],
  mern: ["mongodb"],
  payment: ["payments"],
  database: ["mongodb", "sql"],
  school: ["schoolwave"],
};

export function words(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9#+.]+/)
    .map((w) => w.replace(/\.+$/, ""))
    .filter((w) => w && !STOP.has(w));
}

const index = projects.map((project) => ({
  project,
  facts: project.facts.map((f) => new Set(words(f))),
  tech: project.tech.map((t) => new Set(words(t))),
  title: new Set(words(`${project.name} ${project.kind}`)),
  body: new Set(words(project.summary)),
}));

const vocabulary = new Set(
  index.flatMap((i) => [...i.facts, ...i.tech, i.title, i.body].flatMap((s) => [...s])),
);

/** A whole-word match wins. Prefixes count only while no whole word fits. */
function expand(token: string): (w: string) => boolean {
  const wanted = new Set([token, ...(ALIASES[token] ?? [])].filter((w) => vocabulary.has(w)));
  if (wanted.size) return (w) => wanted.has(w);
  return token.length > 1 ? (w) => w.startsWith(token) : () => false;
}

export function search(query: string): Match[] {
  const tests = words(query).map(expand);
  if (!tests.length) return [];
  const hasAll = (set: Set<string>) => tests.every((t) => [...set].some(t));

  return index
    .flatMap(({ project, facts, tech, title, body }): Match[] => {
      const factHits = facts.flatMap((f, i) => (hasAll(f) ? [i] : []));
      const techHit = tech.findIndex(hasAll);
      const titleHit = hasAll(title);
      const anywhere = hasAll(new Set([...facts, ...tech, title, body].flatMap((s) => [...s])));
      if (!anywhere) return [];
      const reason =
        factHits.length > 0
          ? project.facts[factHits[0]]
          : techHit >= 0
            ? `Built with ${project.tech[techHit]}`
            : project.kind;
      return [
        {
          project,
          facts: factHits,
          reason,
          score: (titleHit ? 4 : 0) + factHits.length * 2 + (techHit >= 0 ? 3 : 0) + 1,
        },
      ];
    })
    .sort((a, b) => b.score - a.score);
}
