export interface RenderInput {
  episodeId: string;
  audioPath: string;
  scenes: string[];
  captionsPath?: string;
  musicPath?: string;
  outputPath: string;
}

// Montagem final via FFmpeg — 1080x1920 (9:16), CPU-only, sem GPU.
// TODO (Etapa 2): implementar o comando ffmpeg (scale/pad para 1080x1920,
// mixagem de narração + trilha, burn-in das legendas) e validação do arquivo
// final (duração 61–90s, resolução, trilha de áudio presente).
export interface Renderer {
  render(input: RenderInput): Promise<string>;
}

export class FfmpegRenderer implements Renderer {
  async render(input: RenderInput): Promise<string> {
    void input;
    throw new Error('TODO (Etapa 2): implementar FfmpegRenderer.render()');
  }
}
