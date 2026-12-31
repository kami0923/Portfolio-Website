export const profile = {
  name: "Kamran Ahmed",
  role: "Full-stack developer working in MERN and .NET, moving into AI engineering.",
  location: "Islamabad, Pakistan",
  email: "kamranahmed0923@gmail.com",
  linkedin: "https://www.linkedin.com/in/kamran-ahmed-307896328/",
  github: "https://github.com/kami0923",
  description:
    "Kamran Ahmed is a full-stack developer in Islamabad working with MERN and .NET. See his products, a retrieval-augmented question answering API and his learning projects.",
} as const;

/** Dates are the month each repository was created on GitHub. */
export const journey = [
  {
    when: "2025, June to August",
    title: "First programs",
    text: "A restaurant system in C++ for object-oriented practice, then plain JavaScript apps, then a first Express API.",
    slugs: ["restaurant-system", "weather-app", "tea-manager"],
  },
  {
    when: "2025, November",
    title: "Data structures with a team",
    text: "A Huffman encoder in C++: count, build the tree, write the codes, decode them back.",
    slugs: ["huffman-encoder"],
  },
  {
    when: "2026, April to June",
    title: "Full-stack MERN",
    text: "A school website with a server, a database, logins and an admin panel, followed by React apps.",
    slugs: ["allama-iqbal-school", "currency-converter", "hoorains-collection"],
  },
  {
    when: "2026, October",
    title: ".NET and AI engineering",
    text: "KnowledgeBaseAPI: Clean Architecture in ASP.NET Core, then the retrieval pipeline step by step.",
    slugs: ["knowledgebase-api"],
  },
  {
    when: "2026, November to now",
    title: "Whole products",
    text: "Meridian Commerce and SchoolWave, two platforms for businesses and schools in Pakistan, and TaskSync for an internship.",
    slugs: ["meridian-commerce", "schoolwave", "tasksync"],
  },
];

/** `query` is what the link searches for on the Work page. */
export const skills: { group: string; items: { name: string; query?: string }[] }[] = [
  {
    group: "Front end",
    items: [
      { name: "React", query: "React" },
      { name: "Next.js", query: "Next.js" },
      { name: "TypeScript", query: "TypeScript" },
      { name: "JavaScript", query: "JavaScript" },
      { name: "Tailwind CSS", query: "Tailwind" },
    ],
  },
  {
    group: "Back end",
    items: [
      { name: "C#", query: "C#" },
      { name: "ASP.NET Core Web API", query: "ASP.NET" },
      { name: "Node.js", query: "Node.js" },
      { name: "Express", query: "Express" },
      { name: "REST APIs", query: "REST" },
      { name: "JWT authentication", query: "JWT" },
    ],
  },
  {
    group: "Data",
    items: [
      { name: "SQL Server", query: "SQL Server" },
      { name: "Entity Framework Core", query: "Entity Framework" },
      { name: "MongoDB", query: "MongoDB" },
      { name: "MySQL" },
    ],
  },
  {
    group: "Architecture",
    items: [
      { name: "Clean Architecture", query: "Clean Architecture" },
      { name: "Dependency injection", query: "Dependency injection" },
    ],
  },
  {
    group: "AI engineering",
    items: [
      { name: "RAG", query: "RAG" },
      { name: "Embeddings", query: "Embeddings" },
      { name: "Semantic search", query: "Semantic" },
      { name: "Gemini API", query: "Gemini" },
    ],
  },
];
