export type Role = "system" | "user" | "assistant";

export type ChatMessage = {
  role: Role;
  content: string;
};

export type GenerateInput = {
  messages: ChatMessage[];
  temperature: number;
  maxTokens: number;
  requestId?: string;
};

export type GenerateOutput = {
  content: string;
  requestId: string;
};

export interface ModelProvider {
  generate(input: GenerateInput): Promise<GenerateOutput>;
}
