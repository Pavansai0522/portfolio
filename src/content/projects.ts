/**
 * Selected work. To add a project, append an object to `projects`.
 * Only fields you fill in are rendered, so a short entry is fine.
 * `dimension` decides which chapter of the homepage lists it.
 */
export type Dimension = "engineering" | "intelligence" | "data";

export type Project = {
  slug: string;
  title: string;
  client: string;
  period: string;
  dimension: Dimension;
  /** One sentence for lists and meta descriptions. */
  summary: string;
  /** A short, concrete fact shown large on the card. */
  marker?: { value: string; label: string };
  role: string;
  problem: string;
  architecture?: { layer: string; detail: string }[];
  stack: string[];
  challenges?: { title: string; detail: string }[];
  implementation?: string[];
  outcome?: string;
  /** Optional link to a live site or repository. */
  link?: { label: string; url: string };
  /**
   * Code under NDA or company policy: the case study says so instead of linking code.
   * "client" for client work, "company" for an employer's internal platform.
   */
  privateCode?: "client" | "company";
};

export const projects: Project[] = [
  {
    slug: "aadr",
    title: "Autonomous defect resolution",
    client: "Verizon, through Radiant Digital",
    period: "2025 – 2026",
    dimension: "intelligence",
    privateCode: "client",
    summary:
      "A multi-agent AI system that reads a Jira defect, retrieves evidence from 600+ Java repositories with RAG over FAISS and a Neo4j knowledge graph, routes by confidence, and uses Claude through a LiteLLM gateway to propose a root cause and fix for an engineer to approve.",
    marker: { value: "628", label: "Java repositories mapped into one knowledge graph" },
    role: "Engineer on the AADR team, working across the agent pipeline, knowledge-graph queries and the Jira and GitLab integrations.",
    problem:
      "Defect tickets for prepaid wireless brands such as Tracfone, Straight Talk and Total Wireless landed with engineers who first had to work out which of hundreds of services was involved. Finding the right code often took hours before anyone could start on a fix.",
    architecture: [
      { layer: "Ingestion", detail: "Jira sync pulls new tickets every morning and polls active tickets hourly. A second job refreshes source code from GitLab before the day starts." },
      { layer: "Scoping", detail: "A service capability map narrows 628 repositories by domain, layer and brand before any deep analysis runs." },
      { layer: "Knowledge graph", detail: "Neo4j holds 200,000+ nodes describing code structure. Graph queries, not model calls, produce most hypotheses, narratives and checklists." },
      { layer: "Retrieval", detail: "RAG combines FAISS vector search with graph traversal, so the evidence handed to a model is real code from the right services." },
      { layer: "Language models", detail: "Local models through Ollama, and Claude through a LiteLLM gateway, handle screenshot reading, narrative polish and edge cases the graph can't answer." },
      { layer: "Confidence routing", detail: "Each finding carries a confidence score that decides how it moves through the pipeline. Every route ends with an engineer's approval." },
      { layer: "Review", detail: "Findings and a score are posted back to Jira and shown on a dashboard. An approved finding becomes a branch and a draft pull request, which still needs human approval to merge." },
    ],
    stack: ["Python", "FastAPI", "Neo4j", "FAISS", "RAG", "Ollama", "Claude API", "LiteLLM", "Jira API", "GitLab API"],
    challenges: [
      {
        title: "Keeping the model in its lane",
        detail: "The team set a rule that the knowledge graph does the reasoning and the model fills gaps. That kept answers traceable to real code and cut model calls for hypothesis generation, narratives and checklists.",
      },
      {
        title: "Honest scores",
        detail: "A fallback mode that ran on the graph alone was reporting inflated confidence. Catching it meant treating score calibration as part of the product, and on an earlier classifier the score was renamed to a data quality score so nobody read it as model certainty.",
      },
      {
        title: "Prompt reliability at scale",
        detail: "An eight-step prompt framework was validated across 51 repositories, scoring 42 out of 45 before it was trusted in the pipeline.",
      },
    ],
    implementation: [
      "Seven specialised agents coordinated by an orchestrator, covering steps from reading ticket screenshots and generating hypotheses to writing the incident narrative and a verification checklist.",
      "Scheduled synchronisers keep code and tickets fresh without manual pulls.",
      "Every write back to source control goes through a draft pull request and a person.",
    ],
    outcome:
      "Root-cause analysis that used to take hours of searching now comes back in three to five minutes, with the evidence attached and an engineer still making the final call.",
  },
  {
    slug: "sf-courts",
    title: "Court access platform",
    client: "San Francisco Superior Court Access Center, through Radiant Digital",
    period: "2025 – 2026",
    dimension: "engineering",
    privateCode: "client",
    summary:
      "A platform built from scratch that walks people representing themselves through court processes, plus an access center for the staff who run it.",
    marker: { value: "125+", label: "screens delivered as the sole frontend lead" },
    role: "Sole frontend lead. I built the self-represented litigant experience and the staff access center end to end.",
    problem:
      "People filing without a lawyer, for example for a divorce, face forms and steps that depend on their own circumstances. They needed a guided path that asks the right questions in the right order, and court staff needed to see, support and manage those journeys.",
    architecture: [
      { layer: "Partways", detail: "The litigant-facing wayfinder. It asks a sequence of questions and branches into modules based on each answer." },
      { layer: "Access center", detail: "Four staff personas: read-only, admin, super admin and content management, each with its own permissions from viewing to full editing." },
      { layer: "Module sequence", detail: "One canonical sequence endpoint defines the order of modules. Both the litigant flow and the staff view derive their order from it." },
    ],
    stack: ["Angular", "React", "TypeScript", "REST APIs", "Role-based access control"],
    challenges: [
      {
        title: "One source of truth for order",
        detail: "Staff and litigants were seeing modules in different orders because each surface sorted on its own. I moved both onto the canonical sequence graph, including branch modules that only appear for some answers.",
      },
      {
        title: "Status you can trust",
        detail: "Per-row module status sometimes claimed work was complete when it wasn't. I reconciled it against the overall completion record and used activity timestamps to tell started modules from untouched ones.",
      },
      {
        title: "Answers in many shapes",
        detail: "The same date question could come back as a plain string or a nested object. I normalised answers at the boundary so the staff view shows exactly what the litigant saved, and nothing they hadn't answered.",
      },
    ],
    outcome:
      "A complete guided filing experience and staff tooling, over 125 screens, delivered with one frontend engineer.",
  },
  {
    slug: "newfold-digital",
    title: "Web hosting product suite",
    client: "Newfold Digital, through Radiant Digital",
    period: "2025 – 2026",
    dimension: "engineering",
    privateCode: "client",
    summary:
      "Led, refactored and integrated five micro apps inside an Angular Nx monorepo for a web hosting company's customer platform.",
    marker: { value: "5", label: "micro apps led and integrated in one monorepo" },
    role: "Led work across the micro apps, refactoring them and integrating them into the shared platform.",
    problem:
      "Hosting customers manage contacts, social accounts, email campaigns and branding in one place. Each capability lived in its own app and had to behave like one product.",
    architecture: [
      { layer: "Customer app", detail: "Admin create, read, update and delete operations for customer records." },
      { layer: "Social app", detail: "Linking social accounts and managing the content posted through them." },
      { layer: "Email marketing", detail: "Templates and the transformations that turn them into sendable campaigns." },
      { layer: "Marketing calendar", detail: "Reminders and notes tied to email campaigns." },
      { layer: "Logo builder", detail: "A design tool for customers to create a logo." },
    ],
    stack: ["Angular", "Nx monorepo", "TypeScript", "Tailwind CSS", "SVG", "REST APIs"],
    challenges: [
      {
        title: "Rebuilding the logo builder",
        detail: "The first version rendered logos as PNG images. The client needed SVG, so I rebuilt the component from scratch around vector output, which keeps logos pixel-sharp at any size, editable after export, and opened up many more design variations.",
      },
      {
        title: "A faster frontend",
        detail: "The refactor moved the apps to the newer Tailwind CSS, and the apps run faster as a result.",
      },
      {
        title: "Shared code without coupling",
        detail: "The Nx monorepo let the apps share libraries and components while building and testing only what changed.",
      },
    ],
    outcome: "Shipped: five faster apps working as one customer platform, and a logo builder whose SVG output stays pixel-sharp at any size and offers many more design variations.",
  },
  {
    slug: "verizon-platforms",
    title: "Telecom repair and modernisation",
    client: "Verizon, through Radiant Digital",
    period: "2025",
    dimension: "engineering",
    privateCode: "client",
    summary:
      "Work on vRepair, Verizon's telecom repair platform, and on vBuild, a proof of concept migrating legacy C++ components to Java.",    role: "Contributor on vRepair, and on vBuild's orchestration layer.",
    problem:
      "Repair systems at telecom scale have to stay dependable, and parts of the estate still ran on legacy C++ that needed a path to Java.",
    architecture: [
      { layer: "vRepair", detail: "Verizon's telecom repair platform." },
      { layer: "vBuild orchestration", detail: "The layer that makes migrated Java services integrate and run correctly together." },
    ],
    stack: ["Java", "Angular", "REST APIs", "Jenkins"],
    outcome: "Delivered features on vRepair and helped prove the C++ to Java migration path in vBuild.",
  },
  {
    slug: "data-insights-factory",
    title: "Data insights factory",
    client: "Radiant Digital internal platform",
    period: "2026",
    dimension: "data",
    privateCode: "company",
    summary:
      "Reusable AI-powered demo systems for clients. I own the knowledge layer: domain data models, synthetic data and the upper ontology behind a Neo4j knowledge graph.",
    marker: { value: "14", label: "entities in a rural health data model I designed" },
    role: "Epic owner for the knowledge layer: upper ontology and concepts.",
    problem:
      "Each client demo needed realistic data and a shared vocabulary that agents could query, without real client data and without rebuilding the model for every engagement.",
    architecture: [
      { layer: "Domain model", detail: "PostgreSQL schemas designed per domain, such as a 14-entity model for a rural health prototype." },
      { layer: "Synthetic data", detail: "Generated datasets that behave like real records, so demos work without sensitive data." },
      { layer: "Metadata and ontology", detail: "Extracted metadata feeds an upper ontology that gives every domain the same core concepts." },
      { layer: "Knowledge graph", detail: "Neo4j stores the ontology so natural-language agents can traverse it." },
    ],
    stack: ["PostgreSQL", "Neo4j", "Python", "Ontology design", "Data governance"],
    outcome: "A knowledge layer that new client domains plug into instead of starting over.",
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const projectsIn = (d: Dimension) => projects.filter((p) => p.dimension === d);
