# Borche Discord Agent Bot

Borche is a Discord bot that routes messages to channel-specific AI agents.
Each channel has its own persona and response style, backed by MiniMax
via the OpenAI-compatible API.

## What it does
- Listens for messages in the `research`, `finance`, `development`, and
  `management` channels.
- Routes each message to the matching agent profile.
- Calls MiniMax with retry, timeout, and rate limiting.
- Replies with an agent-specific response.

## Project structure
- `src/index.ts` app entry point
- `src/bot/` Discord client setup and message handlers
- `src/router/` channel-to-agent routing
- `src/agents/` agent definitions (system prompts, tuning)
- `src/providers/` model providers (MiniMax)
- `src/utils/` logging, rate limiters, time helpers
- `src/config/` environment validation

## Requirements
- Node.js 18+
- pnpm
- Discord bot token
- MiniMax API key, base URL, and model ID

## Setup
1) Install dependencies
```
pnpm install
```

2) Create a `.env` file
```
DISCORD_TOKEN=...
MINIMAX_API_KEY=...
MINIMAX_BASE_URL=...
MINIMAX_MODEL=...
```

3) Run in development
```
pnpm run dev
```

## Build and run
```
pnpm run build
pnpm run start
```

## Notes
- The bot only responds in the configured channel names.
- Secrets are loaded from `.env` and validated at startup.
- Logging uses consola; retries and timeouts are handled by ofetch.
