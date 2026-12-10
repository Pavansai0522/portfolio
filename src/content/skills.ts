/**
 * The toolkit map: the core skills only. Each one lists where it was actually
 * used, as project slugs from projects.ts or a free-text note for other work.
 * Keep this list short and strong; everything else goes in `alsoUsed`.
 */
export type SkillGroup = "Interfaces" | "Services" | "Data" | "AI" | "Delivery";

export type Skill = {
  name: string;
  group: SkillGroup;
  usedIn: string[];
  notes?: string[];
};

export const skills: Skill[] = [
  { name: "React", group: "Interfaces", usedIn: ["sf-courts"], notes: ["This site"] },
  { name: "Angular", group: "Interfaces", usedIn: ["sf-courts", "newfold-digital", "verizon-platforms"] },
  { name: "TypeScript", group: "Interfaces", usedIn: ["sf-courts", "newfold-digital"], notes: ["This site"] },
  { name: "Next.js", group: "Interfaces", usedIn: [], notes: ["This site", "Personal web projects"] },

  { name: "Java", group: "Services", usedIn: ["verizon-platforms"], notes: ["Java backends at Radiant Digital"] },
  { name: "Spring Boot", group: "Services", usedIn: [], notes: ["Java service work"] },
  { name: "Python", group: "Services", usedIn: ["aadr", "data-insights-factory"], notes: ["Data pipelines at Ericsson"] },
  { name: "FastAPI", group: "Services", usedIn: ["aadr"] },
  { name: "Node.js", group: "Services", usedIn: [], notes: ["Node backends and REST APIs at Radiant Digital"] },
  { name: "REST APIs", group: "Services", usedIn: ["sf-courts", "newfold-digital", "verizon-platforms"] },

  { name: "SQL", group: "Data", usedIn: ["data-insights-factory"], notes: ["Data models and SQL transformations at Ericsson"] },
  { name: "Spark / PySpark", group: "Data", usedIn: [], notes: ["Batch and streaming pipelines at Ericsson", "M.S. project work"] },
  { name: "Kafka", group: "Data", usedIn: [], notes: ["Streaming pipelines at Ericsson"] },
  { name: "Airflow", group: "Data", usedIn: [], notes: ["Pipeline orchestration at Ericsson"] },
  { name: "PostgreSQL", group: "Data", usedIn: ["data-insights-factory"] },
  { name: "Neo4j", group: "Data", usedIn: ["aadr", "data-insights-factory"] },

  { name: "Multi-agent systems", group: "AI", usedIn: ["aadr"] },
  { name: "RAG", group: "AI", usedIn: ["aadr"], notes: ["Personal project: Bedrock knowledge bases"] },
  { name: "LLMs", group: "AI", usedIn: ["aadr"], notes: ["Personal projects on AWS Bedrock and Azure OpenAI"] },
  { name: "Knowledge graphs", group: "AI", usedIn: ["aadr", "data-insights-factory"] },
  { name: "MCP", group: "AI", usedIn: [], notes: ["Personal project: a Python MCP server over stdio and Streamable HTTP"] },

  { name: "AWS", group: "Delivery", usedIn: [], notes: ["Personal projects on Bedrock and S3"] },
  { name: "Docker", group: "Delivery", usedIn: [], notes: ["Containerised development and deployment"] },
  { name: "Jenkins", group: "Delivery", usedIn: ["verizon-platforms"] },
  { name: "GitHub Actions", group: "Delivery", usedIn: [], notes: ["This site's CI"] },
];

export const skillGroups: SkillGroup[] = ["Interfaces", "Services", "Data", "AI", "Delivery"];

/** Other tools I've worked with, listed plainly without evidence links. */
export const alsoUsed: string[] = [
  "JavaScript", "HTML5", "CSS / SCSS", "Nx monorepo", "Figma",
  "NestJS", ".NET", "GraphQL", "Microservices",
  "MySQL", "SQL Server", "MongoDB", "Redis", "BigQuery", "Databricks", "Supabase",
  "FAISS", "Ollama", "Claude API", "LiteLLM", "AWS Bedrock", "Azure OpenAI", "Vertex AI", "TensorFlow", "PyTorch",
  "Azure", "GCP", "Kubernetes", "Terraform", "Git",
  "Cursor", "Claude Code", "GitHub Copilot",
];
