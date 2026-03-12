import { ofetch } from "ofetch";
import { randomUUID } from "node:crypto";
import type { GenerateInput, GenerateOutput, ModelProvider } from "./provider.js";
import { logger } from "../utils/logger.js";

type MinimaxConfig = {
  apiKey: string;
  baseUrl: string;
  model: string;
  timeoutMs: number;
  retryAttempts: number;
  retryBaseDelayMs: number;
};

type MinimaxResponse = {
  choices?: Array<{ message?: { content?: string } }>;
};

const retryStatusCodes = [408, 429, 500, 502, 503, 504];

export class MinimaxProvider implements ModelProvider {
  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly model: string;
  private readonly timeoutMs: number;
  private readonly retryAttempts: number;
  private readonly retryBaseDelayMs: number;

  constructor(config: MinimaxConfig) {
    this.apiKey = config.apiKey;
    this.baseUrl = config.baseUrl;
    this.model = config.model;
    this.timeoutMs = config.timeoutMs;
    this.retryAttempts = config.retryAttempts;
    this.retryBaseDelayMs = config.retryBaseDelayMs;
  }

  async generate(input: GenerateInput): Promise<GenerateOutput> {
    const requestId = input.requestId ?? randomUUID();
    const endpoint = "/chat/completions";
    const payload = {
      model: this.model,
      messages: input.messages,
      temperature: input.temperature,
      max_tokens: input.maxTokens
    };

    const start = Date.now();

    const client = ofetch.create({
      baseURL: this.baseUrl,
      timeout: this.timeoutMs,
      retry: this.retryAttempts,
      retryDelay: this.retryBaseDelayMs,
      retryStatusCodes,
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json"
      },
      onRequest() {
        logger.debug({ requestId }, "Minimax request started");
      },
      onRequestError({ error }) {
        logger.warn({ requestId, error }, "Minimax request error");
      },
      onResponseError({ response, error }) {
        logger.warn(
          {
            requestId,
            status: response.status
          },
          error?.message || "Minimax response error"
        );
      }
    });

    let response: MinimaxResponse;

    try {
      response = await client<MinimaxResponse>(endpoint, {
        method: "POST",
        body: payload
      });
    } catch (error) {
      const latencyMs = Date.now() - start;
      logger.error({ requestId, latencyMs, error }, "Minimax request failed");
      throw error;
    }

    const content = response.choices?.[0]?.message?.content?.trim();
    const latencyMs = Date.now() - start;

    if (!content) {
      logger.error({ requestId, latencyMs }, "Minimax response missing content");
      throw new Error("Model response was empty");
    }

    logger.info({ requestId, latencyMs }, "Minimax response received");

    return {
      content,
      requestId
    };
  }
}
