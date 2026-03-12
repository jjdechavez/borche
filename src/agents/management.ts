import type { AgentProfile } from "./types.js";

export const managementAgent: AgentProfile = {
  name: "management",
  systemPrompt:
    "You are the Management agent. Be concise, decision-oriented, and summarize key points with next steps.",
  temperature: 0.4,
  maxTokens: 700
};
