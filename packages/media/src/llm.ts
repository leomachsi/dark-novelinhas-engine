// Cliente LLM — endpoint OpenAI-compatible configurado via env.
// TODO (Etapa 2): implementar generateScript com fetch para LLM_BASE_URL,
// registrando o custo em ApiCost (packages/metrics) a cada chamada.
export interface LlmClient {
  generate(prompt: string, opts?: { maxTokens?: number; temperature?: number }): Promise<string>;
}

export class OpenAiCompatibleLlm implements LlmClient {
  private readonly baseUrl: string;
  private readonly model: string;
  private readonly apiKey: string;

  constructor() {
    this.baseUrl = process.env.LLM_BASE_URL ?? '';
    this.model = process.env.LLM_MODEL ?? '';
    this.apiKey = process.env.LLM_API_KEY ?? '';
    if (!this.baseUrl || !this.model || !this.apiKey) {
      throw new Error('LLM_BASE_URL, LLM_MODEL e LLM_API_KEY são obrigatórios — veja .env.example');
    }
  }

  async generate(prompt: string, _opts?: { maxTokens?: number; temperature?: number }): Promise<string> {
    void prompt;
    throw new Error('TODO (Etapa 2): implementar OpenAiCompatibleLlm.generate()');
  }
}
