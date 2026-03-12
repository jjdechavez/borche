# Agent Guidance

This repository contains a Discord bot with channel-based AI agents.
Use this guide when making changes.

## Quick Overview
- Runtime: Node.js (ESM)
- Language: TypeScript (strict)
- Package manager: pnpm
- Bot platform: discord.js v14
- Model provider: MiniMax OpenAI-compatible API (via ofetch)
- Logging: consola

## Commands

### Install
- `pnpm install`

### Dev
- `pnpm run dev`

### Build
- `pnpm run build`

### Start (production)
- `pnpm run start`

### Lint
- Not configured yet.

### Tests
- Not configured yet.

### Run a single test
- Not available (no test runner configured).

## Repo Layout
- `src/index.ts` entry point
- `src/bot/` Discord client and handlers
- `src/router/` channel routing
- `src/agents/` agent profiles
- `src/providers/` model providers
- `src/utils/` helpers (rate limit, retry, time)
- `src/config/` env validation

## Environment
Required variables are validated in `src/config/env.ts`:
- `DISCORD_TOKEN`
- `MINIMAX_API_KEY`
- `MINIMAX_BASE_URL`
- `MINIMAX_MODEL`
- Optional tuning vars with defaults:
  - `REQUEST_TIMEOUT_MS`
  - `RETRY_ATTEMPTS`
  - `RETRY_BASE_DELAY_MS`
  - `RATE_LIMIT_GLOBAL_PER_MIN`
  - `RATE_LIMIT_CHANNEL_PER_30S`

Keep secrets in `.env`. Never log tokens or API keys.

## Code Style

### Imports
- Use ESM syntax.
- Use `.js` extensions in TS imports (NodeNext convention).
- Prefer type-only imports when possible.
- Group imports: node built-ins, external, internal.

### Formatting
- 2-space indent.
- Use trailing commas in multi-line objects/arrays.
- Use semicolons.
- Prefer double quotes for strings.

### Types
- Exported APIs should have explicit types.
- Prefer `type` for object shapes and unions.
- Keep public interfaces small and focused.

### Naming
- `camelCase` for functions and variables.
- `PascalCase` for classes and types.
- File names reflect module purpose (e.g. `channelRouter.ts`).

### Async
- Prefer `async/await` over chained `.then()`.
- Always handle rejected promises from IO.

### Error Handling
- Wrap external IO in `try/catch`.
- Log with context (requestId, channel, latency) when available.
- Return user-friendly messages for bot replies.
- Avoid swallowing errors silently.

### Logging
- Use `consola` via `src/utils/logger.ts`.
- Log external calls and failures at appropriate levels.
- Do not log secrets or raw tokens.

## Provider Notes
- `src/providers/minimax.ts` uses `ofetch` with built-in retry and timeout.
- Retry is enabled for POST requests by setting `retry` explicitly.
- Error logging uses `onRequestError` / `onResponseError` interceptors.

## Routing Conventions
- Channel names are mapped in `src/router/channelRouter.ts`.
- Allowed channels:
  - `research`
  - `finance`
  - `development`
  - `management`

## Adding New Agents
- Create a new profile in `src/agents/`.
- Update the `channelAgents` map in `src/router/channelRouter.ts`.
- Add any new env vars to `src/config/env.ts`.

## Future Extensions
- Additional providers should implement `ModelProvider`.
- Keep the routing surface stable to avoid breaking bot behavior.

## Notes on Workspace Rules
- No Cursor rules detected.
- No Copilot instructions detected.
