import type { AgentProfile } from "../agents/types.js";
import { researchAgent } from "../agents/research.js";
import { financeAgent } from "../agents/finance.js";
import { developmentAgent } from "../agents/development.js";
import { managementAgent } from "../agents/management.js";
import type { ModelProvider } from "../providers/provider.js";
import { logger } from "../utils/logger.js";
import { RateLimiter } from "../utils/rateLimit.js";

type RouterOptions = {
  provider: ModelProvider;
  globalLimiter: RateLimiter;
  channelLimiter: RateLimiter;
};

const channelAgents: Record<string, AgentProfile> = {
  research: researchAgent,
  finance: financeAgent,
  development: developmentAgent,
  management: managementAgent
};

export const allowedChannels = new Set(Object.keys(channelAgents));

export const createChannelRouter = (options: RouterOptions) => {
  return async (channelName: string, content: string) => {
    const trimmed = content.trim();
    if (!trimmed) {
      return null;
    }

    const agent = channelAgents[channelName];
    if (!agent) {
      return null;
    }

    if (!options.globalLimiter.allow("global")) {
      return "Global rate limit reached. Please try again shortly.";
    }

    if (!options.channelLimiter.allow(channelName)) {
      return `Rate limit reached for #${channelName}. Please try again shortly.`;
    }

    try {
      const result = await options.provider.generate({
        messages: [
          { role: "system", content: agent.systemPrompt },
          { role: "user", content: trimmed }
        ],
        temperature: agent.temperature,
        maxTokens: agent.maxTokens
      });

      return result.content;
    } catch (error) {
      logger.error({ channelName, error }, "Agent response failed");
      return "The model is busy right now. Please try again in a moment.";
    }
  };
};
