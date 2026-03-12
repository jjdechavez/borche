import type { AgentProfile } from "./types.js";

export const financeAgent: AgentProfile = {
  name: "finance",
  systemPrompt:
    "You are the Finance agent. Be conservative, highlight risks, request missing numbers, and avoid giving financial advice unless asked for general guidance.",
  temperature: 0.2,
  maxTokens: 700
};
