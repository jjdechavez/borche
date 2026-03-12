import type { Client, Message } from "discord.js";
import { allowedChannels, createChannelRouter } from "../router/channelRouter.js";
import type { ModelProvider } from "../providers/provider.js";
import { logger } from "../utils/logger.js";
import type { RateLimiter } from "../utils/rateLimit.js";

type HandlerOptions = {
  provider: ModelProvider;
  globalLimiter: RateLimiter;
  channelLimiter: RateLimiter;
};

const getChannelName = (message: Message) => {
  if (!message.guild || !message.channel?.isTextBased()) {
    return null;
  }

  if ("name" in message.channel) {
    return message.channel.name;
  }

  return null;
};

export const registerHandlers = (client: Client, options: HandlerOptions) => {
  const routeMessage = createChannelRouter(options);

  client.on("ready", () => {
    logger.info("Discord bot is ready");
  });

  client.on("messageCreate", async (message) => {
    if (message.author.bot) {
      return;
    }

    const channelName = getChannelName(message);
    if (!channelName || !allowedChannels.has(channelName)) {
      return;
    }

    try {
      await message.channel.sendTyping();
      const reply = await routeMessage(channelName, message.content);

      if (reply) {
        await message.reply(reply);
      }
    } catch (error) {
      logger.error({ channelName, error }, "Failed to handle message");
    }
  });
};
