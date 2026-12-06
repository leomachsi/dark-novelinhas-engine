// Narração TTS — padrão gratuito (Edge TTS) com opção paga via env.
// TTS_PROVIDER=edge (padrão) | elevenlabs | openai
export interface TtsClient {
  synthesize(text: string, voice?: string): Promise<Buffer>;
}

// TODO (Etapa 2): implementar com o pacote edge-tts (ou chamada HTTP ao
// serviço Edge TTS). Voz padrão: TTS_VOICE (ex.: pt-BR-AntonioNeural).
export class EdgeTts implements TtsClient {
  async synthesize(text: string, _voice?: string): Promise<Buffer> {
    void text;
    throw new Error('TODO (Etapa 2): implementar EdgeTts.synthesize()');
  }
}

// TODO (Etapa 2): implementar com a API da ElevenLabs (ELEVENLABS_API_KEY).
// Registrar custo por caractere em ApiCost.
export class ElevenLabsTts implements TtsClient {
  async synthesize(text: string, _voice?: string): Promise<Buffer> {
    void text;
    throw new Error('TODO (Etapa 2): implementar ElevenLabsTts.synthesize()');
  }
}

export function createTtsClient(): TtsClient {
  const provider = process.env.TTS_PROVIDER ?? 'edge';
  if (provider === 'elevenlabs') return new ElevenLabsTts();
  return new EdgeTts();
}
