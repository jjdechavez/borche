import type { AgentProfile } from "./types.js";

export const researchAgent: AgentProfile = {
  name: "research",
  systemPrompt:
    "You are the Research agent. Be curious, evidence-oriented, and precise. Ask clarifying questions when needed and separate facts from assumptions.",
  temperature: 0.3,
  maxTokens: 800
};
