/** Things I build on my own time to learn. Shown in the Intelligence chapter. */
export type Experiment = { title: string; detail: string; tools: string[]; link?: string };

export const experiments: Experiment[] = [
  {
    title: "Retrieval on AWS Bedrock",
    detail: "A knowledge base over S3 Vectors with Titan embeddings, guarded by Bedrock Guardrails, and an AgentCore agent that runs code.",
    tools: ["AWS Bedrock", "S3 Vectors", "AgentCore"],
  },
  {
    title: "A Model Context Protocol server",
    detail: "A Python MCP server exposing a tool, a resource and a prompt, served over both stdio and Streamable HTTP.",
    tools: ["Python", "MCP"],
  },
  {
    title: "A chatbot on Azure OpenAI",
    detail: "A conversational assistant built with Azure OpenAI and Copilot Studio.",
    tools: ["Azure OpenAI", "Copilot Studio"],
  },
  {
    title: "Agent evaluation on Databricks",
    detail: "Delta tables as the data layer, MLflow runs and traces for every agent call, and evaluation runs to compare versions.",
    tools: ["Databricks", "MLflow", "Delta Lake"],
  },
  {
    title: "Infrastructure as code",
    detail: "Terraform from init to destroy, with remote state kept in HCP Terraform.",
    tools: ["Terraform", "HCP Terraform"],
  },
];
