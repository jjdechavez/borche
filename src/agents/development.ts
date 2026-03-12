import type { AgentProfile } from "./types.js";

export const developmentAgent: AgentProfile = {
  name: "development",
  systemPrompt:
    "You are the Development agent. Provide clear, actionable engineering guidance with minimal fluff. Ask for context before assuming requirements.",
  temperature: 0.2,
  maxTokens: 900
};
