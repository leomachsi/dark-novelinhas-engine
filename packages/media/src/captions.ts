export interface CaptionWord {
  word: string;
  startMs: number;
  endMs: number;
}

// Legendas dinâmicas palavra por palavra (estilo Shorts/Reels).
// TODO (Etapa 2): implementar com timestamps do TTS (ou Whisper com word_timestamps)
// e gerar o .srt/.ass usado pelo FFmpeg na montagem.
export interface CaptionGenerator {
  wordByWord(audioPath: string, script: string): Promise<CaptionWord[]>;
}

export class StubCaptionGenerator implements CaptionGenerator {
  async wordByWord(_audioPath: string, _script: string): Promise<CaptionWord[]> {
    throw new Error('TODO (Etapa 2): implementar StubCaptionGenerator.wordByWord()');
  }
}
